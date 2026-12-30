// Every location: painted once per state, then animated on top.
const flat = (g, c) => R(g, c, 0, 0, W, H);
function sky(g, stops, y0, y1) { // vertical gradient, dithered later by bake()
  const gr = g.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); g.fillStyle = gr; g.fillRect(0, y0, W, y1 - y0);
}
function clouds(g, y0, y1, rgb, seed, k = .5) { for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const v = fbm(x / 46 + seed, y / 15 + seed) - k; if (v > 0) { g.fillStyle = `rgba(${rgb},${Math.min(.85, v * 3.2)})`; g.fillRect(x, y, 1, 1); } } }
function boards(g, y0, base, dark, vx = 192) { // floorboards in perspective
  R(g, base, 0, y0, W, H - y0); for (let i = -26; i < 27; i++) L(g, dark, vx + i * 17, y0, vx + i * 34, H);
  const r = rng(4); for (let i = 0; i < 46; i++) { const y = y0 + (H - y0) * r() ** 1.3 | 0, k = (r() * 40 - 20 | 0), f = 17 + 17 * (y - y0) / (H - y0); L(g, dark, vx + k * f, y, vx + (k + 1) * f, y); }
}
function cobbles(g, y0, y1, cols, seed = 7) {
  const r = rng(seed); let y = y0, row = 0;
  while (y < y1) { const h = 2 + (y - y0) / 13, w = h * 2.3; for (let x = -w * ((row % 2) * .5); x < W; x += w) { R(g, cols[0], x, y, w, h); const c = cols[1 + (r() * (cols.length - 1) | 0)]; R(g, c, x + 1, y, w - 1.4, h - 1); if (h > 4) R(g, cols[cols.length - 1], x + 2, y, w - 5, 1); } y += h; row++; }
}
function stones(g, x, y, w, h, cols, bh = 9, seed = 3) {
  const r = rng(seed); R(g, cols[0], x, y, w, h);
  for (let j = 0, yy = y; yy < y + h; yy += bh, j++) for (let xx = x - (j % 2) * bh; xx < x + w;) { const bw = bh * (1.4 + r() * 1.5) | 0, a = Math.max(x, xx + 1), b = Math.min(x + w, xx + bw), c = cols[1 + (r() * (cols.length - 1) | 0)], hh = Math.min(bh - 1, y + h - yy); if (b > a) { R(g, c, a, yy, b - a, hh); R(g, 'rgba(255,255,255,.09)', a, yy, b - a, 1); R(g, 'rgba(0,0,0,.18)', a, yy + hh - 1, b - a, 1); } xx += bw; }
}
function win(g, x, y, w, h, on, frame = '#2b2a35') { R(g, frame, x - 1, y - 1, w + 2, h + 2); R(g, on || '#141b2b', x, y, w, h); R(g, frame, x + (w >> 1), y, 1, h); R(g, frame, x, y + (h * .4 | 0), w, 1); R(g, '#6a6872', x - 2, y + h + 1, w + 4, 1); }
function house(g, x, y, w, base, col, roof, o = {}) {
  const rh = o.rh || 26; P(g, roof, x - 2, y, x + w * .12, y - rh, x + w * .88, y - rh, x + w + 2, y); for (let i = 0; i < rh; i += 3) L(g, 'rgba(0,0,0,.25)', x + w * .12 * i / rh, y - i, x + w - w * .12 * i / rh, y - i);
  R(g, col, x, y, w, base - y); R(g, 'rgba(0,0,0,.25)', x + w - 4, y, 4, base - y); R(g, '#8d8a90', x - 2, y, w + 4, 2); R(g, 'rgba(0,0,0,.35)', x, y + 2, w, 1);
  const n = o.n || 3, rr = rng(x + 5); for (let yy = y + 9; yy < base - 34; yy += 25) { for (let i = 0; i < n; i++) win(g, x + (i + .5) * w / n - 5, yy, 9, 14, (o.lit || []).includes(`${i},${(yy - y) / 25 | 0}`) ? '#eab043' : null); R(g, 'rgba(255,255,255,.08)', x, yy + 19, w, 1); }
  if (o.dormer) { const dx = x + w / 2; R(g, col, dx - 6, y - rh * .7, 12, 11); P(g, roof, dx - 9, y - rh * .7, dx, y - rh * .7 - 7, dx + 9, y - rh * .7); win(g, dx - 3, y - rh * .7 + 2, 6, 7, o.dormer === 2 ? '#eab043' : null); }
}
function streak(g, x, y0, y1, rgb, a, w = 5) { const r = rng(x + y0); for (let y = y0; y < y1; y++) { const f = 1 - (y - y0) / (y1 - y0), k = w * (.4 + r() * .9) | 0; if (r() < .78) { g.fillStyle = `rgba(${rgb},${a * f})`; g.fillRect(x - k + (r() * 3 - 1 | 0), y, k * 2, 1); } } }
function lampPost(g, x, base, h) { R(g, '#0d0e18', x - 1, base - h, 3, h); R(g, '#0d0e18', x - 3, base - 8, 7, 8); R(g, '#1c2036', x, base - h, 1, h); R(g, '#0d0e18', x - 3, base - h * .72, 7, 2); P(g, '#0d0e18', x - 5, base - h - 12, x + 6, base - h - 12, x + 4, base - h, x - 3, base - h); P(g, '#0d0e18', x - 7, base - h - 12, x + .5, base - h - 18, x + 8, base - h - 12); }
function lampLit(g, x, base, h) { halo(g, x, base - h - 6, 27, '234,150,60', .5); P(g, '#fff3bf', x - 3, base - h - 11, x + 4, base - h - 11, x + 3, base - h - 1, x - 2, base - h - 1); }
function towers(g, x, base, c, s = 1) { // twin-spired silhouette
  for (const d of [0, 34 * s]) { const X = x + d; R(g, c, X, base - 52 * s, 16 * s, 52 * s); P(g, c, X - 1, base - 52 * s, X + 8 * s, base - 92 * s, X + 17 * s, base - 52 * s); for (const e of [-1, 13]) P(g, c, X + e * s, base - 50 * s, X + (e + 2) * s, base - 72 * s, X + (e + 4) * s, base - 50 * s); L(g, c, X + 8 * s, base - 92 * s, X + 8 * s, base - 100 * s); }
  P(g, c, x + 14 * s, base - 28 * s, x + 25 * s, base - 50 * s, x + 36 * s, base - 28 * s); R(g, c, x + 14 * s, base - 29 * s, 22 * s, 29 * s);
}
function dome(g, x, base, c, s = 1) { R(g, c, x - 13 * s, base - 26 * s, 26 * s, 26 * s); C(g, c, x, base - 28 * s, 14 * s, 15 * s); R(g, c, x - 3 * s, base - 53 * s, 7 * s, 12 * s); C(g, c, x, base - 53 * s, 4 * s, 4 * s); L(g, c, x, base - 56 * s, x, base - 66 * s); }
function golem(g, x, y, s, c, hi) { // hulking clay figure, chest up
  P(g, c, x - 60 * s, y, x - 66 * s, y - 38 * s, x - 48 * s, y - 60 * s, x - 22 * s, y - 68 * s, x - 18 * s, y - 80 * s, x - 21 * s, y - 100 * s, x - 14 * s, y - 116 * s, x + 14 * s, y - 116 * s, x + 21 * s, y - 100 * s, x + 18 * s, y - 80 * s, x + 22 * s, y - 68 * s, x + 48 * s, y - 60 * s, x + 66 * s, y - 38 * s, x + 60 * s, y);
  if (hi) { P(g, hi, x - 14 * s, y - 116 * s, x + 14 * s, y - 116 * s, x + 20 * s, y - 101 * s, x + 12 * s, y - 108 * s, x - 12 * s, y - 108 * s, x - 20 * s, y - 101 * s); P(g, hi, x + 22 * s, y - 68 * s, x + 48 * s, y - 60 * s, x + 66 * s, y - 38 * s, x + 46 * s, y - 54 * s); P(g, hi, x - 22 * s, y - 68 * s, x - 48 * s, y - 60 * s, x - 66 * s, y - 38 * s, x - 46 * s, y - 54 * s); L(g, hi, x - 11 * s, y - 100 * s, x + 11 * s, y - 100 * s, Math.max(1, 3 * s)); P(g, hi, x - 3 * s, y - 99 * s, x + 3 * s, y - 99 * s, x + 5 * s, y - 87 * s, x - 5 * s, y - 87 * s); L(g, hi, x - 8 * s, y - 80 * s, x + 8 * s, y - 80 * s, Math.max(1, 2 * s)); }
}
function tatra(g, x, y) { // black state limousine
  C(g, 'rgba(0,0,0,.55)', x + 48, y + 2, 52, 3);
  P(g, '#12131d', x, y - 6, x + 2, y - 15, x + 12, y - 19, x + 25, y - 21, x + 36, y - 32, x + 62, y - 33, x + 78, y - 23, x + 96, y - 17, x + 98, y - 5, x + 94, y - 2, x + 3, y - 2);
  P(g, '#3a4a66', x + 29, y - 21, x + 38, y - 30, x + 47, y - 30, x + 47, y - 21); P(g, '#2b374f', x + 50, y - 21, x + 50, y - 30, x + 61, y - 31, x + 73, y - 21); L(g, '#8fa6bf', x + 31, y - 22, x + 38, y - 30);
  L(g, '#4b6080', x + 12, y - 19, x + 25, y - 21); L(g, '#4b6080', x + 38, y - 33, x + 62, y - 34); L(g, '#75757a', x + 4, y - 11, x + 95, y - 11); L(g, '#27304a', x + 48, y - 20, x + 48, y - 5); R(g, '#75757a', x + 52, y - 17, 5, 1);
  for (const k of [18, 78]) { C(g, '#07070d', x + k, y - 4, 8); C(g, '#3a3a40', x + k, y - 4, 4); C(g, '#9b9a98', x + k, y - 4, 2); }
  R(g, '#c8dad6', x + 1, y - 13, 3, 4); R(g, '#a33a35', x + 95, y - 14, 3, 4); R(g, '#9b9a98', x - 1, y - 5, 10, 2); R(g, '#9b9a98', x + 88, y - 5, 11, 2);
}
const wood = ['#2f1c14', '#4a2c1c', '#5f3a24', '#7a4d2f'];
function oldDoor(g, x, y, w, h, c = wood) { // arched double door, x = centre, y = base
  const l = x - w / 2, t = y - h + w / 2; C(g, c[0], x, t, w / 2, w / 2); R(g, c[0], l, t, w + 1, h - w / 2);
  C(g, c[1], x, t, w / 2 - 3, w / 2 - 3); R(g, c[1], l + 3, t, w - 5, h - w / 2); R(g, c[0], l, t, w + 1, 3);
  for (let i = 1; i < 6; i++) { const a = Math.PI * i / 6; L(g, c[0], x, t, x + Math.cos(a) * w / 2, t - Math.sin(a) * w / 2); }
  for (const s of [0, 1]) for (let j = 0; j < 3; j++) { const px = s ? x + 3 : l + 6, pw = w / 2 - 9, ph = (h - w / 2 - 16) / 3, py = t + 7 + j * (ph + 3); R(g, c[2], px, py, pw, ph); R(g, c[3], px, py, pw, 1); R(g, c[0], px + 2, py + 2, pw - 4, ph - 4); R(g, c[1], px + 3, py + 3, pw - 6, ph - 6); }
  L(g, c[0], x, t + 3, x, y, 2);
}

