// Chapter eight: the village that isn't there. Loaded after story.js; brings its own notes, rooms, people, puzzles and scenes.
Object.assign(WHO, { ester: ['Ester', '#b8c4d8'], natan: ['Natan', '#e8d08c'], hirsch: ['Hirsch', '#d8b090'], feivel: ['Feivel', '#b8c8a0'], stranger: ['The woman', '#b8c4d8'] });
Object.assign(VOICE, { ester: 210, stranger: 210, natan: 190, hirsch: 88, feivel: 128 });
Object.assign(TINT, { strip: '#b8b4b0', village: '#a8b0cc' });
Object.assign(NOTES, {
  holyhill: ['Holy Hill', 'History', 'The white chapel above Mikulov is Saint Sebastian’s, begun in 1623 in thanks for the end of a plague. It can be seen from far across the vineyards, and pilgrims still climb to it every September.'],
  hiding: ['A year under the ground', 'History', 'In western Ukraine a group of Jewish families, 38 people at the end, hid from the Germans in two caves for well over a year. Accounts differ on the number of days. Esther Stermer, who held them together, wrote about it afterwards. A village that stayed hidden until 1989 is our invention.'],
  votes: ['Matches yes, radio no', 'History', 'The nearest real thing to this slate is probably among the Amish in America. Each church district is its own authority. It weighs new things one at a time, asks what they would do to the community, and affirms its rules twice a year.'],
  knocking: ['Talking through walls', 'History', 'Prisoners in many countries have spoken by knocking. The best known code puts the alphabet in a square and knocks the row and the column; revolutionaries used one in the Tsar’s prisons, and American prisoners of war used one in Vietnam. Natan’s way, with Hebrew letters as numbers, is ours.']
});


// ---- three marks and one place to stand ------------------------------------------
function threeMarks() {
  const RIGHT = 212, DECOY = 66, SX = 236; let cam = 128, lx = null, done = 0, moved = 0, smoke = 0;
  const at = (p, home = RIGHT, sx = SX) => sx - (cam - home) * p;
  const T = [ // the further away a thing is, the less it moves
    { id: 'tower', p: .2, x: () => at(.2, 150, 96), draw(g, x) { R(g, '#1c2026', x - 5, 60, 11, 8); R(g, '#343a40', x - 5, 60, 11, 2); R(g, '#8a8468', x - 3, 63, 7, 2); for (const d of [-5, 5]) L(g, '#1c2026', x + d * .8, 68, x + d * 1.3, 98); for (const y of [74, 82, 90]) L(g, '#1c2026', x - 6, y, x + 6, y + 6); } },
    { id: 'chapel', p: .12, x: () => at(.12), draw(g, x) { R(g, '#a9a898', x - 6, 53, 13, 13); R(g, '#d2cfba', x - 6, 53, 6, 13); P(g, '#40302e', x - 8, 53, x, 45, x + 8, 53); R(g, '#d2cfba', x - 2, 40, 5, 7); P(g, '#40302e', x - 3, 40, x, 33, x + 4, 40); R(g, '#2a2628', x - 1, 60, 3, 6); } },
    { id: 'poplar', p: .55, x: () => { const c = SX - (DECOY - RIGHT) * .12; return c - (cam - DECOY) * .55; }, draw(g, x) { L(g, '#17140f', x, 128, x, 70, 3); for (let i = 0; i < 17; i++) { const y = 122 - i * 3.6, w = 7 * Math.sin((i + 2) / 19 * Math.PI); L(g, '#1f1b14', x, y, x - w, y - 9); L(g, '#2b2519', x, y, x + w, y - 9); } } },
    { id: 'oak', p: .55, x: () => at(.55), draw(g, x) { const r = rng(12), b = (X, Y, a, l, w) => { if (l < 4) return; const x2 = X + Math.cos(a) * l, y2 = Y + Math.sin(a) * l; L(g, '#17120d', X, Y, x2, y2, w); if (w > 2) L(g, '#3b2f20', X - w / 2 + 1, Y, x2 - w / 2 + 1, y2); b(x2, y2, a - .42 - r() * .3, l * .74, Math.max(1, w - 2)); b(x2, y2, a + .42 + r() * .3, l * .74, Math.max(1, w - 2)); }; P(g, '#17120d', x - 8, 133, x - 4, 114, x + 5, 114, x + 9, 133); b(x, 116, -1.57, 17, 8); } },
    { id: 'heap', p: 1.5, x: () => { const c = SX - (DECOY - RIGHT) * .12; return c - (cam - DECOY) * 1.5; }, draw(g, x) { for (const [a, b, w] of [[-13, 178, 12], [2, 180, 14], [-6, 170, 12], [6, 171, 9], [-1, 163, 9]]) { C(g, '#15130f', x + a, b, w * .75, 6); C(g, '#6b6455', x + a - 1, b - 1, w * .65, 4); C(g, '#8d8570', x + a - 2, b - 2, w * .35, 1); } } },
    { id: 'stone', p: 1.5, x: () => at(1.5), draw(g, x) { C(g, 'rgba(0,0,0,.5)', x + 2, 184, 16, 4); P(g, '#12110f', x - 11, 185, x - 10, 142, x - 5, 136, x + 7, 136, x + 11, 142, x + 12, 185); P(g, '#7d7767', x - 9, 183, x - 8, 143, x - 4, 138, x + 6, 138, x + 9, 143, x + 10, 183); P(g, '#a9a289', x - 9, 183, x - 8, 143, x - 4, 138, x - 2, 138, x - 4, 183); num(g, 40, x + 2, 152, '#5e2430', 1); L(g, '#4c483d', x - 1, 170, x + 5, 178); } }];
  const X = id => T.find(o => o.id === id).x(), off = () => Math.max(Math.abs(X('oak') - X('chapel')), Math.abs(X('stone') - X('chapel')) * .7);
  const sight = async () => {
    if (done) return; if (off() < 5) return win(); const near = (a, b, d = 9) => Math.abs(X(a) - X(b)) < d; sfx.snap();
    if (near('poplar', 'chapel') && near('heap', 'chapel', 14)) return tip('Three things in a row. But that’s a poplar, and that’s only a heap of rubble. The report said an oak and a boundary stone.');
    if (near('oak', 'chapel')) return tip('The oak stands under the chapel. The stone isn’t there yet.', `The oak and the chapel agree. Now the stone. It moves fastest, because it’s nearest. Go a little ${cam < RIGHT ? 'to the right' : 'to the left'}.`);
    tip('They don’t line up from here.', 'Walk until the stone, the oak and the chapel stand one above the other.');
  };
  const win = async () => { done = 1; sfx.get(); for (let i = 0; i < 20; i++) { cam += (RIGHT - cam) * .3; await wait(30); } cam = RIGHT; await wait(500); tip('There.', ''); smoke = G.t; await wait(3800); v.end(); };
  const step = d => { if (!done) cam = Math.max(0, Math.min(300, cam + d)); };
  const v = {
    hint: 'Page forty gave three marks: the chapel, the oak, the boundary stone. Drag to walk along the track. When they stand in one line, look along it.', kh: 'Keys: left and right walk, E looks.', cursor: 'ew-resize',
    buttons: [['Look along the line', () => sight()]], get cam() { return cam; }, off,
    hints: () => ['Near things slide past quickly and far things hardly move. So there’s only one place where all three agree.', 'It’s the broad bare oak, not the thin poplar, and the standing stone with a number on it, not the heap.', `Go ${cam < RIGHT ? 'right' : 'left'} until the boundary stone stands under the oak, and the oak under the white chapel. Then press “Look along the line”.`],
    key(k) { if (k === 'left' || k === 'right') { step(k === 'left' ? -4 : 4); return true; } if (k === 'act') { sight(); return true; } },
    down(x) { lx = x; moved = 0; }, move(x, y, h) { if (!h || lx == null) return; step((lx - x) * .62); moved += Math.abs(x - lx); lx = x; }, up() { if (lx != null && moved < 3 && off() < 5) sight(); lx = null; },
    draw(g, t) {
      R(g, '#1b2024', 0, 0, W, H); if (ART.r_hillsky.width) g.drawImage(ART.r_hillsky, 0, -4);
      const ridge = (p, y0, amp, sc, seed, c, c2, y1) => { const o = cam * p; for (let x = 0; x < W; x++) { const y = y0 - fbm((x + o) / sc + seed, seed) * amp | 0; R(g, c, x, y, 1, y1 - y); if (_h(x + (o | 0), 3) > .4) R(g, c2, x, y, 1, 1); for (let j = 0; j < 3; j++) { const q = y + 3 + _h(x + (o | 0), j) * (y1 - y) | 0; R(g, c2, x, q, 1, 1); } } };
      ridge(.05, 92, 26, 60, 3, '#2a3036', '#343b40', 134); // the smoke comes up from behind the hill
      if (smoke) for (let i = 0; i < 46; i++) { const k = (i / 46 + (t - smoke) * .05) % 1, a = Math.min(1, (t - smoke) / 2.4); if (k > a) continue; const x = SX - 26 + Math.sin(k * 7 + t * .6) * (2 + k * 9) + k * 16, y = 88 - k * 66; C(g, `rgba(196,196,190,${.34 * (1 - k)})`, x, y, 1 + k * 5); }
      { const x = X('chapel'); for (let i = -90; i < 91; i++) { const y = 66 + (Math.abs(i) / 90) ** 1.5 * 44 | 0; R(g, '#2f3128', x + i, y, 1, 134 - y); if (_h(i, 5) > .6) R(g, '#454431', x + i, y, 1, 1); if (_h(i, 6) > .9) R(g, '#6d6a5c', x + i, y + 5 + _h(i, 7) * 9, 2, 1); } }
      T[0].draw(g, X('tower') | 0); T[1].draw(g, X('chapel') | 0);
      ridge(.3, 122, 22, 46, 8, '#302e21', '#494430', 140); T[2].draw(g, X('poplar') | 0); T[3].draw(g, X('oak') | 0);
      for (let y = 131; y < H; y++) { const p = .55 + (y - 131) / 62, o = cam * p | 0, road = y > 187, far = (y - 131) / 57; for (let x = 0; x < W; x += 2) { const u = x + o, n = fbm(u / (road ? 26 : 5 + far * 5), y / (road ? 3 : 1.6 + far)) + BAYER[(y & 3) * 4 + (x >> 1 & 3)] * .12; R(g, road ? (y > 194 && y < 203 && n > .56 ? '#5b6266' : n > .58 ? '#3a3229' : n > .42 ? '#2b251f' : '#1e1a17') : n > .68 ? '#7d6a3d' : n > .54 ? '#5e4f2e' : n > .4 ? '#453a24' : '#2f291b', x, y, 2, 1); } }
      T[4].draw(g, X('heap') | 0); T[5].draw(g, X('stone') | 0);
      if (off() < 5 && !done && Math.sin(t * 6) > -.3) for (const [y0, y1] of [[68, 82], [134, 135]]) L(g, '#ffdb7a', SX, y0, SX, y1);
    }
  };
  v.solve = win; return runView(v);
}

