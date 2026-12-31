// The name as an instrument: fifteen letters, fifteen sounds (see band.js).
// The letters stretch toward the pointer and otherwise stand still. The
// first one you play starts the loop; from then on whatever you play is snapped
// to sixteenths and repeats. The stop button clears it all.
(function () {
  const root = document.querySelector('.play');
  const stage = document.getElementById('play-stage');
  if (!root || !stage) return;

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { FONTS, glyph, fit, ready, loaded } = window.Stretch;
  const Y = '#FFE500', M = '#EE1888', A = '#00CCEE', P = '#A020EE', K = '#0D0D0D', W = '#FFFFFF';
  const PAIRS = [[Y, K], [M, Y], [A, K], [P, Y], [K, A], [W, M], [K, Y], [P, W]];
  const ROWS = [
    { word: 'GAD', font: 0, colors: [0, 1, 2] },
    { word: 'Baruch', font: 1, colors: [3, 5, 4, 0, 1, 2] },
    { word: 'Hinkis', font: 2, colors: [2, 6, 1, 5, 3, 0] },
  ];
  const ROW_BASE = [1.35, 1, 1];

  // ── Letters ────────────────────────────────────────────────
  const keys = [];
  const rows = ROWS.map((r, ri) => {
    const el = document.createElement('div');
    el.className = 'play-row';
    const list = [...r.word].map((ch, ci) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'key';
      b.setAttribute('aria-label', 'Play ' + ch.toUpperCase());
      const g = glyph(ch);
      b.append(g.svg);
      el.append(b);
      const k = { i: keys.length, ch, ri, ci, el: b, g, font: r.font, pair: r.colors[ci],
        w: 1, v: 0, dressed: -1e9 };
      b.dataset.i = k.i;
      keys.push(k);
      return k;
    });
    stage.append(el);
    return { el, keys: list, h: ROW_BASE[ri], v: 0 };
  });

  function dress(k) {
    fit(k.g, k.font);
    k.el.style.setProperty('--k-bg', PAIRS[k.pair][0]);
    k.el.style.setProperty('--k-fg', PAIRS[k.pair][1]);
  }
  const other = (n, not) => (not + 1 + Math.floor(Math.random() * (n - 1))) % n;

  function react(k, force) {
    document.dispatchEvent(new CustomEvent('gad:hit', { detail: k.i }));   // face.js moves to it
    if (!calm) { k.v += 0.2 * force; rows[k.ri].v += 0.035 * force; }
    // Redress at most every 0.7s per tile, so a fast loop never strobes.
    const now = performance.now();
    if (now - k.dressed < 700) return;
    k.dressed = now;
    // Bebas has no dotted i: stretched, it is just a bar.
    do k.font = other(FONTS.length, k.font); while (k.ch === 'i' && k.font === 0);
    const beside = [keys[k.i - 1], keys[k.i + 1]].filter(n => n && n.ri === k.ri).map(n => PAIRS[n.pair][0]);
    do k.pair = other(PAIRS.length, k.pair); while (beside.includes(PAIRS[k.pair][0]));
    dress(k);
  }

  // ── Stretch ────────────────────────────────────────────────
  let pointer = null, visible = true, raf = 0;
  const bell = (d, s) => Math.exp(-(d * d) / (2 * s * s));

  function layout() {
    stage.style.gridTemplateRows = rows.map(r => `minmax(0,${(r.h * 100).toFixed(2)}fr)`).join(' ');
    rows.forEach(r => {
      r.el.style.gridTemplateColumns = r.keys.map(k => `minmax(0,${(k.w * 100).toFixed(2)}fr)`).join(' ');
    });
  }
  function frame() {
    raf = 0;
    while (cues.length && ctx && cues[0].t <= ctx.currentTime) { const c = cues.shift(); react(keys[c.i], c.f || 1); }
    if (!calm) {
      let moving = false;
      rows.forEach((r, ri) => {
        const near = pointer ? bell(pointer.y * 3 - ri - 0.5, 0.75) : 0;
        const th = ROW_BASE[ri] + near * 0.9;
        r.v = (r.v + (th - r.h) * 0.045) * 0.8;
        r.h = Math.max(0.3, r.h + r.v);
        if (Math.abs(r.v) > 0.0004) moving = true;
        const n = r.keys.length;
        r.keys.forEach((k, ci) => {
          const tw = pointer
            ? 0.75 + (n / 6 * 2.4 + 0.5) * bell(pointer.x * n - ci - 0.5, 0.85) * (0.35 + 0.65 * near)
            : 1;
          k.v = (k.v + (tw - k.w) * 0.06) * 0.8;
          k.w = Math.max(0.16, k.w + k.v);
          if (Math.abs(k.v) > 0.0004 || Math.abs(tw - k.w) > 0.002) moving = true;
        });
      });
      if (moving) layout();
    }
    wake();
  }
  function wake() {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
  }

  // ── Sound ──────────────────────────────────────────────────
  // The instruments and the tune live in band.js.
  const { band, warm, loop: TUNE, STEPS, STEP, at, accent } = window.GadBand;
  let ctx, hit;
  function audio() {
    if (!ctx) {
      // iPhones mute web sound when the silent switch is on, unless a page says it is playing music.
      try { navigator.audioSession.type = 'playback'; } catch {}
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      hit = band(ctx, ctx.destination);
    }
    if (ctx.state !== 'running') ctx.resume();   // 'interrupted' on iPhones after a call or a locked screen
    return ctx;
  }

  // ── The face's own instrument ──────────────────────────────
  // While the beat is on: one tiny pluck in sixteenths as long as the pointer is
  // on the face, a different note for each part of it. The pictures flip on
  // these notes (face.js). Without it the face flips in silence.
  const arp = { hz: 0, seen: 0, next: 0, due: [], timer: 0 };
  function pluck(t, hz, level) {
    const g = ctx.createGain(), f = ctx.createBiquadFilter(), a = ctx.createOscillator(), b = ctx.createOscillator(), bg = ctx.createGain();
    a.type = 'square'; a.frequency.value = hz;
    b.type = 'triangle'; b.frequency.value = hz * 2.005; bg.gain.value = 0.5;
    f.type = 'lowpass'; f.Q.value = 5;
    f.frequency.setValueAtTime(Math.min(9000, hz * 7), t);
    f.frequency.exponentialRampToValueAtTime(hz * 1.2, t + 0.05);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.05 * level, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0002, t + 0.085);
    a.connect(f); b.connect(bg).connect(f); f.connect(g).connect(ctx.destination);
    a.start(t); b.start(t); a.stop(t + 0.09); b.stop(t + 0.09);
  }
  const wrap = n => ((n % STEPS) + STEPS) % STEPS;
  function arpTick() {
    if (!timer || performance.now() - arp.seen > 80) { clearInterval(arp.timer); arp.timer = 0; arp.due = []; return; }
    const now = ctx.currentTime;
    while (true) {
      let k = Math.floor((Math.max(now, arp.next - STEP * 0.5) - nextTime) / STEP) - 1, s, t;
      do { k++; s = wrap(step + k); t = nextTime + k * STEP + at(s); } while (t < now + 0.004 || t < arp.next - STEP * 0.3);
      if (t > now + 0.06) return;
      pluck(t, arp.hz * (s % 8 === 6 ? 2 : 1), s % 4 === 0 ? 1 : s % 2 ? 0.55 : 0.75);
      arp.due.push(t); arp.next = t + STEP;
    }
  }
  window.GadFaceSynth = {
    // Called every frame with the note under the pointer. Returns how many notes
    // have sounded since the last call, or null while there is no beat.
    run(hz) {
      if (!timer || ctx.state !== 'running') return null;
      arp.hz = hz; arp.seen = performance.now();
      if (!arp.timer) { arp.next = ctx.currentTime; arp.due = []; arp.timer = setInterval(arpTick, 20); arpTick(); }
      let n = 0;
      while (arp.due.length && arp.due[0] <= ctx.currentTime) { arp.due.shift(); n++; }
      return n;
    },
  };

  // ── Loop ───────────────────────────────────────────────────
  // Two layers: a fixed beat, and what the visitor played. Their layer keeps
  // the last 28 hits, so old ideas make room for new ones.
  const KEEP = 28;
  const beat = Array.from({ length: STEPS }, () => []);
  TUNE.forEach(([i, steps]) => steps.forEach(s => beat[s].push(i)));
  let mine = [], cues = [], timer = 0, step = 0, nextTime = 0;
  function tick() {
    while (nextTime < ctx.currentTime + 0.12) {
      const now = new Set(beat[step]);
      // A hit already sounded live when it was played, so it waits one round.
      mine.forEach(m => { if (m.s === step && m.from < nextTime) now.add(m.i); });
      for (const i of now) {
        const t = nextTime + at(step);
        hit(i, t, accent(i, step));
        cues.push({ t, i });
      }
      step = (step + 1) % STEPS;
      nextTime += STEP;
    }
  }
  const stopBtn = document.getElementById('play-stop');
  // Starts on the letter just played. A finger may only be starting to scroll,
  // so touch waits for its release (`pend`): by then the letter has sounded and
  // the loop joins in from where it would have been.
  let pend = null;
  function begin(i, since) {
    const now = ctx.currentTime;
    pend = null; cues = []; step = 0;
    nextTime = since ?? now + 0.005;
    mine = [{ s: 0, i, from: since === undefined ? 0 : since + STEP }];
    while (nextTime < now) { step = (step + 1) % STEPS; nextTime += STEP; }
    timer = setInterval(tick, 30); tick();
    stopBtn.hidden = false;
    document.dispatchEvent(new CustomEvent('gad:loop'));
  }
  function stop() {
    clearInterval(timer); timer = 0; cues = []; mine = [];
    stopBtn.hidden = true;
  }
  stopBtn.addEventListener('click', stop);

  // Live quantize: with the loop running, a played note waits for the next swung
  // sixteenth (about a tenth of a second at most). One up to 15 ms behind the grid sounds at
  // once and still counts as on it. What you hear is exactly what repeats.
  const LATE_OK = 0.015;
  function play(i, how = 'mouse or touch', wait = false) {
    audio();
    document.dispatchEvent(new CustomEvent('gad:play', { detail: how }));   // home-stats.js counts it
    const now = ctx.currentTime;
    if (!timer) {
      if (!wait) return begin(i);
      hit(i, now + 0.005); react(keys[i], 1.5);
      pend = { i, t: now + 0.005 };
      return;
    }
    let n = Math.floor((now - LATE_OK - nextTime) / STEP) - 1, grid;
    do { n++; grid = nextTime + n * STEP + at(wrap(step + n)); } while (grid < now - LATE_OK);
    const s = wrap(step + n), t = Math.max(grid, now + 0.005);
    const taken = beat[s].includes(i) || mine.some(m => m.s === s && m.i === i);
    if (!taken) {                     // otherwise the loop is already playing it there
      hit(i, t);
      cues.push({ t, i, f: 1.5 });
      cues.sort((x, y) => x.t - y.t);
      mine.push({ s, i, from: grid + STEP * 2 });
      if (mine.length > KEEP) mine.shift();
    }
  }

  // ── Hands ──────────────────────────────────────────────────
  const track = e => {
    const r = stage.getBoundingClientRect();
    pointer = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  };
  let held = -1;
  const keyAt = e => {
    const b = document.elementFromPoint(e.clientX, e.clientY);
    const k = b && b.closest('.key');
    return k ? +k.dataset.i : -1;
  };
  stage.addEventListener('pointerdown', e => {
    if (e.button) return;
    track(e);
    held = keyAt(e);
    if (held >= 0) play(held, undefined, e.pointerType !== 'mouse');
  });
  stage.addEventListener('pointermove', e => {
    track(e);
    if (held < 0 || !e.buttons) return;
    const i = keyAt(e);
    if (i >= 0 && i !== held) { held = i; if (pend) begin(pend.i, pend.t); play(i); }
  });
  stage.addEventListener('pointerleave', () => { pointer = null; held = -1; });
  ['pointerup', 'pointercancel'].forEach(n => window.addEventListener(n, e => {
    held = -1;
    if (pend && n === 'pointerup') { audio(); begin(pend.i, pend.t); }
    pend = null;
    if (e.pointerType !== 'mouse') pointer = null;
  }));
  // Enter / Space on a focused letter arrives as a click with no pointer.
  stage.addEventListener('click', e => {
    const k = e.target.closest('.key');
    if (k && e.detail === 0) play(+k.dataset.i, 'keyboard');
  });
  const turn = {};
  window.addEventListener('keydown', e => {
    if (!visible || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === 'Escape' && timer) return stop();
    const c = e.key.toLowerCase();
    const hits = keys.filter(k => k.ch.toLowerCase() === c);
    if (!hits.length) return;
    // Letters that appear twice take turns.
    turn[c] = ((turn[c] ?? -1) + 1) % hits.length;
    play(hits[turn[c]].i, 'keyboard');
  });

  // ── Go ─────────────────────────────────────────────────────
  new IntersectionObserver(seenList => { const e = seenList[seenList.length - 1];
    visible = e.isIntersecting;
    if (e.intersectionRatio < 0.2 && timer) stop();
    wake();
  }, { threshold: [0, 0.2] }).observe(stage);
  document.addEventListener('visibilitychange', () => { if (document.hidden && timer) stop(); wake(); });

  ready.then(() => {
    keys.forEach(dress); layout();
    root.classList.add('is-live');
    wake();
    warm();
    loaded.then(() => keys.forEach(dress)).catch(() => {});
  });
})();
