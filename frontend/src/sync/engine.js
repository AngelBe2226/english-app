// Motor de sincronización del progreso con Supabase.
//
// Cada dispositivo sigue guardando en local (SQLite en los Macs, localStorage
// en el iPhone), así que todo funciona offline. Además:
//  - Cada cambio local entra en una cola (outbox) con la hora del dispositivo.
//  - push(): sube la cola. El servidor (sync_push) solo sobrescribe una clave
//    si lo que llega es MÁS RECIENTE → fusión por clave, gana lo último.
//  - pull(): baja lo cambiado en el servidor desde el último tirón (por
//    server_ts) y lo aplica en local, salvo las claves con un cambio local
//    pendiente más nuevo (que ganarán al subirse).
//  - Los borrados viajan como lápidas (deleted = true): un "reiniciar bloque"
//    en el iPhone también borra en el Mac, y no resucita.
//  - La librería de Supabase (~200 KB) se carga bajo demanda: solo si hay una
//    sesión guardada o cuando alguien entra/se registra. Quien nunca sincroniza
//    no la descarga.
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./config";

const AUTH_STORAGE_KEY = "english-app-auth";

const OUTBOX_KEY = "english-app-sync-outbox";
const META_KEY = "english-app-sync-meta";
const PULL_OVERLAP_MS = 5000; // margen por si dos escrituras se cruzan en el servidor
const PAGE = 1000;
const PUSH_CHUNK = 500;

export const syncConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

// ---- almacenamiento local de la cola y del estado (inyectable para tests) ----
let storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* modo privado: la cola vive solo en memoria de esta sesión */
    }
  },
};
export function _setStorage(s) {
  storage = s;
}

function readJSON(key, fallback) {
  try {
    const raw = storage.get(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function writeJSON(key, value) {
  storage.set(key, JSON.stringify(value));
}

// ---- cliente de Supabase (perezoso: import dinámico) ----
let clientPromise = null;
const authListeners = new Set();
export function hasStoredSession() {
  return Boolean(storage.get(AUTH_STORAGE_KEY));
}
// Devuelve una promesa con el cliente (o null si no hay configuración).
export function getClient() {
  if (!syncConfigured) return Promise.resolve(null);
  if (!clientPromise) {
    clientPromise = import("@supabase/supabase-js").then(({ createClient }) => {
      const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, storageKey: AUTH_STORAGE_KEY },
      });
      sb.auth.onAuthStateChange((_event, session) => authListeners.forEach((cb) => cb(session)));
      return sb;
    });
    clientPromise.catch(() => (clientPromise = null)); // sin red: se reintentará
  }
  return clientPromise;
}

// ¿Responde el servidor de sincronización? Distingue «no hay red» de «el
// proyecto de Supabase no existe o está pausado» para dar un mensaje claro.
export async function serverReachable(timeoutMs = 6000) {
  if (!syncConfigured) return false;
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    await fetch(`${SUPABASE_URL}/auth/v1/health`, { headers: { apikey: SUPABASE_ANON_KEY }, signal: ctl.signal });
    return true; // cualquier respuesta HTTP = el servidor existe
  } catch {
    return false;
  } finally {
    clearTimeout(t);
  }
}

// ---- cola de cambios locales ----
// outbox = { [key]: { value: string | null, ts: number } }   (null = borrado)
export function enqueue(changes, now = Date.now()) {
  if (!changes.length) return;
  const ob = readJSON(OUTBOX_KEY, {});
  for (const [key, value] of changes) ob[key] = { value, ts: now };
  writeJSON(OUTBOX_KEY, ob);
}

export function pendingCount() {
  return Object.keys(readJSON(OUTBOX_KEY, {})).length;
}

export function clearOutbox() {
  writeJSON(OUTBOX_KEY, {});
}

// Este dispositivo pasa a ser de `userId` sin subir lo local (se usa cuando lo
// local era de otra persona o se descarta): el próximo tirón lo trae todo.
export function claimDevice(userId) {
  setMeta({ userId, lastPull: 0, project: SUPABASE_URL });
}

// Qué hacer con lo local cuando entra `userId` en este dispositivo:
//  "seed" → lo local no tiene dueño: se sube a esta cuenta (unión).
//  "wipe" → lo local es de otra persona: se vacía y se baja lo de esta cuenta.
//  "none" → ya era de esta persona: sincronización normal.
// Si el dueño guardado es de OTRO proyecto de Supabase (p. ej. el de antes,
// que ya no existe), sus identificadores no significan nada aquí: lo local se
// trata como sin dueño y se sube («seed»), nunca se borra.
export function localOwner() {
  const meta = getMeta();
  return meta.project === SUPABASE_URL ? meta.userId : null;
}
export function ownershipAction(userId) {
  const owner = localOwner();
  if (owner && owner !== userId) return "wipe";
  if (!owner) return "seed";
  return "none";
}

