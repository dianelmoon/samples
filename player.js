// Состояние, поиск треков в Internet Archive, анализ и воспроизведение
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = n => Math.floor(Math.random() * n);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const KEY = 'samples-app';
const newFilters = src => ({ g: '', y0: SRC[src].y0, y1: SRC[src].y1, st: [], b0: 0, b1: 0, half: true, k: -1, mode: 'any', match: true, rare: false });
const S = Object.assign({ theme: 'Porcelain', lang: (navigator.language || '').startsWith('ru') ? 'ru' : 'en', autoplay: true, src: 'lp', seen: false, crates: [], tracks: {}, clips: [], hist: [], an: {}, last: null }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
if (!SRC[S.src]) S.src = 'lp';
if (S.theme === 'Dark Orange') S.theme = 'Dark Blush';
if (!TH[S.theme]) S.theme = 'Porcelain';
S.f = Object.assign(newFilters(S.src), S.f);
// цель на день: days = { дата: [засчитано, цель в тот день] }, heard = { трек: когда засчитан }
const GOAL0 = { n: 15, sec: 20, start: 0, feed: true };
S.goal = Object.assign({ ...GOAL0, done: '' }, S.goal); S.days ||= {}; S.heard ||= {};
const dkey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const gday = (at = Date.now()) => { const d = new Date(at); d.setHours(d.getHours() - S.goal.start); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12); };
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
const gcount = () => S.days[dkey(gday())]?.[0] || 0;
const met = d => { const v = S.days[dkey(d)]; return !!v && v[0] >= v[1]; };
function countTrack(id) {
  const k = dkey(gday()); if (S.heard[id] && dkey(gday(S.heard[id])) === k) return false;
  for (const i in S.heard) if (Date.now() - S.heard[i] > 1728e5) delete S.heard[i];
  S.heard[id] = Date.now(); const v = S.days[k] ??= [0, 0]; v[0]++; v[1] = S.goal.n; save(); return true;
}
function streaks() {
  let run = met(gday()) ? 1 : 0, best = 0, n = 0, last = null;
  for (let d = plus(gday(), -1); met(d); d = plus(d, -1)) run++;
  for (const k of Object.keys(S.days).sort()) { const [y, m, q] = k.split('-').map(Number), d = new Date(y, m - 1, q, 12); if (!met(d)) { n = 0; last = null; continue; } n = last && dkey(plus(last, 1)) === k ? n + 1 : 1; last = d; best = Math.max(best, n); }
  return { run, best };
}

const t = k => (TX[k] || [k, k])[S.lang === 'ru' ? 1 : 0];
function pl(n, w) {
  const f = PL[w][S.lang === 'ru' ? 1 : 0];
  if (S.lang !== 'ru') return n + ' ' + f[n === 1 ? 0 : 1];
  const a = n % 10, b = n % 100;
  return n + ' ' + f[a === 1 && b !== 11 ? 0 : a > 1 && a < 5 && (b < 12 || b > 14) ? 1 : 2];
}
let saveT;
function save() { clearTimeout(saveT); saveT = setTimeout(saveNow, 150); }
function saveNow() {
  clearTimeout(saveT);
  S.hist = S.hist.slice(0, 200);
  const keep = new Set([...S.hist.map(h => h.id), ...S.clips.map(c => c.id), ...S.crates.flatMap(c => c.t)]);
  for (const o of [S.tracks, S.an]) for (const k in o) if (!keep.has(k)) delete o[k];
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { S.hist = S.hist.slice(0, 50); }
}
addEventListener('pagehide', saveNow);

