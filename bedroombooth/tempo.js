// Finds tempo and the first beat from the audio itself.
// 1. Onset strength in three bands. 2. Rough tempo by self-similarity. 3. Fine tempo and beat position by phase.
const HOP = 256;
export function onsets(x, sr) {
  const n = Math.floor(x.length / HOP), bands = [new Float32Array(n), new Float32Array(n), new Float32Array(n)], kl = 1 - Math.exp(-2 * Math.PI * 160 / sr), kh = 1 - Math.exp(-2 * Math.PI * 2500 / sr);
  let l = 0, h = 0, l2 = 0; for (let i = 0; i < n; i++) { let a = 0, b = 0, c = 0; for (let k = i * HOP; k < (i + 1) * HOP; k++) { const v = x[k]; l += kl * (v - l); l2 += kl * (l - l2); h += kh * (v - h); a += l2 * l2; b += (h - l) ** 2; c += (v - h) ** 2; } bands[0][i] = a; bands[1][i] = b; bands[2][i] = c; }
  const o = new Float32Array(n), low = new Float32Array(n);
  // Sustained notes ripple, so each band is averaged over about 20 ms and bands that don't really hit count for less.
  bands.forEach((e, j) => { const b = new Float32Array(n), W = 4; let q = 0; for (let i = 0; i < n; i++) { q += e[i]; if (i >= W) q -= e[i - W]; b[i] = Math.max(0, q); } let mx = 0; for (const v of b) mx = Math.max(mx, v); if (!mx) return;
    const f = i => Math.log(1 + 100 * b[i] / mx), d = new Float32Array(n), R = Math.round(sr / HOP * .4); let run = 0, s = 0, s2 = 0; for (let i = 0; i < n; i++) d[i] = i < W ? (i ? 0 : f(3)) : Math.max(0, f(i) - f(i - W)); const c = new Float32Array(n + 1); for (let i = 0; i < n; i++) c[i + 1] = c[i] + d[i];
    for (let i = 0; i < n; i++) { const p = Math.max(0, i - R), r = Math.min(n, i + R); run = (c[r] - c[p]) / (r - p); d[i] = Math.max(0, d[i] - run); s += d[i]; s2 += d[i] * d[i]; } if (!s) return; const peaky = Math.min(1, Math.max(.05, (s2 * n / (s * s) - 2) / 6)); for (let i = 0; i < n; i++) { const v = d[Math.min(n - 1, i + 1)] / s * n * peaky; o[i] += v * [1.4, 1, .6][j]; if (!j) low[i] = v; } });
  return { o, low, rate: sr / HOP };
}
export function detect(x, sr) {
  const { o, low, rate } = onsets(x, sr), n = o.length; let mean = 0; for (const v of o) mean += v / n; if (!mean || n < rate * 4) return { bpm: 90, first: 0, sure: false };
  const z = o.map(v => v - mean), maxL = Math.min(n - 1, Math.ceil(rate * 60 / 55 * 4) + 2), ac = new Float32Array(maxL + 1); for (let L = 0; L <= maxL; L++) { let s = 0; for (let i = L; i < n; i++) s += z[i] * z[i - L]; ac[L] = s / (n - L); }
  const at = L => { let m = 0; for (let k = Math.floor(L) - 1; k <= Math.ceil(L) + 1; k++) if (k > 0 && k <= maxL) m = Math.max(m, ac[k]); return m; };
  const score = b => { const L = rate * 60 / b; return (at(L) + .7 * at(2 * L) + .9 * at(4 * L) + .4 * at(L / 2)) * Math.exp(-.5 * (Math.log2(b / 108) / .75) ** 2); };
  let best = 0, bpm = 90, sum = 0, cnt = 0; for (let b = 58; b <= 190; b += .5) { const s = score(b); sum += s; cnt++; if (s > best) { best = s; bpm = b; } }
  // Long songs pin the tempo down to about a hundredth of a BPM.
  const ph = (b, m, src = z) => { const w = 2 * Math.PI * b * m / 60 / rate; let c = 0, s = 0; for (let i = 0; i < n; i++) if (src[i]) { c += src[i] * Math.cos(w * i); s += src[i] * Math.sin(w * i); } return [Math.hypot(c, s), Math.atan2(s, c)]; };
  const fine = b => ph(b, 1)[0] + ph(b, 2)[0] + ph(b, 4)[0]; let fs = 0, fb = bpm; const scan = (c, r, st) => { for (let b = c - r; b <= c + r + 1e-9; b += st) { const s = fine(b); if (s > fs) { fs = s; fb = b; } } }; const st = Math.max(.03, 60 / (n / rate) / 6); scan(bpm, 1.6, st); scan(fb, st, st / 8);
  for (const c of [Math.round(fb), Math.round(fb * 2) / 2]) if (Math.abs(c - fb) < Math.max(.06, 8 / (n / rate)) && fine(c) > fs * .985) { fb = c; break; } fb = Math.round(fb * 100) / 100;
  // Beat position: the spot in the beat where hits line up best.
  const T = rate * 60 / fb, fit = p => { let s = 0, c = 0; for (let t = p; t < n - 2; t += T) { const i = Math.round(t); s += Math.max(o[i], (o[i - 1] || 0) * .8, o[i + 1] * .8) + low[i]; c++; } return s / c; };
  let bs = -1, off = 0; for (let p = 0; p < T; p += .5) { const s = fit(p); if (s > bs) { bs = s; off = p; } }
  let pk = 0; for (const v of x) pk = Math.max(pk, Math.abs(v)); let on = 0; while (on < x.length && Math.abs(x[on]) < pk * .02) on++;
  // Beats nearly always begin on the beat, so trust where the sound starts if it fits nearly as well.
  const sf = on / HOP % T; let ss = 0; for (let d = -1; d <= 2; d += .5) ss = Math.max(ss, fit((sf + d + T) % T)); if (ss > bs * .5) off = sf;
  let first = off * HOP / sr; const bt = 60 / fb, start = on / sr; first += Math.ceil((start - first) / bt - .2) * bt; if (first < 0) first += bt; if (Math.abs(first - start) < .035) first = start; if (first < .012 || Math.abs(first - bt) < .02 && start < .012) first = 0;
  return { bpm: fb, first, sure: best / (sum / cnt) > 1.9 };
}
