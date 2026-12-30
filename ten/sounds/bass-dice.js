/* THE BASS RECIPES THE DICE ROLL. Written by tools/pack_bass.js from lab/bass3.js, 4 and 5: edit those. */
window.TENBASS=(()=>{const LAB={lines:{}};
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
/* ROUND 3, THE CLASSICS. Gad on round 2: "better but still sounding cheap/basic. too wet often,
   not enough variations, ruff overall. maybe read a serum 2 guide".
   What was wrong, measured:
     ROUGH  the drive dial is k=1+25*p1, so 0.35 hits the curve ten times over. 22 to 32% distortion
            on a loud note, over sub and voice together, then `clip` compressing inside each cycle.
            Here drive is 0.02 to 0.12 and there is no clip.
     WET    every recipe ended in the same width, echo, plate. In the 19 basses of Gad's own Vital
            library the median reverb mix is 1%, delay and chorus 0. Here most are dry.
     BASIC  one sine held 80 to 98% of the sound. Those 19 use two or three oscillators into a
            filter that travels far. Here the BODY is the oscillators, and the sub only helps.
     SAME   ten recipes, one skeleton. Here every recipe is a different instrument, from published
            guides (Attack, MusicRadar, Sound On Sound, Syntorial, Roland, NI), with its own riff.
   NO DETAIL  an envelope on an oscillator's level only takes AWAY: the level in the slot is the peak.
            Round 2 wrote its picks and clicks at 0.02, so they peaked at 0.02 and nobody ever heard one.
   Cutoff envelopes: amt 100 is four octaves. The decay is 95% done at d. */
(() => {
const kit = h => {
  const s = h.make('bass'), A = s.A; let n = 0;
  return Object.assign(s, {
    o: (wav, rat, amt, x = {}) => { s.osc(n, wav, rat, amt, { phm: 0, ...x, dst: x.dst === undefined ? 0 : x.dst + 1 }); return n++; },
    /* the shaper clamps at 1, so trim on the way in and give it back on the way out */
    drive: (curve, d, tone = 0.9, mix = 1) => s.sat(curve, d, mix, tone, { p5: 0.28, p7: 0.6 }),
    amp: (a, d, su, r, crv = 0) => s.env(a, d, su, r, crv, [A.amp, 100]),
    chorus: (mix, ms, drift = 0.14) => { const i = s.fx('dly', { p1: ms / 1300, p2: 0, p3: 2, p5: 0.6, mix }); s.lfo({ wav: 1, rate: h.r(0.4, 0.8), ltr: 0 }, [A.fx(i, 'p1', 'time'), drift]); },
    room: (mix, size = 0.2) => s.fx('verb', { rv: 1, p1: size, p2: 0.6, p3: 0.7, mix }) });
};
LAB.bass3 = {
 /* HOUSE ORGAN (M1 Organ 2): a triangle, a sine a twelfth over it, a knock */
 organ: h => { const s = kit(h), A = s.A;
   s.o('tri', 0.5, 1); s.o('sin', 1, h.r(0.25, 0.5)); s.o('sin', 1.5, h.r(0.4, 0.7)); const t = s.o('sin', h.pick([3, 4]), h.r(0.15, 0.3)), k = s.o('sin', 6, h.r(0.2, 0.35));
   s.amp(0.001, h.r(0.3, 0.5), h.r(0.15, 0.35), 0.045); s.env(0.001, h.r(0.02, 0.04, 3), 0, 0.02, 0, [A.lvl(k), 100]); s.env(0.001, h.r(0.12, 0.25), 0.3, 0.05, 0, [A.lvl(t), h.r(50, 80, 0)]);
   s.drive('tube', h.r(0.03, 0.07), 0.7); s.vel([A.lvl(t), 25], [A.lvl(k), 20]); s.press([A.lvl(t), 40]); return s.p; },
 /* BASSLINE WARP: a modulator three octaves up that swells after the note starts, filter with it */
 warp: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 0.5, 1), m = s.o('sin', h.pick([1, 2, 3, 4]), h.r(0.3, 0.6), { mode: 1, dst: c }), f = s.flt('lp', h.R(160, 260), h.r(2, 4, 1), { pol: 1 });
   const a = h.r(0.05, 0.12), d = h.r(0.16, 0.3); s.amp(0.003, 0.6, h.r(0.7, 0.9), 0.05); s.env(a, d, h.r(0, 0.15), 0.08, 0, [A.lvl(m), h.r(88, 100, 0)], [A.cut(f), h.r(70, 95, 0)]);
   s.drive('tube', h.r(0.04, 0.09), 0.85); s.vel([A.cut(f), 25], [A.lvl(m), 25]); s.press([A.lvl(m), 50]); s.vox({ glide: h.r(0.03, 0.06), fmw: 1 }); return s.p; },
 /* GARAGE FM: sine bent by a sine, index gone in a fifth of a second, lazy slide */
 garage: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 0.5, 1), m = s.o('sin', h.pick([0.5, 1, 1]), h.r(0.4, 0.65), { mode: 1, dst: c }), v = s.o('sin', 1, h.r(0.2, 0.35)); const f = s.flt('lp', h.R(260, 420), 1, { pol: 1 });
   s.amp(0.002, h.r(0.5, 0.9), h.r(0.45, 0.7), 0.07); s.env(0.001, h.r(0.14, 0.3), 0, 0.08, 0, [A.lvl(m), h.r(75, 95, 0)], [A.cut(f), h.r(55, 80, 0)]);
   s.drive('tube', h.r(0.04, 0.08), 0.8); s.vel([A.lvl(m), 45], [A.cut(f), 25]); s.press([A.lvl(m), 45]); s.vox({ glide: h.r(0.05, 0.09), fmw: 1 }); return s.p; },
 /* SOLID FM (the 90s house and r&b one): same-pitch pairs, a hollow growl with a hard front */
 solid: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 0.5, 1), m = s.o('sin', 0.5, h.r(0.45, 0.65), { mode: 1, dst: c }), m2 = s.o('sin', h.pick([1, 0.5]), h.r(0.2, 0.4), { mode: 1, dst: m }), k = s.o('sin', h.pick([2, 3]), h.r(0.25, 0.4), { mode: 1, dst: c });
   s.amp(0.001, h.r(0.6, 1.1), h.r(0.35, 0.6), 0.06); s.env(0.001, h.r(0.25, 0.5), 0.1, 0.08, 20, [A.lvl(m), h.r(60, 80, 0)]); s.env(0.001, h.r(0.04, 0.08, 3), 0, 0.03, 0, [A.lvl(k), 100]);
   s.flt('lp', h.R(1600, 3200), 0.8); s.drive('soft', h.r(0.02, 0.05), 0.9); s.vel([A.lvl(m), 40], [A.lvl(k), 45], [A.lvl(m2), 20]); s.press([A.lvl(m), 50]); s.vox({ fmw: 1 }); return s.p; },
 /* SLAP FM: bright and struck, soft by the end. Gad kept this family twice */
 slap: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 0.5, 1), m = s.o('sin', h.pick([1, 1, 2]), h.r(0.45, 0.7), { mode: 1, dst: c }), t = s.o('sin', h.pick([2.5, 3.5, 4]), h.r(0.3, 0.5), { mode: 1, dst: c });
   s.amp(0.001, h.r(0.8, 1.6), 0, h.r(0.08, 0.14), h.r(0, 40, 0)); s.env(0.001, h.r(0.4, 0.9), 0, 0.1, h.r(0, 40, 0), [A.lvl(m), h.r(75, 92, 0)]); s.env(0.001, h.r(0.06, 0.16), 0, 0.05, 0, [A.lvl(t), 100]);
   s.fx('comp', { p1: 0.62, p2: 0.2, p3: 0.3, p4: 0.35, mix: 0.12 }); s.room(0.03, 0.15);
   s.vel([A.lvl(m), 45], [A.lvl(t), 55]); s.press([A.lvl(m), 45]); s.vox({ glide: 0.02, fmw: 1 }); return s.p; },
 /* ACID: one oscillator, no sub, resonance doing the talking, soft drive after */
 acid: h => { const s = kit(h), A = s.A, q = h.P(0.4);
   s.o(q ? 'sqr' : 'saw', 0.5, 0.8, { pw: 0.5 }); const f = s.flt('lp', h.R(150, 260), h.r(9, 15, 1), { pol: 1 });
   s.amp(0.002, 1.2, h.r(0.6, 0.85), 0.03); s.env(0.001, h.r(0.16, 0.34), h.r(0, 0.08), 0.08, h.r(0, 40, 0), [A.cut(f), h.r(58, 80, 0)]);
   s.drive(h.pick(['soft', 'tube']), h.r(0.06, 0.14), 0.88); s.vel([A.cut(f), h.r(40, 58, 0)]); s.key([A.cut(f), 25]); s.press([A.cut(f), 60]); s.vox({ glide: 0.055 }); return s.p; },
 /* MODEL D: a low saw, two squares an octave up pulling apart, a ladder nearly shut, 0.2s of decay */
 model: h => { const s = kit(h), A = s.A, d = h.r(6, 10, 0);
   s.o('saw', 0.5, 0.75); s.o('sqr', 1, h.r(0.3, 0.45), { fine: d }); s.o('sqr', h.pick([1, 0.5]), h.r(0.25, 0.4), { fine: -d }); const f = s.flt('lp', h.R(120, 190), h.r(2, 4, 1), { pol: 1 });
   s.amp(0.002, 1.2, h.r(0.75, 0.95), h.r(0.06, 0.1)); s.env(0.001, h.r(0.2, 0.42), h.r(0.08, 0.2), 0.1, h.r(0, 30, 0), [A.cut(f), h.r(68, 90, 0)]);
   s.drive('tube', h.r(0.03, 0.07), 0.9); s.vel([A.cut(f), 30]); s.key([A.cut(f), 25]); s.press([A.cut(f), 50]); s.vox({ glide: h.pick([0, 0.03]) }); return s.p; },
 /* JUNO: saw, breathing pulse, square under them, short filter, that chorus above 300Hz only */
 juno: h => { const s = kit(h), A = s.A;
   s.o('sqr', 0.5, h.r(0.55, 0.75)); s.o('saw', 1, h.r(0.4, 0.55)); const p = s.o('sqr', 1, h.r(0.3, 0.45), { pw: 0.35 }), f = s.flt('lp', h.R(200, 340), h.r(1.2, 2.4, 1), { pol: 1 });
   s.amp(0.002, 0.8, h.r(0.6, 0.85), 0.08); s.env(0.001, h.r(0.2, 0.4), h.r(0, 0.15), 0.1, 0, [A.cut(f), h.r(55, 75, 0)]); s.lfo({ wav: 1, rate: h.r(0.4, 1), ltr: 0 }, [A.pw(p), h.r(18, 30, 0)]);
   s.drive('soft', 0.02, 0.95); s.chorus(h.r(0.22, 0.32), h.r(8, 13)); s.vel([A.cut(f), 28]); s.press([A.cut(f), 45]); return s.p; },
 /* LOW-SLUNG 101: saw and a thin pulse, a looser 12dB filter, the hands do the talking */
 slung: h => { const s = kit(h), A = s.A;
   s.o('saw', 0.5, 0.7); const p = s.o('sqr', 0.5, h.r(0.45, 0.65), { pw: h.r(0.18, 0.28), fine: h.pick([-4, 4]) }), f = s.flt('lp', h.R(150, 260), h.r(4, 7, 1));
   s.amp(0.002, 1.5, 0.95, 0.09); s.env(0.002, h.r(0.3, 0.55), h.r(0.25, 0.4), 0.15, 0, [A.cut(f), h.r(45, 62, 0)]); s.lfo({ wav: 0, rate: h.r(0.2, 0.5), ltr: 0 }, [A.pw(p), h.r(10, 20, 0)]);
   s.drive('tube', h.r(0.05, 0.1), 0.85); s.vel([A.cut(f), h.r(45, 60, 0)]); s.press([A.cut(f), 50]); s.vox({ glide: h.r(0.04, 0.07) }); return s.p; },
 /* REESE: two saws beating, half shut, a notch wandering through them, a sine that holds still */
 reese: h => { const s = kit(h), A = s.A, d = h.r(11, 20, 0);
   s.o('sin', 0.5, h.r(0.5, 0.7)); s.o('saw', 0.5, 0.6, { fine: -d, phm: 1 }); s.o('saw', 0.5, 0.6, { fine: d, phm: 1 });
   const f = s.flt('lp', h.R(320, 620), h.r(1, 1.8, 1), { pol: 1 }), n = s.flt('ntc', h.R(420, 700), h.r(0.8, 1.5, 1));
   s.amp(0.006, 1, 0.95, h.r(0.1, 0.16)); s.lfo({ wav: 0, rate: h.r(0.1, 0.25), ltr: 0 }, [A.cut(n), h.r(18, 30, 0)], [A.cut(f), h.r(6, 14, 0)]);
   s.drive('tube', h.r(0.04, 0.08), 0.8); s.vel([A.cut(f), 25]); s.press([A.cut(f), 50]); s.vox({ glide: h.r(0.05, 0.09) }); return s.p; },
 /* DREAD (jungle): two squares phasing, and the filter opens backwards, into the note */
 dread: h => { const s = kit(h), A = s.A;
   s.o('sqr', 0.5, 0.7); s.o('sqr', 0.5, h.r(0.4, 0.6), { fine: h.r(9, 16, 0), phm: 1 }); const f = s.flt('lp', h.R(600, 1000), h.r(1.5, 3, 1), { pol: 1 });
   s.amp(0.003, 1.2, 0.9, 0.1); s.env(0.001, h.r(0.2, 0.45), 0, 0.1, h.r(-40, 0, 0), [A.cut(f), -h.r(45, 65, 0)]);
   s.drive('soft', h.r(0.04, 0.08), 0.8); s.vel([A.cut(f), 22]); s.press([A.cut(f), 40]); s.vox({ glide: h.r(0.05, 0.1) }); return s.p; },
 /* HOOVER, held low: pulse and saw, fast width, a scoop into the pitch */
 hoover: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.6); const p = s.o('sqr', 0.5, 0.5, { pw: 0.42 }); s.o('saw', 1, 0.42, { fine: 8 }); s.o('saw', 1, 0.36, { fine: -9, phm: 1 }); const f = s.flt('lp', h.R(420, 800), h.r(1.2, 2.2, 1), { pol: 1 });
   s.amp(0.006, 1, 0.9, 0.12); s.env(0.001, h.r(0.09, 0.18), 0, 0.05, 0, [A.pitch, -h.r(4, 8, 0)]); s.env(h.r(0.02, 0.06), 0.5, h.r(0.4, 0.6), 0.15, 0, [A.cut(f), h.r(25, 42, 0)]);
   s.lfo({ wav: 1, rate: h.r(2.2, 4.5), ltr: 0 }, [A.pw(p), h.r(30, 45, 0)]); s.drive('soft', 0.04, 0.85); s.chorus(h.r(0.18, 0.28), h.r(7, 12), 0.2); s.vel([A.cut(f), 25]); s.press([A.cut(f), 45]); s.vox({ glide: 0.05 }); return s.p; },
 /* FRENCH THUMP: the filter falls with the note itself, resonant, squeezed */
 thump: h => { const s = kit(h), A = s.A, d = h.r(0.32, 0.5);
   s.o('saw', 0.5, 0.7); s.o('sqr', 0.5, h.r(0.3, 0.5), { fine: 5 }); const f = s.flt('lp', h.R(75, 115), h.r(4, 7, 1));
   s.amp(0.001, d, 0, 0.07); s.env(0.001, d, 0, 0.07, h.r(0, 30, 0), [A.cut(f), h.r(85, 110, 0)]);
   s.drive('tube', h.r(0.04, 0.08), 0.85); s.fx('comp', { p1: 0.55, p2: 0.3, p3: 0.3, p4: 0.4, mix: 0.15 }); s.vel([A.cut(f), 20]); s.press([A.cut(f), 40]); return s.p; },
 /* ROLLING TECHNO: dark, round, a little push between the kicks */
 roll: h => { const s = kit(h), A = s.A;
   s.o('sqr', 0.5, 0.7); s.o('tri', 0.5, 0.5); const f = s.flt('lp', h.R(150, 260), h.r(2, 4.5, 1), { pol: 1 });
   s.amp(h.r(0.004, 0.012, 3), h.r(0.2, 0.4), h.r(0.3, 0.5), 0.06); s.env(h.r(0.02, 0.05), h.r(0.12, 0.25), 0.1, 0.08, 0, [A.cut(f), h.r(28, 45, 0)]); s.lfo({ wav: 5, rate: h.r(0.3, 0.8), ltr: 0 }, [A.cut(f), h.r(8, 16, 0)]);
   s.drive('soft', h.r(0.08, 0.16), 0.7); s.vel([A.cut(f), 35]); s.press([A.cut(f), 45]); return s.p; },
 /* 808: a long tuned sine, driven just enough to be heard on a phone */
 eight: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 1); s.amp(0.001, h.r(1.6, 2.8), 0, h.r(0.12, 0.22), h.r(-10, 40, 0)); s.env(0.001, h.r(0.03, 0.06, 3), 0, 0.03, 60, [A.pitch, h.r(26, 44, 0)]);
   s.drive(h.pick(['soft', 'tube']), h.r(0.08, 0.2), h.r(0.55, 0.75)); s.vel([A.pitch, 5]); s.press([A.pitch, 3]); s.vox({ glide: h.r(0.07, 0.13) }); return s.p; },
 /* NEURO GROWL: a table walked by a locked LFO through two moving peaks. The sub goes round it */
 growl: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.55); const v = s.o('wt', 0.5, 0.95, { wta: h.T(h.pick(['fm', 'raw', 'brass', 'snip'])), wtb: h.T(h.pick(['vox', 'gap', 'dist'])), posa: 0.1, posb: 0.3, mrph: 0.25, fold: 0 });
   s.flt('lp', 110, 0.8, { pol: 1, par: 1, lvl: 1 }); const f = s.flt(h.pick(['twin', 'fmnt', 'twin']), h.R(320, 560), h.r(1, 2.2, 1), { par: 1, lvl: h.r(1.1, 1.5), spr: h.r(0.3, 0.5) });
   s.amp(0.003, 1, 0.95, 0.07); s.lfo({ wav: h.pick([0, 1]), syn: 1, rdiv: h.pick([5, 6, 7]), ltr: 1 }, [A.wt(v, 'posa'), h.r(40, 70, 0)], [A.cut(f), h.r(20, 36, 0)]); s.env(h.r(0.1, 0.4), 0.8, 0.5, 0.1, 0, [A.wt(v, 'mrph'), h.r(30, 60, 0)]);
   s.drive('soft', h.r(0.05, 0.1), 0.85); s.vel([A.cut(f), 18]); s.press([A.wt(v, 'mrph'), 60]); s.vox({ glide: 0.05 }); return s.p; },
 /* RUBBER: kept twice in round 2, now without the fur and the echo */
 rubber: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, h.r(0.6, 0.8)); const v = s.o('sqr', 0.5, h.r(0.5, 0.7), { pw: h.r(0.2, 0.34) }), f = s.flt('lp', h.R(180, 320), h.r(2.5, 5, 1), { pol: 1 });
   s.amp(0.001, h.r(0.26, 0.46), h.r(0, 0.2), 0.07); s.env(0.001, h.r(0.1, 0.22), 0, 0.08, 20, [A.cut(f), h.r(65, 85, 0)]); s.lfo({ wav: 1, rate: h.r(0.3, 1), ltr: 0 }, [A.pw(v), h.r(14, 26, 0)]);
   s.drive('tube', h.r(0.03, 0.06), 0.9); s.chorus(h.r(0.1, 0.16), 9); s.vel([A.cut(f), 40]); s.press([A.cut(f), 45]); return s.p; },
 /* WORN TAPE: a long saw that drifts in pitch, warm, open, a bit of hiss in the note */
 worn: h => { const s = kit(h), A = s.A;
   s.o('saw', 0.5, 0.7, { fine: -3 }); s.o('saw', 0.5, 0.45, { fine: 4, phm: 1 }); s.o('sqr', 0.5, 0.35); s.o('pink', 1, 0.03); const f = s.flt('lp', h.R(500, 900), h.r(1.8, 3, 1), { pol: 1 });
   s.amp(0.004, 5, 0.7, h.r(0.18, 0.3)); s.env(0.002, h.r(0.7, 1.4), 0.3, 0.3, 0, [A.cut(f), h.r(22, 36, 0)]); s.lfo({ wav: 0, rate: h.r(0.75, 1.1), ltr: 0 }, [A.pitch, h.r(0.18, 0.3)]);
   s.drive('tube', h.r(0.03, 0.06), 0.62); s.vel([A.cut(f), 25]); s.key([A.cut(f), 25]); s.press([A.cut(f), 40]); s.vox({ glide: 0.03 }); return s.p; },
 /* TECH HOUSE: a square that says one short word on the offbeat */
 tech: h => { const s = kit(h), A = s.A;
   s.o('sqr', 0.5, 0.75); s.o('sin', 0.5, 0.45); const c = s.o('pink', 1, h.r(0.4, 0.7)), f = s.flt('lp', h.R(170, 300), h.r(3, 6, 1), { pol: 1 });
   s.amp(0.001, h.r(0.3, 0.5), h.r(0.3, 0.6), 0.04); s.env(0.001, h.r(0.07, 0.14), 0, 0.05, 0, [A.cut(f), h.r(72, 95, 0)]); s.env(0.001, 0.012, 0, 0.01, 0, [A.lvl(c), 100]);
   s.drive('soft', h.r(0.04, 0.09), 0.88); s.vel([A.cut(f), 38]); s.press([A.cut(f), 45]); return s.p; },
 /* SYNTHWAVE: two saws, long filter fall, full gate, straight eighths */
 wave: h => { const s = kit(h), A = s.A;
   s.o('saw', 0.5, 0.65, { fine: -5 }); s.o('saw', 0.5, 0.6, { fine: 6 }); s.o('sqr', 0.5, h.r(0.3, 0.45)); const f = s.flt('lp', h.R(170, 280), h.r(1, 2, 1), { pol: 1 });
   s.amp(0.001, 1, 0.9, 0.05); s.env(0.001, h.r(0.3, 0.6), 0, 0.08, 0, [A.cut(f), h.r(62, 82, 0)]);
   s.drive('tube', h.r(0.02, 0.05), 0.92); s.vel([A.cut(f), 28]); s.key([A.cut(f), 25]); s.press([A.cut(f), 45]); return s.p; },
};
/* its own riff, two bars: beat,length,midi,velocity. Notes that overlap slide */
const L = t => t.trim().split(/\s+/).map(x => x.split(',').map(Number)), eights = (a, b) => Array.from({ length: 16 }, (_, i) => [i / 2, 0.36, i < 8 ? a : b, i % 4 === 0 ? 1 : i % 2 ? 0.62 : 0.8]);
const RIFF = {
 organ: L('0,.2,45,1 .75,.2,45,.7 1.5,.2,57,.85 2.25,.2,45,.8 2.75,.2,55,.7 3.5,.2,52,.9 4,.2,45,1 4.75,.2,45,.7 5.5,.2,57,.85 6.25,.2,50,.8 6.75,.2,52,.7 7.5,.2,43,.9'),
 garage: L('0,.4,45,1 .75,.2,57,.7 1.25,.55,48,.85 1.75,.4,45,.8 2.75,.2,45,.6 3.25,.6,43,.9 4,.4,45,1 4.75,.2,57,.7 5.25,.55,52,.85 5.75,.6,50,.8 6.75,.2,43,.6 7.25,.6,40,.95'),
 slap: L('0,.4,45,1 .5,.15,45,.45 .75,.15,57,.95 1.5,.35,43,.8 2,.4,45,.95 2.75,.15,57,1 3.25,.2,55,.6 3.5,.4,52,.8 4,.4,41,1 4.75,.15,53,.95 5.5,.4,41,.7 6,.4,43,.95 6.75,.15,55,1 7.25,.2,50,.6 7.5,.4,47,.85'),
 acid: L('0,.2,45,1 .25,.15,45,.5 .5,.15,57,.9 .75,.35,45,.6 1,.2,48,.95 1.5,.15,45,.5 1.75,.35,45,.7 2,.2,57,1 2.5,.15,45,.5 2.75,.15,43,.6 3,.35,45,.95 3.25,.2,52,.7 3.75,.15,45,.5 4,.2,45,1 4.25,.15,45,.5 4.5,.15,57,.9 4.75,.35,45,.6 5,.2,51,.95 5.5,.15,45,.5 5.75,.35,45,.7 6,.2,57,1 6.5,.35,45,.6 6.75,.2,60,.95 7.25,.15,45,.5 7.5,.15,43,.8 7.75,.15,44,.7'),
 reese: L('0,1.55,45,.9 1.5,.55,43,.8 2,2,41,.9 4,1.55,45,.9 5.5,.55,48,.8 6,1.05,43,.95 7,1,40,.9'),
 dread: L('0,.7,45,1 .75,.2,45,.7 1.5,.55,48,.85 2,.95,43,.95 3.25,.3,45,.7 3.5,.45,40,.9 4,.7,45,1 5,.2,57,.7 5.5,.55,45,.85 6,1.05,41,.95 7,.95,43,.9'),
 thump: L('0,.4,45,1 .5,.3,45,.7 1.5,.3,45,.85 2,.4,48,1 2.75,.3,45,.7 3.5,.35,43,.9 4,.4,41,1 4.5,.3,41,.7 5.5,.3,41,.85 6,.4,43,1 6.75,.3,43,.7 7.5,.35,47,.9'),
 roll: Array.from({ length: 32 }, (_, i) => i % 4 ? [i / 4, 0.2, i === 15 || i === 30 ? 48 : 45, [0, 0.6, 0.95, 0.75][i % 4]] : 0).filter(Boolean),
 eight: L('0,1.4,45,1 1.5,.45,45,.8 2.5,1.1,41,.95 3.5,.5,48,.85 4,1.9,45,1 6,.55,43,.9 6.5,.55,52,.8 7,.95,40,1'),
 growl: L('0,.95,41,1 1.25,.7,41,.8 2,.45,53,.9 2.5,.9,44,.9 3.5,.5,43,.8 4,1.45,41,1 5.5,.5,48,.9 6,.95,46,.95 7,.95,40,1'),
 worn: L('0,1.4,45,.9 1.5,.45,52,.7 2,1.9,48,.8 4,1.4,41,.9 5.5,.45,48,.7 6,1.1,43,.85 7.1,.8,47,.75'),
 tech: L('.5,.22,45,1 1.25,.15,45,.6 1.5,.22,45,.95 2.5,.22,48,1 3.25,.15,45,.6 3.5,.22,43,.9 4.5,.22,45,1 5.25,.15,45,.6 5.5,.22,45,.95 6.5,.22,57,1 6.75,.15,45,.6 7.5,.22,43,.9'),
 wave: eights(45, 41) };
