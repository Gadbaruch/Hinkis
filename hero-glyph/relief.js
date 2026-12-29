// A small sculptor. Shapes are not painted, they are inflated: the distance from the cut edge becomes height,
// with a crisp step at the outline and a soft swell inside, the way low relief is actually cut. Heights are floats,
// so the light sees smooth stone. FIELD is the cut-back background, FRONT the original face of the wall.
const FIELD = 12, FRONT = 22, HMAX = 36, TAU = Math.PI * 2;
const PIG = { red: [150, 62, 34], dark: [70, 50, 38], white: [236, 224, 198], ochre: [196, 142, 62], blue: [92, 128, 138], green: [112, 128, 92] };
const STONE = [221, 199, 166];
const P2 = (...a) => { const p = new Path2D(); a.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; };
const LN = (...a) => { const p = new Path2D(); a.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); return p; };
const RR = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const EL = (x, y, a, b, r = 0) => { const p = new Path2D(); p.ellipse(x, y, a, b, r, 0, TAU); return p; };
const SV = s => new Path2D(s);
const PUT = (path, x, y, s = 1, r = 0, sx = 1) => { const p = new Path2D(), m = new DOMMatrix().translate(x, y).rotate(r * 180 / Math.PI).scale(s * sx, s); p.addPath(path, m); return p; };
const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
// material is told by the cut, not by colour
const TEX = {
  wood: (x, y) => { const g = vnoise(x * .16 + y * .02, y * 1.5 + fbm2(x * .05, y * .1) * 5); return (g - .5) * 1.5 - (Math.abs(g - .5) < .06 ? .5 : 0); },
  peck: (x, y) => (vnoise(x * .75, y * .75) - .5) * 1.5 - Math.max(0, vnoise(x * .5 + 9, y * .5) - .62) * 4.5,
  hide: (x, y) => (vnoise(x * .9 + y * .5, y * .35) - .5) * .9,
  bread: (x, y) => -Math.max(0, vnoise(x * .9, y * .9) - .6) * 3,
  linen: (x, y) => (vnoise(x * 2.6, y * .5) - .5) * .35,
  skin: () => 0 };
const hash = (x, y) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967295; };
const vnoise = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return a + (b - a) * f + (c - a) * g + (a - b - c + d) * f * g; };
const fbm2 = (x, y) => vnoise(x, y) * .55 + vnoise(x * 2.1 + 5, y * 2.1) * .28 + vnoise(x * 4.3, y * 4.3 + 9) * .17;

