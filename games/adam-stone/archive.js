// Chapter seven: the police archive. Its puzzles and close-ups; the talking is in story.js.
const type = (g, s, x, y, size, col, bold) => { g.fillStyle = col; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = `${bold ? 600 : 400} ${size}px Digits,"Pixelify Sans",monospace`; g.fillText(s, x, y); };

const darkTable = () => cached('shredtable', () => { const q = mk(); R(q, '#1c130e', 0, 0, W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x += 2) { const n = fbm(x / 60, y / 5) - Math.hypot((x - 192) / 260, (y - 70) / 170) * .6 + BAYER[(y & 3) * 4 + (x & 3)] * .1; R(q, n > .32 ? '#4a3222' : n > .16 ? '#38261a' : n > -.02 ? '#291b13' : '#1c130e', x, y, 2, 1); } return q.canvas; });

// ---- page thirteen: three sheets went through the shredder together ----------
const SW = 24, SH = 92, SN = 7; // strip width and height, strips in the page we want
const SHEETS = [
  { n: 7, paint(g, w) { // the one that matters: black type, a red crayon line, a round stamp
    R(g, '#c9b98e', 0, 0, w, SH); for (let i = 0; i < 500; i++) R(g, i % 2 ? '#bfae82' : '#d1c298', _h(i, 1) * w, _h(i, 2) * SH, 2, 1);
    type(g, 'DĚTSKÝ TRANSPORT', 6, 15, 15, '#211c1a', 1); type(g, 'PRAHA - LONDÝN  1939', 6, 29, 12, '#2a2422'); type(g, 'STEIN', 6, 48, 18, '#1a1514', 1); type(g, '15 let', 66, 48, 14, '#2a2422'); type(g, 'NIKOLSBURG', 6, 63, 13, '#2a2422'); type(g, 'štítek č. 152', 6, 76, 12, '#2a2422'); type(g, 'rodiče: bez víz', 6, 88, 11, '#2a2422');
    g.strokeStyle = '#8c2f2f'; g.lineWidth = 2; g.beginPath(); g.moveTo(88, 90); g.lineTo(w - 2, 36); g.stroke(); g.lineWidth = 1; g.beginPath(); g.arc(134, 62, 21, 0, 7); g.stroke(); g.beginPath(); g.arc(134, 62, 17, 0, 7); g.stroke(); type(g, 'PRAHA', 119, 66, 11, '#8c2f2f'); } },
  { n: 4, why: 'Wrong paper. That one is grey, with blue lines.', paint(g, w) { R(g, '#a3a9a6', 0, 0, w, SH); for (let y = 8; y < SH; y += 9) R(g, '#7288a0', 0, y, w, 1); ['uhlí 40 q', 'mýdlo 12 ks', 'papír 3 bal.', 'žárovky 6'].forEach((s, i) => type(g, s, 4, 24 + i * 18, 13, '#33404e')); } },
  { n: 4, why: 'The paper matches, but the ink is violet. A carbon copy of something else.', paint(g, w) { R(g, '#c7b88f', 0, 0, w, SH); for (let i = 0; i < 300; i++) R(g, '#bdac81', _h(i, 3) * w, _h(i, 4) * SH, 2, 1); ['ZÁPIS O SCHŮZI', 'přítomno 14', 'omluveno 3', 'usneseno', 'jednohlasně'].forEach((s, i) => type(g, s, 4, 17 + i * 17, 13, '#5f4a7c', i === 0)); } }];