Object.assign(RIFF, { warp: RIFF.garage, solid: RIFF.slap, hoover: RIFF.reese, slung: RIFF.dread, juno: RIFF.organ, rubber: LAB.lines ? LAB.lines.bounce : null, model: null });
LAB.riffs = () => { for (const k in RIFF) LAB.lines['own-' + k] = RIFF[k] || LAB.lines[k === 'model' ? 'walk' : 'bounce']; };
LAB.riff3 = k => 'own-' + (RIFF[k] === undefined ? 'model' : k);
})();

/* ROUND 4, MODERN. Gad on round 3 (17 of 20 kept): "a big step up, still something sounds too cheap digital,
   maybe a distortion layer that is subtle but cheapen it, i love good distortion tho... something sounds plasticy.
   also more advanced techniques: neurofunk dnb, brostep, more experimental and new bass music."
   PLASTIC, measured: the `tube` curve is two different slopes that meet at zero, so it has a CORNER there. A corner
     buzzes at -54dB under the note however quiet the note gets, where a real tube cleans up as it fades. 10 of the 17
     keeps have it. Nothing here uses it: `asym` is the smooth lopsided curve, the same even harmonics, no corner.
   DRIVE ROUND THE SUB: lows down before the curve and back up after it, so the voice can be driven properly and the
     sub stays a sine. That is what the guides mean by splitting the bass before distorting it.
   MOVEMENT RESTARTS WITH THE NOTE: ltr 0 is retrig, 1 is free. Round 3's growl was free by mistake, so it said a
     different word on every note.
   Techniques from Vital banks Gad owns, as statistics only (Billain, Mr Bill, Halcyon, Databroth) and from
   BassGorilla, MusicRadar, Sound On Sound. No patch is copied. */
