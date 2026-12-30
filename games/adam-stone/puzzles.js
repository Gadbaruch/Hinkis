// Close-up restoration work. Each function resolves when the job is done.
const PX = 88, PY = 10, PW = 208, PH = 196;
// Sefer Yetzirah 2:2, "Twenty-two foundation letters: he engraved them, carved them, weighed them..."
const TEXT = ['עשרים ושתים אותיות יסוד', 'חקקן חצבן שקלן והמירן', 'צרפן וצר בהן את כל', 'היצור ואת כל העתיד לצור', 'כיצד צרפן שקלן והמירן', 'אלף עם כלן וכלן עם אלף'];
const ALEF = [...'אבגדהוזחטיכלמנסעפצקרשת'];

// Hand-set numerals, so that every figure is unmistakable at one pixel per dot
const DOTS = { 0: '01110100011000110001100011000101110', 1: '00100011000010000100001000010001110', 2: '01110100010000100110010001000011111', 3: '11110000010000101110000010000111110', 4: '00010001100101010010111110001000010', 5: '11111100001111000001000011000101110', 6: '01110100001000011110100011000101110', 7: '11111000010001000100010000100001000', 8: '01110100011000101110100011000101110', 9: '01110100011000101111000010000101110', '+': '00000001000010011111001000010000000', '=': '00000000001111100000111110000000000' };
function num(g, s, x, y, col, k = 1) { s = String(s); const w = s.length * 6 - 1; [...s].forEach((c, i) => { const d = DOTS[c]; if (d) for (let j = 0; j < 35; j++) if (d[j] === '1') R(g, col, Math.round(x - w * k / 2) + (i * 6 + j % 5) * k, y + (j / 5 | 0) * k, k, k); }); }

function desk(g) { flat(g, '#33231c'); for (let y = 0; y < H; y += 3) L(g, y % 2 ? '#3a281f' : '#2c1e18', 0, y, W, y + Math.sin(y) * 3); P(g, '#1d2a28', 52, 0, 332, 0, 346, H, 38, H); P(g, '#c9b27c', 46, 5, 48, 5, 41, H, 38, H); }
function leaf(g, under) {
  const r = rng(9), pts = []; for (let i = 0; i <= 26; i++) pts.push(PX + i * 8, PY + r() * 3); for (let i = 0; i <= 24; i++) pts.push(PX + PW - r() * 4, PY + i * 8); for (let i = 26; i >= 0; i--) pts.push(PX + i * 8, PY + PH - r() * 4); for (let i = 24; i >= 0; i--) pts.push(PX + r() * 3, PY + i * 8);
  P(g, 'rgba(0,0,0,.5)', ...pts.map((v, i) => v + (i % 2 ? 4 : 3))); P(g, under ? '#cdb27a' : '#e6d3a2', ...pts);
  for (let y = PY + 4; y < PY + PH - 4; y++) for (let x = PX + 4; x < PX + PW - 4; x++) { const v = fbm(x / 24 + (under ? 40 : 0), y / 24); if (v > .56) { g.fillStyle = `rgba(150,100,50,${(v - .56) * 2})`; g.fillRect(x, y, 1, 1); } }
}
function manuscript(g) {
  leaf(g); const bx = PX + PW - 30; R(g, '#2e4668', bx, PY + 10, 18, PH - 22); R(g, '#c08424', bx, PY + 10, 1, PH - 22); R(g, '#c08424', bx + 17, PY + 10, 1, PH - 22);
  for (let i = 0; i < 11; i++) { const y = PY + 19 + i * 16; C(g, i % 2 ? '#a33a35' : '#c08424', bx + 9, y, 4); C(g, '#e8cd96', bx + 9, y, 1); L(g, '#6fa08a', bx + 9 + 5 * (i % 2 ? 1 : -1), y + 4, bx + 9 - 5 * (i % 2 ? 1 : -1), y + 12); }
  TEXT.forEach((t, i) => heb(g, t, PX + 90, PY + 28 + i * 27, i ? 16 : 17, i ? '#2c1a14' : '#74222a'));
}
function underdrawing(g) {
  leaf(g, 1); const k = '#74222a', d = '#3a2217', cx = PX + 104; lion(g, cx, PY + 44, 27, ['#8a5a3a', '#a87848', '#e0c890', '#3a2217']);
  C(g, d, cx, PY + 128, 70, 46); C(g, '#cdb27a', cx, PY + 128, 68, 44); R(g, '#cdb27a', cx - 71, PY + 129, 143, 48); L(g, d, cx - 70, PY + 126, cx - 70, PY + 140, 2); L(g, d, cx + 70, PY + 126, cx + 70, PY + 140, 2);
  for (const x of [-40, 0, 40]) { C(g, d, cx + x, PY + 118, 14); C(g, '#dcc490', cx + x, PY + 118, 12); L(g, d, cx + x, PY + 132, cx + x * 1.1, PY + 143, 2); }
  ALEF.forEach((c, i) => { const row = i < 11 ? 0 : 1, x = cx + 85 - (i % 11) * 17, y = PY + 153 + row * 21; if (i === 0 || i === 12 || i === 21) { C(g, k, x, y, 9); C(g, '#e8d5a0', x, y, 8); } heb(g, c, x, y - 1, 13, i === 0 || i === 12 || i === 21 ? k : d); });
}
const rip = (g, k = 1) => { const p = [[212, 96], [199, 101], [204, 108], [184, 112], [188, 119], [166, 122], [150, 131]], n = Math.max(1, Math.ceil(k * (p.length - 1))); for (let i = 0; i < n; i++) { L(g, '#f3e2b4', ...p[i], ...p[i + 1], 4); L(g, '#24150f', ...p[i], ...p[i + 1], 2); } };

function scrub({ under, over, r, area, goal, hint, help, tool, onDone, sound }) {
  const cover = mk(); cover.drawImage(over, 0, 0); const seen = new Uint8Array(W * H / 16 | 0); let n = 0, total = 0, lx = null, ly, finished = 0; const [ax, ay, aw, ah] = area;
  for (let y = 0; y < H; y += 4) for (let x = 0; x < W; x += 4) if (x >= ax && x < ax + aw && y >= ay && y < ay + ah) total++;
  const dab = (x, y) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j) / r, X = x + i | 0, Y = y + j | 0; if (d < 1 && (d < .72 || BAYER[(Y & 3) * 4 + (X & 3)] + .5 > (d - .72) * 3.6)) cover.clearRect(X, Y, 1, 1); if (d < .85) { const cx = X >> 2, cy = Y >> 2, k = cy * (W / 4) + cx; if (X >= ax && X < ax + aw && Y >= ay && Y < ay + ah && !seen[k]) { seen[k] = 1; n++; } } } };
  const v = {
    hint, cursor: 'none', mx: 330, my: 150, rip: 0,
    stroke(x, y) { if (finished) return; if (lx == null) { lx = x; ly = y; } const d = Math.max(1, Math.hypot(x - lx, y - ly) / 3 | 0); for (let i = 1; i <= d; i++) dab(lx + (x - lx) * i / d, ly + (y - ly) * i / d); lx = x; ly = y; if (Math.random() < .3) sound(); if (n / total > goal) { finished = 1; onDone(v); } },
    kh: 'Arrow keys move it too.', key(k) { const d = { left: [-9, 0], right: [9, 0], up: [0, -9], down: [0, 9] }[k]; if (!d || finished) return false; v.mx = Math.max(PX, Math.min(PX + PW, v.mx + d[0])); v.my = Math.max(PY, Math.min(PY + PH, v.my + d[1])); v.stroke(v.mx, v.my); return true; },
    down(x, y) { lx = null; this.stroke(x, y); }, move(x, y, held) { if (held) this.stroke(x, y); }, up() { lx = null; },
    draw(g, t) { g.drawImage(under, 0, 0); g.drawImage(cover.canvas, 0, 0); if (v.rip) rip(g, v.rip); if (!v.hideTool) tool(g, this.mx, this.my, t); const p = Math.min(1, n / total / goal); R(g, '#15151a', 12, 200, 60, 5); R(g, '#c08424', 13, 201, 58 * p, 3); },
    finish() { if (!finished) { finished = 1; n = total; onDone(v); } }, clear(k = 1) { const a = rng(5); for (let i = 0; i < 1400 * k; i++) cover.clearRect(PX - 4 + a() * (PW + 8) | 0, PY - 4 + a() * (PH + 8) | 0, 9, 9); }
  };
  v.hints = () => help || ['Press and drag. The tool only works where it touches.', 'Work outward from the torn edge, in overlapping strokes.', 'Cover the whole page. The bar at the bottom left shows how much is done.']; v.solve = () => v.finish(); return runView(v);
}
const brushTool = (g, x, y) => { L(g, '#24150f', x + 2, y - 6, x + 38, y - 48, 5); L(g, '#8f6239', x + 3, y - 7, x + 38, y - 48, 3); R(g, '#c9a45c', x + 2, y - 11, 7, 6); P(g, '#efe2bd', x - 4, y + 4, x + 1, y - 9, x + 8, y - 4); };
const swabTool = (g, x, y) => { L(g, '#24150f', x + 2, y - 3, x + 36, y - 46, 3); L(g, '#e8cd96', x + 2, y - 3, x + 36, y - 46); C(g, '#efece2', x, y, 5); C(g, '#c8dad6', x + 1, y + 1, 3); };

