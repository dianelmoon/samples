// Интерфейс: лента, страницы, шторки, микроанимации
const IC = {
  down: '<path d="M12 4.500v10.500M7.500 11l4.500 4.500 4.500-4.500M5.500 19.500h13"/>',
  flag: '<path d="M6.5 20V4.500M6.500 5.500h11l-2.800 4 2.800 4h-11"/>', left: '<path d="m14.500 6.500-5.500 5.500 5.500 5.500"/>',
  sliders: '<path d="M4 8h9M19 8h1M4 16h1M11 16h9"/><circle cx="16" cy="8" r="2.6"/><circle cx="8" cy="16" r="2.6"/>', share: '<path d="M12 15V4M8 7.5 12 3.8l4 3.7M6 11.5v7.7h12v-7.7"/>',
  heart: '<path d="M12 19.5S4.5 15 4.5 9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7.5 1.6C19.5 15 12 19.5 12 19.5Z"/>', cut: '<path d="M5 5v14M19 5v14M9 10v4M12 8v8M15 10v4"/>', metro: '<path d="M9 4.5h6l3.5 15h-13zM12 15.5l5-8"/>',
  disc: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.6"/>', box: '<path d="M4.5 9.5h15v9.5h-15zM6.5 6.5h11M8.5 3.7h7"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  back: '<path d="M19 12H5M10.5 6.5 5 12l5.5 5.5"/>', right: '<path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5"/>', plus: '<path d="M12 5.5v13M5.5 12h13"/>', minus: '<path d="M5.5 12h13"/>', search: '<circle cx="11" cy="11" r="6"/><path d="m15.5 15.5 4 4"/>',
  more: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="2.6"/>', reset: '<path d="M5 12a7 7 0 1 0 2.3-5.2L5 9M5 4.8V9h4.2"/>', chev: '<path d="m9.5 6.5 5.5 5.5-5.5 5.5"/>', check: '<path d="m5.5 12.5 4.3 4.2 8.7-9"/>',
  play: '<path d="M8.5 5.8v12.4L18.5 12z" fill="currentColor"/>', pause: '<path d="M9 6.5v11M15 6.5v11" stroke-width="3"/>', loop: '<path d="M5 11V9.5A2.5 2.5 0 0 1 7.5 7H19l-3-3M19 13v1.5a2.5 2.5 0 0 1-2.5 2.5H5l3 3"/>',
  up: '<path d="M12 19V5M6.5 10.5 12 5l5.5 5.5"/>', pen: '<path d="m5 19 .8-3.8L15.5 5.5l3 3L8.8 18.2z"/>', sort: '<path d="M5 7h14M5 12h9M5 17h5"/>', trash: '<path d="M5 7h14M9.5 7V4.8h5V7M7 7l.8 12h8.4L17 7"/>', x: '<path d="m7 7 10 10M17 7 7 17"/>',
  folder: '<path d="M4 7h6l2 2h8v10H4z"/>', radio: '<rect x="4" y="9" width="16" height="10" rx="2"/><circle cx="9" cy="14" r="2.4"/><path d="M14.5 12.5h2.500M14.5 15.500h2.500M7 9l9-4.500"/>',
  tape: '<rect x="3.500" y="6" width="17" height="12" rx="2.500"/><circle cx="8.500" cy="11.500" r="1.800"/><circle cx="15.500" cy="11.500" r="1.800"/><path d="M10.300 11.500h3.400M7.500 18l1.500-2.500h6l1.500 2.500"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 4v2.2M12 17.8V20M4 12h2.2M17.8 12H20M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6"/>', link: '<path d="M8 16 17 7M10 7h7v7"/>'
};
const ic = (n, z = 22) => `<svg class="i" width="${z}" height="${z}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const rb = (n, act, label, on) => `<button class="rb${on ? ' on' : ''}" data-act="${act}" aria-label="${esc(label)}">${ic(n, 20)}</button>`;
const top_ = (l, title, r) => `<div class="top">${l || '<i class="rb gap"></i>'}<div class="pill">${esc(title)}</div>${r || '<i class="rb gap"></i>'}</div>`;
const backB = () => rb('back', 'back', S.lang === 'ru' ? 'Назад' : 'Back');
const ra = on => `<span class="ra${on ? ' on' : ''}">${ic('check', 15)}</span>`;
const slide = (s, act) => `<div class="foot"><button class="slide" data-slide="${act}"><span>${esc(s)}</span><em>${ic('right', 22)}</em></button></div>`;
const sw = (k, act, on) => `<button class="kv" data-act="${act}" role="switch" aria-checked="${!!on}"><span>${esc(k)}</span><span class="sw${on ? ' on' : ''}"></span></button>`;
const kv = (k, v, act, arg = '') => `<button class="kv" data-act="${act}" data-arg="${arg}"><span>${esc(k)}</span><span>${esc(v)}</span>${ic('chev', 14)}</button>`;
const seg = (act, items, at, c = '') => `<div class="seg ${c}" style="--n:${items.length};--at:${at}">${items.map((s, i) => `<button class="${i === at ? 'on' : ''}" data-act="${act}" data-arg="${i}">${esc(s)}</button>`).join('')}</div>`;
const step = (k, v, act) => `<div class="kv"><span>${esc(k)}</span><span class="step"><button data-act="${act}" data-arg="-1" aria-label="−">${ic('minus', 16)}</button><span>${esc(v)}</span><button data-act="${act}" data-arg="1" aria-label="+">${ic('plus', 16)}</button></span></div>`;
const mini = (w, n = 14) => `<div class="mini">${Array.from({ length: n }, (_, i) => `<i style="--h:${Math.max(.1, (w?.[Math.floor(i * (w.length / n))] ?? 30) / 100)}"></i>`).join('')}</div>`;
const fmt = (s, d) => { s = Math.max(0, s || 0); const m = Math.floor(s / 60), r = d ? (s - m * 60).toFixed(1).padStart(4, '0') : String(Math.floor(s - m * 60)).padStart(2, '0'); return m + ':' + (S.lang === 'ru' ? r.replace('.', ',') : r); };
const keyName = a => a && a.k !== undefined && a.k >= 0 ? NOTES[a.k] + (a.m ? 'm' : '') : '';
const tagA = (x, a) => a?.bpm ? a.bpm + ' BPM' : x.part ? t('p_' + x.part) : (a?.w ? '—' : '···') + ' BPM';
const bpmOf = id => S.an[id]?.bpm || 0;
const by = x => [x.artist || t('unknown'), x.year].filter(Boolean).join(', ');
const inCrates = id => S.crates.filter(c => c.t.includes(id));
const vin = (c, s = '') => `<span class="v c-${c} ${s}"><b></b></span>`;

/* ---------- темы ---------- */
function vars(n) {
  const T = TH[n], o = {};
  for (const k in T) o['--' + k] = Array.isArray(T[k]) ? `rgba(${[0, 2, 4].map(i => parseInt(T[k][0].slice(i, i + 2), 16)).join()},${T[k][1]})` : '#' + T[k];
  const l = LIGHT_VINYL.includes(n); o['--gr'] = `rgba(255,255,255,${l ? .22 : .06})`; o['--sh'] = `rgba(255,255,255,${l ? .5 : .2})`;
  return o;
}
function applyTheme() {
  const v = vars(S.theme), r = document.documentElement.style;
  for (const k in v) r.setProperty(k, v[k]);
  const dark = parseInt(TH[S.theme].bg.slice(0, 2), 16) < 80; r.colorScheme = dark ? 'dark' : 'light';
  $('meta[name=theme-color]').content = '#' + TH[S.theme].bg;
}
const css = n => getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim();
const mix = (a, b, p) => `rgb(${[1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - p) + parseInt(b.slice(i, i + 2), 16) * p)).join()})`;
const ramp = p => { const T = TH[S.theme], x = clamp(p, 0, .9999) * 4, i = Math.floor(x); return mix('#' + T['acc' + (i + 1)], '#' + T['acc' + (i + 2)], x - i); };

/* ---------- проигрыватель ---------- */
let uid = 0;
const TICKS = Array.from({ length: 72 }, (_, i) => { const a = i / 72 * 2 * Math.PI - Math.PI / 2, p = r => (130 + r * Math.cos(a)).toFixed(1) + ' ' + (130 + r * Math.sin(a)).toFixed(1); return `<path style="--n:${i}" d="M${p(108)}L${p(117)}"/>`; }).join('');
function deck(x, o = {}) {
  const id = 'g' + (++uid);
  return `<div class="deck${o.load ? ' load' : ''}"${o.arm ? ` style="--arm:${o.arm}deg"` : ''}><span class="plat"></span><svg class="ticks" width="260" height="260">${TICKS}</svg>${x ? `<span class="v big c-${x.c}"><b class="lab"><i>${esc(x.title || '')}</i><i>${esc(x.artist || '')}</i></b></span>` : '<span class="mat"></span>'}<span class="base"></span><svg class="arm" width="318" height="260"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="29" x2="0" y2="200"><stop offset=".5" style="stop-color:var(--armHi)"/><stop offset="1" style="stop-color:var(--armLo)"/></linearGradient></defs><g class="a"><path d="M293 29 286 134Q285 149 272 158L204 184" fill="none" stroke="url(#${id})" stroke-width="7" stroke-linecap="round"/><rect x="191" y="173" width="14" height="30" rx="5" fill="url(#${id})" transform="rotate(67 198 188)"/><circle cx="293" cy="29" r="8" style="fill:var(--armHi)"/></g></svg></div>`;
}

/* ---------- скачивание ---------- */
const DL = new Map(); let readyFile = null;
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const fileName = (x, ext) => ([x.artist, x.title].filter(Boolean).join(' - ') + (x.range && ext === 'wav' ? ' ' + fmt(x.off).replace(':', '-').replace(',', '.') : '')).replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) + '.' + ext;
function dlUI(id) {
  const d = DL.get(id);
  for (const [i, e] of els) if (Q.list[i]?.id === id) { const b = $('.dl', e); b.classList.toggle('busy', !!d); b.style.setProperty('--p', (d?.p || 0) / 100); $('span', b).textContent = d ? d.p + '%' : t('dl'); }
}
async function download(x, part) {
  if (DL.has(x.id)) return;
  const d = { p: 0, ctl: new AbortController() }; DL.set(x.id, d); dlUI(x.id);
  try {
    let blob;
    if (part) { await prep(x); blob = await (await fetch(srcOf(x))).blob(); }
    else {
      const r = await fetch(x.url, { signal: d.ctl.signal }); if (!r.ok) throw new Error('http ' + r.status);
      const all = +r.headers.get('content-length') || x.size || 0, rd = r.body.getReader(), ch = []; let n = 0;
      for (;;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); n += value.length; const p = all ? Math.min(99, Math.floor(n / all * 100)) : 0; if (p !== d.p) { d.p = p; dlUI(x.id); } }
      if (!n || (r.headers.get('content-length') && n < all)) throw new Error('short'); blob = new Blob(ch, { type: 'audio/mpeg' });
    }
    await giveFile(new File([blob], fileName(x, part ? 'wav' : 'mp3'), { type: part ? 'audio/wav' : 'audio/mpeg' }));
  } catch (e) { UI.toast(t(e.name === 'AbortError' ? 'dl_stop' : 'dl_err')); }
  DL.delete(x.id); dlUI(x.id);
}
async function giveFile(f) {
  // iPhone сохраняет файлы через «Поделиться», и только сразу после касания
  if (IOS && navigator.canShare?.({ files: [f] })) {
    try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; }
    readyFile = f; openSheet(`<h2>${t('dl_ready')}</h2><p>${esc(f.name)}</p><button class="btn" data-act="dlsave">${ic('down', 18)}${t('dl_save')}</button>`); sheet.dataset.k = 'dl'; return;
  }
  const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); UI.toast(t('dl_ok'));
}

/* ---------- лента ---------- */
const feed = $('#feed'), page = $('#page'), nav = $('#nav'), sheet = $('#sheet'), scrim = $('#scrim');
const els = new Map(); let waiting = false, spin = null, rate = 0, want = 0;
function stateCard() {
  const s = Q.state === 'none' || Q.state === 'offline' ? Q.state : 'load';
  const b = s === 'none' ? `<button class="btn" data-act="open" data-arg="filters">${t('chfilters')}</button><button class="btn w" data-act="resetall">${t('resetall')}</button>` : s === 'offline' ? `<button class="btn" data-act="again">${t('again')}</button>` : '';
  const T = s === 'none' ? ['none', 'nones'] : s === 'offline' ? ['offline', 'offlines'] : ['looking', measured() ? 'lookingf' : 'lookings'];
  return `<div class="fit">${deck(null, { load: s === 'load' })}</div><h1>${t(T[0])}</h1><p class="by">${t(T[1])}</p>${b}`;
}
function card(x) {
  const a = S.an[x.id], on = inCrates(x.id).length;
  return `<div class="fit" data-act="toggle" role="button" aria-label="Play / Pause">${deck(x)}</div><h1 class="${x.title.length > 34 ? 'long' : ''}">${esc(x.title)}</h1><p class="by">${esc([x.artist || t(x.part ? 's_rd' : 'unknown'), x.year, x.off ? t('at') + ' ' + fmt(x.off) : ''].filter(Boolean).join(' · '))}</p>
