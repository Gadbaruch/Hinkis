// Rules only, no drawing. Fixed 60 Hz steps. tools/solve_wall.js runs this same file.
const T = 40, PW = 22, PH = 54;
const PHY = { run: 4.8, ground: .75, air: .5, stop: .8, g: .62, jump: 13, cut: .45, maxFall: 13, slide: 1.6, wjx: 5.8, wjy: 12, reach: 9, coy: 9 };
const MAT = { a: 1, b: 1, c: 1 }, OVER = { x: 'a', y: 'b' }; // x and y are the same mats, hung under the sky // offering mats: every mat of a letter must be weighed down to hold that letter's gate open
const SIGN = { l: 'legs', s: 'sky', d: 'djed', k: 'ka', w: 'great', n: 'small', u: 'white', r: 'red', B: 'both', F: 'falcon', S: 'star', f: 'god', h: 'heart', m: 'feather', D: null, o: null };
// The Two Lands. South wears the white crown, north the red. The land whose crown you wear stands out of the wall as solid stone;
// the other sinks back into it and is only a drawing.
const LAND = { W: 'white', R: 'red' }, crownish = g => g === 'white' || g === 'red' || g === 'both', BACK = 26;

// Size is rank. The swallow writes "great" and the sparrow "small": whoever holds one, or wears it, is drawn that size.
const DIM = { great: [32, 84], small: [11, 26], own: [PW, PH] }, dim = c => DIM[c === 'great' || c === 'small' ? c : 'own'];
const GAIT = { great: { ...PHY, run: 4.4, jump: 14, g: .66 }, small: { ...PHY, run: 4.4, jump: 11, g: .45 }, feather: { ...PHY, g: .5, maxFall: 3.2 } }, gait = P => P.carry === 'feather' ? GAIT.feather : P.w === 32 ? GAIT.great : P.w === 11 ? GAIT.small : PHY;
const SCALE = { great: 2, small: .5 };

// A crowd is ground too. Whoever carries something flat, or has a broad back, can be stood on: [width, height of the top]
const FOLK = { porter: [72, 88], ox: [100, 60], skiff: [150, 14], hippo: [86, 12], leaf: [62, 3] };
function loadRoom(def) {
  const g = def.map, h = g.length, w = Math.max(...g.map(r => r.length)), L = { def, w, h, grid: [], spikes: [], plinths: [], breads: [], torches: [], guards: [], cats: [], mats: [], gates: (def.gates || []).map(g => ({ x: g.x * T, y: g.y * T, h: g.h * T, ch: g.ch })), exit: null, start: null, knife: null, lands: [], lid: [] };
  for (let y = 0; y < h; y++) { L.grid.push([]); for (let x = 0; x < w; x++) {
    const c = g[y][x] || '#', p = { x: x * T + 20, y: (y + 1) * T }; L.grid[y].push(c === '#' || c === '=' || c in LAND ? c : '.');
    if (c === 'P') L.start = p; else if (c === 'E') L.exit = p; else if (c === 'K') L.knife = p; else if (c === '^') L.spikes.push(p); else if (c === 'v') L.spikes.push({ x: p.x, y: y * T, up: 1 }); else if (c in OVER) L.mats.push({ x: p.x, y: y * T, up: 1, ch: OVER[c] }); else if (c === '*') L.breads.push(p);
    else if (c === 'T') L.torches.push(p); else if (c === 'G') L.guards.push({ ...p, dir: -1 }); else if (c === 'g') L.guards.push({ ...p, dir: 1 }); else if (c === 'C') L.cats.push(p); else if (c in SIGN) L.plinths.push({ ...p, sign: SIGN[c], door: c === 'D' }); else if (c in MAT) L.mats.push({ ...p, ch: c });
  } }
  L.blocks = (def.blocks || []).map(b => ({ x: b.x * T, y: b.y * T, w: b.w * T, h: b.h * T, sign: b.sign || null, dir: b.dir || 1, boat: b.boat, pan: b.pan, loose: b.loose || 0, peg: b.peg ? { x: b.peg[0] * T + 20, y: (b.peg[1] + 1) * T } : null }));
  L.beams = (def.beams || []).map(b => ({ ...b, x: b.x * T, y: b.y * T, w: b.w * T, h: b.h * T, vx: b.vx || 0, vy: b.vy || 0 })); L.eyes = (def.eyes || []).map(e => ({ ...e, x0: e.x0 * T, x1: e.x1 * T, y0: e.y0 * T, y1: (e.y1 ?? e.y0) * T, r: e.r || 74 }));
  L.water = def.water ? def.water * T : 1e9;
  L.folk = (def.folk || []).map(d => { const q = FOLK[d.k], wet = d.k === 'skiff' || d.k === 'hippo' || d.k === 'leaf'; return { ...d, x: d.x * T, y: wet ? L.water : (d.y + 1) * T, x0: (d.x0 ?? d.x) * T, x1: (d.x1 ?? d.x) * T, sp: d.sp || 0, w: q ? q[0] : 0, h: q ? q[1] : 0 }; });
  L.lid = L.grid.map(r => r.map(() => -1));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = L.grid[y][x]; if (!(c in LAND) || L.lid[y][x] >= 0) continue; let n = 1, m = 1; while (L.grid[y][x + n] === c && L.lid[y][x + n] < 0) n++; while (y + m < h && L.grid[y + m].slice(x, x + n).every(q => q === c)) m++; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) L.lid[y + j][x + i] = L.lands.length; L.lands.push({ x: x * T, y: y * T, w: n * T, h: m * T, c: LAND[c] }); }
  return L;
}
function newState(L) {
  const S = { x: L.start.x, y: L.start.y, w: PW, h: PH, vx: 0, vy: 0, face: 1, gr: 0, on: -1, coy: 0, buf: 0, held: 0, wall: 0, last: 0, lock: 0, wc: 0, ws: 0, hold: 0, carry: null, bound: L.knife ? 1 : 0, t: 0, got: 0, dead: 0, win: 0, ev: null,
    pl: L.plinths.map(p => p.sign), bl: L.blocks.map(b => ({ x: b.x, y: b.y, w: b.w, h: b.h, vy: 0, dir: b.dir, sign: b.sign, tied: b.peg ? 1 : 0, dx: 0, dy: 0, gr: 1 })), gu: L.guards.map(g => ({ x: g.x, y: g.y, dir: g.dir, st: 0, tm: 0, dead: 0 })), boss: null, cats: L.cats.map(c => ({ x: c.x, y: c.y, vy: 0, dir: -1, st: 0, tm: 0, gr: 1 })), birds: [], curse: 0, ka: null, kaT: 0, gt: L.gates.map(() => 0), mt: L.mats.map(() => 0), ix: 0, crown: L.def.crown || null, both: L.def.both ? 1 : 0, god: L.def.god ? 1 : 0, star: L.def.star ? 1 : 0, out: 0, lit: 0, up: 0, fl: 1, tilt: L.def.scales ? L.def.scales.tilt : 0, calm: 0, dark: 0, kn: null, ld: L.lands.map(q => q.c === L.def.crown ? 1 : 0), names: [], fire: [], chip: 0, fo: L.folk.map(d => ({ x: d.x, y: d.y - d.h, dir: d.dir || 1, s: 0 })), fr: -1, hid: 0 };
  if (L.def.boss) { const b = L.def.boss; S.boss = { x: b.x * T, y: b.y * T, dir: -1, st: 'wake', tm: b.wake || 110, hp: 3, sc: b.kind === 'captain' ? .8 : b.kind === 'king' ? .94 : 1, sg: b.kind === 'vizier' ? 'great' : null, vy: 0 }; S.stones = (b.stones || []).map(s => ({ st: 'hang', y: s.y * T, vy: 0, tm: 0 })); S.shock = []; S.names = (b.names || []).map(() => 3); if (b.kind === 'apep') { S.boss.s = 0; S.boss.path = null; S.boss.cuts = []; S.boss.a = 0; S.boss.sc = 1; S.kn = { i: 0, st: 0 }; } }
  return S;
}
function cloneState(S) { const n = { ...S, pl: S.pl.slice(), bl: S.bl.map(b => ({ ...b })), gu: S.gu.map(g => ({ ...g })), cats: S.cats.map(c => ({ ...c })), birds: S.birds.map(b => ({ ...b })), ev: S.ev ? [] : null, gt: S.gt.slice(), mt: S.mt.slice(), ld: S.ld.slice(), names: S.names.slice(), fire: S.fire.map(f => ({ ...f })), fo: S.fo.map(f => ({ ...f })), ka: S.ka && { ...S.ka }, kn: S.kn && { ...S.kn } }; if (S.boss) { n.boss = { ...S.boss }; n.stones = S.stones.map(s => ({ ...s })); n.shock = S.shock.map(s => ({ ...s })); } return n; }
const say = (S, e, x, y) => { if (S.ev) S.ev.push({ e, x: x ?? S.x, y: y ?? S.y }); };

const tile = (L, tx, ty) => tx < 0 || tx >= L.w ? '#' : ty < 0 ? '#' : ty >= L.h ? '.' : L.grid[ty][tx];
const rockAt = (L, S, i, j) => { const c = tile(L, i, j); return c === '#' || c in LAND && !!S.ld[L.lid[j][i]]; };
// does a rectangle touch rock (or another stone)? returns -1 rock, k+1 stone, 0 free
function hit(L, S, x0, y0, x1, y1, skip = -1) {
  const a = Math.floor((x0 + .01) / T), b = Math.floor((x1 - .01) / T), c = Math.floor((y0 + .01) / T), d = Math.floor((y1 - .01) / T);
  for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) if (rockAt(L, S, i, j)) return -1;
  for (let k = 0; k < S.bl.length; k++) if (k !== skip) { const q = S.bl[k], { w, h } = q; if (x1 > q.x + .01 && x0 < q.x + w - .01 && y1 > q.y + .01 && y0 < q.y + h - .01) return k + 1; }
  for (let k = 0; k < L.gates.length; k++) { const g = L.gates[k], b = g.y + g.h * (1 - S.gt[k]); if (x1 > g.x + .01 && x0 < g.x + T - .01 && y1 > g.y + .01 && y0 < b - .01) return -2 - k; }
  return 0;
}
const body = (L, S, P, x, y, skip) => hit(L, S, x - P.w / 2, y - P.h, x + P.w / 2, y, skip);