// ---- three cloths: warm the wax, then lift it -------------------------------------
const CLOTHS = [
  { year: 'תשכ״ה', n: 3, c: ['#b8ab88', '#9c8f6c', '#d2c7a4', '#6e6348'], say: ['Tav, shin, kaf, he. The Jewish year 5725.', 'The autumn after Father came.'] },
  { year: 'תש״ו', n: 2, c: ['#8f8a7c', '#77725f', '#aaa594', '#504c40'], say: ['Tav, shin, vav. 5706. The winter of 1945.', 'This cloth has been a shirt.'] },
  { year: 'שנ״א', n: 2, c: ['#8a6a44', '#6d5234', '#a88a5c', '#443220'], say: ['Shin, nun, aleph. 351, and everyone knew which five thousand.', 'Fifteen ninety. This is the first cloth. Somebody tied it in a hurry.'] }];
function unwrap() {
  let layer = 0, beads, tool = 0, held = 0, cool = 0, slips = 0, open = 0, over = 0, show = null, warm = null, told = 0; const LO = .5, HI = 1, CX = 226, CY = 100;
  const deal = () => { const { n } = CLOTHS[layer]; beads = Array.from({ length: n }, (_, i) => { const a = (i - (n - 1) / 2) * (.95 / Math.max(1, n - 1)) * 2; return { x: CX - 6 + Math.sin(a) * (92 - layer * 12), y: CY + 26 - layer * 3 + Math.cos(a) * 18 - 10, h: 0, hp: 1 }; }); }; deal();
  const soft = b => b.h >= LO, left = () => beads.filter(b => b.hp > 0), near = (x, y) => left().map(b => [Math.hypot(b.x - x, b.y - y), b]).sort((a, b) => a[0] - b[0])[0];
  const slip = (id, text) => { if (cool > G.t) return; cool = G.t + 2; held = 0; slips++; show = id === 'cold' ? 0 : 1; sfx.snap(); tip(text); };
  const peel = async () => { over = 1; held = 0; sfx.get(); open = G.t; const c = CLOTHS[layer]; tip(c.say[0]); await wait(2800); if (v.gone || v.solving) return; tip(c.say[1]); await wait(2600); if (v.gone || v.solving) return; if (++layer >= CLOTHS.length) { layer = 3; await wait(500); v.gone = 1; return v.end(slips); } deal(); open = 0; over = 0; tip(layer === 1 ? 'There’s another underneath. Older.' : 'And another. This one is very old.'); };
  const use = (x, y, dt) => {
    if (over) return; const n = near(x, y); if (!n || n[0] > 24) return; const b = n[1];
    if (tool === 0) { b.h += dt; if (b.h > HI + .75) { b.h = .8; slip('hot', 'It’s smoking. Take the flame away as soon as the wax shines.'); } }
    else if (soft(b)) { b.hp -= dt * 2.4; if (b.hp <= 0) { sfx.snap(); if (!left().length) peel(); } } else slip('cold', 'It’s set hard. If I pull now, the cloth tears. Warm it first.');
  };
  const v = {
    hint: 'Three cloths, one over the other, each sealed with wax. Tap a seal to warm it with the candle. When it shines, take the bone knife and tap it again before it sets.', kh: 'Keys: 1 and 2 choose, arrows go from seal to seal, E works.', cursor: 'none', mx: 226, my: 150, get beads() { return beads; }, get layer() { return layer; }, get tool() { return tool; }, slips: () => slips,
    pick(i) { tool = i; if (i) warm = null; if (show === i) show = null; A.hiss(.04, 1500, .3); }, stage: () => over ? 2 : left().some(soft) ? 1 : 0,
    hints: s => [['Wax is brittle when it’s cold.', 'The candle first. Tap one of the pale seals along the edge of the cloth.', 'Take the candle, the top tool. Tap a seal and wait until it turns gold and shines.'], ['It’s soft. It won’t stay soft.', 'The bone knife lifts warm wax. Be quick, and don’t warm more than two at once.', 'Take the knife, the bottom tool, and touch a shining seal with it.'], ['Wait a moment.', 'Read the cloth.', 'It opens by itself.']][s],
    key(k) { if (k === '1' || k === '2') { v.pick(+k - 1); return true; } const a = left().sort((p, q) => p.x - q.x); if (k === 'left' || k === 'right') { if (!a.length) return true; const i = a.indexOf(near(v.mx, v.my)?.[1]), b = a[Math.max(0, Math.min(a.length - 1, i + (k === 'left' ? -1 : 1)))]; v.mx = b.x; v.my = b.y; return true; } if (k === 'up' || k === 'down') { v.pick(k === 'up' ? 0 : 1); return true; } if (k === 'act') { const b = near(v.mx, v.my)?.[1]; if (b) { v.mx = b.x; v.my = b.y; } use(v.mx, v.my, .22); return true; } },
    down(x, y) { if (x < 92) { const i = (y - 26) / 72 | 0; if (y > 26 && i < 2) v.pick(i); return; } held = 1; warm = null; const n = near(x, y); if (tool === 1 && !over && n && n[0] <= 24 && soft(n[1])) { n[1].hp = .01; use(x, y, .1); } }, move() { }, up() { if (held && !tool && !over) { const n = near(v.mx, v.my); if (n && n[0] <= 24 && !soft(n[1])) warm = n[1]; } held = 0; }, // a tap leaves the candle there
    draw(g, t) {
      const dt = Math.min(.05, t - (v.lt ?? t)); v.lt = t; if (warm && !held && !over) { warm.h += dt * .67 * Math.min(4, G.rate); if (warm.h >= LO + .3) { warm = null; if (!told++) tip('It’s soft now. The knife, quickly.'); } } for (const b of beads) if (!(held && tool === 0 && near(v.mx, v.my)?.[1] === b)) b.h = Math.max(0, b.h - dt * .045); if (held) use(v.mx, v.my, dt * .62 * Math.min(4, G.rate));
      g.drawImage(darkTable(), 0, 0); const q = Math.min(2, layer), k = CLOTHS[q].c, o = open ? Math.min(1, (t - open) / 1.2) : 0, rx = 112 - q * 14, ry = 62 - q * 7; C(g, 'rgba(0,0,0,.5)', CX + 5, CY + 12, rx + 8, ry + 6);
      if (layer < 3) {
        const nx = CLOTHS[q + 1]; if (nx && o) { C(g, nx.c[3], CX, CY, rx - 12, ry - 6); C(g, nx.c[1], CX, CY - 1, rx - 15, ry - 8); }
        g.save(); if (o) { g.beginPath(); g.rect(0, CY - ry - 20 - o * 4, W, ry * 2 + 40); g.clip(); g.globalAlpha = 1 - o * .15; }
        C(g, k[3], CX, CY, rx, ry); C(g, k[1], CX - 1, CY - 2, rx - 3, ry - 3); C(g, k[0], CX - 6, CY - 7, rx - 14, ry - 13);
        for (let i = 0; i < 9; i++) { const a = -1.3 + i * .32; L(g, i % 2 ? k[1] : k[3], CX + Math.cos(a - 1.57) * rx * .92, CY + Math.sin(a - 1.57) * ry * .9, CX - 20 + i * 5, CY + 14, 1); L(g, k[2], CX + Math.cos(a - 1.57) * rx * .92 + 1, CY + Math.sin(a - 1.57) * ry * .9 + 1, CX - 18 + i * 5, CY + 14); }
        for (let y = -ry; y < ry; y += 2) for (let x = -rx; x < rx; x += 2) if ((x / rx) ** 2 + (y / ry) ** 2 < .9 && _h(x + q * 90, y) > .82) R(g, _h(y, x) > .5 ? k[2] : k[1], CX + x, CY + y, 2, 1);
        const pts = beads.map(b => [b.x, b.y]); for (let i = 0; i + 1 < pts.length; i++) { L(g, k[3], pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 3); L(g, k[2], pts[i][0], pts[i][1] - 2, pts[i + 1][0], pts[i + 1][1] - 2); }
        if (o) heb(g, CLOTHS[q].year, CX, CY - 16, 26, q === 2 ? '#d8c08a' : '#4a2026'); g.restore();
        for (const b of beads) if (b.hp > 0) { const s = soft(b), r = 5 + b.hp * 3; C(g, '#2a2014', b.x + 1, b.y + 2, r + 1, r); C(g, s ? '#d89a30' : b.h > .2 ? '#c2a860' : '#b5ab8a', b.x, b.y, r, r - 1); C(g, s ? '#ffe08a' : '#d2c9a8', b.x - 2, b.y - 2, r * .4, r * .3); if (s && Math.sin(t * 8 + b.x) > .1) R(g, '#fffbe6', b.x - 2, b.y - 3, 2, 1); if (b.h > .04 && !s) R(g, '#ffdb7a', b.x - 7, b.y + 10, 14 * b.h / LO, 2); if (s) R(g, '#8fbf6a', b.x - 7, b.y + 10, 14 * Math.max(.1, Math.min(1, (b.h - LO) / .5)), 2); }
      } else { C(g, '#6d5234', CX, CY, 70, 40); }
      R(g, '#15110f', 4, 22, 88, 152); for (let i = 0; i < 2; i++) { const y = 26 + i * 74; R(g, i === tool ? '#7d5a35' : '#2a201b', 7, y, 82, 70); R(g, i === tool ? '#4a3420' : '#382b24', 9, y + 2, 78, 66); if (show === i && Math.sin(t * 6) > -.2) { R(g, '#ffdb7a', 7, y, 82, 2); R(g, '#ffdb7a', 7, y + 68, 82, 2); } g.save(); g.beginPath(); g.rect(9, y + 2, 78, 66); g.clip(); i ? bladeTool(g, 30, y + 48) : flameTool(g, 40, y + 34, t); g.restore(); if (G.kb) num(g, i + 1, 80, y + 6, '#d9c08c'); }
      for (let i = 0; i < 3; i++) { R(g, '#15110f', 180 + i * 34, 196, 30, 9); R(g, i < layer ? '#8fbf6a' : '#3a2c22', 181 + i * 34, 197, 28, 7); if (i === layer) R(g, '#c9a45c', 181 + i * 34, 197, 28 * (1 - left().length / beads.length), 7); }
      if (v.mx > 92 && !over) tool ? bladeTool(g, v.mx, v.my) : flameTool(g, v.mx, v.my + 5, t);
    }
  };
  v.solve = async () => { if (v.gone || v.solving) return; v.solving = 1; over = 1; while (layer < 3) { open = G.t; const c = CLOTHS[layer]; beads.forEach(b => b.hp = 0); tip(c.say.join(' ')); await wait(3400); if (++layer < 3) { open = 0; deal(); await wait(300); } } v.gone = 1; v.end(9); };
  return runView(v);
}
function flameTool(g, x, y, t) { const f = Math.sin(t * 11) > 0 ? 1 : 0; C(g, 'rgba(255,190,90,.12)', x, y - 6, 20); C(g, 'rgba(255,200,110,.16)', x, y - 6, 11); P(g, '#c08424', x - 3, y, x, y - 13 - f, x + 4, y); P(g, '#ffe9a8', x - 1, y, x + 1, y - 9, x + 2, y); R(g, '#2a201b', x - 5, y + 2, 12, 30); R(g, '#d8cfae', x - 4, y + 2, 10, 30); R(g, '#efe8ca', x - 4, y + 2, 3, 30); }