/* ---------- поиск ---------- */
const IA = 'https://archive.org/';
async function getJSON(u) {
  const c = new AbortController(), to = setTimeout(() => c.abort(), 20000);
  try { const r = await fetch(u, { signal: c.signal }); if (!r.ok) throw new Error('http ' + r.status); return await r.json(); }
  finally { clearTimeout(to); }
}
const filtered = () => { const f = S.f, s = SRC[S.src]; return !!(f.g || f.st.length || f.b1 || f.k >= 0 || f.rare || f.y0 > s.y0 || f.y1 < s.y1); };
function query(wide) {
  const f = S.f, s = SRC[S.src], q = [s.q, 'mediatype:audio'];
  if (s.radio) {
    const r = rnd(100), k = f.g || (r < 40 ? 'voices' : r < 70 ? 'jingles' : r < 85 ? 'ads' : 'idents');
    q[0] = RADIO[k] || `${s.q} AND subject:"${k}"`;
    if (f.rare) q.push('downloads:[0 TO 300]');
    return q.join(' AND ');
  }
  let a = f.y0, b = f.y1;
  // без узких фильтров берём случайный отрезок лет: так архив не повторяется
  if (!wide && !f.st.length && b - a > 3) { a = f.y0 + rnd(b - a - 1); b = a + 2; }
  if (!s.any || f.y0 > s.y0 || f.y1 < s.y1) q.push(`year:[${a} TO ${b}]`);
  else if (!wide && !f.g && !f.rare) { const c = 'abcdefghijklmnopqrstuvwxyz'[rnd(26)]; q.push(`identifier:(${c}* OR ${c.toUpperCase()}*)`); }
  if (s.not && !f.g) q.push(`NOT subject:(${s.not})`);
  if (f.g === 'stage') q.push('(subject:"stage & screen" OR subject:soundtrack)');
  else if (f.g) q.push(`subject:"${f.g}"`);
  else if (S.src === 'lp' && !f.st.length) q.push('NOT subject:classical', 'NOT subject:"non-music"', 'NOT subject:"spoken word"', 'NOT subject:"children\'s"', 'NOT subject:comedy', 'NOT title:(concerto OR concertos OR symphony OR symphonies OR sonata OR sonatas OR cantata OR requiem OR quartets OR opera)', 'NOT creator:(bach OR mozart OR beethoven OR brahms OR schubert OR chopin OR haydn OR handel OR vivaldi OR verdi OR wagner OR tchaikovsky OR schumann OR liszt OR debussy OR puccini)');
  if (S.src === 'lp' && f.st.length) q.push('(' + f.st.map(x => x === 'Bossa Nova' ? 'subject:"bossa nova" OR subject:bossanova' : `subject:"${x}"`).join(' OR ') + ')');
  if (f.rare) q.push(`downloads:[0 TO ${S.src === 'lp' ? 500 : 150}]`);
  return q.join(' AND ');
}
const counts = {};
async function docs() {
  const rows = 40;
  for (const wide of [0, 1]) {
    const q = query(wide), base = IA + 'advancedsearch.php?output=json&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=year&fl[]=subject&rows=' + rows + '&q=' + encodeURIComponent(q);
    const sort = '&sort[]=' + encodeURIComponent(['identifier asc', 'identifier desc', 'downloads asc', 'date asc', 'titleSorter asc'][rnd(5)]);
    let n = counts[q], r;
    if (n === undefined) { r = (await getJSON(base + sort + '&page=1')).response; n = counts[q] = r.numFound; }
    if (!n) continue;
    const pg = 1 + rnd(Math.min(Math.ceil(n / rows), 200));
    // первый запрос сразу отдаёт и число, и треки: второй не нужен
    if (!r) r = (await getJSON(base + sort + '&page=' + pg)).response;
    const d = r.docs; for (let i = d.length - 1; i > 0; i--) { const j = rnd(i + 1); [d[i], d[j]] = [d[j], d[i]]; }
    if (d.length) return d;
  }
  return [];
}
const one = v => Array.isArray(v) ? v[0] : v;
const secs = v => { if (!v) return 0; const p = String(v).split(':').map(Number); return p.reduce((a, b) => a * 60 + b, 0) || 0; };
const tidy = s => String(s || '').replace(/\.(mp3|flac|wav)$/i, '').replace(/^.*\//, '').replace(/_/g, ' ').replace(/^\s*(disc\s*\d+\s*)?\d{1,2}([.\-]\d{1,2})?\s*[.\-)]*\s+/i, '').trim();
const caps = s => s.length > 3 && s === s.toUpperCase() ? s.toLowerCase().replace(/(^|[\s\-(/.])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()) : s;
const human = s => { const m = /^([^,]+), ([^,\d]+?)(, .*)?$/.exec(s || ''); return caps(m && !/&|and |orchestra/i.test(m[1]) ? m[2] + ' ' + m[1] : (s || '')); };
async function resolve(d) {
  const m = await getJSON(IA + 'metadata/' + encodeURIComponent(d.identifier));
  if (m.is_dark || !m.files) return null;
  const s = SRC[S.src], ok = m.files.filter(f => /mp3/i.test(f.format || '') && f.private !== 'true' && !/sample|_64kb|_vbr\.m3u/i.test(f.name)).map(f => ({ ...f, len: secs(f.length) })).filter(f => s.cut ? f.len >= (s.radio ? 4 : 45) && f.len < 4 * 3600 : f.len >= 45 && f.len <= 900 && +f.size < 18e6);
  if (!ok.length) return null;
  const f = ok[S.src === '78' ? 0 : rnd(ok.length)], md = m.metadata || {};
  let title = caps(tidy(f.title || (ok.length === 1 ? one(md.title) : f.name)) || one(md.title) || '—');
  const year = String(d.year || one(md.year) || one(md.date) || '').slice(0, 4);
  let artist = human(one(md.creator) || one(f.creator) || f.artist || '');
  if (s.cut && !artist) { const p = /^(.{2,60}?)\s+[-–—]\s+(.+)$/.exec(title); if (p && !s.radio) { artist = p[1]; title = p[2]; } }
  else if (artist && title.toLowerCase().startsWith(artist.toLowerCase() + ' - ')) title = title.slice(artist.length + 3).trim();
  if (s.radio && !artist) artist = [].concat(md.subject || []).flatMap(v => v.split(/[;,]/)).map(v => v.trim()).find(v => v.length < 40 && !/^(otr|old.?time.?radio|comedy|drama|radio|mystery|detective|horror|western|adventure|jingles?|vintage|broadcast|\d+)/i.test(v)) || '';
  const x = { id: d.identifier + '/' + f.name, item: d.identifier, title, artist, album: one(md.title) || '', year, url: IA + 'download/' + d.identifier + '/' + f.name.split('/').map(encodeURIComponent).join('/'), len: f.len, c: 'abcd'[[...d.identifier].reduce((a, c) => a + c.charCodeAt(0), 0) % 4] };
  if (s.cut && f.len > s.cut) {
    const r = Math.random(), part = !s.radio ? '' : r < .4 ? 'a' : r < .6 ? 'z' : 'm', bps = f.size / f.len;
    const off = part === 'a' ? 0 : part === 'z' ? f.len - CUT - 1 : Math.floor(20 + Math.random() * (f.len - CUT - 40));
    const b = Math.floor(off * bps); x.range = [b, Math.min(+f.size - 1, Math.floor(b + CUT * bps))]; x.off = Math.round(off); x.id += '#' + x.off; x.len = CUT;
    if (part) x.part = part; else x.hi = true;
    await prep(x);
  }
  return x;
}
/* ---------- куски длинных записей ---------- */
const CUT = 75, BL = new Map(), making = {};
const srcOf = x => x.range ? BL.get(x.id) : x.url;
// начало первого целого mp3-кадра: кусок вырезан с середины
function sync(u) {
  const R = [44100, 48000, 32000], K1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], K2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];
  const size = i => {
    if (u[i] !== 255 || (u[i + 1] & 0xE6) !== 0xE2) return 0;
    const v = (u[i + 1] >> 3) & 3, b = u[i + 2] >> 4, r = (u[i + 2] >> 2) & 3; if (v === 1 || !b || b > 14 || r > 2) return 0;
    const sr = R[r] >> (v === 3 ? 0 : v === 2 ? 1 : 2); return Math.floor((v === 3 ? 144 * K1[b] : 72 * K2[b]) * 1000 / sr) + ((u[i + 2] >> 1) & 1);
  };
  for (let i = 0; i < Math.min(u.length - 4, 60000); i++) { const a = size(i), b = a && size(i + a); if (b && size(i + a + b)) return i; }
  return 0;
}
function wav(a) {
  const n = a.numberOfChannels, sr = a.sampleRate, skip = Math.min(a.length >> 1, Math.floor(sr * .06)), L = a.length - skip, v = new DataView(new ArrayBuffer(44 + L * n * 2)), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + L * n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, n, true); v.setUint32(24, sr, true); v.setUint32(28, sr * n * 2, true); v.setUint16(32, n * 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, L * n * 2, true);
  const pcm = new Int16Array(v.buffer, 44), fade = Math.floor(sr * .03);
  for (let c = 0; c < n; c++) { const d = a.getChannelData(c); for (let i = 0; i < L; i++) pcm[i * n + c] = clamp(d[i + skip], -1, 1) * Math.min(1, i / fade, (L - i) / fade) * 32767; }
  return new Blob([v.buffer], { type: 'audio/wav' });
}
function prep(x) {
  if (BL.has(x.id)) return Promise.resolve();
  return making[x.id] ??= (async () => {
    const c = new AbortController(), to = setTimeout(() => c.abort(), 25000);
    try {
      const r = await fetch(x.url, { signal: c.signal, headers: { Range: `bytes=${x.range[0]}-${x.range[1]}` } }); if (r.status !== 206) throw new Error('range ' + r.status);
      const u = new Uint8Array(await r.arrayBuffer()), i = sync(u), ctx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(x.hi ? 2 : 1, 1, x.hi ? 44100 : 24000);
      const a = await ctx.decodeAudioData(u.slice(i).buffer); if (a.duration < 5) throw new Error('short');
      x.len = a.duration - .06;
      for (const k of BL.keys()) { if (BL.size < 6) break; if (P.a.some(e => e.dataset.id === k)) continue; URL.revokeObjectURL(BL.get(k)); BL.delete(k); }
      BL.set(x.id, URL.createObjectURL(wav(a)));
    } finally { clearTimeout(to); delete making[x.id]; }
  })();
}
const matchKeys = (k, m) => m ? [[k, 1], [(k + 3) % 12, 0], [(k + 5) % 12, 1], [(k + 7) % 12, 1]] : [[k, 0], [(k + 9) % 12, 1], [(k + 5) % 12, 0], [(k + 7) % 12, 0]];
function fits(a) {
  const f = S.f;
  if (f.b1) { const ok = b => b >= f.b0 && b <= f.b1; if (!a.bpm || !(ok(a.bpm) || f.half && (ok(a.bpm / 2) || ok(a.bpm * 2)))) return false; }
  if (f.k >= 0) {
    const ms = f.mode === 'any' ? [0, 1] : [f.mode === 'minor' ? 1 : 0];
    if (!ms.some(m => (f.match ? matchKeys(f.k, m) : [[f.k, m]]).some(([k, x]) => k === a.k && x === a.m))) return false;
  } else if (f.mode !== 'any' && a.m !== (f.mode === 'minor' ? 1 : 0)) return false;
  return true;
}
const measured = () => S.f.b1 || S.f.k >= 0 || S.f.mode !== 'any';