const deskOf = f => { const g = mk(); desk(g); f(g); return quantise(g, 14).canvas; };
// The first job: a schoolboy's letter on papyrus. Four tools, one right order; every mistake leaves a mark.
const LX = 112, LY = 22, LW = 248, LH = 156, SULK = ['ΘΕΩΝ ΘΕΩΝΙ ΤΩ ΠΑΤΡΙ', 'ΚΑΛΩΣ ΕΠΟΙΗΣΕΣ ΟΥΚ', 'ΑΠΕΝΗΧΕΣ ΜΕ ΕΙΣ ΠΟΛΙΝ', 'ΟΥ ΜΗ ΓΡΑΨΩ ΣΕ ΕΠΙΣΤΟΛΗΝ', 'ΠΕΜΨΟΝ ΜΟΙ ΛΥΡΑΝ', 'ΟΥ ΜΗ ΦΑΓΩ ΟΥ ΜΗ ΠΕΙΝΩ'];
const FA = [LX + LW - 104, LY + LH], FB = [LX + LW, LY + LH - 66], FC = (() => { const [ax, ay] = FA, dx = FB[0] - ax, dy = FB[1] - ay, px = LX + LW - ax, py = LY + LH - ay, k = 2 * (px * dx + py * dy) / (dx * dx + dy * dy); return [ax + k * dx - px, ay + k * dy - py]; })();
const inFold = (x, y) => { const s = (a, b) => (x - b[0]) * (a[1] - b[1]) - (a[0] - b[0]) * (y - b[1]), p = s(FA, FB), q = s(FB, FC), r = s(FC, FA); return !((p < 0 || q < 0 || r < 0) && (p > 0 || q > 0 || r > 0)); };
function greek(g, t, cx, cy, col) { // plain strokes, like a reed pen, thresholded to hard pixels
  const m = mk(300, 24); m.font = 'bold 14px Arial, Helvetica, sans-serif'; m.textAlign = 'center'; m.textBaseline = 'middle'; m.fillText(t.replace(/Σ/g, 'C'), 150, 12); // scribes wrote sigma as a C
  const d = m.getImageData(0, 0, 300, 24).data; for (let y = 0; y < 24; y++) for (let x = 0; x < 300; x++) if (d[(y * 300 + x) * 4 + 3] > 120) R(g, col, cx - 150 + x, cy - 12 + y + (_h(x >> 4, cx | 0) > .6 ? 1 : 0), 1, 1);
}
function papyrus(g) {
  const r = rng(31), e = []; for (let x = 0; x <= LW; x += 6) e.push(LX + x, LY + r() * 4); for (let y = 6; y <= LH; y += 6) e.push(LX + LW - r() * 3, LY + y); for (let x = LW; x >= 0; x -= 6) e.push(LX + x, LY + LH - r() * 5); for (let y = LH - 6; y > 0; y -= 6) e.push(LX + r() * 5, LY + y);
  P(g, 'rgba(0,0,0,.5)', ...e.map((v, i) => v + (i % 2 ? 4 : 3))); P(g, '#cda765', ...e);
  for (let y = LY + 5; y < LY + LH - 5; y += 2) for (let x = LX + 5; x < LX + LW - 6; x += 9) { const v = _h(x >> 3, y); g.fillStyle = v > .7 ? '#dcbb7c' : v > .35 ? '#c69d5a' : '#b48a4b'; g.fillRect(x, y, 9, 1); }
  for (let x = LX + 9; x < LX + LW - 6; x += 13) { g.fillStyle = 'rgba(120,80,35,.16)'; g.fillRect(x, LY + 5, 1, LH - 10); }
  SULK.forEach((t, i) => greek(g, t, LX + LW / 2 + (_h(i, 3) - .5) * 8, LY + 21 + i * 23, '#33211a'));
}
// a flat, cracked crust of dried mud; it shrinks and splits as it comes away
function mud(g, l) {
  const k = .5 + l.hp * .5, w = (l.r + 6) * k, h = (l.r + 1) * k, s = l.x * 7 + l.y;
  for (let y = -h - 4 | 0; y <= h + 4; y++) for (let x = -w - 6 | 0; x <= w + 6; x++) {
    const n = fbm((l.x + x) / 6 + s, (l.y + y) / 6), d = Math.hypot(x / w, y / h) + (n - .5) * 1.1, e = Math.hypot((x + 1) / w, (y + 2) / h) + (n - .5) * 1.1; if (d > 1) continue;
    const c = fbm((l.x + x) / 5 + s + 30, (l.y + y) / 5 + 9), crack = Math.abs(c - .5) < (l.hp < .6 ? .045 : .02);
    R(g, d > .86 ? '#2a1b11' : crack ? '#33210f' : e > .95 ? '#94704a' : BAYER[((l.y + y) & 3) * 4 + ((l.x + x) & 3)] + n > .75 ? '#6b4b2e' : '#573c25', l.x + x, l.y + y, 1, 1);
  }
}
async function cleanLetter() {
  const TOOLS = [['brush', 'Soft brush: for anything loose. Papyrus frays if you go against its fibres.'], ['blade', 'Bone spatula: for hard lumps. It hates grit, and it scratches bare papyrus.'], ['swab', 'Damp swab: makes a stiff fold supple. Water and dirt make mud. Too much, and ink runs.'], ['press', 'Felt and frog: heavy, and very ugly. Flattens what is soft. Cracks what is dry. Crushes what is lumpy.']];
  const base = cached('papyrus', () => deskOf(papyrus)), dust = () => { const g = mk(); for (let y = LY - 2; y < LY + LH + 2; y++) for (let x = LX - 2; x < LX + LW + 2; x++) { const v = fbm(x / 15, y / 15) + BAYER[(y & 3) * 4 + (x & 3)] * .2; const ed = Math.min(x - LX, LX + LW - x, y - LY, LY + LH - y), off = (x - FA[0]) * (FB[1] - FA[1]) - (y - FA[1]) * (FB[0] - FA[0]) < 0; if (v > .4 && !off && ed > 1 + fbm(x / 7 + 90, y / 7) * 9) { g.fillStyle = v > .74 ? '#8a7350' : v > .58 ? '#776041' : '#655036'; g.fillRect(x, y, 1, 1); } } return g; };
  const LUMPS = [[150, 58], [232, 44], [318, 74], [190, 102], [142, 150], [250, 128]];
  let sand, scars, seen, swept, lumps, damp, flat1, marks, over, cross, scrape, wet, cool, held, lx, ly, note, noteT = 0, tool = 0; const cells = 62 * 39;
  const reset = () => { sand = dust(); scars = mk(); seen = new Uint8Array(cells); swept = damp = flat1 = over = cross = scrape = wet = cool = 0; marks = []; held = 0; lx = null; lumps = LUMPS.map(([x, y], i) => ({ x, y, r: 8 + i % 3, hp: 1 })); };
  reset(); const sandy = () => swept / cells < .6, lumpy = () => lumps.some(l => l.hp > 0), tell = s => { const p = $('hint').querySelector('p'); if (p) p.textContent = s; note = s; };
  const WHY = {
    fray: ['It’s fraying. The fibres run side to side.', 'Brush left and right, never up and down.', () => 0],
    grit: ['Grit under the blade. It’s cutting.', 'Put the spatula down and brush off the loose sand first.', () => 0],
    bare: ['That was papyrus, not mud.', 'Keep the spatula on the dark lumps, and lift it away as soon as one is gone.', () => 1],
    mud: ['Water on dirt. Now it’s mud, and it’s soaking in.', 'Dry work first: the brush for sand, then the spatula for lumps. Water comes later.', () => sandy() ? 0 : 1],
    ink: ['Water on the ink. It’s soot and gum, it simply leaves.', 'Only dampen the folded corner, at the bottom right.', () => 2],
    dirt: ['I’m pressing the dirt into it.', 'Sand and lumps have to come off before any weight goes on.', () => sandy() ? 0 : 1],
    crack: ['It cracked. Dry papyrus doesn’t bend.', 'Dampen the fold with the swab until it goes soft, then press.', () => 2]
  }, tally = {}; let show = null, ding = null;
  // The first slip of each kind is only a warning. After that it leaves a mark, and a button takes the mark away again. Nothing is ever lost.
  const undo = () => { const m = marks.pop(); if (!m) return; scars.clearRect(0, 0, W, H); scars.drawImage(m, 0, 0); sfx.brush(); tip(marks.length ? 'That one’s mended. There’s another.' : 'Good as old.', 'Mended. Carry on where you were.'); mend(); };
  const mend = () => { let b = $('mend'); if (!marks.length) return b?.remove(); if (!b) { b = document.createElement('button'); b.id = 'mend'; b.onclick = undo; $('hint').append(b); } b.textContent = marks.length > 1 ? `Mend a slip (${marks.length})` : 'Mend that slip'; };
  const hurt = (x, y, kind, id) => {
    if (cool > G.t || over) return; const [why, advice, next] = WHY[id]; held = 0; tally[id] = (tally[id] || 0) + 1; show = next(); cool = G.t + 1.6; if (tally[id] < 2) { sfx.snap(); return tip(advice); }
    const before = mk(); before.drawImage(scars.canvas, 0, 0); marks.push(before.canvas); G.shake = .15; sfx.tear(); tip(`${why} ${advice}`, advice + ' Nothing’s lost: the button mends it.'); mend(); const g = scars;
    if (kind === 'fray') for (let i = -4; i < 5; i++) { L(g, i % 2 ? '#8a6233' : '#e8cf98', x + i * 2, y - 7 + _h(i, x) * 5, x + i * 2 + 1, y + 6 - _h(x, i) * 5); }
    if (kind === 'cut') { L(g, '#f0dcae', x - 13, y + 3, x + 12, y - 4); L(g, '#4a3018', x - 13, y + 4, x + 12, y - 3); }
    if (kind === 'mud' || kind === 'run') for (let i = 0; i < 46; i++) { const a = i * 2.4, d = Math.sqrt(i) * 2; R(g, kind === 'mud' ? 'rgba(40,25,12,.8)' : 'rgba(44,28,30,.45)', x + Math.cos(a) * d, y + Math.sin(a) * d * (kind === 'run' ? 1.5 : .8), 2, 2); }
    if (kind === 'crack') { L(g, '#24170f', ...FA, FA[0] + 40, FA[1] - 32, 2); L(g, '#24170f', FA[0] + 34, FA[1] - 27, FA[0] + 26, FA[1] - 44); }
  };
  const done = (i, text) => { sfx.get(); ding = [i, G.t]; show = null; cool = G.t + 4; tip(text); }; // long enough to be read, even by somebody still rubbing
  const sweep = (x, y) => { const r = 11; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j) / r, X = x + i | 0, Y = y + j | 0; if (d < 1 && (d < .7 || BAYER[(Y & 3) * 4 + (X & 3)] + .5 > (d - .7) * 3.4)) sand.clearRect(X, Y, 1, 1); if (d < .9) { const cx = X - LX >> 2, cy = Y - LY >> 2; if (cx >= 0 && cy >= 0 && cx < 62 && cy < 39 && !seen[cy * 62 + cx]) { seen[cy * 62 + cx] = 1; swept++; if (!sandy() && !v.s1) { v.s1 = 1; sand.clearRect(0, 0, W, H); swept = cells; done(0, 'That’s all the loose sand. The brush is finished. But there’s mud, hard as brick.'); } } } } };
  const idle = i => { if (cool > G.t) return; cool = G.t + 2.5; held = 0; tip(['No sand left. The brush has done its job.', 'No mud left. The spatula has done its job.', 'It’s soft enough. The swab has done its job.'][i]); };
  const work = (x, y, dx, dy) => {
    if (over || flat1) return; const inside = x > LX && x < LX + LW && y > LY && y < LY + LH, dist = Math.hypot(dx, dy), k = TOOLS[tool][0], near = lumps.find(l => l.hp > 0 && Math.hypot(x - l.x, y - l.y) < l.r + 11); if (!inside) return;
    if (k === 'brush') { if (!sandy()) return idle(0); const n = Math.max(1, dist / 3 | 0); for (let i = 1; i <= n; i++) sweep(x - dx + dx * i / n, y - dy + dy * i / n); if (Math.random() < .3) sfx.brush(); cross = Math.max(0, cross + (Math.abs(dy) > Math.abs(dx) * 2 ? Math.abs(dy) : -Math.abs(dx) * .8)); if (cross > 170) { cross = 0; hurt(x, y, 'fray', 'fray'); } }
    if (k === 'blade') { if (!lumpy()) return idle(1); if (sandy()) { scrape += dist; if (scrape > 24) { scrape = 0; hurt(x, y, 'cut', 'grit'); } return; } if (near) { near.hp -= dist * .02 + .02; scrape = 0; if (Math.random() < .2) A.hiss(.05, 1800, .2); if (near.hp <= 0) { sfx.snap(); scrape = -120; if (!lumpy()) done(1, 'No more mud. The spatula is finished. But that corner is folded over, with writing under it.'); else tip(`${lumps.filter(l => l.hp > 0).length} to go.`, 'Lift off when a lump is gone, and go on to the next.'); } } else { scrape += dist; if (scrape > 150) { scrape = 0; hurt(x, y, 'cut', 'bare'); } } }
    if (k === 'swab') { if (damp >= 1) return idle(2); if (sandy() || lumpy()) { wet += dist + 1; if (wet > 24) { wet = 0; hurt(x, y, 'mud', 'mud'); } } else if (inFold(x, y)) { damp += dist * .008 + .012; if (Math.random() < .15) A.hiss(.06, 900, .1); if (damp >= 1) { damp = 1; held = 0; done(2, 'That’s it, it’s soft. The swab is finished. Now it wants something heavy.'); } } else { wet += dist; if (wet > 170) { wet = 0; hurt(x, y, 'run', 'ink'); } } }
  };
  const press = async (x, y) => {
    if (over || flat1) return; if (lumpy()) return hurt(x, y, sandy() ? 'cut' : 'mud', 'dirt'); if (!inFold(x, y)) return tip('That part is flat already. It’s the folded corner that needs the weight.');
    if (damp < 1) return hurt(x, y, 'crack', 'crack');
    flat1 = 1; held = 0; $('mend')?.remove(); sfx.latch(); A.hiss(.5, 500, .3); await wait(1100); over = 1; sfx.get(); await wait(900); sfx.bell(); await wait(120); sfx.tear(); G.shake = .4; for (let i = 0; i < 9; i++) { L(scars, '#24170f', 228 + i * 3, 88 + (i % 3) * 2 - i, 231 + i * 3, 88 + ((i + 1) % 3) * 2 - i); L(scars, '#f0dcae', 228 + i * 3, 90 + (i % 3) * 2 - i, 231 + i * 3, 90 + ((i + 1) % 3) * 2 - i); } await wait(900); v.end(Math.max(0, 5 - marks.length));
  };
  const v = {
    hint: 'A papyrus letter: sand, mud and a folded corner. Four tools, four jobs, one right order. Each tool gets a tick when its job is done.', kh: 'Keys: 1 to 4 choose, arrows move the tool, E presses.', cursor: 'none', mx: 230, my: 100,
    pick(i) { tool = i; if (i === show) show = null; wet = scrape = cross = 0; sfx.turn && A.hiss(.04, 1500, .3); tell(TOOLS[i][1]); },
    key(k) { const d = { left: [-8, 0], right: [8, 0], up: [0, -8], down: [0, 8] }[k]; if (TOOLS[+k - 1]) { v.pick(+k - 1); return true; } if (d) { v.mx = Math.max(LX - 6, Math.min(LX + LW + 6, v.mx + d[0])); v.my = Math.max(LY - 6, Math.min(LY + LH + 6, v.my + d[1])); if (tool === 0) work(v.mx, v.my, ...d); return true; } if (k === 'act') { tool === 3 ? press(v.mx, v.my) : work(v.mx, v.my, tool ? 8 : 0, 0); return true; } },
    down(x, y) { if (x < 92) { const i = (y - 14) / 44 | 0; if (y > 14 && i < 4) v.pick(i); return; } if (tool === 3) return void press(x, y); held = 1; lx = x; ly = y; work(x, y, 0, 0); },
    move(x, y, h) { if (!h || !held || lx == null) return; work(x, y, x - lx, y - ly); lx = x; ly = y; }, up() { held = 0; lx = null; cross *= .5; },
    draw(g, t) {
      g.drawImage(base, 0, 0);
      if (!flat1) { P(g, '#1d2a28', FA[0] - 1, FA[1] + 2, LX + LW + 4, LY + LH + 5, FB[0] + 4, FB[1] - 1); P(g, 'rgba(0,0,0,.35)', FA[0] - 3, FA[1] - 1, FB[0], FB[1] - 3, FC[0] - 4, FC[1] - 3); P(g, damp >= 1 ? '#96733f' : '#b08a4e', ...FA, ...FB, ...FC); for (let i = 1; i < 9; i++) { const k = i / 9; L(g, damp >= 1 ? '#876536' : '#9c7841', FA[0] + (FB[0] - FA[0]) * k, FA[1] + (FB[1] - FA[1]) * k, FC[0] + (FB[0] - FC[0]) * k, FC[1] + (FB[1] - FC[1]) * k); } L(g, '#e2c68c', ...FA, ...FB); if (damp > 0 && damp < 1) { g.globalAlpha = damp * .4; P(g, '#4a3a20', ...FA, ...FB, ...FC); g.globalAlpha = 1; } }
      g.drawImage(sand.canvas, 0, 0); g.drawImage(scars.canvas, 0, 0);
      for (const l of lumps) if (l.hp > 0) mud(g, l);
      const st = v.stage(), beat = Math.sin(t * 4) > -.3; if (st === 1 && beat) for (const l of lumps) if (l.hp > 0) for (let a = 0; a < 28; a++) R(g, '#ffdb7a', l.x + Math.cos(a / 28 * 6.283) * (l.r + 10), l.y + Math.sin(a / 28 * 6.283) * (l.r + 5), 1, 1); // what is still to do
      if (st > 1 && !flat1 && beat) for (const [a, b] of [[FA, FB], [FB, FC], [FC, FA]]) for (let i = 0; i < 24; i += 2) R(g, '#ffdb7a', a[0] + (b[0] - a[0]) * i / 24, a[1] + (b[1] - a[1]) * i / 24, 2, 2);
      R(g, '#15110f', 4, 10, 88, 184); for (let i = 0; i < 4; i++) { const y = 14 + i * 44; R(g, i === tool ? '#7d5a35' : '#2a201b', 7, y, 82, 41); R(g, i === tool ? '#4a3420' : '#382b24', 9, y + 2, 78, 37); if (i === show && Math.sin(t * 6) > -.2) { R(g, '#ffdb7a', 7, y, 82, 2); R(g, '#ffdb7a', 7, y + 39, 82, 2); R(g, '#ffdb7a', 7, y, 2, 41); R(g, '#ffdb7a', 87, y, 2, 41); } g.save(); g.beginPath(); g.rect(9, y + 2, 78, 37); g.clip(); toolArt[i](g, 28, y + 30); if (i < st || flat1) R(g, 'rgba(20,14,12,.55)', 9, y + 2, 78, 37); g.restore(); if (i < st || flat1) { const k = ding && ding[0] === i && t - ding[1] < 1.4 && Math.sin(t * 14) > 0 ? '#fff3bf' : '#8fbf6a'; for (const [c, w] of [['#15110f', 6], [k, 3]]) { L(g, c, 58, y + 21, 64, y + 28, w); L(g, c, 64, y + 28, 77, y + 12, w); } } if (G.kb) { g.fillStyle = '#d9c08c'; g.font = '10px Digits,"Pixelify Sans",monospace'; g.fillText(i + 1, 78, y + 12); } }
const pr = [Math.min(1, swept / cells / .6), 1 - lumps.reduce((n, l) => n + Math.max(0, l.hp), 0) / lumps.length, damp, flat1]; for (let i = 0; i < 4; i++) { R(g, '#15110f', 112 + i * 62, 198, 58, 9); R(g, '#3a2c22', 113 + i * 62, 199, 56, 7); R(g, i < st || flat1 ? '#8fbf6a' : '#c9a45c', 113 + i * 62, 199, 56 * (i > st ? 0 : pr[i]), 7); } // one bar for each job
      if (!over && v.mx > 92) toolArt[tool](g, v.mx, v.my);
    }
  };
  v.dbg = () => ({ marks: marks.length, swept: swept / cells, lumps: lumps.filter(l => l.hp > 0).length, damp }); v.fold = [(FA[0] + FB[0] + FC[0]) / 3, (FA[1] + FB[1] + FC[1]) / 3]; v.lumpAt = LUMPS;
  v.stage = () => sandy() ? 0 : lumpy() ? 1 : damp < 1 ? 2 : 3;
  v.hints = s => [
    ['Start with whatever is loose.', 'Loose means sand, and sand wants a brush. Papyrus fibres run from side to side.', 'Take the soft brush, the top tool. Drag it left and right over the sand, never up and down.'],
    ['Now for what is hard.', 'The dark lumps are dried mud. One of the tools is stiff enough to lift them.', 'Take the spatula, the second tool. Rub it over each dark lump, and stop as soon as the lump is gone.'],
    ['Now for what is stiff.', 'The bottom right corner is folded over and dry. It needs softening before it will move.', 'Take the damp swab, the third tool. Rub only the folded corner until it turns darker, then it’s done.'],
    ['It’s soft. Now flatten it.', 'Something heavy, on the fold.', 'Take the frog, the bottom tool, and press it once on the folded corner.']][s];
  v.solve = () => { if (over || flat1) return; sand.clearRect(0, 0, W, H); swept = cells; lumps.forEach(l => l.hp = 0); damp = 1; press(...v.fold); };
  return runView(v);
}
const bladeTool = (g, x, y) => { L(g, '#24150f', x + 3, y - 4, x + 36, y - 32, 5); L(g, '#e6dcc0', x + 3, y - 4, x + 36, y - 32, 3); P(g, '#f5eed8', x - 3, y + 2, x + 2, y - 7, x + 8, y - 5); };
const FROG = ['....cc......cc....', '...cwkc....cwkc...', '...cgggccccgggc...', '..cggggggggggggc..', '.cgglggggggggggdc.', '.cgkkkkkkkkkkkkdc.', '.cggyyyyyyyyyyddc.', 'cgdggyyyyyyyyddgdc', 'cggdcgyyyyyyddcgdc', '.cccccccccccccccc.'], FC4 = { c: '#1d2417', g: '#6f7a3a', l: '#a3ab58', d: '#4c5528', w: '#e2d9b0', k: '#1a1712', y: '#b39a5a' };
const frog = (g, x, y, k = 1) => FROG.forEach((r, j) => [...r].forEach((c, i) => { if (FC4[c]) R(g, FC4[c], x + (i - 9) * k, y + (j - 10) * k, k, k); }));
const pressTool = (g, x, y) => { R(g, '#5a2f35', x - 17, y - 1, 34, 5); frog(g, x, y, 2); };
const toolArt = [brushTool, bladeTool, swabTool, pressTool];
async function liftInk() {
  const under = cached('under', () => deskOf(underdrawing)), over = cached('torn', () => { const g = mk(); g.drawImage(cached('page', () => deskOf(manuscript)), 0, 0); rip(g); return g.canvas; });
  return scrub({ under, over, r: 13, area: [PX, PY, PW, PH], goal: .66, hint: 'There is a second skin under the tear. Work the swab outward from it.', tool: swabTool, sound: sfx.brush, onDone: async v => { v.hideTool = 1; for (let i = 0; i < 6; i++) { v.clear(.4 + i * .2); await wait(90); } v.clear(9); v.full = 1; A.tone(294, 2, 'triangle', .12, 0, 0, 1); A.tone(370, 2, 'triangle', .1, .2, 0, 1); await wait(500); await talk('adam', 'It’s a palimpsest. Somebody scraped this page and wrote over it.', 'adam', 'A lion. A door. Three wheels. And an alphabet with three letters ringed.', 'adam', 'The first, the middle and the last.', 'adam', 'Father, if this page hadn’t been torn, I would never have seen it. You knew that, didn’t you?'); v.end(1); } });
}