function shredded() {
  const strips = SHEETS.flatMap((s, k) => { const m = mk(s.n * SW, SH); s.paint(m, s.n * SW); return Array.from({ length: s.n }, (_, i) => ({ k, i, img: m, at: null })); }), mix = [9, 3, 12, 6, 0, 8, 14, 4, 10, 1, 13, 5, 7, 2, 11];
  mix.forEach((q, i) => { strips[q].home = i; }); const X0 = 192 - SN * SW / 2, TX = i => 5 + i * 25, TY = 118, slots = Array(SN).fill(null); let drag = null, moved = 0, sx, sy, dx, dy, done = 0, cur = 0, wrong = 0, glow = null;
  const pos = s => s === drag && moved ? [s.x, s.y] : s.at == null ? [TX(s.home), TY] : [X0 + s.at * SW, 10], free = () => slots.indexOf(null);
  const lift = s => { if (s.at != null) { slots[s.at] = null; s.at = null; } };
  const drop = (s, i) => { if (done) return; if (s.k) { lift(s); sfx.brush(); return tip(SHEETS[s.k].why); } if (i < 0) return; lift(s); if (slots[i]) lift(slots[i]); slots[i] = s; s.at = i; if (glow === s) glow = null; A.hiss(.06, 2600, .2); check(); };
  const check = () => { if (slots.some(s => !s)) return; if (slots.every((s, i) => s.i === i)) return finish(); wrong++; tip(['The right seven strips in the wrong order. The letters should run on from one to the next.', 'The red pencil line climbs from left to right without a break. Follow it.'][wrong % 2 ? 0 : 1]); };
  const finish = async () => { if (done) return; done = 1; drag = null; strips.forEach(lift); strips.filter(s => !s.k).forEach(s => { slots[s.i] = s; s.at = s.i; }); sfx.get(); await wait(2600); v.end(wrong); };
  const v = {
    hint: 'Three sheets went through together. Find the seven strips of page thirteen and put them in order. Tap a strip to put it up there. Tap it again to take it back.', kh: 'Keys: left and right choose, up and down change rows, E moves a strip.', slots, strips,
    stage: () => strips.filter(s => !s.k && s.at != null).length < SN ? 0 : 1,
    hints: s => s ? ['The words should run on from one strip to the next.', 'Follow the red pencil line. It climbs from left to right.', `Read the top line: “Dětský transport”. ${(() => { const i = slots.findIndex((q, n) => !q || q.i !== n); return `Strip ${i + 1} from the left is the first one out of place.`; })()}`]
      : Object.defineProperty(['Three sorts of paper. Look at the colour before you try to read anything.', 'Page thirteen is yellow paper with black type. Leave the grey ones with blue lines, and the ones with violet ink.', ''], 2, { get() { glow = strips.find(q => !q.k && q.at == null); return 'This one, shining. It belongs to page thirteen.'; } }),
    key(k) { if (done) return false; const tray = strips.filter(s => s.at == null).sort((a, b) => a.home - b.home); if (k === 'up') { cur = -1 - Math.max(0, Math.min(SN - 1, 3)); return true; } if (k === 'down') { cur = 0; return true; }
      if (k === 'left' || k === 'right') { const d = k === 'left' ? -1 : 1; if (cur < 0) cur = -1 - Math.max(0, Math.min(SN - 1, -1 - cur + d)); else cur = Math.max(0, Math.min(tray.length - 1, cur + d)); return true; }
      if (k === 'act') { if (cur < 0) { const s = slots[-1 - cur]; if (s) { lift(s); sfx.brush(); } } else if (tray[cur]) { drop(tray[cur], free()); cur = Math.min(cur, strips.filter(s => s.at == null).length - 1); } return true; } },
    down(x, y) { if (done) return; const s = strips.find(s => { const [a, b] = pos(s); return x >= a && x < a + SW && y >= b && y < b + SH; }); if (!s) return; drag = s; moved = 0; sx = x; sy = y; [s.x, s.y] = pos(s); dx = s.x - x; dy = s.y - y; },
    move(x, y, h) { if (!drag || !h) return; if (Math.hypot(x - sx, y - sy) > 4) moved = 1; if (moved) { drag.x = Math.round(x + dx); drag.y = Math.round(y + dy); } },
    up() { const s = drag; if (!s) return; drag = null; if (!moved) { if (s.at != null) { lift(s); sfx.brush(); } else drop(s, free()); return; } moved = 0; if (s.y < 66) drop(s, Math.max(0, Math.min(SN - 1, Math.round((s.x - X0) / SW)))); else { lift(s); sfx.brush(); } },
    draw(g, t) {
      g.drawImage(darkTable(), 0, 0);
      R(g, '#120c09', X0 - 3, 7, SN * SW + 6, SH + 6); for (let i = 0; i < SN; i++) R(g, i % 2 ? '#211710' : '#1a120d', X0 + i * SW, 10, SW, SH);
      const put = s => { const [x, y] = pos(s), up = s === drag && moved; R(g, 'rgba(0,0,0,.45)', x + 1 + up * 2, y + 1 + up * 3, SW, SH); g.drawImage(s.img.canvas, s.i * SW, 0, SW, SH, x, y, SW, SH); if (!done) { R(g, 'rgba(0,0,0,.28)', x + SW - 1, y, 1, SH); R(g, 'rgba(255,240,200,.18)', x, y, 1, SH); } if (s === glow && Math.sin(t * 6) > -.3) { R(g, '#ffdb7a', x, y, SW, 2); R(g, '#ffdb7a', x, y + SH - 2, SW, 2); R(g, '#ffdb7a', x, y, 2, SH); R(g, '#ffdb7a', x + SW - 2, y, 2, SH); } };
      for (const s of strips) if (s !== drag) put(s); if (drag) put(drag);
      if (G.kb && !done) { const s = cur < 0 ? null : strips.filter(s => s.at == null).sort((a, b) => a.home - b.home)[cur], x = cur < 0 ? X0 + (-1 - cur) * SW : s ? TX(s.home) : -40; R(g, '#ffdb7a', x + 4, cur < 0 ? 106 : 111, SW - 8, 3); }
    }
  };
  v.solve = finish; return runView(v);
}