export function resetMeta() {
  writeJSON(META_KEY, { lastPull: 0, userId: null, lastSync: null });
}

export function getMeta() {
  return readJSON(META_KEY, { lastPull: 0, userId: null, lastSync: null });
}
function setMeta(patch) {
  writeJSON(META_KEY, { ...getMeta(), ...patch });
}

// Primera sincronización de un usuario en este dispositivo: se sube todo lo
// local con una marca de tiempo mínima (1). Así, si la nube ya tiene esa clave,
// gana la nube; si no la tiene, se sube. Resultado: la unión de ambos.
export function seedFromLocal(localMap, userId) {
  const meta = getMeta();
  if (meta.userId === userId && meta.project === SUPABASE_URL) return false;
  const ob = readJSON(OUTBOX_KEY, {});
  for (const [key, value] of Object.entries(localMap)) {
    if (!(key in ob)) ob[key] = { value, ts: 1 };
  }
  writeJSON(OUTBOX_KEY, ob);
  setMeta({ userId, lastPull: 0, project: SUPABASE_URL });
  return true;
}

export async function push(sb) {
  const entries = Object.entries(readJSON(OUTBOX_KEY, {}));
  for (let i = 0; i < entries.length; i += PUSH_CHUNK) {
    const chunk = entries.slice(i, i + PUSH_CHUNK);
    const items = chunk.map(([key, e]) => ({
      key,
      value: e.value,
      deleted: e.value === null,
      updated_at: e.ts,
    }));
    const { error } = await sb.rpc("sync_push", { items });
    if (error) throw error;
    // Quitar de la cola solo lo enviado que no haya cambiado mientras tanto.
    const cur = readJSON(OUTBOX_KEY, {});
    for (const [key, e] of chunk) {
      const c = cur[key];
      if (c && c.ts === e.ts && c.value === e.value) delete cur[key];
    }
    writeJSON(OUTBOX_KEY, cur);
  }
  return entries.length;
}

// `apply(changes)` recibe [[key, value|null], ...] y lo escribe en local.
export async function pull(sb, apply) {
  const meta = getMeta();
  const since = Math.max(0, (meta.lastPull || 0) - PULL_OVERLAP_MS);
  let maxTs = meta.lastPull || 0;
  let applied = 0;
  for (let offset = 0; ; offset += PAGE) {
    const { data, error } = await sb
      .from("progress")
      .select("key,value,deleted,updated_at,server_ts")
      .gt("server_ts", since)
      .order("server_ts", { ascending: true })
      .order("key", { ascending: true })
      .range(offset, offset + PAGE - 1);
    if (error) throw error;
    const rows = data || [];
    const ob = readJSON(OUTBOX_KEY, {});
    const changes = [];
    for (const r of rows) {
      if (r.server_ts > maxTs) maxTs = r.server_ts;
      const local = ob[r.key];
      if (local && local.ts >= r.updated_at) continue; // lo local es más nuevo: se subirá
      if (local) delete ob[r.key]; // lo remoto es más nuevo: descartar lo pendiente
      changes.push([r.key, r.deleted ? null : r.value]);
    }
    writeJSON(OUTBOX_KEY, ob);
    if (changes.length) {
      await apply(changes);
      applied += changes.length;
    }
    if (rows.length < PAGE) break;
  }
  setMeta({ lastPull: maxTs, lastSync: Date.now() });
  return applied;
}

// ---- sesión ----
export async function currentSession() {
  if (!hasStoredSession()) return null; // nunca ha entrado: no cargar la librería
  const sb = await getClient();
  if (!sb) return null;
  const { data } = await sb.auth.getSession();
  return data?.session || null;
}

// Se registra sin cargar la librería; empieza a avisar cuando exista el cliente.
export function onAuthChange(cb) {
  authListeners.add(cb);
  return () => authListeners.delete(cb);
}

export async function signIn(email, password) {
  const sb = await getClient();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

// Devuelve true si hay que confirmar el email antes de poder entrar.
export async function signUp(email, password, name) {
  const redirect = window.location.origin + ((import.meta.env && import.meta.env.BASE_URL) || "/");
  const sb = await getClient();
  const { data, error } = await sb.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: redirect, data: name ? { name } : undefined },
  });
  if (error) throw error;
  return !data.session;
}

// Solo cierra la sesión; vaciar lo local lo decide quien llama (progress.jsx).
export async function signOut() {
  const sb = await getClient();
  if (sb) await sb.auth.signOut();
}

// Nombre visible de la cuenta (metadata del registro) o, si no hay, el email.
export function displayName(user) {
  const n = user?.user_metadata?.name?.trim();
  if (n) return n;
  const local = (user?.email || "").split("@")[0];
  return local ? local.charAt(0).toUpperCase() + local.slice(1) : null;
}
