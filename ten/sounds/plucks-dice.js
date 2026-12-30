/* THE PLUCK RECIPES THE DICE ROLL. Written by tools/pack_plucks.js from lab/plucks1, lab/plucks2 and lab/plucks-dice.js: edit those. */
window.TENPLUCKS=(()=>{const LAB={lines:{}};
LAB.tools = rnd => {
  const R = (a, b) => a + rnd() * (b - a), r = (a, b, d = 2) => +R(a, b).toFixed(d);
  const pick = a => a[Math.floor(rnd() * a.length)], P = x => rnd() < x;
  const X = n => XTYPES.indexOf(n), F = n => FTYPES.indexOf(n), W = n => WAVES.indexOf(n);
  const D = n => DTYPES.indexOf(n) - 1, K = n => XFT.indexOf(n), T = n => WTNAMES.indexOf(n);
  /* a fresh patch with NOTHING in it: basePreset arrives with a saw, a lowpass
     at 9k and an amp envelope, and every one of those was once a bug here */
  const make = cat => {
    const p = basePreset('LAB'); p.cat = cat;
    p.osc.forEach(o => { o.amt = 0; }); p.flt.forEach(f => { f.typ = 0; });
    p.env.forEach(e => { e.dst = 0; e.amt = 0; }); p.lfo.forEach(l => { l.dst = 0; l.amt = 0; });
    p.mod.forEach(m => { m.src = 0; });
    p.vox.mode = 1; p._folded = true; p._addr = true;
    const next = (rack, test) => p[rack].findIndex(test);
    const A = {
      amp: ['voice', 0, 'amp', 'amp'], pitch: ['voice', 0, 'pitch', 'pitch'],
      cut: i => ['flt', i || 0, 'frq', 'freq'], spr: i => ['flt', i || 0, 'spr', 'spread'],
      lvl: i => ['osc', i, 'amt', 'level'], rat: i => ['osc', i, 'rat', 'ratio'], pw: i => ['osc', i, 'pw', 'width'],
      wt: (i, k) => ['osc', i, k, { posa: 'pos a', posb: 'pos b', mrph: 'morph', fold: 'fold' }[k]],
      fx: (i, k, l) => ['fx', i, k, l] };
    const slot = (src, o, routes) => {
      const i = next('mod', m => !m.src); if (i < 0) return;
      Object.assign(p.mod[i], { src, rsel: 0 }, o, { routes: routes.map(([a, amt]) =>
        ({ dst: 0, idx: 0, amt, tgt: null, addr: { rack: a[0], slot: a[1], key: a[2], lbl: a[3] } })) });
    };
    return { p, A,
      /* RATIOS ARE WRITTEN AGAINST THE NOTE HERE AND STORED AGAINST THE ROOT, because
         the engine multiplies operators 1-9 by operator 0's own ratio. Measured: root 0.5
         with a sine at 0.25 played C4 gave 32Hz, not 65. Written raw, every second
         oscillator in this file sat an octave under where it was meant to be. */
      osc: (i, wav, rat, amt, o) => Object.assign(p.osc[i], { wav: W(wav), rat: i ? +(rat / p.osc[0].rat).toFixed(3) : rat, amt, mode: 0, dst: 0, fine: 0, ph: 0, phm: 1, pw: 0.5 }, o),
      flt: (typ, frq, q, o) => { const i = next('flt', f => !f.typ); Object.assign(p.flt[i], { typ: F(typ), frq: Math.round(frq), q }, o); return i; },
      fx: (typ, o) => { const i = next('fx', f => !f.typ); Object.assign(p.fx[i], { p1: 0.3, p2: 0.3, p3: 0.5, p4: 0.3, p5: 0, p6: 0.5, p7: 0.7, p8: 0.45, mix: 0.3, rv: 0 }, { typ: X(typ) }, o); return i; },
      sat: (curve, drive, mix, tone = 0.85, o) => { const i = next('fx', f => !f.typ); Object.assign(p.fx[i], { typ: X('sat'), p1: drive, p2: tone, p3: D(curve), p5: 0.5, p7: 0.5, mix, rv: 0 }, o); return i; },
      env: (a, d, s, rl, crv, ...routes) => slot(1, { a, d, s, r: rl, crv }, routes),
      lfo: (o, ...routes) => slot(2, Object.assign({ wav: 0, rate: 1, ltr: 1, syn: 0 }, o), routes),
      vel: (...routes) => slot(3, {}, routes), key: (...routes) => slot(4, {}, routes),
      press: (...routes) => slot(6, { pg: 0.04 }, routes),
      vox: o => Object.assign(p.vox, o) };
  };
  return { R, r, pick, P, X, K, D, T, make };
};
(() => {
const lg = hz => Math.log10(hz / 20) / 3;
const kit = h => {
  const s = h.make('keys'), A = s.A; let n = 0; s.p.vox.mode = 0;
  /* ten slots, and the lab used to drop the eleventh without a word: the starred felt lost its velocity that way */
  const full = (rack, k) => { if (!s.p[rack].some(x => !x[k])) throw new Error('no free ' + rack + ' slot'); };
  const env = s.env, lfo = s.lfo, fx = s.fx, vel = s.vel, key = s.key, press = s.press, sat = s.sat;
  Object.assign(s, { env: (...a) => { full('mod', 'src'); env(...a); }, lfo: (...a) => { full('mod', 'src'); lfo(...a); }, vel: (...a) => { full('mod', 'src'); vel(...a); },
    key: (...a) => { full('mod', 'src'); key(...a); }, press: (...a) => { full('mod', 'src'); press(...a); }, fx: (...a) => { full('fx', 'typ'); return fx(...a); }, sat: (...a) => { full('fx', 'typ'); return sat(...a); } });
  return Object.assign(s, { PAN: ['voice', 0, 'pan', 'pan'], LEN: ['mod', 0, 'd', 'dec'],
    o: (wav, rat, amt, x = {}) => { if (n > 9) throw new Error('no free osc'); s.osc(n, wav, rat, amt, { phm: 0, ...x, dst: x.dst === undefined ? 0 : x.dst + 1 }); return n++; },
    fm: (rat, amt, dst, x = {}) => s.o('sin', rat, amt, { mode: 1, dst, ...x }),
    wt: (a, b, amt = 0.8, rat = 1) => s.o('wt', rat, amt, { wta: h.T(a), wtb: h.T(b), posa: 0.3, posb: 0.3, mrph: 0.2, fold: 0 }),
    amp: (a, d, su, r, crv = 0) => s.env(a, d, su, r, crv, [A.amp, 100]),
    fall: (d, ...i) => s.env(0.001, d, 0, Math.min(d, 0.3), 0, ...i.map(k => [A.lvl(k), 100])),
    eq: (typ, hz, db, q = 0.05) => s.fx('filt', { p1: lg(hz), p2: q, p3: h.K(typ), p4: 0.5 + db / 36, mix: 1 }),
    warm: (d = 0.04, tone = 0.9, c = 'asym') => s.sat(c, d, 1, tone, { p5: 0.12, p7: +(0.88 - 0.5 * Math.log(1 + 25 * d) / Math.log(4)).toFixed(3) }),
    chorus: (mix = 0.35, rate = 0.12, depth = 0.35) => s.fx('phase', { p1: rate, p2: depth, p3: 0.7, mix }),
    side: (mix = 0.28, ms = 12) => { const i = s.fx('dly', { p1: ms / 1300, p2: 0, p3: 2, p5: 0.62, mix }); s.lfo({ wav: 0, rate: h.r(0.25, 0.6), ltr: 1 }, [A.fx(i, 'p1', 'time'), 0.14]); return i; },
    pan: (rate, amt) => s.lfo({ wav: 0, rate, ltr: 1 }, [s.PAN, amt]),
    echo: (div, fb, mix, col = -0.5) => s.fx('dly', { p1: div, p2: fb, p3: 3, p5: col, mix }),
    room: (mix, size = 0.3, damp = 0.45, rv = 1) => s.fx('verb', { rv, p1: size, p2: damp, p3: 1, p5: 0.06, mix }) });
};
LAB.kit = kit;
})();
/* LEADS, ROUND 1. One voice, on top of everything, that you want to hear for a whole song.
   From what the rounds taught: one take per idea, each made a different way; layers that take turns; velocity changes the CHARACTER; no cheap
   digital edge; a little space, never a wash. What a lead adds: it SLIDES (mono, glide only when notes overlap), and its vibrato comes LATE,
   once you hold (`late`). The C3 key gives C4 here (REG): a lead lives an octave over the keys.
   EVERY lead is judged on the same three lines: in chords round 3 the part decided the picks. Classics are after published recipes: the Lucky Man
   (unison, long glide), sync swept by an envelope, seven saws turned down to make room, 40ms portamento on a modern mono lead.
   DRIVE: loved on bass, hated on chords, unknown here. So two leads are in twice, `clean` and driven, unmarked. */
(() => {
const REG = 2, K0 = LAB.kit;
const kit = (h, glide = 0.045, v = {}) => { const s = K0(h), o = s.o; s.p.cat = 'lead'; Object.assign(s.p.vox, { mode: 1, glide, ...v });
  s.o = (w, r, a, x) => o(w, r * REG, a, x); s.fm = (r, a, dst, x = {}) => s.o('sin', r, a, { mode: 1, dst, ...x });
  const nmod = () => s.p.mod.findIndex(m => !m.src);
  /* vibrato that arrives: an LFO at almost nothing (at nothing it is never built), and an envelope on its depth. Measured: the depth ends at
     1 + twice the envelope's amount, and 10 there is about 48 cents from top to bottom */
  s.late = (rate, amt, t = 0.7, wav = 0) => { const i = nmod(); s.lfo({ wav, rate, ltr: 0 }, [s.A.pitch, 1]); s.env(t, 1, 1, 0.1, 0, [['mod', i, 'amt', 'amt'], +((amt * 0.8 - 1) / 2).toFixed(2)]); return i; };
  return s; };
const saw = (s, r, a, f = 0) => s.o('saw', r, a, { phm: 1, fine: f }), sin = (s, r, a, f = 0) => s.o('sin', r, a, { fine: f }), tri = (s, r, a, f = 0) => s.o('tri', r, a, { fine: f });
const pul = (s, r, a, pw, f = 0) => s.o('sqr', r, a, { pw, phm: 1, fine: f });
const wt = (s, a, b, amt, rat = 1, x = {}) => { const w = [a, b].map(n => WTNAMES.indexOf(n)); if (Math.min(...w) < 0) throw new Error('no table ' + a + ' ' + b);
  const i = s.o('wt', rat, amt, { posa: 0.3, posb: 0.3, mrph: 0, fold: 0, phm: 1, ...x }); Object.assign(s.p.osc[i], { wta: w[0], wtb: w[1] }); return i; };
const sup = (s, uni, sprd, wide = 0.85) => s.vox({ uni, sprd, wide });
const pong = (s, mix, fb = 0.32, sec = 0.375, col = -0.2) => s.fx('dly', { p1: (sec - 0.02) / 1.3, p2: fb, p3: 3, p5: col, mix });
const plate = (s, mix, size = 0.45, damp = 0.4, pre = 0.1) => s.fx('verb', { rv: 1, p1: size, p2: damp, p3: 1, p5: pre, mix });
const pha = (s, hz, mix) => s.fx('pha', { p1: (hz - 0.05) / 3, p2: 0.8, p3: 1, mix }), air = (s, db = 2) => s.eq('hsh', 7500, db), mud = (s, hz = 350, db = -2.5) => s.eq('peq', hz, db);
/* drive with the level put back, the smooth curves he kept on the basses */
const drive = (s, c, d, tone = 0.8, mix = 1) => s.sat(c, d, mix, tone, { p5: 0.42, p7: +(0.5 - 0.3 * Math.log(1 + 25 * d) / Math.log(4)).toFixed(3) });
const grow = (s, t, ...to) => s.env(t, 1, 1, 0.12, 0, ...to), snap = (s, d, ...to) => s.env(0.001, d, 0, Math.min(d, 0.2), 0, ...to);
const slow = (s, rate, ph, ...to) => s.lfo({ wav: 0, rate, ltr: 1, ph }, ...to), sync = (s, wav, rdiv, ...to) => s.lfo({ wav, syn: 1, rdiv, ltr: 1 }, ...to);
const skyline = clean => h => { const s = kit(h, 0.04), A = s.A; saw(s, 1, 0.55); saw(s, 2, 0.25, 5); const n = s.o('pink', 1, 0.1); sup(s, 7, 24, 0.9); const f = s.flt('lp', 4200, 0.8); s.amp(0.006, 0.8, 0.85, 0.22); snap(s, 0.12, [A.cut(f), 40], [A.lvl(n), 80]); s.late(5.4, 11, 0.8);
  s.eq('hp', 180, 0); if (!clean) drive(s, 'soft', 0.22, 0.85); air(s, 2.5); pong(s, 0.2); plate(s, 0.2, 0.55); s.vel([A.cut(f), 50]); s.press([A.cut(f), 40]); return s.p; };
const lucky = clean => h => { const s = kit(h, 0.13), A = s.A; saw(s, 1, 0.5, -5); saw(s, 1, 0.45, 5); pul(s, 0.5, 0.4, 0.42); const f = s.flt('lp', 850, 1.8, { pol: 1 }); s.amp(0.008, 0.6, 0.85, 0.16); s.env(0.03, 0.55, 0.45, 0.15, 0, [A.cut(f), 58]); s.late(5.6, 13, 0.6); s.key([A.cut(f), 35]);
  s.eq('hp', 90, 0); if (!clean) drive(s, 'asym', 0.35, 0.6); s.side(0.16, 11); pong(s, 0.16, 0.28); plate(s, 0.12); s.vel([A.cut(f), 50]); s.press([A.cut(f), 45]); return s.p; };
const N = {
};
LAB.leadkit = { kit, saw, sin, tri, pul, wt, sup, pong, plate, pha, air, mud, drive, grow, snap, slow, sync };
})();
/* PLUCKS, ROUND 1. Short, tuned, gone: what a pluck adds to the other shelves is the SPACE between its notes. No sustain anywhere; a pluck that holds is a key.
   From the rounds before: one take per idea, each made a different way; layers that take turns inside the note; velocity changes the CHARACTER;
   dark and simple wins, glitter for its own sake loses; drive only where the style is made of it. Bells, kalimbas and pianos are on the keys shelf already.
   The C3 key gives C4 (REG), an octave over the keys. Every one plays the same three lines: an arpeggio, a tune with air in it, two hands.
   ECHO: half of all club plucks are half echo, and "too wet" was his word on the basses. So two are in twice, with and without, unmarked. */
(() => {
const { saw, sin, tri, pul, wt, sup, pong, plate, pha, air, mud, drive, snap } = LAB.leadkit, REG = 2, K0 = LAB.kit;
const kit = (h, v = {}) => { const s = K0(h), o = s.o; s.p.cat = 'plk'; Object.assign(s.p.vox, { mode: 0, glide: 0, ...v });
  s.o = (w, r, a, x) => o(w, r * REG, a, x); s.fm = (r, a, dst, x = {}) => s.o('sin', r, a, { mode: 1, dst, ...x });
  /* the whole note: struck, falling, and a let-go that rings on instead of choking a short key press */
  s.plk = (d, r = Math.min(0.5, d * 0.7), crv = -20, a = 0.001) => s.amp(a, d, 0, r, crv);
  /* something that arrives after the strike, stays a moment, and goes */
  s.after = (t, d, ...i) => s.env(t, d, 0, 0.3, 0, ...i.map(k => [s.A.lvl(k), 100]));
  return s; };
const step = (s, rdiv, slew, ...to) => s.lfo({ wav: 4, syn: 1, rdiv, ltr: 1, slew }, ...to), free = (s, wav, rate, ...to) => s.lfo({ wav, rate, ltr: 0 }, ...to);
const grain = (s, st, mix, { ms = 200, dens = 0.5, spray = 0.5, rand = 0.3, wide = 0.95, fb = 0, fbt = 0.5 } = {}) => s.fx('grain', { p1: +Math.sqrt((ms / 1000 - 0.004) / 0.6).toFixed(3), p2: dens, p3: +(0.5 + st / 48).toFixed(4), p4: spray, p5: fb, p6: rand, p7: wide, p8: fbt, mix });
const buf = (s, kind, ms, mix) => s.fx('buf', { p3: ['repeat', 'reverse', 'chop', 'shuffle', 'stop'].indexOf(kind), p1: (ms - 50) / 750, mix });
const dub = (s, sec, fb, mix, col = -0.2) => s.fx('dub', { p1: (sec - 0.02) / 1.3, p2: fb, p3: 1, p5: col, mix });
const spring = (s, mix, size = 0.6, damp = 0.4) => s.room(mix, size, damp, 2), box = (s, mix, size = 0.3, damp = 0.45) => s.room(mix, size, damp, 3);
const ring = (s, r, a, dst, x = {}) => s.o('sin', r, a, { mode: 2, dst, ...x });
/* a string: partials that each die at their own speed, higher sooner, a little sharp of true */
const string = (s, list, d, stiff = 0) => list.map((a, i) => { const n = i + 1, k = sin(s, +(n * (1 + stiff * n * n)).toFixed(3), a, i % 2 ? 2 : -1); if (i) snap(s, +(d / Math.pow(n, 0.8)).toFixed(3), [s.A.lvl(k), 95]); return k; });
const stargazer = dry => h => { const s = kit(h), A = s.A; saw(s, 1, 0.5); saw(s, 2, 0.25, 5); const n = s.o('nse', 1, 0.2); sup(s, 5, 16, 0.9); const f = s.flt('lp', 420, 1.4, { pol: 1 }); s.plk(0.55); snap(s, 0.24, [A.cut(f), 82]); snap(s, 0.012, [A.lvl(n), 100]); s.eq('hp', 170, 0); air(s, 2); if (!dry) pong(s, 0.32, 0.5, 0.375, 0.05); plate(s, dry ? 0.12 : 0.24, dry ? 0.35 : 0.7, 0.3); s.vel([A.cut(f), 55]); return s.p; };
const neonfish = dry => h => { const s = kit(h), A = s.A; const a = pul(s, 1, 0.5, 0.35), b = saw(s, 1, 0.4, 6), c = sin(s, 0.5, 0.35); const f = s.flt('lp', 300, 3.2, { pol: 1 }); s.plk(0.5); snap(s, 0.19, [A.cut(f), 74]); step(s, 9, 0.05, [A.cut(f), 34]); free(s, 1, 0.23, [A.pw(a), 60]); s.eq('hp', 110, 0); s.warm(0.08, 0.7); s.side(0.2, 12); if (!dry) pong(s, 0.32, 0.48, 0.28, -0.4); box(s, 0.12); s.vel([A.cut(f), 60], [A.lvl(b), 40]); s.key([A.cut(f), 35]); return s.p; };
const N = {
 stargazer: stargazer(0), neonfish: neonfish(0),
 confetti: h => { const s = kit(h), A = s.A; saw(s, 1, 0.5); saw(s, 2, 0.4, -4); const q = pul(s, 4, 0.12, 0.3, 5), n = s.o('blue', 1, 0.1); sup(s, 6, 24, 1); const f = s.flt('lp', 2200, 0.8), g = s.flt('hp', 300, 0.7); s.plk(0.16, 0.12); snap(s, 0.07, [A.cut(f), 60], [A.lvl(q), 90]); snap(s, 0.02, [A.lvl(n), 100]); s.fx('comp', { p1: 0.5, p2: 0.4, p3: 0.2, p4: 0.35, mix: 0.5 }); plate(s, 0.34, 0.65, 0.2, 0.15); air(s, 2); s.vel([A.cut(f), 48], [A.lvl(q), 50]); return s.p; },
 sonar: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.9), n = s.o('pink', 1, 0.5), b = sin(s, 1.5, 0.22, 3); const f = s.flt('bp', 523.3, 7, { par: 1, lvl: 3 }); s.flt('lp', 500, 0.7, { par: 1, lvl: 0.9 }); s.key([A.cut(f), 71]); s.plk(0.28); snap(s, 0.05, [A.lvl(n), 100]); snap(s, 0.14, [A.lvl(b), 90]); s.eq('hp', 130, 0); dub(s, 0.36, 0.42, 0.45, -0.5); pha(s, 0.1, 0.35); spring(s, 0.24, 0.7, 0.45); s.vel([A.lvl(n), 32], [A.lvl(b), 50]); return s.p; },
 pinball: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.42), m = s.fm(3, 0.4, a), k = s.fm(7, 0.35, a), b = sin(s, 2, 0.17, 4), j = s.fm(5, 0.25, b); s.plk(0.42); snap(s, 0.12, [A.lvl(m), 92]); snap(s, 0.03, [A.lvl(k), 98]); snap(s, 0.2, [A.lvl(j), 80]); s.eq('hp', 180, 0); s.fx('comp', { p1: 0.5, p2: 0.35, p3: 0.25, p4: 0.35, mix: 0.4 }); s.side(0.2, 10); box(s, 0.14, 0.35, 0.3); s.vel([A.lvl(m), 60], [A.lvl(k), 65]); return s.p; },
 coconut: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.7), b = tri(s, 2, 0.2, 3), n = s.o('brwn', 1, 0.8), v = wt(s, 'vox', 'vox', 0.25, 1, { posa: 0.5, posb: 0.2 }); s.plk(0.26); snap(s, 0.03, [A.pitch, 29], [A.lvl(n), 100]); snap(s, 0.08, [A.lvl(b), 90]); s.after(0.03, 0.2, v); s.eq('hp', 140, 0); s.warm(0.08, 0.75); s.side(0.24, 13); plate(s, 0.16, 0.45, 0.4); s.vel([A.lvl(b), 60], [A.lvl(n), 45]); return s.p; },
 toothpick: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.5), b = sin(s, 6, 0.16), n = s.o('nse', 1, 0.12); s.plk(0.09, 0.07); snap(s, 0.016, [A.lvl(b), 100]); snap(s, 0.005, [A.lvl(n), 100]); s.eq('hp', 180, 0); s.pan(0.4, 35); pong(s, 0.14, 0.3, 0.28, -0.3); box(s, 0.12, 0.22, 0.4); s.vel([A.lvl(b), 65], [A.lvl(n), 55]); return s.p; },
 sherbet: h => { const s = kit(h), A = s.A; const a = pul(s, 1, 0.5, 0.3), b = saw(s, 2, 0.3, 6), c = tri(s, 1, 0.4); s.vox({ uni: 3, sprd: 14, wide: 0.9 }); const f = s.flt('fmnt', 1100, 2, { par: 1, lvl: 1.3, spr: 0.45 }); s.flt('lp', 2600, 0.8, { par: 1, lvl: 0.8 }); s.plk(0.22, 0.14); s.env(0.001, 0.028, 0, 0.03, 0, [A.pitch, -71]); snap(s, 0.13, [A.spr(f), 65]); s.eq('hp', 220, 0); s.eq('peq', 3300, -3); s.side(0.2, 9); plate(s, 0.14, 0.4, 0.35); s.vel([A.cut(f), 45], [A.pw(a), 45]); return s.p; },
 icicle: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.5), m = s.fm(2, 0.3, a), g = wt(s, 'glass', 'glass', 0.3, 2, { posa: 0.5, fine: 5 }), t = tri(s, 1, 0.25, -6); const f = s.flt('lp', 1500, 0.8); s.plk(0.9, 0.5); snap(s, 0.3, [A.lvl(m), 80]); snap(s, 0.45, [A.lvl(g), 90]); free(s, 5, 0.8, [A.pitch, 9]); s.eq('hp', 160, 0); s.eq('hsh', 5000, -4); s.chorus(0.35, 0.08, 0.4); pong(s, 0.22, 0.42, 0.375, -0.7); plate(s, 0.28, 0.75, 0.5); s.vel([A.lvl(m), 55], [A.cut(f), 40]); return s.p; },
 palmwine: h => { const s = kit(h), A = s.A; const k = string(s, [0.5, 0.35, 0.22, 0.14, 0.1], 0.5, 0.0002), n = s.o('nse', 1, 0.16), w = pul(s, 1, 0.16, 0.08, 4); const f = s.flt('lp', 3000, 0.8), g = s.flt('peq', 2300, 2.5, { gn: 8 }); s.plk(0.6, 0.18); snap(s, 0.008, [A.lvl(n), 100]); snap(s, 0.18, [A.lvl(w), 95]); s.eq('hp', 160, 0); s.fx('trm', { p1: 0.33, p2: 0.4, mix: 1 }); s.side(0.14, 16); spring(s, 0.12, 0.4, 0.4); s.vel([A.cut(f), 45], [A.lvl(w), 50]); return s.p; },
 lutestring: h => { const s = kit(h), A = s.A; const a = saw(s, 1, 0.4, -4), b = saw(s, 1, 0.4, 5), c = pul(s, 2, 0.15, 0.2), n = s.o('nse', 1, 0.15); const f = s.flt('lp', 1700, 1), g = s.flt('peq', 950, 2.5, { gn: 6 }); s.plk(0.8, 0.3); s.lfo({ wav: 3, rate: 13, ltr: 1 }, [A.amp, 62], [A.lvl(n), 60]); snap(s, 0.2, [A.cut(f), 45], [A.lvl(c), 80]); s.eq('hp', 200, 0); s.side(0.16, 10); box(s, 0.18, 0.35, 0.35); s.vel([A.cut(f), 40], [A.lvl(n), 40]); return s.p; },
 pizzicato: h => { const s = kit(h), A = s.A; const a = saw(s, 1, 0.45), b = tri(s, 1, 0.45, -5), n = s.o('brwn', 1, 0.7); s.vox({ uni: 4, sprd: 17, wide: 0.8 }); const f = s.flt('lp', 750, 0.8), g = s.flt('peq', 400, 2, { gn: 5 }); s.plk(0.24, 0.16); snap(s, 0.05, [A.cut(f), 48], [A.lvl(n), 95]); s.eq('hp', 120, 0); plate(s, 0.28, 0.6, 0.4, 0.2); s.vel([A.cut(f), 55], [A.lvl(n), 40]); return s.p; },
 hammerfall: h => { const s = kit(h), A = s.A; const k = string(s, [0.45, 0.35, 0.28, 0.2], 0.9, 0.0004), c = saw(s, 1, 0.12, 9), n = s.o('pink', 1, 0.4); s.vox({ uni: 2, sprd: 9, wide: 0.9 }); s.plk(1.1, 0.6); snap(s, 0.006, [A.lvl(n), 100]); snap(s, 0.3, [A.lvl(c), 90]); s.eq('hp', 220, 0); s.fx('dly', { p1: 0.075, p2: 0.12, p3: 2, p5: -0.1, mix: 0.3 }); s.eq('hsh', 6000, -3); plate(s, 0.24, 0.6, 0.25); s.vel([A.lvl(k[2]), 55], [A.lvl(n), 55]); return s.p; },
 bowery: h => { const s = kit(h, { mode: 1, glide: 0.09 }), A = s.A; const k = string(s, [0.4, 0.4, 0.3, 0.2, 0.12], 0.9, 0.0003), n = s.o('nse', 1, 0.14), w = pul(s, 1, 0.14, 0.12, 5); const f = s.flt('peq', 1100, 2, { gn: 6 }); s.plk(1.1, 0.35); s.env(0.001, 0.12, 0, 0.1, 0, [A.pitch, -29]); s.lfo({ wav: 0, rate: 5.2, ltr: 1 }, [A.pitch, 9]); snap(s, 0.01, [A.lvl(n), 100]); s.eq('hp', 140, 0); drive(s, 'tube', 0.2, 0.7); spring(s, 0.26, 0.55, 0.35); s.vel([A.lvl(k[3]), 60], [A.lvl(w), 55]); return s.p; },
 chickenscratch: h => { const s = kit(h), A = s.A; const a = pul(s, 1, 0.45, 0.2), b = sin(s, 1, 0.4), c = saw(s, 2, 0.2, 4), n = s.o('nse', 1, 0.45); const f = s.flt('bp', 1300, 1.4, { par: 1, lvl: 1.4 }); s.flt('lp', 600, 0.8, { par: 1, lvl: 0.7 }); s.plk(0.11, 0.06); snap(s, 0.018, [A.lvl(n), 100]); snap(s, 0.05, [A.cut(f), 40], [A.lvl(c), 80]); s.eq('hp', 190, 0); s.fx('comp', { p1: 0.45, p2: 0.4, p3: 0.2, p4: 0.35, mix: 0.5 }); s.fx('phase', { p1: 0.12, p2: 0.6, p3: 0.8, mix: 0.35 }); box(s, 0.12, 0.25, 0.4); s.vel([A.cut(f), 45], [A.lvl(n), 55]); return s.p; },
 raindrop: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.45), b = sin(s, 2, 0.1, 3); s.plk(0.35, 0.25); s.env(0.001, 0.035, 0, 0.03, 0, [A.pitch, -42]); s.eq('hp', 130, 0); plate(s, 0.26, 0.6, 0.4, 0.2); s.vel([A.lvl(b), 75]); return s.p; },
 inkdrop: h => { const s = kit(h), A = s.A; const a = tri(s, 1, 0.55, -4), b = saw(s, 0.5, 0.35, 4), n = s.o('brwn', 1, 0.6); const f = s.flt('lp', 230, 1.2, { pol: 1 }); s.plk(0.6, 0.35); snap(s, 0.16, [A.cut(f), 52]); snap(s, 0.03, [A.lvl(n), 95]); s.key([A.cut(f), 45]); s.eq('hp', 70, 0); s.side(0.24, 14); pong(s, 0.2, 0.42, 0.375, -0.8); box(s, 0.18, 0.45, 0.6); s.vel([A.cut(f), 36], [A.lvl(b), 40]); return s.p; },
 oldtape: h => { const s = kit(h), A = s.A; const a = tri(s, 1, 0.5, -5), b = sin(s, 2, 0.25, 6), m = s.fm(1, 0.2, b), d = s.o('dust', 1, 0.06); const f = s.flt('lp', 1300, 0.9); s.plk(0.65, 0.3); snap(s, 0.2, [A.lvl(b), 75], [A.lvl(m), 60]); free(s, 0, 0.7, [A.pitch, 11]); free(s, 5, 4, [A.pitch, 9]); s.eq('hp', 170, 0); s.fx('tape', { p1: 0.16, p2: 0.4, mix: 1 }); s.eq('hsh', 3800, -5); s.chorus(0.3, 0.1, 0.4); s.room(0.18, 0.5, 0.55, 1); s.vel([A.cut(f), 45], [A.lvl(m), 55]); return s.p; },
 candlewax: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.6), b = sin(s, 3, 0.18, 2), c = sin(s, 0.5, 0.25), v = wt(s, 'organ', 'vox', 0.18, 1, { posa: 0.1, posb: 0.4 }), n = s.o('pink', 1, 0.12); const f = s.flt('lp', 1100, 0.7); s.plk(0.5, 0.3, -10, 0.006); snap(s, 0.09, [A.lvl(b), 85], [A.lvl(n), 80]); s.after(0.09, 0.4, v); s.eq('hp', 80, 0); s.warm(0.08, 0.65); s.side(0.18, 13); s.room(0.18, 0.45, 0.5, 1); s.vel([A.lvl(b), 60], [A.lvl(v), 45]); return s.p; },
 domino: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.6), x = tri(s, 1, 0.2, 3), b = pul(s, 2, 0.4, 0.35), c = sin(s, 3, 0.55), d = sin(s, 4, 0.35); const f = s.flt('lp', 2600, 0.9); s.plk(1, 0.5); snap(s, 0.1, [A.lvl(a), 85]); [[b, 0.12], [c, 0.24], [d, 0.36]].forEach(([k, t]) => s.env(t, 0.14, 0, 0.15, 60, [A.lvl(k), 100])); s.eq('hp', 150, 0); s.side(0.24, 12); pong(s, 0.14, 0.3, 0.28); plate(s, 0.18, 0.5, 0.35); s.vel([A.cut(f), 50], [A.lvl(b), 35]); return s.p; },
 skipstone: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.45), m = s.fm(2, 0.25, a), n = s.o('pink', 1, 0.15); const f = s.flt('lp', 2000, 0.8); s.plk(0.85, 0.5); s.lfo({ wav: 3, rate: 5, ltr: 1 }, [A.amp, 88], [A.lvl(m), 65], [A.lvl(n), 70]); s.env(0.8, 0.5, 0, 0.1, 0, [['mod', 1, 'rate', 'rate'], 62]); s.eq('hp', 150, 0); s.side(0.22, 11); plate(s, 0.26, 0.6, 0.3); s.vel([A.lvl(m), 60], [A.cut(f), 40]); return s.p; },
 afterimage: h => { const s = kit(h), A = s.A; const a = sin(s, 2, 0.45), m = s.fm(3, 0.35, a), b = saw(s, 1, 0.3, -7), c = saw(s, 1, 0.3, 7), v = wt(s, 'vox', 'vox', 0.3, 1, { posa: 0.2, posb: 0.6 }); const f = s.flt('lp', 1500, 0.8); s.amp(0.001, 1.3, 0, 0.8, 20); snap(s, 0.09, [A.lvl(a), 98], [A.lvl(m), 90]); s.after(0.2, 0.9, b, c, v); s.eq('hp', 170, 0); s.chorus(0.4, 0.09, 0.45); plate(s, 0.34, 0.8, 0.3); s.vel([A.lvl(m), 60], [A.cut(f), 45]); return s.p; },
 beadjar: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.6), b = sin(s, 2.76, 0.25), c = tri(s, 2, 0.2, 4); s.plk(0.3, 0.2); snap(s, 0.07, [A.lvl(b), 95]); s.eq('hp', 190, 0); grain(s, 0, 0.5, { ms: 45, dens: 0.4, spray: 0.62, rand: 0.35, fb: 0.4, fbt: 0.35 }); s.eq('hsh', 6000, -3); plate(s, 0.2, 0.5, 0.35); s.vel([A.lvl(b), 60], [A.lvl(c), 50]); return s.p; },
 backdraft: h => { const s = kit(h), A = s.A; const a = pul(s, 1, 0.5, 0.14), b = pul(s, 1, 0.4, 0.2, 7), c = sin(s, 3, 0.3, -4), m = s.fm(1, 0.3, c); const f = s.flt('hp', 420, 0.9), g = s.flt('lp', 4200, 0.8); s.plk(0.35, 0.25); snap(s, 0.1, [A.lvl(c), 85], [A.lvl(m), 80]); s.eq('hp', 150, 0); buf(s, 'reverse', 375, 0.45); s.fx('phase', { p1: 0.05, p2: 0.6, p3: 1, mix: 0.3 }); plate(s, 0.3, 0.7, 0.35); s.vel([A.cut(g), 35], [A.lvl(c), 60]); return s.p; },
 vowelpop: h => { const s = kit(h), A = s.A; const a = saw(s, 1, 0.5), b = pul(s, 1, 0.35, 0.3, 5), t = sin(s, 1, 0.3); const f = s.flt('vowl', 700, 5, { par: 1, lvl: 2, spr: 0.5 }); s.flt('lp', 520, 0.8, { par: 1, lvl: 0.7 }); s.plk(0.36, 0.2); snap(s, 0.2, [A.spr(f), 75]); step(s, 7, 0.02, [A.spr(f), 62]); s.env(0.001, 0.05, 0, 0.05, 0, [A.pitch, -25]); s.eq('hp', 150, 0); s.side(0.24, 11); pong(s, 0.16, 0.32, 0.1875, -0.2); s.vel([A.spr(f), 30], [A.lvl(b), 45]); return s.p; },
 rustbelt: h => { const s = kit(h), A = s.A; const c = saw(s, 1, 0.6), r = ring(s, 2.41, 0.75, c), a = sin(s, 1, 0.55), n = s.o('dust', 1, 0.4); const f = s.flt('lp', 2800, 1.6); s.plk(0.6, 0.35); snap(s, 0.32, [A.lvl(r), 90], [A.lvl(c), 85]); snap(s, 0.2, [A.cut(f), 45]); s.eq('hp', 110, 0); drive(s, 'tube', 0.35, 0.65); s.side(0.18, 12); s.fx('tec', { p1: 0.13, p2: 0.4, p3: 1, p5: -0.35, mix: 0.28 }); spring(s, 0.18, 0.6, 0.5); s.vel([A.lvl(r), 60], [A.lvl(n), 45]); return s.p; },
};
LAB.plucks1 = N;
LAB.pluckkit = { kit, step, free, grain, buf, dub, spring, box, ring, string };
LAB.pluckpairs1 = { stargazer: stargazer(1), neonfish: neonfish(1) };
})();
/* PLUCKS, ROUND 2 (Gad on round 1, 28 of 35 kept: "very nice!", no stars).
   ROUND 1 SAID: the wah, the acid, the buzz and the bent strings all died; round, simple, layered and airy ones lived, wet or dry.
   So here: no filter that sings, no bend you can hear as a bend. The interest is in LAYERS that take turns, and in how a hard hit is a different sound
   from a soft one. Same three lines as round 1. */
