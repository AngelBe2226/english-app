// Tests de la lógica que no se ve pero rompe el progreso si falla.
// Ejecuta: npm test (o npm run check, que además valida CSS/contraste/contenido).
import test from "node:test";
import assert from "node:assert/strict";
import { displayOrder } from "../src/order.js";
import { rate, srsFromProgress, srsDiff, stats, levelFromXp } from "../src/srs.js";
import { parseHash, hashFor, isBlockId } from "../src/routes.js";
import { fmtNum } from "../src/format.js";
import { IDIOMS_PLUS, gapped } from "../src/data/idiomsPlus.js";
import * as sync from "../src/sync/engine.js";

const DAY = 86400000;
const NOW = Date.UTC(2026, 11, 24, 10);

test("displayOrder: permutación estable por semilla", () => {
  for (const n of [2, 3, 4, 7]) {
    const a = displayOrder("b09-s1q1", n);
    assert.deepEqual([...a].sort((x, y) => x - y), [...Array(n).keys()]);
    assert.deepEqual(displayOrder("b09-s1q1", n), a, "mismo orden en cada recarga");
  }
});

test("SRS: bien → 1 día, luego 3; otra vez → hoy y cuenta fallo", () => {
  let s = srsFromProgress({});
  s = rate(s, "v-1", "good", NOW);
  assert.equal(s.cards["v-1"].interval, 1);
  assert.equal(s.cards["v-1"].due, NOW + DAY);
  s = rate(s, "v-1", "good", NOW + DAY);
  assert.equal(s.cards["v-1"].interval, 3);
  s = rate(s, "v-1", "again", NOW + 4 * DAY);
  assert.equal(s.cards["v-1"].interval, 0);
  assert.equal(s.cards["v-1"].lapses, 1);
  assert.ok(s.cards["v-1"].ease >= 1.3);
});

test("SRS: racha sube en días seguidos y se reinicia si se salta uno", () => {
  let s = srsFromProgress({});
  s = rate(s, "a", "good", NOW);
  s = rate(s, "b", "good", NOW + DAY);
  assert.equal(s.meta.streak, 2);
  s = rate(s, "c", "good", NOW + 3 * DAY);
  assert.equal(s.meta.streak, 1);
  assert.equal(s.meta.bestStreak, 2);
});

test("SRS: srsFromProgress ignora valores corruptos y srsDiff solo devuelve lo tocado", () => {
  const s = srsFromProgress({ "srs:x": "{roto", "otra:clave": "1" });
  assert.deepEqual(s.cards, {});
  const next = rate(s, "x", "easy", NOW);
  const keys = Object.keys(srsDiff(s, next));
  assert.ok(keys.some((k) => k.endsWith("x")));
  assert.ok(keys.length <= 2, "tarjeta + meta");
});

test("SRS: stats y nivel coherentes", () => {
  const st = stats([{ id: "a" }, { id: "b" }], srsFromProgress({}), NOW);
  assert.equal(st.total, 2);
  assert.ok(levelFromXp(0) === 1 && levelFromXp(400) > levelFromXp(100));
});

test("Rutas: hash ↔ vista", () => {
  const isPanel = (v) => ["home", "idioms", "srs"].includes(v);
  assert.deepEqual(parseHash("#/idioms", isPanel), { view: "idioms", section: null });
  assert.deepEqual(parseHash("#/09/9.3", isPanel), { view: "09", section: "9.3" });
  assert.deepEqual(parseHash("#/no-existe", isPanel), { view: "home", section: null });
  assert.deepEqual(parseHash("", isPanel), { view: "home", section: null });
  assert.equal(hashFor("09", "9.3"), "#/09/9.3");
  assert.ok(isBlockId("01") && !isBlockId("1"));
});

test("Formato es-ES: punto de miles siempre", () => {
  assert.equal(fmtNum(1000), "1.000");
  assert.equal(fmtNum(999), "999");
  assert.equal(fmtNum(1234567), "1.234.567");
});

test("Idioms: cada ejemplo admite el ejercicio de huecos", () => {
  for (const it of IDIOMS_PLUS) {
    const g = gapped(it);
    assert.ok(g, `${it.id} ${it.en}`);
    assert.equal((g.before + g.answer + g.after), it.ex);
  }
});

test("Sync: la cola guarda solo el último valor por clave; lápidas = null", () => {
  const mem = new Map();
  sync._setStorage({ get: (k) => mem.get(k) ?? null, set: (k, v) => mem.set(k, v) });
  sync.clearOutbox();
  sync.enqueue([["b01-s1q1", "0"], ["b01-s1q2", "1"]], 100);
  sync.enqueue([["b01-s1q1", "2"], ["b01-s1q2", null]], 200);
  assert.equal(sync.pendingCount(), 2);
  const ob = JSON.parse(mem.get("english-app-sync-outbox"));
  assert.deepEqual(ob["b01-s1q1"], { value: "2", ts: 200 });
  assert.deepEqual(ob["b01-s1q2"], { value: null, ts: 200 });
});

test("Sync: siembra local sin pisar cambios pendientes y propiedad del dispositivo", () => {
  const mem = new Map();
  sync._setStorage({ get: (k) => mem.get(k) ?? null, set: (k, v) => mem.set(k, v) });
  sync.resetMeta();
  sync.clearOutbox();
  assert.equal(sync.ownershipAction("u1"), "seed");
  sync.enqueue([["k", "nuevo"]], 500);
  assert.equal(sync.seedFromLocal({ k: "viejo", j: "x" }, "u1"), true);
  const ob = JSON.parse(mem.get("english-app-sync-outbox"));
  assert.equal(ob.k.value, "nuevo", "lo pendiente no se pisa");
  assert.equal(ob.j.ts, 1, "lo sembrado pierde ante la nube");
  assert.equal(sync.ownershipAction("u1"), "none");
  assert.equal(sync.ownershipAction("u2"), "wipe");
});

test("Sync: un dueño de OTRO proyecto de Supabase no borra lo local (se siembra)", () => {
  const mem = new Map();
  sync._setStorage({ get: (k) => mem.get(k) ?? null, set: (k, v) => mem.set(k, v) });
  sync.clearOutbox();
  // Estado que dejó el proyecto antiguo: dueño sin campo `project`.
  mem.set("english-app-sync-meta", JSON.stringify({ userId: "viejo", lastPull: 123, lastSync: null }));
  assert.equal(sync.localOwner(), null);
  assert.equal(sync.ownershipAction("nuevo"), "seed", "nunca «wipe» por un id de otro proyecto");
  assert.equal(sync.seedFromLocal({ a: "1" }, "nuevo"), true);
  assert.equal(sync.ownershipAction("nuevo"), "none");
  assert.equal(sync.ownershipAction("otra"), "wipe", "dentro del mismo proyecto sí se respeta el dueño");
});
