/* THE KEYS RECIPES THE DICE ROLL. Written by tools/pack_keys.js from lab/keys1 to 5 and lab/keys-dice.js: edit those. */
window.TENKEYS=(()=>{const LAB={lines:{}};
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
/* KEYS, ROUND 1 (Gad: "Start keys"). 18 instruments, not 18 settings, from published guides:
     DX pianos   Practically FM (SOS 1988): body 1:1, tine at 11 to 14, velocity on the modulators most of all,
                 a wurli is a modulator at 2 with a second one at 0.5 that barks when hit; then a chorus
     organs      SOS Synth Secrets: sines on 0.5 1 1.5 2 3 4 6 8, one short percussion on the 3rd, a click, a Leslie
                 split near 800Hz with vibrato and tremolo a quarter turn apart
     house organ Attack's Diva one: three triangles at 16', 8' and 2'
     clav        MusicRadar: the envelope is on the WAVE more than the filter, no sustain, compressed
     lo-fi       Attack: one oscillator off pitch, slow wow, dark echo near 315ms, a bump at 1.5k
     struck      MusicRadar/CCRMA: a short burst into a tuned resonator
   FOUND BY MEASURING: five notes add up to 1.5 before the fx, so `warm` goes in 10dB down and comes back level: at full
     level it was a fuzz box on every chord. Amounts are SQUARED: tracking of one octave
     per octave is amt 71 (measured 11.9 semitones), centred on C4, and velocity 55 adds 0.3 to a partial of 0.1.
   What Gad's bass picks add: width and a tuned resonance from the start, little room, no plastic drive.
   Ratios here are against the KEY: 1 is the note you press. Chords add up before the fx, so drive stays gentle. */
(() => {
const lg = hz => Math.log10(hz / 20) / 3;
const kit = h => {
  const s = h.make('keys'), A = s.A; let n = 0; s.p.vox.mode = 0;
  return Object.assign(s, { PAN: ['voice', 0, 'pan', 'pan'],
    o: (wav, rat, amt, x = {}) => { s.osc(n, wav, rat, amt, { phm: 0, ...x, dst: x.dst === undefined ? 0 : x.dst + 1 }); return n++; },
    fm: (rat, amt, dst, x = {}) => s.o('sin', rat, amt, { mode: 1, dst, ...x }),
    wt: (a, b, amt = 0.8, rat = 1) => s.o('wt', rat, amt, { wta: h.T(a), wtb: h.T(b), posa: 0.3, posb: 0.3, mrph: 0.2, fold: 0 }),
    amp: (a, d, su, r, crv = 0) => s.env(a, d, su, r, crv, [A.amp, 100]),
    fall: (i, d, amt = 100, su = 0) => s.env(0.001, d, su, Math.min(d, 0.3), 0, [A.lvl(i), amt]),
    eq: (typ, hz, db, q = 0.05) => s.fx('filt', { p1: lg(hz), p2: q, p3: h.K(typ), p4: 0.5 + db / 36, mix: 1 }),
    warm: (d = 0.04, tone = 0.9, c = 'asym') => s.sat(c, d, 1, tone, { p5: 0.12, p7: +(0.5 + 0.38 - 0.5 * Math.log(1 + 25 * d) / Math.log(4)).toFixed(3) }),
    chorus: (mix = 0.4, rate = 0.12, depth = 0.35) => s.fx('phase', { p1: rate, p2: depth, p3: 0.7, mix }),
    side: (mix = 0.28, ms = 12) => { const i = s.fx('dly', { p1: ms / 1300, p2: 0, p3: 2, p5: 0.62, mix }); s.lfo({ wav: 0, rate: h.r(0.25, 0.6), ltr: 1 }, [A.fx(i, 'p1', 'time'), 0.14]); return i; },
    pan: (rate, amt) => s.lfo({ wav: 0, rate, ltr: 1 }, [s.PAN, amt]),
    echo: (div, fb, mix, col = -0.5) => s.fx('dly', { p1: div, p2: fb, p3: 3, p5: col, mix }),
    room: (mix, size = 0.3, damp = 0.45, rv = 1) => s.fx('verb', { rv, p1: size, p2: damp, p3: 1, p5: 0.06, mix }) });
};
LAB.keys1 = {
 /* SUITCASE: a Rhodes and its stereo tremolo. Round body, a tine that is gone in a blink */
 suitcase: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.6), m = s.fm(1, h.r(0.2, 0.32), c), t = s.o('sin', h.pick([7, 11, 14]), h.r(0.08, 0.15)), b = s.o('sin', 2, h.r(0.08, 0.16)); s.o('sin', 1, 0.2, { fine: 3 });
   s.amp(0.001, h.r(2.8, 4), 0, h.r(0.25, 0.4), -20); s.fall(m, h.r(0.7, 1.4), 75); s.fall(t, h.r(0.18, 0.35)); s.fall(b, 0.9, 80);
   s.eq('hp', 45, 0); s.pan(h.r(3.5, 5.2), h.r(35, 55, 0)); s.warm(0.05, 0.75); s.eq('hsh', 2500, 4); s.room(0.14, 0.28); s.vel([A.lvl(m), 50], [A.lvl(t), 33]); s.press([A.lvl(m), 40]); return s.p; },
 /* DIGITAL TINE: the 1983 piano. Two pairs a hair apart, 14 over 1, wide chorus */
 tine: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.6, { fine: -4 }), m = s.fm(14, h.r(0.1, 0.18), c), d = s.o('sin', 1, 0.6, { fine: 4 }), n = s.fm(1, h.r(0.22, 0.36), d); s.o('sin', 2, 0.1);
   s.amp(0.001, h.r(2.5, 3.6), 0, 0.35); s.fall(m, h.r(0.3, 0.6)); s.fall(n, h.r(1, 1.8), 80);
   s.eq('hp', 45, 0); s.chorus(h.r(0.34, 0.44), h.r(0.08, 0.16), 0.4); s.eq('hsh', 3000, 4); s.room(0.18, 0.4, 0.3); s.vel([A.lvl(m), 60], [A.lvl(n), 55]); s.press([A.lvl(n), 40]); return s.p; },
 /* WURLI: a reed. Hollow when you are gentle, barks when you are not */
 wurli: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.8), m = s.fm(2, h.r(0.35, 0.5), c), b = s.fm(4, h.r(0.12, 0.22), c), k = s.o('pink', 1, 0.1); const f = s.flt('lp', h.R(2400, 3800), 0.8);
   s.amp(0.001, h.r(1.4, 2.2), 0, 0.14); s.fall(m, h.r(0.5, 1), 60); s.fall(b, 0.16); s.fall(k, 0.025);
   s.warm(h.r(0.12, 0.22), 0.72); s.fx('trm', { p1: h.r(0.3, 0.36), p2: h.r(0.3, 0.45), mix: 1 }); s.eq('peq', 1300, 3, 0.02); s.side(0.24, 9); s.room(0.1, 0.18, 0.5, 3); s.vel([A.lvl(m), 75], [A.lvl(b), 60], [A.cut(f), 20]); s.press([A.lvl(m), 40]); return s.p; },
 /* CLAV: the string is let go, the envelope is on the wave, then a wah that listens */
 clav: h => { const s = kit(h), A = s.A;
   const a = s.o('sqr', 1, 0.6, { pw: h.r(0.1, 0.2) }), b = s.o('saw', 1, 0.35, { fine: -2 }), k = s.o('pink', 1, 0.2); const f = s.flt('bp', h.R(700, 1100), h.r(0.8, 1.6, 1), { par: 1, lvl: 1.4 }); s.flt('lp', h.R(1300, 2200), 0.8, { par: 1, lvl: 0.7 });
   s.amp(0.001, h.r(0.5, 0.9), 0, 0.04); s.env(0.001, h.r(0.14, 0.28), 0, 0.05, 0, [A.pw(a), h.r(30, 50, 0)], [A.cut(f), h.r(25, 45, 0)]); s.fall(k, 0.012);
   s.fx('comp', { p1: 0.5, p2: 0.2, p3: 0.35, p4: 0.35, mix: 0.4 }); s.warm(0.1, 0.9); s.fx('pha', { p1: h.r(0.08, 0.16), p2: 0.5, p3: 1, mix: 0.4 }); s.room(0.08, 0.15, 0.4, 3); s.vel([A.cut(f), 45]); s.key([A.cut(f), 55]); s.press([A.cut(f), 50]); return s.p; },
 /* TONEWHEEL: drawbars, one percussion hit, a click, a slow Leslie */
 tonewheel: h => { const s = kit(h), A = s.A, w = h.P(0.5);
   s.o('sin', 1, 0.55); s.o('sin', 0.5, 0.45); s.o('sin', 1.5, 0.3); s.o('sin', 2, h.r(0.12, 0.3)); if (w) { s.o('sin', 4, 0.12); s.o('sin', 8, 0.08); }
   const p = s.o('sin', 3, h.r(0.35, 0.5)), k = s.o('sin', 11, 0.12), n = s.o('pink', 1, 0.04);
   s.amp(0.002, 1, 1, 0.03); s.fall(p, h.r(0.2, 0.4)); s.fall(k, 0.012); s.fall(n, 0.03, 85, 0.1);
   s.warm(h.r(0.1, 0.2), 0.8); const r = h.r(0.8, 1.1); s.fx('phase', { p1: (r - 0.1) / 4, p2: 0.55, p3: 1, mix: 0.45 }); s.pan(r, 30); s.room(0.12, 0.2, 0.4, 3); s.vel([A.lvl(p), 50]); s.press([A.lvl(p), 60]); return s.p; },
 /* HOUSE ORGAN: three triangles and a knock, short, for stabs */
 house: h => { const s = kit(h), A = s.A;
   s.o('tri', 1, 0.6); s.o('tri', 0.5, 0.6); const t = s.o('tri', 4, h.r(0.25, 0.4)), q = s.o('sin', 3, h.r(0.2, 0.35)), k = s.fm(5, 0.4, 0);
   s.amp(0.001, h.r(0.35, 0.6), h.r(0.25, 0.4), 0.07); s.fall(t, h.r(0.25, 0.4), 70); s.fall(q, 0.12, 80); s.fall(k, 0.02);
   s.warm(0.07, 0.85); s.side(0.32, 13); s.room(0.18, 0.35, 0.35); s.vel([A.lvl(t), 45], [A.lvl(q), 45]); s.press([A.lvl(t), 40]); return s.p; },
 /* FELT: an upright with cloth on the hammers, close enough to hear the wood */
 felt: h => { const s = kit(h), A = s.A;
   s.o('sin', 1, 0.8, { fine: -1.5 }); s.o('sin', 1, 0.45, { fine: 2.5 }); const b = s.o('sin', 2.002, h.r(0.22, 0.32)), c = s.o('sin', 3.006, h.r(0.18, 0.26)), d = s.o('sin', 4.016, 0.15), e = s.o('sin', 5.03, 0.1), n = s.o('brwn', 1, h.r(0.35, 0.6)), k = s.o('sin', 6.05, 0.04);
   s.amp(h.r(0.003, 0.007, 3), h.r(2.4, 3.5), 0, 0.22, -25); s.fall(b, 2.4, 85); s.fall(c, 1.6); s.fall(d, 1.1); s.fall(e, 0.8); s.fall(n, 0.045); s.fall(k, 0.12); const g = s.o('pink', 1, h.r(0.4, 0.55)), q = s.o('sin', 7.1, 0.1); s.fall(g, 0.05, 97); s.fall(q, 0.5); const f = s.flt('lp', h.R(3200, 5000), 0.7);
   s.eq('peq', 420, 3, 0.02); s.eq('hsh', 2500, 8); s.side(0.3, 14); s.room(0.2, 0.25, 0.55, 3); s.vel([A.cut(f), 45], [A.lvl(c), 33], [A.lvl(e), 25]); s.key([A.cut(f), 55]); return s.p; },
 /* DUST: an electric piano on a tape somebody left in a car */
 dust: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.7), m = s.fm(1, h.r(0.28, 0.42), c); s.o('tri', 1, 0.35, { fine: 6 }); const t = s.o('sin', 4, 0.16), n = s.o('pink', 1, 0.015); const f = s.flt('lp', h.R(1500, 2400), 0.9);
   s.amp(0.004, h.r(1.6, 2.6), h.r(0, 0.15), 0.3); s.fall(m, 0.9, 65); s.fall(t, 0.2); s.lfo({ wav: 0, rate: h.r(0.5, 0.9), ltr: 1 }, [A.pitch, h.r(0.12, 0.2)]); s.lfo({ wav: 5, rate: 5, ltr: 1 }, [A.pitch, 0.08]);
   s.fx('tape', { p1: 0.12, p2: h.r(0.35, 0.6), mix: 1 }); s.eq('hp', 130, 0); s.eq('peq', 1450, 4, 0.03); s.side(0.35, 16); s.fx('dly', { p1: 0.227, p2: 0.35, p3: 2, p5: -0.6, mix: h.r(0.1, 0.16) }); s.vel([A.lvl(m), 60], [A.cut(f), 25]); s.press([A.pitch, 0.3]); return s.p; },
 /* GLASS KEYS: his starred bass comb, moved up where the hands are */
 glass: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.55), n = s.o('pink', 1, h.r(0.7, 1)), t = s.o('tri', 1, 0.2); const f = s.flt('comb', 523.3, h.r(12, 20, 1), { par: 1, lvl: h.r(1.8, 2.4), spr: h.r(0.49, 0.53) }); s.flt('lp', 1400, 0.7, { par: 1, lvl: 0.8 });
   s.amp(0.001, h.r(1.2, 2), 0, 0.4); s.fall(n, h.r(0.025, 0.06, 3), 97); s.fall(t, 0.5); s.key([A.cut(f), 71]);
   s.side(0.36, 13); s.room(0.2, 0.45, 0.25); s.vel([A.lvl(n), 55]); s.press([A.lvl(c), 20]); return s.p; },
 /* TONGUE: a kalimba. One tone, one wrong partial, a thumb on wood */
 tongue: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.9), p = s.o('sin', h.pick([5.4, 6.27]), h.r(0.18, 0.3)), q = s.o('sin', 2.76, h.r(0.06, 0.14)), n = s.o('brwn', 1, 0.7), m = s.fm(3, 0.2, c);
   s.amp(0.001, h.r(0.8, 1.4), 0, 0.5, 20); s.fall(p, h.r(0.1, 0.2)); s.fall(q, 0.3); s.fall(n, 0.02); s.fall(m, 0.05); s.fx('filt', { p1: lg(h.R(260, 420)), p2: 0.25, p3: h.K('peq'), p4: 0.62, mix: 1 });
   s.warm(0.04, 0.85); s.side(0.34, 11); s.echo(0.18, 0.3, 0.1); s.room(0.16, 0.35, 0.3); s.vel([A.lvl(p), 38], [A.lvl(m), 45]); return s.p; },
 /* VOICES: the choir table he starred, played like a piano */
 voices: h => { const s = kit(h), A = s.A;
   const v = s.wt('vox', h.pick(['glass', 'epno', 'gap']), 0.7); s.o('sin', 1, 0.35); const w = s.wt('vox', 'glass', 0.45, 1); s.p.osc[w].fine = 7; const f = s.flt('fmnt', h.R(480, 760), 1, { par: 1, lvl: 1.3, spr: h.r(0.3, 0.5) }); s.flt('lp', 1500, 0.7, { par: 1, lvl: 0.7 });
   s.amp(h.r(0.004, 0.012, 3), h.r(1.4, 2.2), h.r(0.25, 0.45), 0.4); s.env(0.001, h.r(0.2, 0.5), 0.2, 0.3, 0, [A.wt(v, 'posa'), h.r(45, 75, 0)], [A.wt(v, 'mrph'), 40]); s.lfo({ wav: 1, rate: h.r(0.15, 0.35), ltr: 1 }, [A.cut(f), h.r(8, 16, 0)]);
   s.side(0.38, 14); s.eq('hsh', 3000, 4); s.room(0.2, 0.45, 0.35); s.vel([A.wt(v, 'posa'), 25], [A.cut(f), 15]); s.press([A.wt(v, 'mrph'), 50]); return s.p; },
 /* SIXTY: a Juno with its lid down: saw, sub, a filter that closes, the chorus on II */
 sixty: h => { const s = kit(h), A = s.A;
   s.o('saw', 1, 0.55, { phm: 1 }); const q = s.o('sqr', 1, 0.35, { phm: 1, pw: 0.35 }); s.o('sqr', 0.5, h.r(0.15, 0.3), { phm: 1 }); const f = s.flt('lp', h.R(450, 800), h.r(1, 2.2, 1), { pol: 1 });
   s.amp(0.002, h.r(0.9, 1.6), h.r(0.2, 0.45), 0.25); s.env(0.001, h.r(0.3, 0.7), h.r(0, 0.15), 0.25, 0, [A.cut(f), h.r(45, 62, 0)]); s.lfo({ wav: 1, rate: 0.5, ltr: 0 }, [A.pw(q), 25]);
   s.chorus(0.5, 0.18, 0.42); s.eq('hsh', 3500, 3); s.room(0.12, 0.35, 0.4); s.vel([A.cut(f), 35]); s.key([A.cut(f), 58]); s.press([A.cut(f), 40]); return s.p; },
 /* CELESTE: metal bars in a wooden box, partials that are not quite whole */
 celeste: h => { const s = kit(h), A = s.A;
   s.o('sin', 1, 0.8); const o2 = s.o('sin', 2, 0.14), a = s.o('sin', 3.98, h.r(0.18, 0.3)), b = s.o('sin', h.pick([8.2, 9.1]), h.r(0.08, 0.14)), k = s.o('sin', 1.003, 0.35, { fine: 4 }), n = s.o('pink', 1, 0.14);
   s.amp(0.001, h.r(1.8, 2.8), 0, 0.8); s.fall(a, h.r(0.35, 0.7)); s.fall(b, 0.12); s.fall(n, 0.01); s.fall(o2, 1);
   s.side(0.3, 10); s.pan(0.6, 25); s.room(0.24, 0.5, 0.3); s.vel([A.lvl(a), 38], [A.lvl(b), 30]); return s.p; },
 /* PIANO HOUSE: the bright sampled grand of 1989, hammer and all */
 piano: h => { const s = kit(h), A = s.A;
   s.o('saw', 1, 0.42, { fine: -3 }); s.o('saw', 1, 0.42, { fine: 3, phm: 1 }); const e = s.o('sqr', 1, 0.2, { pw: 0.12 }), t = s.o('sin', 2.003, 0.3), n = s.o('pink', 1, 0.3), k = s.fm(7, 0.2, 0); const f = s.flt('lp', h.R(700, 1100), 0.7, { pol: 0 });
   s.amp(0.001, h.r(1.6, 2.4), 0, 0.13, -20); s.env(0.001, h.r(0.35, 0.7), 0.12, 0.13, 0, [A.cut(f), h.r(42, 58, 0)]); s.fall(n, 0.018); s.fall(k, 0.05); s.fall(e, 0.6); s.fall(t, 1.2, 70);
   s.eq('peq', 330, -4, 0.02); s.eq('hsh', 2800, 4); s.fx('comp', { p1: 0.55, p2: 0.2, p3: 0.3, p4: 0.35, mix: 0.35 }); s.side(0.22, 10); s.room(0.14, 0.3, 0.35, 3); s.vel([A.cut(f), 45], [A.lvl(n), 40]); s.key([A.cut(f), 58]); return s.p; },
 /* PHASED: a real electric piano table, how hard you play picks the slice, small stone after */
 phased: h => { const s = kit(h), A = s.A;
   const v = s.wt('epno', 'epno', 0.8); s.p.osc[v].posa = 0.12; s.o('sin', 1, 0.3, { fine: 4 }); const k = s.o('sin', 12, 0.08); const f = s.flt('lp', h.R(2600, 4500), 0.7);
   s.amp(0.001, h.r(2, 3), 0, 0.25); s.env(0.001, h.r(0.4, 0.9), 0, 0.2, 0, [A.wt(v, 'posa'), h.r(26, 38, 0)]); s.fall(k, 0.1);
   s.warm(0.06, 0.85); s.fx('pha', { p1: h.r(0.1, 0.22), p2: h.r(0.6, 0.9), p3: 0.7, mix: 0.42 }); s.side(0.2, 9); s.room(0.12, 0.3, 0.4); s.vel([A.wt(v, 'posa'), 26], [A.cut(f), 45]); s.press([A.wt(v, 'posa'), 40]); return s.p; },
 /* HARMONIUM: two reeds that disagree, a bellows, a wooden mouth */
 harmonium: h => { const s = kit(h), A = s.A;
   s.o('sqr', 1, 0.4, { pw: 0.24, fine: -5, phm: 1 }); s.o('sqr', 1, 0.4, { pw: 0.3, fine: 5, phm: 1 }); s.o('saw', 2, 0.14, { fine: 3, phm: 1 }); s.o('sin', 0.5, 0.25); s.o('pink', 1, 0.025); const f = s.flt('fmnt', h.R(520, 800), 0.9, { par: 1, lvl: 1, spr: 0.35 }); s.flt('lp', h.R(1100, 1700), 0.7, { par: 1, lvl: 0.7 });
   s.amp(h.r(0.03, 0.06), 0.4, 0.88, 0.14); s.lfo({ wav: 5, rate: 0.8, ltr: 1 }, [A.amp, 10], [A.pitch, 0.12]); s.env(0.12, 0.5, 0.6, 0.1, 0, [A.cut(f), 16]);
   s.warm(0.05, 0.85); s.side(0.32, 15); s.room(0.18, 0.35, 0.45, 3); s.vel([A.cut(f), 30]); s.press([A.cut(f), 35], [A.pitch, 0.4]); return s.p; },
 /* RAKE: a saw let go inside a fan of ringing filters. Modern, wide, half a harp */
 rake: h => { const s = kit(h), A = s.A;
   s.o('saw', 1, 0.5, { fine: -4 }); s.o('saw', 1, 0.45, { fine: 5, phm: 1 }); s.o('sin', 1, 0.35); const f = s.flt('rake', h.pick([523.3, 784.9]), h.r(5, 9, 1), { par: 1, lvl: h.r(1, 1.4), spr: h.r(0.4, 0.65) }); s.flt('lp', 700, 0.7, { par: 1, lvl: 0.8, pol: 1 });
   s.amp(0.001, h.r(0.7, 1.2), h.r(0, 0.12), 0.3); s.env(0.001, h.r(0.2, 0.5), 0, 0.3, 0, [A.cut(f), h.r(18, 32, 0)], [A.spr(f), h.r(10, 30, 0)]); s.key([A.cut(f), 71]);
   s.side(0.38, 14); s.echo(0.18, 0.32, 0.12, 0.2); s.room(0.14, 0.4, 0.3); s.vel([A.cut(f), 25]); s.press([A.spr(f), 40]); return s.p; },
 /* BROKEN: an fm piano whose tine lands on a different wrong partial every time */
 broken: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.75), m = s.fm(h.pick([3, 3.5]), h.r(0.3, 0.45), c), r = s.o('sin', h.pick([1.5, 2.5]), h.r(0.3, 0.5), { mode: 2, dst: c }); s.o('sin', 1, 0.4, { fine: 6 }); const n = s.o('nse', 1, 0.12);
   s.amp(0.001, h.r(0.9, 1.6), 0.08, 0.3); s.fall(m, h.r(0.2, 0.5), 85); s.fall(r, 0.25); s.fall(n, 0.015); s.lfo({ wav: 4, syn: 1, rdiv: 9, ltr: 1 }, [A.rat(m), h.r(6, 14, 0)], [s.PAN, 45]);
   s.sat('crush', 0.28, 0.25, 0.1); s.side(0.26, 12); s.echo(0.27, 0.4, 0.16, -0.3); s.room(0.12, 0.5, 0.3); s.vel([A.lvl(m), 55]); s.press([A.lvl(r), 50]); return s.p; },
};
/* what keys do: comp, hold, and pick out a tune. beat, length, velocity, notes */
const C = t => t.trim().split(/\s*\|\s*/).flatMap(x => { const [b, l, v, ...n] = x.split(/\s+/).map(Number); return n.map((m, i) => [+(b + i * 0.012).toFixed(3), l, m, +(v * (i === n.length - 1 ? 1 : 0.86)).toFixed(2)]); });
const SOUL = C('0 1.4 .85 53 60 64 67 72|1.75 .3 .5 60 64 67|2.5 1.2 .75 52 59 62 67 71|4 1.4 .9 50 57 60 64 69|5.75 .3 .5 57 60 64|6.5 .4 .7 55 62 65 69|7 .9 .95 55 59 65 69 74'),
 STAB = C('0 .25 .95 57 60 64 67|.75 .22 .7 57 60 64 67|1.5 .3 .9 57 60 64 69|2.5 .25 .8 55 59 62 67|3.25 .25 .9 55 59 62 67|4 .25 .95 53 57 60 64|4.75 .22 .7 53 57 60 64|5.5 .3 .9 53 57 60 67|6.5 .25 .8 55 59 62 65|7.25 .4 1 55 59 62 67'),
 FUNK = C('0 .2 1 45|.5 .12 .6 57|.75 .2 .95 60 64|1.25 .12 .5 57|1.5 .2 .9 55 62|2 .2 .9 45|2.5 .12 .6 57|2.75 .2 1 60 67|3.25 .12 .5 55|3.5 .3 .85 57 64|4 .2 1 45|4.5 .12 .6 57|4.75 .2 .95 60 64|5.25 .12 .5 57|5.5 .2 .9 62 69|6 .2 .9 43|6.5 .12 .6 55|6.75 .2 1 59 65|7.25 .12 .5 55|7.5 .3 .9 59 62'),
 PICK = C('0 .5 .9 57 72|.5 .5 .55 64|1 .5 .7 67|1.5 .5 .5 72|2 .5 .85 53 76|2.5 .5 .55 60|3 .5 .7 64|3.5 .5 .5 69|4 .5 .9 48 79|4.5 .5 .55 64|5 .5 .7 67|5.5 .5 .5 71|6 .5 .85 55 74|6.5 .5 .55 62|7 .5 .75 67|7.5 .5 .6 71'),
 SLOW = C('0 1.9 .7 48 55 64|1 .9 .45 71|2 1.9 .6 45 52 60|3 .9 .5 67|4 1.9 .7 41 57 60|5 .4 .45 64|5.5 1.3 .5 69|6 1.9 .6 43 50 59|7 .9 .4 65');