// ---- letters through the wall -------------------------------------------------------
const VAL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 200, 300, 400];
const knockKey = (g, x, y) => { R(g, 'rgba(6,7,11,.75)', x, y - 9, 122, 18); C(g, '#eab043', x + 11, y, 4); type(g, '= 10', x + 21, y + 5, 14, '#ffe9a8'); C(g, '#c8dad6', x + 75, y, 2); type(g, '= 1', x + 84, y + 5, 14, '#ffe9a8'); }; // a big mark beside a small one
function wallTalk() {
  const word = [...'אניה'], reply = [...'כן']; let got = [], marks = [], busy = 0, run = 0, phase = 0, sel = 0, mine = 0, beat = -9, no = 0, flash = null, fin = 0;
  const val = c => VAL[ALEF.indexOf(c === 'ן' ? 'נ' : c)], cellAt = i => [W - 28 - (i % 11) * 33, 122 + (i / 11 | 0) * 42];
  const knock = big => { big ? sfx.knock1() : sfx.tap(); };
  const play = async () => { const id = ++run, c = val(word[got.length]); busy = 1; marks = []; await wait(500); for (let i = 0; i < (c / 10 | 0); i++) { if (id !== run || v.gone) return; marks.push([1, G.t]); knock(1); await wait(430); } for (let i = 0; i < c % 10; i++) { if (id !== run || v.gone) return; marks.push([0, G.t]); knock(0); await wait(300); } if (id === run) busy = 0; };
  const pick = async i => {
    if (phase || fin) return; const c = ALEF[i]; sel = i; if (c !== word[got.length]) { no++; flash = [i, G.t, 0]; run++; busy = 0; sfx.tap(); await wait(120); sfx.tap(); tip(VAL[i] < 100 ? `Two quick taps: no. ${c} is ${VAL[i]}. Listen again.` : `Two quick taps: no. That would be ${VAL[i]}, and we’d be here until spring.`); await wait(900); return play(); }
    got.push(c); flash = [i, G.t, 1]; sfx.get(); if (got.length < word.length) { const m = ['Aleph. One tap.', 'Nun. Fifty.', 'Yod. Ten.'][got.length - 1]; tip(m, m + ' That’s right. He’s knocking the next letter. Listen, and add it up.'); return play(); }
    phase = 1; run++; marks = []; busy = 1; tip('Oniyah. A ship.', 'Aleph, nun, yod, he. Oniyah: a ship.'); await wait(3000); if (v.gone) return; marks = []; tip((f.nq || []).includes('ship') ? 'He wants to hear about the ship again.' : 'He wants to know if I’ve ever seen one.', ASK); await wait(1200); busy = 0; };
  const NEED = [2, 5], ASK = 'Now you knock. “Yes” is 2 knocks, then 5 knocks. Tap the wall. The marks fill in as you go.'; // on the beam, where one knock is ten: kaf 20, nun 50
  const hit = async () => {
    if (phase !== 1 || busy || fin) return; const w = NEED[got.length - 4]; mine++; knock(1); beat = G.t; if (mine < w) return tip('', `${mine} of ${w}. Keep knocking.`);
    busy = 1; tip('', got.length === 4 ? 'That’s the first letter. Wait a moment.' : 'That’s all of it.'); await wait(900); if (v.gone) return; got.push(reply[got.length - 4]); mine = 0; busy = 0; sfx.get(); if (got.length < 6) return tip('Kaf. He’s got it.', 'Now the second letter: 5 knocks.');
    fin = 1; tip('Yes.'); await wait(1400); for (let i = 0; i < 7 && !v.gone; i++) { marks.push([0, G.t]); sfx.tap(); await wait(90 + i * 12); } await wait(1300); if (!v.gone) { v.gone = 1; v.end(no); }
  };
  const v = {
    hint: 'Somebody is knocking on the other side. A heavy knock on the beam counts ten, a light tap on the plank counts one. Add them up, and choose the letter. Tap the wall to hear it again.', kh: 'Keys: arrows choose a letter, E picks it, R listens again. To answer, press E.', word, cellAt, got: () => got, get phase() { return phase; }, get busy() { return busy; },
    stage: () => phase ? 10 + Math.max(0, got.length - 4) : got.length,
    hints: s => s >= 10 ? ['Now I’m the one who knocks.', 'Tap anywhere on the wall. Each tap is one knock.', s === 10 ? 'Two knocks. The marks in the gold frame show how many are left.' : 'Five knocks. The marks in the gold frame show how many are left.'] : ['Letters are numbers. He’s knocking out numbers.', 'Big marks are tens, small marks are ones. Add them up, then find that number under a letter.', `This one adds up to ${val(word[s])}. That’s ${word[s]}.`],
    key(k) { if (phase) { if (['act', 'left', 'right'].includes(k)) { hit(); return true; } return false; } const D = { left: 1, right: -1, up: -11, down: 11 }[k]; if (D) { const n = sel + D; if (n >= 0 && n < 22) sel = n; return true; } if (k === 'act') { pick(sel); return true; } if (k === 'r' || k === 'R') { play(); return true; } },
    down(x, y) { if (fin) return; if (y > 106 && !phase) { const i = ALEF.findIndex((_, i) => { const [a, b] = cellAt(i); return Math.abs(x - a) < 17 && Math.abs(y - b - 6) < 21; }); if (i >= 0) pick(i); return; } if (phase) return void hit(); if (y < 104) { run++; play(); } },
    draw(g, t) {
      g.drawImage(cached('nightwall', () => { const q = mk(); for (let x = 0; x < W; x += 1) for (let y = 0; y < H; y++) { const pl = x / 38 | 0, e = x % 38 < 2, n = fbm(x / 7 + pl * 20, y / 60) + BAYER[(y & 3) * 4 + (x & 3)] * .16, m = Math.max(0, 1 - Math.hypot((x - 300) / 210, (y - 30) / 120)); R(q, e ? '#07080c' : n + m * .4 > .85 ? '#3b4658' : n + m * .4 > .62 ? '#2a3140' : n > .4 ? '#1d1e26' : '#15141a', x, y, 1, 1); } for (let x = 62; x < 128; x++) for (let y = 0; y < 106; y++) { const n = fbm(x / 6 + 60, y / 40); R(q, x < 65 || x > 125 ? '#07080c' : n > .56 ? '#4a4038' : n > .4 ? '#3a312b' : '#2c2522', x, y, 1, 1); } return q.canvas; }), 0, 0);
      let ty = 0, tx = 0; marks.forEach(([b, t0]) => { const age = t - t0, x = b ? 76 + (ty % 5) * 10 : 176 + (tx % 5) * 24, y = b ? 34 + (ty / 5 | 0) * 22 : 44 + (tx / 5 | 0) * 22; b ? ty++ : tx++; const r = b ? 4 : 2; if (age < .5) for (let a = 0; a < 26; a++) R(g, b ? '#ffdb7a' : '#a8c0d8', x + Math.cos(a / 26 * 6.283) * (r + age * 34), y + Math.sin(a / 26 * 6.283) * (r + age * 26), 1, 1); C(g, b ? '#eab043' : '#c8dad6', x, y, r); });
      for (let i = 0; i < 4; i++) { const x = 356 - i * 24; R(g, '#08090d', x - 10, 6, 21, 24); R(g, i < got.length ? '#5e4a28' : '#262a34', x - 9, 7, 19, 22); if (got[i] && i < 4) heb(g, got[i], x, 18, 17, '#ffe9a8'); }
      if (phase) { // the answer, as knocks to fill in
        const cur = got.length - 4, a = t - beat; if (a < .5) for (let q = 0; q < 40; q++) R(g, '#ffdb7a', 95 + Math.cos(q / 40 * 6.283) * (8 + a * 60), 56 + Math.sin(q / 40 * 6.283) * (8 + a * 46), 1, 1);
        type(g, 'ship?', 306, 44, 13, '#d9c08c'); type(g, 'My answer: yes', 142, 118, 15, '#ffe9a8');
        for (let i = 0; i < 2; i++) { const n = NEED[i], w = n * 16 + 40, x = i ? 78 : 222, on = i === cur && !fin; R(g, on ? '#eab043' : '#08090d', x - 2, 128, w + 4, 38); R(g, i < cur ? '#5e4a28' : '#262a34', x, 130, w, 34); heb(g, reply[i], x + w - 15, 148, 20, i < cur ? '#ffe9a8' : '#aab2c0'); for (let k = 0; k < n; k++) { const X = x + w - 40 - k * 16, full = i < cur || (i === cur && k < mine); C(g, full ? '#eab043' : '#5b6474', X, 147, 5); if (!full) C(g, '#262a34', X, 147, 3); } }
        return; }
      knockKey(g, 250, 86); R(g, 'rgba(6,7,11,.82)', 0, 104, W, H - 104); ALEF.forEach((c, i) => { const [x, y] = cellAt(i), f = flash && flash[0] === i && t - flash[1] < .9, on = G.kb && sel === i; R(g, f ? (flash[2] ? '#8fbf6a' : '#8c2f2f') : on ? '#ffdb7a' : '#2e2622', x - 15, y - 15, 31, 38); R(g, '#c9b98e', x - 14, y - 14, 29, 36); heb(g, c, x, y - 3, 17, '#2c1a14'); num(g, VAL[i], x, y + 12, '#74222a'); });
    }
  };
  v.solve = async () => { if (v.gone) return; run++; fin = 1; busy = 1; got = [...word]; tip('Aleph, nun, yod, he. Oniyah, a ship. He’s asking about ships. Two knocks, then five: ken. Yes.'); await wait(5200); v.gone = 1; v.end(9); };
  const e = runView(v); play(); return e;
}
sfx.tap = () => { A.tone(210, .05, 'triangle', .14, 0, 0, 1); A.hiss(.02, 1400, .12); }; sfx.knock1 = () => { A.tone(82, .16, 'triangle', .34, 0, 0, 1); A.hiss(.03, 500, .25); };

