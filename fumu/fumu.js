(() => {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const INK = '#08060D', Y = '#FFF500', P = '#A514FF', C = '#2BF5EA';

  /* ---------- sound ---------- */
  let ac, out, noise, bus = null; // bus: where the next sound goes, if not straight out
  function audio() {
    if (!ac) {
      try { navigator.audioSession.type = 'playback'; } catch {} // or the iPhone silent switch mutes it
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const limit = ac.createDynamicsCompressor();
      limit.threshold.value = -14; limit.ratio.value = 6;
      out = ac.createGain(); out.gain.value = .75;
      out.connect(limit).connect(ac.destination);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state !== 'running') ac.resume();
    return ac;
  }
  const env = (t, a, v, len) => {
    const g = ac.createGain();
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + a);
    g.gain.exponentialRampToValueAtTime(.0001, t + a + len);
    return g;
  };
  function tone(t, f, { type = 'sawtooth', v = .2, len = .2, a = .004, cut = 0, q = 1, to = 0, slide = 0 } = {}) {
    const o = ac.createOscillator(), g = env(t, a, v, len);
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + slide);
    let n = o;
    if (cut) {
      const b = ac.createBiquadFilter(); b.type = 'lowpass'; b.Q.value = q;
      b.frequency.setValueAtTime(cut, t); b.frequency.exponentialRampToValueAtTime(Math.max(120, cut * .25), t + a + len);
      n = o.connect(b);
    }
    n.connect(g).connect(bus || out); o.start(t); o.stop(t + a + len + .05);
  }
  function hiss(t, { v = .2, len = .05, type = 'highpass', f = 7000, q = .7 } = {}) {
    const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = env(t, .001, v, len);
    s.buffer = noise; b.type = type; b.frequency.value = f; b.Q.value = q;
    s.connect(b).connect(g).connect(bus || out); s.start(t, Math.random() * .5); s.stop(t + len + .05);
  }
  const hat = (t, v = .14, len = .035) => hiss(t, { v, len });
  const clap = (t, v = .4) => [0, .012, .026].forEach((d, i) => hiss(t + d, { v: i < 2 ? v * .6 : v, len: i < 2 ? .012 : .14, type: 'bandpass', f: 1500, q: 1.4 }));

  /* one clock, used by every looping toy */
  const BPM = 100, STEP = 60 / BPM / 4;
  const seen = []; // [time, fn]: draw when the sound is actually heard
  const see = (t, fn) => seen.push([t, fn]);
  const loops = new Set();
  let timer = 0, raf = 0;
  function tick() {
    for (const l of loops) while (l.next < ac.currentTime + .12) {
      const swing = l.swing && l.n % 2 ? STEP * .16 : 0;
      l.step(l.n, l.next + swing); l.n++; l.next += STEP;
    }
  }
  function draw() {
    const now = ac.currentTime;
    for (let i = seen.length - 1; i >= 0; i--) if (seen[i][0] <= now) seen.splice(i, 1)[0][1]();
    for (const l of loops) l.frame && l.frame(now);
    raf = loops.size || seen.length ? requestAnimationFrame(draw) : 0;
  }
  function start(l, lead = .06) {
    audio(); solo(l);
    l.n = 0; l.next = l.t0 = ac.currentTime + lead; loops.add(l);
    if (!timer) timer = setInterval(tick, 25);
    tick(); if (!raf) raf = requestAnimationFrame(draw);
  }
  function stop(l) {
    if (!loops.delete(l)) return;
    l.off && l.off();
    if (!loops.size) { clearInterval(timer); timer = 0; }
  }
  // only one thing loops at a time
  function solo(keep) { [...loops].forEach(l => l !== keep && stop(l)); }

  /* ---------- the logo: a looper ----------
     Every tap makes one sound, right away, and is written to the nearest 16th.
     Each piece has its own loop and plays one note at a time. */
  const LEN = { drums: 16, clap: 16, hats: 8, perc: 12, bass: 16, chords: 16, arp: 12, lead: 16 };
  // the roof tip swaps the sounds and the key, and keeps the rhythm you tapped
  const KITS = [
    { root: 41, scale: [0, 3, 5, 7, 10], ch: [[53, 56, 60, 63], [49, 56, 60, 65], [51, 55, 58, 65], [48, 55, 58, 63]], wave: 'sawtooth', drum: 1 },
    { root: 38, scale: [0, 2, 4, 7, 9], ch: [[54, 57, 61, 64], [55, 59, 62, 66], [57, 61, 64, 69], [54, 59, 62, 69]], wave: 'square', drum: 1.35 },
    { root: 36, scale: [0, 2, 3, 7, 8], ch: [[51, 55, 58, 62], [48, 53, 56, 63], [50, 55, 58, 65], [51, 56, 60, 67]], wave: 'triangle', drum: .8 }
  ];
  let kit = 0;
  const deg = (i, oct) => { const s = KITS[kit].scale; return hz(KITS[kit].root + 12 * (oct + Math.floor(i / 5)) + s[i % 5]); };
  // which note comes next each time you tap the same piece
  const TUNE = { bass: [0, 0, 3, 1, 4, 2], arp: [0, 2, 4, 6, 3, 5], lead: [0, 2, 3, 5, 4, 1], chords: [0, 1, 2, 3], perc: [0, 2, 1, 3], hats: [0, 0, 0, 1], drums: [0], clap: [0] };
  const SOUND = {
    drums(t) { const d = KITS[kit].drum; tone(t, 150 * d, { type: 'sine', v: .95, len: .3, to: 46 * d, slide: .09 }); hiss(t, { v: .1, len: .012, f: 3000 }); },
    clap(t) { clap(t, .5); hiss(t, { v: .16, len: .12, type: 'bandpass', f: 2400 * KITS[kit].drum }); },
    hats(t, i) { hat(t, .24, i ? .2 : .04); },
    perc(t, i) { const f = [330, 262, 392, 440][i] * KITS[kit].drum; tone(t, f, { type: 'sine', v: .42, len: .14, to: f * .82, slide: .06 }); },
    bass(t, i) { const f = deg(i, 0); tone(t, f, { type: kit === 1 ? 'square' : 'sawtooth', v: .42, len: .26, cut: 1000, q: 5 }); tone(t, f, { type: 'sine', v: .3, len: .26 }); },
    chords(t, i) { KITS[kit].ch[i].forEach(n => { tone(t, hz(n), { v: .085, len: .34, cut: 2800 }); tone(t, hz(n) * 1.005, { type: KITS[kit].wave, v: .05, len: .34, cut: 2000 }); }); },
    arp(t, i) { const f = deg(i, 3); tone(t, f, { type: 'square', v: .12, len: .15, cut: 4600 }); tone(t, f * 2, { type: 'sine', v: .06, len: .22 }); },
    lead(t, i) { const f = deg(i, 2); tone(t, f, { type: KITS[kit].wave, v: .2, len: .3, cut: 5200, q: 3 }); tone(t, f * 1.007, { type: 'square', v: .07, len: .3, cut: 3000 }); }
  };
  const lanes = Object.fromEntries(Object.keys(LEN).map(n => [n, { notes: new Map(), taps: 0, voice: null, skip: -1 }]));
  const past = []; // for undo
  const logo = $('#logo'), pieces = $$('#logo .pc'), pieceOf = n => logo.querySelector(`[data-part=${n}]`);
  const tell = (type, detail) => dispatchEvent(new CustomEvent('fumu:' + type, { detail })); // the page and the 3D logo listen
  // soft flash, never faster than about twice a second per piece
  const last = {}, calm = matchMedia('(prefers-reduced-motion: reduce)');
  function flash(name) {
    tell('hit', name);
    const now = performance.now();
    if (!logo || calm.matches || now - (last[name] || 0) < 420) return;
    last[name] = now;
    pieceOf(name).animate([{ fill: '#fff' }, {}], { duration: 340, easing: 'ease-out' });
  }
  // one voice per piece: a new note cuts the one before it
  function fire(name, i, t) {
    const l = lanes[name], g = ac.createGain(), v = l.voice;
    if (v && v.t <= t) { v.g.gain.setValueAtTime(1, t); v.g.gain.linearRampToValueAtTime(0, t + .008); }
    g.connect(out); bus = g; SOUND[name](t, i); bus = null; l.voice = { g, t };
  }
  const looper = {
    step(n, t) {
      see(t, () => tell('step', n % 16));
      for (const name in lanes) {
        const l = lanes[name], i = l.notes.get(n % LEN[name]);
        if (i === undefined || l.skip === n) continue;
        fire(name, i, t); see(t, () => flash(name));
      }
    },
    off() { state(); }
  };
  const count = () => Object.values(lanes).reduce((a, l) => a + l.notes.size, 0);
  function state() {
    const on = new Set(Object.keys(lanes).filter(n => lanes[n].notes.size));
    tell('live', { on, playing: loops.has(looper), notes: count() });
    if (logo) pieces.forEach(p => p.classList.toggle('has', on.has(p.dataset.part)));
  }
  function run(lead) { start(looper, lead); state(); }
  function tap(name) {
    audio();
    if (name === 'mix') {
      kit = (kit + 1) % KITS.length; flash('mix');
      if (!loops.has(looper)) { bus = null; SOUND.chords(ac.currentTime + .01, 0); }
      return;
    }
    const l = lanes[name], i = TUNE[name][l.taps++ % TUNE[name].length], going = loops.has(looper), now = ac.currentTime;
    let n = 0, at = now;
    if (going) {
      // people tap along with what they hear, which is a little behind the clock
      n = Math.max(0, Math.round((now - Math.min(.25, ac.outputLatency || ac.baseLatency || 0) - looper.t0) / STEP));
      at = Math.max(now, looper.t0 + n * STEP);
    }
    const s = n % LEN[name];
    past.push({ name, s, was: l.notes.get(s) }); l.notes.set(s, i);
    if (!going) { l.skip = -1; run(.012); return; }
    l.skip = n; fire(name, i, at); flash(name); state();
  }
  function undo() {
    const p = past.pop(); if (!p) return;
    const l = lanes[p.name]; l.taps = Math.max(0, l.taps - 1);
    p.was === undefined ? l.notes.delete(p.s) : l.notes.set(p.s, p.was);
    if (!count()) stop(looper); state();
  }
  function clear() { for (const n in lanes) { lanes[n].notes.clear(); lanes[n].taps = 0; } past.length = 0; stop(looper); state(); }
  window.FUMU = { tap, undo, clear, toggle() { loops.has(looper) ? stop(looper) : count() && run(.06); }, awake: () => !!ac && ac.state === 'running', lanes, STEP };
  pieces.forEach(p => {
    p.addEventListener('pointerdown', () => tap(p.dataset.part));
    p.addEventListener('click', e => { if (!e.detail) tap(p.dataset.part); }); // screen readers
    p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) tap(p.dataset.part); } });
  });

  document.addEventListener('visibilitychange', () => { if (document.hidden) solo(); });
})();
