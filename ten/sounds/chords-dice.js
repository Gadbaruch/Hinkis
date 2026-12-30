/* THE CHORD RECIPES THE DICE ROLL. Written by tools/pack_chords.js from lab/chords1 to 5 and lab/chords-dice.js: edit those. */
window.TENCHORDS=(()=>{const LAB={lines:{}};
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
/* CHORDS, ROUND 1. One key plays a whole chord here, so a chord sound is a tone AND a voicing, and both are judged.
   Gad (2026-12-25): "what about like supersaws?" (their home is here: 17 of these) and "all chords should be set to global" (every one is).
   Two ways to choose the notes: `scale` builds the triad of the key you press out of the global scale, so white keys make a real
   progression (what an anthem needs); a fixed shape moves in parallel, which is the house and dub way.
   A SUPERSAW, DONE PROPERLY: seven saws a note, free phase, detuned 15 to 30 cents; nothing under 120Hz, the bass lives there; the
   octave above quieter; velocity opens it; and the character is in the envelope and what it plays, not in more detune. */
(() => {
const Q = { oct: 0, fifth: 1, maj: 2, min: 3, ma7: 4, mi7: 5, sus: 6, add9: 7 }, X = { 0: 0, 7: 1, M7: 2, 9: 3, 11: 4, 13: 5 };
const kit = (h, q, o = {}) => { const s = LAB.kit(h); s.p.cat = 'chord';
  Object.assign(s.p.ply[0], { typ: 1, p1: q === 'scale' ? 2 : Q[q], p2: (o.strum || 0) / 1000, p3: 1, p4: X[o.ext || 0], p5: o.inv || 0, p7: o.open || 0, p8: o.bass || 0 }, q === 'scale' ? { map: 1, lay: 1 } : {}); return s; };
const saw = (s, r, a, f = 0) => s.o('saw', r, a, { phm: 1, fine: f }), sin = (s, r, a, f = 0) => s.o('sin', r, a, { fine: f }), tri = (s, r, a, f = 0) => s.o('tri', r, a, { fine: f });
const pul = (s, r, a, pw, f = 0) => s.o('sqr', r, a, { pw, phm: 1, fine: f });
const smp = (s, file, hz, oct, amt, x = {}) => { const i = s.o('smp', 130.813 / hz * oct, amt, { lps: 1, sst: 0, sen: 1, ...x }); s.p.osc[i].smp = { f: file }; return i; };
const wt = (s, a, b, amt, rat = 1, x = {}) => { const i = s.o('wt', rat, amt, { posa: 0.3, posb: 0.3, mrph: 0, fold: 0, phm: 1, ...x }); Object.assign(s.p.osc[i], { wta: WTNAMES.indexOf(a), wtb: WTNAMES.indexOf(b) }); return i; };
const sup = (s, uni = 7, sprd = 22, wide = 0.8) => s.vox({ uni, sprd, wide });
const pong = (s, sec, fb, mix, col = 0) => s.fx('dly', { p1: (sec - 0.02) / 1.3, p2: fb, p3: 3, p5: col, mix });
const plate = (s, mix, size = 0.6, damp = 0.35) => s.room(mix, size, damp, 1), spring = (s, mix, size = 0.6, damp = 0.4) => s.room(mix, size, damp, 2);
const pha = (s, hz, mix, depth = 0.8) => s.fx('pha', { p1: (hz - 0.05) / 3, p2: depth, p3: 1, mix });
const glue = (s, th = 0.62) => s.fx('comp', { p1: th, p2: 0.16, p3: 0.35, p4: 0.35, mix: 0.12 });
const sync = (s, wav, rdiv, ...to) => s.lfo({ wav, syn: 1, rdiv, ltr: 1 }, ...to), slow = (s, rate, ph, ...to) => s.lfo({ wav: 0, rate, ltr: 0, ph }, ...to);
/* a clean gain, moved by an LFO: the pump goes AFTER the drive, which otherwise flattens it (measured: 2.5dB of swing left out of 10) */
const pump = (s, o, amt) => { const i = s.fx('sat', { p1: 0, p2: 1, p3: 1, p5: 0.251, p7: 0.7, mix: 1 }); s.lfo(o, [s.A.fx(i, 'p7', 'out'), amt]); };
LAB.chords1 = {
 anthem: h => { const s = kit(h, 'scale'), A = s.A; saw(s, 1, 0.6); saw(s, 2, 0.28, 4); sup(s, 7, 24, 0.9); const f = s.flt('lp', 5200, 0.7); s.amp(0.02, 1, 0.9, 0.45); s.env(0.6, 1, 1, 0.5, 0, [A.cut(f), 40]); s.eq('hp', 150, 0); s.eq('hsh', 7000, 2); pong(s, 0.375, 0.4, 0.2, 0.1); plate(s, 0.28, 0.8, 0.25); s.vel([A.cut(f), 45]); s.press([A.cut(f), 40]); return s.p; },
 sunbeam: h => { const s = kit(h, 'scale'), A = s.A; saw(s, 1, 0.6); saw(s, 2, 0.2, -4); sup(s, 7, 20, 0.85); const f = s.flt('lp', 260, 1.6, { pol: 1 }); s.amp(0.05, 1, 1, 0.6); s.env(3.4, 1, 1, 0.6, 0, [A.cut(f), 108]); s.eq('hp', 130, 0); pha(s, 0.12, 0.3); pong(s, 0.375, 0.35, 0.16); plate(s, 0.25, 0.75, 0.25); s.vel([A.cut(f), 35]); return s.p; },
 vapour: h => { const s = kit(h, 'mi7', { ext: 9, open: 1 }), A = s.A; saw(s, 1, 0.6); pul(s, 1, 0.2, 0.35, 5); sup(s, 5, 26, 0.7); const f = s.flt('lp', 900, 1.1); s.amp(0.09, 1, 0.9, 0.7); slow(s, 0.11, 270, [A.cut(f), 55]); s.eq('hp', 110, 0); pha(s, 0.2, 0.45); s.warm(0.08, 0.8); s.side(0.25, 13); plate(s, 0.22, 0.65, 0.4); s.vel([A.cut(f), 45]); s.press([A.cut(f), 45]); return s.p; },
 filterhouse: h => { const s = kit(h, 'mi7', { ext: 9 }), A = s.A; saw(s, 1, 0.6); pul(s, 1, 0.3, 0.5, 6); sup(s, 5, 16, 0.6); const f = s.flt('lp', 420, 4.5, { pol: 1 }); s.amp(0.004, 1, 0.85, 0.12); slow(s, 0.12, 270, [A.cut(f), 78]); s.env(0.002, 0.25, 0.2, 0.1, 0, [A.cut(f), 40]); s.eq('hp', 100, 0); s.sat('sat', 0.3, 0.7, 0.75); pha(s, 0.25, 0.35); glue(s, 0.5); plate(s, 0.1, 0.35, 0.4); s.vel([A.cut(f), 35]); return s.p; },
 hoover: h => { const s = kit(h, 'fifth', { bass: 1 }), A = s.A; const p = pul(s, 1, 0.5, 0.3), a = saw(s, 1, 0.45, 5), b = pul(s, 0.5, 0.35, 0.25, -6); sup(s, 3, 30, 0.35); const f = s.flt('lp', 4600, 1.4); s.amp(0.01, 1, 0.9, 0.25); s.env(0.001, 0.28, 0, 0.1, 0, [A.pitch, -7]); s.lfo({ wav: 1, rate: 1.4, ltr: 1 }, [A.pw(p), 75], [A.pw(b), 70]); s.eq('hp', 90, 0); s.fx('phase', { p1: 0.2, p2: 0.9, p3: 0.8, mix: 0.4 }); s.sat('tube', 0.35, 0.6, 0.75); plate(s, 0.18, 0.6, 0.3); s.vel([A.cut(f), 40]); return s.p; },
 garage: h => { const s = kit(h, 'mi7', { ext: 9 }), A = s.A; const a = sin(s, 1, 0.5), m = s.fm(2, 0.35, a), b = pul(s, 1, 0.22, 0.45, 4), k = sin(s, 5, 0.14); const f = s.flt('lp', 2600, 0.8); s.amp(0.001, 0.2, 0.3, 0.06); s.fall(0.1, k); s.env(0.001, 0.12, 0.2, 0.06, 0, [A.lvl(m), 60]); s.env(0.001, 0.045, 0, 0.03, 0, [A.pitch, -3]); s.eq('hp', 130, 0); s.sat('sat', 0.3, 0.6, 0.8); s.side(0.25, 12); s.room(0.15, 0.4, 0.35, 3); s.vel([A.lvl(m), 45]); return s.p; },
 harpglass: h => { const s = kit(h, 'ma7', { strum: 55, open: 2 }), A = s.A; const c = sin(s, 1, 0.5), m = s.fm(4, 0.2, c), d = sin(s, 2.32, 0.08), e = tri(s, 1, 0.2, 4); s.amp(0.002, 2.6, 0, 0.9, -20); s.fall(0.5, d); s.env(0.001, 0.6, 0, 0.4, 0, [A.lvl(m), 70]); s.eq('hp', 120, 0); pong(s, 0.375, 0.45, 0.25, 0.1); s.fx('grain', { p1: 0.55, p2: 0.45, p3: 0.75, p4: 0.55, p5: 0.3, p6: 0.4, p7: 0.95, p8: 0.5, mix: 0.18 }); plate(s, 0.34, 0.9, 0.18); s.vel([A.lvl(m), 50]); return s.p; },
 disco: h => { const s = kit(h, 'mi7', { open: 1 }), A = s.A; saw(s, 1, 0.45, -6); saw(s, 2, 0.4, 6); const n = s.o('pink', 1, 0.12); s.vox({ uni: 3, sprd: 18, wide: 0.9 }); const f = s.flt('lp', 4200, 0.7), g = s.flt('peq', 1300, 1.4, { gn: 5 }); s.amp(0.035, 0.4, 0.75, 0.22); s.env(0.03, 0.2, 0.3, 0.1, 0, [A.lvl(n), 80]); s.lfo({ wav: 0, rate: 5.6, ltr: 0 }, [A.pitch, 0.13]); s.eq('hp', 220, 0); s.fx('phase', { p1: 0.1, p2: 0.6, p3: 1, mix: 0.35 }); plate(s, 0.24, 0.6, 0.3); s.vel([A.cut(f), 40]); return s.p; },
 talkbox: h => { const s = kit(h, 'mi7', { ext: 9 }), A = s.A; saw(s, 1, 0.5); pul(s, 1, 0.3, 0.3, 5); const f = s.flt('vowl', 560, 6, { par: 1, lvl: 2, spr: 0.1 }); s.flt('lp', 500, 0.7, { par: 1, lvl: 0.7 }); s.vox({ uni: 3, sprd: 12, wide: 0.6 }); s.amp(0.01, 0.6, 0.85, 0.12); s.env(0.11, 0.5, 0.25, 0.15, 0, [A.spr(f), 92]); s.env(0.001, 0.08, 0, 0.05, 0, [A.pitch, -1.5]); s.eq('hp', 120, 0); s.sat('tube', 0.35, 0.7, 0.7); s.chorus(0.35, 0.12, 0.45); s.room(0.14, 0.4, 0.35, 3); s.vel([A.spr(f), 40]); s.press([A.spr(f), 50]); return s.p; },
};

})();
/* CHORDS, ROUND 2. Gad after round 1 (16 of 32 kept): "all chords profiles should be short release otherwise they are too similar to
   pads, and not much percussive otherwise they are too much like keys". So a chord is a BODY with two clean edges:
     it stops when you let go: 20dB down inside about a third of a second, room included (HEAVEN and HARPGLASS took seconds)
     it swells in over 8 to 50ms and holds; what it hits with is never more than 3dB over what it holds (M1 8, ICEBOX 13, NYLON 14)
   Space comes from width and small rooms, movement from inside the held chord. `tight` holds any recipe to it, kept ones too. */
(() => {
const Q = { oct: 0, fifth: 1, maj: 2, min: 3, ma7: 4, mi7: 5, sus: 6, add9: 7 }, X = { 0: 0, 7: 1, M7: 2, 9: 3, 11: 4, 13: 5 };
const REL = 0.13;
const tight = (fn, o = {}) => h => { const K = LAB.kit;
  LAB.kit = hh => { const s = K(hh), { amp, env, fx, room } = s;
    s.amp = (a, d, su, r, c) => amp(Math.max(a, o.a || 0.01), o.d || d, o.su || su, Math.min(r, o.r || REL), c);
    s.env = (a, d, su, r, ...x) => env(a, d, su, Math.min(r, REL), ...x);
    s.room = (m, z, damp, rv) => room(m * 0.7, Math.min(z, 0.3), Math.max(damp, 0.4), rv);
    s.fx = (t, x) => t === 'dly' && x.p2 > 0.05 ? 0 : t === 'grain' ? 0 : fx(t, t === 'verb' ? { ...x, p1: Math.min(x.p1, 0.3), p2: Math.max(x.p2, 0.4), mix: x.mix * 0.7 } : x); return s; };
  try { return fn(h); } finally { LAB.kit = K; } };
LAB.tight = tight;
const kit = (h, q, o = {}) => { const s = LAB.kit(h); s.p.cat = 'chord';
  Object.assign(s.p.ply[0], { typ: 1, p1: q === 'scale' ? 2 : Q[q], p2: (o.strum || 0) / 1000, p3: 1, p4: X[o.ext || 0], p5: o.inv || 0, p7: o.open || 0, p8: o.bass || 0 }, q === 'scale' ? { map: 1, lay: 1 } : {}); return s; };
const saw = (s, r, a, f = 0) => s.o('saw', r, a, { phm: 1, fine: f }), sin = (s, r, a, f = 0) => s.o('sin', r, a, { fine: f }), tri = (s, r, a, f = 0) => s.o('tri', r, a, { fine: f });
const pul = (s, r, a, pw, f = 0) => s.o('sqr', r, a, { pw, phm: 1, fine: f });
const wt = (s, a, b, amt, rat = 1, x = {}) => { const i = s.o('wt', rat, amt, { posa: 0.3, posb: 0.3, mrph: 0, fold: 0, phm: 1, ...x }); Object.assign(s.p.osc[i], { wta: WTNAMES.indexOf(a), wtb: WTNAMES.indexOf(b) }); return i; };
const sup = (s, uni = 7, sprd = 22, wide = 0.8) => s.vox({ uni, sprd, wide });
const small = (s, mix = 0.18, size = 0.28, damp = 0.4, rv = 3) => s.room(mix, size, damp, rv);
const free = (s, wav, rate, ...to) => s.lfo({ wav, rate, ltr: 0 }, ...to), vib = (s, rate, amt) => free(s, 0, rate, [s.A.pitch, amt]);
const N = {
 velvet: h => { const s = kit(h, 'ma7', { open: 1 }), A = s.A; saw(s, 1, 0.6); saw(s, 0.5, 0.25, 4); sup(s, 7, 20, 0.8); const f = s.flt('lp', 520, 0.9, { pol: 1 }); s.amp(0.03, 1, 0.95, 0.12); s.env(0.18, 0.8, 0.5, 0.1, 0, [A.cut(f), 35]); s.eq('hp', 90, 0); s.fx('tape', { p1: 0.2, p2: 0.5, mix: 1 }); s.chorus(0.4, 0.1, 0.5); small(s, 0.16); s.vel([A.cut(f), 50]); s.press([A.cut(f), 45]); return s.p; },
 titan: h => { const s = kit(h, 'fifth', { bass: 1 }), A = s.A; saw(s, 1, 0.6); saw(s, 2, 0.4, 5); saw(s, 3, 0.2, -4); sup(s, 5, 26, 0.7); const f = s.flt('lp', 4200, 0.9); s.amp(0.012, 0.6, 0.85, 0.12); s.env(0.05, 0.5, 0.5, 0.1, 0, [A.cut(f), 35]); s.eq('hp', 80, 0); s.sat('tube', 0.3, 0.55, 0.85); s.eq('peq', 2800, -3); small(s, 0.2, 0.3, 0.35); s.vel([A.cut(f), 45]); return s.p; },
 jetstream: h => { const s = kit(h, 'sus', { open: 1 }), A = s.A; saw(s, 1, 0.6); saw(s, 2, 0.3, 6); sup(s, 5, 18, 0.7); const f = s.flt('lp', 3600, 0.7); s.amp(0.02, 1, 0.95, 0.1); s.eq('hp', 190, 0); s.fx('fla', { p1: 0.09, p2: 0.8, p3: 0.68, mix: 0.6 }); small(s, 0.14); s.vel([A.cut(f), 45]); return s.p; },
 peacock: h => { const s = kit(h, 'add9', { inv: 1 }), A = s.A; saw(s, 1, 0.6); saw(s, 2, 0.25, 5); sup(s, 7, 24, 0.9); const f = s.flt('bp', 700, 1.6, { par: 1, lvl: 1.8 }), g = s.flt('hp', 3200, 0.8, { par: 1, lvl: 0.8 }); s.amp(0.015, 1, 0.95, 0.11); s.env(0.45, 0.8, 0.4, 0.1, 0, [A.cut(f), 75]); s.eq('hp', 160, 0); small(s, 0.18); s.vel([A.cut(f), 50]); s.press([A.cut(f), 40]); return s.p; },
 ribbon: h => { const s = kit(h, 'scale', { open: 1 }), A = s.A; saw(s, 1, 0.6); tri(s, 1, 0.4, 3); sup(s, 5, 15, 0.7); const f = s.flt('lp', 2300, 1); s.amp(0.045, 1, 1, 0.12); s.env(0.001, 0.13, 0, 0.05, 0, [A.pitch, -2]); s.lfo({ wav: 0, rate: 5.2, ltr: 0 }, [A.pitch, 0.14]); s.env(0.12, 0.6, 0.7, 0.1, 0, [A.cut(f), 40]); s.eq('hp', 120, 0); s.eq('peq', 900, 2.5); s.side(0.25, 13); small(s, 0.18); s.vel([A.cut(f), 45]); return s.p; },
 bronze: h => { const s = kit(h, 'add9', { open: 1 }), A = s.A; const a = sin(s, 1, 0.5), m = s.fm(1, 0.5, a), b = sin(s, 1, 0.4, 7), n = s.fm(1, 0.4, b), c = sin(s, 2, 0.12, -4); s.amp(0.02, 1, 0.92, 0.1); s.env(0.06, 0.4, 0.6, 0.1, 0, [A.lvl(m), 65], [A.lvl(n), 60]); s.lfo({ wav: 0, rate: 5.4, ltr: 0 }, [A.pitch, 0.08]); s.eq('hp', 90, 0); s.chorus(0.38, 0.12, 0.45); small(s, 0.18); s.vel([A.lvl(m), 45], [A.lvl(n), 45]); s.press([A.lvl(m), 40]); return s.p; },
 pipes: h => { const s = kit(h, 'sus', { bass: 1 }), A = s.A; tri(s, 1, 0.5); sin(s, 2, 0.22, 3); sin(s, 3, 0.12, -3); const n = s.o('pink', 1, 0.35), k = sin(s, 5, 0.05); s.vox({ uni: 2, sprd: 7, wide: 0.8 }); const f = s.flt('lp', 3000, 0.7); s.amp(0.035, 1, 0.95, 0.12); s.env(0.03, 0.12, 0.45, 0.08, 0, [A.lvl(n), 65]); s.lfo({ wav: 5, rate: 1.6, ltr: 1 }, [A.lvl(n), 25], [A.pitch, 0.06]); s.eq('hp', 80, 0); small(s, 0.26, 0.34, 0.35, 1); s.vel([A.lvl(n), 40], [A.cut(f), 40]); return s.p; },
 musette: h => { const s = kit(h, 'scale'), A = s.A; pul(s, 1, 0.45, 0.28, -13); pul(s, 1, 0.45, 0.28, 13); pul(s, 1, 0.3, 0.22); pul(s, 0.5, 0.2, 0.3, 3); const f = s.flt('lp', 3600, 0.8); s.amp(0.018, 1, 0.95, 0.07); s.lfo({ wav: 5, rate: 1.1, ltr: 1 }, [A.cut(f), 25]); s.eq('hp', 150, 0); s.eq('peq', 1500, 4); s.warm(0.06, 0.85); s.side(0.24, 11); small(s, 0.14); s.vel([A.cut(f), 40]); s.press([A.cut(f), 45]); return s.p; },
 lowlight: h => { const s = kit(h, 'mi7', { ext: 11 }), A = s.A; sin(s, 1, 0.5); saw(s, 1, 0.3, 5); pul(s, 0.5, 0.2, 0.5, -4); s.vox({ uni: 2, sprd: 10, wide: 0.6 }); const f = s.flt('lp', 480, 1.4); s.amp(0.012, 0.6, 0.85, 0.09); s.env(0.02, 0.3, 0.35, 0.08, 0, [A.cut(f), 50]); s.eq('hp', 85, 0); s.sat('sat', 0.25, 0.55, 0.8); s.fx('pha', { p1: 0.05, p2: 0.6, p3: 1, mix: 0.3 }); s.side(0.24, 13); small(s, 0.12); s.vel([A.cut(f), 55]); return s.p; },
 ahh: h => { const s = kit(h, 'scale', { open: 1 }), A = s.A; const v = wt(s, 'vox', 'vox', 0.5, 1, { posa: 0.25, posb: 0.5 }), w = wt(s, 'vox', 'vox', 0.4, 1, { posa: 0.4, posb: 0.3, fine: -10 }), n = s.o('pink', 1, 0.14); s.vox({ uni: 4, sprd: 17, wide: 0.9 }); const f = s.flt('lp', 2400, 0.7); s.amp(0.05, 1, 0.95, 0.13); vib(s, 5.1, 0.16); s.env(0.12, 0.5, 0.5, 0.1, 0, [A.cut(f), 40], [A.wt(v, 'mrph'), 50]); s.eq('hp', 150, 0); s.eq('peq', 1000, 3); small(s, 0.26, 0.34, 0.35, 1); s.vel([A.cut(f), 45]); s.press([A.wt(v, 'mrph'), 50]); return s.p; },
 arcade: h => { const s = kit(h, 'add9'), A = s.A; const a = pul(s, 1, 0.5, 0.25), b = pul(s, 2, 0.25, 0.125, 4), c = tri(s, 0.5, 0.4); s.amp(0.008, 0.6, 0.85, 0.06); s.lfo({ wav: 2, syn: 1, rdiv: 12, ltr: 1 }, [A.pw(a), 80], [A.lvl(b), 90]); vib(s, 6, 0.15); s.eq('hp', 120, 0); s.fx('qual', { p3: 3, p1: 0.4, p2: 0.6, mix: 0.85 }); s.eq('lp', 7000, 0); s.side(0.28, 11); small(s, 0.12); s.vel([A.lvl(b), 50]); return s.p; },
};
LAB.chords2 = Object.fromEntries(Object.entries(N).map(([k, f]) => [k, tight(f)]));
const K = LAB.chords1; Object.assign(K, { anthem: tight(K.anthem), sunbeam: tight(K.sunbeam), vapour: tight(K.vapour, { a: 0.05 }), harpglass: tight(K.harpglass, { su: 0.7, d: 1.2 }) });
})();
/* CHORDS, ROUND 3. Gad after round 2 (15 of 32 kept): "you use too much distortions, and im missing more dark and more evolving and
   more funky sounds, could be more produced". Of the 17 killed 12 had a drive on them; of the 15 kept, 11 had none.
   SO: NO SATURATION ANYWHERE. No sat, no crusher, no tape drive: the build throws if one gets in. Weight comes from an octave under, bite
   from a filter. PRODUCED means layers with a job each: a body in the middle, air above it wide, one thing that moves, a cut where the mud
   is, a small room that starts late (pre-delay) so the front stays clear. EVOLVING happens inside the held chord, over 2 to 4 seconds;
   the end is still short (round 2's profile, `LAB.tight`). */
(() => {
const Q = { oct: 0, fifth: 1, maj: 2, min: 3, ma7: 4, mi7: 5, sus: 6, add9: 7 }, X = { 0: 0, 7: 1, M7: 2, 9: 3, 11: 4, 13: 5 };
const kit = (h, q, o = {}) => { const s = LAB.kit(h); s.p.cat = 'chord';
  Object.assign(s.p.ply[0], { typ: 1, p1: q === 'scale' ? 2 : Q[q], p2: (o.strum || 0) / 1000, p3: 1, p4: X[o.ext || 0], p5: o.inv || 0, p7: o.open || 0, p8: o.bass || 0 }, q === 'scale' ? { map: 1, lay: 1 } : {}); return s; };
const saw = (s, r, a, f = 0) => s.o('saw', r, a, { phm: 1, fine: f }), sin = (s, r, a, f = 0) => s.o('sin', r, a, { fine: f }), tri = (s, r, a, f = 0) => s.o('tri', r, a, { fine: f });
const pul = (s, r, a, pw, f = 0) => s.o('sqr', r, a, { pw, phm: 1, fine: f });
const wt = (s, a, b, amt, rat = 1, x = {}) => { const i = s.o('wt', rat, amt, { posa: 0.3, posb: 0.3, mrph: 0, fold: 0, phm: 1, ...x }); Object.assign(s.p.osc[i], { wta: WTNAMES.indexOf(a), wtb: WTNAMES.indexOf(b) }); return i; };
const sup = (s, uni = 7, sprd = 22, wide = 0.8) => s.vox({ uni, sprd, wide });
const small = (s, mix = 0.18, size = 0.28, damp = 0.4, rv = 3) => s.room(mix, size, damp, rv);
const free = (s, wav, rate, ...to) => s.lfo({ wav, rate, ltr: 0 }, ...to), vib = (s, rate, amt) => free(s, 0, rate, [s.A.pitch, amt]);

const plate = (s, mix, damp = 0.4, pre = 0.12) => s.fx('verb', { rv: 1, p1: 0.3, p2: damp, p3: 1, p5: pre, mix });
const pha = (s, hz, mix, depth = 0.8) => s.fx('pha', { p1: (hz - 0.05) / 3, p2: depth, p3: 1, mix }), fla = (s, hz, fb, mix) => s.fx('fla', { p1: (hz - 0.05) / 2, p2: fb, p3: 1, mix });
const glue = s => s.fx('comp', { p1: 0.66, p2: 0.12, p3: 0.4, p4: 0.4, mix: 0.1 }), mud = (s, hz = 330, db = -3) => s.eq('peq', hz, db), air = (s, db = 3) => s.eq('hsh', 7500, db);
const grow = (s, t, ...to) => s.env(t, 1, 1, 0.1, 0, ...to);                                  // something that arrives while you hold
const sync = (s, wav, rdiv, ...to) => s.lfo({ wav, syn: 1, rdiv, ltr: 1 }, ...to), slow = (s, rate, ph, ...to) => s.lfo({ wav: 0, rate, ltr: 1, ph }, ...to);
const N = {
 undertow: h => { const s = kit(h, 'min', { ext: 9, open: 1 }), A = s.A; saw(s, 1, 0.55); saw(s, 0.5, 0.4, 5); sin(s, 0.5, 0.35); sup(s, 5, 19, 0.7); const f = s.flt('lp', 400, 1.3, { pol: 1 }), g = s.flt('ntc', 420, 2.5); s.amp(0.025, 1, 0.95, 0.12); slow(s, 0.21, 270, [A.cut(g), 100], [A.cut(f), 62]); s.eq('hp', 60, 0); mud(s, 260, -3); s.chorus(0.35, 0.05, 0.5); plate(s, 0.2, 0.6); glue(s); s.vel([A.cut(f), 45]); s.press([A.cut(f), 45]); return s.p; },
 obsidian: h => { const s = kit(h, 'fifth', { ext: 9, bass: 1 }), A = s.A; const w = wt(s, 'glass', 'grit', 0.45, 1, { posa: 0.15, posb: 0.4 }), a = saw(s, 1, 0.35, -8), b = saw(s, 1, 0.35, 8); sin(s, 1, 0.3); s.vox({ uni: 3, sprd: 14, wide: 0.7 }); const f = s.flt('lp', 700, 1.4, { pol: 1 }); s.amp(0.02, 1, 0.95, 0.11); grow(s, 2.8, [A.wt(w, 'mrph'), 85], [A.cut(f), 40]); s.eq('hp', 55, 0); mud(s, 280, -3.5); pha(s, 0.11, 0.35); plate(s, 0.18, 0.6); s.vel([A.cut(f), 45]); return s.p; },
 catacomb: h => { const s = kit(h, 'min', { open: 2, bass: 1 }), A = s.A; const v = wt(s, 'vox', 'vox', 0.5, 1, { posa: 0.05, posb: 0.35 }), w = wt(s, 'vox', 'vox', 0.4, 1, { posa: 0.15, posb: 0.05, fine: -9 }); sin(s, 0.5, 0.3); const n = s.o('brwn', 1, 0.2); s.vox({ uni: 3, sprd: 15, wide: 0.9 }); const f = s.flt('lp', 850, 0.9); s.amp(0.045, 1, 0.95, 0.13); slow(s, 0.24, 270, [A.wt(v, 'mrph'), 90], [A.cut(f), 40]); vib(s, 4.4, 0.09); s.eq('hp', 60, 0); mud(s, 350, -2.5); plate(s, 0.32, 0.5, 0.2); s.vel([A.cut(f), 45]); s.press([A.cut(f), 40]); return s.p; },
 tarpit: h => { const s = kit(h, 'mi7', { open: 1 }), A = s.A; const p = pul(s, 1, 0.5, 0.3), q = pul(s, 0.5, 0.4, 0.4, 5), r = saw(s, 1, 0.25, -7); sup(s, 4, 17, 0.6); const f = s.flt('lp', 300, 2.6, { pol: 1 }); s.amp(0.02, 1, 0.95, 0.11); s.env(0.35, 1.6, 0.3, 0.1, 0, [A.cut(f), 46]); s.lfo({ wav: 1, rate: 0.5, ltr: 1 }, [A.pw(p), 75], [A.pw(q), 60]); s.eq('hp', 60, 0); mud(s, 240, -3); s.chorus(0.4, 0.07, 0.55); plate(s, 0.15, 0.6); s.vel([A.cut(f), 50]); return s.p; },
 blacksilk: h => { const s = kit(h, 'min', { ext: 11, inv: 1 }), A = s.A; saw(s, 1, 0.5); saw(s, 2, 0.18, 6); const n = s.o('pink', 1, 0.2); sin(s, 0.5, 0.35); sup(s, 7, 23, 0.9); const f = s.flt('lp', 1250, 0.7); s.amp(0.05, 1, 0.95, 0.13); grow(s, 1.6, [A.lvl(n), 70]); slow(s, 0.13, 90, [A.cut(f), -45]); s.eq('hp', 65, 0); mud(s, 320, -4); air(s, 2); s.chorus(0.3, 0.06, 0.4); plate(s, 0.24, 0.45, 0.16); s.vel([A.cut(f), 45]); return s.p; },
 chrysalis: h => { const s = kit(h, 'ma7', { ext: 9, open: 1 }), A = s.A; const a = sin(s, 1, 0.55), b = saw(s, 1, 0.45, 5), c = saw(s, 2, 0.25, -5), n = s.o('pink', 1, 0.16); sup(s, 4, 18, 0.8); const f = s.flt('lp', 700, 1); s.amp(0.03, 1, 0.95, 0.12); grow(s, 1.8, [A.lvl(b), 100]); grow(s, 3.4, [A.lvl(c), 100], [A.lvl(n), 100], [A.cut(f), 80]); s.eq('hp', 100, 0); mud(s); air(s, 2.5); s.chorus(0.35, 0.08, 0.45); plate(s, 0.22, 0.35); s.vel([A.cut(f), 40]); return s.p; },
 kaleido: h => { const s = kit(h, 'add9', { open: 1 }), A = s.A; const a = wt(s, 'basic', 'vox', 0.5, 1, { posa: 0.1, posb: 0.5 }), b = wt(s, 'pulse', 'glass', 0.35, 1, { posa: 0.2, posb: 0.6, fine: 8 }), c = sin(s, 1, 0.3); s.vox({ uni: 4, sprd: 16, wide: 0.9 }); const f = s.flt('fmnt', 620, 2.5, { par: 1, lvl: 1.5, spr: 0.3 }); s.flt('lp', 420, 0.8, { par: 1, lvl: 0.7 }); s.amp(0.025, 1, 0.95, 0.12); grow(s, 3.2, [A.wt(a, 'mrph'), 100], [A.wt(a, 'posa'), 90], [A.cut(f), 70]); slow(s, 0.3, 270, [A.wt(b, 'mrph'), 100], [A.wt(b, 'posb'), 80]); s.eq('hp', 110, 0); mud(s); pha(s, 0.14, 0.25); s.side(0.22, 12); plate(s, 0.2, 0.35); s.vel([A.cut(f), 40]); return s.p; },
 formantia: h => { const s = kit(h, 'mi7', { ext: 9, open: 1 }), A = s.A; saw(s, 1, 0.5); pul(s, 1, 0.25, 0.35, 6); sup(s, 5, 18, 0.8); const f = s.flt('vowl', 600, 4, { par: 1, lvl: 1.3, spr: 0.12 }); s.flt('lp', 620, 0.7, { par: 1, lvl: 1.1 }); s.amp(0.03, 1, 0.95, 0.12); grow(s, 3.4, [A.spr(f), 82]); slow(s, 0.4, 0, [A.cut(f), 18]); s.eq('hp', 100, 0); mud(s, 300, -2); s.chorus(0.35, 0.09, 0.5); plate(s, 0.22, 0.4); s.vel([A.cut(f), 20]); s.press([A.cut(f), 35]); return s.p; },
 ascender: h => { const s = kit(h, 'sus', { ext: 9, open: 1 }), A = s.A; saw(s, 1, 0.55); const b = saw(s, 1.5, 0.5, 4), c = saw(s, 2, 0.55, -4), d = saw(s, 3, 0.45, 3); sup(s, 4, 20, 0.9); const f = s.flt('lp', 750, 1.1); s.amp(0.025, 1, 0.95, 0.12); s.env(0.8, 1, 1, 0.1, 0, [A.lvl(b), 100]); s.env(1.9, 1, 1, 0.1, 0, [A.lvl(c), 100]); s.env(3.5, 1, 1, 0.1, 0, [A.lvl(d), 100], [A.cut(f), 92]); s.eq('hp', 100, 0); mud(s); air(s, 2); s.side(0.22, 13); plate(s, 0.24, 0.35); s.vel([A.cut(f), 40]); return s.p; },
 dawnchorus: h => { const s = kit(h, 'scale', { open: 1, bass: 1 }), A = s.A; const v = wt(s, 'vox', 'vox', 0.45, 1, { posa: 0.1, posb: 0.7 }), w = saw(s, 1, 0.35, 5), k = wt(s, 'vox', 'vox', 0.28, 2, { posa: 0.6, posb: 0.3, fine: -7 }), n = s.o('pink', 1, 0.16); s.vox({ uni: 4, sprd: 17, wide: 0.9 }); const f = s.flt('lp', 1500, 0.7); s.amp(0.045, 1, 0.95, 0.13); grow(s, 2.6, [A.wt(v, 'mrph'), 100], [A.lvl(k), 100], [A.cut(f), 55]); vib(s, 5, 0.1); s.eq('hp', 85, 0); mud(s, 340, -2.5); air(s, 2.5); plate(s, 0.3, 0.3, 0.16); s.vel([A.cut(f), 40]); return s.p; },
 polarity: h => { const s = kit(h, 'mi7', { ext: 11, open: 1 }), A = s.A; const a = sin(s, 1, 0.5), m = s.fm(1, 0.55, a), b = sin(s, 1, 0.45, 9), n = s.fm(2, 0.42, b); sin(s, 0.5, 0.25); s.vox({ uni: 2, sprd: 8, wide: 0.9 }); s.amp(0.025, 1, 0.95, 0.11); slow(s, 0.26, 270, [A.lvl(m), 95]); slow(s, 0.26, 90, [A.lvl(n), 95]); s.eq('hp', 80, 0); mud(s, 300, -2); s.chorus(0.35, 0.1, 0.45); plate(s, 0.2, 0.4); s.vel([A.lvl(m), 35], [A.lvl(n), 35]); return s.p; },
 staircase: h => { const s = kit(h, 'min', { ext: 9, open: 1 }), A = s.A; saw(s, 1, 0.55); pul(s, 1, 0.3, 0.4, 6); sup(s, 5, 19, 0.8); const f = s.flt('lp', 480, 2.2, { pol: 1 }); s.amp(0.02, 1, 0.95, 0.1); s.lfo({ wav: 4, syn: 1, rdiv: 9, ltr: 1, slew: 0.12 }, [A.cut(f), 60]); grow(s, 3.4, [A.cut(f), 45]); s.eq('hp', 85, 0); mud(s); pha(s, 0.2, 0.3); s.side(0.24, 12); plate(s, 0.18, 0.4); s.vel([A.cut(f), 35]); return s.p; },
 slinky: h => { const s = kit(h, 'mi7', { ext: 9 }), A = s.A; saw(s, 1, 0.5); pul(s, 1, 0.35, 0.3, 5); s.vox({ uni: 2, sprd: 8, wide: 0.5 }); const f = s.flt('bp', 420, 3.2, { par: 1, lvl: 2 }); s.flt('lp', 520, 0.8, { par: 1, lvl: 0.7 }); s.amp(0.01, 0.6, 0.85, 0.07); s.env(0.07, 0.22, 0.12, 0.08, 0, [A.cut(f), 78]); s.eq('hp', 100, 0); mud(s, 280, -2); pha(s, 0.35, 0.4); s.side(0.24, 11); plate(s, 0.12, 0.45); s.vel([A.cut(f), 50]); s.press([A.cut(f), 50]); return s.p; },
 zapp: h => { const s = kit(h, 'mi7', { ext: 11, inv: 1 }), A = s.A; saw(s, 1, 0.55); pul(s, 1, 0.3, 0.25, -5); s.vox({ uni: 3, sprd: 11, wide: 0.6 }); const f = s.flt('vowl', 560, 6, { par: 1, lvl: 2, spr: 0.75 }); s.flt('lp', 460, 0.7, { par: 1, lvl: 0.7 }); s.amp(0.012, 0.6, 0.9, 0.08); s.env(0.09, 0.2, 0.25, 0.08, 0, [A.spr(f), -85]); s.env(0.001, 0.08, 0, 0.05, 0, [A.pitch, -1]); s.eq('hp', 100, 0); air(s, 2); s.chorus(0.4, 0.12, 0.5); plate(s, 0.14, 0.4); s.vel([A.spr(f), 30]); s.press([A.spr(f), 50]); return s.p; },
 mothership: h => { const s = kit(h, 'mi7', { ext: 9, open: 1, bass: 1 }), A = s.A; saw(s, 1, 0.5, -7); saw(s, 1, 0.5, 7); pul(s, 2, 0.15, 0.4); s.vox({ uni: 2, sprd: 9, wide: 0.7 }); const f = s.flt('lp', 520, 2.4, { pol: 1 }); s.amp(0.015, 0.6, 0.9, 0.09); s.env(0.13, 0.35, 0.35, 0.1, 0, [A.cut(f), 80]); s.env(0.001, 0.11, 0, 0.05, 0, [A.pitch, -1.5]); s.eq('hp', 70, 0); mud(s); air(s, 2); pha(s, 0.25, 0.45); plate(s, 0.16, 0.4); glue(s); s.vel([A.cut(f), 50]); return s.p; },
 velcro: h => { const s = kit(h, 'mi7', { ext: 9 }), A = s.A; saw(s, 1, 0.5); saw(s, 1, 0.4, 9); sup(s, 4, 16, 0.7); const f = s.flt('lp', 420, 3, { pol: 1 }); s.amp(0.01, 1, 0.95, 0.06); sync(s, 3, 12, [A.cut(f), 62]); sync(s, 0, 4, [A.cut(f), 40]); s.eq('hp', 90, 0); mud(s, 280, -2.5); pha(s, 0.18, 0.35); s.side(0.25, 12); plate(s, 0.13, 0.45); s.vel([A.cut(f), 40]); return s.p; },
 discothread: h => { const s = kit(h, 'mi7', { open: 1, ext: 9 }), A = s.A; saw(s, 1, 0.4, -7); saw(s, 2, 0.38, 7); const n = s.o('pink', 1, 0.1); s.vox({ uni: 4, sprd: 18, wide: 1 }); const f = s.flt('lp', 3000, 0.8), g = s.flt('peq', 1200, 1.2, { gn: 4 }); s.amp(0.03, 0.5, 0.9, 0.08); s.env(0.05, 0.25, 0.4, 0.08, 0, [A.cut(f), 45]); vib(s, 5.7, 0.12); s.eq('hp', 200, 0); fla(s, 0.22, 0.35, 0.3); air(s, 2.5); plate(s, 0.2, 0.3); s.vel([A.cut(f), 45]); return s.p; },
 hornswoggle: h => { const s = kit(h, 'mi7', { ext: 9, inv: 1 }), A = s.A; const b = wt(s, 'brass', 'brass', 0.5, 1, { posa: 0.2, posb: 0.7 }), c = saw(s, 1, 0.25, 8), d = wt(s, 'brass', 'brass', 0.25, 2, { posa: 0.4, fine: -6 }); s.vox({ uni: 3, sprd: 13, wide: 0.8 }); const f = s.flt('lp', 800, 0.9); s.amp(0.022, 0.5, 0.9, 0.08); s.env(0.06, 0.2, 0.45, 0.08, 0, [A.cut(f), 66], [A.wt(b, 'mrph'), 70]); s.env(0.001, 0.09, 0, 0.05, 0, [A.pitch, -1.2]); s.eq('hp', 110, 0); mud(s, 400, -2.5); air(s, 2); s.side(0.24, 13); plate(s, 0.2, 0.4); glue(s); s.vel([A.cut(f), 50]); return s.p; },
 wahwah: h => { const s = kit(h, 'mi7', { ext: 9 }), A = s.A; pul(s, 1, 0.45, 0.18); saw(s, 1, 0.3, 6); s.vox({ uni: 2, sprd: 7, wide: 0.6 }); const f = s.flt('bp', 650, 2.8, { par: 1, lvl: 2 }); s.flt('lp', 380, 0.8, { par: 1, lvl: 0.6 }); s.amp(0.01, 0.6, 0.9, 0.06); sync(s, 0, 7, [A.cut(f), 70]); s.eq('hp', 110, 0); air(s, 2); s.chorus(0.35, 0.1, 0.45); plate(s, 0.12, 0.45); s.vel([A.cut(f), 35]); return s.p; },
};
LAB.chords3 = Object.fromEntries(Object.entries(N).map(([k, f]) => [k, LAB.tight(f)]));
})();
/* CHORDS, ROUND 4, a short one (2026-12-25). Two halves.
   AGAIN: eight killed in round 3 on the parts that lost (strut 0 of 4, dusk and creep 2 of 6). The SAME patch, untouched, on a part that won
   (pocket 4 of 4, swellup 4 of 4), so a second kill is about the sound.
   NEW: eight dark ones. Dark kept so far has a voice of its own (obsidian opens, tarpit sweeps, catacomb sings); killed were saws under a low
   filter. So each of these has one thing you could name with your eyes shut. No saturation, short tails, all global, as before. */
(() => {
const Q = { fifth: 1, min: 3, mi7: 5, sus: 6 }, X = { 0: 0, 7: 1, 9: 3, 11: 4 };
const kit = (h, q, o = {}) => { const s = LAB.kit(h); s.p.cat = 'chord';
  Object.assign(s.p.ply[0], { typ: 1, p1: Q[q], p2: 0, p3: 1, p4: X[o.ext || 0], p5: o.inv || 0, p7: o.open || 0, p8: o.bass || 0 }); return s; };
const saw = (s, r, a, f = 0) => s.o('saw', r, a, { phm: 1, fine: f }), sin = (s, r, a, f = 0) => s.o('sin', r, a, { fine: f }), tri = (s, r, a, f = 0) => s.o('tri', r, a, { fine: f });
const pul = (s, r, a, pw, f = 0) => s.o('sqr', r, a, { pw, phm: 1, fine: f });
const wt = (s, a, b, amt, rat = 1, x = {}) => { const w = [a, b].map(n => WTNAMES.indexOf(n)); if (Math.min(...w) < 0) throw new Error('no table ' + a + ' ' + b);
  const i = s.o('wt', rat, amt, { posa: 0.3, posb: 0.3, mrph: 0, fold: 0, phm: 1, ...x }); Object.assign(s.p.osc[i], { wta: w[0], wtb: w[1] }); return i; };
const plate = (s, mix, damp = 0.5, pre = 0.14) => s.fx('verb', { rv: 1, p1: 0.3, p2: damp, p3: 1, p5: pre, mix });
const pha = (s, hz, mix) => s.fx('pha', { p1: (hz - 0.05) / 3, p2: 0.8, p3: 1, mix }), mud = (s, hz = 300, db = -3) => s.eq('peq', hz, db), air = (s, db = 2) => s.eq('hsh', 7500, db);
const grow = (s, t, ...to) => s.env(t, 1, 1, 0.1, 0, ...to), slow = (s, rate, ph, ...to) => s.lfo({ wav: 0, rate, ltr: 1, ph }, ...to), vib = (s, rate, amt) => s.lfo({ wav: 0, rate, ltr: 0 }, [s.A.pitch, amt]);
const N = {
 monolith: h => { const s = kit(h, 'mi7', { ext: 9, bass: 1 }), A = s.A; const a = sin(s, 1, 0.55), m = s.fm(0.5, 0.4, a), b = sin(s, 1, 0.4, 8), n = s.fm(1.5, 0.25, b); s.vox({ uni: 2, sprd: 8, wide: 0.9 });
   const f = s.flt('lp', 1700, 0.8); s.amp(0.03, 1, 0.95, 0.12); grow(s, 2.4, [A.lvl(m), 90]); slow(s, 0.35, 270, [A.lvl(n), 95]); s.eq('hp', 55, 0); mud(s, 320, -2); pha(s, 0.12, 0.3); plate(s, 0.22); s.vel([A.lvl(m), 40], [A.cut(f), 30]); return s.p; },
 panther: h => { const s = kit(h, 'mi7', { ext: 9 }), A = s.A; saw(s, 1, 0.5); pul(s, 0.5, 0.4, 0.35, 5); s.vox({ uni: 2, sprd: 9, wide: 0.7 }); const f = s.flt('lp', 230, 4, { pol: 1 }); s.amp(0.012, 0.6, 0.92, 0.07);
   s.lfo({ wav: 1, syn: 1, rdiv: 5, ltr: 1, ph: 270 }, [A.cut(f), 62]); s.env(0.05, 0.25, 0.2, 0.07, 0, [A.cut(f), 40]); s.eq('hp', 60, 0); mud(s, 250, -2.5); pha(s, 0.2, 0.35); s.side(0.22, 12); plate(s, 0.13); s.vel([A.cut(f), 50]); s.press([A.cut(f), 45]); return s.p; },
 blackwidow: h => { const s = kit(h, 'min', { ext: 9, open: 1 }), A = s.A; const a = saw(s, 1, 0.5, -6), b = saw(s, 1, 0.45, 6); sin(s, 0.5, 0.3); s.vox({ uni: 3, sprd: 14, wide: 1 });
   const f = s.flt('lp', 620, 1.2), g = s.flt('peq', 520, 3, { gn: 6 }); s.amp(0.035, 1, 0.95, 0.11); s.lfo({ wav: 1, rate: 11.5, ltr: 0 }, [A.lvl(a), 88], [A.lvl(b), 88], [A.cut(f), 38]); grow(s, 2.4, [A.cut(f), 50], [A.cut(g), 45]); s.lfo({ wav: 5, rate: 3, ltr: 0 }, [A.pitch, 0.14]);
   s.eq('hp', 75, 0); mud(s, 260, -3); plate(s, 0.24, 0.55); s.vel([A.cut(f), 45]); return s.p; },
 noir: h => { const s = kit(h, 'mi7', { ext: 9, inv: -1 }), A = s.A; const b = wt(s, 'brass', 'brass', 0.5, 1, { posa: 0.1, posb: 0.45 }), c = wt(s, 'brass', 'brass', 0.35, 1, { posa: 0.25, posb: 0.4, fine: -9 }); tri(s, 0.5, 0.3); s.vox({ uni: 2, sprd: 9, wide: 0.8 });
   const f = s.flt('bp', 620, 1.4, { par: 1, lvl: 1.6 }); s.flt('lp', 420, 0.8, { par: 1, lvl: 1 }); s.amp(0.02, 0.6, 0.92, 0.09); s.env(0.07, 0.3, 0.5, 0.08, 0, [A.cut(f), 45], [A.wt(b, 'mrph'), 70]); s.env(0.001, 0.09, 0, 0.05, 0, [A.pitch, -0.8]); vib(s, 4.8, 0.12);
   s.eq('hp', 70, 0); mud(s, 340, -2.5); s.side(0.24, 13); plate(s, 0.22, 0.5, 0.18); s.vel([A.cut(f), 45]); return s.p; },
};
LAB.chords4 = Object.fromEntries(Object.entries(N).map(([k, f]) => [k, LAB.tight(f)]));
})();
/* CHORDS, THE ROUND 1 ONES BROUGHT INTO THE PROFILE. Kept before Gad gave the rule (short release, not percussive), never heard since.
   Same recipes through `LAB.tight`; the garage stab also gets a body, it was a pluck. Drive stays where he kept it.
   Not here on purpose: BASEMENT and SKANK (their dub echo is the sound) and ORCHHIT (a hit). */
(() => {
const K1 = LAB.chords1, tight = LAB.tight;
LAB.chords5 = { garage: tight(K1.garage, { a: 0.008, su: 0.6, d: 0.35 }), filterhouse: tight(K1.filterhouse), disco: tight(K1.disco), hoover: tight(K1.hoover), talkbox: tight(K1.talkbox) };
})();

/* WHAT THE CHORD DICE ROLL. Recipes Gad kept over four rounds, none he killed, all held to his profile: short release, soft front, a body.
   BASEMENT, SKANK (dub echoes) and ORCHHIT (a hit) are on the shelf but not in here, because they break it on purpose.
   Wildness picks the shelf: warm and plain, dark and funky, moving, strange. The star counts twice.
   A sharp filter barely moves: ZAPP came out 4dB down when its vowel left the chord.
   `vary` moves what is safe: levels, speeds, colour, how much effect. Never ratios, never feedback, never a drive.
   A quarter of the minor ones are voiced as a minor 7 with a 9: he kept 7 of 7 of those in round 3. No 13ths, and always global.
   TRIM is dB, from the louder of held and stabs: a roll keeps your fader where it is. */
LAB.TRIM = {"chords1.anthem":-5.6,"chords1.sunbeam":-3.7,"chords1.vapour":-1.2,"chords1.harpglass":-9.4,"chords2.velvet":-4.9,"chords2.ribbon":-7.2,"chords2.ahh":-8.7,"chords2.pipes":-5.8,"chords2.musette":-9.7,"chords2.bronze":-11.1,"chords2.lowlight":-1.8,"chords3.chrysalis":-5.1,"chords3.dawnchorus":-2.3,"chords3.hornswoggle":-6.8,"chords3.undertow":-6.2,"chords3.blacksilk":-2.7,"chords5.disco":-3.1,"chords5.garage":-3.5,"chords4.panther":-3.9,"chords4.noir":-2.9,"chords4.monolith":-7.4,"chords3.obsidian":-3.7,"chords3.tarpit":-6.9,"chords3.catacomb":-5.1,"chords3.slinky":2,"chords3.mothership":-6.8,"chords3.wahwah":-2.6,"chords3.discothread":-5,"chords3.zapp":-7.7,"chords3.velcro":-2,"chords5.filterhouse":-5.1,"chords5.talkbox":-8.6,"chords2.peacock":-4.4,"chords4.blackwidow":-8.8,"chords3.kaleido":-3.1,"chords3.staircase":-3.6,"chords3.ascender":-3.4,"chords3.formantia":-3,"chords3.polarity":-9,"chords2.jetstream":-6.7,"chords2.arcade":-10.8,"chords2.titan":-8.9,"chords5.hoover":-9.3};
LAB.TIERS = [
  'chords1.anthem chords1.sunbeam chords1.vapour chords1.harpglass chords2.velvet chords2.ribbon chords2.ahh chords2.pipes chords2.musette chords2.bronze chords2.lowlight chords3.chrysalis chords3.dawnchorus chords3.hornswoggle chords3.undertow chords3.blacksilk chords5.disco chords5.garage',
  'chords4.panther chords4.panther chords4.noir chords4.monolith chords3.obsidian chords3.tarpit chords3.catacomb chords3.undertow chords3.blacksilk chords3.slinky chords3.mothership chords3.wahwah chords3.discothread chords3.hornswoggle chords3.zapp chords3.velcro chords5.garage chords5.filterhouse chords5.talkbox chords2.lowlight chords2.peacock chords2.bronze',
  'chords4.panther chords4.panther chords4.blackwidow chords4.monolith chords3.kaleido chords3.staircase chords3.ascender chords3.formantia chords3.polarity chords3.chrysalis chords3.dawnchorus chords3.velcro chords3.zapp chords3.catacomb chords3.obsidian chords2.jetstream chords2.arcade chords2.peacock chords2.titan chords5.hoover chords5.filterhouse',
  'chords4.panther chords4.blackwidow chords4.monolith chords3.kaleido chords3.polarity chords3.formantia chords3.staircase chords3.velcro chords3.zapp chords2.jetstream chords2.arcade chords2.titan chords5.hoover chords5.talkbox'
].map(t => t.split(' '));
LAB.vary = (p, rnd, wild) => {
  const w = 0.5 + wild * 0.8, by = o => Math.pow(2, (rnd() * 2 - 1) * o * w), to = (v, a, b, d = 3) => +clamp(v, a, b).toFixed(d);
  const tuned = new Set(); p.mod.forEach(m => { if (m.src === 4) (m.routes || []).forEach(r => { if (r.addr && r.addr.rack === 'flt') tuned.add(r.addr.slot); }); });
  p.osc.forEach((o, i) => { if (o.amt > 0 && i) o.amt = to(o.amt * by(0.35), 0.03, 1); if (o.fine) o.fine = to(o.fine * by(0.6), -14, 14, 1); });
  p.flt.forEach((f, i) => { if (f.typ && !tuned.has(i)) f.frq = Math.round(clamp(f.frq * by(f.q >= 2.5 ? 0.1 : 0.3), 80, 14000)); });
  p.mod.forEach(m => { if (m.src === 1 && m.a > 0.3) m.a = to(m.a * by(0.4), 0.3, 4); if (m.src === 2 && !m.syn) m.rate = to(m.rate * by(0.4), 0.05, 14); });
  p.fx.forEach(f => { if (['verb', 'phase', 'pha'].includes(XTYPES[f.typ]) && f.mix < 0.8) f.mix = to(f.mix * by(0.35), 0.02, 0.5); });
  const c = p.ply[0]; if (!c.map && (c.p1 === 3 || c.p1 === 5) && rnd() < 0.25) Object.assign(c, { p1: 5, p4: 3 });
  c.p3 = 1;
  return p;
};
/* a plain gain: the clipper at no drive is a straight line until full scale, and it is fed 12dB down */
LAB.trim = (p, db) => { const f = p.fx.filter(x => !x.typ).pop(); if (!f || Math.abs(db) < 0.7) return p;
  const i = db > 0 ? -6 : -12; Object.assign(f, { typ: XTYPES.indexOf('sat'), p1: 0, p2: 1, p3: DTYPES.indexOf('hard') - 1, p5: +(0.5 + i / 24.08).toFixed(3), p7: +clamp(0.5 + (db - i) / 24.08, 0, 1).toFixed(3), mix: 1, rv: 0 }); return p; };
LAB.roll = (rnd, wild, only) => {
  const T = LAB.TIERS[wild < 0.25 ? 0 : wild < 0.55 ? 1 : wild < 0.8 ? 2 : 3], id = only || T[Math.floor(rnd() * T.length)], [set, k] = id.split('.');
  return { p: LAB.trim(LAB.vary(LAB[set][k](LAB.tools(rnd)), rnd, wild), LAB.TRIM[id] || 0), id: k };
};

return LAB;})();