(() => {
const { saw, sin, tri, pul, wt, sup, pong, plate, pha, air, mud, drive, snap } = LAB.leadkit, { kit, step, free, grain, dub, spring, box, ring, string } = LAB.pluckkit;
LAB.plucks2 = {
 skyscraper: h => { const s = kit(h), A = s.A; saw(s, 1, 0.5); saw(s, 2, 0.3, 6); const l = pul(s, 0.5, 0.4, 0.5, -4), t = sin(s, 1, 0.3); sup(s, 5, 20, 0.9); const f = s.flt('lp', 700, 0.9, { pol: 1 }); s.plk(0.3, 0.16); snap(s, 0.13, [A.cut(f), 78]); snap(s, 0.2, [A.lvl(l), 80]); s.eq('hp', 120, 0); plate(s, 0.4, 0.42, 0.2, 0.15); s.fx('comp', { p1: 0.5, p2: 0.25, p3: 0.3, p4: 0.35, mix: 0.35 }); s.vel([A.cut(f), 45], [A.lvl(l), 40]); return s.p; },
 velvetrope: h => { const s = kit(h), A = s.A; sin(s, 1, 0.55); const b = sin(s, 2, 0.35, 2), c = sin(s, 3, 0.25), k = sin(s, 8, 0.14), t = sin(s, 0.5, 0.35); s.plk(0.26, 0.1, -5); snap(s, 0.11, [A.lvl(c), 85]); snap(s, 0.02, [A.lvl(k), 100]); s.eq('hp', 70, 0); drive(s, 'soft', 0.15, 0.7); s.side(0.22, 12); box(s, 0.16, 0.3, 0.45); s.vel([A.lvl(b), 45], [A.lvl(c), 60], [A.lvl(k), 45]); return s.p; },
 lagoon: h => { const s = kit(h), A = s.A; const a = tri(s, 1, 0.5, -4), b = saw(s, 1, 0.3, 5), c = sin(s, 2, 0.2); s.vox({ uni: 2, sprd: 8, wide: 0.9 }); const f = s.flt('lp', 420, 0.8, { pol: 1 }); s.plk(0.7, 0.4); snap(s, 0.28, [A.cut(f), 58]); s.key([A.cut(f), 45]); s.eq('hp', 120, 0); s.chorus(0.4, 0.06, 0.5); pong(s, 0.26, 0.48, 0.375, -0.6); plate(s, 0.2, 0.65, 0.45); s.vel([A.cut(f), 45], [A.lvl(c), 55]); return s.p; },
 glowstick: h => { const s = kit(h), A = s.A; const a = pul(s, 1, 0.5, 0.25), b = pul(s, 2, 0.35, 0.4, 8), c = saw(s, 1, 0.3, -8); const f = s.flt('lp', 2400, 0.9); s.plk(0.2, 0.09, 0); snap(s, 0.09, [A.lvl(b), 70]); s.lfo({ wav: 1, rate: 0.4, ltr: 0 }, [A.pw(a), 55]); s.eq('hp', 200, 0); s.fx('phase', { p1: 0.14, p2: 0.8, p3: 1, mix: 0.45 }); s.room(0.26, 0.5, 0.4, 1); s.eq('lp', 5200, 0); s.vel([A.cut(f), 45], [A.lvl(b), 40]); return s.p; },
 polaroid: h => { const s = kit(h), A = s.A; const a = saw(s, 1, 0.35, -9), b = tri(s, 1, 0.45, 6), c = sin(s, 2, 0.2, -4), d = s.o('dust', 1, 0.12); const f = s.flt('lp', 900, 0.8); s.plk(0.42, 0.3); snap(s, 0.15, [A.cut(f), 45]); free(s, 5, 1.6, [A.pitch, 9]); s.eq('hp', 190, 0); s.fx('tape', { p1: 0.1, p2: 0.35, mix: 1 }); s.eq('hsh', 4500, -4); s.fx('tec', { p1: 0.21, p2: 0.4, p3: 1, p5: -0.4, mix: 0.3 }); plate(s, 0.24, 0.6, 0.5); s.vel([A.cut(f), 45], [A.lvl(c), 50]); return s.p; },
 geode: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.28), m = s.fm(4, 0.22, a), b = sin(s, 4, 0.16, 3), j = s.fm(1.41, 0.2, b), u = sin(s, 0.5, 0.28), t = tri(s, 1, 0.2, 5); s.plk(0.8, 0.45); snap(s, 0.16, [A.lvl(m), 88]); snap(s, 0.35, [A.lvl(b), 85], [A.lvl(j), 80]); s.eq('hp', 60, 0); s.side(0.2, 11); s.fx('comp', { p1: 0.55, p2: 0.2, p3: 0.35, p4: 0.35, mix: 0.3 }); plate(s, 0.26, 0.7, 0.3); s.vel([A.lvl(m), 60], [A.lvl(b), 50]); return s.p; },
 skylark: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.55), b = tri(s, 2, 0.14, 3), n = s.o('pink', 1, 0.6); const f = s.flt('bp', 1600, 1.6, { par: 1, lvl: 1.2 }); s.flt('lp', 1500, 0.7, { par: 1, lvl: 1 }); s.amp(0.006, 0.28, 0, 0.18, -10); snap(s, 0.06, [A.lvl(n), 95]); snap(s, 0.12, [A.lvl(b), 80]); s.eq('hp', 220, 0); s.side(0.2, 14); pong(s, 0.2, 0.36, 0.28, -0.1); plate(s, 0.22, 0.55, 0.35); s.vel([A.lvl(n), 45], [A.lvl(b), 60]); return s.p; },
 riverbed: h => { const s = kit(h), A = s.A; const a = saw(s, 1, 0.35, -5), b = sin(s, 1, 0.45, 4), v = wt(s, 'glass', 'organ', 0.35, 1, { posa: 0.3, posb: 0.5 }), c = sin(s, 3, 0.18); s.vox({ uni: 3, sprd: 11, wide: 0.9 }); const f = s.flt('lp', 1100, 0.8), g = s.flt('ntc', 900, 1.5); s.plk(0.55, 0.35); snap(s, 0.2, [A.cut(f), 40], [A.lvl(c), 85]); s.lfo({ wav: 0, rate: 0.21, ltr: 0 }, [A.cut(g), 50], [A.wt(v, 'mrph'), 80]); s.eq('hp', 160, 0); pong(s, 0.2, 0.42, 0.28, -0.2); plate(s, 0.3, 0.75, 0.35); s.vel([A.cut(f), 42], [A.lvl(c), 55]); return s.p; },
 coalmine: h => { const s = kit(h), A = s.A; const a = pul(s, 0.5, 0.5, 0.5), b = sin(s, 0.5, 0.3, 3), n = s.o('brwn', 1, 0.7); const f = s.flt('lp', 380, 0.9, { pol: 1 }); s.plk(0.38, 0.2); snap(s, 0.13, [A.cut(f), 48]); snap(s, 0.04, [A.lvl(n), 95]); s.eq('hp', 60, 0); s.warm(0.1, 0.5); s.side(0.18, 14); spring(s, 0.34, 0.8, 0.6); s.vel([A.cut(f), 42], [A.lvl(n), 45]); return s.p; },
 velours: h => { const s = kit(h), A = s.A; const a = saw(s, 1, 0.45, -4), b = saw(s, 1, 0.4, 4), t = tri(s, 0.5, 0.3), n = s.o('pink', 1, 0.12); s.vox({ uni: 2, sprd: 7, wide: 0.7 }); const f = s.flt('lp', 360, 0.7, { pol: 1 }); s.amp(0.004, 0.45, 0, 0.3, -15); snap(s, 0.25, [A.cut(f), 34]); snap(s, 0.05, [A.lvl(n), 80]); s.key([A.cut(f), 45]); s.eq('hp', 70, 0); s.side(0.2, 13); s.room(0.2, 0.4, 0.55, 3); s.vel([A.cut(f), 45]); return s.p; },
 paperboat: h => { const s = kit(h), A = s.A; const a = tri(s, 1, 0.55), n = s.o('pink', 1, 0.16), b = tri(s, 2, 0.1, 4); s.plk(0.32, 0.22); snap(s, 0.012, [A.lvl(n), 100]); snap(s, 0.1, [A.lvl(b), 90]); s.eq('hp', 180, 0); s.side(0.26, 15); s.room(0.14, 0.35, 0.4, 3); s.vel([A.lvl(b), 65], [A.lvl(n), 45]); return s.p; },
 cellar: h => { const s = kit(h), A = s.A; const k = string(s, [0.5, 0.3, 0.2, 0.1], 0.5, 0.0003), u = sin(s, 0.5, 0.45), w = saw(s, 0.5, 0.2, 5), n = s.o('brwn', 1, 0.8); const f = s.flt('lp', 1100, 0.7); s.plk(0.6, 0.25); snap(s, 0.05, [A.lvl(n), 95]); snap(s, 0.2, [A.lvl(w), 85]); s.eq('hp', 50, 0); s.eq('peq', 190, 3); s.side(0.14, 12); s.room(0.24, 0.5, 0.5, 1); s.vel([A.lvl(w), 55], [A.cut(f), 40]); return s.p; },
 aftershock: h => { const s = kit(h), A = s.A; const a = pul(s, 2, 0.3, 0.3), t = tri(s, 1, 0.35, 4), u = sin(s, 0.5, 0.6), w = saw(s, 0.5, 0.25, -6); const f = s.flt('lp', 1500, 0.8); s.plk(0.9, 0.4, 0); snap(s, 0.09, [A.lvl(a), 95]); s.env(0.09, 0.45, 0, 0.3, 0, [A.lvl(u), 95], [A.lvl(w), 90]); s.eq('hp', 50, 0); s.warm(0.1, 0.65); s.side(0.16, 11); box(s, 0.2, 0.45, 0.45); s.vel([A.cut(f), 35], [A.lvl(a), 45]); return s.p; },
 roulette: h => { const s = kit(h), A = s.A; const w = wt(s, 'organ', 'glass', 0.5, 1, { posa: 0.2, posb: 0.4 }), x = wt(s, 'brass', 'vox', 0.35, 1, { posa: 0.3, posb: 0.5, fine: 5 }), t = sin(s, 1, 0.3); const f = s.flt('lp', 1500, 0.8); s.plk(0.42, 0.25); s.lfo({ wav: 4, syn: 1, rdiv: 9, ltr: 0 }, [A.wt(w, 'posa'), 100], [A.wt(w, 'mrph'), 100]); s.lfo({ wav: 4, syn: 1, rdiv: 6, ltr: 0 }, [A.wt(x, 'mrph'), 100], [A.lvl(x), 70]); snap(s, 0.16, [A.cut(f), 42]); s.eq('hp', 150, 0); s.side(0.22, 12); pong(s, 0.18, 0.36, 0.375, -0.3); plate(s, 0.18, 0.5, 0.4); s.vel([A.cut(f), 45], [A.lvl(x), 40]); return s.p; },
 icecube: h => { const s = kit(h), A = s.A; const a = sin(s, 1, 0.5), c = tri(s, 2, 0.3), r = ring(s, 3.41, 0.8, c), n = s.o('pink', 1, 0.2), u = sin(s, 3, 0.12, 4); s.plk(0.5, 0.35); snap(s, 0.035, [A.lvl(c), 100], [A.lvl(r), 90]); snap(s, 0.01, [A.lvl(n), 100]); snap(s, 0.25, [A.lvl(u), 90]); s.eq('hp', 180, 0); s.eq('hsh', 6500, -5); s.chorus(0.3, 0.12, 0.35); s.side(0.18, 10); plate(s, 0.22, 0.5, 0.3); s.vel([A.lvl(r), 50], [A.lvl(u), 55], [A.lvl(n), 45]); return s.p; },
 oilslick: h => { const s = kit(h), A = s.A; const a = saw(s, 1, 0.4), b = pul(s, 1, 0.3, 0.3, 6), t = sin(s, 0.5, 0.35); s.vox({ uni: 3, sprd: 13, wide: 1 }); const f = s.flt('lp', 950, 0.8); s.plk(0.75, 0.45); snap(s, 0.25, [A.cut(f), 38]); s.eq('hp', 70, 0); s.fx('fla', { p1: 0.05, p2: 0.55, p3: 1, mix: 0.45 }); pha(s, 0.13, 0.4); pong(s, 0.16, 0.38, 0.375, -0.5); plate(s, 0.18, 0.55, 0.45); s.vel([A.cut(f), 45], [A.lvl(b), 40]); return s.p; },
 thumbnail: h => { const s = kit(h), A = s.A; const k = string(s, [0.5, 0.26, 0.14, 0.08], 0.55, 0.0002), t = tri(s, 1, 0.12, 5), n = s.o('brwn', 1, 0.8), p = s.o('pink', 1, 0.1); s.plk(0.7, 0.16); snap(s, 0.04, [A.lvl(n), 95]); snap(s, 0.015, [A.lvl(p), 95]); s.eq('hp', 90, 0); s.eq('peq', 240, 3); s.warm(0.06, 0.7); s.side(0.1, 10); box(s, 0.14, 0.28, 0.45); s.vel([A.lvl(k[2]), 45], [A.lvl(k[3]), 50], [A.lvl(p), 45]); return s.p; },
 spindle: h => { const s = kit(h), A = s.A; const k = string(s, [0.42, 0.3, 0.12, 0.1, 0.05], 1.4, 0.0002), n = s.o('pink', 1, 0.12); s.plk(1.6, 0.9, -30, 0.002); snap(s, 0.025, [A.lvl(n), 90]); s.eq('hp', 110, 0); s.side(0.24, 15); s.fx('dly', { p1: 0.045, p2: 0.25, p3: 2, p5: -0.4, mix: 0.18 }); plate(s, 0.34, 0.75, 0.35); s.vel([A.lvl(k[1]), 45], [A.lvl(k[3]), 60]); return s.p; },
 innards: h => { const s = kit(h), A = s.A; const k = string(s, [0.4, 0.35, 0.3, 0.2], 0.8, 0.0007), w = saw(s, 1, 0.14, -8), n = s.o('nse', 1, 0.12), b = s.o('brwn', 1, 0.6); const f = s.flt('lp', 2600, 0.8); s.plk(0.9, 0.5); snap(s, 0.01, [A.lvl(n), 100]); snap(s, 0.06, [A.lvl(b), 95]); snap(s, 0.14, [A.lvl(w), 90]); s.eq('hp', 100, 0); s.eq('peq', 600, -3); s.side(0.2, 17); s.room(0.3, 0.6, 0.4, 3); s.vel([A.cut(f), 45], [A.lvl(w), 55]); return s.p; },
 hibiscus: h => { const s = kit(h), A = s.A; const k = string(s, [0.3, 0.17, 0.15, 0.06], 0.22, 0.0002), p = pul(s, 1, 0.12, 0.2, 5), n = s.o('pink', 1, 0.2); const f = s.flt('peq', 700, 1.5, { gn: 5 }); s.plk(0.28, 0.12); snap(s, 0.012, [A.lvl(n), 100]); snap(s, 0.08, [A.lvl(p), 90]); s.eq('hp', 230, 0); s.side(0.16, 11); box(s, 0.2, 0.3, 0.35); s.vel([A.lvl(p), 50], [A.lvl(k[2]), 32]); return s.p; },
 parlour: h => { const s = kit(h), A = s.A; const a = pul(s, 1, 0.35, 0.12), b = pul(s, 2, 0.25, 0.15, 3), t = sin(s, 1, 0.35), n = s.o('nse', 1, 0.1); const f = s.flt('lp', 3000, 0.7); s.plk(0.65, 0.12); snap(s, 0.006, [A.lvl(n), 100]); snap(s, 0.3, [A.cut(f), 30], [A.lvl(b), 80]); s.eq('hp', 170, 0); s.eq('hsh', 5500, -4); s.side(0.16, 13); s.room(0.18, 0.4, 0.5, 3); s.vel([A.cut(f), 45], [A.lvl(b), 50]); return s.p; },
 sputnik: h => { const s = kit(h), A = s.A; const a = sin(s, 2, 0.4), b = sin(s, 1, 0.4), n = s.o('dust', 1, 0.3), m = s.fm(0.5, 0.1, a); s.plk(0.24, 0.12, 30); s.lfo({ wav: 2, rate: 14, ltr: 1 }, [A.lvl(a), 85]); snap(s, 0.1, [A.lvl(n), 85]); s.eq('hp', 260, 0); s.eq('lp', 3600, 0); s.fx('fla', { p1: 0.03, p2: 0.4, p3: 0.8, mix: 0.3 }); dub(s, 0.29, 0.4, 0.3, -0.3); plate(s, 0.22, 0.7, 0.45); s.vel([A.lvl(m), 60], [A.lvl(n), 45]); return s.p; },
 choirboy: h => { const s = kit(h), A = s.A; const v = wt(s, 'vox', 'vox', 0.55, 1, { posa: 0.25, posb: 0.7 }), t = sin(s, 1, 0.35), u = sin(s, 2, 0.16, 5), n = s.o('pink', 1, 0.16); const f = s.flt('fmnt', 800, 3, { par: 1, lvl: 1.6, spr: 0.25 }); s.flt('lp', 900, 0.7, { par: 1, lvl: 0.9 }); s.amp(0.012, 0.22, 0, 0.1, 25); s.lfo({ wav: 4, syn: 1, rdiv: 9, ltr: 0 }, [A.wt(v, 'mrph'), 100], [A.spr(f), 70]); snap(s, 0.03, [A.lvl(n), 90]); s.eq('hp', 170, 0); s.side(0.14, 12); box(s, 0.22, 0.35, 0.4); s.vel([A.cut(f), 32], [A.lvl(u), 55]); return s.p; },
 joystick: h => { const s = kit(h), A = s.A; const a = pul(s, 1, 0.4, 0.5), b = pul(s, 2, 0.4, 0.25), c = tri(s, 0.5, 0.35); s.plk(0.3, 0.14, 10); s.lfo({ wav: 2, rate: 24, ltr: 1 }, [A.lvl(b), 95]); snap(s, 0.13, [A.lvl(b), 80]); s.eq('hp', 110, 0); s.eq('lp', 6000, 0); s.warm(0.06, 0.8); s.side(0.18, 10); s.room(0.12, 0.3, 0.4, 3); s.vel([A.lvl(b), 50], [A.pw(a), 45]); return s.p; },
};

})();
/* WHAT THE PLUCK DICE ROLL. The 50 recipes Gad kept over two rounds, none he killed. STARGAZER and NEONFISH won with their echo and without: the dice have both.
   Wildness picks the shelf: round, warm and dark; club and funk; layers that take turns; strange. The two stars (VELVETROPE ICECUBE) count twice.
   `vary` moves what is safe: levels, colour, speeds, how much effect, and how long it rings, all the layers by the same amount so they keep their order.
   Never ratios, never feedback, never a drive. A sharp filter barely moves; one tuned to a note, not at all.
   TRIM is dB, from the loudest of the three lines: a roll keeps your fader where it is. */