const own = { suitcase: SOUL, tine: SOUL, wurli: SOUL, clav: FUNK, tonewheel: SOUL, house: STAB, felt: SLOW, dust: SOUL, glass: PICK, tongue: PICK, voices: SOUL, sixty: STAB, celeste: PICK, piano: STAB, phased: SOUL, harmonium: SLOW, rake: PICK, broken: PICK };
for (const k in own) LAB.lines['ownk-' + k] = own[k];
LAB.lines.kheld = C('0 3.8 .8 48 55 60 64 71|4 1.9 .65 45 52 60 64 67|6 1.8 .9 41 53 57 60 64');
LAB.lines.ktune = [[0,.9,64,.9],[1,.4,67,.7],[1.5,.9,71,.85],[2.5,.4,69,.6],[3,.9,67,.8],[4,.9,60,.95],[5,.4,62,.6],[5.5,.4,64,.7],[6,.9,57,.85],[7,.4,59,.6],[7.5,.4,62,.75]];
/* soft and hard, an octave under, an octave over. Then a chord, for what the fx do to five notes at once */
LAB.lines.ktest = [[0,1,60,.35],[1.6,1,60,1],[3.2,1,48,.9],[4.8,1,72,.9]];
/* the hidden question: the same sound with its room taken out */
LAB.dry = d => { const e = JSON.parse(JSON.stringify(d)); e.fx.forEach(f => { if (XTYPES[f.typ] === 'verb') f.typ = 0; }); return e; };
})();

/* KEYS, ROUND 2 (Gad: "add more variations, some i killed just cause of execusion but direction was good").
   ROUND 1: 11 of 18 kept, stars on felt and tongue: both STRUCK things, plain partials that each die at their own speed,
   and a bit of the hammer. Killed: every electric piano and the house organ. They were deep fm with 3 to 12dB more in
   800-5k than anything he kept: a buzz standing in for a tine.
   SO THE PIANOS ARE REDONE the way the instrument works. A tine is nearly a sine; its pickup bends it, so the 2nd harmonic
   grows with how hard you hit and dies faster than the note; the ping is a bar clamped at one end, 6.27 and 17.5 times
   the note, gone in a tenth of a second. The tone bar beside it is the same note, a cent or two off, and rings longest.
   Bars: free 1 2.76 5.4 8.9, tuned marimba 1 4 10, clamped (kalimba, music box, toy piano) 1 6.27 17.5, glass 1 2.32 4.25 6.6.
   High notes die sooner than low ones here: key goes to the length of the note (gently: at -45 a C6 was silent in 1.5s). */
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
/* the tine and its pickup, the body of every electric piano here. bark: how far the pickup bends it. Uses 5 osc, 3 mod */
const tine = (s, h, { bark = 0.2, ping = 0.12, bar = 0.3, len = 3, thud = 0.35 } = {}) => { const A = s.A;
  const c = s.o('sin', 1, 0.6), m = s.fm(1, bark, c), t = s.o('sin', h.pick([6.27, 7.1]), ping), b = s.o('sin', 1, bar, { fine: h.r(1.5, 3, 1) }), n = s.o('brwn', 1, thud);
  s.amp(0.001, len, 0, h.r(0.18, 0.3), -20); s.fall(h.r(0.2, 0.35), t); s.env(0.001, len * 0.6, 0.15, 0.3, 0, [A.lvl(m), 85]); s.fall(0.05, n); return { c, m, t, b, n }; };
