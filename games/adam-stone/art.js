// Pixel-art toolkit. Scenes are painted in flat colour, given brushwork, lit
// per pixel, then stepped down to a 256-colour VGA feel.
const W = 384, H = 216, SKIN = '#d9a47a', SKIN2 = '#a06a48';

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16 - .5);

function rng(seed) { let s = seed >>> 0; return () => ((s = Math.imul(s ^ s >>> 15, 1 | s) + 0x6D2B79F5 | 0, (s ^ s >>> 14) >>> 0) / 4294967296); }
function mk(w = W, h = H) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c.getContext('2d', { willReadFrequently: true }); }

const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x | 0, y | 0, w | 0, h | 0); };
function P(g, c, ...p) { // aliased polygon: x,y,x,y...
  g.fillStyle = c; let a = 1e9, b = -1e9;
  for (let i = 1; i < p.length; i += 2) { a = Math.min(a, p[i]); b = Math.max(b, p[i]); }
  for (let y = Math.floor(a); y <= b; y++) {
    const xs = [], yy = y + .5;
    for (let i = 0; i < p.length; i += 2) {
      const x0 = p[i], y0 = p[i + 1], x1 = p[(i + 2) % p.length], y1 = p[(i + 3) % p.length];
      if ((y0 <= yy) !== (y1 <= yy)) xs.push(x0 + (yy - y0) / (y1 - y0) * (x1 - x0));
    }
    xs.sort((m, n) => m - n);
    for (let i = 0; i + 1 < xs.length; i += 2) { const s = Math.round(xs[i]), e = Math.round(xs[i + 1]); if (e > s) g.fillRect(s, y, e - s, 1); }
  }
}
function C(g, c, cx, cy, rx, ry = rx) {
  g.fillStyle = c;
  for (let y = -Math.ceil(ry); y <= ry; y++) { const k = 1 - (y / (ry + .3)) ** 2; if (k <= 0) continue; const w = Math.round(rx * Math.sqrt(k)); g.fillRect(Math.round(cx) - w, Math.round(cy) + y, w * 2 + 1, 1); }
}
function L(g, c, x0, y0, x1, y1, w = 1) {
  g.fillStyle = c; const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
  for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n - (w - 1) / 2), Math.round(y0 + (y1 - y0) * i / n - (w - 1) / 2), w, w);
}
const _h = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
function noise(x, y) { const X = Math.floor(x), Y = Math.floor(y), f = x - X, g = y - Y, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (_h(X, Y) * (1 - u) + _h(X + 1, Y) * u) * (1 - v) + (_h(X, Y + 1) * (1 - u) + _h(X + 1, Y + 1) * u) * v; }
const fbm = (x, y) => noise(x, y) * .55 + noise(x * 2.1 + 9, y * 2.1) * .3 + noise(x * 4.3, y * 4.3 + 5) * .15;

