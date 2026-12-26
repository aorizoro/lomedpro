// Saves each student's progress so it follows them between devices. No names, no email, no password:
// the browser holds one random key, and the server knows only its hash.
import { DurableObject } from "cloudflare:workers";

const COURSE = /^[a-z0-9-]{2,40}$/, MAX = 200 * 1024, MAX_COURSES = 60, PAIR_MS = 10 * 60e3, COOKIE = "__Host-me";
const ABC = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";            // no 0/O, 1/I/L: the code is read from one screen and typed on another
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const sha = async s => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const day = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jerusalem" });
const out = (o, st = 200, h = {}) => new Response(JSON.stringify(o), { status: st, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...h } });
const setKey = k => ({ "Set-Cookie": `${COOKIE}=${k}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax` });
const getKey = r => (/(?:^|;\s*)__Host-me=([0-9a-f]{32})(?:;|$)/.exec(r.headers.get("Cookie") || "") || [])[1] || "";

// The rule the course pages use to join two devices (merge in kit/template/engine.js). Keep both the same.
const merge = (a, b, newer) => {
  const o = { ...a };
  for (const k in b) {
    const x = a[k], y = b[k];
    if (x === undefined) o[k] = y;
    else if (k === "$fin" || k === "$did") { o[k] = { ...x }; for (const j in y) o[k][j] = k === "$did" ? Math.max(x[j] || 0, y[j]) : [...new Set((x[j] || "") + y[j])].join(""); }
    else if (k[0] === "$" && x && y && typeof x === "object" && typeof y === "object") o[k] = newer ? { ...x, ...y } : { ...y, ...x };
    else if (k[0] === "$") o[k] = newer ? y : x;
    else { const w = z => (z.ok ? 4 : 0) + (z.end ? 2 : 0) + (z.n || z.d ? 1 : 0); o[k] = w(y) > w(x) ? y : x; }
  }
  return o;
};
/** A page that is closing cannot answer "someone else saved meanwhile", so the server joins the two by itself. */
const joined = (mine, here) => {
  const a = JSON.parse(mine.s), b = JSON.parse(here.s), t = mine.ts, u = here.ts || 0;
  const o = (a.$rst || 0) > u ? a : (b.$rst || 0) > t ? b : merge(a, b, u > t);
  return { s: JSON.stringify(o), ts: Math.max(t, u), dev: "server", p: u > t ? here.p : mine.p };
};

// What one student did in a course, as short marks, for the counters (/numbers). Each mark is counted once per student, and only the counts leave this object.
// p:all took part · s:chapter started · k:chapter "I already know it" · i:chapter.idea understood · f:chapter.step finished · t:question tried · w:question answered wrong
const MARK = /^[a-z0-9][a-z0-9._-]{0,39}$/i, MAX_MARKS = 1500;
const marks = s => {
  const o = new Set(), add = (t, k) => { if (MARK.test(k) && o.size < MAX_MARKS) o.add(t + ":" + k); };
  let S; try { S = JSON.parse(s) || {}; } catch { return []; }
  const on = n => Object.entries(S[n] && typeof S[n] === "object" ? S[n] : {}).filter(x => x[1]);
  for (const [k] of on("$idea")) { add("i", k); add("s", k.split(".")[0]); }
  for (const [k, v] of on("$fin")) { add("s", k); for (const x of String(v).slice(0, 9)) add("f", k + "." + x); }
  for (const [k] of on("$known")) add("k", k);
  for (const k in S) {
    const z = S[k]; if (k[0] === "$" || !z || typeof z !== "object") continue;
    const bad = z.w || z.n > 0 || (z.end && !z.ok);
    if (bad || z.ok || z.end) { add("t", k); if (k[0] === "c") add("s", k.slice(1)); }
    if (bad) add("w", k);
  }
  if (o.size) add("p", "all");
  return [...o];
};

/** One student: the last saved progress of every course. */
export class Person extends DurableObject {
  async get(c) { return (await this.ctx.storage.get("c:" + c)) || { rev: 0, doc: null }; }
  /** Saves only on top of what the device has already seen (rev). Otherwise it returns what is here, and the page merges both. */
  async put(c, rev, doc, bye) {
    const now = await this.get(c), other = now.rev !== rev;
    if (other && bye && now.doc) try { doc = joined(doc, now.doc); rev = now.rev; } catch {}
    if (now.rev !== rev) return { conflict: true, ...now };
    const S = this.ctx.storage, isNew = !(await S.get("since")), d = day();
    if (!now.rev && (await S.list({ prefix: "c:" })).size >= MAX_COURSES) return { full: true };
    const next = { rev: rev + 1, doc, day: d }, firstToday = now.day !== d, firstAny = firstToday && (await S.get("last")) !== d;
    // new marks go out on the first save of a day, on every third save and when leaving. not on each one, to stay far from the free daily limit
    let fresh = [];
    if (firstToday || bye || next.rev % 3 === 0) { const had = (await S.get("m:" + c)) || [], h = new Set(had); fresh = marks(doc.s).filter(x => !h.has(x)); if (had.length + fresh.length > 2 * MAX_MARKS) fresh = []; if (fresh.length) await S.put("m:" + c, [...had, ...fresh]); }
    await S.put({ ["c:" + c]: next, ...(isNew ? { since: d } : {}), ...(firstAny ? { last: d } : {}) });
    return { rev: next.rev, isNew, firstToday, firstAny, fresh, ...(other ? { doc } : {}) };
  }
  async all() { const o = {}; for (const [k, v] of await this.ctx.storage.list({ prefix: "c:" })) o[k.slice(2)] = { p: v.doc.p ?? null, ts: v.doc.ts || 0 }; return o; }
  async wipe() { await this.ctx.storage.deleteAll(); }
}