const _bg = {};
const cached = (k, f) => _bg[k] || (_bg[k] = f());

const ROOMS = {
  title: {
    bg: () => cached('title', () => bake({
      amb: [1, 1, 1], grain: 5, brush: .7,
      paint(g) {
        sky(g, ['#0a0e1c', '#152238', '#2b3f55', '#5a5a5e', '#8a6248'], 0, 168); clouds(g, 0, 130, '9,12,24', 3.3, .45);
        C(g, '#c9c2a0', 192, 98, 37); C(g, '#ddd6b4', 190, 96, 33); C(g, '#b8b08e', 166, 94, 5, 7); C(g, '#b8b08e', 217, 102, 6, 8);
        golem(g, 192, 170, .8, '#1b1720', '#33292e');
        const a = '#11131f', b = '#0b0b14'; towers(g, 40, 164, a, 1); dome(g, 122, 166, a, .8); towers(g, 292, 160, a, .8); dome(g, 268, 166, a, .7); dome(g, 356, 166, a, 1);
        const r = rng(12); for (let x = 0; x < W;) { const w = 9 + r() * 15, h = 14 + r() * 20; R(g, b, x, 168 - h, w + 1, h); P(g, b, x - 1, 168 - h, x + w / 2, 168 - h - 9, x + w + 1, 168 - h); if (r() > .45) R(g, '#c08424', x + w / 2, 168 - h + 6, 2, 3); x += w; }
        R(g, '#0e1524', 0, 168, W, 48); for (let y = 169; y < H; y += 1) for (let k = 0; k < 7; k++) { const x = r() * W; R(g, r() > .5 ? '#1d2c42' : '#0a0f1b', x, y, 6 + r() * 20, 1); }
        streak(g, 192, 169, 216, '201,176,130', .75, 24); // charles bridge
        R(g, b, 0, 176, W, 9); for (let i = 0; i < 9; i++) { const x = i * 46 - 8; R(g, b, x, 184, 13, 14); } for (let i = 0; i < 8; i++) { const x = i * 46 + 5; for (let k = 0; k < 33; k++) R(g, b, x + k, 184, 1, 1 + ((k - 16) / 16) ** 4 * 10); }
        for (let i = 0; i < 9; i++) { const x = i * 46 - 2; R(g, b, x - 2, 172, 5, 5); R(g, b, x - 1, 163, 3, 10); C(g, b, x, 162, 1); }
      },
      glow(g) { for (let i = 0; i < 9; i += 2) { halo(g, i * 46 + 21, 170, 10, '234,176,67', .5); R(g, '#fff3bf', i * 46 + 21, 169, 1, 2); } }
    })),
    anim(g, t) { const e = .55 + Math.sin(t * 1.3) * .45; for (const x of [186, 198]) { g.globalAlpha = e; C(g, '#a33a35', x, 93, 2, 1); R(g, '#ffdb7a', x - 1, 93, 2, 1); g.globalAlpha = 1; } rain(g, t, 90, .4); }
  },

  studio: {
    walk: [22, 176, 366, 202], outfit: 'vest', step: 'wood',
    bg: S => { const tidy = S.f.packed ? 1 : 0, d = S.f.seal ? 2 : S.f.gotPkg ? 1 : 0; return cached('studio' + d + (S.f.notebook ? 'n' : '') + (S.f.gift || ''), () => bake({
      amb: [.3, .34, .5], lights: [[294, 128, 128, 1.35, .98, .55, 1.1], [85, 70, 130, .3, .5, .85], [200, 120, 70, .35, .22, .12], [300, 190, 100, .7, .5, .25, 2]],
      paint(g) {
        flat(g, '#5a5c66'); R(g, '#4a4c58', 0, 0, W, 8); boards(g, 150, '#6b4a33', '#3d291c'); P(g, '#7a2f3a', 20, 178, 196, 178, 218, 206, -6, 206); P(g, '#a8834a', 28, 181, 190, 181, 207, 203, 8, 203); P(g, '#6a2834', 34, 183, 185, 183, 199, 201, 17, 201); for (let i = 0; i < 7; i++) P(g, '#b98a4a', 44 + i * 22, 192, 50 + i * 22, 188, 57 + i * 22, 192, 50 + i * 22, 196);
        for (const x of [0, 150, 300]) { P(g, '#33353f', x, 0, x + 16, 0, x + 12, 10, x + 4, 10); }
        // steel windows
        R(g, '#23252f', 14, 12, 138, 102); const im = [[18, 16], [63, 16], [108, 16], [18, 65], [63, 65], [108, 65]]; for (const [x, y] of im) { const gr = g.createLinearGradient(0, 16, 0, 112); gr.addColorStop(0, '#31507a'); gr.addColorStop(1, '#6f8fb0'); g.fillStyle = gr; g.fillRect(x, y, 41, y > 50 ? 46 : 46); }
        const sil = '#26364f'; g.save(); g.beginPath(); for (const [x, y] of im) g.rect(x, y, 41, 46); g.clip(); // rooftops
        R(g, sil, 14, 96, 140, 18); R(g, sil, 24, 86, 26, 14); P(g, sil, 50, 98, 66, 84, 84, 98); R(g, sil, 30, 78, 6, 9); R(g, sil, 40, 80, 4, 8); dome(g, 116, 104, sil, .85); R(g, sil, 70, 80, 5, 14); R(g, '#eab043', 32, 91, 3, 4); R(g, '#eab043', 133, 101, 3, 4); g.restore();
        R(g, '#3a3c48', 10, 113, 146, 4);
        // sideboard
        R(g, '#4a3122', 12, 122, 146, 34); R(g, '#7a5438', 10, 118, 150, 5); for (let i = 0; i < 3; i++) { R(g, '#5f4029', 16 + i * 48, 126, 43, 24); R(g, '#38241a', 18 + i * 48, 128, 39, 20); R(g, '#5a3a27', 19 + i * 48, 129, 37, 18); R(g, '#c9a45c', 36 + i * 48, 137, 4, 2); } R(g, '#2a1a12', 12, 154, 146, 2);
        // telephone
        P(g, '#1b1b22', 22, 118, 25, 109, 41, 109, 44, 118); C(g, '#75757a', 33, 113, 4, 3); C(g, '#1b1b22', 33, 113, 1); L(g, '#2b2b34', 22, 106, 44, 106, 3); R(g, '#2b2b34', 21, 106, 5, 4); R(g, '#2b2b34', 41, 106, 5, 4);
        // wireless
        R(g, '#6a3f28', 62, 102, 30, 16); R(g, '#c0a070', 65, 105, 13, 10); for (let i = 0; i < 5; i++) R(g, '#7d5f3c', 65, 106 + i * 2, 13, 1); R(g, '#d9b060', 81, 105, 8, 4); C(g, '#2a1a12', 83, 113, 1); C(g, '#2a1a12', 87, 113, 1); L(g, '#9b9a98', 90, 102, 97, 84);
        if (S.f.gift !== 'scotch') { R(g, '#7a4a18', 108, 102, 9, 16); R(g, '#d8902c', 109, 104, 7, 13); R(g, '#efece2', 109, 107, 7, 6); R(g, '#7a4a18', 111, 97, 3, 6); R(g, '#15151a', 111, 95, 3, 3); } C(g, '#9fb4bf', 124, 116, 3, 2); R(g, '#9fb4bf', 121, 111, 7, 5);
        if (S.f.gift !== 'walkman') { R(g, '#5a7a9f', 138, 109, 11, 9); R(g, '#1c2036', 140, 111, 7, 4); L(g, '#e2745a', 134, 117, 136, 108); L(g, '#e2745a', 136, 108, 146, 106); }
        // door
        R(g, '#2a2027', 166, 56, 42, 97); R(g, '#54404a', 169, 59, 36, 94); for (const [y, h] of [[64, 34], [104, 42]]) { R(g, '#3b2b34', 173, y, 28, h); R(g, '#48363f', 175, y + 2, 24, h - 4); } R(g, '#c9a45c', 199, 104, 3, 4); // vest & coat on the hook
        P(g, '#23222c', 178, 70, 192, 70, 195, 112, 175, 112); L(g, '#3a3a48', 185, 71, 186, 111);
        // archive shelving
        R(g, '#20202a', 216, 6, 168, 146); const r = rng(21), bx = ['#a08a68', '#b59c78', '#8d775a', '#97866c', '#c2ab86'];
        for (let j = 0; j < 4; j++) { const y = 12 + j * 34; R(g, '#0f0f17', 219, y - 2, 165, 31); for (let x = 220; x < 382;) { const w = 7 + r() * 13 | 0, h = 17 + r() * 9 | 0; if (r() > .1) { const c = bx[r() * 5 | 0]; R(g, c, x, y + 28 - h, w, h); R(g, 'rgba(0,0,0,.3)', x + w - 1, y + 28 - h, 1, h); R(g, '#e8dcc0', x + 2, y + 32 - h, w - 4, 5); R(g, '#5c4c3a', x + 2, y + 34 - h, Math.max(1, w - 6), 1); if (r() > .6) R(g, 'rgba(0,0,0,.28)', x, y + 40 - h, w, 2); } x += w + 1; } R(g, '#3b3b48', 216, y + 28, 168, 4); } R(g, '#3b3b48', 298, 6, 4, 146);
        for (const [x, y, n] of [[372, 170, 4], [206, 160, 5]]) for (let i = 0; i < n; i++) R(g, ['#74322a', '#3f4c5a', '#8a6a3a', '#4a3a52', '#6b4a2c'][(i + n) % 5], x - 9 + (i * 5) % 4, y - i * 4, 19, 4);
        // worktable
        P(g, '#8f6239', 228, 134, 362, 134, 376, 150, 216, 150); R(g, '#5a3a24', 216, 150, 160, 6); R(g, '#3d281a', 222, 156, 8, 26); R(g, '#3d281a', 362, 156, 8, 26); R(g, '#1c1512', 230, 156, 132, 14); R(g, '#6b4a33', 230, 170, 132, 1);
        P(g, '#efe2bd', 268, 137, 312, 136, 317, 146, 265, 147); P(g, '#d2bd8c', 265, 146, 317, 145, 317, 147, 265, 148); for (let i = 0; i < 4; i++) L(g, '#7a5a3a', 272 - i, 139 + i * 2, 308 + i, 138 + i * 2); R(g, '#a33a35', 306, 138, 3, 3);
        R(g, '#3a3a40', 236, 124, 9, 15); for (let i = 0; i < 4; i++) L(g, ['#c9a45c', '#cc6145', '#9b9a98', '#e8cd96'][i], 238 + i * 2, 124, 235 + i * 4, 112 + (i % 2) * 3); R(g, '#c8c2b0', 250, 137, 8, 9); R(g, '#e8e2d0', 250, 137, 2, 9); R(g, '#8f8a7c', 257, 138, 1, 8); R(g, '#4a2a16', 251, 137, 6, 1); L(g, '#c8c2b0', 258, 139, 260, 140); L(g, '#c8c2b0', 260, 140, 258, 143);
        P(g, '#8f7050', 334, 143, 336, 128, 342, 122, 349, 128, 353, 143); C(g, '#3d281a', 341, 131, 1); C(g, '#3d281a', 347, 131, 1); // a clay fragment
        if (d === 1) { P(g, '#a37a4c', 322, 141, 340, 141, 343, 149, 320, 149); R(g, '#e8dcc0', 331, 141, 2, 8); } if (d === 2) { C(g, '#a5794a', 326, 142, 9, 4); C(g, '#c9a06a', 326, 141, 8, 3); }
        // anglepoise
        C(g, '#3a3a42', 356, 144, 8, 3); L(g, '#6d6d78', 356, 142, 346, 112, 2); L(g, '#6d6d78', 346, 112, 312, 98, 2); C(g, '#9b9a98', 346, 112, 2); P(g, '#2c2c36', 304, 96, 314, 96, 321, 110, 293, 110);
      },
      glow(g) { g.fillStyle = 'rgba(255,226,150,.13)'; g.beginPath(); g.moveTo(295, 110); g.lineTo(320, 110); g.lineTo(346, 150); g.lineTo(254, 150); g.fill(); R(g, '#fff3bf', 295, 110, 25, 2); halo(g, 307, 112, 22, '255,219,122', .4); R(g, '#eab043', 82, 106, 6, 2); }
    })); },
    anim(g, t, S) {
      g.save(); g.beginPath(); for (const x of [18, 63, 108]) { g.rect(x, 16, 41, 46); g.rect(x, 65, 41, 46); } g.clip(); g.fillStyle = 'rgba(152,180,200,.5)';
      for (let i = 0; i < 70; i++) { const x = 18 + _h(i, 1) * 132, sp = 18 + _h(i, 2) * 70, y = 14 + (t * sp + _h(i, 3) * 100) % 100; g.fillRect(x | 0, y | 0, 1, 2 + _h(i, 4) * 5 | 0); }
      const fl = (t * .11 + .3) % 1; if (fl < .012 || (fl > .02 && fl < .026)) { g.fillStyle = 'rgba(200,218,214,.6)'; g.fillRect(14, 12, 138, 102); } g.restore();
      if (S.ringing) { const j = Math.sin(t * 60) > 0 ? 1 : 0; L(g, '#eab043', 17, 101 - j, 14, 97 - j); L(g, '#eab043', 49, 101 + j, 52, 97 + j); L(g, '#eab043', 33, 99 - j, 33, 95 - j); }
    }
  },

  hall: {
    walk: [70, 172, 330, 203], outfit: 'vest', step: 'wood',
    bg: S => { const o = S.f.opened ? 1 : 0; return cached('hall' + o, () => bake({
      amb: [.42, .36, .36], lights: [[108, 106, 130, 1.1, .75, .36], [195, 100, 70, .2, .3, .5], [150, 190, 130, .45, .28, .12, 2]],
      paint(g) {
        flat(g, '#a88a5e'); for (let x = 0; x < W; x += 12) R(g, '#a0815a', x, 0, 5, 130); R(g, '#d0b88c', 0, 0, W, 5); R(g, '#6e553a', 0, 5, W, 2);
        R(g, '#5c3f2a', 0, 122, W, 32); R(g, '#83603f', 0, 120, W, 3); for (let x = 4; x < W; x += 34) { R(g, '#4a3221', x, 127, 27, 20); R(g, '#66472f', x + 2, 129, 23, 16); } R(g, '#38251a', 0, 150, W, 4);
        boards(g, 154, '#8a5c38', '#563621', 195);
        P(g, '#7a2f35', 172, 157, 219, 157, 244, 216, 146, 216); P(g, '#b98a52', 176, 158, 178, 158, 156, 216, 152, 216); P(g, '#b98a52', 213, 158, 215, 158, 238, 216, 234, 216); for (let i = 0; i < 6; i++) { const y = 163 + i * 9 + i * i * .4; P(g, '#a5644a', 195, y - 3, 203 + i, y, 195, y + 3, 187 - i, y); }
        // front door
        R(g, '#d9caa8', 158, 30, 75, 124); R(g, '#8f7c5e', 162, 34, 67, 120); R(g, '#2f4c6e', 165, 37, 61, 17); for (let i = 1; i < 6; i++) L(g, '#d9caa8', 195, 55, 195 + Math.cos(Math.PI * i / 6) * 34, 55 - Math.sin(Math.PI * i / 6) * 18);
        if (!o) { R(g, '#1f3b36', 165, 57, 61, 97); R(g, '#2f5a50', 167, 58, 57, 95); for (const [x, y, h] of [[172, 64, 34], [198, 64, 34], [172, 108, 38], [198, 108, 38]]) { R(g, '#1a332f', x, y, 21, h); R(g, '#356659', x + 2, y + 2, 17, h - 4); } R(g, '#d6b060', 184, 102, 22, 3); C(g, '#d6b060', 219, 108, 2); R(g, '#d6b060', 193, 74, 4, 6); }
        else { R(g, '#1a2b42', 165, 57, 61, 97); R(g, '#23384f', 165, 57, 61, 30); for (let i = 0; i < 4; i++) { R(g, '#121c2c', 166 + i * 15, 76 - (i % 2) * 5, 14, 52); R(g, i === 2 ? '#eab043' : '#1c2a40', 170 + i * 15, 86, 5, 7); } R(g, '#2c3c52', 165, 128, 61, 12); R(g, '#55606e', 165, 140, 61, 14); R(g, '#768292', 165, 140, 61, 1); P(g, '#1f3b36', 226, 57, 240, 50, 240, 162, 226, 154); P(g, '#2f5a50', 228, 60, 238, 55, 238, 157, 228, 151); }
        R(g, '#6e553a', 158, 153, 75, 3);
        // lamp table
        R(g, '#6a3f26', 88, 122, 42, 5); R(g, '#8c5a38', 88, 121, 42, 2); R(g, '#4a2b1a', 91, 127, 36, 8); R(g, '#c9a45c', 107, 130, 4, 2); L(g, '#4a2b1a', 92, 135, 90, 164, 3); L(g, '#4a2b1a', 126, 135, 128, 164, 3); C(g, '#8f6239', 109, 116, 4, 5); R(g, '#c9a45c', 108, 106, 3, 6); P(g, '#f3dfae', 102, 90, 116, 90, 122, 107, 96, 107);
        R(g, '#e8dcc0', 93, 119, 9, 2); R(g, '#d0c0a0', 94, 117, 9, 2);
        // pictures + mirror
        R(g, '#3d281a', 20, 44, 34, 42); R(g, '#c9a45c', 22, 46, 30, 38); R(g, '#56503f', 25, 49, 24, 32); P(g, '#2f2b28', 29, 81, 31, 66, 37, 62, 43, 66, 45, 81); C(g, '#b08a68', 37, 59, 4, 5); R(g, '#3a3a40', 33, 53, 8, 3);
        R(g, '#3d281a', 252, 48, 28, 36); R(g, '#7a90a0', 255, 51, 22, 30); L(g, '#c8dad6', 258, 60, 266, 52); L(g, '#c8dad6', 258, 65, 271, 52);
        // staircase up to the right
        for (let i = 0; i < 9; i++) { const x = 292 + i * 12, y = 164 - i * 13; R(g, '#7a5030', x, y, 110, 14); R(g, '#a5744a', x, y, 110, 3); R(g, '#5c3a24', x, y + 3, 110, 1); R(g, '#7a2f35', x + 14, y, 60, 3); }
        for (let i = 0; i < 9; i++) { const x = 296 + i * 12, y = 164 - i * 13; L(g, '#3d2417', x, y - 32, x, y, 2); L(g, '#3d2417', x + 6, y - 39, x + 6, y, 2); } L(g, '#5c3520', 292, 132, 400, 15, 4); L(g, '#94613c', 292, 130, 400, 13); R(g, '#4a2b1a', 287, 126, 9, 52); C(g, '#7a4a2c', 291, 124, 5);
      },
      glow(g) { halo(g, 109, 100, 40, '255,219,122', .4); P(g, '#fff3bf', 102, 91, 116, 91, 121, 106, 97, 106); }
    })); },
    anim(g, t, S) {
      if (S.f.opened) { g.save(); g.beginPath(); g.rect(165, 57, 61, 97); g.clip(); g.fillStyle = 'rgba(152,180,200,.45)'; for (let i = 0; i < 30; i++) g.fillRect(165 + _h(i, 1) * 61 | 0, 57 + (t * (120 + _h(i, 2) * 60) + _h(i, 3) * 97) % 97 | 0, 1, 5);
        if (S.car != null) { const x = 158 + S.car * 80; R(g, '#0b0b12', x - 34, 118, 34, 13); P(g, '#0b0b12', x - 28, 118, x - 24, 109, x - 10, 109, x - 4, 118); C(g, '#cc6145', x - 2, 122, 2); halo(g, x - 2, 122, 9, '204,97,69', .6); } g.restore(); }
      if (S.f.opened && !S.f.gotPkg) { P(g, '#7a5636', 184, 150, 208, 150, 211, 164, 181, 164); P(g, '#b0835a', 184, 146, 208, 146, 211, 152, 181, 152); R(g, '#e8dcc0', 194, 146, 3, 18); R(g, '#e8dcc0', 184, 154, 8, 5); }
    }
  },

  square: {
    walk: [24, 176, 362, 204], outfit: 'coat', step: 'stone', rain: 1,
    bg: S => cached('square' + (S.f.lantern ? 1 : 0), () => bake({
      amb: [.42, .5, .66], lights: [[212, 98, 120, 1.25, .85, .4], [212, 184, 90, .8, .55, .25, 2.2], [52, 40, 130, .2, .3, .4], [349, 128, 50, .45, .3, .12]],
      paint(g) {
        sky(g, ['#101a30', '#1c3048', '#355066', '#5b6d74'], 0, 162); clouds(g, 0, 110, '14,20,36', 7.7, .42);
        towers(g, 176, 150, '#1a2740', .9); dome(g, 160, 154, '#22324c', .7);
        house(g, 238, 60, 48, 164, '#7f6a5c', '#5a3530', { n: 3, rh: 34, lit: ['1,0'] }); house(g, 286, 46, 44, 164, '#6f7a70', '#4c3330', { n: 3, dormer: 1, lit: ['2,2'], rh: 22 }); C(g, '#c9a45c', 262, 45, 10); C(g, '#1d2438', 262, 45, 8); for (let i = 0; i < 12; i++) R(g, '#ffdb7a', 262 + Math.sin(i * Math.PI / 6) * 6.4, 45 - Math.cos(i * Math.PI / 6) * 6.4, 1, 1); house(g, 368, 56, 40, 164, '#84735a', '#5a3530', { n: 2 });
        // archway into the lane
        R(g, '#6a6058', 330, 66, 38, 98); R(g, '#8d8a90', 328, 66, 42, 2); win(g, 344, 76, 9, 14); stones(g, 330, 98, 38, 66, ['#3b3634', '#6f655c', '#7b7066', '#645b54'], 7, 8); C(g, '#0d0e18', 349, 128, 13, 14); R(g, '#0d0e18', 336, 128, 27, 36); C(g, '#1a2740', 349, 131, 9, 10); R(g, '#1a2740', 340, 131, 19, 33);
        // Old-New Synagogue
        const br = ['#4a2c22', '#7d4a34', '#8a553b', '#6f412e'], bx = 24, cx = 88; P(g, '#4a2f2c', 6, 126, 20, 104, 156, 104, 172, 126); stones(g, 8, 126, 162, 38, ['#4a4440', '#857b70', '#94897c', '#787066'], 8, 5);
        P(g, '#3f2826', bx + 6, 104, cx, 14, 146, 104); stones(g, bx + 10, 96, 108, 12, ['#4a4440', '#857b70', '#94897c'], 6, 2);
        for (let i = 0; i < 12; i++) { const y = 96 - i * 7, w = 54 - i * 4.3; stones(g, cx - w, y, w * 2, 7, br, 4, i + 30); R(g, '#b0a898', cx - w - 2, y - 2, 6, 3); R(g, '#b0a898', cx + w - 4, y - 2, 6, 3); }
        for (const [k, t] of [[-34, 72], [-22, 54], [-10, 36], [2, 36], [14, 54], [26, 72]]) { R(g, '#3a2119', cx + k, t, 8, 94 - t); R(g, '#5c3527', cx + k + 1, t + 1, 6, 92 - t); } C(g, '#3a2119', cx, 86, 1);
        for (const x of [44, 126]) { R(g, '#1b1a22', x, 134, 7, 20); C(g, '#1b1a22', x + 3, 134, 3); } oldDoor(g, 88, 164, 24, 34); R(g, '#b0a898', 70, 164, 36, 3); L(g, '#c9a45c', cx, 14, cx, 6); C(g, '#c9a45c', cx, 7, 1);
        cobbles(g, 164, H, ['#1c222e', '#3f4756', '#4a5262', '#363d4b', '#566072']);
        lampPost(g, 212, 170, 62);
        // state poster and kiosk board
        R(g, '#2c2a30', 289, 104, 24, 34); R(g, '#a33a35', 291, 106, 20, 30); P(g, '#eab043', 301, 109, 303, 115, 309, 115, 304, 119, 306, 125, 301, 121, 296, 125, 298, 119, 293, 115, 299, 115); R(g, '#efece2', 294, 129, 14, 1); R(g, '#efece2', 294, 131, 10, 1);
        tatra(g, 226, 177);
        if (!S.f.lantern) { R(g, '#3a3a40', 134, 160, 9, 2); R(g, '#75757a', 135, 162, 7, 10); R(g, '#1c2036', 137, 164, 3, 6); R(g, '#3a3a40', 134, 171, 9, 2); L(g, '#75757a', 135, 160, 138, 155); L(g, '#75757a', 138, 155, 142, 160); }
      },
      glow(g) { halo(g, 46, 30, 26, '200,218,214', .22); lampLit(g, 212, 170, 62); streak(g, 212, 172, 216, '255,219,122', .7, 7); streak(g, 262, 166, 200, '234,176,67', .3, 3); streak(g, 324, 170, 204, '234,176,67', .3, 3); }
    })),
    anim(g, t) { const a = -t * .05, b = -t * .6; L(g, '#ffdb7a', 262, 45, 262 + Math.sin(a) * 4, 45 - Math.cos(a) * 4); L(g, '#fff3bf', 262, 45, 262 + Math.sin(b) * 6, 45 - Math.cos(b) * 6); fog(g, t, 150, .3); }
  },

  lane: {
    walk: [30, 176, 330, 204], outfit: 'coat', step: 'stone', rain: 1,
    bg: S => { const k = S.door === 'ajar' ? 'ajar' : S.f.lit || S.prologue ? 'lit' : 'dark'; return cached('lane' + k, () => bake({
      amb: k === 'dark' ? [.3, .38, .56] : [.4, .44, .56], lights: [[64, 88, 90, .9, .65, .32], ...(k === 'dark' ? [] : [[196, 130, 120, 1.15, .7, .28]]), ...(k === 'ajar' ? [[212, 110, 70, .8, .6, .3]] : [])],
      paint(g) {
        sky(g, ['#0e1629', '#1a2c44', '#34506a'], 0, 164); clouds(g, 0, 100, '10,15,28', 2.2, .42);
        towers(g, 34, 160, '#162238', 1.15); dome(g, 14, 160, '#1c2c44', .8); house(g, -14, 104, 38, 166, '#4f5563', '#33262c', { n: 2, lit: ['1,0'], rh: 18 }); house(g, 92, 84, 30, 166, '#4a4f5c', '#33262c', { n: 2, lit: ['0,1'], rh: 20 });
        R(g, '#2a3040', 24, 146, 70, 20); for (let i = 0; i < 12; i++) { const x = 24 + i * 6, r = _h(i, 4) * 7; R(g, '#3c4454', x, 141 - r, 5, 20 + r); C(g, '#3c4454', x + 2, 141 - r, 2); } // crooked gravestones beyond the wall
        const st = ['#26262e', '#5f5a58', '#6b6562', '#544f4e', '#746d68']; stones(g, 118, 0, 266, 168, st, 11, 17); R(g, '#3a3638', 118, 0, 3, 168);
        lion(g, 196, 26, 17, ['#4a4443', '#6b6460', '#8d857e', '#1f1c20']);
        for (const [x, y] of [[270, 40], [330, 40]]) { R(g, '#3a3638', x - 3, y - 3, 30, 48); R(g, '#8d857e', x - 5, y + 43, 34, 4); R(g, '#1b2436', x, y, 24, 42); for (let i = 0; i < 9; i++) R(g, '#33262c', x, y + 1 + i * 5, 11, 3), R(g, '#33262c', x + 13, y + 1 + i * 5, 11, 3); }
        L(g, '#3a3a44', 312, 0, 312, 164, 3); L(g, '#5a5a68', 311, 0, 311, 164); for (const y of [30, 90, 140]) R(g, '#22222a', 309, y, 7, 3);
        R(g, '#4a4443', 118, 160, 266, 6);
        if (k !== 'dark') { // the door that isn't there
          C(g, '#8d857e', 196, 90, 33, 34); R(g, '#8d857e', 163, 90, 67, 76); for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; L(g, '#4a4443', 196 + Math.cos(a) * 26, 90 - Math.sin(a) * 27, 196 + Math.cos(a) * 33, 90 - Math.sin(a) * 34); } for (let i = 0; i < 8; i++) { R(g, '#4a4443', 163, 92 + i * 9, 7, 1); R(g, '#4a4443', 223, 92 + i * 9, 7, 1); }
          oldDoor(g, 196, 166, 52, 102); C(g, '#8a7a52', 206, 122, 4); C(g, '#2f1c14', 206, 123, 2); R(g, '#8a7a52', 204, 114, 5, 5); R(g, '#8d857e', 160, 165, 73, 5); R(g, '#aca39a', 160, 165, 73, 1);
          if (k === 'ajar') { P(g, '#0a0608', 197, 92, 222, 92, 222, 166, 197, 166); P(g, '#e8b860', 206, 94, 218, 92, 218, 166, 206, 166); P(g, '#4a2c1c', 217, 90, 224, 88, 224, 169, 217, 166); C(g, '#2a2027', 211, 124, 8, 5); P(g, '#2a2027', 204, 124, 218, 124, 219, 166, 203, 166); C(g, '#c79471', 211, 112, 4, 6); P(g, '#c4c2ba', 206, 112, 208, 104, 215, 104, 216, 113, 214, 108, 208, 108); R(g, '#1c1a26', 209, 111, 1, 1); R(g, '#1c1a26', 213, 111, 1, 1); R(g, '#8f8a80', 208, 116, 7, 3); }
          R(g, '#27466e', 238, 98, 16, 14); R(g, '#efece2', 239, 99, 14, 12); R(g, '#1f3c68', 240, 100, 12, 10); R(g, '#efece2', 243, 102, 1, 6); R(g, '#efece2', 246, 102, 4, 1); L(g, '#efece2', 249, 103, 247, 107); R(g, '#8a2a30', 238, 115, 16, 10); R(g, '#efece2', 241, 118, 10, 1); R(g, '#efece2', 241, 121, 8, 1);
        }
        cobbles(g, 166, H, ['#161a24', '#343b49', '#3e4555', '#2c323e', '#4b5466'], 11);
        lampPost(g, 64, 170, 66);
      },
      glow(g) { lampLit(g, 64, 170, 66); streak(g, 64, 172, 216, '255,219,122', .65, 6); if (k !== 'dark') streak(g, 196, 170, 212, '204,97,69', .3, 14); if (k === 'ajar') { streak(g, 210, 168, 214, '255,219,122', .7, 9); halo(g, 212, 120, 34, '255,219,122', .25); } }
    })); },
    anim(g, t, S) { fog(g, t, 146, .34); if (!S.f.lit && !S.prologue && Math.sin(t * .8) > .3) { g.fillStyle = 'rgba(204,97,69,.35)'; for (let i = 0; i < 9; i++) g.fillRect(172 + _h(i, 8) * 48 | 0, 78 + _h(i, 9) * 80 | 0, 1, 2); } }
  },

  cellar: {
    walk: [40, 178, 350, 204], outfit: 'coat', step: 'stone',
    bg: S => { const o = S.f.cellarOpen ? 1 : 0; return cached('cellar' + o, () => bake({
      amb: [.24, .2, .26], lights: [[66, 112, 105, 1.15, .72, .3], [322, 112, 105, 1.15, .72, .3], [196, 180, 120, .5, .3, .14, 2], ...(o ? [[196, 116, 80, .9, .3, .12]] : [[196, 70, 70, .3, .2, .12]])],
      paint(g) {
        stones(g, 0, 0, W, 168, ['#2c2624', '#7c6a5a', '#8a7664', '#6e5e50', '#95816c'], 12, 41);
        for (const cx of [66, 324]) { C(g, '#3a302c', cx, 66, 48, 48); R(g, '#3a302c', cx - 48, 66, 97, 100); C(g, '#1a1416', cx, 68, 42, 42); R(g, '#1a1416', cx - 42, 68, 85, 98);
          const r = rng(cx); for (let j = 0; j < 4; j++) { const y = 62 + j * 26; R(g, '#5a3a24', cx - 41, y + 20, 83, 4); for (let x = cx - 39; x < cx + 36;) { if (r() > .4) { const h = 4 + r() * 3 | 0; for (let k = 0; k < 2 + r() * 2; k++) { C(g, '#8a744e', x + 3, y + 16 - k * 5, 3, 2); C(g, '#d8c290', x + 3, y + 16 - k * 5, 2, 1); } x += 8; } else { const w = 5 + r() * 4 | 0, h = 12 + r() * 6 | 0; R(g, ['#74222a', '#3f4c3a', '#4a3a52', '#6b4a2c'][r() * 4 | 0], x, y + 20 - h, w, h); R(g, '#c9a45c', x + 1, y + 23 - h, w - 2, 1); x += w + 1; } } } }
        for (const x of [118, 262]) { R(g, '#5c4e44', x, 0, 14, 168); R(g, '#a08c76', x, 0, 3, 168); R(g, '#a08c76', x - 3, 158, 20, 10); }
        // the stone door
        C(g, '#a08c76', 196, 78, 50, 50); R(g, '#a08c76', 146, 78, 101, 90); C(g, '#4a3f3a', 196, 78, 45, 45); R(g, '#4a3f3a', 151, 78, 91, 90);
        if (!o) { C(g, '#76675a', 196, 78, 42, 42); R(g, '#76675a', 154, 78, 85, 90); L(g, '#3a302c', 196, 36, 196, 166); C(g, '#4a3f3a', 196, 72, 21); C(g, '#94826e', 196, 72, 19); lion(g, 196, 72, 17, ['#5c4e44', '#7c6a5a', '#b39d84', '#2c2624']); for (const x of [170, 196, 222]) { C(g, '#3a302c', x, 118, 11); C(g, '#94826e', x, 118, 9); C(g, '#6e5e50', x, 118, 6); } }
        else { C(g, '#050305', 196, 78, 42, 42); R(g, '#050305', 154, 78, 85, 90); P(g, '#76675a', 146, 60, 153, 50, 153, 172, 142, 176); P(g, '#76675a', 246, 60, 239, 50, 239, 172, 250, 176); }
        cobbles(g, 168, H, ['#2c2624', '#6a5a4e', '#75655a', '#5e5046', '#857262'], 23);
        for (const x of [66, 324]) { L(g, '#2c2a30', x, 122, x, 178, 3); P(g, '#2c2a30', x - 8, 180, x, 174, x + 9, 180); R(g, '#2c2a30', x - 12, 120, 25, 3); for (const k of [-11, 0, 11]) R(g, '#efe2bd', x + k - 1, 110 + Math.abs(k) / 4, 3, 10); }
      },
      glow(g) { for (const x of [66, 324]) halo(g, x, 106, 40, '234,176,67', .32); }
    })); },
    anim(g, t, S) {
      for (const x of [66, 324]) for (const k of [-11, 0, 11]) { const f = Math.sin(t * 9 + x + k) > 0 ? 1 : 0, y = 108 + Math.abs(k) / 4; R(g, '#c08424', x + k - 1, y - 4, 3, 5); R(g, '#fff3bf', x + k, y - 5 - f, 1, 5); }
      if (S.f.cellarOpen) { P(g, '#3a302c', 158, 132, 234, 132, 239, 142, 153, 142); R(g, '#241c1a', 153, 142, 86, 26); if (!S.f.toe) { C(g, '#15110f', 196, 134, 21, 5); P(g, '#343d41', 180, 134, 185, 128, 192, 125, 202, 126, 209, 130, 213, 135, 203, 137, 188, 137); L(g, '#5b676c', 186, 128, 194, 125); L(g, '#1f2528', 192, 127, 189, 135); L(g, '#1f2528', 202, 127, 205, 134); } else { P(g, '#343d41', 172, 134, 190, 131, 216, 132, 222, 136, 196, 138); L(g, '#76848a', 176, 133, 190, 131); } P(g, '#120d0c', 144, 58, 155, 47, 155, 173, 140, 178); P(g, '#51443b', 146, 60, 153, 50, 153, 172, 142, 176); P(g, '#120d0c', 248, 58, 237, 47, 237, 173, 252, 178); P(g, '#3d332d', 246, 60, 239, 50, 239, 172, 250, 176); L(g, '#7c6a5a', 153, 50, 153, 171); L(g, '#5c4e44', 239, 50, 239, 171); for (const y of [92, 132]) { L(g, '#2c2422', 145, y + 1, 152, y); L(g, '#241d1b', 240, y, 248, y + 1); } for (let i = 0; i < 14; i++) { const y = 165 - (t * (6 + _h(i, 1) * 10) + _h(i, 2) * 80) % 80; R(g, '#7a6a58', 160 + _h(i, 3) * 74, y, 1, 1); } }
    }
  }
};

