// Анализ звука: волна, темп (BPM) и тональность. На входе моно 22050 Гц.
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let b = n >> 1;
    for (; j & b; b >>= 1) j ^= b;
    j ^= b;
    if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a), h = len >> 1;
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = i; k < i + h; k++) {
        const xr = re[k + h] * cr - im[k + h] * ci, xi = re[k + h] * ci + im[k + h] * cr;
        re[k + h] = re[k] - xr; im[k + h] = im[k] - xi; re[k] += xr; im[k] += xi;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}
const hann = n => Float32Array.from({ length: n }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / n));

function tempo(x, sr) {
  const N = 512, H = 128, fps = sr / H, F = Math.floor((x.length - N) / H), win = hann(N), B = 24;
  if (F < fps * 8) return 0;
  const flux = new Float32Array(F); let prev = new Float32Array(B);
  const edge = Array.from({ length: B + 1 }, (_, i) => Math.max(1, Math.round(2 * Math.pow(N / 4, i / B))));
  const re = new Float32Array(N), im = new Float32Array(N);
  for (let f = 0; f < F; f++) {
    for (let i = 0; i < N; i++) { re[i] = x[f * H + i] * win[i]; im[i] = 0; }
    fft(re, im);
    const cur = new Float32Array(B); let s = 0;
    for (let b = 0; b < B; b++) {
      let e = 0; const to = Math.max(edge[b] + 1, edge[b + 1]);
      for (let k = edge[b]; k < to; k++) e += re[k] * re[k] + im[k] * im[k];
      cur[b] = Math.log(1 + 100 * Math.sqrt(e / (to - edge[b])));
      s += Math.max(0, cur[b] - prev[b]);
    }
    flux[f] = f ? s : 0; prev = cur;
  }
  // убираем медленный фон
  const w = Math.round(fps / 2), o = new Float32Array(F); let sum = 0;
  for (let i = 0; i < Math.min(w, F); i++) sum += flux[i];
  for (let i = 0; i < F; i++) {
    if (i + w < F) sum += flux[i + w];
    if (i - w - 1 >= 0) sum -= flux[i - w - 1];
    o[i] = Math.max(0, flux[i] - sum / (Math.min(F - 1, i + w) - Math.max(0, i - w) + 1));
  }
  const L = Math.ceil(fps * 60 / 40 * 2) + 2, ac = new Float32Array(L);
  for (let l = 1; l < L; l++) { let s = 0; for (let i = 0; i + l < F; i++) s += o[i] * o[i + l]; ac[l] = s / (F - l); }
  const at = l => { const i = Math.floor(l), t = l - i; return i + 1 < L ? ac[i] * (1 - t) + ac[i + 1] * t : 0; };
  let best = 0, bpm = 0;
  for (let b = 55; b <= 185; b += .25) {
    const l = fps * 60 / b, pr = Math.exp(-.5 * Math.pow(Math.log2(b / 100) / .7, 2));
    const s = (at(l) + .5 * at(2 * l) + .25 * at(l / 2)) * pr;
    if (s > best) { best = s; bpm = b; }
  }
  return Math.round(bpm);
}

const MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
const MIN = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
function corr(a, b, r) {
  const ma = a.reduce((x, y) => x + y) / 12, mb = b.reduce((x, y) => x + y) / 12; let n = 0, p = 0, q = 0;
  for (let i = 0; i < 12; i++) { const u = a[(i + r) % 12] - ma, v = b[i] - mb; n += u * v; p += u * u; q += v * v; }
  return n / Math.sqrt(p * q || 1);
}
function key(x, sr) {
  const N = 4096, win = hann(N), c = new Float64Array(12), re = new Float32Array(N), im = new Float32Array(N);
  for (let s = 0; s + N < x.length; s += N) {
    for (let i = 0; i < N; i++) { re[i] = x[s + i] * win[i]; im[i] = 0; }
    fft(re, im);
    const f = new Float64Array(12); let t = 0;
    for (let k = Math.ceil(80 * N / sr); k < 1600 * N / sr; k++) {
      const m = Math.hypot(re[k], im[k]);
      if (m < Math.hypot(re[k - 1], im[k - 1]) || m < Math.hypot(re[k + 1], im[k + 1])) continue;
      const p = ((Math.round(12 * Math.log2(k * sr / N / 440)) + 9) % 12 + 12) % 12; f[p] += m; t += m;
    }
    if (t > 1e-3) for (let i = 0; i < 12; i++) c[i] += f[i] / t;
  }
  const a = [...c]; let best = -2, r = { k: 0, m: 0 };
  for (let k = 0; k < 12; k++) for (const m of [0, 1]) { const s = corr(a, m ? MIN : MAJ, k); if (s > best) { best = s; r = { k, m }; } }
  return r;
}

function analyse(x, sr, bars = 50) {
  const fr = Math.floor(sr / 50), n = Math.floor(x.length / fr), env = new Float32Array(n); let mx = 1e-6;
  for (let i = 0; i < n; i++) { let s = 0; for (let j = i * fr; j < (i + 1) * fr; j++) s += x[j] * x[j]; env[i] = Math.sqrt(s / fr); if (env[i] > mx) mx = env[i]; }
  for (let i = 0; i < n; i++) env[i] /= mx;
  const w = []; for (let b = 0; b < bars; b++) { let s = 0, a = Math.floor(b * n / bars), e = Math.max(a + 1, Math.floor((b + 1) * n / bars)); for (let i = a; i < e; i++) s += env[i] || 0; w.push(s / (e - a)); }
  const wm = Math.max(...w, 1e-6);
  // минута из середины, вдвое реже
  const want = Math.min(x.length, 60 * sr), st = Math.floor((x.length - want) / 2), y = new Float32Array(want >> 1);
  for (let i = 0; i < y.length; i++) y[i] = (x[st + 2 * i] + x[st + 2 * i + 1]) / 2;
  const k = key(y, sr / 2);
  return { env, w: w.map(v => Math.round(v / wm * 100)), bpm: tempo(y, sr / 2), k: k.k, m: k.m };
}
// кусок записи в WAV
function wav(ch, sr) {
  const n = ch.length, len = ch[0].length, skip = Math.min(len >> 1, Math.floor(sr * .06)), L = len - skip, v = new DataView(new ArrayBuffer(44 + L * n * 2)), w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + L * n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, n, true); v.setUint32(24, sr, true); v.setUint32(28, sr * n * 2, true); v.setUint16(32, n * 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, L * n * 2, true);
  const pcm = new Int16Array(v.buffer, 44), fade = Math.floor(sr * .03);
  for (let c = 0; c < n; c++) { const d = ch[c]; for (let i = 0; i < L; i++) pcm[i * n + c] = Math.max(-1, Math.min(1, d[i + skip])) * Math.min(1, i / fade, (L - i) / fade) * 32767; }
  return new Blob([v.buffer], { type: 'audio/wav' });
}
if (typeof module !== 'undefined') module.exports = { analyse };
else onmessage = e => {
  const { ch, sr, id } = e.data; if (e.data.wav) return postMessage({ id, blob: wav(ch, sr) });
  const x = ch[0], b = ch[1]; if (b) for (let i = 0; i < x.length; i++) x[i] = (x[i] + b[i]) / 2;
  const r = analyse(x, sr); r.id = e.data.id; postMessage(r, [r.env.buffer]); };
