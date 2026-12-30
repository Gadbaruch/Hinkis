// Pure editing and export logic. All positions are whole samples from the start of the beat file.
// A take is {id, start, data}: data[0] sits at song position `start`. Its audio is never modified.
// The arrangement is a sorted list of non-overlapping {start, end, take} ranges.
export const SR = 48000;
const HOP = 480, FADE = 480, LEAD = 960;

export function voice(take) {
  if (take._v) return take._v;
  const n = Math.floor(take.data.length / HOP), rms = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let k = i * HOP; k < (i + 1) * HOP; k++) s += take.data[k] ** 2; rms[i] = Math.sqrt(s / HOP); }
  const o = Float32Array.from(rms).sort(), noise = o[Math.floor(n * 0.2)] || 0, loud = o[Math.floor(n * 0.95)] || 0;
  const thr = Math.max(0.0005, loud * 0.03, Math.min(noise * 3, loud * 0.15));
  Object.defineProperty(take, '_v', { value: { rms, thr }, enumerable: false });
  return take._v;
}
export function voicedAt(take, pos) {
  const v = voice(take), i = Math.floor((pos - take.start) / HOP);
  return i >= 0 && i < v.rms.length && v.rms[i] > v.thr;
}
// Nearest pause to pos, or the quietest 10 ms if the voice never stops.
export function gapNear(take, pos, rad = 4800) {
  for (let d = 0; d <= rad; d += HOP) for (const p of [pos - d, pos + d]) if (!voicedAt(take, p)) return p;
  let best = Infinity, at = pos;
  for (let p = pos - rad; p <= pos + rad; p += 120) {
    let s = 0; for (let k = -HOP / 2; k < HOP / 2; k++) s += (take.data[p + k - take.start] || 0) ** 2;
    if (s < best) { best = s; at = p; }
  }
  return at;
}
// Where a take takes over. Moves back for a word that starts early, up to one beat.
// When continuing from the last take, waits for the first new word so the old last word can finish.
export function placeIn(take, punch, beat, continuing, oldEnd) {
  let onset = null, gap = 0, k = 1, clear = false;
  for (; k * HOP <= beat; k++) {
    if (voicedAt(take, punch - k * HOP)) { onset = k; gap = 0; } else if (++gap > 20) { clear = true; break; }
  }
  if (onset !== null) return clear || gap > 2 ? Math.max(take.start, punch - onset * HOP - LEAD) : gapNear(take, punch);
  if (continuing && oldEnd > punch) {
    for (let p = punch; p < oldEnd; p += HOP) if (voicedAt(take, p)) return Math.max(punch, p - LEAD);
    return oldEnd;
  }
  return punch;
}
// Where a take ends. People press Stop late, so with an older take underneath the bar line wins.
export function placeOut(take, { start, stop, out, manual, bar, bar1, arr }) {
  if (out != null) return gapNear(take, out);
  const under = arr.some(r => r.start <= stop && r.end > stop + HOP);
  if (under) {
    const line = bar1 + Math.floor((stop - bar1) / bar) * bar;
    if (!manual && line > start && stop - line <= bar / 2) {
      for (let p = line; p <= stop; p += HOP) if (!voicedAt(take, p)) return p;
      return gapNear(take, line);
    }
    return gapNear(take, stop);
  }
  let p = stop; const max = take.start + take.data.length;
  while (p < max && voicedAt(take, p)) p += HOP;
  return Math.min(p, max);
}
export function insert(arr, range) {
  if (range.end <= range.start) return arr;
  const out = [];
  for (const r of arr) {
    if (r.end <= range.start || r.start >= range.end) { out.push(r); continue; }
    if (r.start < range.start) out.push({ ...r, end: range.start });
    if (r.end > range.end) out.push({ ...r, start: range.end });
  }
  // Neighbours from the same take are one continuous recording, so they need no join.
  return [...out, range].sort((a, b) => a.start - b.start).reduce((m, r) => { const l = m[m.length - 1]; if (l && l.end === r.start && l.take === r.take) m[m.length - 1] = { ...l, end: r.end }; else m.push(r); return m; }, []);
}
// off lets a caller render only the part of the song that has vocals.
export function render(arr, len, off = 0, into) {
  const o = into || new Float32Array(len), H = FADE / 2, q = x => Math.sin(Math.min(1, Math.max(0, x)) * Math.PI / 2);
  arr.forEach((r, i) => {
    const a = arr[i - 1]?.end === r.start ? H : 0, b = arr[i + 1]?.start === r.end ? H : 0, d = r.take.data, s = r.take.start;
    for (let p = Math.max(off, r.start - a), e = Math.min(off + len, r.end + b); p < e; p++) {
      let g = 1;
      if (p < r.start - a + FADE) g *= q((p - r.start + a) / FADE);
      if (p >= r.end + b - FADE) g *= q((r.end + b - p) / FADE);
      o[p - off] += (d[p - s] || 0) * g;
    }
  });
  return o;
}
// Sound pieces: stretches of voice split at the pauses. This is what the artist clicks on.
export function pieces(take) {
  if (take._p) return take._p;
  const v = voice(take), out = [];
  for (let i = 0; i < v.rms.length; i++) {
    if (v.rms[i] <= v.thr) continue;
    const a = take.start + i * HOP, b = a + HOP, l = out[out.length - 1];
    if (l && a - l[1] <= 2880) l[1] = b; else out.push([a, b]);
  }
  Object.defineProperty(take, '_p', { value: out.filter(([a, b]) => b - a >= 1920), enumerable: false });
  return take._p;
}
export function piecesOf(arr) {
  const out = [];
  for (const r of arr) for (const [a, b] of pieces(r.take)) {
    const s = Math.max(a, r.start), e = Math.min(b, r.end), l = out[out.length - 1];
    if (e - s < 960) continue;
    if (l && s - l[1] <= 960) l[1] = e; else out.push([s, e]);
  }
  return out;
}
// The pause around a chosen run of pieces: the edit may land anywhere inside it.
export function pauseBefore(ps, i) { return [Math.max(ps[i - 1]?.[1] ?? 0, ps[i][0] - SR), Math.max(ps[i - 1]?.[1] ?? 0, ps[i][0] - 240)]; }
export function pauseAfter(ps, i, len) { return [Math.min(ps[i][1] + 240, ps[i + 1]?.[0] ?? len), Math.min(ps[i + 1]?.[0] ?? len, ps[i][1] + SR)]; }
// Finds a spot inside the pause where the new take is silent too, starting from `from`.
export function placeInPause(take, [lo, hi], fromEnd) {
  for (let d = 0; d <= hi - lo; d += 240) { const p = fromEnd ? hi - d : lo + d; if (!voicedAt(take, p)) return p; }
  let best = Infinity, at = fromEnd ? hi : lo;
  for (let p = lo; p <= hi; p += 120) { let s = 0; for (let k = -240; k < 240; k++) s += (take.data[p + k - take.start] || 0) ** 2; if (s < best) { best = s; at = p; } }
  return at;
}
export const cutPart = (arr, a, b) => insert(arr, { start: a, end: b, take: null }).filter(r => r.take);
export function usePart(arr, take, a, b) {
  const end = take.start + take.data.length, s = Math.max(0, take.start, a), e = Math.min(end, b);
  return e > s ? insert(arr, { start: s, end: e, take }) : arr;
}
// Moves the edge between range i-1 and i. Each side can only reach audio its take really has.
export function moveJoin(arr, i, pos) {
  const L = arr[i - 1], R = arr[i], joined = L && L.end === R.start;
  const lo = Math.max(R.take.start, joined ? L.start + FADE : L ? L.end : 0, 0), hi = Math.min(R.end - FADE, joined ? L.take.start + L.take.data.length : Infinity);
  const p = Math.round(Math.max(lo, Math.min(hi, pos)));
  return arr.map((r, k) => k === i ? { ...r, start: p } : joined && k === i - 1 ? { ...r, end: p } : r);
}
// Even spread from far left to far right. An odd voice sits in the center.
export function pans(n, width) {
  const o = []; const pairs = n >> 1;
  for (let i = 0; i < pairs; i++) { const x = (pairs - i) / pairs * width; o.push(-x, x); }
  if (n % 2) o.push(0);
  return o;
}
// Packs raw takes into as few full-length lanes as possible without overlap.
export function lanes(takes) {
  const L = [];
  for (const t of [...takes].sort((a, b) => a.start - b.start)) {
    const l = L.find(l => l.end <= t.start) || L[L.push({ end: 0, takes: [] }) - 1];
    l.takes.push(t); l.end = t.start + t.data.length;
  }
  return L.map(l => l.takes);
}
export function wav24(chs) {
  const n = chs[0].length, C = chs.length, b = new Uint8Array(44 + n * C * 3), v = new DataView(b.buffer);
  const s = (o, t) => [...t].forEach((c, i) => b[o + i] = c.charCodeAt(0));
  s(0, 'RIFF'); v.setUint32(4, 36 + n * C * 3, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, C, true);
  v.setUint32(24, SR, true); v.setUint32(28, SR * C * 3, true); v.setUint16(32, C * 3, true); v.setUint16(34, 24, true); s(36, 'data'); v.setUint32(40, n * C * 3, true);
  let o = 44;
  for (let i = 0; i < n; i++) for (const c of chs) { const x = Math.max(-8388608, Math.min(8388607, Math.round(c[i] * 8388608))); b[o++] = x; b[o++] = x >> 8; b[o++] = x >> 16; }
  return b;
}
const T = Uint32Array.from({ length: 256 }, (_, i) => { for (let k = 0; k < 8; k++) i = i & 1 ? 0xEDB88320 ^ (i >>> 1) : i >>> 1; return i; });
const crc = b => { let c = -1; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
export function zip(files) {
  const parts = [], dir = []; let off = 0, dl = 0;
  for (const [name, data] of files) {
    const n = new TextEncoder().encode(name), c = crc(data);
    const h = (sig, central) => {
      const b = new Uint8Array((central ? 46 : 30) + n.length), v = new DataView(b.buffer), k = central ? 2 : 0;
      v.setUint32(0, sig, true); if (central) v.setUint16(4, 20, true);
      v.setUint16(4 + k, 20, true); v.setUint16(6 + k, 0x800, true); v.setUint16(12 + k, 0x21, true);
      v.setUint32(14 + k, c, true); v.setUint32(18 + k, data.length, true); v.setUint32(22 + k, data.length, true); v.setUint16(26 + k, n.length, true);
      if (central) v.setUint32(42, off, true); b.set(n, central ? 46 : 30); return b;
    };
    const d = h(0x02014b50, true); dir.push(d); dl += d.length;
    const l = h(0x04034b50, false); parts.push(l, data); off += l.length + data.length;
  }
  const e = new Uint8Array(22), v = new DataView(e.buffer); v.setUint32(0, 0x06054b50, true);
  v.setUint16(8, files.length, true); v.setUint16(10, files.length, true); v.setUint32(12, dl, true); v.setUint32(16, off, true);
  return [...parts, ...dir, e];
}
export function chirp() {
  const n = SR * .03, a = new Float32Array(n);
  for (let i = 0; i < n; i++) { const t = i / SR; a[i] = Math.sin(2 * Math.PI * (800 * t + 5200 / .06 * t * t)) * Math.sin(Math.PI * i / n) ** 2; }
  return a;
}
export function findLag(rec, at, sig, max) {
  let best = 0, lag = 0, sum = 0;
  for (let l = 0; l < max; l++) { let s = 0; for (let i = 0; i < sig.length; i++) s += (rec[at + l + i] || 0) * sig[i]; s = Math.abs(s); sum += s * s; if (s > best) { best = s; lag = l; } }
  return best > 1e-3 && best / Math.sqrt(sum / max) > 6 ? lag : null;
}

// True when the sound card had to wait for the computer: the audio clock fell behind the real one, or there were holes.
export function starved(a, b) { const w = b.w - a.w; return w > 1 && Math.max(w - (b.c - a.c), b.u - a.u) > w * .03; }
// Does the mic hear the beat from the speakers? The beat then shows up in the take at the same small delay again and again.
export function bleed(take, beat) {
  const Q = 4, N = 6000, M = 720, W = N * Q, loud = Float32Array.from(voice(take).rms).sort().at(-1 - voice(take).rms.length * .05 | 0) || 0, L = []; let seen = 0;
  const thin = (d, at, n) => { const o = new Float32Array(n); let last = 0; for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < Q; k++) s += d[at + i * Q + k] || 0; o[i] = s - last; last = s; } o[0] = 0; return o; };
  for (let j = 0; j < 8; j++) {
    const at = Math.round((take.data.length - W) * (j + .5) / 8), p = take.start + at; if (at < 0 || p < M * Q || p + W + M * Q > beat.length) continue;
    const x = thin(take.data, at, N), y = thin(beat, p - M * Q, N + 2 * M); let ex = 0, ey = 0, raw = 0; for (let i = 0; i < N; i++) { ex += x[i] ** 2; ey += y[i] ** 2; raw += take.data[at + i * Q] ** 2; } if (ey < 1e-4 || Math.sqrt(raw / N) < loud * .08) continue; seen++;
    let best = 0, lag = 0; for (let l = 0; l < 2 * M; l++) { let s = 0; for (let i = 0; i < N; i++) s += x[i] * y[l + i]; s = Math.abs(s) / Math.sqrt(ex * ey || 1); if (s > best) { best = s; lag = l; } ey += y[l + N] ** 2 - y[l] ** 2; } if (best > .25) L.push(lag);
  }
  return L.some(l => { const n = L.filter(x => Math.abs(x - l) <= 4).length; return n >= 3 && n >= seen * .4; });
}