const fore = (k, f) => cached('fore' + k, () => { const g = mk(); f(g); return quantise(g).canvas; });
ROOMS.studio.front = () => fore('studio', g => { P(g, '#15141c', 0, 216, 0, 196, 10, 190, 34, 192, 40, 216); P(g, '#23222c', 3, 196, 12, 192, 32, 194, 34, 198); for (const [x, y, c] of [[2, 188, '#3a2a2c'], [4, 183, '#2a3040'], [1, 178, '#40322a']]) { R(g, c, x, y, 27, 6); R(g, '#6a5a48', x + 24, y + 1, 3, 4); } });
ROOMS.hall.front = () => fore('hall', g => { for (let i = 0; i < 9; i++) { const x = 300 + i * 12; R(g, '#1c110c', x, 178 - i * 2, 5, 60); R(g, '#3a2417', x, 178 - i * 2, 1, 60); } P(g, '#24150f', 284, 182, 392, 160, 392, 170, 284, 192); P(g, '#5a3a22', 284, 182, 392, 160, 392, 162, 284, 184); R(g, '#24150f', 280, 172, 11, 50); C(g, '#5a3a22', 285, 170, 6); C(g, '#8a5a34', 284, 168, 3); });
ROOMS.square.front = () => fore('square', g => { P(g, '#0a0d16', 384, 216, 384, 0, 374, 0, 378, 120, 372, 216); const r = rng(8); L(g, '#0a0d16', 384, 8, 330, 20, 4); L(g, '#0a0d16', 350, 16, 318, 6, 2); L(g, '#0a0d16', 340, 18, 312, 32, 2); for (let i = 0; i < 46; i++) { const x = 306 + r() * 78, y = 2 + r() * 34; P(g, r() > .5 ? '#3a2a20' : '#11131c', x, y, x + 4, y + 1, x + 2, y + 5); } });
ROOMS.lane.front = () => fore('lane', g => { P(g, '#0a0d14', 384, 0, 366, 0, 370, 100, 364, 216, 384, 216); R(g, '#1a1f2c', 366, 60, 2, 140); });
ROOMS.cellar.front = () => fore('cellar', g => { for (let x = 0; x < W; x++) { const y = 22 - 22 * Math.sqrt(Math.max(0, 1 - ((x - 192) / 206) ** 2)) + 3 | 0; R(g, '#120d0e', x, 0, 1, y); R(g, '#3a2a22', x, y, 1, 2); } for (const s of [0, 1]) { const x = s ? 366 : 0; R(g, '#120d0e', x, 0, 18, 216); R(g, '#3a2a22', s ? 365 : 17, 20, 2, 196); R(g, '#120d0e', x - 3, 186, 24, 30); } });