/** A short code that connects one more device. Works once, for ten minutes. */
export class Pair extends DurableObject {
  async open(key) { if (await this.ctx.storage.get("k")) return false; await this.ctx.storage.put("k", key); await this.ctx.storage.setAlarm(Date.now() + PAIR_MS); return true; }
  async take() { const k = await this.ctx.storage.get("k"); if (!k) return ""; await this.ctx.storage.deleteAll(); await this.ctx.storage.deleteAlarm(); return k; }
  async alarm() { await this.ctx.storage.deleteAll(); }
}

const FEW = 5;
/** Counters only. n: day, course, what, how many. t: course, mark, how many students (since the start). Nothing here points at a person. */
export class Stats extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.q = ctx.storage.sql; this.left = {};
    this.q.exec("CREATE TABLE IF NOT EXISTS n(d TEXT, c TEXT, w TEXT, n INTEGER, PRIMARY KEY(d,c,w))");
    this.q.exec("CREATE TABLE IF NOT EXISTS t(c TEXT, w TEXT, n INTEGER, PRIMARY KEY(c,w)) WITHOUT ROWID");
  }
  // the pages are open to everyone, so a ceiling on how many different rows can be made: a stranger cannot fill the table with junk
  up(box, max, count, ins, upd, args, by) {
    if (this.left[box] === undefined) this.left[box] = max - count();
    if (this.left[box] <= 0) return void this.q.exec(upd, by, ...args);
    if (this.q.exec(ins, ...args, by).one().n === by) this.left[box]--;
  }
  async add(rows, c, fresh = []) {
    const d = day(); if (this.d !== d) { this.d = d; delete this.left.n; }
    for (const [x, w, by] of rows) this.up("n", 600, () => this.q.exec("SELECT COUNT(*) n FROM n WHERE d=?", d).one().n, "INSERT INTO n VALUES(?,?,?,?) ON CONFLICT(d,c,w) DO UPDATE SET n=n+excluded.n RETURNING n", "UPDATE n SET n=n+? WHERE d=? AND c=? AND w=?", [d, x, w], by);
    for (const w of fresh) this.up("t", 30000, () => this.q.exec("SELECT COUNT(*) n FROM t").one().n, "INSERT INTO t VALUES(?,?,?) ON CONFLICT(c,w) DO UPDATE SET n=n+excluded.n RETURNING n", "UPDATE t SET n=n+? WHERE c=? AND w=?", [c, w], 1);
  }
  // what everyone may see: the counts, but a mark of fewer than FEW students stays out, because in a small course it could point at someone.
  // kept for five minutes, so many visitors do not read the whole table again and again
  async open() {
    if (this.pub && Date.now() - this.pub.at < 300000) return this.pub.v;
    const r = await this.read(), v = { ...r, few: FEW, marks: r.marks.filter(x => x.w === "p:all" || x.n >= FEW) };
    this.pub = { at: Date.now(), v }; return v;
  }
  async read() { return { today: day(), rows: this.q.exec("SELECT d,c,w,n FROM n ORDER BY d DESC, c, w LIMIT 5000").toArray(), marks: this.q.exec("SELECT c,w,n FROM t").toArray() }; }
}

const person = async (env, key) => env.PERSON.get(env.PERSON.idFromName(await sha("limud:" + key)));
const stats = env => env.STATS.get(env.STATS.idFromName("all"));