// 256-colour VGA feel: even tone steps, a whisper of ordered dither, slightly rich colour
function quantise(ctx, step = 12) {
  const w = ctx.canvas.width, h = ctx.canvas.height, im = ctx.getImageData(0, 0, w, h), d = im.data;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) {
    if (d[i + 3] < 128) { d[i + 3] = 0; continue; }
    const o = BAYER[(y & 3) * 4 + (x & 3)] * step * .55, m = (d[i] + d[i + 1] * 1.4 + d[i + 2] * .6) / 3;
    for (let k = 0; k < 3; k++) d[i + k] = Math.round((m + (d[i + k] - m) * 1.16 + o) / step) * step;
    d[i + 3] = 255;
  }
  ctx.putImageData(im, 0, 0); return ctx;
}
// brushwork: edges wander by a pixel, flat areas break into warm and cool strokes
function paintify(g, k = 1) {
  const s = g.getImageData(0, 0, W, H), o = g.createImageData(W, H), a = s.data, b = o.data;
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i += 4) {
    const X = Math.max(0, Math.min(W - 1, Math.round(x + (noise(x / 8, y / 8) - .5) * 1.35 * k))), Y = Math.max(0, Math.min(H - 1, Math.round(y + (noise(x / 8 + 40, y / 8) - .5) * 1.25 * k))), j = (Y * W + X) * 4;
    const v = 1 + (fbm(x / 23, y / 17) - .5) * .42 * k + (noise(x / 1.6, y / 5) - .5) * .13 * k, t = (fbm(x / 34 + 70, y / 26) - .5) * 30 * k;
    b[i] = a[j] * v + t; b[i + 1] = a[j + 1] * v + t * .1; b[i + 2] = a[j + 2] * v - t; b[i + 3] = 255;
  }
  g.putImageData(o, 0, 0);
}
// amb: [r,g,b] 0..1. lights: [x, y, radius, r, g, b, squash]
function bake({ paint, amb = [.4, .4, .4], lights = [], glow, grain = 5, brush = 1 }) {
  const g = mk(); paint(g); paintify(g, brush);
  const im = g.getImageData(0, 0, W, H), d = im.data;
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i += 4) {
    let r = amb[0], gg = amb[1], b = amb[2];
    for (const l of lights) { const dx = x - l[0], dy = (y - l[1]) * (l[6] || 1), q = 1 - Math.sqrt(dx * dx + dy * dy) / l[2]; if (q > 0) { const f = q * q * (3 - 2 * q); r += l[3] * f; gg += l[4] * f; b += l[5] * f; } }
    const n = (_h(x, y) - .5) * grain;
    d[i] = d[i] * r + n; d[i + 1] = d[i + 1] * gg + n; d[i + 2] = d[i + 2] * b + n;
  }
  g.putImageData(im, 0, 0);
  if (glow) glow(g);
  return quantise(g).canvas;
}
function halo(g, x, y, r, rgb, a = .5) { for (let i = 6; i > 0; i--) C(g, `rgba(${rgb},${a / 6})`, x, y, r * i / 6); }

const HFONT = '"Frank Ruhl Libre","Times New Roman","David",serif';
const _gl = new Map();
function heb(g, txt, x, y, size, col, align = 'center') { // Hebrew text, thresholded to hard pixels
  const k = txt + size + col; let c = _gl.get(k);
  if (!c) {
    const m = mk(4, 4); m.font = `700 ${size}px ${HFONT}`; const w = Math.ceil(m.measureText(txt).width) + 6;
    const t = mk(w, size * 2); t.font = `700 ${size}px ${HFONT}`; t.direction = 'rtl'; t.textAlign = 'center'; t.textBaseline = 'middle'; t.fillStyle = col; t.fillText(txt, w / 2, size);
    const im = t.getImageData(0, 0, w, size * 2); for (let i = 3; i < im.data.length; i += 4) im.data[i] = im.data[i] > 105 ? 255 : 0;
    t.putImageData(im, 0, 0); c = t.canvas; _gl.set(k, c);
  }
  g.drawImage(c, Math.round(align === 'right' ? x - c.width : x - c.width / 2), Math.round(y - size));
}