LAB.kit = kit;
LAB.keys2 = {
 /* STAGE: neo soul Rhodes. Round, close, almost no effects, the bell only when you ask */
 stage: h => { const s = kit(h), A = s.A, q = tine(s, h, { bark: h.r(0.1, 0.18), ping: h.r(0.05, 0.1), len: h.r(3, 4.2) });
   s.eq('hp', 50, 0); s.eq('peq', 300, -2.5); s.warm(0.03, 0.8); s.side(h.r(0.18, 0.28), 11); s.room(0.09, 0.2, 0.5, 3);
   s.vel([A.lvl(q.m), 40], [A.lvl(q.t), 28]); s.key([s.LEN, -31]); s.press([A.lvl(q.m), 35]); return s.p; },
 /* SUITCASE II: the same tine hit harder, swinging left and right */
 suitcase: h => { const s = kit(h), A = s.A, q = tine(s, h, { bark: h.r(0.18, 0.28), ping: h.r(0.08, 0.14), len: h.r(2.6, 3.6) });
   s.eq('hp', 50, 0); s.warm(h.r(0.06, 0.12), 0.75); s.pan(h.r(4, 5.4), h.r(48, 62, 0)); s.eq('hsh', 2600, 3); s.room(0.12, 0.25, 0.45);
   s.vel([A.lvl(q.m), 50], [A.lvl(q.t), 30]); s.key([s.LEN, -31]); s.press([A.lvl(q.m), 40]); return s.p; },
 /* WURLI II: a steel reed. More harmonics than a tine but even ones first, shorter, a slow growl in the low hand */
 wurli: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.65), m = s.fm(1, h.r(0.26, 0.4), c), d = s.o('sin', 2, h.r(0.12, 0.2)), e = s.o('sin', 3, 0.08), t = s.o('sin', 6.3, 0.07), n = s.o('pink', 1, 0.2); const f = s.flt('lp', h.R(1900, 3000), 0.7);
   s.amp(0.001, h.r(1.5, 2.2), 0, 0.12, -10); s.fall(h.r(0.7, 1.2), m, d); s.fall(0.35, e); s.fall(0.12, t); s.fall(0.03, n);
   s.eq('hp', 70, 0); s.warm(h.r(0.05, 0.1), 0.7); s.fx('trm', { p1: h.r(0.32, 0.36), p2: h.r(0.2, 0.32), mix: 1 }); s.side(0.2, 9); s.room(0.08, 0.16, 0.5, 3); s.vel([A.lvl(m), 55], [A.lvl(e), 30], [A.cut(f), 30]); s.key([s.LEN, -27]); return s.p; },
 /* FM PIANO, DRY: he killed the wet one and kept the dry one. Smaller ping, no room at all */
 digital: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.5, { fine: -3 }), m = s.fm(h.pick([14, 11, 7]), h.r(0.05, 0.11), c), d = s.o('sin', 1, 0.5, { fine: 3 }), n = s.fm(1, h.r(0.18, 0.3), d); const o = s.o('sin', 2, 0.1), k = s.o('sin', 4, 0.05);
   s.amp(0.001, h.r(2.4, 3.4), 0, 0.28); s.fall(h.r(0.35, 0.7), m, k); s.fall(h.r(1.4, 2.2), n, o);
   s.eq('hp', 45, 0); s.chorus(h.r(0.3, 0.42), h.r(0.08, 0.15), 0.38); s.eq('hsh', 3200, 3); s.vel([A.lvl(m), 40], [A.lvl(n), 45]); s.key([s.LEN, -27]); s.press([A.lvl(n), 40]); return s.p; },
 /* TAPE: dust again, but a soft piano on the tape and no honk in the middle */
 tape: h => { const s = kit(h), A = s.A, w = h.P(0.5);
   s.o('sin', 1, 0.6); s.o(w ? 'tri' : 'sin', 1, 0.3, { fine: 4 }); const b = s.o('sin', 2, h.r(0.15, 0.25)), c = s.o('sin', 3, 0.1), n = s.o('pink', 1, 0.25); s.o('dust', 1, h.r(0.06, 0.12)); const f = s.flt('lp', h.R(1700, 2600), 0.8);
   s.amp(h.r(0.003, 0.01, 3), h.r(2, 3), 0, 0.3, -15); s.fall(h.r(1.2, 2), b, c); s.fall(0.04, n); s.lfo({ wav: 0, rate: h.r(0.4, 0.7), ltr: 1 }, [A.pitch, h.r(0.14, 0.2)]);
   s.eq('hp', 90, 0); s.fx('tape', { p1: h.r(0.12, 0.2), p2: h.r(0.25, 0.45), mix: 1 }); s.eq('hsh', 1800, -3); s.side(0.32, 15); s.room(0.12, 0.25, 0.6, 3); s.vel([A.lvl(c), 30], [A.cut(f), 30]); return s.p; },
 /* PHASED II: the stage piano into a slow stone, the phaser is the colour, not the tone */
 phased: h => { const s = kit(h), A = s.A, q = tine(s, h, { bark: h.r(0.18, 0.26), ping: 0.09, len: 3.2 }); s.eq('hp', 60, 0); s.warm(0.05, 0.85); s.fx('pha', { p1: h.r(0.06, 0.12), p2: h.r(0.4, 0.6), p3: 0.6, mix: 0.5 }); s.eq('hsh', 2500, 4); s.side(0.18, 9); s.room(0.08, 0.2);
   s.vel([A.lvl(q.m), 48], [A.lvl(q.t), 30]); s.key([s.LEN, -31]); return s.p; },
 /* HOUSE II: the knock carries it now. Percussion on 3 and 6, tight, dry, wide */
 house: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.6), g = s.o('tri', 0.5, 0.5), a = s.o('sin', 2, h.r(0.25, 0.4)), p = s.o('sin', 3, h.r(0.35, 0.55)), q = s.o('sin', 6, h.r(0.2, 0.35)), k = s.o('sin', 13, 0.25), m = s.fm(2, h.r(0.15, 0.3), c);
   s.amp(0.001, h.r(0.3, 0.55), h.r(0.3, 0.5), 0.06); s.fall(h.r(0.35, 0.6), p); s.fall(h.r(0.12, 0.25), q, m); s.fall(0.02, k);
   s.warm(h.r(0.06, 0.12), 0.88); s.eq('hsh', 2500, 3); s.side(0.32, 12); s.room(0.08, 0.2, 0.4, 3); s.vel([A.lvl(p), 35], [A.lvl(q), 35]); s.press([A.lvl(a), 35]); return s.p; },
 /* UPRIGHT: felt with the cloth lifted. Three strings a hair apart, wood, a little string noise */
 upright: h => { const s = kit(h), A = s.A;
   s.o('sin', 1, 0.6, { fine: -1.5 }); s.o('sin', 1, 0.4, { fine: 1.8 }); const b = s.o('sin', 2.003, h.r(0.3, 0.42)), c = s.o('sin', 3.008, h.r(0.2, 0.3)), d = s.o('sin', 4.02, 0.16), e = s.o('sin', 5.04, 0.1), g = s.o('sin', 7.1, 0.07), n = s.o('brwn', 1, h.r(0.4, 0.7)), k = s.o('pink', 1, h.r(0.3, 0.5)); const f = s.flt('lp', h.R(4000, 7000), 0.7);
   s.amp(0.001, h.r(2.4, 3.4), 0, 0.16, -25); s.fall(2.2, b, c); s.fall(1, d, e); s.fall(0.4, g); s.fall(0.05, n, k);
   s.eq('peq', 420, 2.5, 0.02); s.eq('hsh', 2500, 5); s.side(0.26, 13); s.room(h.r(0.12, 0.2), 0.25, 0.5, 3); s.vel([A.cut(f), 45], [A.lvl(c), 28], [A.lvl(e), 25]); s.key([s.LEN, -37]); return s.p; },
 /* PREPARED: a bolt between two strings. One partial that does not belong, and it buzzes */
 prepared: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.7); s.o('sin', 1, 0.3, { fine: 3 }); const b = s.o('sin', 2.01, 0.25), w = s.o('sin', h.pick([2.76, 3.4, 4.6]), h.r(0.2, 0.32)), r = s.o('sin', h.pick([5.4, 7.3]), 0.16), z = s.fm(0.5, h.r(0.12, 0.22), w), n = s.o('brwn', 1, 0.6), k = s.o('pink', 1, 0.4);
   s.amp(0.001, h.r(1.4, 2.4), 0, 0.3, -10); s.fall(1.4, b); s.fall(h.r(0.5, 0.9), w, r); s.fall(0.3, z); s.fall(0.045, n, k);
   s.warm(0.04, 0.85); s.side(0.3, 14); s.room(0.16, 0.3, 0.45, 3); s.vel([A.lvl(w), 30], [A.lvl(r), 28]); s.key([s.LEN, -31]); return s.p; },
 /* TOY PIANO: steel rods and a plastic hammer, a bit out of tune with itself */
 toy: h => { const s = kit(h), A = s.A;
   s.o('sin', 1, 0.55); s.o('sin', 1.006, 0.25); const a = s.o('sin', 6.27, h.r(0.14, 0.24)), b = s.o('sin', 2.0, 0.2), k = s.o('sin', 13.5, 0.1), n = s.o('pink', 1, 0.5), w = s.o('brwn', 1, 0.6);
   s.amp(0.001, h.r(0.9, 1.5), 0, 0.5, 10); s.fall(h.r(0.5, 0.9), a); s.fall(0.6, b); s.fall(0.15, k); s.fall(0.03, n, w); s.eq('peq', 900, 3, 0.05); s.side(0.28, 10); s.room(0.14, 0.2, 0.35, 3); s.vel([A.lvl(a), 25], [A.lvl(n), 25]); s.key([s.LEN, -31]); return s.p; },
 /* MARIMBA: tuned wood over a tube. The tube blooms a moment after the stick */
 marimba: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.6), t = s.o('sin', 1, h.r(0.3, 0.5), { fine: 1 }), a = s.o('sin', h.pick([3.96, 4]), h.r(0.22, 0.34)), b = s.o('sin', h.pick([9.9, 10.7]), h.r(0.1, 0.18)), n = s.o('brwn', 1, h.r(0.6, 0.9)), k = s.o('pink', 1, 0.25);
   s.amp(0.001, h.r(0.8, 1.4), 0, 0.5, 15); s.env(0.025, 1.4, 0, 0.4, 0, [A.lvl(t), 100]); s.fall(h.r(0.22, 0.4), a); s.fall(0.08, b); s.fall(0.035, n, k);
   s.eq('hsh', 2500, 3); s.side(0.32, 13); s.room(h.r(0.14, 0.22), 0.35, 0.4); s.vel([A.lvl(a), 32], [A.lvl(b), 32]); s.key([s.LEN, -34]); return s.p; },
 /* VIBES: aluminium, a soft mallet, the motor turning the lids */
 vibes: h => { const s = kit(h), A = s.A;
   s.o('sin', 1, 0.7); s.o('sin', 1, 0.2, { fine: 2 }); const a = s.o('sin', 4, h.r(0.16, 0.26)), b = s.o('sin', 10.2, 0.08), n = s.o('brwn', 1, 0.5); s.amp(0.001, h.r(3, 4.5), 0, 0.7, -10); s.fall(h.r(1, 1.8), a); s.fall(0.2, b); s.fall(0.03, n);
   s.fx('trm', { p1: h.r(0.24, 0.32), p2: h.r(0.25, 0.4), mix: 1 }); s.eq('hsh', 2500, 3); s.side(0.32, 12); s.room(0.18, 0.4, 0.35); s.vel([A.lvl(a), 32], [A.lvl(b), 28]); s.key([s.LEN, -31]); return s.p; },
 /* THUMB: the star's cousins. Tongue, thumbnail, and the bottle caps nailed to the box */
 thumb: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.8), p = s.o('sin', h.pick([5.4, 6.27, 5.9]), h.r(0.2, 0.32)), q = s.o('sin', h.pick([2.76, 3.1]), h.r(0.06, 0.12)), r = s.o('sin', 14.3, 0.08), n = s.o('brwn', 1, 0.8), m = s.fm(3, 0.18, c), z = s.o('dust', 1, h.r(0.1, 0.3)), k = s.o('pink', 1, 0.25);
   s.amp(0.001, h.r(0.8, 1.5), 0, 0.5, h.r(0, 25, 0)); s.fall(h.r(0.2, 0.4), p); s.fall(0.4, q, z); s.fall(0.07, r, m); s.fall(0.03, n, k); s.eq('peq', h.R(260, 520), 4.5, 0.2);
   s.warm(0.04, 0.85); s.side(0.32, 11); s.room(h.r(0.1, 0.2), 0.3, 0.35); s.vel([A.lvl(p), 36], [A.lvl(m), 40]); s.key([s.LEN, -31]); return s.p; },
 /* HANDPAN: note, octave and twelfth hammered into one dent, all ringing as one */
 handpan: h => { const s = kit(h), A = s.A;
   s.o('sin', 1, 0.6); s.o('sin', 1.002, 0.2); const b = s.o('sin', 2.002, h.r(0.3, 0.42)), c = s.o('sin', 3.004, h.r(0.18, 0.28)), d = s.o('sin', 5.2, 0.08), n = s.o('brwn', 1, 0.7);
   s.amp(0.002, h.r(2, 3), 0, 0.9, 0); s.fall(1.8, b); s.fall(1.1, c); s.fall(0.2, d); s.fall(0.05, n); s.eq('hsh', 2200, 3); s.side(0.34, 14); s.room(0.24, 0.5, 0.35); s.vel([A.lvl(c), 30], [A.lvl(d), 30]); s.key([s.LEN, -31]); return s.p; },
 /* MUSIC BOX: little clamped teeth, up an octave, the comb rattling in the lid */
 musicbox: h => { const s = kit(h), A = s.A;
   s.o('sin', 2, 0.6); const f0 = s.o('sin', 1, 0.3), a = s.o('sin', 12.54, h.r(0.08, 0.15)), b = s.o('sin', 4.02, 0.12), n = s.o('pink', 1, 0.35), w = s.o('brwn', 1, 0.4); s.amp(0.001, h.r(1.2, 2), 0, 0.8, 5); s.fall(0.25, a); s.fall(0.8, b, f0); s.fall(0.025, n, w);
   s.lfo({ wav: 5, rate: 0.6, ltr: 1 }, [A.pitch, 0.1]); s.side(0.3, 10); s.room(0.2, 0.3, 0.3, 3); s.vel([A.lvl(a), 28], [A.lvl(n), 30]); return s.p; },
 /* BOWL: struck glass, the partials wide apart and beating slowly */
 bowl: h => { const s = kit(h), A = s.A;
   s.o('sin', 1, 0.6); s.o('sin', 1.0035, 0.35); const a = s.o('sin', 2.32, h.r(0.1, 0.18)), b = s.o('sin', 4.25, h.r(0.1, 0.18)), b2 = s.o('sin', 4.27, 0.08), c = s.o('sin', 6.63, 0.08), n = s.o('pink', 1, 0.2);
   s.amp(h.r(0.001, 0.02, 3), h.r(3, 5), 0, 1.2, -10); s.fall(1.2, a); s.fall(2, b, b2); s.fall(0.6, c); s.fall(0.02, n); s.side(0.36, 15); s.room(0.26, 0.6, 0.3); s.vel([A.lvl(b), 30], [A.lvl(c), 28]); s.key([s.LEN, -34]); return s.p; },
 /* HARP: a string let go near its middle. The rake he kept, without the machine */
 harp: h => { const s = kit(h), A = s.A;
   s.o('tri', 1, 0.6); s.o('saw', 1, h.r(0.12, 0.22), { fine: 3 }); const n = s.o('pink', 1, 0.5), b = s.o('sin', 2.002, 0.2); const f = s.flt('lp', h.R(900, 1500), 0.8); s.amp(0.001, h.r(1.6, 2.6), 0, 0.6, 10); s.env(0.001, h.r(0.3, 0.6), 0, 0.3, 0, [A.cut(f), h.r(50, 65, 0)]); s.fall(0.018, n); s.fall(0.9, b);
   s.eq('peq', 380, 3, 0.05); s.side(0.32, 13); s.room(0.18, 0.4, 0.4); s.vel([A.cut(f), 45], [A.lvl(n), 30]); s.key([A.cut(f), 60], [s.LEN, -34]); return s.p; },
 /* GLASS II: the comb he kept, its ring pulled off the harmonics, longer */
 glass: h => { const s = kit(h), A = s.A;
   s.o('sin', 1, 0.5); const n = s.o('pink', 1, h.r(0.8, 1)), t = s.o('sin', 2, 0.12); const f = s.flt('comb', 523.3, h.r(16, 24, 1), { par: 1, lvl: h.r(2, 2.6), spr: h.pick([0.5, 0.56, 0.6]) }); s.flt('lp', 1600, 0.7, { par: 1, lvl: 0.8 });
   s.amp(0.001, h.r(1.6, 2.6), 0, 0.6); s.fall(h.r(0.05, 0.12), n); s.fall(0.7, t); s.key([A.cut(f), 71]); s.lfo({ wav: 0, rate: 0.3, ltr: 1 }, [A.spr(f), 14]); s.side(0.36, 14); s.room(0.18, 0.45, 0.25); s.vel([A.lvl(n), 45]); return s.p; },
 /* RAKE II: slower, darker, opening instead of closing */
 rake: h => { const s = kit(h), A = s.A;
   s.o('saw', 1, 0.5, { fine: -5 }); s.o('saw', 1, 0.45, { fine: 5, phm: 1 }); s.o('sin', 1, 0.4); const f = s.flt('rake', 523.3, h.r(6, 11, 1), { par: 1, lvl: 1.2, spr: h.r(0.3, 0.5) }); s.flt('lp', 600, 0.7, { par: 1, lvl: 0.8, pol: 1 });
   s.amp(0.003, h.r(1.2, 2), h.r(0.1, 0.25), 0.4); s.env(h.r(0.1, 0.3), 0.8, 0, 0.3, 0, [A.spr(f), h.r(45, 60, 0)]); s.key([A.cut(f), 71]); s.side(0.38, 15); s.room(0.18, 0.45, 0.3); s.vel([A.cut(f), 25]); s.press([A.spr(f), 40]); return s.p; },
 /* BROKEN II: a kalimba on a scratched disc */
 broken: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 1, 0.7), p = s.o('sin', 5.4, 0.25), m = s.fm(h.pick([2.5, 3.5]), h.r(0.2, 0.35), c); s.o('sin', 1, 0.3, { fine: 7 }); const n = s.o('nse', 1, 0.25), w = s.o('brwn', 1, 0.6); s.amp(0.001, h.r(0.9, 1.5), 0.05, 0.4); s.fall(h.r(0.3, 0.6), m); s.fall(0.25, p); s.fall(0.03, n, w);
   s.lfo({ wav: 4, syn: 1, rdiv: h.pick([9, 12]), ltr: 1 }, [A.rat(p), h.r(22, 36, 0)], [A.rat(m), h.r(22, 36, 0)], [s.PAN, 60]); s.sat('crush', 0.22, 0.2, 0.1); s.side(0.28, 12); s.echo(0.27, 0.35, 0.14, -0.3); s.room(0.1, 0.4, 0.3); s.vel([A.lvl(m), 45]); return s.p; },
 /* CLAV II: mutes on, neck pickup. Darker, all knuckle */
 clav: h => { const s = kit(h), A = s.A;
   const a = s.o('sqr', 1, 0.6, { pw: h.r(0.22, 0.34) }), b = s.o('sqr', 1, 0.3, { pw: 0.12, fine: 3 }), k = s.o('pink', 1, 0.35), w = s.o('brwn', 1, 0.5); const f = s.flt('lp', h.R(700, 1100), h.r(2, 3.5, 1), { pol: 1 }); s.amp(0.001, h.r(0.3, 0.6), 0, 0.035); s.env(0.001, h.r(0.08, 0.16), 0, 0.05, 0, [A.cut(f), h.r(45, 60, 0)], [A.pw(a), 40]); s.fall(0.02, k, w);
   s.fx('comp', { p1: 0.5, p2: 0.2, p3: 0.35, p4: 0.35, mix: 0.4 }); s.warm(0.1, 0.85); s.side(0.2, 9); s.room(0.08, 0.15, 0.4, 3); s.vel([A.cut(f), 45]); s.key([A.cut(f), 58]); s.press([A.cut(f), 45]); return s.p; },
 /* COMBO: a transistor organ in a garage band, vibrato on, spring behind it */
 combo: h => { const s = kit(h), A = s.A;
   s.o('sqr', 1, 0.35); s.o('sqr', 2, h.r(0.15, 0.28)); s.o('sqr', 4, h.r(0.06, 0.14)); s.o('sin', 0.5, 0.25); const k = s.o('pink', 1, 0.12); const f = s.flt('lp', h.R(1800, 2800), 0.9); s.amp(0.002, 1, 1, 0.03); s.fall(0.015, k); s.lfo({ wav: 0, rate: h.r(5.8, 6.8), ltr: 1 }, [A.pitch, h.r(0.14, 0.2)]);
   s.eq('hp', 90, 0); s.warm(h.r(0.06, 0.12), 0.8); s.side(0.26, 11); s.room(0.18, 0.4, 0.4, 2); s.vel([A.cut(f), 28]); s.key([A.cut(f), 45]); s.press([A.cut(f), 40]); return s.p; },
 /* PIPES: a small chapel. Wood flutes, a breath at the front of each one */
 pipes: h => { const s = kit(h), A = s.A;
   s.o('tri', 1, 0.5); s.o('sin', 0.5, 0.3); s.o('sin', 2, h.r(0.18, 0.3), { fine: 2 }); s.o('sin', 4, h.r(0.05, 0.12), { fine: -3 }); const c = s.o('sin', 3, 0.18), n = s.o('pink', 1, 0.12); s.o('tri', 1, 0.25, { fine: 5 }); s.amp(h.r(0.02, 0.045, 3), 1, 0.95, 0.2); s.env(0.005, 0.12, 0, 0.1, 0, [A.lvl(c), 90], [A.lvl(n), 97]); s.lfo({ wav: 5, rate: 0.7, ltr: 1 }, [A.pitch, 0.08]);
   s.eq('hsh', 2500, 3); s.side(0.36, 15); s.room(0.28, 0.65, 0.35); s.vel([A.lvl(c), 25], [A.lvl(n), 25]); return s.p; },
 /* VOICES II: closer, one singer short of a choir, a consonant at the front */
 voices: h => { const s = kit(h), A = s.A;
   const v = s.wt('vox', h.pick(['epno', 'glass']), 0.65); s.o('sin', 1, 0.4); const w = s.wt('vox', 'glass', 0.4); s.p.osc[w].fine = -6; const n = s.o('pink', 1, 0.25); const f = s.flt('fmnt', h.R(560, 860), 1.2, { par: 1, lvl: 1.2, spr: h.r(0.35, 0.55) }); s.flt('lp', 1300, 0.7, { par: 1, lvl: 0.8 });
   s.amp(0.004, h.r(1, 1.6), h.r(0.15, 0.35), 0.35); s.fall(0.03, n); s.env(h.r(0.02, 0.06), h.r(0.25, 0.5), 0.2, 0.3, 0, [A.cut(f), h.r(28, 42, 0)], [A.wt(v, 'posa'), 50]); s.side(0.38, 14); s.eq('hsh', 3000, 4); s.room(0.16, 0.4, 0.35); s.vel([A.cut(f), 25]); s.press([A.wt(v, 'mrph'), 50]); return s.p; },
 /* POLY: Prophet instead of Juno. Two oscillators that drift, the filter does the talking */
 poly: h => { const s = kit(h), A = s.A;
   s.o('saw', 1, 0.45, { fine: -4, phm: 1 }); s.o('sqr', 1, 0.35, { fine: 4, phm: 1, pw: h.r(0.3, 0.45) }); s.o('sin', 0.5, 0.2); const k = s.o('pink', 1, 0.12); const f = s.flt('lp', h.R(380, 650), h.r(1.5, 3, 1), { pol: 1 }); s.amp(0.002, h.r(0.7, 1.4), h.r(0.15, 0.35), 0.3); s.env(0.002, h.r(0.25, 0.6), h.r(0, 0.12), 0.3, 10, [A.cut(f), h.r(58, 72, 0)]); s.fall(0.015, k);
   s.warm(0.05, 0.9); s.side(0.36, 14); s.eq('hsh', 3500, 3); s.room(0.16, 0.4, 0.4); s.vel([A.cut(f), 40]); s.key([A.cut(f), 55]); s.press([A.cut(f), 40]); s.vox({ slop: 0.02 }); return s.p; },
};
const O = k => LAB.lines['ownk-' + k], own = { stage: 'suitcase', suitcase: 'suitcase', wurli: 'suitcase', digital: 'suitcase', tape: 'dust', phased: 'suitcase', house: 'house', upright: 'felt', prepared: 'glass', toy: 'glass', marimba: 'glass', vibes: 'suitcase', thumb: 'glass', handpan: 'felt', musicbox: 'glass', bowl: 'felt', harp: 'glass', glass: 'glass', rake: 'suitcase', broken: 'glass', clav: 'clav', combo: 'house', pipes: 'felt', voices: 'suitcase', poly: 'house' };
for (const k in own) LAB.lines['ownk2-' + k] = O(own[k]);
/* the hidden question: is it the hammer? The same sound without its noises */
LAB.noHammer = d => { const e = JSON.parse(JSON.stringify(d)); e.osc.forEach(o => { if (['pink', 'brwn', 'nse'].includes(WAVES[o.wav])) o.amt = 0; }); return e; };
})();

/* KEYS, ROUND 3 (Gad: "lots of repetition, we need much more variation of textures").
   MEASURED ON ROUND 2: 216 of about 330 working oscillators were plain sines, 51 of 60 sounds had the same little pong
   delay and room, and two takes of one recipe sat 1 to 2.5 apart when two instruments sit about 10 apart. Same skeleton, new names.
   SO: one take each, and every one is a different way to MAKE sound: friction, breath, sync, ring, phase, grain, tables, folding,
   crushed samples, reeds, vowels, motion inside the note. Width and room are chosen per sound, never by habit.
   round.py's rule is not enough here: lab/texture.py throws out what is too near anything already judged. */