// ---- the Old Jewish Cemetery ----------------------------------------------
function tomb(g, x, base, w, h, col, tilt, sym, top = 0) { // leaning headstone with a carved sign
  const t = tilt * h, l = x - w / 2, r = x + w / 2, y = base - h, hi = 'rgba(255,255,255,.16)', lo = 'rgba(0,0,0,.34)'; P(g, 'rgba(0,0,0,.4)', l - 2, base + 1, r + 6, base + 1, r + 2, base - 4, l, base - 4);
  P(g, col, l, base, l + t, y + 5, ...(top ? [l + t + w * .5, y - 5] : [l + t + 3, y, r + t - 3, y]), r + t, y + 5, r, base); P(g, lo, r - 3, base, r + t - 3, y + 5, r + t, y + 5, r, base); L(g, hi, l + 1, base, l + t + 1, y + 5);
  if (sym) SIGN[sym](g, x + t * .72, y + 13); for (let i = 0; i < (h - 32) / 5; i++) L(g, lo, l + 4 + t * .5, y + 25 + i * 5, r - 5 + t * .4, y + 25 + i * 5);
}
const SC = '#26242a', SIGN = {
  hands(g, x, y) { for (const s of [-1, 1]) { P(g, SC, x + s, y + 6, x + s * 7, y + 6, x + s * 8, y, x + s, y + 1); for (const k of [2, 3.5, 6, 7.6]) L(g, SC, x + s * k, y + 1, x + s * (k + (k > 5 ? 1.2 : -.6)), y - 6); L(g, SC, x + s, y + 2, x, y - 2); } },
  pitcher(g, x, y) { C(g, SC, x, y + 2, 5, 5); P(g, SC, x - 2, y - 2, x + 3, y - 2, x + 4, y - 7, x - 4, y - 7); L(g, SC, x - 4, y - 6, x - 7, y - 8, 2); L(g, SC, x + 4, y - 5, x + 8, y - 2); L(g, SC, x + 8, y - 2, x + 5, y + 3); R(g, SC, x - 3, y + 7, 7, 2); },
  grapes(g, x, y) { for (const [a, b] of [[-4, -3], [0, -3], [4, -3], [-2, 0], [2, 0], [0, 4]]) C(g, SC, x + a, y + b, 2); L(g, SC, x, y - 5, x + 2, y - 9); P(g, SC, x + 2, y - 9, x + 8, y - 8, x + 4, y - 5); },
  goose(g, x, y) { C(g, SC, x - 1, y + 3, 6, 4); L(g, SC, x + 4, y + 1, x + 5, y - 6, 2); C(g, SC, x + 6, y - 7, 2, 1); L(g, SC, x + 8, y - 7, x + 10, y - 6); L(g, SC, x - 6, y + 2, x - 10, y - 1, 2); L(g, SC, x - 1, y + 7, x - 1, y + 9); for (const d of [1, -1]) { L(g, SC, x - 8, y - 6 - d * 2, x - 2, y - 6 - d * 2); L(g, SC, x - 8, y - 6 - d * 2, x - 5, y - 6 + d * 3); L(g, SC, x - 2, y - 6 - d * 2, x - 5, y - 6 + d * 3); } }
};
ROOMS.cemetery = {
  walk: [26, 182, 356, 205], outfit: 'coat', step: 'leaf', rain: 1,
  bg: S => cached('cem' + (S.f.blessed ? 1 : 0) + (S.f.year ? 1 : 0), () => bake({
    amb: [.4, .48, .66], lights: [[262, 150, 118, 1.0, .66, .3], [70, 30, 150, .22, .3, .4], [150, 190, 120, .3, .2, .1, 2]],
    paint(g) {
      sky(g, ['#0f182c', '#1b3048', '#3b5a6c', '#5d7276'], 0, 130); clouds(g, 0, 96, '12,18,32', 5.1, .44);
      towers(g, 22, 122, '#1b2a40', .7); dome(g, 330, 120, '#1f3046', .8); P(g, '#18243a', 116, 120, 160, 42, 204, 120); for (let i = 0; i < 9; i++) { R(g, '#18243a', 156 - i * 4.6, 48 + i * 8, 5, 5); R(g, '#18243a', 160 + i * 4.6, 48 + i * 8, 5, 5); }
      stones(g, 0, 108, W, 26, ['#26282e', '#5a5c60', '#666862', '#4e5054'], 7, 9); R(g, '#74746e', 0, 106, W, 3);
      const r = rng(31), tone = () => ['#7f7c74', '#8f8878', '#747a78', '#94836e', '#6b6d70'][r() * 5 | 0]; P(g, '#3f4238', 0, 134, 60, 126, 150, 130, 230, 122, 320, 128, W, 124, W, H, 0, H);
      for (let row = 0; row < 4; row++) for (let i = 0; i < 30 - row * 4; i++) { const x = r() * W, b = 134 + row * 9 + r() * 5; if (row > 1 && x > 196 && x < 330) continue; tomb(g, x, b, 9 + row * 3 + r() * 4, 16 + row * 5 + r() * 9, tone(), (r() - .5) * .55, null, r() > .6); }
      P(g, '#4c4a3a', 0, 170, 120, 166, 250, 170, W, 165, W, H, 0, H); for (let i = 0; i < 520; i++) { const x = r() * W, y = 168 + r() * 48; P(g, ['#8a5a2c', '#6b4424', '#a87434', '#57502c', '#3a3a28'][r() * 5 | 0], x, y, x + 4, y - 1, x + 3, y + 2); }
      tomb(g, 42, 176, 28, 50, '#8f8878', -.1, 'hands'); tomb(g, 88, 179, 27, 46, '#7d837f', .13, 'pitcher', 1); tomb(g, 134, 175, 27, 52, '#9a8a72', -.06, 'grapes'); tomb(g, 178, 178, 29, 50, '#84817a', .09, 'goose', 1);
      // the rabbi's tomb: two gabled slabs joined like a small house
      P(g, 'rgba(0,0,0,.45)', 206, 178, 336, 178, 344, 172, 330, 168); P(g, '#7a6a58', 288, 98, 300, 90, 334, 112, 334, 172, 288, 176); P(g, '#6a5a4c', 292, 108, 330, 124, 330, 166, 292, 170); P(g, '#a8937a', 208, 177, 208, 108, 216, 104, 248, 84, 280, 104, 290, 108, 290, 177); P(g, '#c4ad90', 208, 108, 248, 82, 290, 108, 290, 112, 248, 87, 208, 112); R(g, '#c4ad90', 208, 114, 82, 3); R(g, '#8a7660', 214, 119, 70, 52); R(g, '#c4ad90', 204, 172, 90, 6); for (const x of [208, 285]) R(g, '#c4ad90', x, 112, 5, 62);
      lion(g, 248, 101, 11, ['#6a5844', '#8a745a', '#d8c2a0', '#2c2420']); for (let i = 0; i < 5; i++) heb(g, ['פה נטמן הגאון', 'רבי יהודה ליוא', 'בן בצלאל', 'נפטר ח״י אלול', S.f.year ? 'שנת שס״ט' : 'שנת'][i], 249, 125 + i * 10, 9, '#322820');
      for (let i = 0; i < 26; i++) C(g, ['#9a968c', '#7c7a74', '#b0a896'][i % 3], 210 + _h(i, 2) * 78, 171 - _h(i, 3) * 2, 2, 1); for (let i = 0; i < 6; i++) P(g, '#e4dcc6', 216 + i * 12, 168, 222 + i * 12, 167, 221 + i * 12, 171, 217 + i * 12, 171); if (S.f.blessed) C(g, '#d8c2a0', 270, 168, 3, 2);
      // bare elder tree
      const br = (x, y, a, l, w) => { if (l < 5) return; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; L(g, '#1c1c20', x, y, X, Y, w); L(g, '#34343a', x - w / 2, y, X - w / 2, Y); br(X, Y, a - .25 - r() * .4, l * .76, Math.max(1, w - 1.4)); br(X, Y, a + .25 + r() * .4, l * .7, Math.max(1, w - 1.6)); }; br(352, 176, -1.75, 40, 9);
    },
    glow(g) { halo(g, 70, 28, 22, '200,218,214', .3); C(g, '#dfe4d4', 70, 28, 9); C(g, '#c0cabf', 73, 30, 3, 2); }
  })),
  anim(g, t, S) { fog(g, t, 138, .42); if (S.lionT != null) { const k = Math.min(1, (t - S.lionT) / 1.2); g.globalAlpha = k * (.7 + Math.sin(t * 3) * .3); for (const x of [245, 251]) { C(g, '#e8862e', x, 100, 2, 1); R(g, '#fff3bf', x, 100, 1, 1); } g.globalAlpha = 1; } },
  front: () => fore('cem', g => { tomb(g, 14, 224, 44, 46, '#15171d', -.12, null, 1); tomb(g, 372, 226, 48, 40, '#13151b', .12, null); for (let i = 0; i < 40; i++) P(g, '#101218', i * 10, 216, i * 10 + 3, 208 - _h(i, 6) * 5, i * 10 + 5, 216); })
};