const crew = S => (S.out ? S.ka ? [S.ka] : [] : S.ka ? [S, S.ka] : [S]), fall = (S, P, why) => P === S ? die(S, why) : kaLost(S);
function kaLost(S) { if (!S.ka) return; say(S, 'kagone', S.ka.x, S.ka.y); S.ka = null; S.kaT = 80; }
// What a stone does is whatever is written on it.
// a stone swells or shrinks to the size written on it, from its foot up; if the wall or a body will not give way it waits
function swell(L, S, k) {
  const b = S.bl[k], d = L.blocks[k], q = SCALE[b.sign] || 1, go = (v, t, st) => v < t ? Math.min(t, v + st) : Math.max(t, v - st), w = go(b.w, d.w * q, d.w / 14), h = go(b.h, d.h * q, d.h / 14); if (w === b.w && h === b.h) return;
  const y = b.y + b.h - h, dw = w - b.w;
  if (dw <= 0) { b.x -= dw / 2; b.y = y; b.w = w; b.h = h; for (const P of crew(S)) if (P.on === k) P.y = y; return; }
  for (const x of [b.x - dw / 2, b.x - dw, b.x]) {
    if (hit(L, S, x, y, x + w, y + h, k)) continue; const mv = [];
    if (crew(S).every(P => { if (P.on === k) { mv.push([P, P.x, y]); return !body(L, S, P, P.x, y, k); } if (P.x + P.w / 2 <= x + .01 || P.x - P.w / 2 >= x + w - .01 || P.y <= y + .01 || P.y - P.h >= y + h - .01) return true; const px = P.x < x + w / 2 ? x - P.w / 2 : x + w + P.w / 2; mv.push([P, px, P.y]); return !body(L, S, P, px, P.y, k); })) { for (const [P, px, py] of mv) { P.x = px; P.y = py; } b.x = x; b.y = y; b.w = w; b.h = h; return; }
  }
}
// whoever stands on a stone stands on its top, or hangs with their feet on its underside
const seat = (P, b) => P.up ? b.y + b.h + P.h : b.y;
// The balance. A feather weighs nothing; a stone weighs two; you weigh one, and pressing up from underneath takes one away
const WEIGH = s => s === 'feather' ? 0 : 2;
function moveScales(L, S) {
  const D = L.def.scales; if (!D) return; const [i, j] = D.pans, on = p => S.bl.map((b, k) => k).filter(k => k !== i && k !== j && Math.abs(S.bl[k].y + S.bl[k].h - S.bl[p].y) < 4 && S.bl[k].x + S.bl[k].w > S.bl[p].x && S.bl[k].x < S.bl[p].x + S.bl[p].w);
  const load = p => on(p).reduce((a, k) => a + WEIGH(S.bl[k].sign), 0) + (S.on === p || on(p).includes(S.on) ? S.up ? -1 : 1 : 0), d = Math.max(-2, Math.min(2, load(i) - load(j))), want = d / 2 * D.r, nt = S.tilt + Math.max(-1.7, Math.min(1.7, want - S.tilt)), was = S.calm; S.pull = d;
  if (nt !== S.tilt) { const keep = S.bl.map(b => b.y), py = S.y, all = []; for (const [p, s] of [[i, 1], [j, -1]]) { const set = [p, ...on(p)], dy = D.y * T + s * nt - S.bl[p].y; for (const k of set) { S.bl[k].y += dy; all.push(k); } if (set.includes(S.on)) S.y += dy; }
    if (body(L, S, S, S.x, S.y, S.on) || all.some(k => hitRock(L, S, S.bl[k]))) { S.bl.forEach((b, k) => { b.y = keep[k]; }); S.y = py; } else S.tilt = nt; }
  S.calm = d === 0 && Math.abs(S.tilt) < 1 ? 1 : 0; if (S.calm && !was) { say(S, 'level', D.x * T, D.top * T); for (const g of S.gu) g.st = 6; }
}
const hitRock = (L, S, b) => hit(L, { ...S, bl: [] }, b.x, b.y, b.x + b.w, b.y + b.h);
function moveStones(L, S) {
  moveScales(L, S);
  for (let k = 0; k < S.bl.length; k++) {
    const b = S.bl[k], _ = swell(L, S, k), { w, h } = b, ox = b.x, oy = b.y; b.dx = b.dy = 0;
    if (L.blocks[k].loose) { // mortar that gave up long ago: it holds for a breath, drops, and is there again a little later
      const d = L.blocks[k], n = b.lo || 0; b.vy = b.vy || 0; b.gr = 1;
      if (!n) { if (crew(S).some(P => P.on === k && P.gr)) { b.lo = 1; say(S, 'crack', b.x + w / 2, b.y + h); } }
      else if (n < d.loose) { b.lo++; } else if (n < 1000) { b.lo++; b.vy = Math.min(11, b.vy + .55); b.y += b.vy; if (hitRock(L, S, b) || b.y > L.h * T) { say(S, 'crumble', b.x + w / 2, Math.min(b.y + h, L.h * T)); b.y = 1e5; b.vy = 0; b.lo = 1000; } }
      else if (++b.lo > 1090 && !crew(S).some(P => P.x + P.w / 2 > d.x && P.x - P.w / 2 < d.x + w && P.y > d.y - 2 && P.y - P.h < d.y + h + 2)) { b.y = d.y; b.lo = 0; say(S, 'setback', b.x + w / 2, b.y); }
      continue; }
    if (b.tied || b.sign === 'djed' || L.blocks[k].pan) { b.vy = 0; b.gr = 1; continue; }
    const boat = L.blocks[k].boat;
    if (boat) { b.vy = 0; if (S.on === k && !b.go) { b.go = 1; say(S, 'sail', b.x, b.y); } if (b.go && b.x < boat.to * T) { b.x = Math.min(boat.to * T, b.x + boat.sp); if (S.t % 50 === 0) say(S, 'oar', b.x, b.y + h); } } else
    if (b.sign === 'god' && S.up) { // it serves the god: it falls the way he falls
      b.vy = Math.max(-9, b.vy - .5); let ny = b.y + b.vy; const q = hit(L, S, b.x, ny, b.x + w, ny + h, k);
      if (q) { const bot = q > 0 ? S.bl[q - 1].y + S.bl[q - 1].h : (Math.floor((ny + .01) / T) + 1) * T; if (b.vy < -3) say(S, 'thud', b.x + w / 2, bot); b.vy = 0; b.gr = 1; ny = Math.min(b.y, bot); if (hit(L, S, b.x, ny, b.x + w, ny + h, k)) ny = b.y; } else b.gr = 0; b.y = ny; } else
    if (b.sign === 'sky') { b.vy = 0; const ny = b.y - 1.6; if (!hit(L, S, b.x, ny, b.x + w, ny + h, k)) b.y = ny; else b.y = Math.ceil((b.y - 1.6) / T - .001) * T > b.y ? b.y : Math.max(ny, Math.min(b.y, Math.ceil((ny) / T) * T)); if (hit(L, S, b.x, b.y, b.x + w, b.y + h, k)) b.y = oy; b.gr = 0; }
    else {
      b.vy = Math.min(b.sign === 'feather' ? 1.2 : 9, b.vy + .5); let ny = b.y + b.vy, q = hit(L, S, b.x, ny, b.x + w, ny + h, k);
      if (q) { const top = q < 0 ? Math.floor((ny + h - .01) / T) * T : S.bl[q - 1].y; if (b.vy > 3) { say(S, 'thud', b.x + w / 2, top); } b.vy = 0; b.gr = 1; ny = Math.max(b.y, top - h); if (hit(L, S, b.x, ny, b.x + w, ny + h, k)) ny = b.y; } else b.gr = 0;
      b.y = ny;
      if (b.sign === 'legs' && b.gr) { const nx = b.x + b.dir * 1.4; if (hit(L, S, nx, b.y, nx + w, b.y + h, k)) { b.dir = -b.dir; say(S, 'tap', b.x + (b.dir < 0 ? w : 0), b.y + h); } else b.x = nx; }
      if (b.sign === 'ka' && b.gr && S.ix) { let nx = b.x - S.ix * 2.4; const e = S.ix > 0 ? Math.ceil(b.x / T - 1) * T : Math.floor(b.x / T + 1) * T; if ((nx - e) * S.ix < 0) nx = e; if (!hit(L, S, nx, b.y, nx + w, b.y + h, k)) b.x = nx; }
    }
    b.dx = b.x - ox; b.dy = b.y - oy;
    for (const P of crew(S)) {
      if (P.on === k) { // carry the rider
        if (!body(L, S, P, P.x + b.dx, seat(P, b), k)) P.x += b.dx;
        if (!body(L, S, P, P.x, seat(P, b), k)) P.y = seat(P, b); else if (P.up ? b.dy > 0 : b.dy < 0) { b.y = oy; b.dy = 0; b.vy = 0; P.y = P.up ? Math.max(P.y, seat(P, b)) : Math.min(P.y, b.y); } // a rising stone waits rather than press its rider to the roof
      }
      // shove or crush whoever is in the way
      if (P.x + P.w / 2 > b.x + .01 && P.x - P.w / 2 < b.x + w - .01 && P.y > b.y + .01 && P.y - P.h < b.y + h - .01 && P.on !== k) {
        if (b.vy > 1.5 && P.y - P.h > oy + h - 14 || b.vy < -1.5 && P.y < oy + 14) { fall(S, P, 'crush'); if (S.dead) return; continue; }
        const px = P.x < b.x + w / 2 ? b.x - P.w / 2 : b.x + w + P.w / 2; if (P.y - b.y < 12 && !body(L, S, P, P.x, b.y)) P.y = b.y; else if (Math.abs(px - P.x) < 16 && !body(L, S, P, px, P.y)) P.x = px; else { fall(S, P, 'crush'); if (S.dead) return; }
      }
    }
    for (const c of S.cats) if (c.x + 13 > b.x && c.x - 13 < b.x + w && c.y > b.y + 2 && c.y - 24 < b.y + h - 2) { const n = c.x < b.x + w / 2 ? b.x - 13 : b.x + w + 13; if (hit(L, S, n - 12, c.y - 24, n + 12, c.y - 1)) c.y = b.y; else c.x = n; }
    for (const g of S.gu) if (!g.dead && g.x + 12 > b.x && g.x - 12 < b.x + w && g.y > b.y + 2 && g.y - 56 < b.y + h - 2) { if (b.gr && Math.abs(b.dx) > 0) { g.x += b.dx * 2; g.dir = Math.sign(b.dx); if (hit(L, S, g.x - 12, g.y - 56, g.x + 12, g.y)) { g.dead = 1; say(S, 'squash', g.x, g.y); } } else { g.dead = 1; say(S, 'squash', g.x, g.y); } }
  }
}