// ---- six shards of a clay seal --------------------------------------------
function sealArt() {
  const g = mk(140, 140); C(g, '#5a3a24', 70, 72, 66); C(g, '#a5794a', 70, 69, 66); C(g, '#c9a06a', 69, 68, 63); C(g, '#8f6239', 70, 70, 60); C(g, '#b58652', 70, 70, 58); C(g, '#7a5234', 70, 70, 41); C(g, '#a87a4a', 70, 70, 39);
  [...'יהודהליואי'].forEach((c, i) => { const a = -Math.PI / 2 - (i - 4.5) * .56, x = 70 + Math.cos(a) * 50, y = 70 + Math.sin(a) * 50; heb(g, c, x + 1, y, 15, '#d9b27c'); heb(g, c, x, y - 1, 15, '#4a2c1c'); });
  lion(g, 71, 71, 35, ['#5a3a24', '#5a3a24', '#5a3a24', '#5a3a24']); lion(g, 70, 70, 35, ['#7a5234', '#94683e', '#d9b27c', '#38221a']);
  const im = g.getImageData(0, 0, 140, 140); for (let i = 0; i < im.data.length; i += 4) { const n = (_h(i, 3) - .5) * 26; for (let k = 0; k < 3; k++) im.data[i + k] += n; } g.putImageData(im, 0, 0); return quantise(g, 16).canvas;
}
async function mendSeal() {
  const art = cached('sealart', sealArt), seeds = [[40, 34], [98, 30], [112, 82], [74, 72], [32, 92], [80, 118]], src = art.getContext('2d').getImageData(0, 0, 140, 140), masks = seeds.map(() => new ImageData(140, 140)), own = new Int8Array(19600).fill(-1);
  for (let y = 0; y < 140; y++) for (let x = 0; x < 140; x++) { const i = y * 140 + x; if (!src.data[i * 4 + 3]) continue; const X = x + (fbm(x / 9, y / 9) - .5) * 26, Y = y + (fbm(x / 9 + 50, y / 9) - .5) * 26; let b = 1e9; seeds.forEach((s, k) => { const d = Math.hypot(X - s[0], Y - s[1]); if (d < b) { b = d; own[i] = k; } }); }
  for (let y = 0; y < 140; y++) for (let x = 0; x < 140; x++) { const i = y * 140 + x, k = own[i]; if (k < 0) continue; const e = (x && own[i - 1] !== k) || (y && own[i - 140] !== k); for (let c = 0; c < 3; c++) masks[k].data[i * 4 + c] = src.data[i * 4 + c] * (e ? .62 : 1); masks[k].data[i * 4 + 3] = 255; }
  const CX = 192, CY = 106, home = [[52, 48, 1], [338, 52, 2], [50, 158, 3], [334, 160, 1], [72, 104, 2], [306, 104, 3]];
  const pcs = seeds.map((s, k) => { let x0 = 140, y0 = 140, x1 = 0, y1 = 0; for (let i = 0; i < 19600; i++) if (own[i] === k) { const x = i % 140, y = i / 140 | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const n = Math.max(x1 - x0, y1 - y0) + 3 & ~1, ox = (x0 + x1 - n) >> 1, oy = (y0 + y1 - n) >> 1, m = mk(140, 140); m.putImageData(masks[k], 0, 0); const rot = [0, 1, 2, 3].map(q => { const c = mk(n, n); c.translate(n / 2, n / 2); c.rotate(q * Math.PI / 2); c.drawImage(m.canvas, -n / 2 - ox, -n / 2 - oy); return c.canvas; }); return { k, n, rot, x: home[k][0], y: home[k][1], q: home[k][2], tx: CX - 70 + ox + n / 2, ty: CY - 70 + oy + n / 2, ok: 0 }; });
  const order = [...pcs]; let drag = null, moved = 0, sx, sy, dx, dy, done = 0, misses = 0; const where = p => ['top', 'middle', 'bottom'][p.ty < CY - 18 ? 0 : p.ty > CY + 18 ? 2 : 1] + ['-left', '', '-right'][p.tx < CX - 18 ? 0 : p.tx > CX + 18 ? 2 : 1];
  const advise = p => { if (p.ok || done) return; const far = Math.hypot(p.x - p.tx, p.y - p.ty); if (p.q % 4 && far < 18) return tip('That’s the right place, but the wrong way round. Tap it to turn it.'); if (p.q % 4 === 0 && far < 34) return tip('It’s the right way round, and nearly there. Move it a little.'); if (Math.hypot(p.x - CX, p.y - CY) > 72) return; misses++; tip(misses % 3 ? ['', p.q % 4 ? 'The edges don’t meet. Tap it to turn it, and look at the letters around the rim.' : 'It doesn’t sit there. Follow the letters around the rim, or the lines of the lion.', 'Not that spot. Match the broken edges, and the letters or the lines of the lion.'][misses % 3] : `Not there. I think this one belongs at the ${where(p)}.`); };
  const table = cached('sealtable', () => { const g = mk(); desk(g); C(g, '#121b1a', CX, CY, 69); C(g, '#1a2624', CX, CY, 67); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; R(g, '#6fa08a', CX + Math.cos(a) * 67, CY + Math.sin(a) * 67, 2, 2); } return quantise(g, 14).canvas; });
  const hit = (p, x, y) => { const X = x - p.x + p.n / 2 | 0, Y = y - p.y + p.n / 2 | 0; return X >= 0 && Y >= 0 && X < p.n && Y < p.n && p.rot[p.q].getContext('2d').getImageData(X, Y, 1, 1).data[3] > 0; };
  const settle = p => { if (p.q % 4 === 0 && Math.hypot(p.x - p.tx, p.y - p.ty) < 22) { p.x = p.tx; p.y = p.ty; p.ok = 1; p.lit = G.t; const n = pcs.filter(q => !q.ok).length; if (n) tip(`It fits. ${['', 'One', 'Two', 'Three', 'Four', 'Five'][n]} to go.`); order.splice(order.indexOf(p), 1); order.unshift(p); sfx.snap(); if (pcs.every(q => q.ok)) finish(); } };
  const finish = async () => { if (done) return; done = 1; pcs.forEach(p => Object.assign(p, { x: p.tx, y: p.ty, q: 0, ok: 1 })); await wait(300); v.whole = 1; sfx.get(); G.shake = .3; await wait(500); await talk('adam', 'A lion. Loew means lion. The rabbi’s own seal.', 'adam', 'Prague clay, late sixteenth century. And it’s warm.', 'adam', 'Why is it warm?'); v.end(1); };
  const v = {
    hint: 'Drag the shards into the ring. Tap a shard to turn it.', kh: 'Keys: 1 to 6 pick a shard, arrows move it, E turns it.',
    key(k) { if (done) return false; if (pcs[+k - 1]) { v.sel = pcs[+k - 1]; return true; } const p = v.sel, d = { left: [-5, 0], right: [5, 0], up: [0, -5], down: [0, 5] }[k]; if (!p || p.ok || !(d || k === 'act')) return false; if (d) { p.x = Math.max(10, Math.min(W - 10, p.x + d[0])); p.y = Math.max(10, Math.min(H - 10, p.y + d[1])); } else { p.q = (p.q + 1) % 4; sfx.turn(); } order.splice(order.indexOf(p), 1); order.push(p); settle(p); return true; }, hints: () => { const p = pcs.find(p => !p.ok) || pcs[0]; p.k; return ['Start with the rim. A shard with a curved edge belongs on the outside of the ring.', 'The lion’s face goes in the middle, right way up. Tap a shard until its lines run on into its neighbour’s.', `Try the shard ${p.x < CX ? 'on the left' : 'on the right'} that is lit up. It belongs at the ${where(p)}.`]; }, solve: () => finish(),
    down(x, y) { if (done) return; for (let i = order.length - 1; i >= 0; i--) if (!order[i].ok && hit(order[i], x, y)) { drag = order[i]; order.splice(i, 1); order.push(drag); moved = 0; sx = x; sy = y; dx = drag.x - x; dy = drag.y - y; return; } },
    move(x, y) { if (!drag) return; if (Math.hypot(x - sx, y - sy) > 3) moved = 1; if (moved) { drag.x = Math.round(Math.max(10, Math.min(W - 10, x + dx))); drag.y = Math.round(Math.max(10, Math.min(H - 10, y + dy))); } },
    up() { if (!drag) return; const p = drag; drag = null; if (!moved) { p.q = (p.q + 1) % 4; sfx.turn(); } settle(p); if (moved) advise(p); },
    draw(g, t) { g.drawImage(table, 0, 0); for (const p of order) { const u = p === drag ? 3 : 0; if (!p.ok) { g.globalAlpha = .35; g.filter = 'brightness(0)'; g.drawImage(p.rot[p.q], p.x - p.n / 2 + 2 + u, p.y - p.n / 2 + 3 + u); g.filter = 'none'; g.globalAlpha = 1; } g.drawImage(p.rot[p.q], Math.round(p.x - p.n / 2), Math.round(p.y - p.n / 2 - u)); if (p.lit && t - p.lit < .7) { g.globalAlpha = 1 - (t - p.lit) / .7; g.filter = 'brightness(1.9)'; g.drawImage(p.rot[p.q], p.x - p.n / 2, p.y - p.n / 2); g.filter = 'none'; g.globalAlpha = 1; } } if (v.sel && !v.sel.ok) { const p = v.sel; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { R(g, '#ffdb7a', p.x + a * p.n / 2 - (a > 0 ? 5 : 0), p.y + b * p.n / 2, 6, 1); R(g, '#ffdb7a', p.x + a * p.n / 2, p.y + b * p.n / 2 - (b > 0 ? 5 : 0), 1, 6); } } if (v.whole) { g.drawImage(art, CX - 70, CY - 70); g.globalAlpha = .12 + Math.sin(t * 2.4) * .1; C(g, '#cc6145', CX, CY, 66); g.globalAlpha = 1; } }
  };
  const H3 = v.hints; v.hints = () => { v.sel = pcs.find(p => !p.ok); return H3(); }; v.pcs = pcs; return runView(v);
}