let _fog;
function fog(g, t, y, a) {
  if (!_fog) { _fog = mk(W * 2, 66); const im = _fog.createImageData(W * 2, 66); for (let y = 0, i = 0; y < 66; y++) for (let x = 0; x < W * 2; x++, i += 4) { const u = x / (W * 2), v = fbm(x / 60, y / 16) * (1 - u) + fbm(x / 60 - W * 2 / 60, y / 16) * u, e = Math.sin(y / 66 * Math.PI); if (v * e > .34 + BAYER[(y & 3) * 4 + (x & 3)] * .3) { im.data[i] = 130; im.data[i + 1] = 158; im.data[i + 2] = 172; im.data[i + 3] = 255; } } _fog.putImageData(im, 0, 0); }
  g.globalAlpha = a * .5; const o = (t * 7) % (W * 2) | 0; g.drawImage(_fog.canvas, -o, y); g.drawImage(_fog.canvas, W * 2 - o, y); g.globalAlpha = 1;
}
function rain(g, t, n = 120, a = .5) {
  g.fillStyle = `rgba(152,180,200,${a})`;
  for (let i = 0; i < n; i++) { const s = 210 + _h(i, 2) * 130, y = (t * s + _h(i, 3) * 240) % 240 - 12, x = (_h(i, 1) * 430 - y * .16 + 430) % 430 - 20, l = 4 + _h(i, 4) * 6 | 0; g.fillRect(x | 0, y | 0, 1, l); g.fillRect((x | 0) - 1, (y | 0) + l, 1, 3); }
  for (let i = 0; i < n / 4; i++) { const k = (t * 2.4 + _h(i, 5)) % 1; if (k < .3) { const e = Math.floor(t * 2.4 + _h(i, 5)), x = _h(i, e) * W | 0, y = 172 + _h(e, i) * 42 | 0; g.fillRect(x - 1, y, 1, 1); g.fillRect(x + 1, y - (k < .15 ? 1 : 0), 1, 1); } }
}