// a land rises only where nothing stands in its way; until then it waits. Feet that are almost on top are set down on it
function moveLands(L, S) {
  L.lands.forEach((q, i) => {
    if (S.crown !== q.c) { S.ld[i] = 0; return; } if (S.ld[i]) return;
    const inn = (x, w, y0, y1) => x + w > q.x + .01 && x - w < q.x + q.w - .01 && y1 > q.y + .01 && y0 < q.y + q.h - .01;
    for (const P of crew(S)) if (inn(P.x, P.w / 2, P.y - P.h, P.y) && P.y - q.y < 14 && P.vy >= 0 && !body(L, S, P, P.x, q.y)) P.y = q.y;
    if (crew(S).some(P => inn(P.x, P.w / 2, P.y - P.h, P.y)) || S.bl.some(b => inn(b.x + b.w / 2, b.w / 2, b.y, b.y + b.h)) || S.gu.some(g => !g.dead && inn(g.x, 12, g.y - (g.st === 5 ? BACK : 56), g.y))) return;
    S.ld[i] = 1;
  });
}
const turnLands = S => { S.crown = S.crown === 'white' ? 'red' : 'white'; say(S, 'lands'); };
// a king lives as long as his name is written. The ring you can reach, if there is anything left in it
const nameNear = (L, S) => { const B = S.boss; return B && B.hp && B.st !== 'wake' && L.def.boss.names ? L.def.boss.names.findIndex((n, i) => i === 3 - B.hp && S.names[i] > 0 && Math.abs(n[0] * T - S.x) < 46 && Math.abs(n[1] * T - S.y) < 40) : -1; };

// a god may fall either way, but must touch stone between one turn and the next
// The last secret: a carving is only held in the wall by believing in it. With the star you can step out in front of the stone.
// Nothing stops you there and nothing carries you, and when the light is spent the wall takes you back, wherever you are
const OUTT = 68;
function leave(L, S) { if (!S.fl) return say(S, 'no'); S.out = OUTT; S.fl = 0; S.gr = S.coy = S.buf = S.wall = S.last = S.hold = S.wc = S.lock = 0; S.on = S.fr = -1; S.vy = Math.max(-5, Math.min(3, S.vy)); say(S, 'leave', S.x, S.y - S.h / 2); }
function enter(L, S, must) {
  const o = [0, 6, -6, 12, -12, 18, -18]; let best = null, bd = 1e9; for (const dx of o) for (const dy of o) { const d = dx * dx + dy * dy; if (d < bd && !body(L, S, S, S.x + dx, S.y + dy)) { bd = d; best = [dx, dy]; } }
  if (!best) return must ? (S.out = 0, die(S, 'sealed')) : say(S, 'no'); S.x += best[0]; S.y += best[1]; S.out = 0; S.vy = Math.min(S.vy, 0) * .6; S.held = 1; say(S, 'enter', S.x, S.y - S.h / 2);
}
const beamOn = (b, t) => !b.p || (t + (b.ph || 0)) % b.p < b.on, eyeAt = (e, t) => { const n = Math.hypot(e.x1 - e.x0, e.y1 - e.y0) || 1, q = ((t * (e.sp || 1.5) + (e.ph || 0) * n * 2) % (n * 2)) / n, u = q < 1 ? q : 2 - q, k = u * u * (3 - 2 * u); return [e.x0 + (e.x1 - e.x0) * k, e.y0 + (e.y1 - e.y0) * k]; };
function float(L, S, inp) {
  let tx = inp.x * 4.6, ty = (inp.down ? 3.2 : 0) - (inp.jump ? 3.4 : 0); if (inp.x) S.face = inp.x; const cy = S.y - S.h / 2; S.lit = 0;
  for (const b of L.beams) if (beamOn(b, S.t) && S.x > b.x && S.x < b.x + b.w && cy > b.y && cy < b.y + b.h) { S.lit = 1; tx += b.vx; ty += b.vy; }
  S.vx += Math.max(-.45, Math.min(.45, tx - S.vx)); S.vy += Math.max(-.4, Math.min(.4, ty - S.vy)); S.x = Math.max(T, Math.min((L.w - 1) * T, S.x + S.vx)); S.y = Math.max(T + S.h, Math.min(L.h * T - 4, S.y + S.vy)); S.held = inp.jump ? 1 : 0;
  if (S.lit) S.out = OUTT; else if (--S.out <= 0) { S.out = 1; enter(L, S, 1); }
}
function flip(L, S) { if (!S.fl) return say(S, 'no'); S.up = S.up ? 0 : 1; S.fl = 0; S.gr = S.coy = S.buf = S.wall = S.last = S.hold = S.wc = S.lock = 0; S.on = -1; S.vy *= .35; say(S, 'flip', S.x, S.up ? S.y : S.y - S.h); }
function holderNear(L, S) { // the plinth or stone your hands can reach: {k:'p'|'b', i, sign, x, y}
  let best = null, bd = 1e9;
  S.bl.forEach((b, i) => { if (b.tied || L.blocks[i].pan || L.blocks[i].boat || L.blocks[i].loose) return; const { w, h } = b; const on = S.on === i, gapx = Math.max(b.x - (S.x + S.w / 2), S.x - S.w / 2 - (b.x + w), 0), ov = S.y > b.y + 4 && S.y - S.h < b.y + h - 4; const d = on ? 0 : ov && gapx < 16 ? 4 + gapx : 1e9; if (d < bd && (S.carry || b.sign)) { bd = d; best = { k: 'b', i, sign: b.sign, x: b.x + w / 2, y: b.y + h / 2 }; } });
  L.plinths.forEach((p, i) => { const d = Math.abs(p.x - S.x); if (Math.abs(p.y - S.y) < 30 && d < 40 && d < bd && (S.carry || S.pl[i])) { bd = d; best = { k: 'p', i, sign: S.pl[i], x: p.x, y: p.y - 58 }; } });
  const B = S.boss; if (B && B.st === 'stuck' && B.sg && Math.abs(S.x - staffX(B)) < 46 && S.y > B.y - 90) best = { k: 'v', sign: B.sg, x: staffX(B), y: B.y - 40 };
  return best;
}
// your size follows what you hold. Growing needs room: if the wall is too close the sign will not come
function resize(L, S, c) { const [w, h] = dim(c), P = { ...S, w, h }; if (w === S.w) return true; for (const dx of w < S.w ? [0] : [0, -6, 6, -12, 12, -18, 18, -24, 24]) if (w < S.w || !body(L, S, P, S.x + dx, S.y)) { say(S, w > S.w ? 'grow' : 'shrink'); S.x += dx; S.w = w; S.h = h; return true; } return false; }
function pegNear(L, S) { for (let i = 0; i < L.blocks.length; i++) { const p = L.blocks[i].peg; if (p && S.bl[i].tied && Math.abs(p.x - S.x) < 34 && Math.abs(p.y - S.y) < 40) return { i, x: p.x, y: p.y }; }
  if (S.boss && L.def.boss.stones) for (let i = 0; i < L.def.boss.stones.length; i++) { const p = L.def.boss.stones[i].peg; if (S.stones[i].st === 'hang' && Math.abs(p[0] * T + 20 - S.x) < 34 && Math.abs((p[1] + 1) * T - S.y) < 40) return { stone: i, x: p[0] * T + 20, y: (p[1] + 1) * T }; } return null; }
function act(L, S) {
  if (S.out) return enter(L, S);
  if (S.bound) return say(S, 'no');
  if (S.boss && S.kn && S.kn.st === 1 && biteNear(L, S)) return stab(L, S);
  const nm = nameNear(L, S); if (nm >= 0) { if (S.chip) return; S.chip = 22; S.names[nm]--; S.hitName = nm; say(S, 'chisel', L.def.boss.names[nm][0] * T, L.def.boss.names[nm][1] * T - 84 + (2 - S.names[nm]) * 26); return; }
  const p = pegNear(L, S); if (p) { if (p.stone !== undefined) { S.stones[p.stone].st = 'fall'; S.stones[p.stone].vy = 0; } else S.bl[p.i].tied = 0; return say(S, 'cut', p.x, p.y - 20); }
  const h = holderNear(L, S); if (!h) return S.both ? turnLands(S) : S.star ? leave(L, S) : S.god ? flip(L, S) : say(S, 'no');
  if (crownish(h.sign)) { if (h.sign === 'both') { S.both = 1; S.pl[h.i] = null; S.crown = S.crown || 'white'; } else { S.pl[h.i] = S.crown; S.crown = h.sign; } say(S, 'crown', h.x, h.y); return say(S, 'lands'); }
  if (h.sign === 'star') { S.star = 1; S.pl[h.i] = null; say(S, 'crown', h.x, h.y); return; }
  if (h.sign === 'falcon') { S.god = 1; S.pl[h.i] = null; say(S, 'crown', h.x, h.y); return; }
  const g = h.sign; if (!resize(L, S, g)) return say(S, 'no');
  if (h.k === 'v') { S.boss.sg = S.carry; S.carry = g; S.curse = 0; S.boss.st = 'flee'; S.boss.tm = 480; S.boss.vy = 0; return say(S, 'write', h.x, h.y); }
  if (h.k === 'b') S.bl[h.i].sign = S.carry; else S.pl[h.i] = S.carry; S.carry = g; say(S, h.k === 'b' && S.bl[h.i].sign ? 'write' : 'take', h.x, h.y);
}