/* ---------- анализ ---------- */
let worker, wid = 0; const waits = {};
function work(x, sr) {
  if (!worker) { worker = new Worker('worker.js'); worker.onmessage = e => { waits[e.data.id]?.(e.data); delete waits[e.data.id]; }; }
  return new Promise(r => { const id = ++wid; waits[id] = r; worker.postMessage({ x, sr, id }, [x.buffer]); });
}
async function analyse(url, signal, part) {
  const r = await fetch(url, { signal, headers: part ? { Range: 'bytes=0-' + part } : {} });
  if (!r.ok) throw new Error('http ' + r.status);
  const buf = await r.arrayBuffer(), ctx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 22050);
  const a = await ctx.decodeAudioData(buf), n = a.numberOfChannels, x = new Float32Array(a.getChannelData(0));
  if (n > 1) { const b = a.getChannelData(1); for (let i = 0; i < x.length; i++) x[i] = (x[i] + b[i]) / 2; }
  if (signal?.aborted) throw new DOMException('', 'AbortError');
  return { ...await work(x, a.sampleRate), dur: a.duration };
}

/* ---------- очередь ленты ---------- */
const Q = { list: [], i: -1, pool: [], token: 0, busy: null, state: 'idle', crate: null };
const cur = () => Q.list[Q.i];
async function nextTrack(tk) {
  const used = new Set([...Q.list.map(x => x.item), ...S.hist.slice(0, 80).map(h => S.tracks[h.id]?.item)]);
  const albums = new Set(Q.list.slice(-6).map(x => x.album));
  if (measured()) return nextMeasured(tk, used);
  let dry = 0, err = 0;
  for (let n = 0; n < 16 && tk === Q.token;) {
    if (!Q.pool.length) { const d = await docs(); if (tk !== Q.token) return null; Q.pool = d.slice(0, 6); if (!Q.pool.length) { if (++dry > 1) return null; continue; } }
    const batch = Q.pool.splice(0, SRC[S.src].cut ? 2 : 3); n += batch.length;
    const jobs = batch.map(async d => {
      if (used.has(d.identifier) && n < 10) throw 0;
      const x = await resolve(d).catch(e => { err++; throw e; });
      if (!x || (n < 10 && albums.has(x.album))) throw 0;
      albums.add(x.album); return x;
    });
    // показываем первый ответивший, остальные добавятся в конец ленты
    const x = await Promise.any(jobs).catch(() => null);
    if (x) { jobs.forEach(j => j.then(y => { if (y !== x && tk === Q.token && !Q.crate) { Q.list.push(y); UI.ready(); } }).catch(() => {})); return [x]; }
    if (err >= 4 && !navigator.onLine) throw new TypeError('offline');
  }
  return null;
}
// Темп и тональность меряем сами: пять треков сразу, побеждает первый подходящий
async function nextMeasured(tk, used) {
  const stop = new AbortController(), end = Date.now() + 90000; let hit = null, err = 0, dry = 0, wait = null;
  const more = () => wait ??= docs().then(d => { if (tk !== Q.token) return; Q.pool.push(...d.slice(0, 12)); if (!d.length) dry++; }).finally(() => { wait = null; });
  const run = async () => {
    while (!hit && tk === Q.token && dry < 3 && err < 25 && Date.now() < end) {
      const d = Q.pool.shift();
      if (!d) { await more(); continue; }
      if (used.has(d.identifier)) { if (Q.pool.length === 0) dry += .5; continue; }
      try {
        const x = await resolve(d); if (!x || hit) continue;
        const a = x.range ? await analyse(srcOf(x), stop.signal) : await analyse(x.url, stop.signal, 700000);
        if (!hit && fits(a)) { x.pre = { bpm: a.bpm, k: a.k, m: a.m }; hit = x; stop.abort(); }
      } catch (e) { if (hit) return; err++; if (!navigator.onLine) throw new TypeError('offline'); }
    }
  };
  let bad = null; await Promise.all(Array.from({ length: 5 }, () => run().catch(e => { bad = e; })));
  if (hit) return [hit]; if (bad) throw bad; return null;
}
async function fill() {
  const tk = Q.token; if (Q.busy === tk || Q.crate) return;
  Q.busy = tk;
  try {
    while (tk === Q.token && Q.list.length - 1 - Q.i < 2) {
      Q.state = 'loading';
      const x = await nextTrack(tk);
      if (tk !== Q.token) break;
      if (!x) { Q.state = 'none'; break; }
      Q.list.push(...x); Q.state = 'idle'; UI.ready();
    }
  } catch (e) { if (tk === Q.token) Q.state = 'offline'; }
  if (tk !== Q.token) return;
  Q.busy = null; UI.ready();
}
function resetFeed() { Q.token++; Q.pool = []; Q.crate = null; Q.list = Q.list.slice(0, Q.i + 1); Q.state = 'loading'; fill(); }