// ---- two ears, and the lamp again --------------------------------------------
const EARS = (() => {
  const X0 = 40, Y0 = 26, w = 304, h = 156, CX = [112, 272], CY = 104; let made;
  const marks = [
    { id: 'even', x: 112, y: 62, r: 26, see: (dx, dy, d) => Math.max(0, Math.abs(dx) / d - .8) * 5.5 },
    { id: 'print', x: 112, y: 148, r: 20, see: (dx, dy, d) => Math.max(0, (d - 150) / 16) },
    { id: 'wild', x: 268, y: 70, r: 34, see: (dx, dy, d) => Math.max(0, Math.abs(dy) / d - .55) * 3.4 }];
  for (const m of marks) m.vis = (lx, ly) => { const dx = lx - m.x, dy = ly - m.y; return Math.min(1, m.see(dx, dy, Math.max(1, Math.hypot(dx, dy)))); };
  const G2 = (a, b) => Math.exp(-((a / b) ** 2));
  function build() {
    const base = new Float32Array(w * h), rel = marks.map(() => new Float32Array(w * h)), on = new Uint8Array(w * h), way = x => 71 + Math.sin(x / 7) * 5 + (noise(x / 5, 4) - .5) * 13;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = i + X0, y = j + Y0, k = j * w + i, n = x < 192 ? 0 : 1, u = (x - CX[n]) / 48, v = (y - CY) / 68, r = Math.hypot(u * (1 + .22 * v) + .1 * v * v, v); if (r + (u > .5 ? (fbm(x / 6 + n * 40, y / 6) - .5) * .5 * (u - .5) : 0) > 1) continue; on[k] = 1;
      const a = Math.atan2(v, u), rim = G2(r - .84, .12) * (1 - .65 * G2(a - 1, .5)), ah = G2(Math.hypot((u + .02) / .62, (v + .02) / .66) - .82, .15) * (.15 + .85 / (1 + Math.exp((u - .22) * 12)));
      base[k] = 12 * Math.sqrt(Math.max(.03, 1 - r * r)) + 13 * rim + 9 * ah - 13 * G2(u - .14, .3) * G2(v - .12, .3) - 8 * G2(u - .3, .12) * G2(v - .12, .13) + 9 * G2(u - .62, .14) * G2(v - .14, .16) + 6 * G2(u, .4) * G2(v - .74, .2) + fbm(x / 12 + n * 30, y / 12) * 3 + fbm(x / 4, y / 4 + n * 9) * .9;
      if (n === 0 && y > 40 && y < 84) for (let c = 0; c < 5; c++) rel[0][k] -= 2.2 * G2(x - (92 + c * 10) - (noise(y / 5, c * 7) - .5) * 4, 1);
      if (n === 0) { const e = Math.hypot((x - 112) / 15, (y - 148) / 12); if (e < 1) rel[1][k] = (Math.abs(y - 150 - (x - 112) * .6) < 1.1 && Math.abs(x - 112) < 11 ? 1.3 : Math.sin(e * 21 + Math.atan2(y - 148, x - 112)) * 1.05) * Math.min(1, (1 - e) * 5); }
      if (n === 1) { rel[2][k] -= 2.8 * G2(y - way(x), 1.1) * (x < 306 ? 1 : 0); if (x > 262) rel[2][k] -= 2.2 * G2(y - way(262) - (x - 262) * .9 - (noise(x / 4, 9) - .5) * 9, 1) * (x < 288 ? 1 : 0); if (x < 258) rel[2][k] -= 1.8 * G2(y - way(258) + (258 - x) * .7 + (noise(x / 4, 2) - .5) * 9, 1) * (x > 236 ? 1 : 0); }
    }
    return made = { base, rel, on };
  }
  return { X0, Y0, w, h, marks, get: () => made || build(), hit(x, y) { const i = Math.round(x) - X0, j = Math.round(y) - Y0; return i >= 0 && j >= 0 && i < w && j < h && !!this.get().on[j * w + i]; } };
})();
const readEars = () => lampHunt(EARS, {
  even: ['Five cracks, all the same width, all the same distance apart.', 'I’ve met this before. It was dried in an oven.'],
  print: ['A fingerprint, low on the lobe.', 'It has a line through it. A scar.'],
  wild: ['One long crack, and it goes wherever it likes.', 'Nobody hurried this one. It took its time.'] }, {
  cv: 'earsCv', start: [170, 12], shadow: [[112, 104, 50, 68], [272, 104, 50, 68]], at: { even: [14, 62], print: [370, 148], wild: [268, 12] },
  hint: 'One of these is four hundred years old. Drag the lamp, then tap whatever shows. There are three marks to find.', hints: {
    even: ['Start with the left ear, along the top. Bring the lamp in from different sides.', 'These marks run up and down, so they need light from the left or the right.', 'Drag the lamp to the far left edge, level with the top of the left ear. Then tap the top of that ear.'],
    print: ['Something on the left ear is very shallow. A near lamp drowns it.', 'Look at the lobe of the left ear, with the lamp as far away as it will go.', 'Drag the lamp to the far right edge, low down. Then tap the lobe of the left ear.'],
    wild: ['The right ear has a mark too. Try the lamp above and below it.', 'It runs sideways, so it only shows with the lamp straight above or straight below.', 'Drag the lamp to the top edge, straight above the right ear. Then tap the upper part of that ear.'] } });

