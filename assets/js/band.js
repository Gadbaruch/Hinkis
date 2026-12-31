// Fifteen letters, fifteen characters. Nothing is a repitched copy of anything
// else. All synthesised once into short buffers, then played back.
//   G 808          A wobble bass    D djembe
//   B brass stab   a kalimba        r robot saying "Gad"   u plunger trumpet
//   c soul chord   h scratch
//   H hi hat       i cowbell        n electronic snare
//   k boom bap kick   i boink       s boom bap snare
window.GadBand = (function () {
  const BPM = 142, SWING = 0.55;          // the off sixteenth lands at 55% of the eighth
  const STEP = 60 / BPM / 4, LATE = (SWING * 2 - 1) * STEP;
  // Only drums and bass, half time and full of holes: the tune is left to
  // whoever plays. Four bars; numbers are letters, counted from the G of GAD.
  const SCORE = {
    0:  'x............... ..........x..... x............... ..........x.....',   // 808
    9:  'x.x.x.x.x.x.xxxx x.x.x.x.x.x.x.x. x.x.xxx.x.x.x.x. x.x.x.x.x.x.xxxx',   // hat
    11: '................ ................ ................ ..............x.',   // electronic snare
    12: 'x.....x......... ..x.......x..... x.....x......x.. ..x.......x.....',   // kick
    14: '........x....... ........x....... ........x....... ........x.......',   // snare
  };
  const loop = Object.entries(SCORE).map(([i, s]) => [+i, [...s.replace(/ /g, '')].flatMap((c, n) => (c === 'x' ? [n] : []))]);

  // ── Small DSP kit ──────────────────────────────────────────
  const TAU = Math.PI * 2, rnd = () => Math.random() * 2 - 1;
  function blep(p, d) {
    if (p < d) { p /= d; return p + p - p * p - 1; }
    if (p > 1 - d) { p = (p - 1) / d; return p * p + p + p + 1; }
    return 0;
  }
  const make = sr => {
    const render = (len, fn) => {
      const n = Math.floor(len * sr), a = new Float32Array(n), tail = 0.006 * sr;
      for (let i = 0; i < n; i++) a[i] = fn(i / sr, i) * Math.min(1, (n - i) / tail);
      return a;
    };
    const saw = (p = Math.random()) => { return f => { const d = f / sr; p = (p + d) % 1; return 2 * p - 1 - blep(p, d); }; };
    // State variable filter; returns [low, band, high].
    const svf = () => {
      let a = 0, b = 0;
      return (x, f, q) => {
        const g = Math.tan(Math.PI * Math.min(f, sr * 0.45) / sr), k = 1 / q, h = 1 / (1 + g * (g + k));
        const v1 = h * (a + g * (x - b)), v2 = b + g * v1;
        a = 2 * v1 - a; b = 2 * v2 - b;
        return [v2, v1 * k, x - k * v1 - v2];
      };
    };
    return { render, saw, svf };
  };

  const bump = (t, at, w) => Math.exp(-(((t - at) / w) ** 2));
  const clamp01 = x => Math.max(0, Math.min(1, x));

  const SOUNDS = [
    // G: a dirty 808, long and overdriven, with a drop at the front.
    ({ render, svf, sr }) => {
      const hp = svf(); let p = 0;
      return render(1.15, t => {
        p += 55 * (1 + 1.6 * Math.exp(-t * 38)) / sr;
        const x = Math.sin(TAU * p) * Math.exp(-t * 1.5);
        const fuzz = hp(Math.tanh(14 * x + 3 * x * x) + 0.5 * Math.sin(9 * x), 170, 0.8)[2];
        return (Math.tanh(3 * x) + 0.62 * fuzz) * Math.exp(-t * 0.9) + 0.25 * rnd() * Math.exp(-t * 350);
      });
    },
    // A: a grimy wobble that talks in triplets. No sine sub, all teeth.
    ({ render, saw, svf, sr }) => {
      const v = [1, 1.012, 0.988, 2.01].map((r, i) => [saw(0.5 + i * 0.13), r]), lo = svf(), mid = svf(), hp = svf();
      let hold = 0;
      return render(0.95, (t, i) => {
        const f = 55 * (1 + 0.06 * Math.exp(-t * 9)), w = 0.5 - 0.5 * Math.cos(TAU * 7.1 * t);
        let x = Math.tanh(v.reduce((s, [o, r]) => s + o(f * r), 0) * 1.1);
        x = 0.75 * lo(x, 130 + 1900 * w * w, 4)[0] + 2.2 * mid(x, 380 + 1900 * w, 5)[1];
        x = Math.tanh(x * 3.4);
        if (i % 4 === 0) hold = Math.round(x * 14) / 14;      // cheap converter grit
        return hp(0.6 * x + 0.4 * hold, 60, 0.7)[2] * clamp01(t / 0.006) * clamp01((0.95 - t) / 0.2);
      });
    },
    // D: a djembe, an open tone with a slap on the skin.
    ({ render, svf }) => {
      const slap = svf(); let p = 0, q = 0, r = 0;
      return render(0.5, (t) => {
        const f = 172 * (1 + 0.22 * Math.exp(-t * 32)) / kitRate;
        p += f; q += f * 1.98; r += f * 3.16;
        return Math.sin(TAU * p) * Math.exp(-t * 11) + 0.5 * Math.sin(TAU * q) * Math.exp(-t * 24) + 0.35 * Math.sin(TAU * r) * Math.exp(-t * 38)
          + 3.4 * slap(rnd(), 1700, 1.3)[1] * Math.exp(-t * 80);
      });
    },
    // B: the Dirty Honkers brass stab. Five players, A minor seven, hard and short.
    ({ render, saw, svf }) => {
      const v = [220, 261.63, 329.63, 392, 440].map((f, i) => ({ f, a: saw(), b: saw(), lp: svf(), late: 0.004 * i }));
      const bell = svf(), hp = svf(), len = 0.36;
      return render(len, t => {
        let x = 0;
        v.forEach(({ f, a, b, lp, late }) => {
          const u = Math.max(0, t - late), hz = f * (1 - 0.07 * Math.exp(-u / 0.016)) * (1 - 0.13 * Math.max(0, (t - 0.25) / 0.11) ** 2);
          x += lp(a(hz) + 0.7 * b(hz * 1.006), 500 + 6500 * clamp01(u / 0.014) * Math.exp(-u * 7), 1)[0];
        });
        x = Math.tanh(0.55 * x + 0.5 * bell(x, 1900, 1.5)[1]);
        return hp(x, 170, 0.7)[2] * clamp01(t / 0.006) * (0.6 + 0.4 * Math.exp(-t * 25)) * clamp01((len - t) / 0.06);
      });
    },
    // a: a kalimba tine, with the bottle-cap buzz.
    ({ render }) => render(1, t => {
      const f = 659.25, body = Math.sin(TAU * f * t) * Math.exp(-t * 5);
      return body + 0.3 * Math.sin(TAU * f * 2.92 * t) * Math.exp(-t * 26) + 0.22 * Math.sin(TAU * f * 5.6 * t) * Math.exp(-t * 60)
        + 0.16 * Math.sign(body) * Math.abs(Math.sin(TAU * f * 4 * t)) * Math.exp(-t * 11) + 0.3 * Math.sin(TAU * 196 * t) * Math.exp(-t * 45);
    }),
    // r: a robot that says "Gad".
    ({ render, saw, svf }) => {
      const src = saw(), src2 = saw(), F = [svf(), svf(), svf()], len = 0.62;
      return render(len, t => {
        // g: a click, then the formants open from a pinch; d: they close again.
        const open = clamp01((t - 0.03) / 0.07), shut = clamp01((t - 0.42) / 0.07);
        const f1 = 260 + 500 * open - 480 * shut, f2 = 2050 - 830 * open + 560 * shut, f3 = 2500 + 120 * shut;
        const x = (src(110) + 0.7 * src2(164.81)) * (0.75 + 0.25 * Math.sign(Math.sin(TAU * 55 * t)));
        const voice = clamp01((t - 0.025) / 0.012) * clamp01((0.5 - t) / 0.03);
        const y = 1.5 * F[0](x, f1, 6)[1] + 1.15 * F[1](x, f2, 9)[1] + 0.6 * F[2](x, f3, 9)[1];
        return Math.tanh(2 * y) * voice + rnd() * (0.4 * bump(t, 0.016, 0.006) + 0.3 * bump(t, 0.545, 0.008));
      });
    },
    // u: a trumpet with a plunger, going "wah-wah".
    ({ render, saw, svf }) => {
      const s = saw(), a = svf(), b = svf(), hp = svf(), len = 0.62;
      return render(len, t => {
        const hand = Math.max(bump(t, 0.13, 0.06), 0.95 * bump(t, 0.4, 0.09));
        const f = 523.25 * (1 - 0.1 * Math.exp(-t / 0.03)) * (1 + 0.013 * Math.sin(TAU * 6.2 * t) * clamp01((t - 0.2) / 0.15));
        const x = s(f) * (1 + 0.35 * Math.sin(TAU * 27 * t));
        const y = 1.4 * a(x, 480 + 1150 * hand, 4)[1] + b(x, 1100 + 1700 * hand, 5)[1];
        return hp(Math.tanh(1.8 * y), 350, 0.7)[2] * (0.35 + 0.65 * hand) * clamp01(t / 0.012) * clamp01((len - t) / 0.08);
      });
    },
    // c: a warm electric piano, A minor nine.
    ({ render }) => {
      const notes = [110, 196, 261.63, 329.63, 493.88];
      return render(1.7, t => {
        let x = 0;
        notes.forEach((f, i) => {
          const u = t - i * 0.009; if (u < 0) return;
          const tine = Math.sin(TAU * f * 14 * u) * 0.25 * Math.exp(-u * 22);
          x += Math.sin(TAU * f * u + (1.5 * Math.exp(-u * 5) + 0.25) * Math.sin(TAU * f * u) + tine) * Math.exp(-u * 1.9) * clamp01(u / 0.003);
        });
        return Math.tanh(0.42 * x) * (1 - 0.22 * (0.5 - 0.5 * Math.cos(TAU * 4.7 * t))) * clamp01((1.7 - t) / 0.3);
      });
    },
    // h: a record pushed and pulled back.
    ({ render, saw, svf }) => {
      const s = saw(), bp = svf(), len = 0.24;
      return render(len, t => {
        const v = t < 0.1 ? Math.sin(Math.PI * t / 0.1) : 0.8 * Math.sin(Math.PI * (t - 0.1) / 0.14);
        return Math.tanh(2.6 * bp(0.6 * s(60 + 620 * v) + 0.7 * rnd(), 350 + 2900 * v, 2.4)[1]) * v;
      });
    },
    // H: a tight hi hat.
    ({ render, saw, svf }) => {
      const o = [3170, 4210, 5430, 6790, 8120].map(f => [saw(), f]), hp = svf();
      return render(0.06, t => hp(o.reduce((s, [w, f]) => s + w(f), 0) * 0.16 + rnd() * 0.5, 6800, 0.8)[2] * Math.exp(-t * 80));
    },
    // i: a cowbell.
    ({ render, saw, svf }) => {
      const a = saw(0), a2 = saw(0.5), b = saw(0), b2 = saw(0.5), bp = svf();
      return render(0.42, t => Math.tanh(2 * bp((a(562) - a2(562)) + (b(845) - b2(845)), 1700, 1.1)[1]) * (0.6 * Math.exp(-t * 60) + 0.4 * Math.exp(-t * 11)));
    },
    // n: an electronic snare, a laser zap into gated noise.
    ({ render, svf }) => {
      const bp = svf(); let p = 0;
      return render(0.24, t => {
        p += (190 + 1500 * Math.exp(-t * 55)) / kitRate;
        const gate = t < 0.15 ? 1 : Math.exp(-(t - 0.15) * 90);
        return Math.tanh(1.1 * Math.sin(TAU * p) * Math.exp(-t * 18) + 1.7 * bp(rnd(), 4200 - 6000 * t, 0.9)[1] * gate * 0.8);
      });
    },
    // k: a boom bap kick, short and round, with a knock.
    ({ render, svf }) => {
      const lp = svf(); let p = 0;
      return render(0.24, t => {
        p += (62 + 120 * Math.exp(-t * 60)) / kitRate;
        return Math.tanh(2.6 * Math.sin(TAU * p) * Math.exp(-t * 15) + 1.6 * lp(rnd(), 1800, 0.9)[0] * Math.exp(-t * 110) + 1.3 * Math.sin(TAU * 410 * t) * Math.exp(-t * 80));
      });
    },
    // i: boink.
    ({ render }) => {
      let p = 0;
      return render(0.5, t => {
        const f = 260 + 420 * (1 - Math.exp(-t * 9)) + 190 * Math.exp(-t * 5) * Math.sin(TAU * 17 * t);
        p += f / kitRate;
        return (Math.sin(TAU * p) + 0.35 * Math.sin(TAU * 2 * p) + 0.2 * Math.sin(TAU * 3 * p)) * Math.exp(-t * 7.5);
      });
    },
    // s: a boom bap snare off a dusty sampler.
    ({ render, svf }) => {
      const a = svf(), b = svf(); let hold = 0, p = 0;
      const every = Math.max(1, Math.round(kitRate / 22000));
      return render(0.26, (t, i) => {
        p += (188 + 70 * Math.exp(-t * 70)) / kitRate;
        const n = rnd(), x = Math.tanh(1.5 * (0.55 * Math.sin(TAU * p) * Math.exp(-t * 34) + 2.3 * b(n, 2300, 0.8)[1] * Math.exp(-t * 17) + 0.8 * a(n, 3500, 0.8)[2] * Math.exp(-t * 26)));
        if (i % every === 0) hold = Math.round(x * 40) / 40;
        return hold;
      });
    },
  ];
  const kitRate = 44100;

  // ── Play it ────────────────────────────────────────────────
  // A letter cuts its own last hit; the two basses also cut each other.
  const GROUP = i => (i < 2 ? 0 : i);
  const LEVEL = [.62, .5, .62, .62, .42, .6, .5, .5, .42, .36, .3, .5, .8, .5, .72];
  const ROOM = [0, .05, .18, .22, .4, .3, .35, .3, .2, .02, .15, .25, 0, .35, .1];
  const DRUMS = new Set([2, 9, 10, 11, 12, 14]);
  // The sounds are made one at a time while the page is idle, so the first tap
  // does not have to wait for all of them. Whatever is missing by then is made on the spot.
  const made = [], kit = { ...make(kitRate), sr: kitRate };
  function sample(i) {
    if (!made[i]) {
      const a = SOUNDS[i](kit), top = a.reduce((m, x) => Math.max(m, Math.abs(x)), 0);
      made[i] = a.map(x => x / top * LEVEL[i]);
    }
    return made[i];
  }
  function warm(i = 0) {
    if (i >= SOUNDS.length) return;
    const next = () => { sample(i); warm(i + 1); };
    window.requestIdleCallback ? requestIdleCallback(next, { timeout: 1500 }) : setTimeout(next, 60);
  }
  function band(ctx, dest) {
    const sr = ctx.sampleRate;
    const buffers = SOUNDS.map((_, i) => {
      const a = sample(i), b = ctx.createBuffer(1, a.length, kitRate);
      b.getChannelData(0).set(a);
      return b;
    });

    const glue = ctx.createWaveShaper(), curve = new Float32Array(2049);
    for (let i = 0; i < 2049; i++) curve[i] = Math.tanh((i / 1024 - 1) * 1.5) / Math.tanh(1.5);
    glue.curve = curve; glue.oversample = '2x';
    const comp = ctx.createDynamicsCompressor(), master = ctx.createGain();
    comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.008; comp.release.value = 0.12;
    master.gain.value = 0.68;
    comp.connect(glue).connect(master).connect(dest);
    const drums = ctx.createGain(), tune = ctx.createGain(), room = ctx.createConvolver();
    drums.gain.value = 0.8; tune.gain.value = 0.8;
    drums.connect(comp); tune.connect(comp); room.connect(tune);
    const n = Math.floor(sr * 1.3), ir = ctx.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { l += 0.3 * (rnd() - l); d[i] = l * Math.exp(-i / sr * 4.5); } }
    room.buffer = ir;

    const last = {};
    return function hit(i, t, level = 1) {
      const s = ctx.createBufferSource(), g = ctx.createGain(), group = GROUP(i);
      s.buffer = buffers[i];
      s.playbackRate.value = 1 + rnd() * 0.003;
      g.gain.setValueAtTime(level, t);
      const old = last[group];
      if (old && old.t < t) old.g.gain.setTargetAtTime(0, t, 0.006);
      last[group] = { g, t };
      s.connect(g).connect(DRUMS.has(i) ? drums : tune);
      if (ROOM[i]) { const r = ctx.createGain(); r.gain.value = ROOM[i]; g.connect(r).connect(room); }
      if (i === 12) {               // the kick pushes the rest down for a moment
        tune.gain.setTargetAtTime(0.42, t, 0.004);
        tune.gain.setTargetAtTime(0.8, t + 0.05, 0.06);
      }
      s.start(t);
    };
  }
  // Swung time and accent of a step.
  const at = s => (s % 2 ? LATE : 0);
  const accent = (i, s) => (i !== 9 ? (s % 2 ? 0.88 : 1) : s % 4 === 0 ? 1 : s % 2 ? 0.55 : 0.8);
  return { band, warm, loop, STEPS: 64, STEP, at, accent };
})();
