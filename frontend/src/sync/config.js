// Configuración PÚBLICA de la sincronización (Supabase): Project URL y
// publishable key. La seguridad la ponen las políticas RLS de
// supabase/schema.sql y la lista de emails de supabase/allowlist.sql.
// NUNCA poner aquí la secret key ni la service_role.
//
// De dónde salen, por orden:
//  1. VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY al compilar (frontend/.env.local
//     en un Mac; variables del repositorio en GitHub Actions).
//  2. La copia guardada en este dispositivo (localStorage).
//  3. sync-config.json, que publica GitHub Pages a partir de esas variables:
//     así los Macs sin .env.local también se configuran solos
//     (ver refreshSyncConfig y main.jsx).
// Los valores no van en el código: el repositorio es público.

const env = import.meta.env || {};
const CACHE_KEY = "english-app-sync-config";
const PAGES_URL = "https://angelbe2226.github.io/english-app/";

function cached() {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    return c && c.url && c.key ? c : null;
  } catch {
    return null;
  }
}

const fromBuild = env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY ? { url: env.VITE_SUPABASE_URL, key: env.VITE_SUPABASE_ANON_KEY } : null;
const current = fromBuild || cached();

export const SUPABASE_URL = current?.url || "";
export const SUPABASE_ANON_KEY = current?.key || "";

const valid = (c) => c && typeof c.url === "string" && /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(c.url) && typeof c.key === "string" && c.key.length > 20;

// Pide sync-config.json (mismo sitio en Pages; Pages desde los Macs) y guarda
// la copia. Devuelve true si la configuración ha cambiado respecto a la que
// usa esta carga (hay que recargar para aplicarla).
export async function refreshSyncConfig() {
  if (fromBuild) return false;
  const base = typeof location !== "undefined" && location.hostname.endsWith("github.io") ? env.BASE_URL || "/" : PAGES_URL;
  try {
    const r = await fetch(`${base}sync-config.json?t=${Date.now()}`, { cache: "no-store" });
    if (!r.ok) return false;
    const c = await r.json();
    if (!valid(c)) return false;
    const next = { url: c.url.replace(/\/$/, ""), key: c.key };
    localStorage.setItem(CACHE_KEY, JSON.stringify(next));
    return next.url !== SUPABASE_URL || next.key !== SUPABASE_ANON_KEY;
  } catch {
    return false; // sin red: se queda la copia que haya
  }
}