// ---- whose thumb? --------------------------------------------------------------
const PRINTS = [{ dir: 1, scar: 0 }, { dir: -1, scar: 1 }, { dir: 1, scar: 1, ok: 1 }, { loop: 1, dir: 1, scar: 1 }];
function fingerprint(o, s, ink, gap) { // s = height in pixels
  const g = mk(Math.round(s * .8), s), cx = s * .4, cy = s * .47; for (let y = 0; y < s; y++) for (let x = 0; x < s * .8; x++) {
    const u = (x - cx) / s, v = (y - cy) / s; if ((u / .37) ** 2 + ((v - .02) / .47) ** 2 > 1 + (_h(x >> 1, y >> 1) - .5) * .12) continue; const U = u * o.dir, wob = (fbm(x / s * 5, y / s * 5) - .5) * 1.6;
    const q = o.loop ? Math.hypot(U * 1.3 + Math.max(0, v) * .55, Math.min(0, v) * 1.05) * 88 + wob : Math.hypot(u * 1.15, v * .92) * 88 + Math.atan2(v, U) + wob, cut = o.scar && Math.abs(v - .1 - u * .75) < .022 && Math.abs(u) < .27;
    const c = cut ? gap : Math.sin(q) > -.05 ? ink : gap; if (c) R(g, c, x, y, 1, 1);
  } return g.canvas;
}
function matchPrint() {
  const cards = PRINTS.map((o, i) => ({ ...o, x: 196 + (i % 2) * 88, y: 8 + (i / 2 | 0) * 102 })), big = fingerprint(PRINTS[2], 138, '#5e3f2b', '#c39a72'), pics = PRINTS.map(o => fingerprint(o, 74, '#25222c', '')); let done = 0, sel = 0, no = [], lit = null;
  const WHY = ['The same whorl. But there’s no scar on this one.', 'The scar is there, but the whorl turns the other way.', '', 'The scar is right. The pattern isn’t: these lines come in and go out again on the same side.'];
  const pick = async i => { if (done || no.includes(i)) return; if (!cards[i].ok) { no.push(i); sfx.snap(); return tip(WHY[i]); } done = 1; sfx.get(); lit = i; await wait(1800); v.end(no.length); };
  const v = {
    hint: 'On the left, the print from the ear. On the right, four cards from the cabinet, with the names covered. Tap the one that matches.', kh: 'Keys: arrows choose, E picks.',
    hints: () => ['Two things to compare: which way the lines turn, and the scar.', 'Follow the spiral out from the middle. On the ear it winds the same way as only two of the cards.', 'One of those two has no scar. It’s the other: bottom row, on the left.'],
    key(k) { if (done) return false; if (k === 'left' || k === 'right') sel = (sel & 2) | (k === 'right' ? 1 : 0); else if (k === 'up' || k === 'down') sel = (sel & 1) | (k === 'down' ? 2 : 0); else if (k === 'act') pick(sel); else return false; return true; },
    down(x, y) { const i = cards.findIndex(c => x >= c.x && x < c.x + 82 && y >= c.y && y < c.y + 96); if (i >= 0) pick(i); },
    draw(g, t) {
      g.drawImage(darkTable(), 0, 0); R(g, '#0d0907', 20, 12, 146, 188); C(g, '#a57c57', 92, 104, 70, 88); C(g, '#c39a72', 90, 100, 64, 82); g.drawImage(big, 36, 34);
      cards.forEach((c, i) => { const ok = lit === i, dead = no.includes(i); R(g, '#0d0907', c.x + 2, c.y + 2, 82, 96); R(g, dead ? '#6b6350' : '#b7a981', c.x, c.y, 82, 96); g.globalAlpha = dead ? .4 : 1; g.drawImage(pics[i], c.x + 11, c.y + 3); g.globalAlpha = 1; R(g, ok ? '#d6c9a0' : '#2b2420', c.x + 6, c.y + 80, 70, 12); if (ok) type(g, 'STONE  1965', c.x + 10, c.y + 90, 11, '#211c1a', 1); if ((ok && Math.sin(t * 7) > -.4) || (G.kb && sel === i && !done)) { R(g, '#ffdb7a', c.x, c.y, 82, 2); R(g, '#ffdb7a', c.x, c.y + 94, 82, 2); R(g, '#ffdb7a', c.x, c.y, 2, 96); R(g, '#ffdb7a', c.x + 80, c.y, 2, 96); } });
    }
  };
  v.solve = () => { no = []; pick(2); }; return runView(v);
}