(() => {
const lg = hz => Math.log10(hz / 20) / 3;
const kit = h => {
  const s = h.make('bass'), A = s.A; let n = 0;
  return Object.assign(s, {
    o: (wav, rat, amt, x = {}) => { s.osc(n, wav, rat, amt, { phm: 0, ...x, dst: x.dst === undefined ? 0 : x.dst + 1 }); return n++; },
    fm: (rat, amt, dst) => s.o('sin', rat, amt, { mode: 1, dst }),
    wt: (a, b, amt = 0.9, x = {}) => s.o('wt', 0.5, amt, { wta: h.T(a), wtb: h.T(b), posa: 0.45, posb: 0.4, mrph: 0.2, fold: 0, ...x }),
    shelf: (hz, db, typ = 'lsh') => s.fx('filt', { p1: lg(hz), p2: 0.1, p3: h.K(typ), p4: 0.5 + db / 36, mix: 1 }),
    bell: (hz, db, q = 0.15) => s.fx('filt', { p1: lg(hz), p2: q, p3: h.K('peq'), p4: 0.5 + db / 36, mix: 1 }),
    /* back = what the curve's own gain added, given back, so more drive is more colour and not more level */
    grit: (curve, d, o = {}) => { const { hz = 140, db = 12, tone = 0.8, mix = 1 } = o, k = 1 + 25 * d; if (db) s.shelf(hz, -db);
      const i = s.sat(curve, d, mix, tone, { p5: 0.42, p7: +(0.5 - 0.3 * Math.log(k) / Math.log(4)).toFixed(3) }); if (db) s.shelf(hz, db); return i; },
    amp: (a, d, su, r, crv = 0) => s.env(a, d, su, r, crv, [A.amp, 100]),
    lf: (wav, rdiv, ...r) => s.lfo({ wav, syn: 1, rdiv, ltr: 0 }, ...r),
    drift: (hz, ...r) => s.lfo({ wav: 0, rate: hz, ltr: 1 }, ...r),
    /* the floor goes round the filter that talks, not through it */
    floor: (hz = 105, lvl = 1) => s.flt('lp', hz, 0.7, { pol: 1, par: 1, lvl }),
    glue: (mix = 0.12) => s.fx('comp', { p1: 0.6, p2: 0.2, p3: 0.3, p4: 0.3, mix }),
    side: (mix, ms = 11) => s.fx('dly', { p1: ms / 1300, p2: 0, p3: 2, p5: 0.62, mix }) });
};
LAB.bass4 = {
 /* GROWL (brostep): fm that deepens as a mouth opens, one shape, restarted by every note */
 growl: h => { const s = kit(h), A = s.A;
   const b = s.o('sin', 0.5, 0.85), c = s.o('sin', 0.5, 0.75), m = s.fm(h.pick([0.5, 1]), h.r(0.42, 0.58), c), m2 = s.fm(h.pick([1.5, 2, 3]), h.r(0.36, 0.52), c); s.floor();   // the normal engine: the phase one hardly answers a moving index
   const v = s.flt('vowl', h.R(330, 520), h.r(2, 4, 1), { par: 1, lvl: h.r(0.9, 1.3), spr: h.r(0.4, 0.55) });
   s.amp(0.002, 1, 0.95, 0.05); s.lf(h.pick([0, 1]), h.pick([6, 7, 9]), [A.spr(v), h.r(70, 95, 0)], [A.lvl(m2), h.r(60, 85, 0)], [A.cut(v), h.r(24, 40, 0)]);
   s.grit('soft', h.r(0.14, 0.3), { tone: 0.75 }); s.glue(); s.vel([A.lvl(m), 25]); s.press([A.lvl(m2), 50]); s.vox({ glide: 0.04 }); return s.p; },
 /* YOI: one word per note, closed to open, said by an envelope */
 yoi: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 0.5, 1), m = s.fm(1, h.r(0.55, 0.8), c); s.fm(h.pick([2, 4]), h.r(0.2, 0.35), m); s.floor();
   const v = s.flt('vowl', h.R(300, 420), h.r(3, 5, 1), { par: 1, lvl: h.r(1.3, 1.7), spr: 0.95 });
   s.amp(0.002, 1, 0.9, 0.06); s.env(h.r(0.09, 0.2), h.r(0.2, 0.4), h.r(0.3, 0.5), 0.1, 0, [A.spr(v), -h.r(70, 95, 0)], [A.cut(v), h.r(10, 24, 0)]);
   s.grit('asym', h.r(0.1, 0.22), { tone: 0.78 }); s.glue(); s.vel([A.lvl(m), 30]); s.press([A.lvl(m), 45]); s.vox({ glide: h.r(0.04, 0.08), fmw: 1 }); return s.p; },
 /* RIDDIM: hollow, metallic, cut into triplets */
 riddim: h => { const s = kit(h), A = s.A;
   const b = s.o('sin', 0.5, 0.5), c = s.o('sqr', 0.5, 0.7), m = s.fm(h.pick([4, 6, 8]), h.r(0.25, 0.45), c); const f = s.flt('lp', h.R(700, 1200), h.r(2, 4, 1), { pol: 1 });
   s.amp(0.001, 1, 0.95, 0.03); s.lf(3, h.pick([8, 11, 9]), [A.cut(f), h.r(45, 70, 0)], [A.lvl(m), h.r(50, 80, 0)]);
   s.grit('soft', h.r(0.08, 0.18), { tone: 0.72 }); s.vel([A.cut(f), 20]); s.press([A.lvl(m), 45]); return s.p; },
 /* NEURO REESE: saws, driven, and only THEN two notches crossing through what the drive made */
 reese: h => { const s = kit(h), A = s.A, d = h.r(7, 14, 0);
   s.o('sin', 0.5, 0.6); s.o('saw', 0.5, 0.55, { fine: -d }); s.o('saw', 0.5, 0.55, { fine: d }); s.o('sqr', 1, 0.2, { fine: 3 }); const f = s.flt('lp', h.R(500, 900), h.r(1, 2, 1), { pol: 1 });
   s.amp(0.004, 1, 0.95, 0.08); s.grit('asym', h.r(0.14, 0.26), { tone: 0.66 });
   const a = s.fx('filt', { p1: lg(420), p2: 0.35, p3: h.K('ntc'), mix: 1 }), b = s.fx('filt', { p1: lg(1200), p2: 0.35, p3: h.K('ntc'), mix: 1 });
   s.lfo({ wav: 0, syn: 1, rdiv: h.pick([2, 4]), ltr: 1 }, [A.fx(a, 'p1', 'freq'), h.r(16, 28, 0)], [A.fx(b, 'p1', 'freq'), -h.r(16, 28, 0)]); s.lf(1, h.pick([4, 6]), [A.cut(f), h.r(14, 26, 0)]);
   s.vel([A.cut(f), 20]); s.press([A.cut(f), 45]); s.vox({ glide: 0.05 }); return s.p; },
 /* NEURO MACHINE: a table walked fast, a twin peak walked slowly, so no two sixteenths match */
 machine: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.45); const v = s.wt(h.pick(['fm', 'raw', 'dist']), h.pick(['vox', 'snip', 'brass']), 0.95); s.floor(110);
   const f = s.flt('twin', h.R(380, 700), h.r(1.5, 3, 1), { par: 1, lvl: h.r(1.1, 1.5), spr: h.r(0.3, 0.6) });
   s.amp(0.002, 1, 0.95, 0.05); s.lf(h.pick([1, 3]), h.pick([9, 11, 12]), [A.wt(v, 'posa'), h.r(50, 85, 0)]); s.lf(0, h.pick([3, 5]), [A.cut(f), h.r(22, 40, 0)], [A.wt(v, 'mrph'), h.r(40, 70, 0)]);
   s.grit('soft', h.r(0.12, 0.24), { tone: 0.72 }); s.glue(); s.vel([A.cut(f), 16]); s.press([A.wt(v, 'mrph'), 50]); return s.p; },
 /* FOGHORN: enormous and nearly plain. The bend into the note and the weight of the drive are the sound */
 foghorn: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 0.5, 1), m = s.fm(0.5, h.r(0.35, 0.55), c); s.o('sqr', 0.5, h.r(0.15, 0.3)); const f = s.flt('lp', h.R(380, 640), h.r(1.5, 3, 1), { pol: 1 });
   s.amp(h.r(0.006, 0.02, 3), 1.2, 0.85, 0.1); s.env(0.001, h.r(0.08, 0.16), 0, 0.05, 0, [A.pitch, -h.r(4, 9, 0)]); s.env(h.r(0.06, 0.14), 0.6, 0.5, 0.1, 0, [A.lvl(m), h.r(50, 75, 0)], [A.cut(f), h.r(16, 30, 0)]);
   s.grit('asym', h.r(0.14, 0.28), { db: 9, tone: 0.6 }); s.vel([A.lvl(m), 25]); s.press([A.lvl(m), 45]); s.vox({ glide: h.r(0.06, 0.1) }); return s.p; },
 /* JUMP UP: a wobble whose wave changes with its filter */
 jump: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.4); const p = s.o('sqr', 0.5, 0.7, { pw: 0.3 }); s.o('saw', 0.5, 0.35, { fine: 6 }); const f = s.flt('lp', h.R(190, 300), h.r(4, 8, 1), { pol: 1 });
   s.amp(0.002, 1, 0.95, 0.04); s.lf(h.pick([0, 1, 3]), h.pick([9, 11, 7]), [A.cut(f), h.r(50, 75, 0)], [A.pw(p), h.r(20, 36, 0)]);
   s.grit('asym', h.r(0.08, 0.18), { tone: 0.72 }); s.vel([A.cut(f), 22]); s.press([A.cut(f), 45]); s.vox({ glide: 0.04 }); return s.p; },
 /* TEAR-OUT: hard sync dragged down through its own harmonics */
 tear: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.65); const y = s.o('saw', h.r(1.2, 1.8), 0.6, { mode: 3 }); const f = s.flt('lp', h.R(900, 1700), h.r(1, 2, 1));
   s.amp(0.001, 1, 0.85, 0.05); s.env(0.001, h.r(0.18, 0.4), h.r(0, 0.2), 0.08, h.r(0, 30, 0), [A.rat(y), h.r(45, 80, 0)], [A.cut(f), h.r(12, 26, 0)]);
   s.grit('soft', h.r(0.08, 0.18), { tone: 0.7 }); s.vel([A.rat(y), 20], [A.cut(f), 20]); s.press([A.rat(y), 30]); return s.p; },
 /* DONK: struck pipe. The chirp is a drop in pitch so fast it is heard as a material */
 donk: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 0.5, 1), m = s.fm(h.pick([1, 1.5, 2]), h.r(0.5, 0.75), c), k = s.fm(h.pick([3, 5]), h.r(0.25, 0.4), c);
   s.amp(0.001, h.r(0.22, 0.4), h.r(0, 0.15), 0.06); s.o('sin', h.pick([1.5, 2]), h.r(0.25, 0.4)); s.env(0.001, h.r(0.1, 0.2), 0.1, 0.03, 0, [A.lvl(m), h.r(65, 80, 0)], [A.lvl(k), 100]); s.env(0.001, h.r(0.018, 0.035, 3), 0, 0.02, 0, [A.pitch, h.r(18, 32, 0)]);
   s.grit('asym', h.r(0.05, 0.12), { tone: 0.8 }); s.fx('pha', { p1: 0, p2: 0, p3: 0, mix: 0.5 }); s.vel([A.lvl(m), 40], [A.lvl(k), 40]); s.press([A.lvl(m), 40]); s.vox({ fmw: 1 }); return s.p; },
 /* COLOUR: a comb tuned to the note, so the noise and saw through it ring as harmonics */
 colour: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.7); s.o('saw', 0.5, 0.4); s.o('saw', 1, 0.25, { fine: 5 }); const n = s.o('pink', 1, h.r(0.12, 0.25)); s.floor(120);
   const f = s.flt('comb', h.R(262, 392), h.r(5, 10, 1), { par: 1, lvl: h.r(1.1, 1.5), spr: h.r(0.4, 0.6) });
   s.amp(0.002, 1.2, 0.7, 0.12); s.env(0.001, h.r(0.12, 0.3), 0.25, 0.1, 0, [A.lvl(n), 70]); s.lf(1, h.pick([4, 6]), [A.spr(f), h.r(12, 26, 0)], [A.cut(f), h.r(6, 14, 0)]); s.key([A.cut(f), 25]);
   s.grit('soft', h.r(0.05, 0.12), { tone: 0.8 }); s.side(h.r(0.14, 0.22)); s.vel([A.lvl(n), 30]); s.press([A.cut(f), 30]); return s.p; },
 /* DEEP 140: nearly all floor. A shape in the dark, in triplets, and room around it */
 deep: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.9); const c = s.o('tri', 0.5, 0.5), m = s.fm(1, h.r(0.4, 0.6), c); const f = s.flt('lp', h.R(170, 260), h.r(2, 4, 1), { pol: 1 });
   s.amp(0.006, 1, 0.9, 0.09); s.lf(h.pick([0, 1]), h.pick([8, 11, 7]), [A.cut(f), h.r(34, 54, 0)], [A.lvl(m), h.r(40, 70, 0)]);
   s.grit('asym', h.r(0.08, 0.16), { db: 6, tone: 0.55 }); s.vel([A.cut(f), 25]); s.press([A.cut(f), 45]); s.vox({ glide: h.r(0.05, 0.09) }); return s.p; },
 /* RING: two pitches multiplied, ringing down into a clean note. Halftime */
 ring: h => { const s = kit(h), A = s.A;
   const c = s.o('saw', 0.5, 1), r = s.o('sin', h.pick([2.5, 3.5, 4.5]), h.r(0.75, 1), { mode: 2, dst: c }); s.o('sin', 0.5, 0.35);
   s.amp(0.001, h.r(0.7, 1.3), 0.3, 0.1); s.env(0.001, h.r(0.3, 0.7), 0.1, 0.08, h.r(0, 40, 0), [A.lvl(r), 90]); const f = s.flt('lp', h.R(1100, 2200), 1); s.env(0.001, 0.3, 0.2, 0.1, 0, [A.cut(f), 25]);
   s.grit('soft', h.r(0.06, 0.14), { tone: 0.75 }); s.side(h.r(0.1, 0.18), 14); s.vel([A.lvl(r), 45]); s.press([A.lvl(r), 45]); return s.p; },
 /* one modulator per fx dial: a second one on the same dial (velocity, press) wins and the LFO is never heard */
 /* FOLDER: a sine pushed through a mirror. The envelope is how far it folds */
 folder: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.8); s.o('tri', 1, h.r(0.08, 0.18));
   s.amp(0.002, 1.2, h.r(0.6, 0.85), 0.07); s.shelf(120, -4); const d = h.r(0.2, 0.32), i = s.sat('fold', d, 1, 0.66, { p5: 0.45, p7: 0.36 }); s.shelf(120, 6);
   s.lf(h.pick([0, 1]), h.pick([4, 6, 7]), [A.fx(i, 'p5', 'in'), h.r(34, 55, 0)]); const f = s.fx('filt', { p1: lg(h.R(1400, 2600)), p2: 0.2, p3: h.K('lp'), mix: 1 });
   s.press([A.fx(f, 'p1', 'freq'), 20]); s.vox({ glide: 0.05 }); return s.p; },
 /* STEPPER: a robot reading syllables off a grid. Sample and hold on the mouth */
 stepper: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.45); const v = s.wt(h.pick(['raw', 'fm', 'gap']), h.pick(['vox', 'dist']), 0.9); s.floor(110);
   const f = s.flt(h.pick(['vowl', 'fmnt']), h.R(380, 600), h.r(2, 4, 1), { par: 1, lvl: h.r(1.6, 2), spr: 0.45 });
   s.amp(0.002, 1, 0.95, 0.04); s.lf(4, h.pick([9, 12]), [A.spr(f), h.r(70, 95, 0)], [A.wt(v, 'posa'), h.r(80, 100, 0)], [A.cut(f), h.r(28, 45, 0)]);
   s.grit('soft', h.r(0.08, 0.18), { tone: 0.74 }); s.glue(); s.vel([A.cut(f), 16]); s.press([A.wt(v, 'mrph'), 50]); return s.p; },
 /* ROLLER: minimal drum and bass. A tight fm knock over the sub, everything else is the gap */
 roller: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.8); const c = s.o('sin', 1, 0.45), m = s.fm(h.pick([0.5, 1]), h.r(0.5, 0.75), c), q = s.fm(h.pick([2.5, 3]), h.r(0.15, 0.3), c);
   s.amp(0.001, h.r(0.4, 0.7), h.r(0.4, 0.65), 0.05); s.env(0.001, h.r(0.07, 0.16), h.r(0.05, 0.2), 0.05, 0, [A.lvl(m), h.r(70, 90, 0)], [A.lvl(q), 100]); s.drift(0.13, [A.lvl(m), 18]);
   s.grit('asym', h.r(0.12, 0.22), { tone: 0.66 }); s.vel([A.lvl(m), 40]); s.press([A.lvl(m), 45]); s.vox({ glide: 0.03, fmw: 1 }); return s.p; },
 /* SCREAM: fm feeding fm, the brightest thing here, over a sub that does not move */
 scream: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.7); const c = s.o('sin', 1, 0.5), m = s.fm(1, h.r(0.5, 0.7), c), m2 = s.fm(h.pick([2, 3]), h.r(0.35, 0.6), m); s.floor(110);
   const f = s.flt('bp', h.R(900, 1500), h.r(0.8, 1.4, 1), { par: 1, lvl: h.r(1.2, 1.6) });
   s.amp(0.002, 1, 0.9, 0.05); s.lf(3, h.pick([6, 7, 9]), [A.lvl(m2), h.r(60, 90, 0)], [A.cut(f), h.r(18, 32, 0)]); s.env(0.001, h.r(0.05, 0.1), 0, 0.04, 0, [A.pitch, h.r(5, 12, 0)]);
   s.grit('soft', h.r(0.1, 0.2), { tone: 0.72 }); s.glue(); s.side(0.12, 9); s.vel([A.lvl(m), 25]); s.press([A.lvl(m2), 40]); s.vox({ fmw: 1 }); return s.p; },
};
const L = t => t.trim().split(/\s+/).map(x => x.split(',').map(Number));
const drop = L('0,.9,41,1 1,.45,41,.85 1.5,.45,53,.95 2,.95,44,.95 3,.3,43,.8 3.5,.45,48,.9 4,1.4,41,1 5.5,.45,41,.85 6,.3,53,.9 6.5,.45,46,.95 7,.95,40,1'),
 roll = L('0,.35,41,1 .75,.2,41,.7 1.25,.2,53,.85 1.75,.6,41,.9 2.75,.2,44,.75 3.25,.6,43,.95 4,.35,41,1 4.75,.2,41,.7 5.25,.2,56,.85 5.75,.6,41,.9 6.75,.2,48,.75 7.25,.6,40,.95'),
 half = L('0,1.8,41,1 2.5,.4,53,.8 3,.9,44,.95 4,1.8,41,1 6,.4,48,.85 6.5,.4,46,.8 7,.95,40,1'),
 hop = L('.5,.25,45,1 .75,.2,45,.6 1.5,.25,57,.9 2.25,.2,45,.7 2.5,.25,48,1 3.5,.25,43,.9 4.5,.25,45,1 4.75,.2,45,.6 5.5,.25,57,.9 6.25,.2,52,.7 6.5,.25,50,1 7.25,.2,43,.7 7.5,.25,47,.9');