// ---- the three wheels ------------------------------------------------------
async function openWheels() {
  const set = [...'לשאגמרת'], w = [{ x: 268, i: 4 }, { x: 192, i: 1 }, { x: 116, i: 2 }], want = ['א', 'מ', 'ת']; let glow = 0, done = 0, tries = 0, lock = 0, turns = 0; w.forEach(d => d.a = 0);
  const wall = cached('wheels', () => { const g = mk(); stones(g, 0, 0, W, H, ['#2c2624', '#6e5e50', '#76675a', '#645649'], 26, 6); C(g, '#2c2624', 192, 118, 164, 116); R(g, '#2c2624', 28, 118, 329, 98); C(g, '#7c6a5a', 192, 118, 160, 112); R(g, '#7c6a5a', 32, 118, 321, 98); C(g, '#3a302c', 192, 50, 37); C(g, '#94826e', 192, 49, 34); lion(g, 192, 49, 31, ['#7a5234', '#94683e', '#d9b27c', '#38221a']); for (const x of [268, 192, 116]) { C(g, '#2c2624', x, 140, 36); C(g, '#5c4e44', x, 140, 34); L(g, '#3a302c', x, 176, x + (x - 192) * .12, 216, 5); } for (let i = 0; i < 40; i++) L(g, '#6a5a4c', 40 + _h(i, 1) * 300, 90 + _h(i, 2) * 120, 44 + _h(i, 1) * 300, 93 + _h(i, 2) * 122); return quantise(g, 16).canvas; });
  const check = async () => {
    const s = w.map(d => set[d.i]).join(''); if (s === want.join('')) { done = 1; lock = 1; await wait(350); glow = 1; A.tone(146.8, 2.5, 'triangle', .2, 0, 0, 1); A.tone(185, 2.5, 'triangle', .15, .3, 0, 1); A.tone(220, 2.5, 'triangle', .15, .6, 0, 1); await wait(900); await say('adam', 'Aleph. Mem. Tav. Emet. Truth.'); v.end(1); }
    else if (s === 'תמא') { lock = 1; G.shake = .5; sfx.stone(); await say('adam', 'It moved, then settled. Right letters, wrong way round. Hebrew runs from the right.'); lock = 0; }
    else if (set[w[1].i] === 'מ' && set[w[2].i] === 'ת' && !tries++) { lock = 1; await say('adam', 'Mem, tav. On its own that spells “met”. Dead. I’d like that first letter in place, please.'); lock = 0; }
    else if (++turns % 5 === 0) tip(['It isn’t moving. Father ringed three letters: the first, the middle and the last.', 'The first letter is aleph, א. Hebrew starts on the right, so aleph goes on the right-hand wheel.', 'Aleph, mem, tav. That’s א on the right, מ in the middle, ת on the left.'][Math.min(2, turns / 5 - 1)]);
  };
  const page = PIC.page(); let out = 0; // his page stays in the satchel until the player takes it out
  const v = {
    hint: 'Three wheels, three letters. I’ve seen this door before, on Father’s page. Tap a wheel to turn it.', kh: 'Keys: left and right choose, E turns, P takes out the page.', sel: 0,
    show() { if (done) return; out = !out; sfx.brush(); $('cv').style.cursor = out ? 'pointer' : 'default'; if (out) tip('', 'Father’s page, from the parcel. Tap it to put it away.'); else tip('', 'Tap a wheel to turn it.'); },
    key(k) { if (k === 'p' || k === 'P' || out) { v.show(); return true; } if (k === 'left' || k === 'right') { v.sel = Math.max(0, Math.min(2, v.sel + (k === 'left' ? 1 : -1))); return true; } if (['act', 'up', 'down'].includes(k)) { v.down(w[v.sel].x, 140); return true; } }, hints: () => ['Father wrote: “Truth stands on three legs: the first, the middle and the last.” Take out his page and see which letters he ringed.', 'He means the alphabet. It starts at א, turns at מ and ends at ת. And Hebrew is read from the right.', 'Right-hand wheel א, middle wheel מ, left-hand wheel ת.'], solve() { if (lock || done) return; out = 0; w.forEach((d, i) => { d.i = set.indexOf(want[i]); d.a = 1; }); sfx.turn(); check(); }, buttons: [['Father’s page', () => v.show()], ['Step back', () => { if (!lock) v.end(0); }]],
    down(x, y) { if (out) return v.show(); if (lock || done) return; for (const d of w) if (Math.hypot(x - d.x, y - 140) < 37) { d.i = (d.i + 1) % set.length; d.a = 1; sfx.turn(); lock = 1; setTimeout(async () => { lock = 0; await check(); }, 260 / G.rate); return; } },
    draw(g, t) { if (out) return void g.drawImage(page, 0, 0); g.drawImage(wall, 0, 0); for (const d of w) { d.a = Math.max(0, d.a - .07); const o = d.a * .9; C(g, '#a08c76', d.x, 140, 30); C(g, '#8a7664', d.x, 141, 28); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i / 7) * Math.PI * 2 - o, X = d.x + Math.cos(a) * 26, Y = 140 + Math.sin(a) * 26; C(g, i ? '#5c4e44' : '#c9a45c', X, Y, 2); } heb(g, set[d.i], d.x, 139 - d.a * 6 | 0, 38, glow ? '#ffdb7a' : '#241c1a'); if (G.kb && w[v.sel] === d && !done) R(g, '#ffdb7a', d.x - 12, 180, 25, 2); if (glow) { g.globalAlpha = .16 + Math.sin(t * 5) * .08; C(g, '#eab043', d.x, 140, 34); g.globalAlpha = 1; } } }
  };
  v.w = w; return runView(v);
}