PIC.mouthback = () => cached('picmouth', () => { const g = mk(); g.drawImage(clayArt(.3), 0, 0); [...'מטה'].forEach((c, i) => { const x = 250 - i * 42; heb(g, c, x + 1, 89, 34, '#8a6a50'); heb(g, c, x, 88, 34, '#120b09'); }); for (let i = 0; i < 2; i++) { R(g, '#120b09', 186 + i * 26, 124, 6, 25); R(g, '#8a6a50', 192 + i * 26, 125, 1, 25); } return g.canvas; });

// ---- rooms --------------------------------------------------------------------------
ROOMS.strip = { walk: [16, 192, 366, 206], outfit: 'coat', step: 'leaf', bg: () => cached('strip', () => { const g = mk(); if (ART.r_strip.width) g.drawImage(ART.r_strip, 0, 0); return g.canvas; }) };
ROOMS.village = { walk: [70, 184, 350, 204], outfit: 'coat', step: 'leaf', bg: () => cached('village', () => { const g = mk(); if (ART.r_village.width) g.drawImage(ART.r_village, 0, 0); return g.canvas; }),
  anim(g, t) { // the slate of votes by the long-house door, and smoke from the chimney
    for (const x of [333, 350]) { R(g, '#0b0a0a', x - 1, 148, 5, 24); R(g, '#4a3422', x, 148, 3, 23); R(g, '#6b4d31', x, 148, 1, 23); } R(g, 'rgba(0,0,0,.45)', 329, 171, 28, 2); // it stands on two posts
    R(g, '#0b0a0a', 330, 113, 26, 36); R(g, '#5a4029', 331, 114, 24, 34); R(g, '#1b1f22', 333, 116, 20, 30); for (let i = 0; i < 6; i++) { R(g, '#8d948f', 335, 119 + i * 4, 8 + _h(i, 4) * 5 | 0, 1); if (i === 5 && f.dawn) { R(g, '#33383a', 334, 136, 17, 7); continue; } i === 5 ? num(g, 7, 349, 137, '#1b1f22') : R(g, i % 2 ? '#8c5a50' : '#7c9a74', 348, 118 + i * 4, 3, 2); } if (!f.dawn) { R(g, '#d9d4bf', 348, 138, 2, 1); R(g, '#d9d4bf', 349, 139, 1, 2); R(g, '#d9d4bf', 349, 142, 1, 1); }
    for (let i = 0; i < 14; i++) { const k = (i / 14 + t * .06) % 1; C(g, `rgba(150,158,176,${.16 * (1 - k)})`, 262 + Math.sin(k * 6 + t * .5) * 3 + k * 20, 56 - k * 44, 1 + k * 5); }
  } };