(() => {
const lg = hz => Math.log10(hz / 20) / 3, kit = LAB.kit;
const T = (s, i, a, b = a) => Object.assign(s.p.osc[i], { wta: WTNAMES.indexOf(a), wtb: WTNAMES.indexOf(b) });
const wt = (s, a, b, amt, rat = 1, x = {}) => { const i = s.o('wt', rat, amt, { posa: 0.3, posb: 0.3, mrph: 0, fold: 0, ...x }); T(s, i, a, b); return i; };
LAB.keys3 = {
 /* AIR: no oscillator at all. Breath blown through a bank tuned to the key */
 breath: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.05); const n = s.o('pink', 1, 1); const f = s.flt('comb', 523.3, h.r(26, 38, 0), { par: 1, lvl: 3, spr: 0.5 });
   s.amp(h.r(0.04, 0.09), 1.5, 0.75, 0.5); s.key([A.cut(f), 71]); s.lfo({ wav: 5, rate: 1.4, ltr: 1 }, [A.lvl(n), 35]); s.room(0.3, 0.6, 0.3); s.vel([A.lvl(n), 40]); s.press([A.lvl(n), 40]); return s.p; },
 /* FRICTION: a bow on metal. It catches, then sings */
 bowed: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.4); s.o('saw', 1, 0.3, { fine: 6, phm: 1 }); const n = s.o('pink', 1, 0.3), r = s.o('sin', 2.76, 0.12); const f = s.flt('bp', 700, 1.6, { par: 1, lvl: 1.3 }), g = s.flt('peq', 1900, 3);
   s.amp(h.r(0.12, 0.25), 1, 0.9, 0.35); s.env(0.03, 0.25, 0.12, 0.2, 0, [A.lvl(n), 100]); s.key([A.cut(f), 71]); s.lfo({ wav: 0, rate: h.r(4.6, 5.6), ltr: 0 }, [A.pitch, 0.22]); s.eq('hp', 130, 0); s.eq('lp', 5200, 0); s.room(0.22, 0.5, 0.4); s.vel([A.cut(f), 25]); s.press([A.lvl(n), 40]); return s.p; },
 /* SYNC: a hard edge torn open at the front of every note */
 sync: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.15); const a = s.o('saw', h.r(1.4, 1.8), 0.7, { mode: 3 }); s.o('sqr', 0.5, 0.2); const f = s.flt('lp', 2600, 0.9, { pol: 1 });
   s.amp(0.001, h.r(0.6, 1), 0.2, 0.12); s.env(0.001, h.r(0.18, 0.35), 0, 0.1, 0, [A.rat(a), h.r(55, 70, 0)]); s.eq('hp', 110, 0); s.warm(0.05, 0.85); s.echo(0.27, 0.3, 0.14); s.vel([A.cut(f), 40], [A.rat(a), 25]); return s.p; },
 /* RING: two notes multiplied. A clang with a floor under it */
 clang: h => { const s = kit(h), A = s.A; const c = s.o('tri', 1, 0.7), r = s.o('sin', h.pick([1.41, 2.4, 3.46]), h.r(0.75, 0.95), { mode: 2, dst: c }); s.o('sin', 0.5, 0.35); const n = s.o('nse', 1, 0.3);
   s.amp(0.001, h.r(1.1, 1.8), 0, 0.3); s.fall(h.r(0.5, 1), r); s.fall(0.02, n); s.sat('fold', 0.12, 0.4, 0.7, { p5: 0.2, p7: 0.55 }); s.room(0.18, 0.4, 0.4, 2); s.vel([A.lvl(r), 30]); return s.p; },
 /* PHASE: the casio trick, a resonance that is no filter, falling down the harmonics */
 casio: h => { const s = kit(h), A = s.A; const c = s.o('sin', 1, 0.7), m = s.o('saw', 1, h.r(0.35, 0.5), { mode: 4, dst: c }), k = s.o('sin', h.pick([5, 7]), 0.3, { mode: 4, dst: c });
   s.amp(0.002, 1.2, 0.35, 0.18); s.env(0.001, h.r(0.4, 0.8), 0.1, 0.2, 0, [A.lvl(m), 100]); s.env(0.001, 0.25, 0, 0.1, 0, [A.lvl(k), 100]); s.lfo({ wav: 0, rate: 0.5, ltr: 1 }, [A.rat(k), 14]); s.chorus(0.45, 0.2, 0.45); s.vel([A.lvl(m), 45]); return s.p; },
 /* GRAIN: one soft strike broken into dust and scattered */
 scatter: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.7); const b = s.o('tri', 2, 0.3), n = s.o('pink', 1, 0.5); s.amp(0.001, 0.9, 0, 0.5); s.fall(0.4, b); s.fall(0.03, n);
   s.fx('grain', { p1: h.r(0.18, 0.28), p2: h.r(0.55, 0.7), p3: 0.5, p4: h.r(0.5, 0.6), p5: 0.3, p6: 0.8, p7: 1, p8: 0.5, mix: 0.55 }); s.eq('hsh', 2500, 4); s.vel([A.lvl(b), 35]); return s.p; },
 /* SHIMMER: the octave above, fed back until it is a halo */
 halo: h => { const s = kit(h), A = s.A; const w = wt(s, 'glass', 'glass', 0.6, 1, { posa: 0.5, posb: 0.5 }); s.o('sin', 1, 0.4); s.amp(0.003, h.r(0.7, 1.2), 0, 0.8); s.env(0.001, 0.5, 0, 0.3, 0, [A.wt(w, 'posa'), 50]);
   s.fx('grain', { p1: 0.45, p2: 0.55, p3: 0.75, p4: 0.5, p5: 0.6, p6: 0.3, p7: 0.6, p8: 0.55, mix: 0.5 }); s.room(0.35, 0.75, 0.25); s.eq('hp', 140, 0); s.vel([A.wt(w, 'posa'), 35]); return s.p; },
 /* BACKWARDS: it breathes in, and stops */
 backwards: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.5); s.o('tri', 1, 0.35, { fine: 4 }); const b = s.o('saw', 2, 0.2); const f = s.flt('lp', 350, 1, { pol: 1 }); s.amp(h.r(0.32, 0.45), 0.08, 0.35, 0.03, -60); s.env(h.r(0.35, 0.45), 0.1, 0.4, 0.05, -50, [A.cut(f), 75]); s.fx('tape', { p1: 0.12, p2: 0.4, mix: 1 }); s.side(0.3, 16); s.room(0.12, 0.3, 0.5); s.vel([A.cut(f), 25]); return s.p; },
 /* REEDS: three brass tongues that refuse to agree */
 musette: h => { const s = kit(h), A = s.A; for (const [f, a] of [[-h.r(9, 14, 0), 0.35], [0, 0.45], [h.r(9, 14, 0), 0.35]]) s.o('sqr', 1, a, { fine: f, phm: 1, pw: 0.2 }); s.o('saw', 2, 0.14, { phm: 1 }); const n = s.o('pink', 1, 0.1); s.flt('peq', 1300, 2); const f = s.flt('lp', 3600, 0.7);
   s.amp(0.03, 1, 0.92, 0.07); s.fall(0.06, n); s.eq('hp', 170, 0); s.eq('peq', 800, 3); s.side(0.34, 12); s.room(0.1, 0.25, 0.4); s.vel([A.cut(f), 30]); s.press([A.amp, 25]); return s.p; },
 /* TAPE FLUTES: a machine with a strip of flute under every key, worn out */
 flutes: h => { const s = kit(h), A = s.A; s.o('tri', 1, 0.6); const b = s.o('sin', 2, 0.35), c = s.o('sin', 3, 0.12), n = s.o('pink', 1, 0.3); s.flt('bp', 1100, 0.6, { par: 1, lvl: 1 }); s.amp(h.r(0.05, 0.09), 2, 0.8, 0.12); s.env(0.02, 0.2, 0.35, 0.1, 0, [A.lvl(n), 90]);
   s.lfo({ wav: 5, rate: 3, ltr: 1 }, [A.pitch, 0.16]); s.lfo({ wav: 0, rate: 5.2, ltr: 0 }, [A.lvl(b), 40]); s.fx('tape', { p1: 0.15, p2: 0.4, mix: 1 }); s.fx('qual', { p3: 3, p1: 0.3, p2: 0.6, mix: 0.4 }); s.eq('hp', 120, 0); s.room(0.16, 0.4, 0.5); s.vel([A.lvl(c), 35]); return s.p; },
 /* STRING MACHINE: every saw, one cheap filter, three choruses */
 ensemble: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.4, { phm: 1 }); s.o('saw', 2, 0.3, { phm: 1, fine: 4 }); const f = s.flt('lp', 3000, 0.7); s.amp(h.r(0.06, 0.12), 1, 0.9, 0.45); s.eq('hp', 220, 0); s.chorus(0.5, 0.15, 0.6); s.chorus(0.5, 0.9, 0.18); s.fx('pha', { p1: 0.08, p2: 0.5, p3: 0.7, mix: 0.4 }); s.room(0.12, 0.35, 0.4); s.vel([A.cut(f), 20]); s.press([A.cut(f), 45]); return s.p; },
 /* BRASS: a section stab, the brightness swells after the note */
 brass: h => { const s = kit(h), A = s.A; const a = wt(s, 'brass', 'brass', 0.6, 1, { posa: 0.15, posb: 0.15, phm: 1 }), b = wt(s, 'brass', 'brass', 0.5, 1, { posa: 0.2, posb: 0.2, phm: 1, fine: 8 }); s.o('saw', 0.5, 0.2); const f = s.flt('lp', 600, 1.1, { pol: 1 });
   s.amp(0.02, 0.7, 0.55, 0.1); s.env(0.05, 0.35, 0.35, 0.1, 0, [A.cut(f), 80], [A.wt(a, 'posa'), 65]); s.env(0.001, 0.05, 0, 0.05, 0, [A.pitch, -10]); s.warm(0.08, 0.9); s.room(0.14, 0.3, 0.4); s.vel([A.cut(f), 45]); return s.p; },
 /* TALKING: a mouth on every key, saying ow and then ee */
 talk: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.5); s.o('sqr', 1, 0.3, { pw: 0.2, fine: 5 }); s.o('sin', 1, 0.25); const f = s.flt('vowl', h.R(420, 620), 5, { par: 1, lvl: 2.2, spr: 0.1 }); s.amp(0.006, 0.9, 0.4, 0.12); s.env(h.r(0.08, 0.16), 0.5, 0.3, 0.2, 0, [A.spr(f), h.r(70, 95, 0)]); s.eq('hp', 100, 0); s.warm(0.06, 0.8); s.chorus(0.35, 0.12, 0.35); s.vel([A.spr(f), 30]); s.press([A.spr(f), 60]); return s.p; },
 /* CHOPPED: a held chord cut into eighths by the machine */
 chopped: h => { const s = kit(h), A = s.A; const a = wt(s, 'organ', 'metal', 0.6, 1, { posa: 0.4, posb: 0.5, mrph: 0.3 }); s.o('sqr', 0.5, 0.2); const f = s.flt('lp', 420, 2.5, { pol: 1 }); s.amp(0.002, 1, 0.9, 0.06); s.lfo({ wav: 3, rate: 8, ltr: 0 }, [A.cut(f), h.r(70, 85, 0)]); s.lfo({ wav: 0, rate: 0.3, ltr: 1 }, [A.wt(a, 'mrph'), 50]); s.warm(0.08, 0.9); s.echo(0.27, 0.45, 0.25, -0.2); s.vel([A.cut(f), 30]); return s.p; },
 /* SEQUENCE: the wave changes every sixteenth, never the same chord twice */
 shuffle: h => { const s = kit(h), A = s.A; const a = wt(s, 'gap', 'chip', 0.7, 1, { posa: 0.4, posb: 0.4, mrph: 0.4 }); s.o('sin', 1, 0.35); s.amp(0.002, 1.4, 0.45, 0.2); s.lfo({ wav: 4, rate: 8, ltr: 0 }, [A.wt(a, 'posa'), 85], [A.wt(a, 'mrph'), 85], [s.PAN, 32]); s.eq('hsh', 5000, -3); s.room(0.15, 0.35, 0.3); s.vel([A.lvl(a), 25]); return s.p; },
 /* BURNT: a piano through a fuzz box, held down hard */
 burnt: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.6); const b = s.o('sin', 2.003, 0.35), c = s.o('sin', 3.01, 0.2), n = s.o('brwn', 1, 0.8); s.amp(0.001, 2.2, 0, 0.15, -20); s.fall(1.2, b, c); s.fall(0.04, n); s.sat('fuzz', h.r(0.3, 0.45), 0.75, 0.42, { p5: 0.06, p7: 0.42 }); s.eq('peq', 420, -4); s.eq('hsh', 3800, -5); s.side(0.22, 11); s.room(0.1, 0.2, 0.5); s.vel([A.lvl(b), 30]); return s.p; },
 /* PWM: a slow, thick, seasick pulse */
 seasick: h => { const s = kit(h), A = s.A; const a = s.o('sqr', 1, 0.45, { phm: 1, pw: 0.5 }), b = s.o('sqr', 1, 0.4, { phm: 1, pw: 0.35, fine: 7 }); s.o('sqr', 0.5, 0.18, { pw: 0.5 }); const f = s.flt('lp', 900, 1.2, { pol: 1 }); s.amp(0.015, 1, 0.85, 0.3); s.lfo({ wav: 1, rate: h.r(0.7, 1.3), ltr: 1 }, [A.pw(a), 65]); s.lfo({ wav: 1, rate: 0.5, ltr: 1 }, [A.pw(b), 60], [A.pitch, 0.18]); s.chorus(0.3, 0.1, 0.4); s.vel([A.cut(f), 35]); s.press([A.cut(f), 45]); return s.p; },
 /* BRONZE: two gongs tuned a few beats apart, struck together */
 bronze: h => { const s = kit(h), A = s.A; const c = s.o('sin', 0.993, 0.5); s.o('sin', 1.007, 0.45); const a = s.o('sin', 2.74, 0.25), a2 = s.o('sin', 2.8, 0.2), b = s.o('sin', 5.36, 0.2), m = s.fm(1.52, 0.35, c), n = s.o('nse', 1, 0.3); s.amp(0.001, h.r(2, 3), 0, 0.8); s.fall(1.4, a, a2); s.fall(0.7, b, m); s.fall(0.015, n); s.sat('hard', 0.1, 0.5, 0.9, { p5: 0.2, p7: 0.65 }); s.room(0.2, 0.6, 0.3); s.vel([A.lvl(m), 40]); return s.p; },
 /* HAMMERED WIRE: bright strings, struck, and struck again by the bounce */
 dulcimer: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.35, { fine: -4, phm: 1 }); s.o('saw', 1, 0.35, { fine: 5, phm: 1 }); s.o('saw', 2, 0.15, { fine: 2 }); const n = s.o('nse', 1, 0.4); const f = s.flt('lp', 900, 0.8); s.amp(0.001, 1.2, 0, 0.5, 20); s.env(0.001, 0.25, 0, 0.2, 0, [A.cut(f), 85]); s.fall(0.012, n); s.eq('hp', 180, 0); s.fx('dly', { p1: 0.055, p2: 0.35, p3: 1, p5: 0, mix: 0.35 }); s.room(0.2, 0.4, 0.3); s.vel([A.cut(f), 40], [A.lvl(n), 30]); s.key([A.cut(f), 50]); return s.p; },
 /* BENT STRING: a long pluck that sags, with the bridge buzzing under it */
 koto: h => { const s = kit(h), A = s.A; const c = s.o('tri', 1, 0.7), z = s.o('saw', 1, 0.3, { fine: 2 }), n = s.o('nse', 1, 0.35); const f = s.flt('bp', 2300, 2.5, { par: 1, lvl: 0.9 }); s.flt('lp', 1200, 0.8, { par: 1, lvl: 0.9 }); s.amp(0.001, 1.1, 0, 0.25, 15); s.env(0.001, 0.07, 0, 0.05, 0, [A.pitch, h.r(12, 18, 0)]); s.fall(0.6, z); s.fall(0.01, n); s.lfo({ wav: 0, rate: 5.5, ltr: 0 }, [A.pitch, 0.16]); s.room(0.12, 0.25, 0.35); s.vel([A.cut(f), 25], [A.lvl(z), 35]); return s.p; },
 /* PALM: strings stopped by the hand, all knuckle and no ring */
 palm: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.5); s.o('sin', 1, 0.5); const n = s.o('pink', 1, 0.7), w = s.o('brwn', 1, 0.8); const f = s.flt('lp', 420, 1.6, { pol: 1 }); s.amp(0.001, h.r(0.09, 0.15), 0, 0.05, 20); s.env(0.001, 0.05, 0, 0.04, 0, [A.cut(f), 60]); s.fall(0.015, n, w); s.warm(0.1, 0.8); s.fx('dly', { p1: 0.273, p2: 0.4, p3: 1, p5: -0.4, mix: 0.16 }); s.side(0.25, 13); s.vel([A.cut(f), 40]); s.key([A.cut(f), 60]); return s.p; },
 /* SAMPLER: a chord sampled at twelve bits, then pitched */
 sampler: h => { const s = kit(h), A = s.A; const a = wt(s, 'epno', 'epno', 0.7, 1, { posa: 0.5, posb: 0.5 }); s.o('sin', 0.5, 0.25); const n = s.o('brwn', 1, 0.4); const f = s.flt('lp', 2600, 1.4, { pol: 1 }); s.amp(0.002, 1.4, 0.15, 0.06); s.env(0.001, 0.5, 0, 0.2, 0, [A.wt(a, 'posa'), 70]); s.fall(0.03, n); s.sat('crush', 0.35, 0.55, h.r(0.36, 0.46)); s.fx('qual', { p3: 1, p1: 0.4, p2: 0.65, mix: 0.6 }); s.eq('hsh', 5000, -4); s.side(0.24, 17); s.vel([A.wt(a, 'posa'), 35]); return s.p; },
 /* RAVE: the minor chord inside one key, choked */
 stab: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.4, { phm: 1 }); s.o('saw', 1.498, 0.3, { phm: 1 }); s.o('saw', 2, 0.25, { phm: 1, fine: 6 }); const f = s.flt('lp', 700, 3.5, { pol: 1 }); s.amp(0.001, 0.28, 0, 0.08); s.env(0.001, 0.16, 0, 0.1, 0, [A.cut(f), 80]); s.eq('hp', 160, 0); s.sat('hard', 0.15, 0.6, 0.85, { p5: 0.2, p7: 0.6 }); s.echo(0.273, 0.45, 0.14, 0); s.room(0.09, 0.4, 0.4); s.vel([A.cut(f), 40]); return s.p; },
 /* a flanged clav was here: 3.8 from the musette, thrown out by lab/texture.py */
 /* DROPLETS: every note jumps up into place, wet */
 droplets: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.9); const b = s.o('sin', 2, 0.12); s.amp(0.004, h.r(0.12, 0.2), 0, 0.1, 10); s.env(0.001, h.r(0.03, 0.05), 0, 0.03, 0, [A.pitch, -h.r(32, 45, 0)]); s.fall(0.06, b); s.fx('dly', { p1: 0.13, p2: 0.55, p3: 2, p5: 0.3, mix: 0.2 }); s.room(0.18, 0.5, 0.15); s.vel([A.lvl(b), 30]); return s.p; },
 /* RAIN: crackle falling on tuned wires. Nothing is played, it only rings */
 rain: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.12); const n = s.o('dust', 1, 1), k = s.o('pink', 1, 0.6); const f = s.flt('comb', 523.3, h.r(30, 45, 0), { par: 1, lvl: 4, spr: 0.55 }); s.amp(0.001, 2.5, 0.5, 0.7); s.fall(0.03, k); s.key([A.cut(f), 71]); s.fx('dly', { p1: 0.09, p2: 0.4, p3: 2, p5: 0.2, mix: 0.35 }); s.room(0.25, 0.6, 0.2); s.vel([A.lvl(k), 35]); return s.p; },
 /* FOLDED: west coast. A sine bent over itself, and a gate that closes like a door */
 folded: h => { const s = kit(h), A = s.A; const a = wt(s, 'basic', 'basic', 0.8, 1, { posa: 0, posb: 0, fold: h.r(0.45, 0.7) }), m = s.fm(1.5, 0.12, a); const f = s.flt('lp', 220, 0.9, { pol: 1 }); s.amp(0.002, h.r(0.35, 0.6), 0, 0.3, 35); s.env(0.002, 0.3, 0, 0.2, 35, [A.cut(f), 88], [A.wt(a, 'fold'), 60]); s.key([A.cut(f), 50]); s.room(0.2, 0.35, 0.4, 2); s.vel([A.cut(f), 40], [A.wt(a, 'fold'), 35]); return s.p; },
 /* CONSOLE: a game that came on a cartridge */
 console: h => { const s = kit(h), A = s.A; const a = s.o('sqr', 1, 0.5, { pw: 0.25 }), b = s.o('sqr', 2, 0.2, { pw: 0.125 }); s.o('tri', 0.5, 0.3); s.amp(0.001, 0.8, 0.25, 0.02); s.env(0.001, 0.04, 0, 0.02, 0, [A.lvl(b), 100]); s.lfo({ wav: 2, rate: 15, ltr: 0 }, [A.pw(a), 40]); s.sat('crush', 0.15, 0.7, 0.28); s.eq('hp', 90, 0); s.eq('lp', 6000, 0); s.fx('dly', { p1: 0.18, p2: 0.25, p3: 2, p5: 0, mix: 0.2 }); s.vel([A.lvl(b), 30]); return s.p; },
 /* HARPSICHORD: quills. Two sets of strings, no dynamics, and the jack falling back */
 quills: h => { const s = kit(h), A = s.A; s.o('sqr', 1, 0.4, { pw: 0.08 }); s.o('sqr', 2, 0.3, { pw: 0.1, fine: 2 }); s.o('saw', 1, 0.15, { fine: -2 }); const n = s.o('blue', 1, 0.3); s.amp(0.001, h.r(1.4, 2), 0, 0.06, 15); s.fall(0.008, n); s.eq('hp', 240, 0); s.eq('peq', 1700, 3); s.eq('hsh', 6500, -4); s.side(0.22, 8); s.room(0.16, 0.3, 0.35); return s.p; },
 /* UNDERWATER: the piano next door, through a wall and a pool */
 sunken: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.7); s.o('tri', 0.5, 0.3); const b = s.o('saw', 1, 0.3); const f = s.flt('lp', 330, 3, { pol: 1 }); s.amp(0.008, 2, 0.2, 0.5); s.lfo({ wav: 5, rate: 2.2, ltr: 1 }, [A.cut(f), 45], [A.pitch, 0.35]); s.fall(1, b); s.fx('wob', { p1: 0.03, p2: 0.3, p3: 1, p5: 0.5, mix: 0.5 }); s.room(0.35, 0.7, 0.8); s.vel([A.cut(f), 30]); return s.p; },
 /* PIPE BODY: a click in a metal tube, the tube fixed while the notes move */
 tube: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.6); const n = s.o('pink', 1, 0.8), c = s.o('saw', 1, 0.25); s.amp(0.001, 0.6, 0, 0.3); s.fall(0.02, n); s.fall(0.12, c); s.fx('res', { p1: h.r(0.04, 0.09), p2: 0.86, p3: 1, p5: 0, mix: 0.42 }); s.eq('lp', 6500, 0); s.room(0.12, 0.3, 0.3, 2); s.vel([A.lvl(n), 40]); return s.p; },
 /* NOISE CHOIR: grain table, wide, slowly turning over */
 static: h => { const s = kit(h), A = s.A; const a = wt(s, 'grain', 'vox', 0.6, 1, { posa: 0.35, posb: 0.5, mrph: 0.3, phm: 1 }), b = wt(s, 'raw', 'vox', 0.4, 0.5, { posa: 0.5, posb: 0.3, mrph: 0.5, phm: 1, fine: 7 }); const f = s.flt('lp', 2000, 0.8); s.amp(0.2, 1, 0.9, 0.7); s.lfo({ wav: 0, rate: 0.35, ltr: 1 }, [A.wt(a, 'posa'), 60], [A.wt(b, 'mrph'), 60]); s.lfo({ wav: 1, rate: 0.23, ltr: 1 }, [A.cut(f), 50], [s.PAN, 50]); s.fx('pha', { p1: 0.03, p2: 0.6, p3: 1, mix: 0.4 }); s.room(0.28, 0.7, 0.35); s.press([A.cut(f), 45]); return s.p; },
};
/* a part each that suits how long the sound lasts, and not the same one over and over */
const own = { breath: 'felt', bowed: 'felt', sync: 'clav', clang: 'glass', casio: 'house', scatter: 'glass', halo: 'glass', backwards: 'suitcase', musette: 'house', flutes: 'felt', ensemble: 'suitcase', brass: 'house', talk: 'clav', chopped: 'suitcase', shuffle: 'suitcase', burnt: 'suitcase', seasick: 'dust', bronze: 'glass', dulcimer: 'glass', koto: 'glass', palm: 'clav', sampler: 'dust', stab: 'house', droplets: 'glass', rain: 'felt', folded: 'glass', console: 'clav', quills: 'felt', sunken: 'dust', tube: 'glass', static: 'suitcase' };
for (const k in own) { if (!LAB.keys3[k] || !LAB.lines['ownk-' + own[k]]) throw new Error('no part for ' + k); LAB.lines['ownk3-' + k] = LAB.lines['ownk-' + own[k]]; }
for (const k in LAB.keys3) if (!own[k]) throw new Error('no part for ' + k);
})();