// ---- a worn year on a gravestone -----------------------------------------
// Hebrew letters are numbers. 1609 is 5369; the thousands are left off: 300 + 60 + 9.
async function carveYear() {
  const V = { 'ט': 9, 'ק': 100, 'נ': 50, 'ש': 300, 'ו': 6, 'ס': 60, 'ר': 200, 'י': 10 }, tray = Object.keys(V), slots = [], SX = [240, 192, 144], TX = i => 339 - i * 42; let sel = 0, lock = 0, glow = 0;
  const base = cached('yearstone', () => { const g = mk(); flat(g, '#20222a'); P(g, '#6a5c4c', 40, 216, 40, 34, 192, -14, 344, 34, 344, 216); P(g, '#a8937a', 46, 216, 46, 38, 192, -8, 338, 38, 338, 216); for (let i = 0; i < 260; i++) { const x = 48 + _h(i, 1) * 286, y = 10 + _h(i, 2) * 200; if (y > 40 - Math.min(x - 46, 338 - x) * .3) L(g, i % 3 ? '#9a866e' : '#b8a488', x, y, x + 5, y + _h(i, 3) * 3); }
    heb(g, 'נפטר ח״י אלול', 192, 36, 25, '#3a2e26'); heb(g, 'שנת', 192, 66, 22, '#3a2e26'); for (const x of SX) { R(g, '#6a5846', x - 19, 82, 38, 44); R(g, '#8a7660', x - 17, 85, 36, 41); } for (const c of [[80, 90], [306, 120], [70, 130]]) C(g, '#7c7f5a', c[0], c[1], 12, 6); R(g, '#1c1a20', 0, 160, W, 56); R(g, '#4a3a30', 0, 158, W, 3); return quantise(g).canvas; });
  let fails = 0; const sum = () => slots.reduce((a, c) => a + V[c], 0), GOAL = 369;
  const add = c => { if (lock || slots.length > 2 || slots.includes(c)) return; slots.push(c); sfx.snap(); if (sum() === GOAL) right(); else if (sum() > GOAL || slots.length === 3) wrong(); };
  const right = async () => { lock = 1; await wait(350); const moved = slots.join('') !== 'שסט'; slots.sort((a, b) => V[b] - V[a]); if (moved) { sfx.turn(); tip('Largest first, on the right. I’ll tidy that.'); await wait(1600); } glow = 1; sfx.get(); await wait(1100); v.end(1); };
  const wrong = async () => { lock = 1; await wait(500); const s = sum(), n = fails++; tip(s > GOAL ? `That’s ${s}. Too much. The year is 369.` : `That’s ${s}. ${GOAL - s} short of 369.`, ['Start with the biggest letter that still fits into 369.', '300 first. Then 69 is left to find with two letters.', 'ש is 300, ס is 60, ט is 9.'][Math.min(n, 2)]); sfx.brush(); await wait(1500); slots.length = 0; lock = 0; };
  const v = {
    hint: 'Every Hebrew letter is also a number. Choose three that add up to 369. Tap the stone to rub one out.', kh: 'Keys: arrows choose, E writes, Backspace rubs out.',
    hints: () => ['Each card shows a letter and what it is worth. Watch the running total on the stone, and bring it to 369.', 'Take 369 apart: hundreds, tens, ones. You need a 300, a 60 and a 9.', 'Tap ש (300), then ס (60), then ט (9).'],
    solve() { if (lock) return; lock = 1; slots.splice(0, 3, 'ש', 'ס', 'ט'); glow = 1; sfx.get(); setTimeout(() => v.end(1), 900 / G.rate); },
    key(k) { if (k === 'left' || k === 'right') { sel = (sel + (k === 'left' ? 1 : 7)) % 8; return true; } if (k === 'act') { add(tray[sel]); return true; } if (k === 'Backspace' || k === 'down') { if (!lock) slots.pop(); return true; } },
    down(x, y) { if (lock) return; if (y > 160) { const i = tray.findIndex((_, i) => Math.abs(x - TX(i)) < 20); if (i >= 0) { sel = i; add(tray[i]); } } else if (y > 80 && y < 128 && slots.length) { slots.pop(); sfx.brush(); } },
    draw(g) { g.drawImage(base, 0, 0); slots.forEach((c, i) => { heb(g, c, SX[i] + 1, 106, 38, '#d8c2a0'); heb(g, c, SX[i], 105, 38, glow ? '#ffb84a' : '#2c2420'); num(g, V[c], SX[i], 129, '#5a2622'); });
      const s = sum(); R(g, '#6a5846', 262, 134, 68, 21); num(g, s, 279, 141, s === GOAL ? '#ffdb7a' : '#e8d6b0'); R(g, '#a8937a', 296, 137, 1, 15); num(g, GOAL, 313, 141, '#ffdb7a');
      tray.forEach((c, i) => { const x = TX(i), used = slots.includes(c); R(g, G.kb && i === sel ? '#ffdb7a' : '#6a5846', x - 18, 166, 36, 45); R(g, used ? '#3a302a' : '#cdb692', x - 16, 168, 32, 41); if (!used) { heb(g, c, x, 181, 22, '#2c2420'); num(g, V[c], x, 198, '#7a2a2a'); } }); }
  }; v.slots = slots; v.tray = tray; v.TX = TX; return runView(v);
}