ROOMS.house = {}; Object.assign(ROOMS.house, ROOMS.study);
const glowAt = (g, x, y, t, r = 26) => { const k = 1 + Math.sin(t * 9) * .05 + Math.sin(t * 23) * .04; for (const q of [1, .66, .36]) C(g, 'rgba(255,190,100,.028)', x, y, r * q * k); };
Object.assign(THING, { elders(g, t) { glowAt(g, 196, 116, t, 34); }, hearth(g, t) { glowAt(g, 76, 172, t, 30); if (f.mouth && ART.r_shelf.width) g.drawImage(ART.r_shelf, 172, 75); }, loft(g, t) { glowAt(g, 293, 138, t, 24); if (f.knock8) { P(g, '#0a0705', 294, 156, 307, 155, 309, 158, 296, 160); P(g, '#6b2320', 295, 154, 306, 153, 308, 156, 297, 157); P(g, '#a8433a', 296, 154, 306, 153, 306, 154, 297, 155); L(g, '#b9ab84', 297, 158, 308, 157); } } });
CAST.strip = () => f.found8 ? [{ kind: 'ester', x: 232, y: 194, face: -1, phase: 0 }] : [];
CAST.village = () => f.dawn ? [{ kind: 'natan', x: 214, y: 190, face: -1, phase: 0 }] : [{ kind: 'natan', x: 112, y: 188, face: 1, phase: 0 }, ...(f.inside8 ? [] : [{ kind: 'ester', x: 284, y: 184, face: -1, phase: 0 }])];