/* KEYS, ROUND 4 (Gad on round 3: "NICE work! even MORE variety please!", 23 of 31 kept).
   WHAT WAS STILL MISSING: real recordings (TEN ships them and a patch can carry one, nothing here had), additive motion, undertones,
   springs and boxes as the instrument, layers that hand over from one to the other, picking, sliding, aliasing on purpose.
   What he killed in round 3 was the low, murky or clangy end: burnt, bowed, backwards, sunken, bronze, clang, chopped, sync.
   FOUND: a one-shot recording in the FIRST oscillator ends the whole note when it runs out, synth layers included. Synth first, here.
   A recording is tuned by its measured pitch: smp(file, its Hz, octave). Everything still has to pass lab/texture.py. */
(() => {
const kit = LAB.kit, one = 'oneshots/';
const smp = (s, file, hz, oct, amt, x = {}) => { const i = s.o('smp', 130.813 / hz * oct, amt, { lps: 1, sst: 0, sen: 1, ...x }); s.p.osc[i].smp = { f: file }; (LAB.need = LAB.need || new Set()).add(file); return i; };
const wt = (s, a, b, amt, rat = 1, x = {}) => { const i = s.o('wt', rat, amt, { posa: 0.3, posb: 0.3, mrph: 0, fold: 0, ...x }); Object.assign(s.p.osc[i], { wta: WTNAMES.indexOf(a), wtb: WTNAMES.indexOf(b) }); return i; };
LAB.keys4 = {
 /* ---- recordings */
 congas: h => { const s = kit(h), A = s.A; s.o('sin', 2, 0.1); const c = smp(s, one + 'conga/tr8-conga-04.flac', 205.4, 1, 0.9); s.amp(0.001, 0.7, 0, 0.3); s.eq('peq', 900, 3); s.side(0.25, 14); s.room(0.14, 0.3, 0.35); s.vel([A.lvl(c), 30]); return s.p; },
 cowbells: h => { const s = kit(h), A = s.A; const c = smp(s, one + 'cowbell/tr8-cowbell-02.flac', 786.4, 2, 0.8); const f = s.flt('bp', 900, 0.8, { par: 1, lvl: 1 }); s.amp(0.001, 0.7, 0, 0.3, 10); s.key([A.cut(f), 60]); s.room(0.3, 0.45, 0.35, 2); s.side(0.2, 9); s.vel([A.lvl(c), 30]); return s.p; },
 handbell: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.25); const c = smp(s, 'bell.mp3', 440, 2, 0.9); s.amp(0.001, 2.6, 0, 0.9); s.chorus(0.3, 0.05, 0.3); s.room(0.2, 0.55, 0.3); s.vel([A.lvl(c), 30]); return s.p; },
 singer: h => { const s = kit(h), A = s.A; smp(s, 'vowel.mp3', 110, 1, 0.7, { lps: 0, sst: 0.3, sen: 0.7 }); smp(s, 'vowel.mp3', 110, 1, 0.45, { lps: 0, sst: 0.2, sen: 0.6, fine: 9 }); s.amp(0.03, 1, 0.85, 0.25); s.eq('hp', 120, 0); s.chorus(0.35, 0.08, 0.4); s.room(0.2, 0.5, 0.35); s.press([A.amp, 25]); return s.p; },
 /* an upright bass was here: 3.8 from the steel guitar, thrown out by lab/texture.py */
 steelstring: h => { const s = kit(h), A = s.A; const c = smp(s, 'steelriff.mp3', 146.6, 1, 0.9, { sen: 0.112 }); s.amp(0.001, 0.75, 0, 0.2); s.eq('hsh', 4000, -3); s.side(0.28, 14); s.room(0.18, 0.4, 0.35); s.vel([A.lvl(c), 30]); return s.p; },
 tabla: h => { const s = kit(h), A = s.A; s.o('sin', 2, 0.14); const c = smp(s, 'tabla.mp3', 67.4, 1, 0.9, { sen: 0.058 }); s.amp(0.001, 0.4, 0, 0.12, -10); s.env(0.001, 0.12, 0, 0.05, 0, [A.pitch, -8]); s.eq('peq', 1500, 4); s.side(0.25, 11); s.room(0.16, 0.35, 0.35); s.vel([A.lvl(c), 30]); return s.p; },
 gongs: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.35); const c = smp(s, one + 'acoustic/orch/ride.flac', 284.4, 1, 0.9); const f = s.flt('lp', 2600, 0.7); s.amp(0.001, 2.4, 0, 0.8); s.env(0.001, 0.8, 0, 0.5, 0, [A.cut(f), 45]); s.side(0.3, 15); s.room(0.18, 0.6, 0.3); s.vel([A.lvl(c), 35]); return s.p; },
 toms: h => { const s = kit(h), A = s.A; const c = smp(s, one + 'tom/tr8-tom-08.flac', 135.3, 1, 0.9), k = smp(s, one + 'clave/tr8-clave-02.flac', 1825.6, 8, 0.25); s.amp(0.001, 0.8, 0, 0.3); s.env(0.001, 0.09, 0, 0.05, 0, [A.pitch, 10]); s.fall(0.04, k); s.sat('tube', 0.25, 0.5, 0.75, { p5: 0.3, p7: 0.55 }); s.side(0.25, 13); s.room(0.12, 0.3, 0.4); s.vel([A.lvl(k), 35]); return s.p; },
 triangle: h => { const s = kit(h), A = s.A; s.o('tri', 1, 0.2); const c = smp(s, one + 'perc/dr5-perc-12.flac', 683, 2, 0.8); s.amp(0.001, 1.6, 0, 0.6); s.lfo({ wav: 0, rate: 6, ltr: 1 }, [A.lvl(c), 30]); s.side(0.35, 13); s.room(0.2, 0.4, 0.25); s.vel([A.lvl(c), 30]); return s.p; },
 shaken: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.6); s.o('tri', 2, 0.15); const k = smp(s, one + 'acoustic/orch/shaker.flac', 130.813, 1, 0.5); s.amp(0.02, 1.2, 0.4, 0.4); s.lfo({ wav: 0, rate: 4, ltr: 0 }, [A.lvl(0), 45]); s.side(0.35, 18); s.room(0.12, 0.3, 0.35); s.vel([A.lvl(k), 35]); return s.p; },
 /* ---- layers that hand over */
 bloom: h => { const s = kit(h), A = s.A; const a = s.o('saw', 1, 0.35, { phm: 1 }), b = s.o('saw', 1, 0.35, { phm: 1, fine: 8 }), k = smp(s, one + 'wood/mrk2-wood-01.flac', 929.6, 4, 0.7); const f = s.flt('lp', 900, 0.8); s.amp(0.001, 2, 0.8, 0.7); s.env(0.2, 1, 0.9, 0.5, 0, [A.lvl(a), 100], [A.lvl(b), 100]); s.chorus(0.35, 0.1, 0.4); s.room(0.25, 0.65, 0.35); s.vel([A.lvl(k), 35]); s.press([A.cut(f), 45]); return s.p; },
 unfold: h => { const s = kit(h), A = s.A; const o = [1, 2, 3, 4, 5, 6, 8].map((r, i) => s.o('sin', r, [0.6, 0.35, 0.3, 0.24, 0.2, 0.17, 0.14][i])); s.amp(0.004, 2.5, 0.7, 0.4); s.env(0.12, 0.6, 0.25, 0.2, 0, [A.lvl(o[1]), 100]); s.env(0.24, 0.6, 0.2, 0.2, 0, [A.lvl(o[2]), 100], [A.lvl(o[3]), 100]); s.env(0.42, 0.7, 0.2, 0.2, 0, [A.lvl(o[4]), 100], [A.lvl(o[5]), 100]); s.env(0.6, 0.8, 0.3, 0.2, 0, [A.lvl(o[6]), 100]); s.lfo({ wav: 0, rate: 0.6, ltr: 1 }, [s.PAN, 35]); s.chorus(0.3, 0.05, 0.3); s.room(0.16, 0.5, 0.3); return s.p; },
 split: h => { const s = kit(h), A = s.A; const n = s.o('pink', 1, 0.35), t = s.o('sin', 1, 0.5), a = s.o('sqr', 1, 0.45, { pw: 0.3 }); const f = s.flt('lp', 700, 1.5, { pol: 1 }); s.amp(0.003, 1, 0.25, 0.25); s.vel([A.lvl(a), 80], [A.cut(f), 65], [A.lvl(n), -40]); s.env(0.001, 0.3, 0, 0.2, 0, [A.cut(f), 55]); s.side(0.28, 11); s.room(0.14, 0.35, 0.35); return s.p; },
 /* ---- hands on strings */
 picking: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.45); s.o('saw', 1, 0.35, { fine: 9, phm: 1 }); const n = s.o('nse', 1, 0.12); const f = s.flt('lp', 1500, 1); s.amp(0.001, 1.5, 0.75, 0.15); s.lfo({ wav: 3, rate: 12, ltr: 0 }, [A.lvl(0), 75], [A.lvl(1), 75], [A.lvl(n), 80], [A.cut(f), 35]); s.eq('hp', 180, 0); s.side(0.25, 9); s.room(0.16, 0.35, 0.35); s.vel([A.cut(f), 40]); return s.p; },
 steel: h => { const s = kit(h), A = s.A; s.o('tri', 1, 0.6); s.o('saw', 1, 0.25, { fine: 3 }); const f = s.flt('lp', 1700, 0.9); s.amp(0.008, 2.2, 0.35, 0.3); s.env(0.001, h.r(0.14, 0.2), 0, 0.1, 0, [A.pitch, -h.r(24, 30, 0)]); s.lfo({ wav: 0, rate: 5.4, ltr: 0 }, [A.pitch, 0.24]); s.fx('trm', { p1: 0.3, p2: 0.2, mix: 1 }); s.room(0.28, 0.5, 0.35, 2); s.side(0.2, 12); s.vel([A.cut(f), 35]); return s.p; },
 ebow: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.5); const b = s.o('sin', 3, 0.5), n = s.o('sin', 1, 0.3); const f = s.flt('lp', 1100, 1.2, { pol: 1 }); s.amp(0.09, 1, 0.95, 0.35); s.env(0.8, 1, 1, 0.3, 0, [A.lvl(b), 100]); s.sat('tube', 0.45, 0.8, 0.6, { p5: 0.15, p7: 0.5 }); s.lfo({ wav: 0, rate: 5, ltr: 0 }, [A.pitch, 0.18]); s.echo(0.27, 0.4, 0.2, -0.3); s.room(0.14, 0.5, 0.4); s.press([A.lvl(b), 40]); return s.p; },
 rubber: h => { const s = kit(h), A = s.A; s.o('tri', 1, 0.8); s.o('saw', 1, 0.2); const f = s.flt('lp', 500, 5, { pol: 1 }); s.amp(0.001, 0.5, 0, 0.12); s.lfo({ wav: 0, rate: 11, ltr: 0 }, [A.pitch, 0.35], [A.cut(f), 40]); s.env(0.001, 0.2, 0, 0.1, 0, [A.cut(f), 60]); s.side(0.2, 10); s.room(0.08, 0.2, 0.4); s.vel([A.cut(f), 40]); return s.p; },
 flageolet: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.12); s.o('sin', 4, 0.5); const b = s.o('sin', 8.02, 0.2), c = s.o('tri', 4, 0.12, { fine: 6 }), n = s.o('nse', 1, 0.2); s.amp(0.001, 1.6, 0, 0.7); s.fall(0.4, b); s.fall(0.012, n); s.fx('dly', { p1: 0.21, p2: 0.5, p3: 2, p5: 0.2, mix: 0.24 }); s.side(0.25, 12); s.room(0.25, 0.6, 0.2); s.vel([A.lvl(b), 30]); return s.p; },
 /* ---- boxes as instruments */
 spring: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.4); const c = s.o('pink', 1, 0.7), p = s.o('sqr', 1, 0.35, { pw: 0.1 }); s.amp(0.001, 0.22, 0, 0.08); s.fall(0.012, c); s.fall(0.05, p); s.room(0.5, 0.7, 0.25, 2); s.eq('lp', 5500, 0); s.side(0.25, 19); s.vel([A.lvl(c), 40]); return s.p; },
 telephone: h => { const s = kit(h), A = s.A; s.o('tri', 1, 0.6); s.o('sqr', 1, 0.2, { pw: 0.3 }); const b = s.o('sin', 3, 0.25); s.amp(0.001, 0.9, 0.1, 0.1); s.fall(0.4, b); s.fx('qual', { p3: 0, p1: 0.55, p2: 0.6, mix: 1 }); s.eq('peq', 1500, 5); s.fx('dly', { p1: 0.273, p2: 0.35, p3: 1, p5: -0.3, mix: 0.16 }); s.room(0.1, 0.2, 0.5); s.vel([A.lvl(b), 35]); return s.p; },
 dealt: h => { const s = kit(h), A = s.A; const a = wt(s, 'epno', 'glass', 0.6, 1, { posa: 0.35, mrph: 0.4 }); s.o('sin', 1, 0.35); s.amp(0.001, 1.2, 0.1, 0.4); s.fx('buf', { p3: 3, p1: 0.1, mix: 0.45 }); s.side(0.35, 14); s.room(0.2, 0.5, 0.3); s.vel([A.wt(a, 'posa'), 35]); return s.p; },
 dubchord: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.4, { phm: 1 }); s.o('saw', 1.189, 0.3, { phm: 1 }); s.o('saw', 1.498, 0.3, { phm: 1 }); const n = s.o('pink', 1, 0.08); const f = s.flt('bp', 750, 1.4, { par: 1, lvl: 1.6 }); s.amp(0.004, 0.3, 0, 0.12); s.env(0.001, 0.2, 0, 0.1, 0, [A.cut(f), 40]); s.lfo({ wav: 5, rate: 0.4, ltr: 1 }, [A.cut(f), 40]); s.fx('dub', { p1: 0.27, p2: 0.7, p5: 0.4, p3: 3, mix: 0.42 }); s.room(0.25, 0.7, 0.4); s.vel([A.cut(f), 35]); return s.p; },
 /* ---- arithmetic */
 undertone: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.4); const a = s.o('saw', 0.5, 0.3), b = s.o('saw', 1 / 3, 0.22), c = s.o('saw', 0.25, 0.16); const f = s.flt('bp', 1000, 1, { par: 1, lvl: 1.4 }); s.amp(0.01, 0.8, 0.6, 0.12); s.lfo({ wav: 1, rate: 0.5, ltr: 1 }, [A.lvl(a), 60], [A.cut(f), 45]); s.lfo({ wav: 1, rate: 0.37, ltr: 1 }, [A.lvl(b), 70], [A.lvl(c), 60]); s.eq('hp', 60, 0); s.chorus(0.25, 0.1, 0.3); s.room(0.1, 0.25, 0.4); s.vel([A.cut(f), 30]); return s.p; },
 octaves: h => { const s = kit(h), A = s.A; [0.5, 1, 2, 4, 8].forEach((r, i) => s.o('sin', r, [0.4, 0.45, 0.35, 0.22, 0.1][i], { fine: [0, 0, 3, -4, 5][i] })); const n = s.o('pink', 1, 0.15); s.amp(0.001, 0.9, 0.15, 0.4); s.fall(0.02, n); s.lfo({ wav: 0, rate: 0.9, ltr: 1 }, [A.lvl(2), 60]); s.lfo({ wav: 0, rate: 1.3, ltr: 1 }, [A.lvl(3), 60], [A.lvl(4), 60]); s.fx('grain', { p1: 0.3, p2: 0.6, p3: 0.5, p4: 0.4, p5: 0, p6: 0.3, p7: 0.9, p8: 0.3, mix: 0.4 }); s.room(0.12, 0.4, 0.3); s.vel([A.lvl(3), 35]); return s.p; },
 aliased: h => { const s = kit(h), A = s.A; s.o('sin', 2, 0.6); s.o('sin', 1, 0.4); s.amp(0.001, 0.7, 0, 0.3); s.sat('crush', 0.05, 0.6, h.r(0.52, 0.6)); s.eq('lp', 9000, 0); s.fx('dly', { p1: 0.13, p2: 0.45, p3: 2, p5: 0.1, mix: 0.24 }); s.room(0.14, 0.4, 0.3); s.vel([A.amp, 20]); return s.p; },
 cartoon: h => { const s = kit(h), A = s.A; const a = wt(s, 'vgame', 'c604', 0.6, 1, { posa: 0.5, posb: 0.4, mrph: 0.5, fold: 0.15 }); s.o('tri', 0.5, 0.3); const f = s.flt('trip', 700, 4, { par: 1, lvl: 1.6, spr: 0.4 }); s.amp(0.001, 0.45, 0.2, 0.08); s.env(0.001, 0.15, 0, 0.1, 0, [A.spr(f), 80], [A.wt(a, 'mrph'), 60]); s.side(0.2, 9); s.room(0.08, 0.2, 0.4); s.vel([A.spr(f), 40]); return s.p; },
 quint: h => { const s = kit(h), A = s.A; const a = wt(s, 'fifths', 'fifths', 0.5, 1, { posa: 0.35 }); s.o('sin', 0.5, 0.3); s.o('sin', 3, 0.16, { fine: 2 }); s.o('sin', 5.04, 0.08); s.amp(0.02, 1, 0.95, 0.25); s.lfo({ wav: 0, rate: 0.25, ltr: 1 }, [A.wt(a, 'posa'), 45]); s.fx('trm', { p1: 0.42, p2: 0.12, mix: 1 }); s.eq('lp', 4500, 0); s.side(0.3, 17); s.room(0.3, 0.8, 0.3); s.press([A.wt(a, 'posa'), 45]); return s.p; },
 /* ---- voices of no family */
 whistle: h => { const s = kit(h), A = s.A; s.o('sin', 2, 0.8); const n = s.o('pink', 1, 0.5); const f = s.flt('bp', 523.3, 5, { par: 1, lvl: 0.9 }); s.amp(0.05, 1, 0.85, 0.12); s.env(0.001, 0.07, 0, 0.05, 0, [A.pitch, -16]); s.key([A.cut(f), 71]); s.lfo({ wav: 0, rate: 5.8, ltr: 0 }, [A.pitch, 0.26]); s.echo(0.18, 0.35, 0.18); s.room(0.26, 0.55, 0.3); s.press([A.lvl(n), 35]); return s.p; },
 superpluck: h => { const s = kit(h), A = s.A; s.o('saw', 1, 0.5, { phm: 1 }); s.o('saw', 2, 0.18, { phm: 1 }); s.vox({ uni: 7, det: 0.22 }); const f = s.flt('lp', 500, 1, { pol: 1 }); s.amp(0.001, 0.7, 0, 0.35); s.env(0.001, 0.3, 0, 0.25, 0, [A.cut(f), 90]); s.eq('hp', 130, 0); s.fx('dly', { p1: 0.273, p2: 0.4, p3: 2, p5: 0.1, mix: 0.22 }); s.room(0.18, 0.5, 0.3); s.vel([A.cut(f), 40]); return s.p; },
 shawm: h => { const s = kit(h), A = s.A; wt(s, 'raw', 'raw', 0.55, 1, { posa: 0.6 }); s.o('saw', 1, 0.2, { fine: 4 }); s.flt('peq', 1150, 5); const f = s.flt('lp', 3300, 0.8); s.amp(0.018, 1, 0.9, 0.08); s.env(0.001, 0.09, 0, 0.05, 0, [A.pitch, -9]); s.lfo({ wav: 0, rate: 6.2, ltr: 0 }, [A.pitch, 0.2]); s.eq('hp', 240, 0); s.side(0.2, 8); s.room(0.14, 0.4, 0.4); s.vel([A.cut(f), 25]); return s.p; },
 pearl: h => { const s = kit(h), A = s.A; s.o('mtl', 1, 0.45); s.o('sin', 1, 0.45); const f = s.flt('ntc', 1200, 0.6), g = s.flt('lp', 3400, 0.7); s.amp(0.006, 1.8, 0.2, 0.6); s.lfo({ wav: 0, rate: 0.7, ltr: 1 }, [A.cut(f), 65]); s.fx('pha', { p1: 0.12, p2: 0.4, p3: 0.8, mix: 0.4 }); s.room(0.22, 0.5, 0.3); s.vel([A.lvl(0), 40]); return s.p; },
 wah: h => { const s = kit(h), A = s.A; s.o('sqr', 1, 0.4, { pw: 0.22 }); s.o('saw', 1, 0.3, { fine: 3 }); const f = s.flt('bp', 380, 4, { par: 1, lvl: 2 }); s.flt('lp', 350, 0.8, { par: 1, lvl: 0.7 }); s.amp(0.001, 0.6, 0.35, 0.06); s.env(0.09, 0.2, 0.15, 0.1, 0, [A.cut(f), 72]); s.warm(0.08, 0.85); s.side(0.22, 10); s.room(0.08, 0.2, 0.4); s.vel([A.cut(f), 50]); return s.p; },
 icicles: h => { const s = kit(h), A = s.A; s.o('sin', 4, 0.4); const a = s.o('sin', 11.04, 0.2), b = s.o('sin', 1, 0.25), n = s.o('blue', 1, 0.3); s.amp(0.001, 0.5, 0, 0.5); s.fall(0.15, a); s.fall(0.03, n); s.fx('grain', { p1: 0.12, p2: 0.7, p3: 0.75, p4: 0.75, p5: 0.5, p6: 0.9, p7: 1, p8: 0.6, mix: 0.4 }); s.room(0.3, 0.7, 0.1); s.vel([A.lvl(a), 30]); return s.p; },
};
/* five new parts, so the phrase is not what makes them alike */
const L = LAB.lines;
L['ownk-run'] = [60, 63, 67, 70, 72, 70, 67, 63, 58, 62, 65, 69, 74, 69, 65, 62].map((m, i) => [i * 0.5, 0.45, m, i % 4 ? 0.6 : 0.95]);
L['ownk-dub'] = [[0.5, 0.3, 48], [0.5, 0.3, 55], [0.5, 0.3, 63], [2.75, 0.3, 48], [2.75, 0.3, 55], [2.75, 0.3, 63], [4.5, 0.3, 46], [4.5, 0.3, 53], [4.5, 0.3, 62], [6.75, 0.6, 46], [6.75, 0.6, 53], [6.75, 0.6, 62]].map((e, i) => [...e, i % 6 < 3 ? 0.95 : 0.65]);
L['ownk-sing'] = [[0, 1.4, 60, 0.8], [1.5, 0.4, 62, 0.6], [2, 1.8, 65, 0.95], [4, 0.9, 63, 0.75], [5, 0.9, 60, 0.7], [6, 1.9, 58, 0.9], [0, 3.8, 48, 0.5], [4, 3.8, 46, 0.5]];
L['ownk-knock'] = [[0, 0.3, 48, 1], [0.75, 0.2, 60, 0.6], [1.25, 0.2, 55, 0.7], [1.5, 0.3, 58, 0.9], [2.5, 0.2, 60, 0.7], [3, 0.3, 63, 0.95], [3.5, 0.2, 55, 0.5], [4, 0.3, 46, 1], [4.75, 0.2, 58, 0.6], [5.25, 0.2, 53, 0.7], [5.5, 0.3, 62, 0.9], [6.5, 0.2, 58, 0.7], [7, 0.3, 65, 0.95], [7.5, 0.2, 53, 0.5]];
L['ownk-hymn'] = [[0, 1.9, 48, 0.8], [0, 1.9, 60, 0.7], [0, 1.9, 63, 0.7], [0, 1.9, 67, 0.8], [2, 1.9, 46, 0.8], [2, 1.9, 58, 0.7], [2, 1.9, 62, 0.7], [2, 1.9, 65, 0.8], [4, 1.9, 44, 0.85], [4, 1.9, 60, 0.7], [4, 1.9, 63, 0.7], [4, 1.9, 68, 0.85], [6, 1.9, 43, 0.8], [6, 1.9, 59, 0.7], [6, 1.9, 62, 0.7], [6, 1.9, 67, 0.75]];
const own = { congas: 'knock', cowbells: 'dub', handbell: 'run', singer: 'hymn', steelstring: 'run', tabla: 'knock', gongs: 'glass', toms: 'knock', triangle: 'run', shaken: 'dust', bloom: 'hymn', unfold: 'hymn', split: 'clav', picking: 'sing', steel: 'sing', ebow: 'sing', rubber: 'knock', flageolet: 'run', spring: 'house', telephone: 'dust', dealt: 'glass', dubchord: 'dub', undertone: 'suitcase', octaves: 'felt', aliased: 'run', cartoon: 'clav', quint: 'hymn', whistle: 'sing', superpluck: 'run', shawm: 'sing', pearl: 'suitcase', wah: 'clav', icicles: 'glass' };
for (const k in { ...LAB.keys4, ...own }) { if (!own[k] || !LAB.keys4[k] || !L['ownk-' + own[k]]) throw new Error('no part for ' + k); L['ownk4-' + k] = L['ownk-' + own[k]]; }
/* the recordings a set of patches needs, in memory before the first note */
LAB.wait = async ds => { const fs = [...new Set(ds.flatMap(d => (d.osc || []).filter(o => o.smp).map(o => o.smp.f)))]; for (let t = 0; t < 150; t++) { if (fs.every(f => POOLBYF.get(smpPath(f)))) return; await LAB.sleep(100); } throw new Error('never loaded: ' + fs.filter(f => !POOLBYF.get(smpPath(f)))); };
})();