// ---- close-ups with lettering added on top ---------------------------------
const PIC = {
  yard: () => cached('picyard', () => { // 1590, from outside: a shut door and what light gets round it
    const g = mk(); g.drawImage(ART.s_gate, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = '#5a5872'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
    for (let y = 161; y < 206; y++) for (let x = 130; x < 260; x++) { const d = Math.hypot((x - 194) / (26 + (y - 161) * .8), (y - 161) / 40), k = (1 - d) * 5 + BAYER[(y & 3) * 4 + (x & 3)]; if (k > .5) R(g, `rgba(255,160,70,${Math.min(5, Math.round(k)) * .06})`, x, y, 1, 1); }
    R(g, '#c08424', 173, 161, 43, 2); R(g, '#ffdf9a', 176, 161, 37, 1); R(g, 'rgba(255,190,100,.55)', 194, 96, 1, 65); return g.canvas; }),
  page: () => cached('under', () => deskOf(underdrawing)),
  parcel: () => cached('picparcel', () => { const g = mk(); g.imageSmoothingEnabled = false; g.drawImage(ART.c_parcel, 0, 0, W, H); const t = (s, x, y, f, c) => { const m = mk(); m.font = f; m.fillText(s, x, y); const d = m.getImageData(0, 0, W, H).data; for (let i = 0; i < W * H; i++) if (d[i * 4 + 3] > 110) R(g, c, i % W, i / W | 0, 1, 1); }; const hand = 'italic 700 17px "Frank Ruhl Libre",serif'; t('Dr Adam Stone', 138, 92, hand, '#2a2440'); t('London', 150, 115, hand, '#2a2440'); t('Anglie', 164, 138, hand, '#2a2440'); const p = '400 10px Digits,"Pixelify Sans",monospace'; t('PRAHA', 188, 44, p, '#1c0f0c'); t('24.10.89', 182, 55, p, '#1c0f0c'); return g.canvas; })
};

// ---- passport control -------------------------------------------------------
function passportView() {
  const base = cached('pass', () => { const g = mk(), q = mk(); if (ART.c_guard?.width) g.drawImage(ART.c_guard, 0, 0); // the painted desk and guard, with a drawn passport on the counter
    P(q, 'rgba(0,0,0,.5)', 66, 62, 324, 62, 330, 206, 60, 206); P(q, '#141b30', 62, 56, 322, 56, 326, 200, 58, 200); P(q, '#b3ad93', 68, 58, 191, 58, 191, 194, 65, 194); P(q, '#a7a187', 193, 58, 316, 58, 319, 194, 193, 194); L(q, '#6d6a5a', 192, 58, 192, 196, 2);
    for (let y = 62; y < 192; y += 4) for (let x = 70; x < 315; x += 2) if (Math.abs(x - 192) > 3) R(q, '#9aa292', x, y + Math.sin(x / 9) * 3, 1, 1);
    for (let i = 0; i < 26; i++) R(q, `rgba(20,16,12,${.012 * i})`, 58, 118 + i * 4, 268, 4);
    R(q, '#5b5a54', 76, 68, 44, 54); R(q, '#4d5a64', 78, 70, 40, 50); C(q, '#a98567', 98, 94, 9, 12); P(q, '#1e1f2a', 82, 120, 86, 110, 98, 106, 110, 110, 114, 120); for (const [x, y] of [[90, 84], [95, 81], [101, 81], [106, 84], [89, 89], [107, 89]]) C(q, '#2a1712', x, y, 4); C(q, '#1c1a26', 94, 95, 3); C(q, '#1c1a26', 102, 95, 3); C(q, '#a98567', 94, 95, 2); C(q, '#a98567', 102, 95, 2); R(q, '#7a5a44', 96, 102, 5, 1);
    g.drawImage(q.canvas, 0, 34); return g.canvas; });
  const v = { hint: 'Passport control, Ruzyně airport, Prague.', stamp: 0, draw(g, t) {
    g.drawImage(base, 0, 0); g.save(); g.translate(0, 34); g.fillStyle = '#2a2f45'; g.font = '600 9px Digits,"Pixelify Sans",monospace'; g.fillText('BRITISH', 126, 76); g.font = '400 8px Digits,"Pixelify Sans",monospace'; ['STONE', 'ADAM', 'Restorer', 'LONDON'].forEach((s, i) => g.fillText(s, 126, 90 + i * 11));
    if (v.stamp) { const k = v.stamp; g.save(); g.translate(256, 118); g.rotate(-.14); g.strokeStyle = '#8a2a30'; g.lineWidth = 2; g.strokeRect(-40, -24, 80, 48); g.strokeRect(-36, -20, 72, 40); g.fillStyle = '#8a2a30'; g.textAlign = 'center'; g.font = '600 13px Digits,"Pixelify Sans",monospace'; g.fillText('ČSSR', 0, -6); g.font = '400 10px Digits,"Pixelify Sans",monospace'; g.fillText('9. 11. 1989', 0, 6); g.fillText('PRAHA', 0, 17); g.restore(); if (t - k < .25) { P(g, '#24150f', 214, 88, 300, 76, 306, 150, 222, 160); R(g, '#5a3a24', 246, 10, 24, 84); } } g.restore();
  } }; return v;
}

// ---- the false thumb: drag the lamp until the clay gives itself away --------------------------------------------------
// Each mark is real relief on the surface, so it only casts a shadow when the light comes across it.
const THUMB = (() => {
  const X0 = 78, Y0 = 44, w = 230, h = 122; let made;
  const marks = [
    { id: 'saw', x: 104, y: 104, r: 26, see: (dx, dy, d) => Math.max(0, Math.abs(dy) / d - .55) * 3.4 },
    { id: 'crack', x: 178, y: 104, r: 34, see: (dx, dy, d) => Math.max(0, Math.abs(dx) / d - .8) * 5.5 },
    { id: 'print', x: 226, y: 134, r: 20, see: (dx, dy, d) => Math.max(0, (d - 126) / 16) }];
  for (const m of marks) m.vis = (lx, ly) => { const dx = lx - m.x, dy = ly - m.y, d = Math.max(1, Math.hypot(dx, dy)); return Math.min(1, m.see(dx, dy, d)); };
  const half = x => x < 92 ? 0 : x < 236 ? 39 + Math.sin(x / 19) * 2.5 + (x - 92) * .045 : x < 296 ? 45.5 * Math.sqrt(Math.max(0, 1 - ((x - 236) / 60) ** 2)) : 0; // outline, from the broken end to the tip
  function build() {
    const base = new Float32Array(w * h), rel = marks.map(() => new Float32Array(w * h)), on = new Uint8Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = i + X0, y = j + Y0, k = j * w + i, dy = y - 104, H0 = half(x + (dy * .12)); if (Math.abs(dy) >= H0) continue; on[k] = 1;
      let z = 34 * Math.sqrt(1 - (dy / H0) ** 2); if (x < 124) z *= .55 + .45 * Math.min(1, (x - 90) / 30); if (x > 246) z *= Math.sqrt(Math.max(.05, 1 - ((x - 246) / 56) ** 2));
      z += fbm(x / 13, y / 13) * 3.2 + fbm(x / 4, y / 4) * .9;
      const nx = (x - 262) / 25, ny = (dy + 6) / 20, q = nx ** 4 + ny ** 4; if (q < 1) z += 2.4; else if (q < 1.5) z -= 1.6; // the nail
      for (const c of [209, 217]) z -= 1.1 * Math.exp(-(((x - c - dy * dy * .004) / 1.6) ** 2)) * (Math.abs(dy) < 30 ? 1 : 0); // the knuckle
      base[k] = z;
      if (x < 128) rel[0][k] = Math.sin(y * Math.PI / 2.5) * 1.3 * Math.min(1, (128 - x) / 8);
      if (x > 142 && x < 200) for (let c = 0; c < 5; c++) rel[1][k] -= 2.2 * Math.exp(-(((x - (150 + c * 11) - (noise(y / 5, c * 7) - .5) * 5) / 1) ** 2)) * (Math.abs(dy) < 27 ? 1 : 0);
      const a = (x - 226) / 17, b = (y - 134) / 12, e = Math.hypot(a, b); if (e < 1) rel[2][k] = Math.sin(e * 21 + Math.atan2(b, a) + (noise(x / 6, y / 6) - .5) * 5) * 1.05 * Math.min(1, (1 - e) * 5);
    }
    return made = { base, rel, on };
  }
  return { X0, Y0, w, h, marks, get: () => made || build(), hit(x, y) { const i = Math.round(x) - X0, j = Math.round(y) - Y0; return i >= 0 && j >= 0 && i < w && j < h && !!this.get().on[j * w + i]; } };
})();
function lightRelief(g, lx, ly, T) {
  const { base, rel, on } = T.get(), { X0, Y0, w, h, marks } = T, im = g.getImageData(X0, Y0, w, h), d = im.data, v = marks.map(m => m.vis(lx, ly) * 1.5), z = new Float32Array(w * h);
  for (let k = 0; k < z.length; k++) if (on[k]) { z[k] = base[k]; for (let n = 0; n < v.length; n++) z[k] += rel[n][k] * v[n]; }
  for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
    const k = j * w + i; if (!on[k]) continue; const x = i + X0, y = j + Y0, gx = (on[k + 1] ? z[k + 1] : z[k] - 3) - (on[k - 1] ? z[k - 1] : z[k] - 3), gy = (on[k + w] ? z[k + w] : z[k] - 3) - (on[k - w] ? z[k - w] : z[k] - 3);
    let nx = -gx / 2, ny = -gy / 2, nz = 1, n = Math.hypot(nx, ny, nz), Lx = lx - x, Ly = ly - y, Lz = 52 - z[k] * .5, l = Math.hypot(Lx, Ly, Lz); const lam = Math.max(0, (nx * Lx + ny * Ly + nz * Lz) / n / l), fall = Math.min(1.15, 118 / (l + 34));
    let s = .07 + lam * fall * 1.02 + BAYER[(y & 3) * 4 + (x & 3)] * .07; s = Math.max(0, Math.min(1, Math.round(s * 13) / 13));
    const q = k * 4; d[q] = 16 + 206 * s; d[q + 1] = 13 + 152 * s ** 1.12; d[q + 2] = 16 + 96 * s ** 1.35; d[q + 3] = 255;
  }
  g.putImageData(im, X0, Y0);
}
function lampHunt(T, NOTE, o) { // drag the lamp, point at what shows; o: hint, hints, at (where the lamp must stand), shadow, cv
  const bg = cached('velvet', () => { const g = mk(); R(g, '#0a090c', 0, 0, W, H); for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x++) if (_h(x, y) > .8) R(g, _h(y, x) > .5 ? '#0f0d12' : '#070609', x, y, 1, 1); return g.canvas; });
  const got = [], n0 = T.marks.length;
  const lamp = cached(o.cv, () => mk().canvas), lg = lamp.getContext('2d'); let sig = '', drag = 0, miss = 0, busy = 0, done;
  const point = async m => { if (busy || got.includes(m.id)) return; busy = 1; got.push(m.id); sfx.get(); tip(NOTE[m.id][0]); await wait(2600); if (done) return; tip(NOTE[m.id][1]); await wait(got.length === n0 ? 3000 : 900); busy = 0; if (got.length === n0 && !done) { done = 1; v.end(miss); } };
  const next = () => T.marks.find(m => !got.includes(m.id));
  const v = {
    hint: o.hint, kh: 'Keys: arrows move the lamp, E points at what you see.', lx: o.start?.[0] ?? 206, ly: o.start?.[1] ?? 34, got,
    stage: () => next()?.id,
    hints: s => o.hints[s],
    async solve() { if (done) return; done = 1; for (const m of T.marks) if (!got.includes(m.id)) { [v.lx, v.ly] = o.at[m.id]; got.push(m.id); sfx.get(); tip(NOTE[m.id].join(' ')); await wait(3200); } v.end(9); },
    key(k) { const D = { left: [-12, 0], right: [12, 0], up: [0, -12], down: [0, 12] }[k]; if (D) { v.lx = Math.max(8, Math.min(W - 8, v.lx + D[0])); v.ly = Math.max(8, Math.min(H - 8, v.ly + D[1])); return true; } if (k === 'act') { const m = T.marks.filter(m => !got.includes(m.id) && m.vis(v.lx, v.ly) > .5)[0]; if (m) point(m); else tip('Nothing shows in this light.'); return true; } },
    down(x, y) { if (done) return; if (!T.hit(x, y) || Math.hypot(x - v.lx, y - v.ly) < 12) { drag = 1; v.lx = x; v.ly = y; return; } if (busy) return;
      const m = T.marks.find(m => !got.includes(m.id) && Math.hypot(x - m.x, y - m.y) < m.r); if (m && m.vis(v.lx, v.ly) > .5) return point(m); miss++; sfx.snap(); tip(m && m.vis(v.lx, v.ly) > .12 ? 'There’s something there. I can’t swear to it in this light.' : 'Only clay, as far as this lamp can tell.'); },
    move(x, y, held) { if (drag && held && !done) { v.lx = Math.max(6, Math.min(W - 6, x)); v.ly = Math.max(6, Math.min(H - 6, y)); } }, up() { drag = 0; },
    draw(g, t) {
      const s = `${v.lx | 0},${v.ly | 0}`; if (s !== sig) { sig = s; lg.drawImage(bg, 0, 0); { const im = lg.getImageData(0, 0, W, H), d = im.data; for (let y = 0, q = 0; y < H; y++) for (let x = 0; x < W; x++, q += 4) { const r = Math.hypot(x - v.lx, y - v.ly), s = Math.max(0, Math.round((62 / (r + 34) - .28 + BAYER[(y & 3) * 4 + (x & 3)] * .16) * 9) / 9); d[q] += 92 * s; d[q + 1] += 62 * s; d[q + 2] += 34 * s; } lg.putImageData(im, 0, 0); } const dx = 192 - v.lx, dy = 104 - v.ly, n = Math.hypot(dx, dy) || 1, q = Math.min(20, n / 9); for (const [cx, cy, rx, ry] of o.shadow) C(lg, 'rgba(0,0,0,.55)', cx + dx / n * q, cy + dy / n * q, rx, ry); lightRelief(lg, v.lx, v.ly, T); }
      g.drawImage(lamp, 0, 0); const X = v.lx | 0, Y = v.ly | 0; C(g, '#4a3416', X, Y, 7); C(g, '#a8772c', X, Y, 6); C(g, '#ffe9a8', X, Y, 4); C(g, '#fffbe6', X, Y, 2); if (!drag && t % 1.6 < .8 && !got.length) for (const [a, b] of [[-11, 0], [11, 0], [0, -11], [0, 11]]) R(g, '#ffdb7a', X + a - 1, Y + b - 1, 2, 2);
      T.marks.forEach((m, i) => { const on = got.includes(m.id); R(g, '#3a302a', 12 + i * 15, 198, 11, 9); R(g, on ? '#eab043' : '#15110f', 13 + i * 15, 199, 9, 7); if (on) for (let a = 0; a < 26; a++) { const q = a / 26 * 6.283; R(g, '#ffdb7a', m.x + Math.cos(q) * m.r * .82, m.y + Math.sin(q) * m.r * .7, 1, 1); } });
    }
  };
  return runView(v);
}
const readThumb = () => lampHunt(THUMB, { saw: ['The break isn’t a break. Those lines are perfectly even.', 'It was cut, with a steel saw, by a machine.'], crack: ['Clay that dries for four centuries cracks any way it likes.', 'These are all the same. This dried in an afternoon, in an oven.'], print: ['A fingerprint, beside the nail. Pressed in, once, quite hard.', 'He was careful everywhere else.'] }, { cv: 'thumbCv', shadow: [[196, 104, 104, 44]], at: { saw: [104, 206], crack: [14, 104], print: [370, 134] },
  hint: 'Judith says it’s wrong in three places. Drag the lamp around the clay, then tap whatever shows.', hints: {
      saw: ['Light from above flattens everything. Hold the lamp low, under the broken end, on the left.', 'Some marks run sideways. Those only throw a shadow when the lamp is straight above or straight below them.', 'Drag the lamp to the bottom left corner, just below the broken end. Then tap the broken end.'],
      crack: ['Watch the middle of the thumb while you move the lamp from one side to the other.', 'These marks run up and down, so they need light from the left or the right.', 'Drag the lamp to the far left edge, halfway down. Then tap the middle of the thumb.'],
      print: ['One mark is so shallow that a near lamp drowns it. Take the light further off.', 'Look at the lower edge, just left of the nail, with the lamp as far away as it will go.', 'Drag the lamp to the far right edge. Then tap the lower edge of the thumb, just left of the nail.'] } });