const RIFF = { growl: drop, yoi: drop, riddim: half, reese: half, machine: roll, foghorn: half, jump: roll, tear: drop, donk: hop, colour: half, deep: half, ring: hop, folder: half, stepper: drop, roller: roll, scream: drop };
for (const k in RIFF) LAB.riffs4 = Object.assign(LAB.riffs4 || {}, { ['own4-' + k]: RIFF[k] });
/* the same sound with the corner taken out of its drive: `asym` for `tube`, nothing else */
LAB.uncorner = d => { const e = JSON.parse(JSON.stringify(d)); e.fx.forEach(f => { if (XTYPES[f.typ] === 'sat' && DTYPES[Math.round(f.p3) + 1] === 'tube') f.p3 = DTYPES.indexOf('asym') - 1; }); return e; };
})();

/* ROUND 5, DIRT AND FINISH. Gad on round 4 (15 of 18 kept, 2 starred): "keeps getting better, less cheap, could go
   dirtier at times, and see if u can make thm sound even more expensive and polished".
   The pairs: all three smooth-curve versions kept, two of the three `tube` ones killed. So no `tube` here either.
   EXPENSIVE, measured on 346 bass one shots in Gad's own sample folders (lab/ref.py) against round 4, medians:
       2-5k  -28dB, ours -43 · 5-10k  -39, ours -70 · sides up high  -26 (wide ones -12), ours none at all.
     Both stars were among the only three wide sounds. So the FINISH is air made from the sound's own harmonics
     (not hiss), width above 300Hz only, and a slow compressor that lets the front through.
   DIRT: two different stages with a filter between them, the sub kept out of both. One stage pushed harder only
     gets flatter; the second one distorts what the first one made. */
