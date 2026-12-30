(() => {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const INK = '#08060D', Y = '#FFF500', P = '#A514FF', C = '#2BF5EA';

  /* ---------- sound ---------- */
  let ac, out, noise, bus = null; // bus: where the next sound goes, if not straight out
  function audio() {
    if (!ac) {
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
  const kick = (t, v = .9) => tone(t, 150, { type: 'sine', v, len: .28, to: 46, slide: .09 });
  const snare = (t, v = .4) => { hiss(t, { v, len: .16, type: 'bandpass', f: 2200 }); tone(t, 210, { type: 'triangle', v: v * .7, len: .09, to: 150, slide: .06 }); };
  const hat = (t, v = .14, len = .035) => hiss(t, { v, len });
  const clap = (t, v = .4) => [0, .012, .026].forEach((d, i) => hiss(t + d, { v: i < 2 ? v * .6 : v, len: i < 2 ? .012 : .14, type: 'bandpass', f: 1500, q: 1.4 }));
  const stab = (t, notes, len = .3, v = .07) => notes.forEach(n => { tone(t, hz(n), { v, len, cut: 2600 }); tone(t, hz(n) * 1.005, { type: 'square', v: v * .5, len, cut: 1800 }); });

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
  function solo(keep) { [...loops].forEach(l => l !== keep && stop(l)); if (keep !== tape) tape.off(); }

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

  /* ---------- Infinite Crate: real samples ---------- */
  const tape = { el: new Audio(), btn: null, off() { if (!tape.btn) return; tape.el.pause(); tape.btn.setAttribute('aria-pressed', false); tape.btn.style.removeProperty('--at'); tape.btn = null; } };
  tape.el.addEventListener('ended', () => tape.off());
  tape.el.addEventListener('timeupdate', () => tape.btn && tape.btn.style.setProperty('--at', 100 * tape.el.currentTime / (tape.el.duration || 1) + '%'));
  $$('.crate button').forEach(b => b.addEventListener('click', () => {
    const same = tape.btn === b; tape.off(); if (same) return;
    solo(tape); tape.btn = b; b.setAttribute('aria-pressed', true);
    tape.el.src = b.dataset.src; tape.el.play().catch(() => tape.btn === b && tape.off());
  }));

  /* ---------- WaveRider: drag a wave ---------- */
  if ($('#wave')) {
    const cv = $('#wave'), g = cv.getContext('2d'), pos = { x: .45, y: .45 };
    const SCALE = [29, 32, 34, 36, 39, 41, 44, 46, 48, 51, 53, 56, 58, 60, 63, 65];
    let v = null, id = 0, ph = 0, amp = .35;
    const shape = (p, m) => { const s = Math.sin(p), w = 1 - ((p / Math.PI) % 2 + 2) % 2; return s * (1 - m) + (w + Math.sin(p * 3) * .35) * m * .8; };
    function paintWave() {
      const w = cv.width, h = cv.height, m = 1 - pos.y, turns = 1.5 + pos.x * 5;
      g.fillStyle = '#3A0B86'; g.fillRect(0, 0, w, h);
      const y = x => h * .55 - shape(x / w * turns * Math.PI * 2 + ph, m) * h * .3 * amp * (.6 + .4 * Math.sin(x / w * Math.PI));
      g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 3) g.lineTo(x, y(x)); g.lineTo(w, h); g.closePath();
      g.fillStyle = Y; g.fill(); g.lineWidth = w * .018; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke();
      const cx = pos.x * w; g.beginPath(); g.arc(cx, y(cx) - w * .045, w * .036, 0, 7); g.fillStyle = v ? '#fff' : P; g.fill(); g.stroke();
    }
    function ride() { id = 0; ph -= .12; amp += ((v ? 1 : .35) - amp) * .12; paintWave(); if (v || amp > .36) id = requestAnimationFrame(ride); }
    const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = r.width * d; cv.height = r.height * d; paintWave(); };
    function set() {
      if (!v) return;
      const t = ac.currentTime, f = hz(SCALE[Math.min(SCALE.length - 1, Math.floor(pos.x * SCALE.length))]), m = 1 - pos.y;
      v.os.forEach(([o, r]) => o.frequency.setTargetAtTime(f * r, t, .03));
      v.lp.frequency.setTargetAtTime(180 * 2 ** (m * 5.6), t, .04); v.fm.gain.setTargetAtTime(f * m * 1.6, t, .05);
    }
    function on() {
      if (v) return; audio(); solo();
      const amp = ac.createGain(), lp = ac.createBiquadFilter(), fm = ac.createGain(), t = ac.currentTime;
      lp.type = 'lowpass'; lp.Q.value = 6; fm.gain.value = 0; amp.gain.setValueAtTime(.0001, t); amp.gain.exponentialRampToValueAtTime(.2, t + .04);
      const mod = ac.createOscillator(); mod.connect(fm);
      const os = [[mod, 2]];
      [[1, 'sawtooth'], [1.007, 'sawtooth'], [.5, 'square']].forEach(([r, type]) => { const o = ac.createOscillator(); o.type = type; fm.connect(o.frequency); o.connect(lp); os.push([o, r]); });
      lp.connect(amp).connect(out); v = { os, lp, fm, amp }; set(); os.forEach(([o]) => o.start(t));
      if (!id) id = requestAnimationFrame(ride);
    }
    function off() { if (!v) return; const t = ac.currentTime; v.amp.gain.cancelScheduledValues(t); v.amp.gain.setTargetAtTime(.0001, t, .07); v.os.forEach(([o]) => o.stop(t + .5)); v = null; }
    const at = e => { const r = cv.getBoundingClientRect(); pos.x = Math.min(.999, Math.max(0, (e.clientX - r.left) / r.width)); pos.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)); set(); };
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); at(e); on(); });
    cv.addEventListener('pointermove', e => v && at(e));
    ['pointerup', 'pointercancel', 'lostpointercapture', 'blur', 'keyup'].forEach(n => cv.addEventListener(n, off));
    cv.addEventListener('keydown', e => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
      e.preventDefault(); pos.x = Math.min(.999, Math.max(0, pos.x + d[0] / 16)); pos.y = Math.min(1, Math.max(0, pos.y + d[1] / 16)); on(); set();
    });
    new ResizeObserver(size).observe(cv); window.addEventListener('blur', off);
  }

  /* ---------- ChordMaster: one key, one chord ---------- */
  if ($('#chords')) {
    const box = $('#chords'), piano = $('#piano');
    const CH = [['Fm9', [41, 56, 60, 63, 67]], ['D♭maj7', [37, 56, 60, 61, 65]], ['A♭maj7', [44, 55, 60, 63, 67]], ['E♭6', [39, 55, 58, 60, 63]],
      ['B♭m9', [46, 56, 60, 61, 65]], ['Cm7', [36, 55, 58, 60, 63]], ['D♭maj9', [37, 53, 56, 60, 63]], ['C7♯9', [36, 52, 58, 63, 67]]];
    const COL = ['b-y', 'b-c', 'b-p', 'b-w', 'b-c', 'b-p', 'b-w', 'b-y'];
    let held = null, keys = {}, html = '', w = 0;
    const black = n => [1, 3, 6, 8, 10].includes(n % 12);
    for (let n = 36; n < 72; n++) if (!black(n)) html += `<rect data-n="${n}" x="${w++ * 10}" width="9.4" height="34"/>`;
    w = 0; for (let n = 36; n < 72; n++) black(n) ? html += `<rect data-n="${n}" x="${w * 10 - 3.3}" width="6" height="21" class="bk"/>` : w++;
    piano.innerHTML = html; piano.querySelectorAll('rect').forEach(r => { keys[r.dataset.n] = r; r.base = r.classList.contains('bk') ? INK : '#fff'; r.setAttribute('fill', r.base); });
    const show = (notes = []) => Object.entries(keys).forEach(([n, r]) => r.setAttribute('fill', notes.includes(+n) ? P : r.base));
    function release() {
      if (!held) return; const t = ac.currentTime;
      held.g.gain.cancelScheduledValues(t); held.g.gain.setTargetAtTime(.0001, t, .12); held.os.forEach(o => o.stop(t + .9));
      held.b.classList.remove('hit'); held = null; show();
    }
    function press(b) {
      if (held && held.b === b) return; release(); audio(); solo();
      const notes = CH[b.dataset.i][1], g = ac.createGain(), lp = ac.createBiquadFilter(), t = ac.currentTime, os = [];
      lp.type = 'lowpass'; lp.frequency.setValueAtTime(4200, t); lp.frequency.exponentialRampToValueAtTime(1100, t + 1.2);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.085, t + .02);
      notes.forEach((n, i) => [['sawtooth', 1], ['square', 1.004]].forEach(([type, r]) => { const o = ac.createOscillator(); o.type = type; o.frequency.value = hz(n) * r; o.connect(lp); o.start(t + i * .018); os.push(o); }));
      lp.connect(g).connect(out); held = { b, g, os }; b.classList.add('hit'); show(notes);
    }
    CH.forEach(([name], i) => { const b = document.createElement('button'); b.className = COL[i]; b.dataset.i = i; b.textContent = name; box.append(b); });
    const under = e => { const b = document.elementFromPoint(e.clientX, e.clientY); return b && b.closest('#chords button'); };
    box.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b) return; b.releasePointerCapture && b.hasPointerCapture(e.pointerId) && b.releasePointerCapture(e.pointerId); press(b); });
    box.addEventListener('pointermove', e => { if (held && (e.buttons || e.pointerType === 'touch')) { const b = under(e); b && press(b); } });
    ['pointerup', 'pointercancel', 'blur'].forEach(n => window.addEventListener(n, release));
    box.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(e.target); } });
    box.addEventListener('keyup', release); box.addEventListener('focusout', release);
    box.addEventListener('contextmenu', e => e.preventDefault());
  }

  /* ---------- SuperScaler: parts follow the chord ---------- */
  if ($('#follow')) {
    const box = $('#parents'), svg = $('#follow'), btn = $('#followPlay');
    const CH = [['Fm', [5, 8, 0, 3], 'b-c'], ['D♭', [1, 5, 8, 0], 'b-p'], ['E♭', [3, 7, 10, 1], 'b-w'], ['Cm', [0, 3, 7, 10], 'b-y']];
    // what was played, before SuperScaler moves it: [step, note]
    const TR = [{ c: C, lo: 60, n: [[0, 77], [2, 74], [3, 79], [6, 76], [8, 81], [10, 78], [11, 74], [14, 72]] }, { c: '#fff', lo: 48, n: [[1, 62], [4, 65], [7, 60], [9, 67], [12, 64], [15, 62]] }, { c: Y, lo: 36, n: [[0, 40], [3, 40], [6, 45], [10, 38], [13, 47]] }];
    let cur = 0; const near = (n, set) => { for (let d = 0; d < 7; d++) for (const s of [n - d, n + d]) if (set.includes((s % 12 + 12) % 12)) return s; return n; };
    const NS = 'http://www.w3.org/2000/svg', el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
    const head = el('rect', { y: 0, width: 5, height: 260, fill: P, x: -10 }); svg.append(head);
    TR.forEach(t => t.el = t.n.map(([s]) => { const r = el('rect', { x: s * 40 + 3, width: 34, height: 15, fill: t.c }); r.style.transition = 'transform .22s cubic-bezier(.2,.9,.3,1)'; svg.append(r); return r; }));
    const place = () => TR.forEach(t => { t.now = t.n.map(([, n]) => near(n, CH[cur][1])); t.now.forEach((n, i) => t.el[i].style.transform = `translateY(${236 - (n - 36) * 4.9}px)`); });
    const loop = {
      step(n, t) { const s = n % 16; if (s % 4 === 0) kick(t, .5); if (s % 4 === 2) hat(t, .1);
        TR.forEach((tr, k) => tr.n.forEach(([a], i) => { if (a !== s) return; const f = hz(tr.now[i]); k === 2 ? tone(t, f, { v: .4, len: .22, cut: 900, q: 4 }) : tone(t, f, { type: k ? 'square' : 'sawtooth', v: k ? .07 : .12, len: .2, cut: 3600 }); })); },
      frame(now) { head.setAttribute('x', Math.max(0, ((now - loop.t0) / STEP % 16) * 40)); },
      off() { btn.textContent = 'Play'; btn.setAttribute('aria-pressed', false); head.setAttribute('x', -10); }
    };
    CH.forEach(([name, , c], i) => { const b = document.createElement('button'); b.className = c; b.textContent = name; b.setAttribute('aria-pressed', i === 0);
      b.addEventListener('click', () => { cur = i; [...box.children].forEach((x, j) => x.setAttribute('aria-pressed', j === i)); place(); if (!loops.has(loop)) go(); }); box.append(b); });
    const go = () => { start(loop); btn.textContent = 'Stop'; btn.setAttribute('aria-pressed', true); };
    btn.addEventListener('click', () => loops.has(loop) ? stop(loop) : go()); place();
  }

  /* ---------- LiveQuantizer: pull hits to the grid ---------- */
  if ($('#tight')) {
    const svg = $('#tight'), btn = $('#tightPlay'), amt = $('#tightness'), NS = 'http://www.w3.org/2000/svg';
    const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); svg.append(e); return e; };
    for (let i = 0; i < 16; i++) el('rect', { x: i * 40, y: 0, width: i % 4 ? 2 : 5, height: 220, fill: i % 4 ? '#443a5c' : '#8a7ab5' });
    // lane, step, how late in steps (never early, so the sound can be scheduled on time)
    const HITS = [[2, 0, .1], [2, 7, .5], [2, 10, .42], [1, 4, .55], [1, 12, .38], ...[.3, .5, .12, .6, .35, .05, .55, .4].map((d, i) => [0, i * 2, d])];
    const COL = [C, '#fff', Y], bars = HITS.map(([l]) => el('rect', { y: 12 + l * 70, width: 20, height: 56, fill: COL[l] }));
    const late = h => h[2] * (1 - amt.value / 100);
    const place = () => bars.forEach((b, i) => b.setAttribute('x', (HITS[i][1] + late(HITS[i])) * 40));
    const head = el('rect', { y: 0, width: 5, height: 220, fill: P, x: -10 });
    const loop = {
      step(n, t) { const s = n % 16; HITS.forEach(h => { if (h[1] !== s) return; const at = t + late(h) * STEP; h[0] === 2 ? kick(at) : h[0] ? snare(at) : hat(at, .16); }); },
      frame(now) { head.setAttribute('x', Math.max(0, ((now - loop.t0) / STEP % 16) * 40)); },
      off() { btn.textContent = 'Play'; btn.setAttribute('aria-pressed', false); head.setAttribute('x', -10); }
    };
    const go = () => { start(loop); btn.textContent = 'Stop'; btn.setAttribute('aria-pressed', true); };
    amt.addEventListener('input', () => { place(); if (!loops.has(loop)) go(); });
    btn.addEventListener('click', () => loops.has(loop) ? stop(loop) : go()); place();
  }

  /* ---------- downloads and demos: other companies' code waits until it's wanted ---------- */
  let shop = false;
  const openShop = () => { if (shop) return; shop = true; const j = document.createElement('script'); j.src = 'https://gumroad.com/js/gumroad.js'; document.head.append(j); };
  document.querySelectorAll('a[href*="gumroad.com/l/"]').forEach(a => ['pointerenter', 'touchstart', 'focus'].forEach(e => a.addEventListener(e, openShop, { passive: true })));
  document.querySelectorAll('.film').forEach(f => f.addEventListener('click', () => {
    solo(); const v = document.createElement('iframe'), box = document.createElement('div');
    v.src = `https://www.youtube-nocookie.com/embed/${f.dataset.yt}?autoplay=1&rel=0`; v.allow = 'autoplay; fullscreen; encrypted-media'; v.allowFullscreen = true; v.title = f.querySelector('img').alt;
    box.className = 'film'; box.append(v); f.replaceWith(box); v.focus();
  }));
  document.querySelectorAll('audio').forEach(a => a.addEventListener('play', () => { solo(); document.querySelectorAll('audio').forEach(b => b !== a && b.pause()); }));
  document.querySelectorAll('video[data-loop]').forEach(v => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) v.controls = true; else v.play().catch(() => { v.controls = true; }); });

  document.addEventListener('visibilitychange', () => { if (document.hidden) solo(); });
})();