// ---- scenes -------------------------------------------------------------------------
Object.assign(ENDS, { 8: ['End of chapter eight', () => f.copied ? 'He made two promises. One lasted until midnight.' : 'He wrote nothing down. He only said out loud what he wanted.'] });
async function toHills() {
  mark(8);   await card('End of chapter seven', 'He has his passport back. He is going the other way.', 3200); await uncard(); await card('Wednesday, 15 November', 'The ten past seven to Břeclav, a branch line to Mikulov, a bus, and then his feet.', 3400);
  f.end = 0; f.lit = 0; f.hintN = 0; unstill(); enter('strip', 60, 198, 1); await uncard(); await fade(0); save();
  await talk('adam', 'I’ve asked at three farms. Nobody has heard of a village. They all looked at the same hill when they said it.', 'adam', f.rang ? 'The Keeper told me to go home. I’m aware that this is not home.' : 'There were three messages at the hotel, all from the Keeper. I said tomorrow. It’s been tomorrow since Friday.');
  if (has('toe')) { lose('toe'); await say('adam', 'The toe’s at the hotel, in the tooth glass, under a wet flannel. I’ve left worse in hotels. No, I haven’t.'); }
}
async function lookLine() {
  if (f.line) return say('adam', 'The smoke’s still there. So it’s a chimney.');
  await talk('adam', 'Page forty gave the place by three marks: the chapel, an oak, a boundary stone with a forty on it.', 'adam', 'His clues were always meant to be read from one spot. I just have to find where he stood.'); await threeMarks(); f.line = 1; learn('holyhill'); save();
  await talk('adam', 'Smoke. Behind the hill, where the report says there is nothing but a hole.', 'adam', 'From anywhere else on this road it’s only mist.'); await wait(500);
  await talk('adam', 'It’s on the far side of a minefield.', 'adam', 'His minefield. He typed it, at a desk, in 1964.', 'adam', 'I’m almost certain he typed it.'); await fade(1, 900);
  await talk('tell', 'He climbs through the wire. He has never in his life hoped so hard that his father was a liar.', 'tell', 'Four hundred steps. He counts them.'); f.found8 = 1; enter('strip', 180, 196, 1); await fade(0, 700); await meetEster();
}
async function meetEster() {
  await wait(300); await still('ester'); await talk('stranger', 'Stop. There. No further.', 'adam', 'Are there mines?', 'stranger', 'There are not. There is me.');
  await talk('stranger', 'All afternoon you walk up and down our hill like a man who has lost a dog. In that coat. Every farm between here and the river has seen you.', 'stranger', 'Go home. There is no village.', 'adam', 'I know. I’ve read the report.'); await wait(500);
  await talk('tell', 'She looks at him for a long time.', 'stranger', 'Truth stands on three legs.'); let c; while ((c = await choose([['The first, the middle and the last.', 1], ['I’m from Cambridge. The university.', 2], ['I don’t want any trouble.', 3]])) !== 1) await say('stranger', c === 2 ? 'That is a place. I asked you something else. Truth stands on three legs.' : 'Then you came by the wrong road. Truth stands on three legs.');
  await wait(400); await talk('ester', 'Who taught you that?', 'adam', 'My father. It’s in his notebook. Stone. Stein.', 'ester', 'He is dead, then.', 'adam', 'How did you know?', 'ester', 'He would not have let you come.'); await wait(400);
  await talk('ester', 'He told us he had a son who mended things.', 'adam', 'I was eight.', 'ester', 'And I was three. They still tell it at supper. I am Ester. Walk behind me, and when I stop, stop.'); await fade(1, 900); unstill();
  await card('After dark', 'A village that was demolished in 1964.', 3000); f.arrived = 1; enter('village', 236, 194, 1); await uncard(); await fade(0); save();
  await talk('ester', 'There are thirty of us. Most of them have never seen a stranger. The rest have, and are more afraid.', 'ester', 'You will not ask how we live, and you will not say what you have in your pockets. When you are ready, that door.');
}
async function doNatan() {
  if (f.dawn) return leaveVillage();
  if (!f.natan) { f.natan = 1; await still('natan'); await talk('natan', 'You are the Englishman. You are exactly like the book.', 'adam', 'Which book?', 'natan', 'Your father left us two. A grammar, and Great Expectations. We read it aloud every winter. That is how we have English.', 'natan', 'I am Natan. I have sixteen years. May I ask you things?'); unstill(); }
  const asked = f.nq || []; const o = [['Go on, then. What about London?', 'fog'], ['You could ask me about ships.', 'ship'], ['What do you do here all day?', 'day']].filter(x => !asked.includes(x[1])); if (!o.length) return say('natan', 'I have more. I have written none of them down, because it is not allowed, so I must hurry.');
  const c = await choose([...o, ['Later. I promise.', 'bye']]); if (c === 'bye') return say('natan', 'Later is good. I am here.'); f.nq = [...asked, c];
  if (c === 'fog') await talk('natan', 'Is there still fog? Is it true that there are trains under the ground? With people in them?', 'adam', 'Two million a day. Nobody looks at anybody.', 'natan', 'Two million. And is everyone so tall?', 'adam', 'I’m not tall.', 'natan', 'No?');
  if (c === 'ship') await talk('natan', 'You have been on one?', 'adam', 'Dover to Calais. I was sick on it.', 'natan', 'But the water. Can you see the other side?', 'adam', 'Not in the middle.', 'natan', 'Not in the middle.', 'tell', 'He says it again, to himself, like something he has been given.');
  if (c === 'day') await talk('natan', 'Potatoes. Goats. In the evening, letters. I am learning to look after them.', 'natan', 'I should not have said letters.', 'adam', 'I didn’t hear it.', 'natan', 'You did. Your whole face heard it.');
}
async function meetElders() {
  if (!f.told8) {
    await talk('hirsch', 'So this is him. He is wearing the disaster on his feet. Look at those shoes. You can follow them to Vienna.', 'feivel', 'He is Stein’s boy, Hirsch. Give him soup.'); await wait(300);
    await talk('feivel', 'In 1942 we went under the hill, seven families and two goats. When we came up again there was nobody left to tell.', 'feivel', 'And then came the wire. Hirsch said, good. Let them keep it.', 'hirsch', 'I say it still.'); learn('hiding');
    await talk('hirsch', 'Then, one summer, a man climbs through it with a satchel. He sits where you sit. He says, there are surveyors coming, and after the surveyors, the bulldozers.', 'hirsch', 'And he asks us how we would like to die.', 'feivel', 'On paper.', 'hirsch', 'On paper, naturally. We voted. It was mines, by three hands.'); await wait(600);
    await talk('feivel', 'He sat at this table for two nights and killed us, very carefully. In the morning he asked for some bread, and he went away.', 'feivel', 'Nobody has come since. Twenty-five years. Children were born.'); await wait(700);
    await talk('tell', 'Adam finds that he has been holding his spoon for some time.', 'adam', 'He never said a word about it.', 'hirsch', 'Of course not. That was the whole work.', 'feivel', 'Ester. Show him.'); f.told8 = 1; f.inside8 = 1; return;
  }
  if (!f.mouth) return say('feivel', 'Eat first, or look first? His father looked first. Ester is by the stove.');
  if (!f.promised) return supper();
  return say('hirsch', 'The stairs are behind the stove. Take off those shoes.');
}
async function doNiche() {
  if (f.mouth) return say('adam', 'They’ve put it away again. She did it while I was looking at my hands.'); if (!f.told8) return say('ester', 'Not yet. First they must decide that they like you. It may take some time.');
  await talk('ester', 'It came here with my family, from Prague. Whenever somebody has looked at it, it gets a new cloth over the old ones, and a seal.', 'adam', 'How often is that?', 'ester', 'Three times.', 'ester', 'You mend things. So. Mend nothing. Only open.'); f.slips8 = await unwrap();
  await still('mouth'); await wait(1000); await talk('adam', 'It’s a mouth.', 'adam', 'It’s shut.', 'ester', 'Yes. We think it is the best part of him.'); await wait(500);
  await still('mouthback'); await wait(700); await talk('adam', 'On the hidden side. Matah. Down. And two strokes.', 'adam', 'East, three. North, five. Down, two. They’re directions, and I still don’t know from where.', 'ester', 'Good.', 'ester', 'I mean it. Four families know a direction and one knows a door, so that no one person can be made to say it.'); unstill(); f.mouth = 1; save();
  await talk('adam', 'What’s down there?', 'ester', 'What people sent us, for three hundred and fifty years. Bills. Quarrels. A woman in Fürth who wants her good pot back.', 'adam', 'Letters.', 'ester', 'You will not see them. Do not make that face.'); f.dir === 'hearth' && await lookTo('elders', -1); await supper();
}
async function supper() {
  await talk('hirsch', 'He has seen it. Now he will write a book.', 'feivel', 'We had one book too many already. I say what I have said for forty years. Burn it.', 'hirsch', 'You do not burn a book.', 'feivel', 'That one, yes. The rabbi should have done it himself, and he knew it.', 'hirsch', 'Then why did he not?', 'feivel', 'Because he was like this one. Look at him. He has stopped eating.'); await wait(500);
  await talk('adam', 'Which book?', 'tell', 'Nobody answers. Somebody moves the candle a little further from him.'); await wait(500);
  await talk('feivel', 'Your father promised us two things, Doctor. We ask you for the same two.', 'feivel', 'Write nothing down. Not a name, not a letter, not a stroke.', 'hirsch', 'And when it is over, bury him. All five pieces. In the ground, like anybody.');
  const c = await choose([['I promise.', 'yes'], ['And if I can’t?', 'ask']]); if (c === 'ask') await talk('hirsch', 'Then somebody will come with a map, and he will be very polite, like you.', 'adam', 'I promise.'); await talk('tell', 'He means it.'); f.promised = 1; save();
  await fade(1, 900); await wait(400); f.dir = 'loft'; enter('house', 192, 190, 1); await fade(0, 900); await talk('adam', 'Thirty people are asleep in this place because he knew how to draw a seven.', 'adam', 'I’ve told that story at parties. The mad professor and his clay. I did the voice.');
}
async function doSlate() { if (f.dawn) return say('adam', 'They’ve rubbed out “The Englishman”. There’s no yes and no no. Only a clean place where I was.'); await talk('adam', '“Matches: yes. Radio: no. Aspirin: yes. Bicycle: next year.” That one’s been rubbed out and written again a good many times.', 'adam', 'And at the bottom, today, in fresh chalk. “The Englishman.” There’s a question mark.'); learn('votes'); }
async function doWall() {
  if (f.knock8) return say('adam', 'Quiet now. He’s listening to whether I’m asleep.');
  await talk('adam', 'Somebody’s knocking. Very softly. Not on the door.', 'adam', 'There are heavy ones and light ones. That isn’t a knock. That’s arithmetic.'); await wallTalk(); f.knock8 = 1; learn('knocking'); save();
  await wait(300); await still('natan'); await talk('natan', 'You answered! Nobody has ever answered who did not already know.', 'adam', 'Letters are numbers. My father used to leave me shopping lists like that.', 'natan', 'We did it under the hill, in the war, when it was not allowed to speak. My grandfather Hirsch taught me. He is very rude in it.'); await wait(300);
  if (!f.natan) { f.natan = 1; await talk('natan', 'I am Natan. I was the one staring. Your father left us a grammar, and Great Expectations. That is how we have English.'); }
  await talk('natan', 'In the book, the last pages are gone. Does he marry her?', 'adam', 'It depends. He wrote two endings.', 'natan', 'Which is the true one?', 'adam', 'People have been arguing about it for a hundred years.', 'natan', 'Then nobody has to stop.'); await wait(300);
  await talk('natan', 'Ester goes outside, for salt and needles. She is the only one. She has never gone as far as the sea. She says it is because of the goats.', 'natan', 'When I am the one who goes, I will not stop at the needles.'); unstill(); await talk('tell', 'The boy goes back to his side of the wall. The candle is an inch shorter.');
}
async function doNight() {
  if (!f.knock8) return say('adam', 'I can’t sleep. There’s something in the wall.');
  await talk('adam', 'Mem, tet, he. Two strokes. If I shut my eyes I can still see how the last one leans.', 'adam', 'The words will stay. The hand that cut them won’t. By next week I’ll have lost that, and it’s the part I always want back.'); const c = await choose([['Copy the letters. Only the letters.', 1], ['Leave the notebook shut.', 0]]); f.copied = c;
  if (c) { sfx.brush(); await talk('tell', 'It takes less than a minute. Three words and ten strokes: from the toe, the ear and the mouth.', 'adam', 'Nobody will ever see it. It’s only so that I don’t get it wrong.', 'tell', 'He has a tidy hand. It is his father’s hand.'); }
  else { await talk('tell', 'He puts it under the pillow. Then he hears that the boy is still awake.', 'natan', 'You are not sleeping. What is it?', 'adam', 'I promised not to write it down. The mouth. The others too. I’ve never wanted to do anything so much in my life.', 'natan', 'Only the letters?', 'adam', 'Only the letters. East, three. North, five. Down, two.', 'adam', 'There. Now I’ve said it to somebody, and I can sleep.', 'tell', 'He knows while he is saying it that it is too much.'); await wait(700); await say('natan', 'Good night, Doctor.'); }
  await fade(1, 1100); await card('Thursday, 16 November', 'Before it was light.', 2600); f.dawn = 1; enter('village', 250, 192, -1); await uncard(); await fade(0); save();
  await talk('ester', 'Natan will take you as far as the road. He has never been so far. I have told him to stop at the last tree.', 'ester', 'You were less trouble than I expected.', 'adam', 'Do you ever want to go further than the salt?', 'ester', 'There is a sea, I have heard. It will wait.');
}
async function leaveVillage() {
  await still('natandawn'); await talk('natan', 'From the hill one can hear the train. I have never seen it. Is it very loud?', 'adam', 'You get used to it.', 'natan', 'I would not like to get used to it.'); if (f.copied) await talk('natan', 'You are holding your coat shut. Are you cold?', 'adam', 'A little.'); else await talk('tell', 'He is carrying something folded inside his shirt. When Adam looks at it, he looks at the sky.', 'natan', 'It is a present. For the road. Not yet.');
  await wait(500); unstill(); await fade(1, 1200); await talk('tell', 'They go up between the trees, the boy in front. At the last tree he does not stop.'); await wait(700); learn('invented'); f.end = 8; save(); await toCrossing();
}