// ---- close-ups made of paper and clay --------------------------------------------
PIC.earback = () => cached('picear', () => { const g = mk(); g.save(); g.translate(W, 0); g.scale(-1, 1); g.drawImage(clayArt(.25), 0, 0); g.restore(); [...'צפון'].forEach((c, i) => { const x = 262 - i * 38; heb(g, c, x + 1, 89, 34, '#8a6a50'); heb(g, c, x, 88, 34, '#120b09'); }); for (let i = 0; i < 5; i++) { R(g, '#120b09', 150 + i * 24, 124, 6, 25); R(g, '#8a6a50', 156 + i * 24, 125, 1, 25); } return g.canvas; });
PIC.page40 = () => cached('pic40', () => {
  const g = mk(); R(g, '#0d0a0a', 0, 0, W, H); P(g, '#060505', 70, 10, 318, 4, 324, 216, 74, 216); P(g, '#b9ab84', 66, 8, 314, 2, 320, 216, 70, 216); for (let i = 0; i < 1400; i++) R(g, i % 2 ? '#afa078' : '#c2b58f', 72 + _h(i, 5) * 238, 8 + _h(i, 6) * 208, 2, 1);
  type(g, 'KRAJSKÁ SPRÁVA', 84, 24, 11, '#2a2422'); type(g, '40', 288, 26, 16, '#8c2f2f', 1); type(g, 'ZPRÁVA', 84, 44, 18, '#1d1817', 1); type(g, 'okres Břeclav', 172, 44, 13, '#2a2422'); R(g, '#5a4e3c', 84, 50, 214, 1);
  ['Obec zbořena.', 'Terén zaminován.', 'Podloží se propadá.', 'Vstup zakázán.'].forEach((s, i) => type(g, s, 84, 68 + i * 17, 14, '#1d1817'));
  const ink = '#26345c', seven = (x, y) => { L(g, ink, x, y, x + 9, y - 1, 1); L(g, ink, x + 9, y - 1, x + 3, y + 14, 1); L(g, ink, x + 2, y + 7, x + 10, y + 5, 1); L(g, ink, x, y, x - 1, y + 3, 1); }; L(g, ink, 214, 122, 217, 119); L(g, ink, 217, 119, 217, 134); seven(222, 120); R(g, ink, 233, 133, 2, 2); seven(239, 120); R(g, ink, 250, 133, 2, 2); type(g, '1964', 256, 134, 15, ink);
  type(g, 'Ověřeno:', 84, 154, 12, '#2a2422'); ['1969', '1974', '1979', '1984', '1989'].forEach((s, i) => { const x = 84 + i * 45; g.strokeStyle = '#8a4040'; g.lineWidth = 1; g.strokeRect(x + .5, 160.5 + (i % 2) * 3, 38, 17); type(g, s, x + 5, 173 + (i % 2) * 3, 13, '#8a4040'); let a = x + 2; for (let q = 0; q < 6; q++) L(g, '#22242e', a + q * 5, 192 + (_h(q, 7) * 8 | 0), a + q * 5 + 5, 192 + (_h(q + 1, 7) * 8 | 0)); });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const d = Math.hypot((x - 170) / 200, (y - 80) / 150) + BAYER[(y & 3) * 4 + (x & 3)] * .12; if (d > .75) R(g, `rgba(5,4,8,${Math.min(.85, Math.floor((d - .75) * 8) / 8 + .12)})`, x, y, 1, 1); } return g.canvas;
});