// A cat does not care who you are, unless you are the size of a sparrow. And no cat walks past a mat with something to eat on it.
function moveCats(L, S) {
  for (const c of S.cats) {
    c.vy = Math.min(12, c.vy + .6); let ny = c.y + c.vy; c.gr = 0;
    if (c.vy >= 0) { const top = Math.floor(ny / T) * T, q = hit(L, S, c.x - 9, ny - 22, c.x + 9, ny), shelf = c.y <= top + .01 && [-8, 8].some(o => tile(L, Math.floor((c.x + o) / T), Math.floor(ny / T)) === '='); if (q > 0) { ny = Math.min(c.y, S.bl[q - 1].y); c.vy = 0; c.gr = 1; } else if (q || shelf) { ny = Math.max(c.y, Math.min(ny, top)); c.vy = 0; c.gr = 1; } }
    else if (hit(L, S, c.x - 9, ny - 24, c.x + 9, ny - 2)) { ny = c.y; c.vy = 0; }
    c.y = ny; if (c.y > L.h * T + 80) continue;
    if (c.st === 3 || S.boss && S.boss.hp > 1) continue;
    const see = (x, y) => Math.abs(x - c.x) < 10 * T && Math.abs(y - c.y) < 5 * T && !hit(L, { ...S, bl: [] }, Math.min(x, c.x), Math.min(y - 14, c.y - 14), Math.max(x, c.x), Math.max(y - 14, c.y - 14) + 1), me = S.w === 11 && see(S.x, S.y), bait = me ? null : S.bl.find(b => b.sign === 'small' && see(b.x + b.w / 2, b.y + b.h)), him = S.boss && S.boss.st === 'flee' && S.boss.sg === 'small', tx = him ? S.boss.x : me ? S.x : bait ? bait.x + bait.w / 2 : null;
    if (tx === null) { if (c.gr) c.st = 0; } else if (c.st === 0) { c.st = 1; c.tm = S.boss ? 44 : 26; c.dir = Math.sign(tx - c.x) || 1; say(S, 'meow', c.x, c.y - 30); }
    else if (c.st === 1) { if (--c.tm <= 0) c.st = 2; } else if (bait && Math.abs(tx - c.x) < bait.w / 2 + 22) c.dir = Math.sign(tx - c.x) || 1;
    else { if (c.gr && Math.abs(tx - c.x) > 6) c.dir = Math.sign(tx - c.x); const nx = c.x + c.dir * (S.boss ? 3 : c.gr ? 3.9 : 4.4), foot = nx + c.dir * 10, solid = hit(L, S, foot - 1, c.y + 1, foot + 1, c.y + 4) || tile(L, Math.floor(foot / T), Math.floor((c.y + 1) / T)) === '=';
      if (!hit(L, S, nx - 12, c.y - 24, nx + 12, c.y - 1) && (solid || !c.gr || me && S.y > c.y + 40)) c.x = nx;
      if (me && c.gr && Math.abs(S.x - c.x) < 84 && S.y < c.y - 20 && S.y > c.y - 110) { c.vy = -9; c.gr = 0; c.miss = 1; say(S, 'pounce', c.x, c.y); } }
    if (c.gr && c.miss && S.boss) { c.miss = 0; c.st = 1; c.tm = 50; } // a cat that has missed pretends it did not
    if (c.gr) for (const m of L.mats) if (Math.abs(m.x - c.x) < 6 && Math.abs(m.y - c.y) < 3 && c.st === 2) { c.st = 3; c.x = m.x; say(S, 'purr', c.x, c.y - 20); }
    if (S.w === 11 && c.st === 2 && Math.abs(S.x - c.x) < 21 && S.y > c.y - 28 && S.y - S.h < c.y) return die(S, 'cat');
  }
}

// people come and go on their own business, boats cross, hippos breathe and go under, and a lotus leaf holds only what is small
function moveFolk(L, S) {
  S.hid = 0;
  S.fo.forEach((f, i) => { const d = L.folk[i], ox = f.x, oy = f.y;
    if (d.sp) { f.x += f.dir * d.sp; if (f.x >= d.x1 || f.x <= d.x0) { f.x = Math.max(d.x0, Math.min(d.x1, f.x)); f.dir = -f.dir; } }
    if (d.k === 'hippo') { const c = (S.t + (d.ph || 0)) % 300; if (c === 176) say(S, 'snort', f.x, f.y); f.s = c < 200 ? Math.max(0, f.s - 1.4) : Math.min(50, f.s + 1.4); }
    if (d.k === 'leaf') f.s = crew(S).some(P => P.fr === i && P.w > 11) ? Math.min(50, f.s + 2.6) : Math.max(0, f.s - 1.5);
    f.y = d.y - d.h + f.s;
    if (d.w) for (const P of crew(S)) if (P.fr === i) { if (!body(L, S, P, P.x + f.x - ox, P.y)) P.x += f.x - ox; if (!body(L, S, P, P.x, P.y + f.y - oy)) P.y += f.y - oy; }
    if (L.def.guard && d.y === S.y && Math.abs(f.x - S.x) < 34) S.hid = 1; // one more figure among many
  });
}

function moveGuards(L, S) {
  for (const g of S.gu) {
    if (g.dead) continue;
    if (L.def.royal) { // before a crown they put their faces to the ground, and nobody looks up while the king can see him
      const foot = o => hit(L, S, g.x + o - 1, g.y + 1, g.x + o + 1, g.y + 4) || tile(L, Math.floor((g.x + o) / T), Math.floor((g.y + 1) / T)) === '=';
      if (!foot(-4) && !foot(4)) { g.vy = Math.min(12, (g.vy || 0) + .6); let ny = g.y + g.vy; if (hit(L, S, g.x - 10, ny - 20, g.x + 10, ny)) { ny = Math.floor(ny / T) * T; if (g.vy > 4) say(S, 'thud', g.x, ny); g.vy = 0; } g.y = ny; if (L.spikes.some(s => Math.abs(s.x - g.x) < 24 && Math.abs(s.y - g.y) < 20)) { g.dead = 1; say(S, 'squash', g.x, g.y); } if (g.y > L.h * T + 60) g.dead = 1; continue; }
      const a = Math.min(g.x, S.x), b = Math.max(g.x, S.x), clear = !hit(L, { ...S, bl: [] }, a, g.y - 44, b, g.y - 40);
      if (g.st === 5) { if (S.crown && clear && b - a < 27 * T) g.tm = 30; else if (--g.tm <= 0) { g.st = 0; say(S, 'up', g.x, g.y); } continue; }
      if (S.crown && clear && Math.abs(S.y - g.y) < 34 && (S.x - g.x) * g.dir > 0 && b - a < 8 * T) { g.st = 5; g.tm = 30; say(S, 'bow', g.x, g.y); continue; }
    }
    if (g.st === 6) continue; // the scales are level: nothing for her tonight
    const dx = S.x - g.x, dy = Math.abs(S.y - g.y), wanted = !L.def.scene && (!L.def.guard || S.carry), seen = wanted && !S.hid && dy < 34 && dx * g.dir > 0 && Math.abs(dx) < 8 * T && !hit(L, S, Math.min(g.x, S.x), g.y - 44, Math.max(g.x, S.x), g.y - 40);
    if (g.st === 0 && seen) { g.st = 1; g.tm = 24; say(S, 'spot', g.x, g.y - 60); }
    else if (g.st === 1) { if (--g.tm <= 0) { g.st = 2; g.tm = 70; } }
    else if (g.st === 2) { if (seen) g.tm = 70; else if (--g.tm <= 0) g.st = 0; }
    if (g.st !== 1) {
      const sp = g.st === 2 ? 4 : 1.2, nx = g.x + g.dir * sp, foot = nx + g.dir * 12;
      if (hit(L, S, nx - 12, g.y - 56, nx + 12, g.y) || !(hit(L, S, foot - 1, g.y + 1, foot + 1, g.y + 4) || tile(L, Math.floor(foot / T), Math.floor((g.y + 1) / T)) === '=')) { if (g.st === 2) { if (--g.tm <= 0) g.st = 0; } else g.dir = -g.dir; } else g.x = nx;
    }
    if (wanted && Math.abs(S.x - g.x) < (L.def.divine ? 40 : 24) && S.y > g.y - 54 && S.y - S.h < g.y) return die(S, 'caught');
  }
}
// Apep, who swallows the sun every night. He comes out of the stone, strikes at the side you stand on, and his teeth stick in it.
// A scribe never drew this snake without knives in it: there are three knives in the room.
const ALEN = 430, apepAt = (B, s) => { const p = B.path, i = Math.max(0, Math.min(p.length - 1, s / 8)), a = Math.floor(i), b = Math.min(p.length - 1, a + 1), t = i - a; return [p[a][0] + (p[b][0] - p[a][0]) * t, p[a][1] + (p[b][1] - p[a][1]) * t]; };
function apepPath(x0, y0, n0, x1, y1, n1, k0 = 250, k1 = 220) { // a curve that leaves one face of the wall squarely and meets another the same way, in even steps
  const q = [], o = []; for (let i = 0; i <= 90; i++) { const t = i / 90, u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; q.push([a * x0 + b * x0 + c * x1 + d * x1, a * y0 + b * (y0 + n0 * k0) + c * (y1 + n1 * k1) + d * y1]); }
  let need = 0; o.push(q[0]); for (let i = 1; i < q.length; i++) { const [ax, ay] = q[i - 1], dx = q[i][0] - ax, dy = q[i][1] - ay, l = Math.hypot(dx, dy); let at = 8 - need; while (at <= l) { o.push([ax + dx * at / l, ay + dy * at / l]); at += 8; } need = l - (at - 8); } o.push(q[90]); return o; }