// ---- the lion of the house of Loeb --------------------------------------
function lion(g, cx, cy, r, c) { // c: [dark, mid, light, deep]
  for (let k = 0; k < 2; k++) for (let i = 0; i < 18; i++) {
    const a = (i + k * .5) / 18 * Math.PI * 2, q = r * (k ? .84 : 1), b = .2;
    P(g, k ? c[1] : c[0], cx + Math.cos(a) * q, cy + Math.sin(a) * q, cx + Math.cos(a + b) * r * .5, cy + Math.sin(a + b) * r * .5, cx + Math.cos(a - b) * r * .5, cy + Math.sin(a - b) * r * .5);
  }
  C(g, c[0], cx - r * .42, cy - r * .42, r * .16); C(g, c[0], cx + r * .42, cy - r * .42, r * .16);
  C(g, c[2], cx, cy, r * .5, r * .56); C(g, c[1], cx, cy + r * .3, r * .32, r * .26);
  P(g, c[1], cx - r * .12, cy - r * .3, cx + r * .12, cy - r * .3, cx + r * .16, cy + r * .1, cx - r * .16, cy + r * .1);
  L(g, c[3], cx - r * .38, cy - r * .1, cx - r * .16, cy - r * .02, Math.max(1, r / 14)); L(g, c[3], cx + r * .38, cy - r * .1, cx + r * .16, cy - r * .02, Math.max(1, r / 14));
  P(g, c[3], cx - r * .17, cy + r * .1, cx + r * .17, cy + r * .1, cx, cy + r * .27);
  L(g, c[3], cx, cy + r * .24, cx, cy + r * .36); L(g, c[3], cx, cy + r * .36, cx - r * .18, cy + r * .42); L(g, c[3], cx, cy + r * .36, cx + r * .18, cy + r * .42);
}

// ---- people --------------------------------------------------------------
// Drawn with an image model, cut up by tools/spritepack.py: 72x96 cells, feet at (36,90), side views face right.
const ART = {}; const artReady = Promise.all(['vest', 'coat', 'lamp', 'captain', 'sweeper', 'keeper', 'c_knock', 'c_recognise', 'c_opens', 'c_studio', 'c_frustrated', 'c_call', 'c_parcel', 'c_photo', 'c_toe', 'c_rabbi', 'c_mob', 's_gate', 's_clay', 'c_captain', 'c_sweeper', 's_desk', 's_shelf', 's_door', 's_chair', 's_judith', 's_bench', 'c_judith', 's_captain', 's_files', 's_table', 'c_boy', 'c_men', 'natan', 'ester', 'r_strip', 'r_hillsky', 'r_village', 's_elders', 's_hearth', 's_loft', 'c_ester', 'c_natan', 'c_mouth', 'policeman', 'r_crossing', 's_bunk', 's_celldoor', 'c_colonel', 'c_colface', 'c_car', 's_cafe', 's_quay', 'c_lila', 'c_march', 'c_guard', 'c_lilasad', 'c_natandawn', 'c_colcafe', 'r_shelf', 'x_guests', 'p_tea', 'p_cutting', 'p_visa', 'p_box70', 'p_phone', 'p_cup1', 'p_cup2', 'p_shelfbare', 'blink', 'knocker'].map(n => new Promise(r => { const i = ART[n] = new Image(); i.onload = i.onerror = r; i.src = `art/${n}.png`; })));
const CW = 72, CH = 96;