// ---- the toe: wet clay ----------------------------------------------------
// The first letter wanted water last. Clay wants it first, and again, and never too much.
const MARKS = [[246, 88, 'מ'], [210, 88, 'ז'], [176, 88, 'ר'], [138, 88, 'ח'], [222, 136, 1], [192, 136, 1], [162, 136, 1]];
function clothTool(g, x, y) { P(g, '#1c2226', x - 13, y - 4, x - 2, y - 13, x + 14, y - 8, x + 13, y + 5, x + 1, y + 9, x - 11, y + 6); P(g, '#5d6a70', x - 11, y - 4, x - 2, y - 11, x + 12, y - 7, x + 11, y + 3, x, y + 7, x - 9, y + 4); L(g, '#8b999c', x - 8, y - 3, x + 1, y - 8); L(g, '#3b464b', x - 4, y + 4, x + 8, y - 3); for (const [i, j] of [[-6, 9], [3, 12], [8, 8]]) R(g, '#8fb4c4', x + i, y + j, 1, 2); }
function linenTool(g, x, y) { P(g, '#2a251d', x - 13, y - 9, x + 13, y - 9, x + 13, y + 8, x - 13, y + 8); P(g, '#b8ab8e', x - 12, y - 8, x + 12, y - 8, x + 12, y + 6, x - 12, y + 6); R(g, '#d8cdb0', x - 12, y - 8, 24, 2); R(g, '#8f8369', x - 12, y - 1, 24, 1); R(g, '#8f8369', x - 12, y + 6, 25, 1); }
function pointTool(g, x, y) { P(g, '#24150f', x - 1, y + 2, x + 3, y - 5, x + 27, y - 24, x + 31, y - 20, x + 6, y - 2); P(g, '#8f6239', x, y, x + 4, y - 5, x + 27, y - 22, x + 29, y - 20, x + 5, y - 3); L(g, '#cfa96e', x + 4, y - 5, x + 26, y - 22); }
async function wetClay() {
  const TOOLS = [['Wet cloth: gives the clay water.', clothTool], ['Dry linen: takes water away.', linenTool], ['Wooden point: lifts packed earth out of a mark, if the clay is right.', pointTool]], LO = .34, HI = .74;
  let plugs, m, scars, health, cool = 0, over = 0, tool = 0, held = 0, lx, ly, tries = 0, drops = [];
  const reset = () => { plugs = MARKS.map(([x, y]) => ({ x, y, r: 9, hp: 1 })); m = .16; scars = mk(); health = 5; held = 0; }; reset();
  const left = () => plugs.filter(p => p.hp > 0), inClay = (x, y) => ((x - 186) / 112) ** 2 + ((y - 101) / 84) ** 2 < 1, tell = s => { const p = $('hint').querySelector('p'); if (p) p.textContent = s; };
  const hurt = async (x, y, dry) => {
    if (cool > G.t || over) return; cool = G.t + 1.3; held = 0; health--; G.shake = .25; sfx.tear();
    if (dry) { L(scars, '#0e0908', x - 11, y + 5, x - 2, y - 1); L(scars, '#0e0908', x - 2, y - 1, x + 4, y + 2); L(scars, '#0e0908', x + 4, y + 2, x + 13, y - 6); L(scars, '#8a6a50', x - 11, y + 6, x - 2, y); } else for (let i = 0; i < 40; i++) { const a = i * 2.4, d = Math.sqrt(i) * 2; R(scars, i % 3 ? 'rgba(30,19,14,.7)' : 'rgba(104,76,56,.6)', x + Math.cos(a) * d * 1.5, y + Math.sin(a) * d * .7, 3, 1); }
    tip(dry ? 'It cracked. It’s gone pale, and pale clay breaks. Water first.' : 'It smeared. Too wet, it moves like butter. Take some water off with the linen.');
    if (health <= 0) { over = 1; tries++; await wait(500); await talk('adam', 'Stop. Cover it.', 'adam', 'It lasted four hundred years until I offered to help.'); await fade(1, 400); reset(); over = 0; await fade(0, 400); tip('Watch the colour. Dark brown, neither pale nor shining. That’s when the point goes in.'); }
  };
  const work = (x, y, dist) => {
    if (over || !inClay(x, y)) return; const k = dist * .0011 + .004;
    if (tool === 0) { const was = m; m = Math.min(1, m + k * 1.5); if (Math.random() < .2) A.hiss(.06, 900, .1); if (Math.random() < .3) drops.push([x + Math.random() * 16 - 8, y + Math.random() * 10 - 5, G.t]); if (was < LO && m >= LO) tell('There. It’s gone dark and soft. The point will go in now.'); if (was < HI && m >= HI) tell('It’s shining. That’s too much water. Linen.'); return; }
    if (tool === 1) { m = Math.max(0, m - k * 1.5); if (Math.random() < .2) A.hiss(.05, 1700, .1); return; }
    const p = left().find(p => Math.hypot(x - p.x, y - p.y) < 17); if (!p) return; if (m < LO) return hurt(x, y, 1); if (m > HI) return hurt(x, y, 0);
    p.hp -= dist * .012 + .03; m = Math.max(0, m - dist * .0004); if (Math.random() < .2) A.hiss(.05, 1300, .2); if (p.hp <= 0) { sfx.snap(); if (left().length === 4) tell('Letters. Pressed in while it was soft. Mind the water.'); if (!left().length) finish(); }
  };
  const finish = async () => { if (over) return; over = 1; held = 0; sfx.get(); await wait(1700); v.end(health); };
  const v = {
    hint: 'Earth is packed into the marks. Pale clay cracks, shining clay smears. Keep it between the two.', kh: 'Keys: 1 to 3 choose, arrows move, E uses.', cursor: 'none', mx: 230, my: 110, last: G.t,
    pick(i) { tool = i; A.hiss(.04, 1500, .3); tell(TOOLS[i][0]); },
    key(k) { const d = { left: [-9, 0], right: [9, 0], up: [0, -9], down: [0, 9] }[k]; if (TOOLS[+k - 1]) { v.pick(+k - 1); return true; } if (d) { v.mx = Math.max(96, Math.min(300, v.mx + d[0])); v.my = Math.max(30, Math.min(186, v.my + d[1])); return true; } if (k === 'act') { work(v.mx, v.my, 14); return true; } },
    down(x, y) { if (x < 78) { const i = (y - 14) / 50 | 0; if (y > 14 && i < 3) v.pick(i); return; } held = 1; lx = x; ly = y; work(x, y, 0); }, move(x, y, h) { if (!h || !held) return; work(x, y, Math.hypot(x - lx, y - ly)); lx = x; ly = y; }, up() { held = 0; },
    draw(g, t) {
      const dt = Math.min(.1, t - v.last); v.last = t; if (!over && !$('notes').open) { const was = m; m = Math.max(0, m - dt * .011 * Math.min(2, G.rate)); if (was >= LO && m < LO && left().length) tell('It’s going pale. It needs water before anything else.'); }
      g.drawImage(clayArt(Math.round(m * 8) / 8), 0, 0);
      MARKS.forEach(([x, y, c]) => { if (c === 1) { R(g, '#120b09', x - 3, y - 12, 6, 25); R(g, '#7a5a44', x + 3, y - 11, 1, 25); } else { heb(g, c, x + 1, y + 1, 34, '#7a5a44'); heb(g, c, x, y, 34, '#120b09'); } });
      for (const p of plugs) if (p.hp > 0) mud(g, p); g.drawImage(scars.canvas, 0, 0);
      drops = drops.filter(d => t - d[2] < .8); for (const d of drops) R(g, '#a9c4cc', d[0], d[1], 2, 1);
      R(g, '#15110f', 4, 10, 74, 158); TOOLS.forEach(([, art], i) => { const y = 14 + i * 50; R(g, i === tool ? '#7d5a35' : '#2a201b', 7, y, 68, 46); R(g, i === tool ? '#4a3420' : '#382b24', 9, y + 2, 64, 42); g.save(); g.beginPath(); g.rect(9, y + 2, 64, 42); g.clip(); art(g, i === 2 ? 28 : 40, y + (i === 2 ? 34 : 24)); g.restore(); if (G.kb) { g.fillStyle = '#d9c08c'; g.font = '10px Digits,"Pixelify Sans",monospace'; g.fillText(i + 1, 63, y + 12); } });
      R(g, '#15110f', 346, 24, 18, 164); for (let y = 0; y < 160; y++) { const k = 1 - y / 160; R(g, k > HI ? '#38505c' : k < LO ? '#8d7a66' : '#6b4229', 348, 26 + y, 14, 1); } const y = 26 + 160 * (1 - m) | 0; R(g, '#15110f', 343, y - 2, 24, 5); R(g, '#f3dfae', 344, y - 1, 22, 3);
      for (let i = 0; i < 5; i++) { R(g, '#15110f', 157 + i * 15, 200, 12, 8); R(g, i < health ? '#c9a45c' : '#5e2430', 158 + i * 15, 201, 10, 6); }
      if (!over && v.mx > 78) TOOLS[tool][1](g, v.mx, v.my);
    }
  };
  v.dbg = () => ({ m, health, left: left().length, tries }); v.stage = () => m < LO ? 0 : m > HI ? 1 : 2;
  v.hints = s => [
    ['Look at the colour. It’s far too pale to touch.', 'Dry clay cracks. It has to drink before you work on it.', 'Take the wet cloth, the top tool. Rub the clay until the marker on the right is in the brown band.'],
    ['It’s shining like a fish.', 'Too wet, and the marks will smear. Something dry would help.', 'Take the linen, the middle tool. Rub until the marker on the right drops into the brown band.'],
    ['It’s right. Now, quickly but not hastily.', 'The dark plugs are packed earth. The wooden point lifts them out.', 'Take the point, the bottom tool. Rub each dark plug until it’s gone. When the clay goes pale, give it water again.']][s];
  v.solve = () => { if (over) return; m = .55; plugs.forEach(p => p.hp = 0); finish(); };
  return runView(v);
}
const clayArt = m => cached('clay' + m, () => { // paler when dry, darker and glossier when wet
  const g = mk(); g.drawImage(ART.s_clay, 0, 0); const im = g.getImageData(0, 0, W, H), d = im.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const e = ((x - 184) / 116) ** 2 + ((y - 101) / 88) ** 2; if (e > 1) continue; const i = (y * W + x) * 4, b = BAYER[(y & 3) * 4 + (x & 3)] * .25, w = Math.max(0, Math.min(1, (1 - e) * 5)), r = d[i] * (1 + .14 * w), gg = d[i + 1], bl = d[i + 2] * (1 - .16 * w); const L0 = (r + gg + bl) / 3, dry = Math.max(0, .5 - m + b * .4) * 1.6 * w, wet = Math.max(0, m - .5 + b * .4) * 1.6 * w, hi = wet && L0 > 96 ? (L0 - 96) * 2.6 * wet : 0; const f = 1 + dry * .75 - wet * .56; d[i] = r * f + dry * 20 + hi; d[i + 1] = gg * f + dry * 20 + hi * 1.1; d[i + 2] = bl * f + dry * 18 + hi * 1.2; }
  g.putImageData(im, 0, 0); return g.canvas;
});