const biteNear = (L, S) => { const B = S.boss; if (!B || B.st !== 'stuck') return false; const [x, y] = apepAt(B, B.s); return Math.abs(x - S.x) < 78 && Math.abs(y - (S.y - S.h / 2)) < 80; };
function stab(L, S) { const B = S.boss, [x, y] = apepAt(B, B.s); S.kn = { i: S.kn.i + 1, st: 0 }; S.carry = null; B.cuts = [...B.cuts, 46 + B.cuts.length * 40]; B.hp--; B.st = 'hurt'; B.tm = B.hp ? 46 : 1e9; say(S, 'smash', x, y); if (!B.hp) { S.dark = 0; say(S, 'fall', x, y); } }
function moveApep(L, S) {
  const B = S.boss, D = L.def.boss, fl = D.y * T, ce = D.top * T, rage = 3 - B.hp, len = B.path ? (B.path.length - 1) * 8 : 0, me = [S.x, S.y - S.h / 2]; if (!B.hp) { B.sc += (.34 - B.sc) * .06; return; } B.tm--;
  const near = (s, r) => { const [x, y] = apepAt(B, s); return Math.abs(x - S.x) < S.w / 2 + r && Math.abs(y - me[1]) < S.h / 2 + r; };
  const kn = D.knives[S.kn.i]; if (kn && !S.kn.st && Math.abs(kn[0] * T - S.x) < 26 && Math.abs((kn[1] ? ce + 27 : fl - 27) - me[1]) < 44) { S.kn.st = 1; S.carry = 'knife'; say(S, 'free', kn[0] * T, kn[1] ? ce + 24 : fl - 24); }
  const holes = D.holes, out = h => [h[0] * T, h[1] ? ce : fl, h[1] ? 1 : -1];
  if (B.st === 'wake') { if (B.tm <= 0) { B.st = 'hide'; B.tm = 20; } return; }
  if (B.st === 'hide') { if (B.tm > 0) return; B.a++;
    if (rage === 2 && !S.dark && !B.ate) { B.ate = 1; const h = holes[1], [x, y, n] = out(h); B.path = apepPath(x, y, n, D.sun[0] * T, D.sun[1] * T, 1, 120, 40); B.s = 0; B.st = 'gulp'; say(S, 'omen', x, y); return; }
    if (rage && B.turn !== 1) { B.turn = 1; B.n = rage; const f = holes.filter(h => !h[1]), c = holes.filter(h => h[1]), far = l => l.slice().sort((p, q) => Math.abs(q[0] * T - S.x) - Math.abs(p[0] * T - S.x)), up = B.a % 2, a = out(far(up ? c : f)[0]), b = out(far(up ? f : c).at(-1)); B.path = apepPath(...a, ...b, 380, 380); B.st = 'coil'; B.s = -rage * 0; B.tm = 46 - rage * 6; say(S, 'omen', a[0], a[1]); return; }
    const pick = holes.map(out).filter(h => Math.abs(h[0] - S.x) > 110).sort((p, q) => Math.abs(p[0] - S.x) - Math.abs(q[0] - S.x)), h = pick[B.a % Math.min(3, pick.length)]; B.h = h; B.path = apepPath(...h, h[0], h[1] + h[2] * 60, -h[2], 20, 20); B.s = 0; B.st = 'peek'; B.tm = B.fast ? 34 - rage * 2 : 58 - rage * 6; B.fast = 0; say(S, 'rumble', h[0], h[1]); }
  else if (B.st === 'peek') { B.s = Math.min(46, B.s + 2.4); if (B.tm <= 0) { const h = B.h, tx = Math.max(D.x0 * T + 36, Math.min(D.x1 * T - 36, S.x + S.vx * (6 + rage * 9))), a = Math.abs(tx - h[0]) < 90 ? h[0] + (tx < h[0] ? -90 : 90) : tx; B.path = apepPath(...h, a, S.up ? ce : fl, S.up ? 1 : -1); B.st = 'strike'; say(S, 'hiss', h[0], h[1]); } }
  else if (B.st === 'strike') { B.s = Math.min(len, B.s + 9.6 + rage * 1.1); if (near(B.s, 11) || near(B.s - 26, 10)) return die(S, 'bite'); if (B.s >= len) { const [x, y] = apepAt(B, len); if (B.n > 0) { B.n--; B.fast = 1; B.st = 'back'; say(S, 'thud', x, y); } else { B.turn = 0; B.st = 'stuck'; B.tm = 120 - rage * 14; say(S, 'slam', x, y); } } }
  else if (B.st === 'stuck') { if (B.tm <= 0) B.st = 'back'; }
  else if (B.st === 'hurt') { if (B.tm <= 0) B.st = 'back'; }
  else if (B.st === 'back') { B.s -= B.fast ? 20 : 13; if (B.s <= 0) { B.s = 0; B.path = null; B.st = 'hide'; B.tm = B.fast ? 8 : 44 - rage * 10; } }
  else if (B.st === 'gulp') { B.s = Math.min(len, B.s + 6); if (B.s >= len) { S.dark = 1; B.st = 'back'; B.tm = 0; const [x, y] = apepAt(B, len); say(S, 'gulp', x, y); } }
  else if (B.st === 'coil') { if (B.tm > 0) return; B.s += 7 + rage * .6; for (let s = B.s; s > Math.max(0, B.s - ALEN); s -= 16) if (s <= len && near(s, 9)) return die(S, 'bite'); if (B.s - ALEN > len) { B.path = null; B.s = 0; B.st = 'hide'; B.tm = 40 - rage * 8; } }
}