(() => {
const lg = hz => Math.log10(hz / 20) / 3;
const kit = h => {
  const s = h.make('bass'), A = s.A; let n = 0;
  return Object.assign(s, {
    o: (wav, rat, amt, x = {}) => { s.osc(n, wav, rat, amt, { phm: 0, ...x, dst: x.dst === undefined ? 0 : x.dst + 1 }); return n++; },
    fm: (rat, amt, dst) => s.o('sin', rat, amt, { mode: 1, dst }),
    wt: (a, b, amt = 0.9) => s.o('wt', 0.5, amt, { wta: h.T(a), wtb: h.T(b), posa: 0.45, posb: 0.4, mrph: 0.2, fold: 0 }),
    eq: (typ, hz, db, q = 0.12) => s.fx('filt', { p1: lg(hz), p2: q, p3: h.K(typ), p4: 0.5 + db / 36, mix: 1 }),
    curve: (c, d, tone = 0.95, mix = 1) => s.sat(c, d, mix, tone, { p5: 0.42, p7: +(0.5 - 0.3 * Math.log(1 + 25 * d) / Math.log(4)).toFixed(3) }),
    grit: (c, d, { hz = 140, db = 12, tone = 0.95 } = {}) => { s.eq('lsh', hz, -db); const i = s.curve(c, d, tone); s.eq('lsh', hz, db); return i; },
    /* two stages, a bump between them for the second one to chew on */
    dirt: (c1, d1, c2, d2, { hz = 150, db = 14, at = 900, bump = 7, tone = 0.85 } = {}) => { s.eq('lsh', hz, -db); s.curve(c1, d1); const b = s.eq('peq', at, bump, 0.15); s.curve(c2, d2, tone); s.eq('lsh', hz, db); return b; },
    amp: (a, d, su, r, crv = 0) => s.env(a, d, su, r, crv, [A.amp, 100]),
    lf: (wav, rdiv, ...r) => s.lfo({ wav, syn: 1, rdiv, ltr: 0 }, ...r),
    floor: (hz = 105, lvl = 1) => s.flt('lp', hz, 0.7, { pol: 1, par: 1, lvl }),
    /* a front: a few ms of something brighter than the note */
    tick: (amt = 0.3, ms = 9) => { const i = s.o('sin', h.pick([9, 11, 13]), amt); s.env(0.001, ms / 1000, 0, 0.01, 0, [A.lvl(i), 100]); return i; },
    finish: (o = {}) => LAB.finish(s.p, { X: XTYPES, K: h.K, D: h.D, drift: h.r(0.25, 0.6), ...o }) });
};
/* The finish, on any patch: air, width, front. air is how hard the top is asked for more top, in dB */
LAB.finish = (p, { air = 10, wide = 0.24, ms = 11, drift = 0.4, punch = 0.12 } = {}) => {
  const add = (t, o) => { const i = p.fx.findIndex(f => !f.typ); if (i < 0) return -1; Object.assign(p.fx[i], { p1: 0.3, p2: 0.1, p3: 0, p4: 0.5, p5: 0, p6: 0.5, p7: 0.5, p8: 0.45, mix: 1, rv: 0 }, { typ: XTYPES.indexOf(t) }, o); return i; };
  const K = n => XFT.indexOf(n);
  if (air) { add('filt', { p1: lg(1100), p3: K('hsh'), p4: 0.5 + air / 36 }); add('sat', { p1: 0.07, p2: 1, p3: DTYPES.indexOf('asym') - 1, p5: 0.45, p7: 0.45 }); }
  if (punch) add('comp', { p1: 0.62, p2: 0.16, p3: 0.4, p4: 0.35, mix: punch });
  if (wide) { const i = add('dly', { p1: ms / 1300, p2: 0, p3: 2, p5: 0.62, mix: wide }), m = p.mod.findIndex(x => !x.src);
    if (i >= 0 && m >= 0) Object.assign(p.mod[m], { src: 2, rsel: 0, wav: 0, rate: drift, syn: 0, ltr: 1, routes: [{ dst: 0, idx: 0, amt: 0.14, tgt: null, addr: { rack: 'fx', slot: i, key: 'p1', lbl: 'time' } }] }); }
  return p;
};
LAB.bass5 = {
 /* SCREAM II (his star): fm into fm, now with a second voice answering a fifth of a beat later */
 scream: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.75); const c = s.o('sin', 1, 0.5), m = s.fm(h.pick([1, 0.5]), h.r(0.45, 0.65), c), m2 = s.fm(h.pick([2, 3, 4]), h.r(0.35, 0.6), m); s.floor(110);
   const f = s.flt(h.pick(['bp', 'twin']), h.R(700, 1500), h.r(0.8, 1.6, 1), { par: 1, lvl: h.r(0.7, 1), spr: 0.4 });
   s.amp(0.001, 1, 0.9, 0.05); s.lf(h.pick([3, 1, 0]), h.pick([6, 7, 9, 5]), [A.lvl(m2), h.r(60, 90, 0)], [A.cut(f), h.r(22, 40, 0)]); s.env(0.001, h.r(0.04, 0.09), 0, 0.04, 0, [A.pitch, h.r(6, 14, 0)]);
   s.grit('soft', h.r(0.12, 0.26), { tone: 0.68 }); s.finish({ air: 0 }); s.vel([A.lvl(m), 25]); s.press([A.lvl(m2), 40]); s.vox({ fmw: 1 }); return s.p; },
 /* COLOUR II (his other star): a comb rung by a struck saw, slow and wide */
 colour: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.75); s.o('saw', 0.5, 0.5, { fine: -4 }); s.o('saw', 1, 0.3, { fine: 5 }); const n = s.o('nse', 1, h.r(0.12, 0.28)); s.floor(120);
   const f = s.flt(h.pick(['comb', 'rake']), h.R(262, 523), h.r(5, 11, 1), { par: 1, lvl: h.r(1.3, 1.8), spr: h.r(0.35, 0.6) });
   s.amp(0.001, 1.2, 0.75, 0.12); s.env(0.001, h.r(0.08, 0.2), h.r(0.1, 0.25), 0.1, 0, [A.lvl(n), 80]); s.lf(1, h.pick([4, 5, 6]), [A.spr(f), h.r(16, 34, 0)], [A.cut(f), h.r(6, 16, 0)]); s.key([A.cut(f), 25]);
   s.grit('soft', h.r(0.06, 0.16)); s.finish({ wide: h.r(0.24, 0.34) }); s.vel([A.lvl(n), 30]); s.press([A.cut(f), 30]); return s.p; },
 /* GLASS: the comb plucked, for lines that run */
 glass: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.8); s.o('tri', 0.5, 0.3); const n = s.o('pink', 1, h.r(0.5, 0.8)); s.floor(130); const f = s.flt('comb', h.R(262, 392), h.r(9, 16, 1), { par: 1, lvl: h.r(1.8, 2.4), spr: h.r(0.48, 0.58) });
   s.amp(0.001, h.r(0.45, 0.8), h.r(0.15, 0.35), 0.12); s.env(0.001, h.r(0.02, 0.05, 3), 0.05, 0.03, 0, [A.lvl(n), 96]); s.key([A.cut(f), 45]); s.env(0.001, 0.25, 0, 0.1, 0, [A.spr(f), h.r(8, 18, 0)]);
   s.grit('asym', h.r(0.05, 0.1), { tone: 0.8 }); s.finish({ wide: 0.28, air: 4 }); s.vel([A.lvl(n), 45]); s.press([A.spr(f), 25]); return s.p; },
 /* GRINDER: dirty neuro reese. Drive, notch, drive again, so the notch gets teeth */
 grinder: h => { const s = kit(h), A = s.A, d = h.r(7, 13, 0);
   s.o('sin', 0.5, 0.65); s.o('saw', 0.5, 0.55, { fine: -d }); s.o('saw', 0.5, 0.55, { fine: d }); s.o('sqr', 1, 0.22, { fine: 3 }); const f = s.flt('lp', h.R(900, 1800), h.r(1, 2, 1));
   s.amp(0.003, 1, 0.95, 0.07); const b = s.dirt('asym', h.r(0.2, 0.35), 'soft', h.r(0.12, 0.25), { at: h.R(600, 900), bump: -h.r(12, 16, 0), tone: 0.86 });
   s.lfo({ wav: 0, syn: 1, rdiv: h.pick([2, 4]), ltr: 1 }, [A.fx(b, 'p1', 'freq'), h.r(24, 40, 0)]); s.lf(1, h.pick([4, 6]), [A.cut(f), h.r(14, 26, 0)]);
   s.finish({ air: 5, wide: 0.26 }); s.vel([A.cut(f), 20]); s.press([A.cut(f), 40]); s.vox({ glide: 0.05 }); return s.p; },
 /* CHAINSAW: noise bends the pitch, so the note itself is torn, not covered in hiss */
 chainsaw: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.75); const c = s.o('saw', 0.5, 0.5), m = s.fm(h.pick([1, 2]), h.r(0.3, 0.5), c), n = s.o('nse', 1, h.r(0.06, 0.13), { mode: 1, dst: c }); s.floor(110); const f = s.flt('bp', h.R(700, 1200), h.r(0.7, 1.2, 1), { par: 1, lvl: h.r(1.3, 1.8) });
   s.amp(0.002, 1, 0.95, 0.05); s.lf(h.pick([3, 1]), h.pick([6, 7, 9]), [A.cut(f), h.r(22, 38, 0)], [A.lvl(m), h.r(50, 80, 0)]);
   s.dirt('soft', h.r(0.18, 0.32), 'asym', h.r(0.1, 0.2), { at: h.R(700, 1200), bump: 6, tone: 0.7 }); s.finish({ air: 0 }); s.vel([A.lvl(m), 25]); s.press([A.lvl(n), 40]); return s.p; },
 /* RUIN: the foghorn through a blown amplifier */
 ruin: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.7); const c = s.o('sin', 0.5, 0.8), m = s.fm(0.5, h.r(0.35, 0.55), c); s.o('sqr', 0.5, h.r(0.2, 0.35), { fine: 5 }); const f = s.flt('lp', h.R(500, 900), h.r(1.5, 3, 1));
   s.amp(h.r(0.004, 0.012, 3), 1.2, 0.88, 0.1); s.env(0.001, h.r(0.08, 0.16), 0, 0.05, 0, [A.pitch, -h.r(4, 9, 0)]); s.env(h.r(0.05, 0.12), 0.6, 0.5, 0.1, 0, [A.lvl(m), h.r(40, 65, 0)], [A.cut(f), h.r(16, 32, 0)]);
   s.dirt('asym', h.r(0.25, 0.45), 'fuzz', h.r(0.08, 0.18), { at: h.R(500, 900), bump: 6, tone: 0.72 }); s.finish({ air: 5 }); s.vel([A.lvl(m), 25]); s.press([A.lvl(m), 45]); s.vox({ glide: h.r(0.06, 0.1) }); return s.p; },
 /* BLOWN 808: the trap one that is all speaker */
 blown: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 1); s.o('sin', 1, h.r(0.2, 0.35)); s.tick(0.25); s.amp(0.001, h.r(1.4, 2.4), 0.2, h.r(0.1, 0.18), h.r(0, 40, 0)); s.env(0.001, h.r(0.03, 0.06, 3), 0, 0.03, 60, [A.pitch, h.r(26, 40, 0)]);
   s.dirt('soft', h.r(0.3, 0.55), 'asym', h.r(0.1, 0.2), { hz: 90, db: 3, at: h.R(400, 700), bump: 9, tone: 0.82 }); s.finish({ air: 9, wide: 0.18 }); s.press([A.pitch, 3]); s.vox({ glide: h.r(0.07, 0.13) }); return s.p; },
 /* ACID BURN: the filter screaming into a pedal, the resonance is what gets distorted */
 burn: h => { const s = kit(h), A = s.A, q = h.P(0.5);
   s.o(q ? 'sqr' : 'saw', 0.5, 0.85); s.o('sin', 0.5, 0.3); const f = s.flt('lp', h.R(220, 380), h.r(11, 18, 1), { pol: 1 });
   s.amp(0.001, 1.2, h.r(0.65, 0.85), 0.03); s.env(0.001, h.r(0.14, 0.32), h.r(0.05, 0.15), 0.08, h.r(0, 40, 0), [A.cut(f), h.r(60, 80, 0)]);
   s.dirt('asym', h.r(0.25, 0.5), 'soft', h.r(0.08, 0.16), { hz: 120, db: 9, at: 1500, bump: 5, tone: 0.9 }); s.finish({ air: 4, wide: 0.16 }); s.vel([A.cut(f), h.r(35, 50, 0)]); s.press([A.cut(f), 60]); s.vox({ glide: 0.055 }); return s.p; },
 /* WAREHOUSE: industrial techno. A square and a detuned friend, beaten into a wall */
 warehouse: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.6); s.o('sqr', 0.5, 0.6); s.o('sqr', 0.5, 0.4, { fine: h.r(8, 14, 0), pw: 0.4 }); const f = s.flt('lp', h.R(350, 600), h.r(3, 6, 1), { pol: 1 }); s.tick(0.3);
   s.amp(0.001, h.r(0.22, 0.4), h.r(0.3, 0.5), 0.05); s.env(0.001, h.r(0.06, 0.14), 0.1, 0.05, 0, [A.cut(f), h.r(40, 62, 0)]); s.lfo({ wav: 5, rate: h.r(0.3, 0.7), ltr: 1 }, [A.cut(f), h.r(8, 16, 0)]);
   s.dirt('soft', h.r(0.25, 0.45), 'hard', h.r(0.03, 0.08), { at: h.R(700, 1200), bump: 6, tone: 0.9 }); s.finish({ air: 9, wide: 0.2 }); s.vel([A.cut(f), 30]); s.press([A.cut(f), 45]); return s.p; },
 /* GRAVEL: two pitches multiplied, then crushed by an amp. Halftime */
 gravel: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.6); const c = s.o('saw', 0.5, 0.8), r = s.o('sin', h.pick([1.5, 2.5, 3.5]), h.r(0.6, 0.9), { mode: 2, dst: c }); const f = s.flt('lp', h.R(900, 1800), h.r(1, 2, 1));
   s.amp(0.001, h.r(0.8, 1.3), 0.6, 0.08); s.lf(h.pick([3, 4]), h.pick([9, 7]), [A.cut(f), h.r(22, 40, 0)]); s.env(0.001, h.r(0.3, 0.7), 0.3, 0.08, 0, [A.lvl(r), 60]);
   s.dirt('asym', h.r(0.1, 0.2), 'soft', h.r(0.05, 0.1), { at: h.R(700, 1300) }); s.finish({ air: 7 }); s.vel([A.cut(f), 60]); s.press([A.lvl(r), 45]); return s.p; },
 /* CHOIR: a table of voices that is wide and expensive on its own, over a plain sub */
 choir: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.7); const v = s.wt('vox', h.pick(['brass', 'glass', 'gap']), 0.8); s.floor(115); const f = s.flt('fmnt', h.R(420, 700), h.r(0.8, 1.6, 1), { par: 1, lvl: h.r(1.4, 1.9), spr: h.r(0.3, 0.5) });
   s.amp(0.006, 1, 0.92, 0.12); s.lf(1, h.pick([4, 6]), [A.wt(v, 'posa'), h.r(50, 80, 0)], [A.cut(f), h.r(12, 24, 0)]); s.env(h.r(0.05, 0.15), 0.6, 0.4, 0.1, 0, [A.wt(v, 'mrph'), h.r(40, 70, 0)]);
   s.grit('asym', h.r(0.05, 0.12)); s.finish({ wide: h.r(0.3, 0.38) }); s.vel([A.cut(f), 18]); s.press([A.wt(v, 'mrph'), 50]); s.vox({ glide: 0.05 }); return s.p; },
 /* STATEMENT: the big modern reese, clean in the middle and as wide as a pad */
 statement: h => { const s = kit(h), A = s.A, d = h.r(8, 14, 0);
   s.o('sin', 0.5, 0.8); s.o('saw', 0.5, 0.45, { fine: -d, phm: 1 }); s.o('saw', 0.5, 0.45, { fine: d, phm: 1 }); s.o('saw', 1, 0.22, { fine: 5, phm: 1 }); const f = s.flt('lp', h.R(700, 1300), h.r(0.8, 1.4, 1)); s.tick(0.2);
   s.amp(0.003, 1, 0.92, 0.14); s.env(0.002, h.r(0.3, 0.7), h.r(0.2, 0.4), 0.15, 0, [A.cut(f), h.r(25, 42, 0)]); s.lfo({ wav: 0, rate: h.r(0.1, 0.22), ltr: 1 }, [A.cut(f), h.r(8, 16, 0)]);
   s.grit('asym', h.r(0.05, 0.1)); s.finish({ wide: h.r(0.32, 0.42), ms: 14, air: 8 }); s.vel([A.cut(f), 25]); s.press([A.cut(f), 40]); s.vox({ glide: 0.05 }); return s.p; },
 /* PIPE: the donk he kept twice, harder at the front and brighter behind */
 pipe: h => { const s = kit(h), A = s.A;
   const c = s.o('sin', 0.5, 1), m = s.fm(h.pick([1, 1.5, 2]), h.r(0.5, 0.75), c), k = s.fm(h.pick([3, 5]), h.r(0.3, 0.45), c); s.o('tri', h.pick([1.5, 2]), h.r(0.25, 0.4)); s.tick(0.35, 7);
   s.amp(0.001, h.r(0.25, 0.45), h.r(0, 0.15), 0.06); s.env(0.001, h.r(0.1, 0.2), 0.1, 0.03, 0, [A.lvl(m), h.r(65, 80, 0)], [A.lvl(k), 100]); s.env(0.001, h.r(0.018, 0.035, 3), 0, 0.02, 0, [A.pitch, h.r(18, 30, 0)]);
   s.grit('asym', h.r(0.12, 0.24)); s.finish({ wide: 0.2, air: 9 }); s.vel([A.lvl(m), 40], [A.lvl(k), 40]); s.press([A.lvl(m), 40]); return s.p; },
 /* MACHINE II: table and twin peaks at two speeds, dirty between them */
 machine: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.6); const v = s.wt(h.pick(['fm', 'raw', 'dist', 'grit']), h.pick(['vox', 'snip', 'metal']), 0.95); s.floor(110);
   const f = s.flt('twin', h.R(450, 900), h.r(1.5, 3, 1), { par: 1, lvl: h.r(1.2, 1.6), spr: h.r(0.3, 0.6) });
   s.amp(0.001, 1, 0.95, 0.05); s.lf(h.pick([1, 3]), h.pick([9, 11, 12]), [A.wt(v, 'posa'), h.r(60, 90, 0)]); s.lf(0, h.pick([3, 5]), [A.cut(f), h.r(24, 42, 0)], [A.wt(v, 'mrph'), h.r(50, 80, 0)]);
   s.dirt('soft', h.r(0.14, 0.28), 'asym', h.r(0.1, 0.2), { at: h.R(900, 1500), bump: 5 }); s.finish({ air: 4 }); s.vel([A.cut(f), 16]); s.press([A.wt(v, 'mrph'), 50]); return s.p; },
 /* MIRROR: folded twice. The second fold turns the first one's edges into metal */
 mirror: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.85); s.o('tri', 1, h.r(0.08, 0.18)); s.amp(0.002, 1.2, h.r(0.65, 0.88), 0.07); s.eq('lsh', 120, -5);
   const i = s.sat('fold', h.r(0.2, 0.32), 1, 0.8, { p5: 0.45, p7: 0.42 }); s.sat('asym', h.r(0.1, 0.2), 1, 0.85, { p5: 0.45, p7: 0.42 }); s.eq('lsh', 120, 8);
   s.lf(h.pick([0, 1]), h.pick([4, 6, 7]), [A.fx(i, 'p5', 'in'), h.r(34, 55, 0)]); s.finish({ air: 5 }); s.vox({ glide: 0.05 }); s.vel([A.pitch, 1]); return s.p; },
 /* PREACHER: the yoi with a bigger mouth and a dirtier throat */
 preacher: h => { const s = kit(h), A = s.A;
   s.o('sin', 0.5, 0.8); const c = s.o('saw', 0.5, 0.55), m = s.fm(h.pick([1, 0.5]), h.r(0.3, 0.45), c); s.floor(110);
   const v = s.flt('vowl', h.R(320, 480), h.r(3, 5, 1), { par: 1, lvl: h.r(1.5, 2), spr: h.r(0.75, 0.95) });
   s.amp(0.002, 1, 0.92, 0.06); s.env(h.r(0.08, 0.2), h.r(0.2, 0.45), h.r(0.3, 0.5), 0.1, 0, [A.spr(v), -h.r(65, 90, 0)], [A.cut(v), h.r(10, 24, 0)]);
   s.dirt('asym', h.r(0.16, 0.3), 'soft', h.r(0.08, 0.16), { at: h.R(1200, 2000), bump: 5 }); s.finish({ air: 5 }); s.vel([A.lvl(m), 30]); s.press([A.lvl(m), 45]); s.vox({ glide: h.r(0.04, 0.08) }); return s.p; },
};
const R4 = LAB.riffs4, own = { scream: 'scream', colour: 'colour', glass: 'donk', grinder: 'reese', chainsaw: 'growl', ruin: 'foghorn', blown: 'deep', burn: 0, warehouse: 'roller', gravel: 'colour', choir: 'reese', statement: 'reese', pipe: 'donk', machine: 'machine', mirror: 'folder', preacher: 'yoi' };
LAB.riff5 = a => own[a] ? 'own4-' + own[a] : 'own-acid';
})();