<div class="panel"><div class="row"><span class="tag bpm">${tagA(x, a)}</span><span class="tag g key"${keyName(a) ? '' : ' hidden'}>${keyName(a)}</span><span class="r time">0:00 / ${fmt(x.len)}</span></div><div class="wave${a?.w ? '' : ' wait'}">${Array.from({ length: 50 }, (_, i) => `<i style="--n:${i};--h:${a?.w ? Math.max(.08, a.w[i] / 100) : .1}"></i>`).join('')}</div></div>
<div class="acts"><button class="act like${on ? ' on' : ''}" data-act="like">${ic('heart')}<span>${t(on ? 'saved' : 'save')}</span></button><button class="act" data-act="open" data-arg="clip">${ic('cut')}<span>${t('clip')}</span></button><button class="act" data-act="open" data-arg="tempo">${ic('metro')}<span>${t('tempo')}</span></button><button class="act dl${DL.has(x.id) ? ' busy' : ''}" data-act="dl">${ic('down')}<span>${DL.has(x.id) ? DL.get(x.id).p + '%' : t('dl')}</span></button></div>`;
}
// карточки двигаем напрямую, без CSS-переменных на ленте: иначе браузер пересчитывает стили всего содержимого
let FH = 0, slideEnd = 0, lateT = 0;
const place = (e, i, dy) => { e.style.transform = `translate3d(0,calc(${(i - Q.i) * 100}% + ${dy}px),0)`; e.style.opacity = i === Q.i && dy ? Math.max(.25, 1 - Math.abs(dy) / (FH || 800) * 1.4).toFixed(3) : ''; };
function drag(dy) { for (const [i, e] of els) place(e, i, dy); }
function layout() {
  // пока карточка едет, соседние не строим и не удаляем: этим займёмся сразу после
  const left = slideEnd - performance.now(), moving = left > 0 && els.has(Q.i), fresh = [];
  if (!moving) slideEnd = 0;
  if (!moving) for (const [i, e] of els) if (Math.abs(i - Q.i) > 1 || i > Q.list.length) { e.remove(); els.delete(i); }
  for (const i of [Q.i, Q.i + 1, Q.i - 1]) {
    if (i < 0 || i > Q.list.length) continue;
    const x = Q.list[i], k = (x ? x.id : 'state-' + Q.state) + S.lang; let e = els.get(i);
    if ((!e || e.dataset.k !== k) && !(moving && i !== Q.i)) { const n = document.createElement('article'); n.dataset.k = k; n.className = 'card' + (x ? '' : ' state') + (i === Q.i && e ? ' now' : ''); n.innerHTML = x ? card(x) : stateCard(); place(n, i, 0); e ? e.replaceWith(n) : feed.append(n); e = n; els.set(i, n); fresh.push(n); }
    if (e) { e.classList.toggle('here', i === Q.i); e.inert = i !== Q.i; }
  }
  if (fresh.length) fitDeck(fresh);
  clearTimeout(lateT); if (moving) lateT = setTimeout(layout, left + 40);
  drag(g?.on ? g.dy || 0 : 0); head(); lastTick = -1; lastBar = -1; UI.play(); frame(true);
}
function fitDeck(list = els.values()) {
  const out = [];
  for (const e of list) {
    const c = getComputedStyle(e); let h = e.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom); if (h <= 0) continue;
    if (e.classList.contains('state')) { out.push([e, clamp((h - 220) / 260, .5, 1)]); continue; }
    for (const q of e.children) if (!q.classList.contains('fit')) { const m = getComputedStyle(q); h -= q.offsetHeight + parseFloat(m.marginTop) + parseFloat(m.marginBottom); }
    out.push([e, clamp((h - 8) / 260, .35, 1.12)]);
  }
  for (const [e, k] of out) e.style.setProperty('--k', k.toFixed(3));
}
function descr() {
  if (Q.crate) return Q.crate;
  const f = S.f, s = SRC[S.src], g = GENRES.find(g => g[0] === f.g), p = [];
  if (f.g && g) p.push(g[S.lang === 'ru' ? 2 : 1]); else if (f.st.length) p.push(styleName(f.st[0]) + (f.st.length > 1 ? ' +' + (f.st.length - 1) : ''));
  if (f.y0 > s.y0 || f.y1 < s.y1) p.push(f.y0 === f.y1 ? f.y0 : f.y0 + ' – ' + f.y1);
  if (f.b1) p.push(f.b0 + '–' + f.b1 + ' BPM');
  if (!p.length && f.k >= 0) p.push(NOTES[f.k] + (f.mode === 'minor' ? 'm' : ''));
  if (!p.length && f.rare) p.push(t('rare'));
  return p.slice(0, 2).join(', ') || t('shuffle');
}
const gtext = () => gcount() + ' ' + t('g_of') + ' ' + S.goal.n;
const ring = (n, all) => n >= all ? '<svg class="rg ok" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9"/><path d="m6.200 10.300 2.500 2.500 5-5.300"/></svg>' : `<svg class="rg" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.500"/>${n ? `<circle class="p" cx="10" cy="10" r="7.500" pathLength="100" stroke-dasharray="${(n / all * 100).toFixed(1)} 100"/>` : ''}</svg>`;
let headWas = '';
function head() { const h = rb('sliders', 'filters', t('filters'), filtered() || measured()) + (S.goal.feed ? `<button class="pill gp" data-act="tab" data-arg="goal" aria-label="${esc(t('g_t') + ': ' + gtext())}">${ring(gcount(), S.goal.n)}<span>${esc(Q.crate || gtext())}</span></button>` : `<div class="pill">${esc(descr())}</div>`) + (cur() ? rb('share', 'share', S.lang === 'ru' ? 'Поделиться' : 'Share') : '<i class="rb gap"></i>'); if (h !== headWas) $('#ftop').innerHTML = headWas = h; }
function begin(play = S.seen) {
  const x = cur(); waiting = !x;
  if (!x) { P.ctl?.abort(); P.loop = null; au().pause(); P.on = false; layout(); fill(); return; }
  load(x, play); S.hist = [{ id: x.id, at: Date.now() }, ...S.hist.filter(h => h.id !== x.id)]; save();
  layout(); fill();
  if (pg && ['history', 'crate'].includes(pg.n)) refresh();
}
function shift(d) {
  const n = Q.i + d;
  if (n < 0 || n > Q.list.length || (d > 0 && !cur())) return false;
  if (n === Q.list.length && Q.crate) { Q.crate = null; Q.token++; Q.state = 'loading'; }
  Q.i = n; slideEnd = performance.now() + 540; begin(true); navigator.vibrate?.(8); return true;
}
function jump(x) { const c = cur(); if (c?.id !== x.id) { Q.list.splice(c ? Q.i + 1 : Q.i, 0, x); if (c) Q.i++; } closeAll(); els.forEach(e => e.remove()); els.clear(); begin(true); }