// The captain of the guard: a wall of hide and a long spear. Nothing you carry can hurt him, but the block over the false door
// is held by two offering mats, and only two of you can stand on both. Each hit moves the offering to the other pair.
function moveCaptain(L, S) {
  const B = S.boss, D = L.def.boss, rage = 3 - B.hp, x0 = D.x0 * T, x1 = D.x1 * T, fl = D.y * T, cx = D.crush * T; B.tm--;
  if (!S.fall) S.fall = { st: 'hang', y: 64, vy: 0, tm: 0 }; const f = S.fall = { ...S.fall };
  const pair = D.mats[Math.min(2, rage)]; S.pair = pair.map(m => crew(S).some(P => P.gr && Math.abs(P.x - m[0] * T) < 34 && Math.abs(P.y - m[1] * T) < 3) ? 1 : 0);
  if (f.st === 'hang' && B.hp && S.pair[0] && S.pair[1]) { f.st = 'fall'; f.vy = 4; say(S, 'cut', cx, f.y); }
  else if (f.st === 'fall') { f.vy = Math.min(24, f.vy + 1.6); f.y += f.vy;
    if (B.hp && B.st !== 'down' && Math.abs(cx - B.x) < 62 + bossW(B) / 2 && f.y + 60 > B.y - bossH(B)) { B.hp--; B.st = 'down'; B.tm = 110; f.st = 'gone'; f.tm = 60; say(S, 'smash', cx, B.y - bossH(B)); if (!B.hp) { B.tm = 1e9; say(S, 'fall', B.x, B.y); } }
    else { for (const P of crew(S)) if (Math.abs(P.x - cx) < 70 && P.y - P.h < f.y + 60 && P.y > f.y) fall(S, P, 'crush'); if (S.dead) return; if (f.y + 60 >= fl) { f.st = 'gone'; f.tm = 90; say(S, 'thud', cx, fl); } } }
  else if (f.st === 'gone') { if (--f.tm <= 0) { f.st = 'hoist'; f.y = -70; } } else if (f.st === 'hoist') { f.y += 2; if (f.y >= 64) { f.y = 64; f.st = 'hang'; } }
  if (!B.hp) { B.sc += (.36 - B.sc) * .06; return; }
  B.sc += ([.8, .72, .62][rage] - B.sc) * .08; const dx = S.x - B.x;
  if (B.st === 'wake') { if (B.tm <= 0) { B.st = 'walk'; B.tm = 200; } }
  else if (B.st === 'down') { if (B.tm <= 0) { B.st = 'walk'; B.tm = 170; } return; }
  else if (B.st === 'walk') { if (Math.abs(dx) > 10) B.dir = Math.sign(dx); B.x = Math.max(x0 + 34, Math.min(x1 - 34, B.x + B.dir * (1.5 + rage * .35))); if (B.tm <= 0 && Math.abs(S.y - B.y) < 90) { B.st = 'aim'; B.tm = 46 - rage * 6; say(S, 'raise', B.x, B.y - bossH(B)); } }
  else if (B.st === 'aim') { if (B.tm <= 0) { B.st = 'charge'; B.tm = 400; } }
  else if (B.st === 'charge') { const nx = B.x + B.dir * (5 + rage * .5); if (nx < x0 + 34 || nx > x1 - 34) { B.st = 'rest'; B.tm = 80 - rage * 10; say(S, 'slam', B.x + B.dir * 34, B.y); } else B.x = nx; }
  else if (B.st === 'rest' && B.tm <= 0) { B.st = 'walk'; B.tm = 150 - rage * 25; }
  for (const P of B.st === 'charge' ? crew(S) : [S]) { const lunge = B.st === 'charge' ? 46 * B.sc : 0; if (Math.abs(P.x - B.x - B.dir * lunge / 2) < bossW(B) / 2 + 4 + lunge / 2 && P.y > B.y - bossH(B) + 24) fall(S, P, 'club'); if (S.dead) return; }
}
// The overseer: carved three times your size because that is how rank is drawn. Every stone that lands on him takes some rank away.
const bossH = B => 168 * B.sc, bossW = B => 56 * B.sc;
// The vizier: the great one, because the swallow on his staff says so. When the staff sticks in the ground, take his greatness.
const staffX = B => B.x + B.dir * (60 + 85 * B.sc) * .8;
function moveVizier(L, S) {
  const B = S.boss, D = L.def.boss, rage = 3 - B.hp, x0 = D.x0 * T, x1 = D.x1 * T, dx = S.x - B.x; B.tm--;
  S.birds = S.birds.filter(b => { b.x += b.vx; b.y += b.vy; b.vy += .05; b.l--; if (Math.abs(b.x - S.x) < 12 + S.w / 2 && b.y > S.y - S.h - 10 && b.y < S.y + 8 && S.carry !== 'great') { if (S.carry !== 'small') { S.carry = 'small'; resize(L, S, 'small'); } S.curse = 200; say(S, 'cursed'); return false; } return b.l > 0 && b.x > x0 - 20 && b.x < x1 + 20 && b.y < D.y * T; });
  if (S.curse && --S.curse === 0 && S.carry === 'small') { if (resize(L, S, null)) S.carry = null; else S.curse = 20; }
  if (!B.hp) { B.sc += (.3 - B.sc) * .06; return; }
  const want = B.sg === 'great' ? [1, .86, .74][rage] : B.sg ? .24 : .42; B.sc += (want - B.sc) * .1; const reach = 60 + 85 * B.sc, sp = 1.5 + rage * .4;
  if (B.st === 'wake') { if (B.tm <= 0) { B.st = 'walk'; B.tm = 80; } return; }
  if (B.st === 'down') { if (B.tm <= 0) { B.st = 'walk'; B.tm = 60; } return; }
  if (B.st === 'flee') { // nothing left of him but a small man in a long robe
    B.y += B.vy; B.vy += .62; const fl = D.y * T; if (B.y >= fl) { B.y = fl; B.vy = 0; } const g = B.y === fl, v = B.sg ? 2.9 : 3.95 + rage * .12;
    if (g && B.tm < 440) { const wall = B.x < x0 + 60 && dx > 0 || B.x > x1 - 60 && dx < 0; if (wall && Math.abs(dx) < 200) { B.dir = Math.sign(dx); B.vy = -12.5 - rage * .4; say(S, 'jump', B.x, B.y); } else if (!wall && Math.abs(dx) < 420) B.dir = -Math.sign(dx) || 1; }
    B.x = Math.max(x0 + 20, Math.min(x1 - 20, B.x + B.dir * (g ? v : v * 1.35)));
    if (B.tm < 440 && Math.abs(dx) < 16 + S.w / 2 && B.y > S.y - S.h - 6 && B.y - 54 < S.y || B.sg === 'small' && S.cats.some(c => c.st === 2 && Math.abs(c.x - B.x) < 26 && Math.abs(c.y - B.y) < 40)) { B.hp--; B.y = fl; say(S, 'caught', B.x, B.y - 40); if (!B.hp) { B.st = 'down'; B.tm = 1e9; B.sg = null; say(S, 'fall', B.x, B.y); return; } B.st = 'down'; B.tm = 100; B.dir = Math.sign(dx) || 1; }
    else if (B.tm > 0) return; else { B.st = 'walk'; B.y = fl; B.tm = 90; say(S, 'raise', B.x, B.y - 40); }
    B.sg = 'great'; S.back = { x: S.x, y: S.y - 80, t: 0 }; if (S.carry === 'great') { S.carry = null; resize(L, S, null); } return; }
  if (B.st === 'walk') { if (Math.abs(dx) > 8) B.dir = Math.sign(dx); B.x = Math.max(x0 + 40, Math.min(x1 - 40, B.x + B.dir * sp)); if (B.tm <= 0) { B.a = (B.a || 0) + 1; if (B.a % 3 && Math.abs(dx) < reach && S.y > B.y - 100) { B.st = 'lift'; B.tm = 42 - rage * 5; say(S, 'raise', B.x, B.y - bossH(B)); } else if (B.a % 3 === 0 || Math.abs(dx) > 190 || S.y < B.y - 100) { B.st = 'throw'; B.tm = 46; B.n = Math.min(2, 1 + rage); B.a = 3; say(S, 'raise', B.x, B.y - bossH(B)); } } }
  else if (B.st === 'throw') { if (B.tm <= 0) { const y = B.y - bossH(B) * .8, x = B.x + B.dir * 40 * B.sc, a = Math.atan2(S.y - 24 - y, S.x - x), v = 4.6 + rage * .3; S.birds.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - .6, l: 400 }); say(S, 'tweet', x, y); if (--B.n > 0) B.tm = 26; else { B.st = 'walk'; B.tm = 110 - rage * 12; } } }
  else if (B.st === 'lift') { if (B.tm <= 0) { B.st = 'stuck'; B.tm = 105 - rage * 12; say(S, 'slam', staffX(B), B.y); if ((S.x - B.x) * B.dir > -10 && Math.abs(dx) < reach + 14 && S.y > B.y - 90) return die(S, 'club'); } }
  else if (B.st === 'stuck' && B.tm <= 0) { B.st = 'walk'; B.tm = 70 - rage * 8; }
  if (Math.abs(S.x - B.x) < bossW(B) / 2 + S.w / 2 - 4 && S.y > B.y - bossH(B) + 20) die(S, 'club');
}
// The king. Nothing touches him: he lives because his name is written, three times, each in its ring. Cut the names out.
const KSC = [.94, .8, .66], KREACH = B => 50 + 80 * B.sc;
function moveKing(L, S) {
  const B = S.boss, D = L.def.boss, fl = D.y * T, x0 = D.x0 * T, x1 = D.x1 * T, dx = S.x - B.x; let rage = 3 - B.hp; if (S.chip) S.chip--;
  if (B.hp && S.hitName >= 0 && S.names[S.hitName] === 0) { S.hitName = -1; B.hp--; B.st = 'down'; B.tm = 85; S.fire = []; S.shock = []; say(S, 'smash', B.x, B.y - bossH(B)); if (!B.hp) { B.tm = 1e9; say(S, 'fall', B.x, B.y); } return; }
  S.fire = S.fire.filter(f => { f.x += f.vx; f.y += f.vy; f.l--; if (Math.abs(f.x - S.x) < S.w / 2 + 6 && f.y > S.y - S.h - 3 && f.y < S.y + 3) { die(S, 'fire'); return false; } if (hit(L, S, f.x - 5, f.y - 5, f.x + 5, f.y + 5)) { say(S, 'fizz', f.x, f.y); return false; } return f.l > 0; }); if (S.dead) return;
  S.shock = S.shock.filter(q => { q.x += q.d * (4.2 + rage * .4); q.l--; if (Math.abs(q.x - S.x) < 18 && S.y > fl - 24) die(S, 'shock'); return q.l > 0 && q.x > x0 && q.x < x1; }); if (S.dead) return;
  if (!B.hp) { B.sc += (.34 - B.sc) * .06; return; }
  B.sc += (KSC[rage] - B.sc) * .08; B.tm--;
  if (B.st === 'wake') { if (B.tm <= 0) { B.st = 'walk'; B.tm = 90; } return; }
  if (B.st === 'down') { if (B.tm <= 0) { B.st = 'walk'; B.tm = 30; } return; }
  if (B.st === 'walk') { if (Math.abs(dx) > 12) B.dir = Math.sign(dx); if (Math.abs(dx) > 30 || S.y > fl - 100) B.x = Math.max(x0 + 40, Math.min(x1 - 40, B.x + B.dir * (1.25 + rage * .3)));
    if (B.tm <= 0) { B.a = (B.a || 0) + 1; if (Math.abs(dx) < KREACH(B) + 30 && S.y > fl - 150) { B.st = 'raise'; B.tm = 44 - rage * 4; say(S, 'raise', B.x, B.y - bossH(B)); } else if (rage && B.a % 3 === 0) { B.st = 'turn'; B.tm = 58; say(S, 'omen', B.x, B.y - bossH(B)); } else { B.st = 'spit'; B.tm = 42 - rage * 4; B.n = 1 + rage; say(S, 'hiss', B.x, B.y - bossH(B)); } } }
  else if (B.st === 'raise') { if (B.tm <= 0) { B.st = 'slam'; B.tm = 44 - rage * 4; const hx = B.x + B.dir * KREACH(B) * .8; say(S, 'slam', hx, B.y); for (const d of [-1, 1]) S.shock.push({ x: hx, d, l: 170 }); if (dx * B.dir > -10 && Math.abs(dx) < KREACH(B) + 14 && S.y > B.y - 70) return die(S, 'club'); } }
  else if (B.st === 'slam') { if (B.tm <= 0) { B.st = 'walk'; B.tm = 90 - rage * 10; } }
  else if (B.st === 'spit') { if (Math.abs(dx) > 12) B.dir = Math.sign(dx); if (B.tm <= 0) { const x = B.x + B.dir * 16 * B.sc, y = B.y - bossH(B) * .98, a = Math.atan2(S.y - 26 - y, S.x - x), v = 4.6 + rage * .5; S.fire.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 260 }); say(S, 'fire', x, y); if (--B.n > 0) B.tm = 30; else { B.st = 'walk'; B.tm = 74 - rage * 8; } } }
  else if (B.st === 'turn') { if (B.tm <= 0) { turnLands(S); B.st = 'walk'; B.tm = 50; } }
  if (Math.abs(S.x - B.x) < bossW(B) / 2 + S.w / 2 - 6 && S.y > B.y - bossH(B) + 16) die(S, 'club');
}
// Set is not a carving. He goes in and out of the wall as he likes, and only out there can anyone lay a hand on him.
// Inside it he levels his staff and burns a line through the stone. The third time, somebody takes hold of the staff.
function moveSeth(L, S) {
  const B = S.boss, D = L.def.boss, fl = D.y * T, x0 = D.x0 * T + 50, x1 = D.x1 * T - 50, dx = S.x - B.x, rage = 3 - B.hp, me = S.y - S.h / 2; if (!B.hp) { B.o = Math.max(0, (B.o || 0) - .04); return; } B.tm--; B.o = B.o || 0;
  const strike = () => S.out && Math.abs(dx) < 54 && me > B.y - 178 && me < B.y + 62, face = () => { if (Math.abs(dx) > 8) B.dir = Math.sign(dx); };
  if (B.st === 'wake') { face(); if (B.tm <= 0) { B.st = 'walk'; B.tm = 70; } return; }
  if (B.st === 'hurt') { B.o = Math.max(0, B.o - .05); B.y += (fl - B.y) * .12; if (B.tm <= 0) { B.y = fl; B.st = 'walk'; B.tm = 60; B.a = B.hp === 1 ? 1 : 0; } return; }
  if (B.st === 'held') { B.o += (1 - B.o) * .08; if (strike()) { B.hp = 0; B.st = 'down'; B.tm = 1e9; S.out = Math.max(S.out, 30); say(S, 'smash', B.x, B.y - 90); say(S, 'fall', B.x, B.y); } return; }
  if (B.st === 'walk') { face(); if (Math.abs(dx) > 150) B.x = Math.max(x0, Math.min(x1, B.x + B.dir * (1.9 + rage * .3))); if (B.tm <= 0) { B.a = (B.a || 0) + 1; if (B.a % 3) { B.st = 'aim'; B.tm = B.hp === 1 && B.a === 2 ? 96 : 56 - rage * 6; B.n = rage ? 2 : 1; B.h = B.a % 2 ? 30 : 84; say(S, 'raise', B.x, fl - 130); } else { B.st = 'out'; B.tm = 170 - rage * 14; say(S, 'leave', B.x, fl - 90); } } }
  else if (B.st === 'aim') { if (B.hp === 1 && B.a === 2) { if (B.tm <= 0) { B.st = 'held'; B.tm = 1e9; say(S, 'held', B.x + B.dir * 70, fl - 90); } } else if (B.tm <= 0) { B.st = 'burn'; B.tm = 26; say(S, 'burn', B.x + B.dir * 90, fl - B.h); } }
  else if (B.st === 'burn') { if (!S.out && dx * B.dir > 30 && S.y > fl - B.h - 9 && S.y - S.h < fl - B.h + 9) return die(S, 'burn'); if (B.tm <= 0) { if (--B.n > 0) { face(); B.st = 'aim'; B.tm = 34; B.h = B.h === 30 ? 84 : 30; say(S, 'raise', B.x, fl - 130); } else { B.st = 'walk'; B.tm = 80 - rage * 14; } } }
  else if (B.st === 'out') { B.o = Math.min(1, B.o + .05); face(); B.y += (fl - 74 - B.y) * .05; if (B.tm > 34) B.x += Math.max(-2.1 - rage * .35, Math.min(2.1 + rage * .35, dx * .04)); if (B.o > .6 && strike()) { B.hp--; B.st = 'hurt'; B.tm = 80; S.vx = B.dir * 6; S.vy = -2; say(S, 'smash', B.x, B.y - 90); return; } if (B.tm <= 0) { B.st = 'press'; B.tm = 16; } }
  else if (B.st === 'press') { B.o = Math.max(0, B.o - .07); B.y += (fl - B.y) * .3; if (B.tm <= 0) { B.y = fl; B.o = 0; S.shock = [{ x: B.x - 30, d: -1, l: 0 }, { x: B.x + 30, d: 1, l: 0 }]; say(S, 'slam', B.x, fl); B.st = 'rest'; B.tm = 70 - rage * 10; } }
  else if (B.st === 'rest') { if (B.tm <= 0) { B.st = 'walk'; B.tm = 60 - rage * 10; } }
  for (const q of S.shock) { q.x += q.d * 5.2; q.l++; if (!S.out && Math.abs(q.x - S.x) < 24 && S.y > fl - 26) return die(S, 'shock'); } S.shock = S.shock.filter(q => q.l < 60);
  if (!S.out && B.st !== 'out' && B.st !== 'hurt' && (B.o || 0) < .3 && Math.abs(dx) < 38 && S.y > B.y - 150) die(S, 'club');
}
function moveBoss(L, S) {
  if (L.def.boss.kind === 'seth') return moveSeth(L, S);
  if (L.def.boss.kind === 'apep') return moveApep(L, S);
  if (L.def.boss.kind === 'king') return moveKing(L, S);
  if (L.def.boss.kind === 'vizier') return moveVizier(L, S);
  if (L.def.boss.kind === 'captain') return moveCaptain(L, S);
  const B = S.boss, D = L.def.boss, rage = 3 - B.hp, x0 = D.x0 * T, x1 = D.x1 * T; if (!B) return;
  D.stones.forEach((d, i) => { const s = S.stones[i], fl = D.y * T, cx = d.x * T;
    if (s.st === 'fall') { s.vy = Math.min(15, s.vy + .8); s.y += s.vy;
      if (B.hp > 0 && B.st !== 'down' && Math.abs(cx - B.x) < 38 + bossW(B) / 2 && s.y + 60 > B.y - bossH(B)) { B.hp--; B.st = 'down'; B.tm = 100; s.st = 'gone'; s.tm = 420; say(S, 'smash', cx, B.y - bossH(B)); if (!B.hp) { B.tm = 1e9; say(S, 'fall', B.x, B.y); } }
      else if (s.y + 60 >= fl) { s.st = 'gone'; s.tm = 300; say(S, 'thud', cx, fl); if (Math.abs(S.x - cx) < 48 && S.y > fl - 70) return die(S, 'crush'); }
      else if (Math.abs(S.x - cx) < 40 && S.y - S.h < s.y + 60 && S.y > s.y) return die(S, 'crush'); }
    else if (s.st === 'gone' && --s.tm <= 0) { s.st = 'hoist'; s.y = d.y * T - 120; } else if (s.st === 'hoist') { s.y += 1.5; if (s.y >= d.y * T) { s.y = d.y * T; s.st = 'hang'; } } });
  S.shock = S.shock.filter(q => { q.x += q.d * (4.4 + rage * .5); q.l--; if (Math.abs(q.x - S.x) < 18 && S.y > D.y * T - 24) die(S, 'shock'); return q.l > 0 && q.x > x0 && q.x < x1; });
  if (!B.hp) { B.sc += (.36 - B.sc) * .06; return; }
  const want = [1, .84, .68][rage]; B.sc += (want - B.sc) * .08;
  const reach = 60 + 85 * B.sc; B.tm--;
  if (B.st === 'wake') { if (B.tm <= 0) { B.st = 'walk'; B.tm = 60; } }
  else if (B.st === 'down') { if (B.tm <= 0) { B.st = 'walk'; B.tm = 40; } return; }
  else if (B.st === 'walk') { const dx = S.x - B.x; if (Math.abs(dx) > 8) B.dir = Math.sign(dx); B.x = Math.max(x0 + 40, Math.min(x1 - 40, B.x + B.dir * (1.7 + rage * .55))); if (B.tm <= 0 && (Math.abs(dx) < reach || B.tm < -200 + rage * 40)) { B.st = 'raise'; B.tm = 44 - rage * 7; say(S, 'raise', B.x, B.y - bossH(B)); } }
  else if (B.st === 'raise') { if (B.tm <= 0) { B.st = 'slam'; B.tm = 14; const hx = B.x + B.dir * reach * .8; say(S, 'slam', hx, B.y); for (const d of rage ? [-1, 1] : [B.dir]) S.shock.push({ x: hx, d, l: 170 }); } }
  else if (B.st === 'slam') { if ((S.x - B.x) * B.dir > -10 && Math.abs(S.x - B.x) < reach + 14 && S.y > B.y - 70) return die(S, 'club'); if (B.tm <= 0) { B.st = 'rest'; B.tm = 46 - rage * 8; } }
  else if (B.st === 'rest' && B.tm <= 0) { B.st = 'walk'; B.tm = 50; }
  if (Math.abs(S.x - B.x) < bossW(B) / 2 + 6 && S.y > B.y - bossH(B) + 20) die(S, 'club');
}