LAB.TRIM = {"plucks2.velvetrope":1.6,"plucks2.icecube":1.5,"plucks1.candlewax":0.3,"plucks1.raindrop":-2.8,"plucks1.inkdrop":-0.5,"plucks1.oldtape":-2,"plucks1.coconut":2.8,"plucks1.toothpick":0.8,"plucks1.pizzicato":5.7,"plucks1.lutestring":-2.6,"plucks1.palmwine":3,"plucks1.hammerfall":2.3,"plucks2.cellar":-0.2,"plucks2.thumbnail":-3.2,"plucks2.hibiscus":-1.4,"plucks2.innards":0.1,"plucks2.parlour":-2.9,"plucks2.spindle":-5.1,"plucks2.velours":5.6,"plucks2.coalmine":3.1,"plucks2.paperboat":0.2,"plucks2.lagoon":4.7,"plucks1.stargazer":5.5,"pluckpairs1.stargazer":2.2,"plucks1.neonfish":-0.2,"pluckpairs1.neonfish":-2.4,"plucks1.confetti":0.5,"plucks1.sherbet":5.4,"plucks1.sonar":-4.4,"plucks1.pinball":-5.4,"plucks1.icicle":-0.1,"plucks1.bowery":-1.1,"plucks1.chickenscratch":2.9,"plucks2.skyscraper":-3.4,"plucks2.glowstick":4.3,"plucks2.polaroid":-1.6,"plucks2.riverbed":3.3,"plucks2.geode":-5.5,"plucks2.skylark":4.5,"plucks2.oilslick":7.5,"plucks2.joystick":0.7,"plucks1.domino":3.8,"plucks1.skipstone":-1.4,"plucks1.afterimage":8.8,"plucks1.backdraft":3.4,"plucks1.beadjar":1.2,"plucks1.vowelpop":-1.3,"plucks2.aftershock":0.7,"plucks2.roulette":1.8,"plucks2.choirboy":-0.7,"plucks1.rustbelt":5,"plucks2.sputnik":6.4};
LAB.TIERS = [
  'plucks2.velvetrope plucks2.velvetrope plucks2.icecube plucks2.icecube plucks1.candlewax plucks1.raindrop plucks1.inkdrop plucks1.oldtape plucks1.coconut plucks1.toothpick plucks1.pizzicato plucks1.lutestring plucks1.palmwine plucks1.hammerfall plucks2.cellar plucks2.thumbnail plucks2.hibiscus plucks2.innards plucks2.parlour plucks2.spindle plucks2.velours plucks2.coalmine plucks2.paperboat plucks2.lagoon',
  'plucks2.velvetrope plucks2.velvetrope plucks2.icecube plucks2.icecube plucks1.stargazer pluckpairs1.stargazer plucks1.neonfish pluckpairs1.neonfish plucks1.confetti plucks1.sherbet plucks1.sonar plucks1.pinball plucks1.icicle plucks1.bowery plucks1.chickenscratch plucks1.coconut plucks2.skyscraper plucks2.lagoon plucks2.glowstick plucks2.polaroid plucks2.riverbed plucks2.geode plucks2.skylark plucks2.oilslick plucks2.joystick',
  'plucks2.icecube plucks2.icecube plucks2.velvetrope plucks2.velvetrope plucks1.domino plucks1.skipstone plucks1.afterimage plucks1.backdraft plucks1.beadjar plucks1.vowelpop plucks1.confetti plucks1.icicle plucks1.sherbet plucks2.aftershock plucks2.roulette plucks2.oilslick plucks2.riverbed plucks2.geode plucks2.skylark plucks2.choirboy plucks2.spindle plucks2.glowstick',
  'plucks2.icecube plucks2.icecube plucks1.rustbelt plucks1.beadjar plucks1.vowelpop plucks1.skipstone plucks1.domino plucks1.backdraft plucks1.sonar plucks1.pinball plucks1.afterimage plucks2.sputnik plucks2.choirboy plucks2.joystick plucks2.roulette plucks2.aftershock plucks2.innards plucks2.geode'
].map(t => t.split(' '));
LAB.vary = (p, rnd, wild) => {
  const w = 0.5 + wild * 0.8, by = o => Math.pow(2, (rnd() * 2 - 1) * o * w), to = (v, a, b, d = 3) => +clamp(v, a, b).toFixed(d);
  const tuned = new Set(), bends = m => (m.routes || []).some(r => r.addr && r.addr.key === 'pitch'), ring = by(0.4);
  p.mod.forEach(m => { if (m.src === 4) (m.routes || []).forEach(r => { if (r.addr && r.addr.rack === 'flt') tuned.add(r.addr.slot); }); });
  p.osc.forEach((o, i) => { if (o.amt > 0 && i) o.amt = to(o.amt * by(0.35), 0.03, 1); if (o.fine) o.fine = to(o.fine * by(0.6), -14, 14, 1); });
  p.flt.forEach((f, i) => { if (f.typ && !tuned.has(i) && f.q < 6) f.frq = Math.round(clamp(f.frq * by(f.q >= 2.5 ? 0.1 : 0.3), 80, 14000)); });
  p.mod.forEach(m => { if (m.src === 1 && !bends(m) && m.d >= 0.04) m.d = to(m.d * ring, 0.03, 3); if (m.src === 2 && !m.syn) m.rate = to(m.rate * by(bends(m) ? 0.12 : 0.4), 0.05, 26); });
  p.fx.forEach(f => { if (['verb', 'phase', 'pha', 'fla'].includes(XTYPES[f.typ]) && f.mix < 0.8) f.mix = to(f.mix * by(0.35), 0.02, 0.5); });
  if (p.vox.glide > 0.02) p.vox.glide = to(p.vox.glide * by(0.5), 0.02, 0.25);
  return p;
};
/* a plain gain: the clipper at no drive is a straight line until full scale, and it is fed 12dB down */
LAB.trim = (p, db) => { if (Math.abs(db) < 0.7) return p; const f = p.fx.filter(x => !x.typ).pop(); if (!f) throw new Error('no slot for the trim');
  const i = db > 0 ? -6 : -12; Object.assign(f, { typ: XTYPES.indexOf('sat'), p1: 0, p2: 1, p3: DTYPES.indexOf('hard') - 1, p5: +(0.5 + i / 24.08).toFixed(3), p7: +clamp(0.5 + (db - i) / 24.08, 0, 1).toFixed(3), mix: 1, rv: 0 }); return p; };
LAB.roll = (rnd, wild, only) => {
  const T = LAB.TIERS[wild < 0.25 ? 0 : wild < 0.55 ? 1 : wild < 0.8 ? 2 : 3], id = only || T[Math.floor(rnd() * T.length)], [set, k] = id.split('.');
  return { p: LAB.trim(LAB.vary(LAB[set][k](LAB.tools(rnd)), rnd, wild), LAB.TRIM[id] || 0), id: k };
};

return LAB;})();