// ---- satchel icons (24x24) -----------------------------------------------
const ICON = {
  page(g) { P(g, '#1c110c', 4, 3, 19, 2, 21, 21, 6, 22); P(g, '#c9bc94', 3, 2, 18, 1, 20, 20, 5, 21); P(g, '#a59872', 3, 2, 8, 1, 6, 6); for (let i = 0; i < 5; i++) R(g, '#4a3a2a', 7 + (i === 4 ? 4 : 0), 7 + i * 3, 10 - (i === 4 ? 4 : 0), 1); R(g, '#8c2f2f', 14, 10, 3, 1); },
  passport(g) { P(g, '#0a0f1e', 5, 2, 20, 2, 20, 22, 5, 22); P(g, '#1c2748', 4, 1, 19, 1, 19, 21, 4, 21); R(g, '#2c3a66', 4, 1, 1, 20); C(g, '#c9a45c', 12, 9, 3); C(g, '#1c2748', 12, 9, 1); R(g, '#c9a45c', 8, 15, 8, 1); R(g, '#c9a45c', 9, 17, 6, 1); },
  toe(g) { P(g, '#1c110c', 3, 14, 6, 8, 14, 6, 21, 9, 22, 17, 18, 20, 7, 20); P(g, '#6b4229', 4, 14, 7, 9, 14, 7, 20, 10, 21, 16, 17, 19, 8, 19); P(g, '#a07a58', 5, 13, 7, 10, 12, 9, 12, 13, 7, 15); L(g, '#8a5a3a', 13, 8, 19, 10); R(g, '#2a1a12', 18, 12, 2, 5); },
  notebook(g) { P(g, '#24150f', 5, 3, 19, 3, 19, 21, 5, 21); P(g, '#74222a', 4, 2, 18, 2, 18, 20, 4, 20); R(g, '#4a151b', 4, 2, 3, 18); R(g, '#e8cd96', 9, 5, 7, 5); heb(g, 'א', 12, 8, 8, '#24150f'); R(g, '#c08424', 15, 2, 1, 18); },
  package(g) { P(g, '#543321', 3, 8, 21, 8, 21, 20, 3, 20); P(g, '#8f6239', 3, 6, 21, 6, 21, 17, 3, 17); R(g, '#e8cd96', 11, 6, 2, 12); R(g, '#e8cd96', 3, 11, 18, 1); R(g, '#a33a35', 5, 8, 4, 3); C(g, '#74222a', 12, 11, 2); },
  seal(g) { C(g, '#3a2217', 12, 12, 10); C(g, '#8f6239', 12, 12, 9); lion(g, 12, 12, 8, ['#543321', '#70482d', '#cfa96e', '#24150f']); },
  photo(g) { P(g, '#c4c2ba', 4, 3, 20, 2, 21, 21, 5, 22); R(g, '#55555a', 6, 5, 12, 14); C(g, '#9b9a98', 12, 11, 5); R(g, '#9b9a98', 7, 11, 11, 8); C(g, '#15151a', 12, 11, 3); R(g, '#15151a', 9, 11, 7, 8); },
  scotch(g) { R(g, '#5a3a12', 8, 8, 9, 14); R(g, '#c08424', 9, 10, 7, 11); R(g, '#efece2', 9, 13, 7, 5); R(g, '#a33a35', 10, 15, 5, 1); R(g, '#5a3a12', 10, 3, 4, 6); R(g, '#15151a', 10, 2, 4, 2); R(g, '#ffdb7a', 9, 9, 1, 11); },
  walkman(g) { R(g, '#15151a', 5, 6, 14, 15); R(g, '#4b6080', 5, 5, 14, 15); R(g, '#1c2036', 7, 7, 10, 7); C(g, '#c8dad6', 10, 10, 1); C(g, '#c8dad6', 14, 10, 1); R(g, '#eab043', 7, 16, 6, 2); L(g, '#cc6145', 5, 4, 8, 1); L(g, '#cc6145', 8, 1, 16, 1); L(g, '#cc6145', 16, 1, 20, 6); },
  ticket(g) { P(g, '#24150f', 2, 7, 22, 5, 23, 17, 3, 19); P(g, '#d8cba4', 2, 6, 21, 4, 22, 16, 3, 18); P(g, '#a33a35', 2, 6, 21, 4, 21, 7, 2, 9); L(g, '#6d6350', 6, 12, 17, 11); L(g, '#6d6350', 6, 15, 13, 14); },
  matches(g) { R(g, '#2a0d12', 4, 9, 17, 11); R(g, '#eab043', 4, 8, 17, 10); R(g, '#a33a35', 6, 10, 13, 6); C(g, '#fff3bf', 12, 13, 2); L(g, '#e8cd96', 9, 3, 13, 8); C(g, '#cc6145', 9, 3, 1); },
  lantern(g) { L(g, '#75757a', 7, 7, 12, 1); L(g, '#75757a', 12, 1, 17, 7); R(g, '#3a3a40', 6, 7, 12, 2); R(g, '#8a5a18', 7, 9, 10, 10); R(g, '#ffdb7a', 9, 10, 6, 8); C(g, '#fff3bf', 12, 14, 1, 3); R(g, '#3a3a40', 6, 19, 12, 3); }
};
function icon(id) { const g = mk(24, 24); ICON[id](g); return g.canvas; }