const scratch = document.createElement('canvas'), sx2 = scratch.getContext('2d', { willReadFrequently: true });
const probeC = Object.assign(document.createElement('canvas'), { width: 152, height: 152 }).getContext('2d', { willReadFrequently: true });
let edtF = new Float64Array(1), edtV = new Int32Array(1), edtZ = new Float64Array(1);
function edt(g, w, h) { // exact squared distance transform (Felzenszwalb), g holds 0 outside and big inside
  const n = Math.max(w, h) + 2; if (edtF.length < n) { edtF = new Float64Array(n); edtV = new Int32Array(n); edtZ = new Float64Array(n + 1); } const f = edtF, v = edtV, z = edtZ;
  const pass = (o, st, len) => { let k = 0; for (let i = 0; i < len; i++) f[i] = g[o + i * st]; v[0] = 0; z[0] = -1e20; z[1] = 1e20; for (let q = 1; q < len; q++) { let s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); while (s <= z[k]) { k--; s = ((f[q] + q * q) - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); } k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; } k = 0; for (let q = 0; q < len; q++) { while (z[k + 1] < q) k++; const d = q - v[k]; g[o + q * st] = d * d + f[v[k]]; } };
  for (let x = 0; x < w; x++) pass(x, w, h); for (let y = 0; y < h; y++) pass(y * w, 1, w);
}
class Carver {
  constructor(w, h, res, ox = 0, oy = 0, floor = FIELD) { this.res = res; this.w = Math.ceil(w * res); this.h = Math.ceil(h * res); this.uw = w; this.uh = h; this.ox = ox; this.oy = oy; this.floor = floor; const n = this.w * this.h; this.H = new Float32Array(n).fill(floor); this.A = new Uint8Array(n); this.T = new Uint8Array(n * 4); }
  raster(bb, f) { const { res } = this; if (bb === 'full') bb = this.all; const x0 = Math.max(0, Math.floor((bb[0] + this.ox) * res) - 2), y0 = Math.max(0, Math.floor((bb[1] + this.oy) * res) - 2), x1 = Math.min(this.w, Math.ceil((bb[2] + this.ox) * res) + 2), y1 = Math.min(this.h, Math.ceil((bb[3] + this.oy) * res) + 2), w = x1 - x0, h = y1 - y0; if (w <= 0 || h <= 0) return null; if (scratch.width < w || scratch.height < h) { scratch.width = Math.max(scratch.width, w); scratch.height = Math.max(scratch.height, h); } sx2.setTransform(1, 0, 0, 1, 0, 0); sx2.clearRect(0, 0, w, h); sx2.setTransform(res, 0, 0, res, this.ox * res - x0, this.oy * res - y0); sx2.fillStyle = sx2.strokeStyle = '#fff'; sx2.lineCap = sx2.lineJoin = 'round'; f(sx2); return { x0, y0, w, h, d: sx2.getImageData(0, 0, w, h).data }; }
  // find where a shape is with a tiny drawing first, so only that patch gets sculpted
  tight(bb, f) { const x0 = bb[0], y0 = bb[1], bw = bb[2] - x0, bh = bb[3] - y0, k = Math.min(1, 150 / Math.max(bw, bh)), w = Math.ceil(bw * k), h = Math.ceil(bh * k); if (w < 1 || h < 1) return bb; probeC.setTransform(1, 0, 0, 1, 0, 0); probeC.clearRect(0, 0, w, h); probeC.setTransform(k, 0, 0, k, -x0 * k, -y0 * k); probeC.fillStyle = probeC.strokeStyle = '#fff'; probeC.lineCap = probeC.lineJoin = 'round'; f(probeC, 1.5 / k); const d = new Uint32Array(probeC.getImageData(0, 0, w, h).data.buffer); let a = w, b = h, c = -1, e = -1; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (d[i]) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > e) e = y; } return c < 0 ? null : [Math.max(bb[0], x0 + (a - 1.5) / k), Math.max(bb[1], y0 + (b - 1.5) / k), Math.min(bb[2], x0 + (c + 2.5) / k), Math.min(bb[3], y0 + (e + 2.5) / k)]; }
  get all() { return [-this.ox, -this.oy, this.uw - this.ox, this.uh - this.oy]; }
  // o: z base, h swell, bev width of the swell, e share of the height that is a sharp step, tint+ts pigment, cuts incised lines
  part(paths, o = {}) {
    const { z = this.floor, h = 7, bev = 5, e = .42, tint, ts = .5, cuts = [], sink = false, tex, fuse } = o, L = Array.isArray(paths) ? paths : [paths], bb = this.tight(o.bb || this.all, (c, lw) => { c.lineWidth = lw; L.forEach(p => { c.fill(p); c.stroke(p); }); }); if (!bb) return this; const tx = tex && TEX[tex], R = this.raster(bb, c => L.forEach(p => c.fill(p))); if (!R) return this;
    const { x0, y0, w, h: hh, d } = R, g = new Float64Array(w * hh); for (let i = 0; i < g.length; i++) g[i] = d[i * 4 + 3] > 127 ? 1e9 : 0; edt(g, w, hh); const bp = bev * this.res, mask = new Uint8Array(w * hh);
    const fx = fuse && (fuse[0] + this.ox) * this.res - x0, fy = fuse && (fuse[1] + this.oy) * this.res - y0, melt = (x, y, j, v) => { if (!fuse || this.A[j] < 128) return v; const t = Math.min(1, Math.max(0, (Math.hypot(x - fx, y - fy) / this.res - fuse[2] * .35) / (fuse[2] * .65))); return this.H[j] + (v - this.H[j]) * t * t * (3 - 2 * t); };
    for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) { const i = y * w + x, a = d[i * 4 + 3]; if (!a) continue; const j = (y + y0) * this.w + x + x0; mask[i] = a; if (a > 127) { const t = Math.min(1, Math.sqrt(g[i]) / bp), dome = Math.sqrt(1 - (1 - t) * (1 - t)); this.H[j] = sink ? this.H[j] - h * (e + (1 - e) * dome) : melt(x, y, j, z + h * (e + (1 - e) * dome)) + (tx ? tx((x + x0) / this.res - this.ox, (y + y0) / this.res - this.oy) * t : 0); } if (a > this.A[j]) this.A[j] = a; if (tint && a > 127) { const k = j * 4; this.T[k] = tint[0]; this.T[k + 1] = tint[1]; this.T[k + 2] = tint[2]; this.T[k + 3] = ts * 255; } else if (!sink && a > 127) this.T[j * 4 + 3] = 0; }
    for (const [p, lw, dep, fill, tn, tss] of cuts) { const Q = this.raster(bb, c => { if (fill) c.fill(p); else { c.lineWidth = lw; c.stroke(p); } }); for (let i = 0; i < mask.length; i++) { const a = Q.d[i * 4 + 3]; if (a && mask[i] > 100) { const j = (Math.floor(i / w) + y0) * this.w + i % w + x0; this.H[j] -= dep * a / 255; if (tn && a > 90) { const k = j * 4; this.T[k] = tn[0]; this.T[k + 1] = tn[1]; this.T[k + 2] = tn[2]; this.T[k + 3] = (tss ?? .7) * 255; } } } }
    return this;
  }
  cut(p, lw, dep, bb = this.all, fill) { bb = this.tight(bb, (c, m) => { c.lineWidth = Math.max(lw, m); c.stroke(p); if (fill) c.fill(p); }); if (!bb) return this; const Q = this.raster(bb, c => { if (fill) c.fill(p); else { c.lineWidth = lw; c.stroke(p); } }); if (Q) for (let i = 0; i < Q.w * Q.h; i++) { const a = Q.d[i * 4 + 3]; if (a) this.H[(Math.floor(i / Q.w) + Q.y0) * this.w + i % Q.w + Q.x0] -= dep * a / 255; } return this; }
  soften(n = 1) { const { w, h, A } = this; for (let k = 0; k < n; k++) { const s = this.H.slice(); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (A[i] > 127) { let t = s[i] * 4, c = 4; for (const j of [i - 1, i + 1, i - w, i + w]) if (A[j] > 127) { t += s[j] * 2; c += 2; } this.H[i] = t / c; } } } return this; }
  // Sunk relief: the body is pressed flat into the wall (broad forms squeezed, fine cuts kept) and a sloping trench is
  // cut around it, so its highest point is about level with the stone it lives in.
  press({ r = 5, depth = 3, k = .42, drop = 2.5 }) {
    const { w, h, H, A, res } = this, n = w * h, B = new Float32Array(n), C = new Float32Array(n), D = new Float32Array(n), E = new Float32Array(n), R = Math.round(3 * res);
    for (let y = 0; y < h; y++) { let a = 0, c = 0; for (let x = -R; x < w; x++) { const p = y * w + x + R, q = y * w + x - R - 1; if (x + R < w && A[p] > 127) { a += H[p]; c++; } if (x - R - 1 >= 0 && A[q] > 127) { a -= H[q]; c--; } if (x >= 0) { B[y * w + x] = a; C[y * w + x] = c; } } }
    for (let x = 0; x < w; x++) { let a = 0, c = 0; for (let y = -R; y < h; y++) { const p = (y + R) * w + x, q = (y - R - 1) * w + x; if (y + R < h) { a += B[p]; c += C[p]; } if (y - R - 1 >= 0) { a -= B[q]; c -= C[q]; } if (y >= 0) { D[y * w + x] = a; E[y * w + x] = c; } } }
    const g = new Float64Array(n); for (let i = 0; i < n; i++) if (A[i] > 127) { const m = D[i] / Math.max(1, E[i]); H[i] = this.floor - drop + (m - this.floor) * k + (H[i] - m) * .8; } else g[i] = 1e9;
    edt(g, w, h); this.halo = new Float32Array(n); for (let i = 0; i < n; i++) if (A[i] <= 127) { const t = 1 - Math.sqrt(g[i]) / (r * res); if (t > 0) { this.halo[i] = Math.min(1, t * 2.5); H[i] = this.floor - depth * t * t * (3 - 2 * t); } }
    return this;
  }
  // hacked out: the same outline, but gouged away with a chisel
  hack() { const { w, h, H, A, res } = this; this.halo = new Float32Array(w * h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (A[i] > 127) { const a = x / res, b = y / res, u = a * .8 + b * .6, v = b * .8 - a * .6, s = Math.floor(v / 3.2), e = v / 3.2 - s; this.halo[i] = 1; H[i] = this.floor - 1.4 - 3.4 * vnoise(u * .22 + s * 7.3, s) - 1.8 * (1 - e) - vnoise(a * 1.3, b * 1.3) * 1.2; A[i] = 0; } this.T.fill(0); return this; }
  // finished sprite: colour + (height, normal). The mirrored facing gets its own normals, because light does not mirror
  finish(seed = 1, raw) {
    const { w, h, H, A, T, res } = this, S = new Float32Array(w * h).fill(this.floor), P = new Uint8ClampedArray(w * h * 4), M = new Uint8ClampedArray(w * h * 4), off = seed * 31;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (A[i] > 127 || this.halo) { const a = x / res + off, b = y / res; S[i] = H[i] + (this.halo ? 0 : 1) * ((vnoise(a * 1.9, b * 1.9) - .5) * .13 - Math.max(0, vnoise(a * .45, b * .45) - .86) * 2.5); }
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const hl = this.halo ? this.halo[i] : 0; if (!A[i] && !hl) continue; const al = A[i] > 127 ? A[i] : Math.max(A[i], hl * 190), k = i * 4, ux = x / res + off, uy = y / res, F = this.floor;
      let nx = -((x < w - 1 ? S[i + 1] : F) - (x ? S[i - 1] : F)) * res / 2, ny = -((y < h - 1 ? S[i + w] : F) - (y ? S[i - w] : F)) * res / 2; const q = 1 / Math.sqrt(1 + nx * nx + ny * ny); nx *= q; ny *= q;
      const v = .9 + fbm2(ux * .09, uy * .09) * .2 + (vnoise(ux * 2.2, uy * 2.2) - .5) * .07, ts = T[k + 3], wear = ts ? (T[k] === PIG.red[0] ? .5 : T[k] === PIG.dark[0] ? .45 : .14) * ts / 255 * Math.min(1, Math.max(0, (fbm2(ux * .13 + 40, uy * .13) - .3) * 4)) * (.75 + .25 * vnoise(ux * 1.4, uy * 1.4)) : 0;
      for (let c = 0; c < 3; c++) P[k + c] = (STONE[c] + (T[k + c] - STONE[c]) * wear) * v; P[k + 3] = al; M[k] = (A[i] > 127 || hl ? H[i] : this.floor + 2) / HMAX * 255; M[k + 1] = 128 + nx * 127; M[k + 2] = 128 + ny * 127; M[k + 3] = al; }
    this.H = this.A = this.T = null; const o = { P, M, w, h, uw: this.uw, uh: this.uh, ox: this.ox, oy: this.oy }; return raw ? o : Carver.mount(o);
  }
  static mount({ P, M, w, h, uw, uh, ox, oy }) {
    const cv = (d, flip, vf) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (flip) { const o = new Uint32Array(w * h), s = new Uint32Array(d.buffer); for (let y = 0; y < h; y++) for (let q = 0; q < w; q++) o[y * w + q] = s[y * w + w - 1 - q]; d = new Uint8ClampedArray(o.buffer); } if (vf) { const o = new Uint32Array(w * h), s = new Uint32Array(d.buffer); for (let y = 0; y < h; y++) o.set(s.subarray((h - 1 - y) * w, (h - y) * w), y * w); d = new Uint8ClampedArray(o.buffer); } x.putImageData(new ImageData(d, w, h), 0, 0); return c; };
    const make = (flip, vf) => { if (!flip && !vf) return { P: cv(P), M: cv(M) }; const N = M.slice(); if (flip) for (let i = 1; i < N.length; i += 4) N[i] = 256 - N[i]; if (vf) for (let i = 2; i < N.length; i += 4) N[i] = 256 - N[i]; return { P: cv(P, flip, vf), M: cv(N, flip, vf) }; };
    return { r: make(false), l: null, make, w: uw, h: uh, ox, oy };
  }
}
// the live layer: two canvases, paint and surface
class Pen {
  constructor() { this.P = document.createElement('canvas'); this.M = document.createElement('canvas'); this.p = this.P.getContext('2d'); this.m = this.M.getContext('2d'); }
  size(w, h) { this.P.width = this.M.width = w; this.P.height = this.M.height = h; }
  each(f) { f(this.p); f(this.m); }
  put(s, x, y, dir = 1, k = 1, sq = 1, over = false) { if (dir < 0 && !over && !s.l) s.l = s.make(true); const o = dir < 0 ? 'lv' : 'rv'; if (over && !s[o]) s[o] = s.make(dir < 0, true); const q = over ? s[o] : dir < 0 ? s.l : s.r, X = x - (dir < 0 ? s.w - s.ox : s.ox) * k * sq, Y = y - (over ? s.h - s.oy : s.oy) * k; this.p.drawImage(q.P, X, Y, s.w * k * sq, s.h * k); this.m.drawImage(q.M, X, Y, s.w * k * sq, s.h * k); }
  flat(path, col, h) { this.p.fillStyle = col; this.p.fill(path); this.m.fillStyle = `rgb(${h / HMAX * 255 | 0},128,128)`; this.m.fill(path); }
}