let lastTick = -1, lastBar = -1, raf = 0, fc = {};
function frame(force) {
  const a = au(), e = els.get(Q.i), x = cur();
  if (P.loop && a.currentTime >= P.loop.b) { if (P.loop.once) { toPause(); a.currentTime = P.loop.a; } else a.currentTime = P.loop.a; }
  // инерция пластинки
  rate += (want - rate) * (want ? .06 : .045); if (Math.abs(want - rate) < .004) rate = want;
  if (spin) spin.playbackRate = rate;
  if (x && e && a.dataset.id === x.id && (!pg || force)) {
    const d = a.duration > 0 && isFinite(a.duration) ? a.duration : x.len, p = clamp(a.currentTime / d, 0, 1), n = Math.round(p * 72), b = Math.floor(p * 50);
    if (fc.e !== e) fc = { e, ticks: [...e.querySelectorAll('.ticks path')], bars: [...e.querySelectorAll('.wave i')], tm: $('.time', e), arm: $('.arm .a', e) };
    if (n !== lastTick) { fc.ticks.forEach((q, i) => { q.style.stroke = i < n ? ramp(i / Math.max(n, 1)) : ''; }); lastTick = n; }
    const bars = fc.bars;
    if (b !== lastBar) { bars.forEach((q, i) => { q.classList.toggle('on', i < b || (i === b && p > 0)); q.style.transform = ''; q.style.transitionDelay = ''; }); lastBar = b; }
    const s = fmt(a.currentTime) + ' / ' + fmt(d), tm = fc.tm; if (tm.textContent !== s) tm.textContent = s;
    const arm = P.on ? (p * 12).toFixed(1) : '-24'; if (fc.at !== arm) { fc.at = arm; fc.arm.style.transform = `rotate(${arm}deg)`; }
    if (P.env && P.on && bars[b]) { const l = P.env[Math.floor(a.currentTime * 50)] || 0; bars[b].style.transitionDelay = '0s'; bars[b].style.transform = `scaleY(${clamp(.15 + l * 1.1, .1, 1).toFixed(2)})`; }
  }
  if (pg) hooks[pg.n]?.();
}
function loop() { frame(); raf = P.on || rate > 0 || want ? requestAnimationFrame(loop) : 0; }
setInterval(() => { if (document.hidden && P.on && P.loop) frame(); }, 60);

const UI = {
  play() {
    want = P.on ? 1 : 0;
    const l = els.get(Q.i)?.querySelector('.lab');
    if (l && spin?.effect.target !== l) { spin?.cancel(); spin = l.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 1800, iterations: Infinity }); spin.playbackRate = rate; }
    if (!raf) raf = requestAnimationFrame(loop);
    if (pg) document.querySelectorAll('[data-pp]').forEach(b => { b.innerHTML = ic(P.on && (b.dataset.pp === 'x' || b.dataset.pp === P.loop?.cid) ? 'pause' : 'play', 20); });
  },
  ready() { if (waiting && cur()) begin(S.seen); else if (Q.i < 0) return; else layout(); },
  analysed(x) {
    const e = els.get(Q.i), a = S.an[x.id]; if (!e || !a) return;
    const w = $('.wave', e); w.classList.remove('wait'); w.querySelectorAll('i').forEach((q, i) => q.style.setProperty('--h', Math.max(.08, a.w[i] / 100)));
    const b = $('.bpm', e), k = $('.key', e); b.textContent = tagA(x, a); k.textContent = keyName(a); k.hidden = !keyName(a);
    for (const q of [b, k]) { q.classList.remove('pop'); void q.offsetWidth; q.classList.add('pop'); }
    if (pg?.n === 'clip' || pg?.n === 'tempo') hooks[pg.n + 'Ready']?.();
  },
  counted(d) {
    head(); if (d > 0) $('.gp .rg')?.classList.add('pop'); if (pg?.n === 'goal' || pg?.n === 'progress') refresh();
    if (d > 0 && gcount() >= S.goal.n && S.goal.done !== dkey(gday())) { party = true; setTimeout(celebrate, 700); }
  },
  next: () => shift(1), prev: () => shift(-1),
  fail() { Q.list.length = Math.max(0, Q.i); Q.crate = null; Q.token++; Q.state = 'offline'; waiting = true; layout(); },
  toast(s) { const e = $('#toast'); e.textContent = s; e.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => e.classList.remove('on'), 1900); }
};

// поздравление ждёт, пока закроется шторка выбора подборки
let party = false;
function celebrate() {
  if (!party || sheet.classList.contains('on')) return; party = false;
  const k = dkey(gday()); if (gcount() < S.goal.n || S.goal.done === k) return;
  S.goal.done = k; save(); navigator.vibrate?.([12, 60, 18]);
  if (pg || g || !S.goal.feed) { setTimeout(() => UI.toast(t('g_done')), 900); return; }
  openSheet(`<svg class="gok" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" pathLength="100"/><path d="m21 33 8 8 15-17" pathLength="100"/></svg><h2>${gtext()}</h2><p>${t('g_sheet')}</p><button class="btn" data-act="close">${t('g_keep')}</button><button class="btn c" data-act="gsee">${t('g_see')}</button>`); sheet.dataset.k = 'goal';
}

/* ---------- жесты ленты ---------- */
let g = null, justDragged = false;
feed.addEventListener('pointerdown', e => {
  if (e.button || g) return; const w = e.target.closest('.wave'); FH = feed.clientHeight; if (slideEnd) { slideEnd = 0; layout(); }
  g = { id: e.pointerId, x: e.clientX, y: e.clientY, at: performance.now(), w, on: false };
  if (w) { feed.setPointerCapture(e.pointerId); seek(e); }
});
function seek(e) { const r = g.w.getBoundingClientRect(), a = au(), d = a.duration; if (d > 0 && isFinite(d)) { a.currentTime = clamp((e.clientX - r.left) / r.width, 0, .995) * d; frame(true); } }
feed.addEventListener('pointermove', e => {
  if (!g || e.pointerId !== g.id) return; if (g.w) return seek(e);
  let dy = e.clientY - g.y;
  if (!g.on && Math.abs(dy) > 7) { g.on = true; feed.classList.add('drag'); try { feed.setPointerCapture(e.pointerId); } catch {} }
  if (g.on) { if ((dy > 0 && Q.i <= 0) || (dy < 0 && !cur())) dy *= .22; g.dy = dy; if (!g.raf) { const q = g; q.raf = requestAnimationFrame(() => { q.raf = 0; if (g === q) drag(q.dy); }); } }
});
function up(e) {
  if (!g || e.pointerId !== g.id) return; const q = g; g = null; if (!q.on) return;
  justDragged = true; setTimeout(() => justDragged = false, 60); feed.classList.remove('drag');
  const v = q.dy / Math.max(1, performance.now() - q.at), far = Math.abs(q.dy) > feed.clientHeight * .2 || (Math.abs(v) > .4 && Math.abs(q.dy) > 30);
  if (e.type === 'pointercancel' || !far || !shift(q.dy < 0 ? 1 : -1)) drag(0);
}
feed.addEventListener('pointerup', up); feed.addEventListener('pointercancel', up);
let wheelAt = 0;
feed.addEventListener('wheel', e => { if (Math.abs(e.deltaY) < 12 || Date.now() - wheelAt < 750) return; wheelAt = Date.now(); shift(e.deltaY > 0 ? 1 : -1); }, { passive: true });
addEventListener('keydown', e => {
  if (e.target.matches('input')) { if (e.key === 'Enter') e.target.blur(); return; }
  if (e.key === 'Escape') { sheet.classList.contains('on') ? closeSheet() : pg && A.back(); return; }
  if (sheet.classList.contains('on')) return;
  if (e.code === 'Space' && !e.target.matches('button')) { e.preventDefault(); pg?.n === 'tempo' ? tapBeat() : toggle(); }
  if (!pg && e.key === 'ArrowDown') shift(1); if (!pg && e.key === 'ArrowUp') shift(-1);
});

/* ---------- страницы ---------- */
let pg = null, stack = [];
const TABS = ['crates', 'goal', 'history'], tabOf = n => n === 'progress' ? 'goal' : TABS.includes(n) ? n : '';
const styleName = s => STYLES.find(x => x[0] === s)?.[S.lang === 'ru' ? 1 : 0] || s;
function open_(n, a, how = 'fwd') { if (pg && how === 'fwd') stack.push(pg); if (how === 'tab') stack = []; pg = { n, a }; show(how); }
function show(how) {
  page.hidden = !pg; feed.inert = !!pg; $('#ftop').inert = !!pg;
  nav.classList.toggle('off', !!pg && !tabOf(pg.n));
  [...nav.children].forEach(b => b.classList.toggle('on', b.dataset.arg === (pg ? tabOf(pg.n) : 'feed')));
  if (!pg) { page.innerHTML = ''; if (cur() && au().dataset.id !== cur().id) load(cur(), false); P.loop = null; layout(); return; }
  page.classList.remove('still', 'fwd', 'back', 'tab'); void page.offsetWidth; page.innerHTML = R[pg.n](pg.a); page.scrollTop = 0; page.classList.add(how); after[pg.n]?.(); UI.play();
}
function refresh() { const y = page.scrollTop; page.classList.remove('fwd', 'back', 'tab'); page.classList.add('still'); page.innerHTML = R[pg.n](pg.a); page.scrollTop = y; after[pg.n]?.(); UI.play(); }
function closeAll() { stack = []; pg = null; closeSheet(); show(); }