/* ---------- плеер ---------- */
const P = { a: [new Audio(), new Audio()], n: 0, on: false, loop: null, fails: 0, env: null, ctl: null };
P.a.forEach(a => { a.preload = 'auto'; a.playsInline = true; });
const au = () => P.a[P.n];
let unlocked = false;
// iPhone разрешает звук только после касания: «открываем» оба плеера сразу
function unlock() {
  if (unlocked) return; unlocked = true;
  for (const o of P.a) {
    if (o === au() && o.dataset.id) continue;
    if (!o.dataset.id) o.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
    o.muted = true;
    Promise.resolve(o.play()).catch(() => {}).finally(() => { o.muted = false; if (!(o === au() && P.on)) o.pause(); });
  }
}
function load(x, play = true) {
  if (!x?.url) { au().pause(); return; }
  P.want = play;
  if (P.pend === x.id && !BL.has(x.id)) return; // кусок уже готовится
  P.pend = null; P.ctl?.abort();
  if (x.range && !BL.has(x.id)) {
    P.pend = x.id; au().pause(); P.on = false; P.loop = null; P.env = null; UI.play();
    prep(x).then(() => { if (P.pend === x.id) load(x, P.want); }).catch(() => { if (P.pend !== x.id) return; P.pend = null; if (navigator.onLine) UI.toast(t('skip')); else UI.fail(); }); return;
  }
  const old = au(), pre = P.a[1 - P.n];
  if (pre.dataset.id !== x.id || (x.range && pre.src !== srcOf(x))) { pre.src = srcOf(x); pre.dataset.id = x.id; }
  P.n = 1 - P.n; old.pause(); P.loop = null; P.env = null; pre.muted = false;
  try { if (pre.readyState) pre.currentTime = 0; } catch {}
  if (play) toPlay(); else P.on = false;
  S.tracks[x.id] = x;
  P.ctl?.abort(); P.ctl = new AbortController(); const sg = P.ctl.signal;
  if (x.pre && !S.an[x.id]) S.an[x.id] = { ...x.pre };
  // волну считаем, только если на треке задержались
  setTimeout(() => {
    if (sg.aborted) return;
    analyse(srcOf(x), sg).then(r => {
      if (x.part) { r.bpm = 0; r.k = -1; } // у речи темпа и тональности нет
      const o = S.an[x.id] || {};
      const keep = o.man || (x.pre && o.bpm !== undefined && !fits(r));
      S.an[x.id] = { ...o, bpm: keep ? o.bpm : r.bpm || o.bpm || 0, k: keep ? o.k : r.k, m: keep ? o.m : r.m, w: r.w };
      if (cur()?.id === x.id) { P.env = r.env; UI.analysed(x); } save();
    }).catch(() => {});
  }, 1200);
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: x.title, artist: x.artist || t('unknown'), album: x.album, artwork: [{ src: 'icon.png', sizes: '512x512', type: 'image/png' }] });
}
function toPlay() { const a = au(); P.on = true; UI.play(); Promise.resolve(a.play()).catch(e => { if (a === au() && e.name === 'NotAllowedError') { P.on = false; UI.play(); } }); }
function toPause() { P.on = false; au().pause(); UI.play(); }
const toggle = () => P.pend ? void (P.want = !P.want) : P.on ? toPause() : toPlay();
function preload() { const n = Q.list[Q.i + 1], o = P.a[1 - P.n]; if (n?.url && o.dataset.id !== n.id && !P.loop && srcOf(n)) { o.src = srcOf(n); o.dataset.id = n.id; } }
// считаем только реально прозвучавшие секунды: перемотка не в счёт
const H = { id: '', s: 0, t: null };
P.a.forEach(a => {
  for (const n of ['seeking', 'pause']) a.addEventListener(n, () => { if (a === au()) H.t = null; });
  a.addEventListener('timeupdate', () => {
    if (a !== au() || !a.dataset.id || a.muted || a.paused || a.seeking) return;
    const id = a.dataset.id, c = a.currentTime; if (H.id !== id) { H.id = id; H.s = 0; H.t = null; }
    if (H.t !== null && c > H.t && c - H.t < 5) H.s += c - H.t; H.t = c;
    if (H.s >= Math.min(S.goal.sec, (a.duration || 1e9) * .8) && countTrack(id)) UI.counted();
  });
  a.addEventListener('playing', () => { if (a === au() && a.dataset.id && !a.muted) { P.fails = 0; P.on = true; UI.play(); setTimeout(() => a === au() && preload(), 1500); } });
  a.addEventListener('ended', () => { if (a !== au() || !a.dataset.id) return; if (P.loop) { a.currentTime = P.loop.a; a.play(); } else if (S.autoplay && UI.next(true)) return; else { P.on = false; UI.play(); } });
  a.addEventListener('error', () => {
    if (a !== au() || !a.dataset.id) return;
    P.on = false; UI.play();
    if (!navigator.onLine || ++P.fails > 3) { UI.fail(); return; }
    UI.toast(t('skip')); setTimeout(() => a === au() && UI.next(true), 700);
  });
});
if ('mediaSession' in navigator) for (const [k, f] of [['play', () => toPlay()], ['pause', () => toPause()], ['nexttrack', () => UI.next()], ['previoustrack', () => UI.prev()]]) try { navigator.mediaSession.setActionHandler(k, f); } catch {}