/* KEYS, ROUND 5 (Gad on round 4, 29 of 33 kept: "good run! i espesially like the more complex ones you should do more").
   COMPLEX HERE MEANS: three layers or more, made in different ways, that take turns. Something strikes, something else answers, a third
   thing moves while you hold. Every one has at least one part that is not there yet at the start of the note, or changes under your hand.
   Not more effects on one tone. Killed so far and kept away from: murk, clang, gated chops, tremolo picking, slides. */
(() => {
const kit = LAB.kit, one = 'oneshots/', BELL = 'bell.mp3', VOW = 'vowel.mp3', WOOD = one + 'wood/mrk2-wood-01.flac', TRI = one + 'perc/dr5-perc-12.flac', CON = one + 'conga/tr8-conga-04.flac', SHK = one + 'acoustic/orch/shaker.flac', COW = one + 'cowbell/tr8-cowbell-02.flac';
const smp = (s, file, hz, oct, amt, x = {}) => { const i = s.o('smp', 130.813 / hz * oct, amt, { lps: 1, sst: 0, sen: 1, ...x }); s.p.osc[i].smp = { f: file }; return i; };
const sing = (s, amt, fine = 0, oct = 1) => smp(s, VOW, 110, oct, amt, { lps: 0, sst: 0.3, sen: 0.7, fine });
const wt = (s, a, b, amt, rat = 1, x = {}) => { const i = s.o('wt', rat, amt, { posa: 0.3, posb: 0.3, mrph: 0, fold: 0, ...x }); Object.assign(s.p.osc[i], { wta: WTNAMES.indexOf(a), wtb: WTNAMES.indexOf(b) }); return i; };
const rise = (s, a, su, ...i) => s.env(a, 1.2, su, 0.4, 0, ...i.map(k => [s.A.lvl(k), 100]));
LAB.keys5 = {
 /* piano that becomes strings */
 turning: h => { const s = kit(h), A = s.A; const c = s.o('sin', 1, 0.6), b = s.o('sin', 2.003, 0.35), d = s.o('sin', 3.01, 0.2), n = s.o('brwn', 1, 0.6), v = s.o('saw', 1, 0.3, { phm: 1, fine: -6 }), w = s.o('saw', 4, 0.3, { phm: 1, fine: 8 }); const f = s.flt('lp', 4500, 0.7); s.amp(0.001, 2.5, 0.75, 0.6); s.fall(1.2, c, b); s.fall(0.6, d); s.fall(0.04, n); rise(s, 0.35, 0.9, v, w); s.eq('hsh', 3000, 5); s.chorus(0.5, 0.5, 0.35); s.room(0.2, 0.6, 0.35); s.vel([A.lvl(d), 30], [A.cut(f), 25]); s.press([A.cut(f), 45]); return s.p; },
 /* bell, then the choir it woke */
 vespers: h => { const s = kit(h), A = s.A; const u = s.o('sin', 0.5, 0.25), b = smp(s, BELL, 440, 2, 0.55), v = sing(s, 0.55, -7), w = sing(s, 0.4, 9, 2); s.amp(0.001, 2.5, 0.8, 0.8); s.fall(1.8, b); rise(s, 0.3, 0.9, v); rise(s, 0.55, 0.8, w); s.eq('hp', 90, 0); s.eq('lp', 5000, 0); s.chorus(0.3, 0.07, 0.4); s.room(0.3, 0.8, 0.3); s.vel([A.lvl(b), 30]); s.press([A.lvl(w), 40]); return s.p; },
 /* a clock: tick, a tone that hops between partials, a pad behind it */
 clockwork: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.4); const p = s.o('sin', 4, 0.3), q = s.o('sin', 6, 0.18), k = smp(s, WOOD, 929.6, 8, 0.4), t = s.o('tri', 2, 0.14, { fine: 5 }); s.amp(0.001, 1.6, 0.5, 0.4); s.lfo({ wav: 4, rate: 8, ltr: 0 }, [A.rat(p), 45], [A.lvl(q), 70]); s.lfo({ wav: 3, rate: 8, ltr: 0 }, [A.lvl(p), 60]); rise(s, 0.4, 0.9, t); s.fx('dly', { p1: 0.13, p2: 0.4, p3: 2, p5: 0.1, mix: 0.2 }); s.side(0.25, 13); s.room(0.18, 0.5, 0.3); s.vel([A.lvl(k), 35], [A.lvl(p), 30]); return s.p; },
 /* glass struck, and it says something */
 oracle: h => { const s = kit(h), A = s.A; const g = wt(s, 'glass', 'vox', 0.55, 1, { posa: 0.5, posb: 0.4, mrph: 0.1 }), a = s.o('saw', 1, 0.3, { fine: 5 }); s.o('sin', 1, 0.3); const n = s.o('nse', 1, 0.15); const f = s.flt('vowl', 560, 4, { par: 1, lvl: 1.8, spr: 0.1 }); s.flt('hp', 1800, 0.7, { par: 1, lvl: 0.7 }); s.amp(0.001, 1.8, 0.45, 0.4); s.fall(0.015, n); rise(s, 0.18, 0.8, a); s.env(0.35, 1, 0.5, 0.4, 0, [A.wt(g, 'mrph'), 90], [A.spr(f), 85]); s.chorus(0.3, 0.1, 0.4); s.room(0.2, 0.5, 0.3); s.vel([A.spr(f), 30]); s.press([A.spr(f), 50]); return s.p; },
 /* high partials first, the note itself arrives last */
 descent: h => { const s = kit(h), A = s.A; const o = [8, 6, 5, 4, 3, 2, 1].map((r, i) => s.o('sin', r, [0.2, 0.2, 0.2, 0.24, 0.28, 0.35, 0.6][i], { fine: [3, -4, 2, -2, 3, -1, 0][i] })); s.o('sin', 0.5, 0.25); s.amp(0.001, 2.2, 0.8, 0.6); s.fall(0.35, o[0], o[1]); s.env(0.07, 0.4, 0, 0.3, 0, [A.lvl(o[2]), 100], [A.lvl(o[3]), 100]); s.env(0.16, 0.6, 0.1, 0.3, 0, [A.lvl(o[4]), 100], [A.lvl(o[5]), 100]); rise(s, 0.24, 0.95, o[6]); s.fx('dly', { p1: 0.09, p2: 0.45, p3: 2, p5: 0.2, mix: 0.2 }); s.side(0.28, 16); s.room(0.22, 0.6, 0.25); return s.p; },
 /* forty bees agree on a note */
 swarm: h => { const s = kit(h), A = s.A; const r = [1.09, 0.93, 1.05, 0.96, 1].map((x, i) => s.o('saw', x, 0.26, { phm: 1 })); s.o('sin', 1, 0.4); const n = s.o('blue', 1, 0.08); const f = s.flt('lp', 1100, 1.1, { pol: 1 }); s.amp(0.01, 1.4, 0.7, 0.35); s.env(0.001, 0.4, 0, 0.1, 0, [A.lvl(r[0]), 100], [A.lvl(r[1]), 100], [A.lvl(r[2]), 100], [A.lvl(r[3]), 100]); s.env(0.001, 0.5, 0.2, 0.2, 0, [A.cut(f), 60]); s.fall(0.2, n); s.lfo({ wav: 5, rate: 5, ltr: 1 }, [A.pitch, 0.12]); s.side(0.35, 14); s.room(0.16, 0.45, 0.35); s.vel([A.cut(f), 35]); s.press([A.cut(f), 40]); return s.p; },
 /* folded sine, wooden gate, spring tank, and a slow second voice a twelfth up */
 origami: h => { const s = kit(h), A = s.A; const a = wt(s, 'basic', 'basic', 0.7, 1, { posa: 0, posb: 0, fold: 0.5 }), b = s.o('tri', 3, 0.22, { fine: 4 }), k = smp(s, WOOD, 929.6, 4, 0.35); const f = s.flt('lp', 420, 0.9, { pol: 1 }); s.amp(0.001, 1.8, 0.3, 0.4); s.env(0.001, 0.35, 0.05, 0.3, 20, [A.cut(f), 82], [A.wt(a, 'fold'), 50]); s.env(0.2, 0.8, 0.2, 0.4, 0, [A.lvl(b), 100]); s.lfo({ wav: 0, rate: 3.1, ltr: 0 }, [A.wt(a, 'fold'), 40]); s.key([A.cut(f), 50]); s.room(0.24, 0.45, 0.35, 2); s.side(0.28, 11); s.vel([A.cut(f), 40], [A.lvl(k), 35]); return s.p; },
 /* the fairground: reeds, a music box, a pulse wave, all on one tired motor */
 carousel: h => { const s = kit(h), A = s.A; const r = [-9, 9].map(f => s.o('sqr', 1, 0.24, { fine: f, phm: 1, pw: 0.2 })), a = s.o('sin', 4, 0.6), b = s.o('sin', 12.54, 0.4), t = s.o('sin', 7.1, 0.3), n = s.o('pink', 1, 0.25); const f = s.flt('hp', 420, 0.8); s.amp(0.001, 1.6, 0.7, 0.2); rise(s, 0.09, 0.9, ...r); s.fall(0.6, a); s.fall(0.5, b, t); s.fall(0.02, n); s.lfo({ wav: 0, rate: 1.1, ltr: 1 }, [A.pitch, 0.22], [s.PAN, 40]); s.fx('tape', { p1: 0.1, p2: 0.35, mix: 1 }); s.eq('hp', 120, 0); s.side(0.3, 12); s.room(0.14, 0.4, 0.4); s.vel([A.lvl(a), 30]); return s.p; },
 /* conga skin, talking saw behind it, shaker on every note */
 village: h => { const s = kit(h), A = s.A; const a = s.o('saw', 1, 0.35), u = s.o('sin', 1, 0.3), c = smp(s, CON, 205.4, 1, 0.7), k = smp(s, SHK, 130.8, 1, 0.3); const f = s.flt('vowl', 500, 2.4, { par: 1, lvl: 1.1, spr: 0.3 }); s.flt('lp', 700, 0.7, { par: 1, lvl: 0.9 }); s.flt('hp', 3000, 0.7, { par: 1, lvl: 0.6 }); s.amp(0.001, 0.9, 0.35, 0.15); s.env(0.05, 0.35, 0.1, 0.2, 0, [A.lvl(a), 100], [A.spr(f), 75]); s.side(0.25, 14); s.room(0.14, 0.35, 0.35); s.vel([A.spr(f), 45], [A.lvl(k), 35]); return s.p; },
 /* two hands inside one key: three against four */
 interlock: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.35); const a = s.o('sqr', 2, 0.4, { pw: 0.12 }), b = s.o('sqr', 3, 0.35, { fine: 3, pw: 0.3 }), c = wt(s, 'gap', 'gap', 0.25, 4, { posa: 0.4 }); s.amp(0.001, 2, 0.7, 0.35); s.lfo({ wav: 3, rate: 6, ltr: 0 }, [A.lvl(a), 85]); s.lfo({ wav: 3, rate: 8, ltr: 0 }, [A.lvl(b), 85]); s.lfo({ wav: 3, rate: 4, ltr: 0 }, [A.lvl(c), 85]); s.lfo({ wav: 0, rate: 0.5, ltr: 1 }, [s.PAN, 35]); s.fx('dly', { p1: 0.12, p2: 0.55, p3: 2, p5: 0, mix: 0.3 }); s.eq('lp', 5500, 0); s.side(0.3, 12); s.room(0.2, 0.5, 0.3); s.vel([A.lvl(b), 30]); s.press([A.lvl(c), 40]); return s.p; },
 /* the sea: noise in a tuned pipe swells and draws back under a small bell */
 tide: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.35); const n = s.o('pink', 1, 0.8), t = s.o('sin', 5.4, 0.18), u = s.o('sin', 2.76, 0.12); const f = s.flt('comb', 523.3, 26, { par: 1, lvl: 2, spr: 0.5 }); s.flt('lp', 2600, 0.7, { par: 1, lvl: 0.6 }); s.amp(0.001, 3, 0.85, 0.9); s.fall(0.7, t); s.fall(1.2, u); s.lfo({ wav: 0, rate: 0.55, ltr: 0, ph: 180 }, [A.lvl(n), 80], [s.PAN, 45]); s.key([A.cut(f), 71]); s.lfo({ wav: 0, rate: 0.21, ltr: 1 }, [A.spr(f), 30]); s.side(0.3, 17); s.room(0.28, 0.75, 0.25); s.vel([A.lvl(t), 30]); return s.p; },
 /* casio resonance falling, an octave halo climbing out of it */
 hologram: h => { const s = kit(h), A = s.A; const c = s.o('sin', 1, 0.6), m = s.o('saw', 1, 0.4, { mode: 4, dst: c }), k = s.o('sin', 7, 0.3, { mode: 4, dst: c }), g = wt(s, 'glass', 'glass', 0.25, 2, { posa: 0.6 }); s.o('sin', 0.5, 0.2); s.amp(0.001, 1.8, 0.4, 0.6); s.env(0.001, 0.7, 0.1, 0.3, 0, [A.lvl(m), 100], [A.lvl(k), 100]); rise(s, 0.35, 0.8, g); s.lfo({ wav: 0, rate: 0.6, ltr: 1 }, [A.rat(k), 18]); s.eq('hp', 45, 0); s.fx('grain', { p1: 0.42, p2: 0.55, p3: 0.75, p4: 0.5, p5: 0.5, p6: 0.4, p7: 0.8, p8: 0.5, mix: 0.36 }); s.room(0.22, 0.65, 0.3); s.vel([A.lvl(m), 45]); return s.p; },
 /* brass that swells, singers inside the brass */
 fanfare: h => { const s = kit(h), A = s.A; const a = wt(s, 'brass', 'vox', 0.45, 1, { posa: 0.2, posb: 0.5, phm: 1 }), b = wt(s, 'brass', 'vox', 0.4, 1, { posa: 0.25, posb: 0.4, phm: 1, fine: 9 }), v = sing(s, 0.4, 0, 2), u = s.o('sin', 0.5, 0.25); const f = s.flt('lp', 650, 1, { pol: 1 }); s.amp(0.015, 1.5, 0.85, 0.3); s.env(0.18, 0.9, 0.6, 0.3, 0, [A.cut(f), 72], [A.wt(a, 'posa'), 55], [A.wt(b, 'mrph'), 70]); rise(s, 0.4, 0.9, v); s.env(0.001, 0.07, 0, 0.05, 0, [A.pitch, -9]); s.eq('hp', 70, 0); s.side(0.32, 15); s.room(0.22, 0.6, 0.35); s.vel([A.cut(f), 40]); s.press([A.wt(a, 'mrph'), 55]); return s.p; },
 /* cricket field at night: fast little beats up high, a marimba underneath */
 crickets: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.6); const a = s.o('sin', 4, 0.25), b = s.o('sin', 10, 0.1), q = s.o('sin', 8, 0.12), r = s.o('sin', 12, 0.09, { fine: 9 }), n = s.o('dust', 1, 0.3), k = s.o('brwn', 1, 0.6); s.amp(0.001, 1.8, 0.25, 0.7); s.fall(0.35, a); s.fall(0.09, b); s.fall(0.03, k); s.lfo({ wav: 3, rate: 23, ltr: 0 }, [A.lvl(q), 90]); s.lfo({ wav: 3, rate: 31, ltr: 0 }, [A.lvl(r), 90]); s.lfo({ wav: 0, rate: 1.3, ltr: 1 }, [A.lvl(q), 60], [A.lvl(r), 60], [s.PAN, 50]); s.side(0.3, 16); s.room(0.22, 0.55, 0.25); s.vel([A.lvl(a), 30]); return s.p; },
 /* a resonant dot running about over a still pad */
 firefly: h => { const s = kit(h), A = s.A; const a = s.o('saw', 1, 0.35, { phm: 1 }), b = s.o('sqr', 1, 0.25, { phm: 1, pw: 0.35, fine: 6 }); s.o('sin', 1, 0.35); const f = s.flt('bp', 1400, 14, { par: 1, lvl: 2 }); s.flt('lp', 420, 0.7, { par: 1, lvl: 1, pol: 1 }); s.amp(0.01, 2, 0.75, 0.6); s.lfo({ wav: 4, rate: 6, ltr: 0 }, [A.cut(f), 68]); s.lfo({ wav: 1, rate: 0.4, ltr: 1 }, [A.pw(b), 50]); s.fx('dly', { p1: 0.18, p2: 0.5, p3: 2, p5: 0.2, mix: 0.25 }); s.chorus(0.3, 0.1, 0.35); s.room(0.18, 0.5, 0.3); s.vel([A.cut(f), 30]); s.press([A.cut(f), 40]); return s.p; },
 /* a note that is answered: itself, then a fifth above, then the octave */
 answer: h => { const s = kit(h), A = s.A; const c = s.o('tri', 1, 0.6), a = s.o('tri', 1.5, 0.45), b = s.o('tri', 2, 0.45), d = s.o('sin', 6, 0.12), n = s.o('pink', 1, 0.3); s.amp(0.001, 2.4, 0.5, 0.6); s.fall(0.9, c); s.env(0.19, 0.5, 0, 0.4, 60, [A.lvl(a), 100]); s.env(0.4, 0.7, 0.15, 0.4, 60, [A.lvl(b), 100]); s.fall(0.2, d); s.fall(0.02, n); s.side(0.32, 14); s.fx('phase', { p1: 0.06, p2: 0.3, p3: 0.8, mix: 0.3 }); s.room(0.2, 0.55, 0.3); s.vel([A.lvl(d), 30]); return s.p; },
 /* music box on the radio between stations */
 lullaby: h => { const s = kit(h), A = s.A; s.o('sin', 2, 0.5); const a = s.o('sin', 12.54, 0.1), t = s.o('tri', 1, 0.2), z = s.o('nse', 1, 0.1), d = s.o('dust', 1, 0.35), w = s.o('sin', 7.9, 0.06); const f = s.flt('lp', 4200, 0.7); s.amp(0.001, 1.8, 0.35, 0.7); s.fall(0.25, a); rise(s, 0.25, 0.9, t); s.lfo({ wav: 5, rate: 1.7, ltr: 1 }, [A.lvl(z), 80], [A.pitch, 0.16]); s.lfo({ wav: 0, rate: 0.8, ltr: 1 }, [A.rat(w), 40]); s.fx('qual', { p3: 3, p1: 0.35, p2: 0.55, mix: 0.6 }); s.side(0.3, 15); s.room(0.22, 0.45, 0.35); s.vel([A.lvl(a), 30]); return s.p; },
 /* kettle: hiss runs up a pipe until it whistles, piano on the floor */
 kettle: h => { const s = kit(h), A = s.A; s.o('sin', 1, 0.5); const b = s.o('sin', 2.003, 0.3), n = s.o('pink', 1, 0.9), k = s.o('brwn', 1, 0.6), y = s.o('sin', 4, 0.14); const f = s.flt('bp', 520, 7, { par: 1, lvl: 1.6 }); s.flt('lp', 1100, 0.7, { par: 1, lvl: 1 }); s.amp(0.001, 2, 0.5, 0.5); s.fall(0.9, b); s.fall(0.04, k); s.env(0.35, 0.9, 0.4, 0.3, 0, [A.cut(f), 72]); s.env(0.4, 0.8, 0.3, 0.3, 0, [A.lvl(y), 100]); s.key([A.cut(f), 71]); s.lfo({ wav: 0, rate: 5.5, ltr: 0 }, [A.lvl(y), 40]); s.side(0.28, 13); s.room(0.2, 0.5, 0.3); s.vel([A.lvl(b), 30]); return s.p; },
 /* kalimba tine, and a choir table opening where the tine stops */
 seance: h => { const s = kit(h), A = s.A; const c = s.o('sin', 1, 0.6), p = s.o('sin', 5.4, 0.25), q = s.o('sin', 2.76, 0.1), k = s.o('brwn', 1, 0.7), v = wt(s, 'vox', 'grain', 0.4, 1, { posa: 0.2, posb: 0.4, phm: 1 }), w = wt(s, 'vox', 'grain', 0.3, 2, { posa: 0.3, posb: 0.3, phm: 1, fine: 8 }); s.amp(0.001, 2.2, 0.7, 0.7); s.fall(0.9, c); s.fall(0.3, p, q); s.fall(0.03, k); rise(s, 0.28, 0.9, v, w); s.lfo({ wav: 0, rate: 0.45, ltr: 0 }, [A.wt(v, 'mrph'), 75], [A.wt(w, 'posa'), 60]); s.flt('fmnt', 900, 2.5, { par: 1, lvl: 2, spr: 0.6 }); s.flt('lp', 500, 0.7, { par: 1, lvl: 0.9 }); s.eq('hp', 80, 0); s.fx('trm', { p1: 0.35, p2: 0.3, mix: 1 }); s.side(0.36, 16); s.room(0.26, 0.7, 0.3); s.vel([A.lvl(p), 32]); s.press([A.wt(v, 'posa'), 50]); return s.p; },
 /* koto hand, bowed harmonic taking over */
 longbow: h => { const s = kit(h), A = s.A; const c = s.o('tri', 1, 0.3), z = s.o('saw', 1, 0.3, { fine: 3 }), n = s.o('nse', 1, 0.3), a = s.o('sin', 3, 0.6), b = s.o('sin', 7, 0.4), g = s.o('pink', 1, 0.12); const f = s.flt('hp', 300, 0.9); s.amp(0.001, 2, 0.75, 0.35); s.fall(0.5, z); s.fall(0.012, n); s.env(0.5, 1, 0.9, 0.3, 0, [A.lvl(a), 100], [A.lvl(b), 100], [A.lvl(g), 100]); s.env(0.001, 0.06, 0, 0.05, 0, [A.pitch, 13]); s.lfo({ wav: 0, rate: 5.2, ltr: 0 }, [A.pitch, 0.18], [A.lvl(b), 40]); s.echo(0.27, 0.35, 0.16); s.eq('lp', 6000, 0); s.side(0.25, 12); s.room(0.18, 0.5, 0.35); s.vel([A.lvl(z), 35]); s.press([A.lvl(b), 45]); return s.p; },
 /* arcade choir: pulse, sung vowel, both through an old sampler */
 cabinet: h => { const s = kit(h), A = s.A; const a = s.o('sqr', 1, 0.3, { pw: 0.25 }), b = s.o('sqr', 2, 0.18, { pw: 0.125 }), v = sing(s, 0.5, 5), t = s.o('tri', 0.5, 0.3); s.amp(0.001, 1.5, 0.75, 0.12); s.fall(0.05, b); s.env(0.001, 0.4, 0.15, 0.2, 0, [A.lvl(a), 100]); rise(s, 0.12, 0.9, v); s.lfo({ wav: 2, rate: 12, ltr: 0 }, [A.pw(a), 45]); s.lfo({ wav: 0, rate: 5.6, ltr: 0 }, [A.pitch, 0.14]); s.sat('crush', 0.2, 0.45, 0.3); s.eq('lp', 6500, 0); s.eq('hp', 80, 0); s.side(0.28, 10); s.room(0.16, 0.4, 0.35); s.vel([A.lvl(b), 30]); return s.p; },
 /* porcelain: triangle, glass and grit, the shine turning in a slow phaser */
 porcelain: h => { const s = kit(h), A = s.A; const g = wt(s, 'glass', 'metal', 0.45, 1, { posa: 0.3, posb: 0.4 }); s.o('sin', 1, 0.35); const t = smp(s, TRI, 683, 4, 0.4), n = s.o('nse', 1, 0.2); s.amp(0.001, 1.6, 0.25, 0.7); s.fall(1, t); s.fall(0.01, n); s.env(0.001, 0.6, 0.1, 0.4, 0, [A.wt(g, 'posa'), 60]); s.lfo({ wav: 0, rate: 1.7, ltr: 0 }, [A.wt(g, 'mrph'), 65]); s.fx('pha', { p1: 0.05, p2: 0.55, p3: 0.9, mix: 0.4 }); s.fx('dly', { p1: 0.21, p2: 0.4, p3: 2, p5: 0.2, mix: 0.16 }); s.side(0.25, 9); s.room(0.2, 0.5, 0.25); s.vel([A.lvl(t), 30], [A.wt(g, 'posa'), 30]); return s.p; },
 /* rain on a tin roof that rings the chord, a warm pad indoors */
 shelter: h => { const s = kit(h), A = s.A; const a = s.o('saw', 1, 0.3, { phm: 1 }), b = s.o('saw', 1, 0.3, { phm: 1, fine: 9 }), d = s.o('dust', 1, 0.9), n = s.o('pink', 1, 0.35), u = s.o('sin', 0.5, 0.2); const f = s.flt('comb', 523.3, 34, { par: 1, lvl: 2, spr: 0.55 }), g = s.flt('lp', 460, 0.8, { par: 1, lvl: 1.1, pol: 1 }); s.amp(0.001, 3, 0.85, 0.8); rise(s, 0.3, 0.9, a, b); s.fall(0.03, n); s.key([A.cut(f), 71]); s.lfo({ wav: 0, rate: 0.3, ltr: 1 }, [A.cut(g), 35]); s.chorus(0.35, 0.08, 0.45); s.fx('dly', { p1: 0.09, p2: 0.4, p3: 2, p5: 0.2, mix: 0.2 }); s.room(0.22, 0.65, 0.3); s.vel([A.lvl(n), 35]); s.press([A.cut(g), 50]); return s.p; },
 /* hits soft: breath and flute. Hits hard: teeth, brass and a cowbell */
 temper: h => { const s = kit(h), A = s.A; s.o('tri', 1, 0.45); const n = s.o('pink', 1, 0.2), b = wt(s, 'brass', 'grit', 0.35, 1, { posa: 0.5, posb: 0.4, fine: 4 }), c = smp(s, COW, 786.4, 4, 0.12), d = s.o('sin', 3, 0.1); const f = s.flt('lp', 900, 1.2, { pol: 1 }); s.amp(0.004, 1.4, 0.6, 0.2); s.vel([A.lvl(b), 85], [A.cut(f), 72], [A.lvl(c), 60], [A.wt(b, 'mrph'), 60]); s.env(0.001, 0.5, 0.25, 0.2, 0, [A.cut(f), 45]); s.lfo({ wav: 0, rate: 5, ltr: 0 }, [A.lvl(n), 40], [A.pitch, 0.1]); rise(s, 0.3, 0.8, d); s.side(0.3, 12); s.room(0.18, 0.45, 0.35); s.press([A.cut(f), 45]); return s.p; },
 /* scrambled: a pretty piano dealt out of order over its own drone */
 mosaic: h => { const s = kit(h), A = s.A; const a = wt(s, 'raw', 'chip', 0.6, 1, { posa: 0.45, posb: 0.4 }), b = s.o('sin', 4, 0.2), u = s.o('sqr', 4, 0.14, { pw: 0.2 }), t = s.o('sin', 1, 0.35); s.amp(0.001, 1.8, 0.45, 0.5); s.fall(0.25, b); s.env(0.001, 0.6, 0.2, 0.3, 0, [A.wt(a, 'posa'), 50]); s.lfo({ wav: 4, rate: 5.33, ltr: 0 }, [A.wt(a, 'mrph'), 75], [s.PAN, 40]); s.fx('buf', { p3: 3, p1: 0.1, mix: 0.65 }); s.fx('grain', { p1: 0.2, p2: 0.5, p3: 0.5, p4: 0.6, p5: 0.2, p6: 0.6, p7: 0.9, p8: 0.4, mix: 0.25 }); s.eq('lp', 5000, 0); s.side(0.25, 12); s.room(0.18, 0.5, 0.3); s.vel([A.lvl(b), 30]); return s.p; },
 /* a sine that grows teeth while you hold it, and loses them */
 lantern: h => { const s = kit(h), A = s.A; const c = s.o('sin', 1, 0.6), m = s.fm(2, 0.62, c), d = s.o('sin', 1, 0.35, { fine: 7 }), e = s.fm(5.01, 0.5, d), k = s.o('sin', 9, 0.14); s.amp(0.003, 2, 0.8, 0.4); s.env(0.6, 1.4, 0.35, 0.3, 0, [A.lvl(m), 100]); s.env(0.9, 1.4, 0.45, 0.3, 0, [A.lvl(e), 100]); s.fall(0.12, k); s.lfo({ wav: 0, rate: 3.3, ltr: 1 }, [A.lvl(m), 35], [A.lvl(e), 45]); s.chorus(0.35, 0.09, 0.4); s.side(0.25, 15); s.room(0.18, 0.55, 0.35); s.vel([A.lvl(k), 35], [A.lvl(m), 30]); s.press([A.lvl(e), 50]); return s.p; },
 /* pulled apart: dry in the middle, crushed at the left edge of time, wide pad after */
 receipt: h => { const s = kit(h), A = s.A; const a = s.o('sqr', 2, 0.35, { pw: 0.12 }), n = s.o('blue', 1, 0.35), v = wt(s, 'sym', 'organ', 0.4, 1, { posa: 0.4, posb: 0.4, phm: 1 }), u = s.o('sin', 1, 0.4); s.amp(0.001, 1.8, 0.6, 0.45); s.env(0.001, 0.09, 0, 0.05, 0, [A.lvl(a), 100], [A.lvl(n), 100]); rise(s, 0.2, 0.9, v); s.lfo({ wav: 0, rate: 0.7, ltr: 1 }, [A.wt(v, 'mrph'), 70]); s.sat('crush', 0.12, 0.35, 0.42); s.eq('lp', 7000, 0); s.fx('pha', { p1: 0.09, p2: 0.4, p3: 0.8, mix: 0.35 }); s.side(0.32, 18); s.room(0.18, 0.5, 0.3); s.vel([A.lvl(a), 40]); return s.p; },
 /* small birds over a harp */
 aviary: h => { const s = kit(h), A = s.A; const a = s.o('tri', 1, 0.5), w = s.o('sin', 9, 0.16), x = s.o('sin', 13, 0.1), n = s.o('pink', 1, 0.4), c = s.o('sin', 2, 0.25); s.amp(0.001, 2, 0.3, 0.7); s.fall(0.9, a, c); s.fall(0.02, n); s.lfo({ wav: 4, rate: 7, ltr: 0 }, [A.rat(w), 50], [A.lvl(x), 85]); s.lfo({ wav: 0, rate: 19, ltr: 0 }, [A.rat(x), 24]); s.env(0.15, 1.2, 0.2, 0.4, 0, [A.lvl(w), 100]); s.fx('dly', { p1: 0.16, p2: 0.5, p3: 2, p5: 0.3, mix: 0.24 }); s.side(0.25, 15); s.room(0.28, 0.65, 0.15); s.vel([A.lvl(c), 30]); return s.p; },
 /* a typewriter taking down a warm chord */
 typist: h => { const s = kit(h), A = s.A; const v = s.o('saw', 1, 0.35, { phm: 1 }), w = s.o('sqr', 1, 0.25, { phm: 1, pw: 0.4, fine: 8 }), n = s.o('pink', 1, 0.6), k = smp(s, one + 'clave/tr8-clave-02.flac', 1825.6, 8, 0.3), t = s.o('sin', 14, 0.14); const f = s.flt('lp', 620, 0.8, { par: 1, lvl: 1, pol: 1 }); s.flt('hp', 2500, 0.8, { par: 1, lvl: 0.7 }); s.amp(0.001, 2, 0.8, 0.3); s.lfo({ wav: 3, rate: 12, ltr: 0 }, [A.lvl(n), 92]); s.lfo({ wav: 4, rate: 12, ltr: 0 }, [A.lvl(t), 95], [s.PAN, 30]); s.env(0.001, 0.6, 0.35, 0.3, 0, [A.cut(f), 45]); s.chorus(0.3, 0.1, 0.4); s.eq('lp', 5500, 0); s.side(0.25, 9); s.room(0.14, 0.35, 0.35); s.vel([A.cut(f), 35]); return s.p; },
 /* six pure tones drifting across each other, never the same twice */
 borealis: h => { const s = kit(h), A = s.A; const o = [[1, 0], [1, 11], [2, -8], [3, 6], [4, -11], [6, 9]].map(([r, f], i) => s.o('sin', r, [0.5, 0.4, 0.35, 0.3, 0.25, 0.2][i], { fine: f })); const g = wt(s, 'glass', 'glass', 0.2, 2, { posa: 0.7, phm: 1 }); s.amp(0.06, 2, 0.9, 1); [[0.31, 2], [0.47, 3], [0.62, 4], [0.83, 5]].forEach(([r, i]) => s.lfo({ wav: 0, rate: r, ltr: 1 }, [A.lvl(o[i]), 85])); s.lfo({ wav: 1, rate: 0.26, ltr: 1 }, [s.PAN, 45], [A.lvl(g), 85]); s.fx('grain', { p1: 0.5, p2: 0.5, p3: 0.75, p4: 0.6, p5: 0.4, p6: 0.6, p7: 0.9, p8: 0.6, mix: 0.3 }); s.fx('pha', { p1: 0.03, p2: 0.5, p3: 1, mix: 0.3 }); s.room(0.28, 0.85, 0.25); return s.p; },
 /* drum, breath, then a reed crying above them */
 ritual: h => { const s = kit(h), A = s.A; const u = s.o('sin', 1, 0.25), r = wt(s, 'raw', 'raw', 0.45, 2, { posa: 0.55 }), n = s.o('pink', 1, 0.4), t = smp(s, one + 'tom/tr8-tom-08.flac', 135.3, 1, 0.7); const f = s.flt('bp', 1500, 1.3, { par: 1, lvl: 1.3 }); s.flt('lp', 420, 0.7, { par: 1, lvl: 1 }); s.amp(0.001, 2, 0.7, 0.3); s.env(0.07, 0.3, 0.06, 0.2, 0, [A.lvl(n), 100]); rise(s, 0.32, 0.9, r); s.lfo({ wav: 0, rate: 5.9, ltr: 0 }, [A.pitch, 0.2]); s.lfo({ wav: 5, rate: 1.2, ltr: 1 }, [A.cut(f), 40]); s.side(0.28, 13); s.room(0.26, 0.65, 0.35); s.vel([A.lvl(t), 30]); s.press([A.lvl(r), 40]); return s.p; },
 /* a pluck let out on a string: it wavers more the longer it flies */
 kite: h => { const s = kit(h), A = s.A; const c = s.o('sqr', 1, 0.35, { pw: 0.3 }), b = s.o('sin', 1, 0.4), a = s.o('tri', 4, 0.3, { fine: 5 }), m = s.fm(1, 0.5, a), n = s.o('nse', 1, 0.25); const f = s.flt('lp', 1500, 2.2, { pol: 1 }); s.amp(0.001, 2.2, 0.55, 0.5); s.fall(0.35, c); s.fall(0.012, n); s.env(0.5, 1, 0.9, 0.4, 0, [A.lvl(a), 100]); s.env(0.8, 1.5, 0.8, 0.3, 0, [A.lvl(m), 100]); s.lfo({ wav: 0, rate: 6.4, ltr: 0 }, [A.rat(a), 12], [A.lvl(a), 45]); s.env(0.001, 0.4, 0.2, 0.2, 0, [A.cut(f), 55]); s.fx('dly', { p1: 0.273, p2: 0.4, p3: 2, p5: 0.1, mix: 0.22 }); s.side(0.25, 12); s.room(0.18, 0.5, 0.3); s.vel([A.cut(f), 35]); return s.p; },
};
/* parts: the ones with a slow layer get notes long enough to hear it */
const own = { turning: 'sing', vespers: 'hymn', clockwork: 'glass', oracle: 'suitcase', descent: 'hymn', swarm: 'suitcase', origami: 'glass', carousel: 'dust', village: 'knock', interlock: 'hymn', tide: 'sing', hologram: 'glass', fanfare: 'sing', crickets: 'felt', firefly: 'hymn', answer: 'sing', lullaby: 'felt', kettle: 'sing', seance: 'felt', longbow: 'sing', cabinet: 'house', porcelain: 'run', shelter: 'hymn', temper: 'clav', mosaic: 'suitcase', lantern: 'hymn', receipt: 'dust', aviary: 'glass', typist: 'suitcase', borealis: 'hymn', ritual: 'sing', kite: 'felt' };
const L = LAB.lines; for (const k in { ...LAB.keys5, ...own }) { if (!own[k] || !LAB.keys5[k] || !L['ownk-' + own[k]]) throw new Error('no part for ' + k); L['ownk5-' + k] = L['ownk-' + own[k]]; }
})();