const row = (x, right, act, arg, n) => `<div class="tr${P.on && au().dataset.id === x.id ? ' playing' : ''}" style="--n:${n}" data-act="${act}" data-arg="${esc(arg)}" role="button" tabindex="0">${vin(x.c || 'd')}<div><p>${esc(x.title)}</p><small>${esc(x.sub ?? by(x))}</small></div>${right}</div>`;
const bpmR = id => bpmOf(id) ? `<em>${bpmOf(id)} BPM</em>` : '';
const sleeve = c => `<span class="sl c-${c}">${vin(c)}<u></u></span>`;
const empty = (s, c = 'b', b = true) => `<div class="emp"><div class="cov c-${c}"></div><h1>${t('empty')}</h1><p>${t(s)}</p>${b ? `<button class="btn" data-act="tab" data-arg="feed">${t('tofeed')}</button>` : ''}</div>`;
function ago(at) { const m = Math.floor((Date.now() - at) / 6e4); return m < 1 ? t('now') : m < 60 ? pl(m, 'min') : m < 1440 ? pl(Math.floor(m / 60), 'hour') : pl(Math.floor(m / 1440), 'day'); }
let D = null; // черновик фильтров
let E = null; // черновик цели
const fill_ = (k, n) => t(k).replace('{n}', n);
function goalDial(n, all) {
  const L = 616, w = Math.min(12, L / all * .3), gp = (w / 2 + Math.min(2.5, L / all * .12)) / L, P_ = a => (118 + 98 * Math.sin(2 * Math.PI * a)).toFixed(2) + ' ' + (118 - 98 * Math.cos(2 * Math.PI * a)).toFixed(2);
  return `<div class="gd"><svg viewBox="0 0 236 236" aria-hidden="true" stroke-width="${w.toFixed(1)}">${Array.from({ length: all }, (_, i) => { const a = i / all + gp, b = (i + 1) / all - gp; return `<path style="--n:${(i * 15 / all).toFixed(1)}${i < n ? ';stroke:' + ramp(i / Math.max(1, all - 1)) : ''}"${i < n ? ' class="on"' : ''} d="M${P_(a)}A98 98 0 ${b - a > .5 ? 1 : 0} 1 ${P_(b)}"/>`; }).join('')}</svg><strong${n > 99 ? ' class="s"' : ''}>${n}</strong><small>${t('g_of')} ${all}</small></div>`;
}
const DAYS = () => S.lang === 'ru' ? [...'ПВСЧПСВ'] : [...'MTWTFSS'];
function weekPanel() {
  const now = gday(), mon = plus(now, -((now.getDay() + 6) % 7)), l = DAYS().map((s, i) => { const d = plus(mon, i); return { s, v: S.days[dkey(d)]?.[0] || 0, ok: met(d), now: dkey(d) === dkey(now) }; }), mx = Math.max(S.goal.n * 1.15, ...l.map(d => d.v));
  return `<button class="panel wk" data-act="open" data-arg="progress"><span class="row"><span class="tag">${t('g_week')}</span><span class="r">${l.filter(d => d.ok).length} ${t('g_days')}</span></span><span class="wb" style="--g:${(S.goal.n / mx).toFixed(3)}">${l.map((d, i) => `<i style="--n:${i};--h:${d.v ? Math.max(.08, d.v / mx).toFixed(3) : .06}" class="${d.ok ? 'ok' : d.now ? 'now' : d.v ? 'sm' : ''}"></i>`).join('')}</span><span class="wl">${l.map(d => `<b class="${d.now ? 'now' : ''}">${d.s}</b>`).join('')}</span></button>`;
}
const hourT = n => String(n).padStart(2, '0') + ':00';
const yr = i => SRC[S.src].y0 + i * SRC[S.src].step;
const hist = (hs, on) => `<div class="hist">${hs.map((h, i) => `<i style="--n:${i};--h:${h}" class="${on(i) ? 'on' : ''}"></i>`).join('')}</div>`;
const cr = id => S.crates.find(c => c.id === id);
const clipsOf = c => S.clips.filter(k => c.t.includes(k.id));
const R = {
  crates() {
    const n = new Set(S.crates.flatMap(c => c.t)).size, l = S.clips[0];
    return top_(rb('search', 'open:search', t('search')), t('crates'), rb('plus', 'open:newcrate', t('newcrate'))) + (S.crates.length ? `<div class="hd">${t('saved')}<strong>${pl(n, 'track')}</strong><small>${pl(S.clips.length, 'clip')}</small></div><div class="grid">${S.crates.map(c => `<button class="crate" data-act="open" data-arg="crate:${c.id}">${sleeve(c.c)}<p>${esc(c.n)}</p><small>${pl(c.t.length, 'track')}</small></button>`).join('')}</div>${l ? `<div class="panel" style="padding:18px 24px"><div class="row"><div style="flex:1;min-width:0"><small style="opacity:.6;font-size:14px">${t('latest')}</small><p style="font-weight:500;margin-bottom:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(l.n)}</p>${mini(l.w, 36)}</div><button class="play" data-act="playclip" data-arg="${l.cid}" data-pp="${l.cid}" aria-label="Play">${ic('play', 20)}</button></div></div>` : ''}` : empty('emptys', 'a'));
  },
  crate(id) {
    const c = cr(id), k = clipsOf(c), at = pg.tab || 0, more = rb('more', 'cratemenu', '…');
    const h = top_(backB(), c.n, more);
    if (!c.t.length) return h + empty('emptys', c.c);
    return h + seg('cratetab', [t('tracks') + ' · ' + c.t.length, t('clips') + ' · ' + k.length], at) + (at === 0 ? c.t.map((i, n) => S.tracks[i] ? row(S.tracks[i], bpmR(i), 'playcrate', n, n) : '').join('') : k.map((q, n) => `<div class="tr" style="--n:${n}"><button class="play" data-act="playclip" data-arg="${q.cid}" data-pp="${q.cid}" aria-label="Play">${ic('play', 20)}</button><div><p>${esc(q.n)}</p><small>${esc(S.tracks[q.id]?.title)}, ${q.bars ? pl(q.bars, 'bar') : fmt(q.b - q.a, 1)}</small></div>${mini(q.w)}<button class="hb" data-act="delclip" data-arg="${q.cid}" aria-label="${S.lang === 'ru' ? 'Удалить' : 'Delete'}">${ic('x', 18)}</button></div>`).join('') || `<p class="hint">${t('emptyc')}</p>`) + (at ? '' : `<div class="foot"><button class="btn" data-act="playcrate" data-arg="0">${ic('play', 18)}${t('playall')}</button></div>`);
  },
  newcrate(id) {
    const c = id && cr(id); pg.c ??= c?.c || 'abcd'[S.crates.length % 4];
    return top_(backB(), t(c ? 'rename' : 'newcrate')) + `<div style="width:172px;margin:auto">${sleeve(pg.c)}</div><div class="sws">${[...'abcd'].map(k => `<button class="c-${k}${pg.c === k ? ' on' : ''}" data-act="cratecol" data-arg="${k}" aria-label="${k}"></button>`).join('')}</div><div class="panel"><span class="tag">${t('name')}</span><input class="nm" id="cn" maxlength="40" placeholder="${t('cratename')}" value="${esc(pg.v ?? c?.n ?? '')}" autocomplete="off"></div><button class="btn" style="margin-top:14px" data-act="cratesave">${t(c ? 'savename' : 'create')}</button>`;
  },
  goal() {
    const n = gcount(), a = S.goal.n;
    return top_('', t('g_t'), rb('pen', 'open:goaledit', t('g_edit'))) + goalDial(n, a) + `<div class="gt"><h1>${n >= a ? t('g_done') : fill_('g_left', a - n)}</h1><p>${fill_('g_hint', pl(a, 'track'))}</p></div>` + weekPanel();
  },
  goaledit() {
    E ||= { ...S.goal };
    return top_(backB(), t('g_edit'), rb('reset', 'greset', t('resetall'))) + `<div class="len">${rb('minus', 'gminus', '−')}<div class="hd">${t('g_min')}<strong class="${E.n > 9 ? 'm' : ''}" id="gn">${pl(E.n, 'track')}</strong><small>${t('g_about')}</small></div>${rb('plus', 'gplus', '+')}</div><div class="opts">${[5, 10, 15, 30].map(v => `<button class="opt${E.n === v ? ' on' : ''}" data-act="gset" data-arg="${v}">${v}<small>${t('g_' + v)}</small></button>`).join('')}</div><div class="list">${kv(t('g_start'), hourT(E.start), 'gpick', 'start')}${sw(t('g_feed'), 'gfeed', E.feed)}</div>` + slide(t('g_save'), 'gsave');
  },
  progress() {
    const now = gday(), o = pg.m || 0, first = new Date(now.getFullYear(), now.getMonth() + o, 1, 12), y = first.getFullYear(), m = first.getMonth(), len = new Date(y, m + 1, 0).getDate(), pad = (first.getDay() + 6) % 7, key = d => dkey(new Date(y, m, d, 12));
    const ds = Array.from({ length: len }, (_, i) => ({ d: i + 1, k: key(i + 1), v: S.days[key(i + 1)]?.[0] || 0, ok: met(new Date(y, m, i + 1, 12)) })), old = Object.keys(S.days).some(k => k < key(1)), { run, best } = streaks(), nm = first.toLocaleDateString(S.lang === 'ru' ? 'ru' : 'en', { month: 'long' }), title = nm[0].toUpperCase() + nm.slice(1) + (y !== now.getFullYear() ? ' ' + y : '');
    return top_(backB(), t('g_prog')) + `<div class="len">${old ? rb('left', 'gmon:-1', t('g_prev')) : '<i class="rb gap"></i>'}<div class="hd">${title}<strong class="m">${pl(ds.filter(d => d.ok).length, 'dn')}</strong><small>${t('g_done').toLowerCase()}</small></div>${o < 0 ? rb('chev', 'gmon:1', t('g_next')) : '<i class="rb gap"></i>'}</div><div class="cal">${DAYS().map(s => `<b>${s}</b>`).join('')}${'<i></i>'.repeat(pad)}${ds.map(d => `<span style="--n:${d.d}" class="${d.ok ? 'ok' : d.v ? 'sm' : ''}${d.k === dkey(now) ? ' now' : ''}"${d.v ? ` title="${pl(d.v, 'track')}"` : ''}>${d.d}</span>`).join('')}</div><div class="list"><div class="kv"><span>${t('g_run')}</span><span>${pl(run, 'dn')}</span></div><div class="kv"><span>${t('g_best')}</span><span>${pl(best, 'dn')}</span></div><div class="kv"><span>${t('g_month')}</span><span>${ds.reduce((s, d) => s + d.v, 0)}</span></div></div>`;
  },
  history() {
    const d = new Date().setHours(0, 0, 0, 0), n = S.hist.filter(h => h.at >= d).length;
    return top_(rb('search', 'open:search', t('search')), t('history'), rb('gear', 'open:settings', t('settings'))) + (S.hist.length ? `<div class="hd">${t('today')}<strong>${pl(n, 'track')}</strong></div>` + S.hist.slice(0, 80).map((h, i) => { const x = S.tracks[h.id]; return x ? row({ ...x, sub: (x.artist ? x.artist + ' · ' : '') + ago(h.at) }, `<button class="hb${inCrates(h.id).length ? ' on' : ''}" data-act="hlike" data-arg="${esc(h.id)}" aria-label="${t('save')}">${ic('heart', 20)}</button>`, 'playid', h.id, i) : ''; }).join('') : empty('emptyh', 'b'));
  },
  search() { return top_(backB(), t('search')) + `<label class="field">${ic('search', 20)}<input id="q" type="search" enterkeyhint="search" placeholder="${t('searchph')}" value="${esc(pg.q || '')}" autocomplete="off"></label><div id="res"></div>`; },
  settings() {
    return top_(backB(), t('settings')) + `<div class="hd" style="margin-bottom:12px">${t('theme')}<strong class="${S.theme.length > 10 ? 'm' : ''}">${S.theme}</strong></div><div class="ths">${Object.keys(TH).map(n => `<button class="th" data-act="theme" data-arg="${n}" style="${Object.entries(vars(n)).map(e => e.join(':')).join(';')}"><span class="mn">${deck({ c: 'a' }, { arm: 1 })}</span>${n}${ra(n === S.theme)}</button>`).join('')}</div><div class="list"><div class="kv"><span>${t('lang')}</span>${seg('lang', ['English', 'Русский'], S.lang === 'ru' ? 1 : 0, 's')}</div>${sw(t('autoplay'), 'autoplay', S.autoplay)}${kv(t('source'), t('s_' + S.src), 'open', 'source')}${kv(t('clear'), '', 'askclear')}</div>`;
  },
  source() { return top_(backB(), t('source')) + ['lp', '78', 'up', 'tp', 'rd', 'cc'].map(k => `<button class="src" data-act="src" data-arg="${k}">${ic(SRC[k].icon)}<div><p>${t('s_' + k)}</p><small>${t('s_' + k + 's')}</small></div>${ra(S.src === k)}</button>`).join('') + `<p class="hint">${t('rights')}</p>`; },
  filters() {
    const gs = GENRES.filter(g => g[3].split(' ').includes(S.src)), h = HIST[S.src], m = Math.max(...h), st = SRC[S.src].step;
    return top_(backB(), t('filters'), rb('reset', 'freset', t('resetall'))) + `<div class="${SRC[S.src].radio ? 'notes two' : 'gens'}">${gs.map(g => `<button class="${SRC[S.src].radio ? 'note' : 'gen'}${g[0] === D.g ? ' on' : ''}" data-act="gen" data-arg="${g[0]}">${g[S.lang === 'ru' ? 2 : 1]}</button>`).join('')}</div>${SRC[S.src].radio ? '' : `<div class="panel"><div class="row"><span class="tag" id="yt">${D.y0} – ${D.y1}</span><span class="r">${t('years')}</span></div>${hist(h.map(v => .06 + .94 * v / m), i => yr(i) + st - 1 >= D.y0 && yr(i) <= D.y1)}<div class="ax"><span>${yr(0)}</span><span>${yr(Math.floor(h.length / 2))}</span><span>${SRC[S.src].y1}</span></div></div>`}<div class="list">${S.src === 'lp' ? kv(t('style'), D.st.length ? styleName(D.st[0]) + (D.st.length > 1 ? ' +' + (D.st.length - 1) : '') : t('anys'), 'open', 'style') : ''}${SRC[S.src].radio ? '' : kv(t('tempo'), D.b1 ? D.b0 + '–' + D.b1 + ' BPM' : t('anyt'), 'open', 'ftempo') + kv(t('key'), keyText(), 'open', 'fkey')}${sw(t('rare'), 'rare', D.rare)}</div>${D.b1 || D.k >= 0 || D.mode !== 'any' ? `<p class="hint">${t('slowhint')}</p>` : ''}` + slide(t('find'), 'find');
  },
  style() { return top_(backB(), t('style'), rb('reset', 'stclear', t('resetall'))) + `<label class="field">${ic('search', 20)}<input id="sq" placeholder="${t('searchstyle')}" autocomplete="off"></label><div class="list" id="stl">${STYLES.map(s => `<button class="kv" data-act="st" data-arg="${esc(s[0])}"><span style="color:var(--ink)">${esc(styleName(s[0]))}</span>${ra(D.st.includes(s[0]))}</button>`).join('')}</div>` + slide(t('apply'), 'back'); },
  ftempo() {
    const a = D.b1 ? D.b0 : 0, b = D.b1, pr = [[60, 80, 'slow'], [80, 110, 'mid'], [115, 130, 'fast']];
    return top_(backB(), t('tempo'), rb('reset', 'tclear', t('resetall'))) + `<div class="hd">${t('range')}<strong id="tr">${b ? a + ' – ' + b : t('anyt')}</strong><small>BPM</small></div><div class="panel">${hist(Array.from({ length: 29 }, (_, i) => i % 4 ? .45 : .85), i => b && 60 + i * 5 >= a && 60 + i * 5 <= b)}<div class="ax"><span>60</span><span>130</span><span>200</span></div></div><div class="opts">${pr.map(p => `<button class="opt${a === p[0] && b === p[1] ? ' on' : ''}" data-act="tpre" data-arg="${p[0]}-${p[1]}">${p[0]} – ${p[1]}<small>${t(p[2])}</small></button>`).join('')}</div><div class="list">${step(t('from'), b ? a : '—', 'tfrom')}${step(t('to'), b || '—', 'tto')}${sw(t('half'), 'thalf', D.half)}</div>` + slide(t('apply'), 'back');
  },
  fkey() {
    const ms = D.mode === 'any' ? [0, 1] : [D.mode === 'minor' ? 1 : 0], mk = D.k >= 0 && D.match ? ms.flatMap(m => matchKeys(D.k, m)).filter(([k, m]) => !(k === D.k && ms.includes(m))) : [];
    return top_(backB(), t('key'), rb('reset', 'kclear', t('resetall'))) + `<div class="hd">${t('selected')}<strong class="m">${esc(keyText())}</strong></div>${seg('kmode', [t('any'), t('major'), t('minor')], ['any', 'major', 'minor'].indexOf(D.mode))}<div class="notes">${NOTES.map((n, i) => `<button class="note${D.k === i ? ' on' : ''}${mk.some(q => q[0] === i) ? ' mt' : ''}" data-act="note" data-arg="${i}">${n}</button>`).join('')}</div><div class="list">${sw(t('match'), 'kmatch', D.match)}${mk.length ? `<div class="kv"><span>${t('matches')}</span><span>${[...new Set(mk.map(([k, m]) => NOTES[k] + (m ? 'm' : '')))].join(', ')}</span></div>` : ''}</div>` + slide(t('apply'), 'back');
  },
  clip() {
    const x = cur();
    return top_(backB(), x.title, rb('loop', 'cloop', 'Loop', !C.once)) + `<div class="len">${rb('minus', 'cminus', '−')}<div class="hd">${t('length')}<strong class="m" id="cl"></strong><small id="cs"></small></div>${rb('plus', 'cplus', '+')}</div><div class="panel"><div class="row"><span class="tag" id="cr"></span><span class="r">${bpmOf(x.id) ? bpmOf(x.id) + ' BPM' : ''}</span></div><canvas id="cv"></canvas><button class="play c" data-act="pp" data-pp="x" aria-label="Play">${ic('play', 20)}</button></div><div class="list">${step(t('startt'), '', 'cstart').replace('<span></span>', '<span id="ca"></span>')}${step(t('end'), '', 'cend').replace('<span></span>', '<span id="cb"></span>')}<label class="kv"><span>${t('name')}</span><input id="cnm" maxlength="40" value="${esc(C.n)}" autocomplete="off"></label></div>` + slide(t('saveclip'), 'csave');
  },
  tempo() {
    const x = cur(), b = B.v;
    return top_(backB(), x.title, rb('reset', 'breset', t('resetall'))) + `<p class="hd" style="margin:0">${t('taphint')}</p><button class="dial" data-tap aria-label="${t('taphint')}"><svg viewBox="0 0 280 280">${Array.from({ length: 61 }, (_, i) => { const a = (135 + i * 4.5) * Math.PI / 180, p = r => (140 + r * Math.cos(a)).toFixed(1) + ' ' + (140 + r * Math.sin(a)).toFixed(1); return `<path d="M${p(112)}L${p(123)}"/>`; }).join('')}</svg><div><strong id="bv">${b || '—'}</strong><small>BPM</small></div></button><div class="opts" id="bo">${bopts()}</div><div class="list"><div class="kv"><span>${t('taps')}</span><span id="bn">${B.t.length}</span></div>${kv(t('key'), keyName(B) || '—', 'bkey')}${kv(t('sig'), B.sig, 'bsig')}</div>` + slide(t('savetempo'), 'bsave');
  }
};
const keyText = () => D.k >= 0 ? NOTES[D.k] + (D.mode === 'any' ? '' : ' ' + t(D.mode).toLowerCase()) : D.mode === 'any' ? t('any') : t(D.mode);

/* ---------- фрагмент ---------- */
let C = null, B = null;
const BARS = [1, 2, 4, 8, 16];
const barLen = id => { const a = S.an[id]; return a?.bpm ? (a.sig === '3/4' ? 3 : a.sig === '6/8' ? 3 : 4) * 60 / a.bpm : 0; };
const durNow = () => { const a = au(), d = a.duration; return d > 0 && isFinite(d) ? d : cur().len; };
function openClip() {
  const x = cur(); if (au().dataset.id !== x.id) return UI.toast(t('looking')); const bl = barLen(x.id), a = au().currentTime || 0; C = { a, b: 0, bars: bl ? 4 : 0, once: false, n: t('clip') + ' ' + (S.clips.length + 1), z: 0 };
  C.b = C.a + (bl ? bl * 4 : 8); clampClip(); open_('clip'); setLoop(); toPlay();
}
function clampClip() { const d = durNow(), l = Math.min(C.b - C.a, d); C.a = clamp(C.a, 0, d - l); C.b = C.a + l; }
function setLoop() { P.loop = { a: C.a, b: C.b, once: C.once }; const t0 = au().currentTime; if (t0 < C.a || t0 > C.b) au().currentTime = C.a; }
function clipText() {
  const l = C.b - C.a, s = l.toFixed(1); $('#cl').textContent = C.bars ? pl(C.bars, 'bar') : (S.lang === 'ru' ? s.replace('.', ',') : s) + ' ' + t('sec').slice(0, 3);
  $('#cs').textContent = C.bars ? (S.lang === 'ru' ? s.replace('.', ',') : s) + ' ' + t('sec') : ' '; $('#cr').textContent = fmt(C.a) + ' – ' + fmt(C.b); $('#ca').textContent = fmt(C.a, 1); $('#cb').textContent = fmt(C.b, 1);
}
function drawClip() {
  const cv = $('#cv'); if (!cv || !C) return; const dp = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; if (cv.width !== W * dp) { cv.width = W * dp; cv.height = H * dp; }
  const c = cv.getContext('2d'); c.setTransform(dp, 0, 0, dp, 0, 0); c.clearRect(0, 0, W, H);
  const l = C.b - C.a, target = l / .42; C.z = C.z ? C.z + (target - C.z) * .18 : target; if (Math.abs(target - C.z) < .01) C.z = target; const mid = (C.a + C.b) / 2, t0 = mid - C.z / 2, px = W / C.z, x0 = (C.a - t0) * px, x1 = (C.b - t0) * px, d = durNow(), now = au().currentTime;
  c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.roundRect(x0 - 3, 4, x1 - x0 + 6, H - 8, 14); c.fill();
  const st = C.z / (W / 6), clipC = css('clip'); let k = Math.ceil(t0 / st);
  for (; k * st < t0 + C.z; k++) {
    const s = k * st; if (s < 0 || s > d) continue; let v = .08; const i0 = Math.floor(s * 50), i1 = Math.max(i0 + 1, Math.floor((s + st) * 50));
    if (P.env) { v = 0; for (let i = i0; i < i1; i++) v = Math.max(v, P.env[i] || 0); v = Math.max(.06, v); } else { const w = S.an[cur().id]?.w; if (w) v = Math.max(.08, w[clamp(Math.floor(s / d * 50), 0, 49)] / 100); }
    const h = v * (H - 34), inn = s >= C.a && s < C.b; c.globalAlpha = inn ? (s <= now ? 1 : .6) : .28; c.fillStyle = inn ? clipC : '#fff'; c.beginPath(); c.roundRect((s - t0) * px, (H - h) / 2, 3, h, 1.5); c.fill();
  }
  c.globalAlpha = 1; c.fillStyle = '#fff'; for (const x of [x0 - 4, x1]) { c.beginPath(); c.roundRect(x, H / 2 - 22, 4, 44, 2); c.fill(); }
  if (now >= C.a && now <= C.b) c.fillRect((now - t0) * px, 14, 1.5, H - 28);
}
function clipBars(d) {
  const x = cur(), bl = barLen(x.id);
  if (bl) { const i = C.bars ? BARS.indexOf(C.bars) + d : d > 0 ? BARS.findIndex(n => n * bl > C.b - C.a) : BARS.filter(n => n * bl < C.b - C.a).length - 1; const n = BARS[clamp(i < 0 && d > 0 ? 4 : i, 0, 4)]; C.bars = n; C.b = C.a + n * bl; }
  else C.b = Math.max(C.a + 1, C.b + d);
  clampClip(); setLoop(); clipText(); bump('#cl');
}
const bump = s => { const e = $(s); if (!e) return; e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); };
function wavePart(id, a, b, n) { const e = P.env, w = S.an[id]?.w, d = durNow(); return Array.from({ length: n }, (_, i) => { const s = a + (b - a) * i / n; if (e) { let m = 0; for (let j = Math.floor(s * 50); j < (s + (b - a) / n) * 50; j++) m = Math.max(m, e[j] || 0); return Math.round(m * 100); } return w ? w[clamp(Math.floor(s / d * 50), 0, 49)] : 30; }); }
function playClip(cid) {
  const k = S.clips.find(c => c.cid === cid), x = k && S.tracks[k.id]; if (!x) return;
  if (P.loop?.cid === cid) return toggle();
  if (x.range && !BL.has(x.id)) { UI.toast(t('looking')); prep(x).then(() => playClip(cid)).catch(() => UI.toast(t('skip'))); return; }
  if (au().dataset.id !== x.id) load(x, false);
  const a = au(), go = () => { a.currentTime = k.a; }; P.loop = { a: k.a, b: k.b, cid };
  if (a.readyState) go(); else a.addEventListener('loadedmetadata', go, { once: true });
  toPlay();
}