// ---- making parts longer or shorter ----
// The original beat never changes. A map lists which stretches of it play, in order: [{from, to}].
export const mapLen = m => m.reduce((a, s) => a + s.to - s.from, 0);
export function mapSlice(m, a, b) { const o = []; let p = 0; for (const s of m) { const n = s.to - s.from, x = Math.max(a, p), y = Math.min(b, p + n); if (y > x) o.push({ from: s.from + x - p, to: s.from + y - p }); p += n; } return o; }
const tidy = m => { const o = []; for (const s of m) { const l = o.at(-1); if (l && l.to === s.from) l.to = s.to; else o.push({ ...s }); } return o; };
export const mapInsert = (m, at, add) => tidy([...mapSlice(m, 0, at), ...add, ...mapSlice(m, at, Infinity)]);
export const mapRemove = (m, a, b) => tidy([...mapSlice(m, 0, a), ...mapSlice(m, b, Infinity)]);
// Joins fade just before the new stretch begins, so its first hit stays whole.
export function buildBeat(src, m) {
  const o = new Float32Array(mapLen(m)), F = 240; let p = 0; m.forEach((s, i) => { o.set(src.subarray(s.from, s.to), p); if (i) for (let k = 0; k < F && k < p; k++) { const g = (F - k) / F, j = s.from - 1 - k; o[p - 1 - k] = o[p - 1 - k] * (1 - g) + (j >= 0 ? src[j] : 0) * g; } p += s.to - s.from; }); return o;
}
const moved = (t, d, id) => { const { n, start, data, checked, tid, _pk } = t; return { id: id ?? t.id, n, start: start + d, data, checked, ...(id == null && tid ? { tid } : {}), ...(_pk ? { _pk } : {}) }; };
// Opens time at a (shift > 0) or removes the -shift samples after a (shift < 0), in one channel. Takes used on both sides are copied, so nothing goes out of time.
export function retime(takes, arr, a, shift, nextId) {
  const ins = shift > 0, cut = ins ? a : a - shift, early = [], late = [], T = []; for (const r of arr) { if (r.start < a) early.push({ ...r, end: Math.min(r.end, a) }); if (r.end > cut) late.push({ ...r, start: Math.max(r.start, cut) }); }
  const map = new Map(); for (const t of takes) { const e = early.some(r => r.take === t), l = late.some(r => r.take === t), mid = t.start + t.data.length / 2; if (e && l) { const c = moved(t, shift, nextId()); T.push(t, c); map.set(t, c); } else if (l || (!e && !arr.some(r => r.take === t) && mid >= cut)) { const c = moved(t, shift); T.push(c); map.set(t, c); } else if (e || ins || mid < a) T.push(t); }
  return { takes: T, arr: [...early, ...late.map(r => ({ start: r.start + shift, end: r.end + shift, take: map.get(r.take) }))] };
}