/** Every action, for both ways in. Gives [what to answer, status, the key to keep: undefined = no change, "" = forget]. */
async function act(env, count, m, p, key, b, mayMake) {
  const need = () => { if (!key && mayMake) return key = rnd(16); };                                          // the first save makes the key
  const c = p.startsWith("p/") ? p.slice(2) : "";
  if (c) {
    if (!COURSE.test(c)) return [{ error: "course" }, 400];
    if (m === "GET") return [key ? await (await person(env, key)).get(c) : { rev: 0, doc: null }, 200];
    if (m === "PUT") {
      const d = b.doc;
      if (!d || typeof d.s !== "string" || !Number.isInteger(b.rev)) return [{ error: "doc" }, 400];
      const made = need(); if (!key) return [{ error: "key" }, 400];
      const r = await (await person(env, key)).put(c, b.rev, { s: d.s, ts: +d.ts || 0, dev: String(d.dev || "").slice(0, 40), p: Number.isFinite(d.p) ? Math.max(0, Math.min(100, Math.round(d.p))) : null }, b.bye === 1);
      if (r.conflict) return [{ rev: r.rev, doc: r.doc }, 409, made];
      if (r.full) return [{ error: "full" }, 429, made];
      const did = r.fresh.filter(x => x[0] === "i" || x[0] === "t").length;
      const rows = [...(r.isNew ? [["all", "new", 1]] : []), ...(r.firstAny ? [["all", "learn", 1]] : []), ...(r.firstToday ? [[c, "learn", 1]] : []), ...(did ? [[c, "did", did]] : [])];
      if (rows.length || r.fresh.length) count(rows, c, r.fresh);
      return [{ rev: r.rev, ...(r.doc ? { doc: r.doc } : {}) }, 200, made];
    }
  }
  if (p === "all" && m === "GET") return key ? [{ me: true, courses: await (await person(env, key)).all() }, 200, key] : [{ me: false, courses: {} }, 200];   // also renews the cookie
  if (p === "pair" && m === "POST") {
    const made = need(); if (!key) return [{ error: "key" }, 400];
    for (let i = 0; i < 5; i++) {
      const code = [...crypto.getRandomValues(new Uint8Array(6))].map(x => ABC[x % ABC.length]).join("");
      if (await env.PAIR.get(env.PAIR.idFromName(code)).open(key)) return [{ code, ms: PAIR_MS }, 200, made];
    }
    return [{ error: "busy" }, 503];
  }
  if (p === "join" && m === "POST") {
    const code = String(b.code || "").toUpperCase().replace(/[^0-9A-Z]/g, "");
    const k = code.length === 6 ? await env.PAIR.get(env.PAIR.idFromName(code)).take() : "";
    if (!k) return [{ error: "code" }, 404];
    if (k !== key) count([["all", "join", 1]]);
    return [{ ok: true }, 200, k];
  }
  if (p === "me" && m === "DELETE") { if (key) await (await person(env, key)).wipe(); return [{ ok: true }, 200, ""]; }
  if (p === "hit" && m === "POST") { if (!COURSE.test(b.c || "") || b.w !== "open") return [{ error: "hit" }, 400]; 
    // b.f: the first page this device opened today. t: phone or computer, i: iPhone or iPad, a: opened from the home screen
    count([[b.c, "open", 1], ...(b.f ? [["all", "dev", 1], ["all", b.t === "ph" ? "ph" : "pc", 1], ...(b.i ? [["all", "ios", 1]] : []), ...(b.i && b.a ? [["all", "iosapp", 1]] : [])] : [])]);
    return [{ ok: true }, 200]; }
  if (p === "numbers" && m === "POST") { if (!String(b.code || "").trim()) return [await stats(env).open(), 200]; if (!env.OWNER_H || (await sha("owner:" + String(b.code || "").trim())) !== env.OWNER_H) return [{ error: "code" }, 403]; return [await stats(env).read(), 200]; }
  return [{ error: "not found" }, 404];
}

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url), p = u.pathname, m = req.method, from = req.headers.get("Origin");
    if (!p.startsWith("/api/")) return env.ASSETS.fetch(req);
    const body = async () => { const t = await req.text(); if (t.length > MAX) throw out({ error: "too big" }, 413); try { return JSON.parse(t || "{}") || {}; } catch { throw out({ error: "json" }, 400); } };
    const count = (...a) => ctx.waitUntil(stats(env).add(...a).catch(e => console.error(e)));
    // the pages on GitHub: one plain POST that holds the method, the path and the browser's key (site/api.js). only from our own address
    const cors = p === "/api/x" && from === env.PAGES ? { "Access-Control-Allow-Origin": from, "Vary": "Origin" } : null;
    try {
      if (p === "/api/x") {
        if (!cors || m !== "POST") return out({ error: "origin" }, 403);
        const q = await body(), key = /^[0-9a-f]{32}$/.test(q.k || "") ? q.k : "";
        const [o, st, k] = await act(env, count, String(q.m || ""), String(q.p || ""), key, q.b || {}, false);
        return out(q.p === "join" && k ? { ...o, k } : o, st, cors);
      }
      if (m !== "GET" && from !== u.origin) return out({ error: "origin" }, 403);                             // only our own pages may write
      const [o, st, k] = await act(env, count, m, p.slice(5), getKey(req), m === "GET" ? {} : await body(), true);
      return out(o, st, k ? setKey(k) : k === "" ? { "Set-Cookie": `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` } : {});
    } catch (e) {
      if (e instanceof Response) { if (!cors) return e; const h = new Headers(e.headers); for (const x in cors) h.set(x, cors[x]); return new Response(e.body, { status: e.status, headers: h }); }
      console.error(e && e.stack || e); return out({ error: "server" }, 500, cors || {});
    }
  },
};