/* ---------- темп по нажатиям ---------- */
const bopts = () => { const b = B.o; return b ? [[Math.round(b / 2), 'halft'], [b, 'astap'], [b * 2, 'dbl']].map(([v, k]) => `<button class="opt${v === B.v ? ' on' : ''}" data-act="bset" data-arg="${v}">${v}<small>${t(k)}</small></button>`).join('') : ''; };
function dial() { const n = B.v ? clamp((B.v - 40) / 160, 0, 1) * 61 : 0; document.querySelectorAll('.dial path').forEach((p, i) => p.style.stroke = i < n ? ramp(i / Math.max(1, n)) : ''); }
function openTempo() { const a = S.an[cur().id] || {}; B = { t: [], v: a.bpm || 0, o: a.bpm || 0, k: a.k ?? -1, m: a.m || 0, sig: a.sig || '4/4' }; open_('tempo'); }
function tapBeat() {
  const n = performance.now(); if (B.t.length && n - B.t.at(-1) > 2500) B.t = []; B.t.push(n); if (B.t.length > 24) B.t.shift();
  if (B.t.length > 2) { const d = B.t.slice(1).map((v, i) => v - B.t[i]).sort((a, b) => a - b), md = d[d.length >> 1], ok = d.filter(v => Math.abs(v - md) < md * .25); B.o = B.v = clamp(Math.round(60000 / (ok.reduce((a, b) => a + b, 0) / ok.length)), 30, 300); $('#bv').textContent = B.v; $('#bo').innerHTML = bopts(); dial(); }
  $('#bn').textContent = B.t.length; const r = document.createElement('span'); r.className = 'rip'; $('.dial').append(r); setTimeout(() => r.remove(), 600); navigator.vibrate?.(6);
}
page.addEventListener('pointerdown', e => { if (e.target.closest('[data-tap]')) tapBeat(); });