/* WHAT THE BASS DICE ROLL. Every recipe Gad kept a sound from, and none he killed (slung, solid, worn, jump, tear, ruin).
   Wildness picks the shelf it comes from, as it does for the other kinds: the plain ones, the classics with his
   starred ones among them, the modern ones, and then the dirt. A star counts twice.
   TRIM is dB, measured at the channel (lab/analyse.py, medians), and goes into the drive's own output: a roll keeps
   your fader where it is, so a recipe has to arrive level by itself. */
LAB.TRIM = {"bass3.acid": -2.9, "bass3.dread": -4.9, "bass3.eight": -5.2, "bass3.garage": -3.4, "bass3.growl": -4.5, "bass3.hoover": -3.6, "bass3.juno": -1.2, "bass3.model": -0.7, "bass3.organ": 4.6, "bass3.reese": -1.1, "bass3.roll": -5.7, "bass3.rubber": 1.9, "bass3.slap": -2.1, "bass3.tech": -1.6, "bass3.thump": -0.9, "bass3.warp": -5.9, "bass3.wave": -1.5, "bass4.colour": 0.9, "bass4.deep": -0.2, "bass4.donk": 7.2, "bass4.foghorn": -1.1, "bass4.folder": -4.1, "bass4.growl": -3.4, "bass4.machine": -3.2, "bass4.reese": -0.3, "bass4.riddim": -3.3, "bass4.ring": 1.7, "bass4.roller": 0.7, "bass4.scream": -1.8, "bass4.stepper": -3.2, "bass4.yoi": -3.3, "bass5.blown": -4.3, "bass5.burn": -4.9, "bass5.chainsaw": -2.4, "bass5.choir": -3.1, "bass5.colour": -2.3, "bass5.glass": -1.1, "bass5.gravel": -3.7, "bass5.grinder": -3.6, "bass5.machine": -4.2, "bass5.mirror": -6.6, "bass5.pipe": -3.0, "bass5.preacher": -3.8, "bass5.scream": -1.0, "bass5.statement": -2.3, "bass5.warehouse": -3.8};
LAB.TIERS = [
  'bass3.model bass3.juno bass3.rubber bass3.organ bass3.thump bass3.roll bass3.eight bass3.wave bass3.tech bass4.deep',
  'bass3.model bass3.juno bass3.rubber bass3.organ bass3.thump bass3.roll bass3.eight bass3.wave bass3.tech bass3.warp bass3.garage bass3.slap bass3.acid bass3.reese bass3.dread bass3.hoover bass4.deep bass4.donk bass4.roller bass4.foghorn bass5.statement bass5.pipe bass5.choir bass5.choir bass5.glass bass5.glass bass5.colour bass5.colour bass4.scream',
  'bass3.growl bass3.acid bass3.hoover bass4.growl bass4.yoi bass4.riddim bass4.reese bass4.machine bass4.folder bass4.ring bass4.stepper bass4.foghorn bass4.colour bass4.colour bass4.scream bass4.scream bass5.statement bass5.pipe bass5.choir bass5.choir bass5.glass bass5.glass bass5.colour bass5.colour bass5.scream',
  'bass4.growl bass4.yoi bass4.riddim bass4.machine bass4.ring bass4.stepper bass4.scream bass4.colour bass5.scream bass5.scream bass5.grinder bass5.chainsaw bass5.blown bass5.burn bass5.warehouse bass5.gravel bass5.machine bass5.mirror bass5.preacher bass5.choir bass5.colour'
].map(t => t.split(' '));
LAB.roll = (rnd, wild, only) => {
  const T = LAB.TIERS[wild < 0.25 ? 0 : wild < 0.55 ? 1 : wild < 0.8 ? 2 : 3], id = only || T[Math.floor(rnd() * T.length)], [set, k] = id.split('.');
  const p = LAB[set][k](LAB.tools(rnd)), s = p.fx.filter(f => XTYPES[f.typ] === 'sat').pop();
  if (s) s.p7 = clamp(s.p7 + LAB.TRIM[id] / 24.08, 0, 1);
  return { p, id: k };
};

return LAB;})();