Object.assign(SPOTS, {
  strip: [
    { id: 'sign', name: 'Warning board', x: 20, y: 88, w: 36, h: 32, sx: 60, sy: 196, act: () => talk('adam', '“Frontier zone. Mines. Entry forbidden.” It’s been repainted. Every five years, I should think.', 'adam', 'Somebody has been keeping up my father’s paperwork.') },
    { id: 'wire', name: 'Wire', x: 100, y: 114, w: 90, h: 44, sx: 140, sy: 196, act: () => say('adam', 'Rusty at the top. Lower down it’s been polished, by something about the size of a person.') },
    { id: 'hill', name: 'White chapel', x: 292, y: 58, w: 42, h: 26, sx: 300, sy: 194, act: async () => { await talk('adam', 'Saint Sebastian’s, on the Holy Hill. You can see it from everywhere, so everyone uses it to say where they are.', 'adam', 'He’ll have seen it from his bedroom.'); learn('holyhill'); } },
    { id: 'track', name: 'Look along the hills', x: 214, y: 104, w: 130, h: 60, sx: 250, sy: 196, when: () => !f.found8, act: lookLine },
    { id: 'ester', name: 'The woman', x: 214, y: 110, w: 34, h: 84, sx: 196, sy: 196, when: () => f.found8, act: meetEster },
    { id: 'back', name: 'Back to the bus', x: 0, y: 160, w: 26, h: 54, sx: 26, sy: 198, edge: -1, act: () => talk('adam', 'The next one’s at six tomorrow morning. It’s a very good timetable. There’s only one line on it.') }
  ],
  village: [
    { id: 'natan', name: () => f.natan ? 'Natan' : 'A boy, staring', get x() { return f.dawn ? 196 : 94; }, y: 106, w: 36, h: 82, get sx() { return f.dawn ? 238 : 146; }, sy: 192, act: doNatan },
    { id: 'ester', name: 'Ester', x: 268, y: 104, w: 26, h: 80, sx: 250, sy: 190, when: () => !f.inside8 && !f.dawn, act: () => talk('ester', 'They are at supper. They have been at supper since they heard about you.', 'ester', 'Go in. If you knock, they will hide.') },
    { id: 'slate', name: 'Slate', x: 328, y: 111, w: 30, h: 40, sx: 336, sy: 188, act: doSlate },
    { id: 'well', name: 'Well', x: 36, y: 88, w: 54, h: 80, sx: 84, sy: 188, act: () => say('adam', f.dawn ? 'Ice on the bucket.' : 'The rope’s been spliced so often that I doubt there’s any of the first one left. It’s still the same rope, I suppose.') },
    { id: 'faces', name: 'Lit windows', x: 126, y: 118, w: 56, h: 32, sx: 150, sy: 188, act: () => say('adam', f.dawn ? 'Every candle is lit. Nobody has been to bed. They want to see me go.' : 'Candles. And in front of the candles, heads. They go down when I look, and come up when I don’t.') },
    { id: 'door', name: 'Long-house door', x: 296, y: 124, w: 24, h: 42, sx: 306, sy: 186, when: () => !f.dawn, act: async () => { sfx.latch(); await fade(1, 350); f.dir = 'elders'; enter('house', 192, 190, 1); await fade(0, 350); if (!f.told8) await meetElders(); } }
  ],
  house: [
    { id: 'left', name: 'Turn left', edge: -1, bare: 1, x: 0, y: 60, w: 24, h: 96, when: () => f.dir !== 'loft', act: () => turn(-1) },
    { id: 'right', name: 'Turn right', edge: 1, bare: 1, x: 360, y: 60, w: 24, h: 96, when: () => f.dir !== 'loft', act: () => turn(1) },
    { id: 'hirsch', name: 'Hirsch', ...on('elders', 38, 34, 116, 110), act: meetElders },
    { id: 'feivel', name: 'Feivel', ...on('elders', 236, 34, 110, 110), act: meetElders },
    { id: 'pans', name: 'Kitchen', ...on('elders', 156, 40, 78, 62), bare: 1, act: () => say('adam', 'Nothing in this room was bought. No, one thing. There’s a tin of English mustard on the shelf, empty, polished, from 1964.') },
    { id: 'niche', name: () => f.mouth ? 'Empty shelf' : 'Bundle', ...on('hearth', 166, 74, 68, 62), act: doNiche },
    { id: 'ester', name: 'Ester', ...on('hearth', 272, 20, 84, 180), act: () => f.mouth ? say('ester', 'I walk to Mikulov twice a year. Salt, needles, thread. On the wall in the shop there is a picture of the sea. I always take a long time over the thread.') : f.told8 ? say('ester', 'It is on the shelf. It has waited since 1590. It can wait while you wash your hands.') : say('ester', 'Talk to the old men. If they are shouting, it goes well.') },
    { id: 'stove', name: 'Tiled stove', ...on('hearth', 30, 20, 100, 170), act: () => say('adam', 'There’s a brick propped in the flue so that the smoke comes out thin. Somebody thinks about that brick every day.') },
    { id: 'wall', name: 'Plank wall', ...on('loft', 202, 80, 74, 86), act: doWall },
    { id: 'bed', name: 'Bed', ...on('loft', 6, 142, 150, 66), act: () => f.knock8 ? doNight() : say('adam', 'Straw, and a quilt made of other people’s coats. I can’t sleep. There’s something in the wall.') },
    { id: 'book8', name: 'Notebook', x: 272, y: 128, w: 40, h: 44, when: () => f.dir === 'loft' && f.knock8, act: doNight },
    { id: 'pane', name: 'Window', ...on('loft', 308, 62, 48, 70), act: () => say('adam', 'No lights. Not one, in any direction. I didn’t know there was this much dark left in Europe.') }
  ]
});
const nudge = (key, ...h) => { if (f.hintKey !== key) { f.hintKey = key; f.hintN = 0; } return h[(f.hintN = Math.min(h.length, (f.hintN || 0) + 1)) - 1]; };
Object.assign(GOALS, {
  strip: () => f.found8 ? 'She’s waiting for an answer.' : nudge('strip', 'Page forty says where the village was. It gives three marks.', 'The chapel is one of them. I should look along the hills.', 'Look along the hills, on the right, below the white chapel.'),
  village: () => f.dawn ? 'Natan is waiting to take me to the road.' : nudge('village', 'They’re expecting me indoors.', 'The door with the light behind it, on the right.'),
  house: () => f.dir === 'loft' ? (f.knock8 ? nudge('night', 'I ought to sleep.', 'The bed. Or the notebook.') : nudge('loft', 'Listen.', 'Somebody is knocking on the plank wall.')) : !f.told8 ? 'The two old men have something to say.' : !f.mouth ? nudge('niche', 'Ester has something to show me.', 'The bundle in the wall, by the stove. I may have to turn round.') : 'The old men are waiting for me.'
});
takes('house', 'hirsch', { photo: () => talk('hirsch', 'I know what a door looks like.'), notebook: () => talk('hirsch', 'More writing. Put it away, before Feivel sees it.'), page: () => talk('hirsch', 'More writing. Put it away, before Feivel sees it.') }); takes('house', 'feivel', { photo: () => talk('feivel', 'Prague. My mother would not have let us play there.'), notebook: () => talk('feivel', 'His writing. So small. As if somebody was going to charge him.') });