const hooks = { clip: drawClip, clipReady() { if (C && !C.bars && barLen(cur().id)) { refresh(); } drawClip(); }, tempoReady() { if (B && !B.t.length && !B.v) { const a = S.an[cur().id]; Object.assign(B, { v: a.bpm, o: a.bpm, k: a.k, m: a.m }); refresh(); } } };
for (const n of ['crates', 'crate']) hooks[n] = () => { if (!P.loop?.cid) return; const b = page.querySelector(`[data-pp="${P.loop.cid}"]`), w = b?.closest('.tr,.row')?.querySelectorAll('.mini i'); if (w) { const p = (au().currentTime - P.loop.a) / (P.loop.b - P.loop.a) * w.length; w.forEach((q, i) => q.classList.toggle('on', i <= p)); } };

const rangeDrag = (el, n, fn) => { let side = null; const at = e => { const r = el.getBoundingClientRect(); return clamp(Math.floor((e.clientX - r.left) / r.width * n), 0, n - 1); }; el.onpointerdown = e => { el.setPointerCapture(e.pointerId); side = fn(at(e), null); }; el.onpointermove = e => { if (side !== null) side = fn(at(e), side); }; el.onpointerup = el.onpointercancel = () => { side = null; el.dispatchEvent(new Event('done')); }; };
const after = {
  filters() {
    if (SRC[S.src].radio) return;
    const G = $('.gens'), st = SRC[S.src].step, bars = [...document.querySelectorAll('.hist i')]; let on = $('.gen.on') || G.firstElementChild;
    G.scrollLeft = on.offsetLeft - (G.clientWidth - 120) / 2;
    G.onscroll = () => { if (!G.isConnected) return; const m = G.scrollLeft + G.clientWidth / 2, b = [...G.children].reduce((a, c) => Math.abs(c.offsetLeft + 60 - m) < Math.abs(a.offsetLeft + 60 - m) ? c : a); if (b !== on) { on.classList.remove('on'); b.classList.add('on'); on = b; D.g = b.dataset.arg; navigator.vibrate?.(4); } };
    rangeDrag($('.hist'), bars.length, (i, side) => {
      let a = Math.round((D.y0 - yr(0)) / st), b = Math.floor((D.y1 - yr(0)) / st); if (side === null) side = Math.abs(i - a) <= Math.abs(i - b) ? 0 : 1;
      if (side === 0) { if (i > b) { a = b; b = i; side = 1; } else a = i; } else if (i < a) { b = a; a = i; side = 0; } else b = i;
      D.y0 = yr(a); D.y1 = yr(b) + st - 1; $('#yt').textContent = D.y0 === D.y1 ? D.y0 : D.y0 + ' – ' + D.y1; bars.forEach((q, j) => q.classList.toggle('on', j >= a && j <= b)); return side;
    });
  },
  style() { $('#sq').oninput = e => { const v = e.target.value.toLowerCase(); [...$('#stl').children].forEach(b => b.hidden = !b.textContent.toLowerCase().includes(v)); }; },
  ftempo() {
    const el = $('.hist'); el.addEventListener('done', () => refresh());
    rangeDrag(el, 29, (i, side) => { const v = 60 + i * 5; if (!D.b1) { D.b0 = Math.max(60, v - 10); D.b1 = Math.min(200, v + 10); } if (side === null) side = Math.abs(v - D.b0) <= Math.abs(v - D.b1) ? 0 : 1; if (side === 0) D.b0 = Math.min(v, D.b1 - 5); else D.b1 = Math.max(v, D.b0 + 5); $('#tr').textContent = D.b0 + ' – ' + D.b1; [...el.children].forEach((q, j) => q.classList.toggle('on', 60 + j * 5 >= D.b0 && 60 + j * 5 <= D.b1)); return side; });
  },
  clip() {
    clipText(); requestAnimationFrame(drawClip); const cv = $('#cv'); let s = null;
    cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); s = { x: e.clientX, a: C.a, l: C.b - C.a }; };
    cv.onpointermove = e => { if (!s) return; C.a = s.a - (e.clientX - s.x) * C.z / cv.clientWidth; C.b = C.a + s.l; clampClip(); clipText(); drawClip(); };
    cv.onpointerup = cv.onpointercancel = () => { if (s) { s = null; setLoop(); au().currentTime = C.a; drawClip(); } }; $('#cnm').oninput = e => C.n = e.target.value;
  },
  tempo: dial,
  newcrate() { const i = $('#cn'); i.oninput = () => pg.v = i.value; if (!pg.v && !matchMedia('(pointer:coarse)').matches) i.focus({ preventScroll: true }); },
  search() { const i = $('#q'); let tm; i.oninput = () => { pg.q = i.value; clearTimeout(tm); find(false); tm = setTimeout(() => find(true), 550); }; if (pg.q) find(true); else i.focus({ preventScroll: true }); }
};
let found = [], fid = 0;
async function find(net) {
  const my = ++fid, q = (pg.q || '').trim(), box = $('#res'); if (!box) return; if (q.length < 2) { box.innerHTML = ''; return; }
  const l = q.toLowerCase(), loc = Object.values(S.tracks).filter(x => (x.title + ' ' + x.artist).toLowerCase().includes(l)).slice(0, 20), draw = (more, msg = '') => { if (my !== fid || pg?.n !== 'search') return; found = [...loc, ...more]; box.innerHTML = (found.length ? `<p style="color:var(--muted);font-size:14px;padding:0 4px 4px">${pl(found.length, 'result')}</p>` : '') + found.map((x, i) => row(x, x.id ? bpmR(x.id) : '', 'playfound', i, i)).join('') + (msg && `<p class="hint">${t(msg)}</p>`); };
  draw([], net ? 'looking' : ''); if (!net) return;
  const w = q.replace(/[^\p{L}\p{N}\s]/gu, ' ').trim().split(/\s+/).filter(Boolean).join(' AND '); if (!w) return draw([], 'nores');
  try { const r = await getJSON(IA + 'advancedsearch.php?output=json&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=year&rows=30&q=' + encodeURIComponent(`${SRC[S.src].q} AND mediatype:audio AND (title:(${w}) OR creator:(${w}))`)); const have = new Set(loc.map(x => x.item)); const m = r.response.docs.filter(d => !have.has(d.identifier)).map(d => ({ doc: d, title: caps(one(d.title) || ''), artist: human([].concat(d.creator || '').find(c => w.toLowerCase().split(' and ').some(q => c.toLowerCase().includes(q))) || one(d.creator) || ''), year: d.year || '', c: 'd' })); draw(m, m.length || loc.length ? '' : 'nores'); } catch { draw([], 'offline'); }
}