function reachWall(L, S, P) { for (const d of [P.face, -P.face]) { const a = P.x + d * P.w / 2, b = a + d * PHY.reach; if (hit(L, S, Math.min(a, b), P.y - P.h + 4, Math.max(a, b), P.y - 4)) return d; } return 0; }
// one body, moved by one pair of hands. You and your double both go through here
// the great move stones. Edges of the grid catch it, so it drops into a gap its own size
function shove(L, S, k, d) { const b = S.bl[k]; if (b.tied || !b.gr || b.sign === 'djed' || b.sign === 'sky') return; let nx = b.x + d * 1.9; const e = d > 0 ? Math.floor(b.x / T + 1) * T : Math.ceil(b.x / T - 1) * T; if ((nx - e) * d > 0) nx = e; if (!hit(L, S, nx, b.y, nx + b.w, b.y + b.h, k)) { b.x = nx; if (S.t % 9 === 0) say(S, 'drag', nx + b.w / 2, b.y + b.h); } }
function move(L, S, P, inp) {
  const PHY = gait(P), u = P.up ? -1 : 1; P.vy *= u;
  if (P.hold && (P.gr || inp.x !== P.last || --P.hold <= 0)) P.hold = 0;
  if (P.lock > 0) P.lock--; else if (P.hold) { /* late fingers do not pull you back to the wall */ }
  else if (inp.x) { P.face = inp.x; const a = P.gr ? PHY.ground : PHY.air; P.vx += Math.max(-a, Math.min(a, inp.x * PHY.run - P.vx)); }
  else { const a = P.gr ? PHY.stop : PHY.air * .7; P.vx += Math.max(-a, Math.min(a, -P.vx)); }
  const press = inp.jump && !P.held; P.held = inp.jump ? 1 : 0; P.buf = press ? 9 : Math.max(0, P.buf - 1); P.coy = P.gr ? 7 : Math.max(0, P.coy - 1);
  const near = P.gr || P.bound || P.w !== PW ? 0 : P.wall || reachWall(L, S, P); if (near && near !== P.last) { P.ws = near; P.wc = PHY.coy; } else P.wc = P.gr ? 0 : Math.max(0, P.wc - 1);
  if (P.buf && P.coy) { P.vy = -PHY.jump; P.buf = P.coy = P.gr = 0; P.on = -1; say(S, 'jump', P.x, P.y); }
  else if (P.buf && P.wc && P.ws !== P.last && !P.gr) { P.vy = -PHY.wjy; P.vx = -P.ws * PHY.wjx; P.face = -P.ws; P.last = P.ws; P.lock = 9; P.hold = 26; P.wc = P.buf = 0; say(S, 'wall', P.x, P.y); }
  if (!inp.jump && P.vy < -4) P.vy += (-4 - P.vy) * PHY.cut;
  P.vy = Math.min(P.vy + PHY.g, P.w === 11 && inp.jump ? 2.6 : PHY.maxFall); if (P.wall && P.w === PW && inp.x === P.wall && P.vy > PHY.slide && !P.bound) P.vy = PHY.slide; P.vy *= u;
  // sideways
  P.x += P.vx; P.wall = 0; const was = P.gr, py = P.y;
  for (const d of [-1, 1]) { const e = P.x + d * (P.w / 2 + .5), q = hit(L, S, Math.min(e, P.x), P.y - P.h + 1, Math.max(e, P.x), P.y - 1);
    if (q) { let lim; if (q > 0) { const b = S.bl[q - 1]; if (P === S && P.w === 32 && P.gr && inp.x === d) shove(L, S, q - 1, d); lim = d > 0 ? b.x - P.w / 2 : b.x + S.bl[q - 1].w + P.w / 2; } else { const tx = Math.floor(e / T); lim = d > 0 ? tx * T - P.w / 2 : (tx + 1) * T + P.w / 2; } if (Math.abs(P.x - lim) < 24) P.x = lim; if (P.vx * d > 0 && !P.lock) P.vx = 0; P.wall = d; } }
  // up and down
  P.y += P.vy; P.gr = 0; P.on = -1; P.fr = -1; const xa = P.x - P.w / 2 + .5, xb = P.x + P.w / 2 - .5;
  if (u < 0) { const top = P.y - P.h;
    if (P.vy <= 0) { const ty = Math.floor((top - .01) / T); let best = -1e9, on = -1; for (let i = Math.floor(xa / T); i <= Math.floor(xb / T); i++) if (rockAt(L, S, i, ty)) best = (ty + 1) * T;
      for (let k = 0; k < S.bl.length; k++) { const b = S.bl[k], e = b.y + b.h; if (xb > b.x && xa < b.x + b.w && py - P.h >= e - 6 && top <= e + .01 && e >= best) { best = e; on = k; } }
      if (best > -1e9) { P.y = best + P.h; P.gr = 1; P.on = on; if (!was && P.vy < -3) say(S, 'land', P.x, P.y - P.h); P.vy = 0; P.last = 0; } }
    else { const q = hit(L, S, xa, P.y - 6, xb, P.y); if (q) { P.y = q < -1 ? L.gates[-2 - q].y : q > 0 ? S.bl[q - 1].y : Math.floor(P.y / T) * T; P.vy = 0; } } }
  else if (P.vy >= 0) {
    const ty = Math.floor(P.y / T), top = ty * T; let best = 1e9, on = -1;
    for (let i = Math.floor(xa / T); i <= Math.floor(xb / T); i++) { const c = tile(L, i, ty); if (rockAt(L, S, i, ty) || (c === '=' && py <= top + .01 && !inp.down)) best = top; }
    for (const g of S.gu) if (g.st === 5 && !g.dead && Math.abs(P.x - g.x) < 24 && py <= g.y - BACK + 5 && P.y >= g.y - BACK && g.y - BACK < best && !inp.down) best = g.y - BACK;
    let fr = -1; if (!inp.down) S.fo.forEach((f, i) => { const w = L.folk[i].w; if (w && Math.abs(P.x - f.x) < w / 2 + P.w * .3 && py <= f.y + 6 && P.y >= f.y - .01 && f.y < best) { best = f.y; fr = i; } });
    for (let k = 0; k < S.bl.length; k++) { const b = S.bl[k]; if (xb > b.x && xa < b.x + S.bl[k].w && py <= b.y + 6 && P.y >= b.y - .01 && b.y <= best) { best = b.y; on = k; fr = -1; } }
    if (best < 1e9) { P.y = best; P.gr = 1; P.on = on; P.fr = fr; if (!was && P.vy > 3) say(S, 'land', P.x, P.y); P.vy = 0; P.last = 0; }
  } else { const q = hit(L, S, xa, P.y - P.h, xb, P.y - P.h + 6); if (q) { P.y = (q < -1 ? L.gates[-2 - q].y + L.gates[-2 - q].h * (1 - S.gt[-2 - q]) : q > 0 ? S.bl[q - 1].y + S.bl[q - 1].h : (Math.floor((P.y - P.h) / T) + 1) * T) + P.h; P.vy = 0; } }
}
// Your ka steps out of the false door that holds its sign and does everything you do, the other way round. Break it and it comes back.
const kaDoor = (L, S) => L.plinths.findIndex((p, i) => p.door && S.pl[i] === 'ka');
function double(L, S, inp) {
  const d = kaDoor(L, S); if (d < 0) { if (S.ka) say(S, 'kagone', S.ka.x, S.ka.y); S.ka = null; S.kaT = 4; return; }
  if (!S.ka) { if (--S.kaT > 0) return; const p = L.plinths[d]; S.ka = { x: p.x, y: p.y, w: PW, h: PH, vx: 0, vy: 0, face: -S.face, gr: 1, on: -1, coy: 0, buf: 0, held: 1, wall: 0, last: 0, lock: 0, wc: 0, ws: 0, hold: 0, bound: 0, age: 0 }; say(S, 'ka', p.x, p.y); return; }
  S.ka.age++; move(L, S, S.ka, { x: -inp.x, jump: inp.jump, down: inp.down }); if (snake(L, S, S.ka) || S.ka.y > L.h * T + 60) kaLost(S);
}
const snake = (L, S, P) => L.spikes.some(s => Math.abs(s.x - P.x) < 24 && (s.up ? P.y - P.h < s.y + 20 && P.y - P.h / 2 > s.y : 1) && (s.up ? !S.bl.some(b => b.x < s.x && b.x + b.w > s.x && b.y < s.y + 20 && b.y + b.h > s.y + 1) : 1) && (s.up || P.y > s.y - 20 && P.y - P.h / 2 < s.y && !S.bl.some((b, k) => b.x < s.x && b.x + S.bl[k].w > s.x && b.y < s.y - 1 && b.y + S.bl[k].h > s.y - 20)));
function mats(L, S) {
  L.mats.forEach((m, i) => { const on = S.cats.some(c => c.st === 3 && c.x === m.x && Math.abs(c.y - m.y) < 3) || crew(S).some(P => P.gr && P.w > 11 && !P.up === !m.up && Math.abs(P.x - m.x) < 28 && Math.abs(P.y - (m.up ? P.h : 0) - m.y) < 3) || S.gu.some(g => !g.dead && Math.abs(g.x - m.x) < 24 && Math.abs(g.y - m.y) < 3) || S.bl.some((b, k) => b.gr && b.sign !== 'small' && b.sign !== 'feather' && b.x < m.x && b.x + S.bl[k].w > m.x && Math.abs(b.y + (m.up ? 0 : S.bl[k].h) - m.y) < 3); if (!!S.mt[i] !== on) { S.mt[i] = on ? 1 : 0; say(S, on ? 'mat' : 'matup', m.x, m.y); } });
  L.gates.forEach((g, k) => { const open = g.ch === '=' ? S.calm : L.mats.every((m, i) => m.ch !== g.ch || S.mt[i]), was = S.gt[k], q = Math.max(0, Math.min(1, was + (open ? 1 / 16 : -1 / 16))); if (q === was) return; if (q < was) { const b = g.y + g.h * (1 - q), hitP = (x, w, y0, y1) => x + w > g.x && x - w < g.x + T && y1 > g.y && y0 < b; if (crew(S).some(P => hitP(P.x, P.w / 2, P.y - P.h, P.y)) || S.gu.some(u => !u.dead && hitP(u.x, 12, u.y - 56, u.y)) || S.bl.some((c, n) => c.x + S.bl[n].w > g.x && c.x < g.x + T && c.y + S.bl[n].h > g.y && c.y < b)) return; } S.gt[k] = q; if (was === 0 || q === 0) say(S, 'gate', g.x + 20, g.y + g.h); });
}