// ---- Father's rooms: painted over a 3D model (tools/study3d.py) so that every view agrees with the others ------------
// The chalk frog is one drawing seen from two places: whole from the chair, in pieces from anywhere else.
const CHALK = {"chair":[82,119,83,119,84,118,85,118,86,118,87,118,88,117,89,117,90,117,91,116,92,116,93,116,94,116,95,115,96,115,97,115,98,114,98,115,99,114,100,114,101,114,102,113,103,113,104,113,105,113,106,112,107,112,108,112,109,111,110,111,111,111,111,116,111,117,111,118,111,119,111,120,111,121,112,111,112,114,112,115,112,121,112,122,113,110,113,113,113,123,114,108,114,110,114,112,114,124,115,107,115,108,115,111,115,112,115,125,116,107,116,110,116,111,116,125,116,126,117,107,117,110,117,126,118,106,118,110,118,126,118,127,119,106,119,109,119,127,120,105,120,109,120,127,121,105,121,109,121,127,121,128,122,104,122,105,122,108,122,128,123,104,123,108,123,128,124,103,124,104,124,108,124,128,125,103,125,108,125,128,126,88,126,89,126,90,126,91,126,92,126,93,126,94,126,95,126,96,126,103,126,108,126,128,127,85,127,86,127,87,127,96,127,97,127,98,127,99,127,100,127,102,127,108,127,128,128,82,128,83,128,84,128,100,128,101,128,102,128,108,128,128,129,81,129,82,129,102,129,103,129,108,129,128,130,79,130,80,130,101,130,104,130,105,130,108,130,128,131,78,131,79,131,101,131,105,131,106,131,108,131,128,132,77,132,78,132,100,132,107,132,128,133,76,133,100,133,108,133,128,134,59,134,60,134,61,134,62,134,63,134,64,134,65,134,99,134,100,134,109,134,128,135,56,135,57,135,58,135,65,135,66,135,67,135,99,135,109,135,110,135,128,136,55,136,56,136,68,136,69,136,98,136,99,136,111,136,128,137,54,137,70,137,98,137,111,137,112,137,128,138,53,138,70,138,98,138,112,138,128,139,52,139,97,139,113,139,128,140,51,140,52,140,97,140,113,140,114,140,128,141,51,141,91,141,92,141,96,141,114,141,128,142,51,142,92,142,93,142,96,142,115,142,128,143,50,143,61,143,62,143,63,143,94,143,95,143,96,143,115,143,128,144,50,144,59,144,60,144,64,144,65,144,94,144,95,144,116,144,128,145,50,145,59,145,65,145,95,145,96,145,116,145,128,146,50,146,59,146,65,146,96,146,117,146,128,147,50,147,59,147,65,147,97,147,117,147,128,148,50,148,59,148,60,148,64,148,65,148,97,148,117,148,118,148,128,149,50,149,61,149,62,149,63,149,98,149,118,149,128,150,51,150,98,150,118,150,128,151,51,151,99,151,119,151,128,152,51,152,52,152,65,152,99,152,119,152,128,153,52,153,53,153,65,153,99,153,119,154,53,154,64,154,65,154,100,154,120,155,54,155,64,155,100,155,120,156,55,156,56,156,64,156,68,156,69,156,100,156,120,157,57,157,58,157,64,157,66,157,67,157,100,157,120,158,59,158,60,158,61,158,62,158,63,158,64,158,65,158,101,158,121,159,63,159,101,159,121,160,63,160,101,160,121,161,63,161,101,161,121,162,63,162,101,162,121,163,63,163,101,163,121,164,62,164,63,164,102,164,122,165,62,165,102,165,122,166,62,166,102,166,122,167,62,167,102,167,122,168,62,168,102,168,122,169,62,169,102,169,122,170,62,170,102,170,122,171,62,171,102,171,122,172,62,172,102,172,122,173,62,173,102,173,122,174,62,174,102,174,122,175,62,175,102,175,122,176,62,176,102,176,122,177,62,177,102,177,122,178,62,178,102,178,122,179,62,179,102,179,122,180,62,180,63,180,102,180,122,181,63,181,101,181,121,182,63,182,101,182,121,183,63,183,101,183,121,184,63,184,101,184,121,185,63,185,101,185,121,186,59,186,60,186,61,186,62,186,63,186,64,186,65,186,101,186,121,187,57,187,58,187,64,187,66,187,67,187,100,187,120,188,55,188,56,188,64,188,68,188,69,188,100,188,120,189,54,189,64,189,100,189,120,190,53,190,64,190,65,190,100,190,120,191,52,191,53,191,65,191,99,191,119,192,51,192,52,192,65,192,99,192,119,192,128,193,51,193,99,193,119,193,128,194,51,194,98,194,118,194,128,195,50,195,61,195,62,195,63,195,98,195,118,195,128,196,50,196,59,196,60,196,64,196,65,196,97,196,117,196,118,196,128,197,50,197,59,197,65,197,97,197,117,197,128,198,50,198,59,198,65,198,96,198,117,198,128,199,50,199,59,199,65,199,95,199,96,199,116,199,128,200,50,200,59,200,60,200,64,200,65,200,94,200,95,200,116,200,128,201,50,201,61,201,62,201,63,201,94,201,115,201,128,202,51,202,92,202,93,202,115,202,128,203,51,203,91,203,92,203,114,203,128,204,51,204,52,204,113,204,114,204,128,205,52,205,113,205,128,206,53,206,70,206,112,206,128,207,54,207,70,207,111,207,112,207,128,208,55,208,56,208,68,208,69,208,111,208,128,209,56,209,57,209,58,209,65,209,66,209,67,209,109,209,110,209,128,210,59,210,60,210,61,210,62,210,63,210,64,210,65,210,109,210,128,211,76,211,108,211,128,212,77,212,78,212,107,212,128,213,78,213,79,213,105,213,106,213,108,213,128,214,79,214,80,214,104,214,105,214,108,214,128,215,81,215,82,215,102,215,103,215,108,215,128,216,82,216,83,216,84,216,100,216,101,216,102,216,108,216,128,217,85,217,86,217,87,217,96,217,97,217,98,217,99,217,100,217,108,217,128,218,88,218,89,218,90,218,91,218,92,218,93,218,94,218,95,218,96,218,108,218,128,219,108,219,128,220,108,220,128,221,108,221,128,222,108,222,128,223,109,223,127,223,128,224,109,224,127,225,109,225,127,226,110,226,126,226,127,227,110,227,126,228,110,228,111,228,125,228,126,229,111,229,112,229,125,230,112,230,124,231,113,231,123,232,114,232,115,232,121,232,122,233,116,233,117,233,118,233,119,233,120,233,121],"shelf":[238,117,239,117,240,116,240,117,242,116,243,116,244,116,248,114,249,113,249,114,249,115,249,116,250,113,251,113,252,112,253,112,254,111,254,112,255,111,256,110,256,111,258,110,259,110,260,109,264,110,264,111,264,112,264,113,264,114,264,115,265,108,265,109,265,110,265,116,266,107,266,108,266,109,266,117,267,117,267,118,268,118,269,119,270,107,270,108,270,109,270,119,271,105,271,106,271,107,271,119,272,95,272,96,272,104,272,105,272,119,272,120,273,96,273,97,273,120,274,64,274,65,274,66,274,81,274,82,274,83,274,84,274,97,275,66,275,67,275,80,275,81,275,84,275,85,275,86,275,87,275,88,275,89,275,90,275,91,275,97,275,104,275,120,276,79,276,91,276,92,276,93,276,94,276,96,276,98,276,104,276,120,277,67,277,96,277,103,277,120,278,67,278,78,278,95,278,98,278,103,278,120,279,75,279,76,279,77,279,78,279,94,279,95,279,99,279,103,279,120,280,68,280,94,280,120,281,94,281,98,281,99,281,105,281,120,282,68,282,100,282,104,282,119,282,120,283,68,283,104,283,119,284,99,284,100,284,103,284,119,285,52,285,53,285,54,285,55,285,56,285,57,285,58,285,59,285,60,285,61,285,62,285,68,285,103,285,119,286,51,286,62,286,68,286,101,286,102,287,50,287,92,287,99,287,101,287,102,287,119,288,50,288,69,288,119,289,49,289,59,289,69,289,103,289,119,290,49,290,58,290,59,290,60,290,61,290,91,290,92,290,100,290,102,290,103,290,119,291,48,291,57,291,61,291,86,291,90,291,104,291,119,292,48,292,56,292,86,292,87,292,90,292,104,292,105,292,118,292,119,293,47,293,56,293,87,293,100,293,105,293,118,294,47,294,56,294,87,294,89,294,105,294,118,295,47,295,56,295,57,295,58,295,59,295,60,295,87,295,88,295,118,296,47,296,88,296,106,296,118,297,88,297,106,297,118,298,106,299,46,299,88,299,102,299,106,299,118,300,88,300,102,300,103,300,106,300,118,301,88,301,107,301,118,302,60,302,61,302,88,302,89,302,107,302,118,303,89,303,107,303,118,304,89,304,107,304,118,305,46,305,89,305,107,305,118,306,46,306,89,306,107,306,117,307,47,307,48,307,89,307,108,307,117,308,48,308,49,308,50,308,55,308,56,308,57,308,89,308,108,308,117,309,51,309,52,309,53,309,54,309,55,309,89,309,108,309,117,310,52,310,53,310,56,310,57,310,58,310,89,310,108,310,117,311,51,311,117,312,51,312,89,312,108,313,50,313,89,314,89,314,108,314,117,315,108,315,117,316,108,318,88,319,88,319,108,320,88,320,108,321,88,321,108,322,88,322,108,323,108,324,108,325,108,326,108,335,47,336,45,336,46,337,44,337,45,338,43,338,44,339,42,339,43,340,42,341,41,342,40,342,41,343,40,344,39,344,40,345,27,345,28,345,29,345,30,345,31,345,32,345,33,345,34,345,39,345,87,345,88,346,22,346,23,346,24,346,25,346,26,346,27,346,35,346,36,346,37,346,38,346,87,347,21,347,22,347,38,347,39,347,40,347,41,347,86,347,87,348,19,348,20,348,37,348,38,348,41,348,42,348,86,349,18,349,19,349,37,349,43,349,85,350,17,350,18,350,37,350,84,350,85,350,109,351,17,351,28,351,29,351,30,351,31,351,32,351,33,351,83,351,84,351,109,352,16,352,27,352,28,352,34,352,82,352,83,352,108,352,109,353,16,353,27,353,34,353,81,353,82,353,108,354,16,354,27,354,28,354,29,354,32,354,33,354,34,354,80,354,81,354,107,354,108,355,17,355,30,355,31,355,80,355,107,356,17,356,18,356,78,356,79,356,106,357,18,357,19,357,77,357,78,357,105,357,106,358,19,358,20,358,75,358,76,358,77,358,104,358,105,359,21,359,22,359,74,359,75,359,104,360,23,360,24,360,25,360,26,360,27,360,33,360,34,360,35,360,72,360,73,360,74,360,103,361,28,361,29,361,30,361,31,361,32,361,71,361,72,361,102,362,68,362,69,362,70,362,101,363,66,363,67,363,68,363,100,364,39,364,60,364,61,364,62,364,63,364,64,364,65,364,98,364,99,365,39,365,40,365,97,365,98,366,40,366,96,367,41,367,94,367,95,368,42,368,92,368,93,368,94,368,107,369,43,369,44,369,91,369,92,369,107,370,44,370,45,370,89,370,90,370,106,370,107,371,46,371,86,371,87,371,88,371,106,372,47,372,48,372,49,372,84,372,85,372,86,372,105,372,106,373,49,373,50,373,51,373,81,373,82,373,83,373,105,374,52,374,53,374,54,374,77,374,78,374,79,374,80,374,104,375,55,375,56,375,57,375,58,375,59,375,71,375,72,375,73,375,74,375,75,375,76,375,104,376,60,376,61,376,62,376,63,376,64,376,65,376,66,376,67,376,68,376,69,376,70,376,76,376,103,377,75,377,102,377,103,378,74,378,102,379,73,379,101,379,102,380,72,380,73,380,101,381,72,381,100,381,101,382,72,382,100,383,71,383,99,384,71,384,99]};
const spine = (g, c, hi, x, y, w, h) => { R(g, '#0b0706', x - 1, y - 1, w + 2, h + 2); R(g, c, x, y, w, h); R(g, hi, x + 1, y, 1, h); R(g, '#0b0706', x + w - 1, y + 1, 1, h - 1); };
const prop = (g, n, x, y) => { const i = ART['p_' + n]; if (i?.width) g.drawImage(i, x, y); }; // painted into the room by tools/props.py
const THING = {
  desk(g, t) {
    P(g, '#07090c', 236, 112, 268, 114, 270, 127, 237, 125); P(g, '#2f3138', 238, 110, 266, 112, 268, 121, 239, 119); P(g, '#1b1c22', 239, 119, 268, 121, 268, 125, 239, 123); L(g, '#5d6470', 238, 110, 266, 112); P(g, '#0c0d11', 241, 112, 253, 113, 254, 118, 242, 117); C(g, '#6a6f78', 245, 115, 1); C(g, '#6a6f78', 250, 115, 1); for (let i = 0; i < 3; i++) R(g, '#565b66', 257 + i * 3, 117, 2, 1);
    const lit = t % 1.4 < .7 && !(S.f.found || []).includes('machine'); R(g, lit ? '#ff5a3a' : '#5a1f18', 262, 114, 2, 1); if (lit) R(g, '#7a2a20', 261, 115, 4, 1);
    prop(g, 'cup1', 114, 112);
    P(g, '#0f0b09', 236, 142, 250, 134, 263, 139, 260, 148, 241, 150); P(g, '#6f5a45', 238, 140, 250, 134, 262, 139, 258, 146, 242, 147); P(g, '#8a7259', 240, 139, 250, 135, 257, 138, 247, 142); L(g, '#5a4836', 243, 145, 250, 141); L(g, '#5a4836', 255, 145, 251, 141); L(g, '#9aa39d', 252, 147, 264, 134); L(g, '#5a3a22', 247, 152, 252, 147, 2);
    P(g, '#8d8264', 258, 178, 272, 178, 274, 184, 259, 184); R(g, '#3a2a20', 262, 180, 8, 1);
  },
  shelf(g) { P(g, '#050405', 156, 118, 166, 117, 167, 140, 157, 141); R(g, '#6d5334', 158, 140, 9, 1); R(g, '#3a2a1a', 158, 139, 9, 1); chalk(g, 'shelf'); },
  door(g) { prop(g, 'cup2', 249, 65); R(g, '#a83238', 255, 66, 3, 1); L(g, '#6d6350', 208, 100, 211, 107); P(g, '#b5a57e', 206, 107, 217, 108, 216, 115, 205, 114); R(g, '#3a2a20', 208, 110, 6, 1); R(g, '#3a2a20', 208, 112, 4, 1); },
  chair(g) { chalk(g, 'chair'); if (!S.f.notebook) { spine(g, '#7a2422', '#a8433a', 74, 105, 8, 33); R(g, '#b08d4c', 74, 110, 7, 1); R(g, '#b08d4c', 74, 131, 7, 1); } else R(g, '#050405', 73, 104, 10, 35); }
};
Object.assign(THING, {
  judith(g) { R(g, '#6e1f2a', 149, 73, 7, 1); R(g, '#8a2c36', 150, 74, 5, 1); // on the bare end of the desk: her tea, a cutting and an envelope
    prop(g, 'cutting', 263, 172); if (!S.f.ticket) prop(g, 'visa', 300, 171); prop(g, 'tea', 209, 157); R(g, '#a83238', 233, 160, 4, 1); R(g, '#8c2f2f', 234, 161, 3, 1);
  },
  bench(g) { const T = THUMBAT; C(g, '#050506', T[0] + 1, T[1] + 3, 11, 5); P(g, '#6e5038', T[0] - 11, T[1] - 2, T[0] + 2, T[1] - 5, T[0] + 10, T[1] - 2, T[0] + 10, T[1] + 2, T[0] + 2, T[1] + 4, T[0] - 10, T[1] + 4); P(g, '#a57c57', T[0] - 10, T[1] - 2, T[0] + 1, T[1] - 5, T[0] + 8, T[1] - 3, T[0] - 2, T[1], T[0] - 10, T[1] + 1); L(g, '#4a3424', T[0] + 1, T[1] - 4, T[0] + 1, T[1]); R(g, '#c39a72', T[0] + 4, T[1] - 3, 4, 2); }
});
Object.assign(THING, {
  captain(g) { // on his desk: a telephone, and later the box from 1970
    P(g, 'rgba(4,4,6,.5)', 278, 159, 302, 163, 322, 156, 322, 160, 300, 166, 276, 162); prop(g, 'phone', 278, 136); if (S.f.p13) { P(g, 'rgba(4,4,6,.5)', 196, 174, 224, 183, 260, 172, 258, 176, 224, 186, 194, 178); prop(g, 'box70', 188, 138); }
  },
  files(g) {
    P(g, '#050506', 86, 92, 114, 93, 114, 113, 86, 113); P(g, '#3b362c', 86, 110, 114, 110, 114, 113, 86, 113); R(g, '#575040', 90, 111, 20, 2); // the clean square where 1970 stood
    for (let y = 34; y < 62; y++) for (let x = 172; x < 202; x++) R(g, _h(x, y) > .6 ? 'rgba(214,206,178,.2)' : 'rgba(214,206,178,.15)', x, y, 1, 1); R(g, '#c8c4b4', 187, 31, 1, 2); R(g, '#23252a', 188, 33, 1, 2);
  },
  table() { }
});
const THUMBAT = [192, 134];
function chalk(g, v) { const p = CHALK[v]; for (let i = 0; i < p.length; i += 2) { const n = _h(p[i], p[i + 1]); if (n > .12) { g.fillStyle = v === 'chair' ? (n > .5 ? '#b9b7a4' : '#85846f') : n > .5 ? '#7d7c6c' : '#565648'; g.fillRect(p[i], p[i + 1], 1, 1); } } }
function lookAt(g, d, t) { const im = ART['s_' + d]; if (im && im.width) g.drawImage(im, 0, 0); THING[d](g, t); }
ROOMS.office = {}; ROOMS.study = { look: 1, walk: [192, 190, 192, 190], outfit: 'coat', step: 'wood', bg: () => cached('dark', () => mk().canvas),
  anim(g, t) {
    const p = S.pan, arrow = (x, d) => { for (let i = 0; i < 7; i++) { R(g, '#15110f', x + d * i - 1, 108 - 7 + i - 1, 4, (7 - i) * 2 + 3); } for (let i = 0; i < 6; i++) R(g, '#d9c08c', x + d * i, 108 - 6 + i, 2, (6 - i) * 2 + 1); };
    if (p) { const k = Math.min(1, (t - p.t0) / .44), e = k * k * (3 - 2 * k), x = Math.round(e * W); if (calm) { lookAt(g, k < .5 ? p.from : p.to, t); return; } for (const [d, o] of [[p.from, -p.d * x], [p.to, p.d * (W - x)]]) { g.save(); g.translate(o, 0); g.beginPath(); g.rect(0, 0, W, H); g.clip(); lookAt(g, d, t); g.restore(); } return; }
    lookAt(g, S.f.dir || 'door', t); if (!['chair', 'loft'].includes(S.f.dir) && !G.busy) { arrow(12, -1); arrow(370, 1); }
  } };
ROOMS.archive = {}; Object.assign(ROOMS.office, ROOMS.study); Object.assign(ROOMS.archive, ROOMS.study);
{ const an = ROOMS.studio.anim; ROOMS.studio.anim = (g, t, S) => { an?.(g, t, S); const [x, y] = frogAt(); R(g, 'rgba(20,8,4,.55)', x - 9, y, 19, 2); frog(g, x, y, 1); }; }
function frogAt() { return S.f.brushed ? [291, 146] : [358, 149]; } // by the lamp; after the cleaning it holds the papyrus flat