/* ---------- шторки ---------- */
let sheetRe = null;
function openSheet(html) { sheet.innerHTML = html; sheet.hidden = false; void sheet.offsetWidth; sheet.classList.add('on'); scrim.classList.add('on'); }
function closeSheet() { if (!S.seen && sheet.dataset.k === 'intro') return; sheet.classList.remove('on'); scrim.classList.remove('on'); sheetRe = null; if (party) setTimeout(celebrate, 480); setTimeout(() => { if (!sheet.classList.contains('on')) sheet.hidden = true; }, 420); }
scrim.onclick = closeSheet;
{ let s = null; sheet.addEventListener('pointerdown', e => { if (sheet.scrollTop <= 0) s = { y: e.clientY, id: e.pointerId }; }); sheet.addEventListener('pointermove', e => { if (!s) return; const d = e.clientY - s.y; if (d > 8) { sheet.classList.add('d'); sheet.style.setProperty('--dy', d + 'px'); s.d = d; } }); const f = e => { if (!s) return; const d = s.d || 0; s = null; sheet.classList.remove('d'); sheet.style.setProperty('--dy', '0px'); if (d > 80 && e.type === 'pointerup') closeSheet(); }; for (const n of ['pointerup', 'pointercancel']) addEventListener(n, f); }
const item = (i, a, b, act = '', arg = '') => `<${act ? 'button' : 'div'} class="tr" data-act="${act}" data-arg="${arg}">${ic(i)}<div><p>${esc(a)}</p>${b ? `<small>${esc(b)}</small>` : ''}</div></${act ? 'button' : 'div'}>`;
function saveSheet(id) {
  sheetRe = () => saveSheet(id);
  openSheet(`<h2>${t('saveto')}</h2>${S.crates.map(c => `<button class="tr" data-act="pick" data-arg="${c.id}">${vin(c.c)}<div><p>${esc(c.n)}</p><small>${pl(c.t.length, 'track')}</small></div>${ra(c.t.includes(id))}</button>`).join('')}<button class="btn" data-act="newfromsheet">${ic('plus', 18)}${t('newcrate')}</button>`); sheet.dataset.k = 'save'; sheet.dataset.id = id;
}
function quickSave(id) {
  if (!S.crates.length) S.crates.push({ id: 'c' + Date.now(), n: t('fav'), c: 'a', t: [] });
  const c = cr(S.lastC) || S.crates[0]; if (!c.t.includes(id)) c.t.unshift(id); S.lastC = c.id; save(); return c;
}
function heartUI(id) {
  const d = countLike(id); if (d) UI.counted(d);
  const on = !!inCrates(id).length;
  for (const [i, e] of els) if (Q.list[i]?.id === id) { const b = $('.like', e); b.classList.toggle('on', on); $('span', b).textContent = t(on ? 'saved' : 'save'); }
}
function burst(b) { b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); if (!b.classList.contains('act')) return; for (let i = 0; i < 8; i++) { const s = document.createElement('i'); s.className = 'spark'; s.style.setProperty('--x', Math.cos(i * .785) * 30 + 'px'); s.style.setProperty('--y', Math.sin(i * .785) * 26 + 'px'); b.append(s); setTimeout(() => s.remove(), 620); } }
async function shareIt(d) { try { if (navigator.share) return await navigator.share(d); await navigator.clipboard.writeText([d.text, d.url].filter(Boolean).join('\n')); UI.toast(t('copied')); } catch {} }
const pageUrl = x => IA + 'details/' + encodeURIComponent(x.item);
function relang() { document.documentElement.lang = S.lang; nav.innerHTML = [['feed', 'disc'], ['crates', 'box'], ['goal', 'flag'], ['history', 'clock']].map(([n, i]) => `<button data-act="tab" data-arg="${n}" aria-label="${t(n)}">${ic(i)}<span>${t(n)}</span></button>`).join(''); }