/* WHAT THE KEYS DICE ROLL. Every recipe Gad kept a sound from, none he killed, and no Rhodes (killed twice).
   Wildness picks the shelf: plain ones, the classics, the textures, the strange. A star counts twice.
   Most of these recipes were judged as ONE sound, so `vary` moves what is safe to move: levels, times, speeds, colour,
   effects. Never ratios, never a filter tuned to the key, never how a note starts: that is what he said yes to.
   TRIM is dB, from the judged rounds: a roll keeps your fader where it is, so a recipe has to arrive level by itself. */
LAB.TRIM = {"keys1.glass":3.5,"keys1.piano":-5.2,"keys1.celeste":-5.5,"keys1.felt":-8.4,"keys1.broken":-2.2,"keys1.rake":3.9,"keys1.voices":-4.6,"keys1.sixty":-1.7,"keys1.harmonium":-5.4,"keys1.clav":-0.4,"keys1.tongue":1.5,"keys1.tine":-6.3,"keys1.tonewheel":-3.6,"keys2.tape":-5.5,"keys2.broken":0.4,"keys2.upright":-7.3,"keys2.prepared":-3.1,"keys2.poly":-0.5,"keys2.marimba":1.7,"keys2.thumb":-0.3,"keys2.harp":0.5,"keys2.wurli":-1.5,"keys2.voices":-0.7,"keys2.handpan":-1.3,"keys2.toy":-0.1,"keys2.vibes":-3.4,"keys2.musicbox":-1.2,"keys2.house":-1.2,"keys2.clav":-2.7,"keys2.glass":-0.4,"keys2.pipes":-2.1,"keys2.combo":-3.9,"keys2.rake":1.6,"keys3.droplets":4.5,"keys3.quills":1,"keys3.tube":2.8,"keys3.static":-4.3,"keys3.folded":2.6,"keys3.musette":-7.2,"keys3.talk":-5.8,"keys3.halo":-2.5,"keys3.breath":-7.1,"keys3.brass":-4.9,"keys3.dulcimer":6.2,"keys3.stab":0.2,"keys3.palm":11.9,"keys3.casio":-4,"keys3.flutes":-4.4,"keys3.ensemble":6.3,"keys3.console":-0.1,"keys3.scatter":0.3,"keys3.shuffle":-5.2,"keys3.rain":5.4,"keys3.sampler":-2.1,"keys3.koto":-0.8,"keys3.seasick":-8.4,"keys4.bloom":3.6,"keys4.cartoon":1.9,"keys4.steelstring":4,"keys4.split":-7.4,"keys4.singer":-2.5,"keys4.quint":-5.2,"keys4.cowbells":5.6,"keys4.ebow":-10.1,"keys4.gongs":4.8,"keys4.dealt":3.4,"keys4.toms":0.2,"keys4.spring":11.4,"keys4.aliased":0.4,"keys4.pearl":0.3,"keys4.wah":4.2,"keys4.handbell":0.1,"keys4.triangle":4.6,"keys4.telephone":-1.5,"keys4.octaves":0.6,"keys4.whistle":-6.6,"keys4.flageolet":0.8,"keys4.unfold":-4.4,"keys4.tabla":11,"keys4.congas":2.1,"keys4.shaken":-2.2,"keys4.icicles":5.3,"keys4.rubber":-1.8,"keys4.shawm":-6.1,"keys4.superpluck":7.7,"keys5.fanfare":-3.8,"keys5.porcelain":4.2,"keys5.lantern":-4.9,"keys5.clockwork":-1.8,"keys5.vespers":1.1,"keys5.crickets":-2.9,"keys5.shelter":-5.7,"keys5.swarm":1.5,"keys5.origami":-1.5,"keys5.kettle":1.1,"keys5.oracle":-1.6,"keys5.descent":0.6,"keys5.answer":8.9,"keys5.borealis":-6.9,"keys5.cabinet":5.9,"keys5.village":3.4,"keys5.carousel":-4.2,"keys5.lullaby":-1.4,"keys5.seance":5.7,"keys5.receipt":5.4,"keys5.tide":0.3,"keys5.aviary":3.9,"keys5.temper":-5.7,"keys5.kite":-0.1,"keys5.ritual":1.9,"keys5.interlock":-5.8,"keys5.longbow":-1.5};
LAB.TIERS = [
  'keys2.upright keys1.piano keys1.felt keys1.felt keys1.celeste keys2.marimba keys2.vibes keys2.wurli keys2.tape keys2.clav keys1.tonewheel keys2.house keys2.thumb keys2.toy keys2.musicbox keys1.harmonium',
  'keys2.upright keys1.felt keys1.felt keys1.tongue keys1.tongue keys1.celeste keys2.marimba keys2.vibes keys2.wurli keys2.clav keys2.house keys2.thumb keys2.harp keys2.handpan keys2.poly keys2.voices keys2.combo keys2.glass keys2.pipes keys3.dulcimer keys3.koto keys3.casio keys3.musette keys3.brass keys3.halo keys3.flutes keys3.ensemble keys4.superpluck keys4.pearl keys4.wah keys4.steelstring keys4.handbell keys4.flageolet keys4.bloom keys5.village keys5.village keys5.temper keys5.temper keys5.vespers keys5.carousel keys5.lullaby keys5.fanfare keys5.kite',
  'keys1.tongue keys2.prepared keys2.broken keys2.rake keys3.quills keys3.tube keys3.folded keys3.talk keys3.breath keys3.stab keys3.palm keys3.console keys3.sampler keys3.seasick keys4.cartoon keys4.split keys4.singer keys4.quint keys4.cowbells keys4.ebow keys4.gongs keys4.toms keys4.spring keys4.octaves keys4.whistle keys4.unfold keys4.tabla keys4.congas keys4.icicles keys4.rubber keys4.shawm keys4.triangle keys5.village keys5.village keys5.temper keys5.temper keys5.porcelain keys5.clockwork keys5.shelter keys5.origami keys5.oracle keys5.answer keys5.borealis keys5.seance keys5.tide keys5.ritual keys5.interlock keys5.longbow keys5.cabinet',
  'keys2.prepared keys3.droplets keys3.static keys3.scatter keys3.shuffle keys3.rain keys3.talk keys3.sampler keys3.seasick keys4.dealt keys4.aliased keys4.telephone keys4.shaken keys4.cartoon keys4.spring keys4.unfold keys5.village keys5.temper keys5.lantern keys5.crickets keys5.swarm keys5.kettle keys5.descent keys5.receipt keys5.aviary keys5.interlock keys5.oracle keys5.origami'
].map(t => t.split(' '));
LAB.vary = (p, rnd, wild) => {
  const w = 0.5 + wild * 0.8, by = o => Math.pow(2, (rnd() * 2 - 1) * o * w), to = (v, a, b, d = 3) => +clamp(v, a, b).toFixed(d);
  const tuned = new Set(); p.mod.forEach(m => { if (m.src === 4) (m.routes || []).forEach(r => { if (r.addr && r.addr.rack === 'flt') tuned.add(r.addr.slot); }); });
  p.osc.forEach((o, i) => { if (o.amt > 0 && i) o.amt = to(o.amt * by(0.35), 0.03, 1); if (o.fine) o.fine = to(o.fine * by(0.6), -14, 14, 1); });
  p.flt.forEach((f, i) => { if (f.typ && !tuned.has(i)) f.frq = Math.round(clamp(f.frq * by(0.35), 80, 14000)); });
  p.mod.forEach(m => { if (m.src === 1) { m.d = to(m.d * by(0.5), 0.008, 6); m.r = to(m.r * by(0.4), 0.02, 2); if (m.a > 0.03) m.a = to(m.a * by(0.5), 0.02, 1.5); } if (m.src === 2 && !m.syn) m.rate = to(m.rate * by(0.4), 0.05, 40); });
  p.fx.forEach(f => { if (['verb', 'phase', 'pha', 'grain'].includes(XTYPES[f.typ])) f.mix = to(f.mix * by(0.5), 0.05, 0.5); });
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