function step(L, S, inp) {
  if (S.dead || S.win) return; S.t++;
  if (inp.act) act(L, S); if (inp.turn) { if (S.both) turnLands(S); else if (S.star) S.out ? enter(L, S) : leave(L, S); else if (S.god) flip(L, S); } if (S.dead) return; if (L.lands.length) moveLands(L, S);
  if (S.fo.length) moveFolk(L, S); moveStones(L, S); if (S.dead) return;
  S.ix = inp.x; S.out ? float(L, S, inp) : move(L, S, S, inp); if (S.dead) return; if (S.out) for (const e of L.eyes) { const [x, y] = eyeAt(e, S.t); if (Math.hypot(x - S.x, y - S.y + S.h / 2) < e.r) return die(S, 'seen'); } if (S.gr) S.fl = 1; double(L, S, inp); mats(L, S);
  moveCats(L, S); if (S.dead) return; moveGuards(L, S); if (S.dead) return; if (S.boss) { moveBoss(L, S); if (S.dead) return; }
  for (const P of S.ka ? [S, S.ka] : [S]) L.breads.forEach((b, i) => { if (!(S.got >> i & 1) && Math.abs(b.x - P.x) < 28 && Math.abs(b.y - 20 - P.y + P.h / 2) < 42) { S.got |= 1 << i; say(S, 'bread', b.x, b.y - 20); } });
  if (S.bound && Math.abs(L.knife.x - S.x) < 22 && Math.abs(L.knife.y - S.y) < 40) { S.bound = 0; say(S, 'free', L.knife.x, L.knife.y - 30); }
  if (S.out) return;
  if (S.y > L.water + 22) { say(S, 'splash'); return die(S, 'drown'); }
  if (snake(L, S, S)) return die(S, 'spike');
  if (S.y > L.h * T + 60 || S.y < -80) return die(S, 'fell');
  if (L.exit && S.gr && !S.up && Math.abs(L.exit.x - S.x) < 20 && Math.abs(L.exit.y - S.y) < 20 && (!S.boss || !S.boss.hp)) { S.win = 1; say(S, 'win'); }
}
function die(S, why) { if (!S.dead) { S.dead = 1; S.why = why; say(S, 'dead'); } }
if (typeof module !== 'undefined') module.exports = { T, PW, PH, PHY, loadRoom, newState, cloneState, step, holderNear, pegNear, bossH, bossW, kaDoor, staffX, nameNear, biteNear, apepAt, seat, beamOn, eyeAt, OUTT };