/* ---------- действия ---------- */
const A = {
  toggle() { if (cur()) toggle(); }, pp: () => toggle(), again() { Q.state = 'loading'; waiting = true; layout(); fill(); },
  open(a) { const [n, ...r] = a.split(':'); if (n === 'filters') return A.filters(); if (n === 'goaledit') E = null; if (n === 'clip') return cur() && openClip(); if (n === 'tempo') return cur() && openTempo(); open_(n, r.join(':') || undefined); },
  back() { if (pg?.n === 'clip') P.loop = null; pg = stack.pop() || null; show('back'); },
  tab(a) { if (a === 'feed') return closeAll(); if (pg?.n !== a) open_(a, undefined, 'tab'); },
  gsee() { closeSheet(); A.tab('goal'); },
  gnum(n) { E.n = clamp(n, 1, 100); refresh(); bump('#gn'); }, gset: a => A.gnum(+a), gminus: () => A.gnum(E.n > 20 ? Math.ceil(E.n / 5) * 5 - 5 : E.n - 1), gplus: () => A.gnum(E.n >= 20 ? Math.floor(E.n / 5) * 5 + 5 : E.n + 1),
  greset() { Object.assign(E, GOAL0); refresh(); bump('#gn'); }, gfeed() { E.feed = !E.feed; flip('gfeed', E.feed); },
  gpick(k) { openSheet(`<h2>${t('g_' + k)}</h2>${[0, 3, 4, 5, 6].map(v => `<button class="kv" data-act="gval" data-arg="${k}-${v}"><span style="color:var(--ink)">${hourT(v)}</span>${ra(E[k] === v)}</button>`).join('')}`); sheet.dataset.k = 'gpick'; },
  gval(a) { const [k, v] = a.split('-'); E[k] = +v; closeSheet(); refresh(); },
  gsave() { S.goal = { ...S.goal, n: E.n, start: E.start, feed: E.feed }; const k = dkey(gday()), v = S.days[k]; if (v) v[1] = E.n; S.goal.done = gcount() >= E.n ? k : ''; E = null; save(); head(); A.back(); UI.toast(t('g_saved')); },
  gmon(a) { pg.m = Math.min(0, (pg.m || 0) + +a); refresh(); },
  filters() { D = { ...S.f, st: [...S.f.st] }; open_('filters'); },
  gen(a, b) { if (SRC[S.src].radio) { D.g = a; for (const q of b.parentNode.children) q.classList.toggle('on', q === b); return; } b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); },
  freset() { D = newFilters(S.src); refresh(); }, rare() { D.rare = !D.rare; flip('rare', D.rare); },
  find() { S.f = D; save(); stack = []; pg = null; Q.crate = null; resetFeed(); if (cur()) Q.i++; waiting = true; show(); begin(); },
  resetall() { S.f = newFilters(S.src); save(); resetFeed(); if (cur()) Q.i++; begin(); },
  st(a, b) { const i = D.st.indexOf(a); i < 0 ? D.st.push(a) : D.st.splice(i, 1); $('.ra', b).classList.toggle('on', i < 0); }, stclear() { D.st = []; refresh(); },
  tpre(a) { [D.b0, D.b1] = a.split('-').map(Number); refresh(); bump('#tr'); }, tclear() { D.b0 = D.b1 = 0; refresh(); }, thalf() { D.half = !D.half; flip('thalf', D.half); },
  tfrom(a) { if (!D.b1) { D.b0 = 80; D.b1 = 110; } else D.b0 = clamp(D.b0 + a * 1, 40, D.b1 - 1); refresh(); }, tto(a) { if (!D.b1) { D.b0 = 80; D.b1 = 110; } else D.b1 = clamp(D.b1 + a * 1, D.b0 + 1, 220); refresh(); },
  kmode(a) { D.mode = ['any', 'major', 'minor'][a]; reseg(a); }, note(a) { D.k = D.k === +a ? -1 : +a; refresh(); }, kmatch() { D.match = !D.match; flip('kmatch', D.match, true); }, kclear() { D.k = -1; D.mode = 'any'; refresh(); },
  share() { const x = cur(); if (x) shareIt({ title: x.title, text: x.title + ' — ' + by(x), url: pageUrl(x) }); },
  like(a, b) { const id = cur().id; if (!inCrates(id).length) { quickSave(id); heartUI(id); burst(b); setTimeout(() => saveSheet(id), 330); } else saveSheet(id); },
  dl() {
    const x = cur(); if (!x) return; if (DL.has(x.id)) return DL.get(x.id).ctl.abort(); if (!x.range) return void download(x);
    const mb = x.size ? ', ' + Math.max(1, Math.round(x.size / 1048576)) + ' ' + t('mb') : '';
    openSheet(`<h2>${t('dl_t')}</h2>${item('cut', t('dl_part'), 'WAV, ' + fmt(x.len), 'dlgo', 'part')}${item('disc', t('dl_full'), 'MP3' + (x.full ? ', ' + fmt(x.full) : '') + mb, 'dlgo', 'full')}`); sheet.dataset.k = 'dl';
  },
  dlgo(a) { closeSheet(); if (cur()) download(cur(), a === 'part'); },
  async dlsave() { try { await navigator.share({ files: [readyFile] }); readyFile = null; closeSheet(); } catch (e) { if (e.name !== 'AbortError') UI.toast(t('dl_err')); } },
  hlike(id, b) { if (inCrates(id).length) return saveSheet(id); const c = quickSave(id); b.classList.add('on'); burst(b); heartUI(id); UI.toast(t('savedto') + ' ' + c.n); },
  pick(a, b) { const c = cr(a), id = sheet.dataset.id, i = c.t.indexOf(id); if (i < 0) { c.t.unshift(id); S.lastC = c.id; } else c.t.splice(i, 1); $('.ra', b).classList.toggle('on', i < 0); $('small', b).textContent = pl(c.t.length, 'track'); heartUI(id); save(); if (pg) refresh(); },
  newfromsheet() { const id = sheet.dataset.id; closeSheet(); open_('newcrate'); pg.add = id; },
  cratecol(a) { pg.v = $('#cn').value; pg.c = a; refresh(); },
  cratesave() { const n = $('#cn').value.trim(); if (!n) { $('#cn').focus(); return; } let c = pg.a && cr(pg.a); if (c) { c.n = n; c.c = pg.c; } else { c = { id: 'c' + Date.now(), n, c: pg.c, t: [] }; S.crates.push(c); if (pg.add) { c.t.push(pg.add); S.lastC = c.id; heartUI(pg.add); UI.toast(t('savedto') + ' ' + n); } } save(); A.back(); },
  cratetab(a) { pg.tab = +a; reseg(a); },
  cratemenu() { const c = cr(pg.a); openSheet(`<h2>${esc(c.n)}</h2>${item('pen', t('rename'), '', 'crename')}${item('sort', t('sort'), '', 'csort')}${c.t.length ? item('share', t('share'), '', 'cshare') : ''}${item('trash', t('del'), '', 'cdel')}`); sheet.dataset.k = 'menu'; },
  crename() { closeSheet(); open_('newcrate', pg.a); }, csort() { const c = cr(pg.a); c.t.sort((a, b) => (bpmOf(a) || 999) - (bpmOf(b) || 999)); save(); closeSheet(); pg.tab = 0; refresh(); },
  cshare() { const c = cr(pg.a); closeSheet(); shareIt({ title: c.n, text: c.n + '\n' + c.t.map(i => S.tracks[i]).filter(Boolean).map(x => x.title + ' — ' + by(x) + '\n' + pageUrl(x)).join('\n') }); },
  cdel(a, b) { if (!b.dataset.sure) { b.dataset.sure = 1; $('p', b).textContent = t('delsure'); b.style.color = 'var(--heart)'; return; } const c = cr(pg.a); S.crates = S.crates.filter(x => x !== c); save(); closeSheet(); c.t.forEach(heartUI); UI.toast(t('removed')); A.back(); },
  playcrate(a) { const c = cr(pg.a), l = c.t.map(i => S.tracks[i]).filter(Boolean), x = S.tracks[c.t[+a]] || l[0]; if (!x) return; Q.token++; Q.crate = c.n; Q.list = l; Q.i = l.indexOf(x); els.forEach(e => e.remove()); els.clear(); P.loop = null; stack = []; pg = null; page.hidden = true; begin(true); show(); },
  playclip: a => playClip(a), delclip(a) { if (P.loop?.cid === a) { toPause(); P.loop = null; } S.clips = S.clips.filter(c => c.cid !== a); save(); refresh(); UI.toast(t('removed')); },
  playid(a) { jump(S.tracks[a]); }, async playfound(a, b) { const x = found[a]; if (x.id) return jump(x); b.style.opacity = .5; unlock(); try { const r = await resolve(x.doc); if (r) return jump(r); UI.toast(t('skip')); } catch { UI.toast(t('offline')); } b.style.opacity = ''; },
  theme(a) { S.theme = a; save(); const f = () => { applyTheme(); refresh(); lastTick = -1; }; document.startViewTransition ? document.startViewTransition(f) : f(); },
  lang(a) { S.lang = +a ? 'ru' : 'en'; save(); reseg(a, () => { relang(); show(); page.classList.remove('back'); }); },
  autoplay() { S.autoplay = !S.autoplay; save(); flip('autoplay', S.autoplay); },
  src(a) { if (S.src === a) return; S.src = a; S.f = newFilters(a); save(); document.querySelectorAll('.src').forEach(b => $('.ra', b).classList.toggle('on', b.dataset.arg === a)); resetFeed(); head(); },
  askclear() { openSheet(`<h2>${t('clearq')}</h2><p>${t('clears')}</p><button class="btn" data-act="clear">${t('clear')}</button><button class="btn c" data-act="close">${t('cancel')}</button>`); sheet.dataset.k = 'clear'; }, clear() { S.hist = []; save(); closeSheet(); }, close: () => closeSheet(),
  intro() { S.seen = true; save(); closeSheet(); if (cur()) toPlay(); },
  cminus: () => clipBars(-1), cplus: () => clipBars(1), cloop(a, b) { C.once = !C.once; b.classList.toggle('on', !C.once); setLoop(); },
  cstart(a) { C.a = clamp(C.a + a * .1, 0, C.bars ? durNow() - (C.b - C.a) : C.b - .3); if (C.bars) C.b = C.a + C.bars * barLen(cur().id); clampClip(); setLoop(); clipText(); drawClip(); },
  cend(a) { C.bars = 0; C.b = clamp(C.b + a * .1, C.a + .3, durNow()); setLoop(); clipText(); drawClip(); },
  csave() { const x = cur(); S.clips.unshift({ cid: 'k' + Date.now(), id: x.id, a: +C.a.toFixed(3), b: +C.b.toFixed(3), bars: C.bars, n: C.n.trim() || t('clip'), w: wavePart(x.id, C.a, C.b, 36) }); if (!inCrates(x.id).length) { quickSave(x.id); heartUI(x.id); } save(); A.back(); UI.toast(t('clipsaved')); },
  breset() { const a = S.an[cur().id] || {}; B.t = []; B.v = B.o = a.bpm || 0; refresh(); }, bset(a) { B.v = +a; $('#bv').textContent = B.v; bump('#bv'); document.querySelectorAll('#bo .opt').forEach(b => b.classList.toggle('on', b.dataset.arg === a)); dial(); },
  bsig() { B.sig = { '4/4': '3/4', '3/4': '6/8', '6/8': '4/4' }[B.sig]; refresh(); }, bkey() { openSheet(`<h2>${t('key')}</h2>${[0, 1].map(m => `<div class="notes" style="gap:6px">${NOTES.map((n, i) => `<button class="note${B.k === i && B.m === m ? ' on' : ''}" style="height:46px;border-radius:16px;font-size:15px" data-act="bk" data-arg="${i}-${m}">${n}${m ? 'm' : ''}</button>`).join('')}</div>`).join('')}`); sheet.dataset.k = 'key'; }, bk(a) { [B.k, B.m] = a.split('-').map(Number); closeSheet(); refresh(); },
  bsave() { const id = cur().id; S.an[id] = { ...S.an[id], bpm: B.v, k: B.k, m: B.m, sig: B.sig, man: true }; save(); A.back(); const e = els.get(Q.i); if (e) { $('.bpm', e).textContent = tagA(cur(), S.an[id]); $('.key', e).textContent = keyName(B); $('.key', e).hidden = !keyName(B); } UI.toast(t('temposaved')); }
};
function flip(act, on, re) { const b = page.querySelector(`[data-act="${act}"]`); b.setAttribute('aria-checked', on); $('.sw', b).classList.toggle('on', on); if (re) setTimeout(() => pg && refresh(), 300); }
function reseg(i, f) { const s = page.querySelector('.seg'); s.style.setProperty('--at', i); [...s.querySelectorAll('button')].forEach((b, j) => b.classList.toggle('on', j === +i)); const w = pg; setTimeout(() => { if (pg === w) f ? f() : refresh(); }, 280); }
document.addEventListener('click', e => {
  if (justDragged && feed.contains(e.target)) return; const b = e.target.closest('[data-act]'); if (!b || !b.dataset.act || b.inert) return;
  let [a, ...r] = b.dataset.act.split(':'); A[a]?.(r.length ? r.join(':') : b.dataset.arg, b);
});
for (const n of ['pointerup', 'touchend', 'keydown']) addEventListener(n, () => setTimeout(unlock, 0), { once: true, passive: true });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.tr[data-act]:not(button)')) e.target.click(); });
// кнопка-свайп
{ let s = null;
  page.addEventListener('pointerdown', e => { const b = e.target.closest('.slide'); if (!b) return; s = { b, x: e.clientX, d: 0, m: b.clientWidth - 114 }; b.setPointerCapture(e.pointerId); b.classList.add('d'); });
  page.addEventListener('pointermove', e => { if (!s) return; s.d = clamp(e.clientX - s.x, 0, s.m); s.b.style.setProperty('--x', s.d + 'px'); $('span', s.b).style.opacity = .7 * (1 - s.d / s.m); });
  const end = e => { if (!s) return; const q = s; s = null; q.b.classList.remove('d'); if (e.type === 'pointerup' && (q.d > q.m * .6 || q.d < 6)) go(q.b); else { q.b.style.setProperty('--x', '0px'); $('span', q.b).style.opacity = ''; } };
  const go = b => { if (b.dataset.go) return; b.dataset.go = 1; b.style.setProperty('--x', b.clientWidth - 114 + 'px'); $('span', b).style.opacity = 0; navigator.vibrate?.(10); setTimeout(() => A[b.dataset.slide](), 240); };
  page.addEventListener('pointerup', end); page.addEventListener('pointercancel', end); page.addEventListener('click', e => { const b = e.target.closest('.slide'); if (b && e.detail === 0) go(b); }); }

/* ---------- запуск ---------- */
addEventListener('resize', () => { FH = feed.clientHeight; fitDeck(); });
let dayWas = dkey(gday());
const newDay = () => { const k = dkey(gday()); if (k === dayWas) return; dayWas = k; head(); if (pg?.n === 'goal' || pg?.n === 'progress') refresh(); };
setInterval(newDay, 30000); document.addEventListener('visibilitychange', newDay);
addEventListener('online', () => { if (Q.state === 'offline') A.again(); });
applyTheme(); relang(); show(); fitDeck();
Q.i = 0; Q.state = 'loading'; begin();
if (!S.seen) { openSheet(`<h2>${t('intro')}</h2>${item('up', t('in1'), t('in1s'))}${item('heart', t('save'), t('in2s'))}${item('cut', t('clip'), t('in3s'))}<button class="btn" data-act="intro">${t('start')}</button>`); sheet.dataset.k = 'intro'; }
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
