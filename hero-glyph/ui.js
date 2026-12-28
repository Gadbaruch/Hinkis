// The interface is stone too, and it has no words. Every tablet lays out <i class="g"> marks; this file finds where each one sits,
// cuts it into a slab as a groove, rubs a little pigment in, and lights it from the lamp's side.
// data-g: >name is a plain mark everybody knows (arrows, sound, pause). Otherwise a sign (~ after it faces the other way, - before it is struck out). data-n: a number in strokes. data-k: which key to press.
const Tablets = (() => {
  const LIGHT = { x: -.6 }, SEL = '.slab,.card,.chip,#cue,button';
  const PATH = {}, subs = n => PATH[n] || (PATH[n] = SIGNS[n].split(/(?=M)/).map(d => new Path2D(d)));
  // the letter on a key is cut as strokes, so it looks like everything else on the wall
  const CAP = { act: 'M-15-19L15 19M15-19L-15 19', turn: 'M15-13C9-21-17-22-17 0C-17 22 9 21 15 13', redo: 'M-13 20L-13-19L3-19C17-19 17 1 3 1L-13 1M1 1L15 20' };
  // marks drawn with a broad chisel in a 100 unit box: [path, stroke width or 0 to fill]
  const LINE = { play: [['M-26-38L38 0L-26 38Z', 0]], pause: [['M-28-36L-9-36L-9 36L-28 36ZM9-36L28-36L28 36L9 36Z', 0]], skip: [['M-38-34L12 0L-38 34ZM20-34L35-34L35 34L20 34Z', 0]],
    redo: [['M28-20A34 34 0 1 0 34 8', 11], ['M42-40L38-4L8-20Z', 0]], home: [['M0-42L44-4L-44-4Z', 0], ['M-30-2L30-2L30 38L10 38L10 14L-10 14L-10 38L-30 38Z', 0]],
    sound: [['M-14 41C-4 41 0 34 1 26C3 13 16 8 16-11C16-31 2-42-12-42C-29-42-39-30-39-13', 9], ['M-25-10C-25-22-18-28-11-27C-1-26 2-17-2-8C-6 0-14 1-14 12', 7], ['M26-18A24 24 0 0 1 26 14', 7], ['M37-30A42 42 0 0 1 37 26', 7]], mute: [['M-14 41C-4 41 0 34 1 26C3 13 16 8 16-11C16-31 2-42-12-42C-29-42-39-30-39-13', 9], ['M-25-10C-25-22-18-28-11-27C-1-26 2-17-2-8C-6 0-14 1-14 12', 7], ['M22-14L46 14M46-14L22 14', 9]],
    tilt: [['M-40-22L-8-22L-8 40L-40 40Z', 6], ['M6-40A44 44 0 0 1 40-8', 8], ['M28-14L52-12L38 8Z', 0], ['M4 14L46 14L46 40L4 40Z', 6]],
    up: [['M0-42L30-6L11-6L11 40L-11 40L-11-6L-30-6Z', 0]], down: [['M0 42L30 6L11 6L11-40L-11-40L-11 6L-30 6Z', 0]], right: [['M42 0L6-30L6-11L-40-11L-40 11L6 11L6 30Z', 0]],
    jump: [['M0-44L30-10L11-10L11 18L-11 18L-11-10L-30-10Z', 0], ['M-34 36L34 36', 10]], turn: [['M-34 2A34 34 0 0 1 24-24', 10], ['M38-38L34-4L8-24Z', 0], ['M34-2A34 34 0 0 1-24 24', 10], ['M-38 38L-34 4L-8 24Z', 0]] };
  const lines = {}; for (const k in LINE) lines[k] = LINE[k].map(([d, w]) => [new Path2D(d), w]); for (const k in CAP) CAP[k] = new Path2D(CAP[k]);
  function mark(c, e, b) {
    const { g, n, k } = e.dataset, S = Math.min(b.width, b.height), cx = b.width / 2, cy = b.height / 2; c.fillStyle = c.strokeStyle = getComputedStyle(e).color;
    if (g && g[0] === '>') { c.save(); c.translate(cx, cy); c.scale(S / 100, S / 100); c.lineCap = 'butt'; c.lineJoin = 'round'; for (const [p, w] of lines[g.slice(1)]) if (w) { c.lineWidth = w; c.stroke(p); } else c.fill(p); c.restore(); }
    else if (g) { const no = g[0] === '-', over = g.endsWith('!'), own = g.endsWith('@'), name = g.replace(/[-~@!]/g, ''), u = subs(name), q = S / 100 * (own ? .6 : 1) * (name === 'small' ? .66 : 1); c.save(); c.translate(cx, cy); c.scale(g.endsWith('~') ? -q : q, over ? -q : q); u.forEach(p => c.fill(p)); c.globalCompositeOperation = 'destination-out'; c.lineWidth = Math.max(1.5, .8 / q); u.slice(1).forEach(p => c.stroke(p)); c.restore();
      if (own) { c.save(); c.lineWidth = S * .065; c.beginPath(); c.roundRect(cx - S * .33, cy - S * .47, S * .66, S * .86, S * .3); c.stroke(); c.fillRect(cx - S * .35, cy + S * .4, S * .7, S * .075); c.restore(); }
      if (no) { c.save(); c.translate(cx, cy); c.rotate(-.7); c.globalCompositeOperation = 'destination-out'; const k = name === 'small' ? .55 : 1; c.fillRect(-S * .62 * k, -S * .1 * k, S * 1.24 * k, S * .2 * k); c.globalCompositeOperation = 'source-over'; c.fillRect(-S * .62 * k, -S * .045 * k, S * 1.24 * k, S * .09 * k); c.restore(); } }
    else if (n) { const v = +n, rows = v < 4 ? [v] : v === 4 ? [2, 2] : [3, v - 3], h = b.height * (rows.length > 1 ? .42 : .8), w = S * .13; rows.forEach((m, r) => { for (let i = 0; i < m; i++) { c.beginPath(); c.roundRect(cx + (i - (m - 1) / 2) * w * 2 - w / 2, cy - (rows.length > 1 ? h * 1.1 : h / 2) + r * h * 1.2, w, h, w * .4); c.fill(); } }); }
    else if (k) { // a key cap, the way it sits under your finger
      const h = b.height, cap = (x, w) => { c.lineWidth = 2; c.beginPath(); c.roundRect(x - w / 2, 2, w, h - 4, h * .2); c.stroke(); c.globalAlpha = .55; c.lineWidth = 1; c.beginPath(); c.roundRect(x - w / 2 + 3.5, 4.5, w - 7, h - 12, h * .14); c.stroke(); c.globalAlpha = 1; };
      if (k === 'arrows') for (const d of [-1, 1]) { const x = cx + d * h * .52, r = h * .19; cap(x, h * .94); c.beginPath(); c.moveTo(x + d * r * 1.1, cy - 2); c.lineTo(x - d * r * .8, cy - 2 - r); c.lineTo(x - d * r * .8, cy - 2 + r); c.fill(); }
      else if (k === 'space') { cap(cx, b.width - 4); c.lineWidth = 3; c.beginPath(); c.moveTo(cx - b.width * .24, cy - 3); c.lineTo(cx - b.width * .24, cy + 3); c.lineTo(cx + b.width * .24, cy + 3); c.lineTo(cx + b.width * .24, cy - 3); c.stroke(); }
      else { cap(cx, Math.min(b.width - 4, h - 2)); c.save(); c.translate(cx, cy - 2); c.scale(h / 84, h / 84); c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(CAP[k]); c.restore(); } }
  }
  function carve(el) {
    const r = el.getBoundingClientRect(); if (r.width < 4) return; const sig = [...el.querySelectorAll('i.g')].map(q => (q.dataset.g || q.dataset.n || q.dataset.k) + getComputedStyle(q).color).join(); const k = Math.min(2, devicePixelRatio || 1), key = [sig, r.width | 0, r.height | 0, k, LIGHT.x > 0, el.disabled, document.fonts.status].join('|'); if (el._cut === key && el.querySelector(':scope>canvas')) return; el._cut = key;
    const w = Math.round(r.width * k), h = Math.round(r.height * k), n = w * h, ink = document.createElement('canvas'), c = ink.getContext('2d', { willReadFrequently: true }); ink.width = w; ink.height = h; c.scale(k, k);
    el.querySelectorAll('i.g').forEach(e => { if (e.closest(SEL) !== el) return; const b = e.getBoundingClientRect(); if (!b.width) return; c.save(); c.translate(b.left - r.left, b.top - r.top); mark(c, e, b); c.restore(); });
    el.querySelectorAll('svg').forEach(s => { if (s.closest(SEL) !== el) return; const b = s.getBoundingClientRect(); c.save(); c.translate(b.left - r.left, b.top - r.top); c.scale(b.width / 24, b.height / 24); c.lineWidth = 4; c.strokeStyle = getComputedStyle(s).color; s.querySelectorAll('path').forEach(p => c.stroke(new Path2D(p.getAttribute('d')))); c.restore(); });
    const I = c.getImageData(0, 0, w, h).data, g = new Float64Array(n), H = new Float32Array(n), E = new Float32Array(n); for (let i = 0; i < n; i++) g[i] = I[i * 4 + 3] > 110 ? 1e9 : 0; edt(g, w, h);
    const round = getComputedStyle(el).borderTopLeftRadius.includes('%') || parseFloat(getComputedStyle(el).borderTopLeftRadius) > r.height / 3, R = round ? Math.min(w, h) / 2 : 4 * k, big = el.matches('.slab,.go'), seed = (sig.length * 37 + (r.width | 0)) % 900;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const X = x / k + seed, Y = y / k, ax = Math.abs(x + .5 - w / 2) - w / 2 + R, ay = Math.abs(y + .5 - h / 2) - h / 2 + R, e = (R - Math.hypot(Math.max(ax, 0), Math.max(ay, 0)) - Math.min(Math.max(ax, ay), 0)) / k - Math.max(0, vnoise(X * .16, Y * .16) - .7) * 5 - vnoise(X * .5, Y * .5) * .5; E[i] = e;
      const t = Math.min(1, Math.max(0, e / 4)), a = I[i * 4 + 3] / 255, rim = big ? Math.max(0, 1 - Math.abs(e - 8) / 1.5) : 0;
      H[i] = 3.4 * Math.sqrt(1 - (1 - t) * (1 - t)) + (vnoise(X * 1.3, Y * 1.3) - .5) * .16 + (vnoise(X * .22, Y * .22) - .5) * .4 - Math.max(0, vnoise(X * .3 + 7, Y * .3) - .9) * 9 * (g[i] || I[i * 4 + 3] ? 0 : 1) - rim * 1.3 - (g[i] ? Math.min(3.4, Math.sqrt(g[i]) / k * .95 + .35) : a * .35); }
    const depth = r.height > 200 ? .97 : 1.03, cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.setAttribute('aria-hidden', 'true'); const x2 = cv.getContext('2d'), O = x2.createImageData(w, h), D = O.data, lx = LIGHT.x, ly = -.52, lz = .62;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { if (E[i] <= -.5) continue; const o = i * 4, dx = ((x < w - 1 ? H[i + 1] : 0) - (x ? H[i - 1] : 0)) * k / 2, dy = ((y < h - 1 ? H[i + w] : 0) - (y ? H[i - w] : 0)) * k / 2, l = 1 / Math.sqrt(1 + dx * dx + dy * dy), nl = Math.max(0, (-dx * lx - dy * ly + lz) * l), a = I[o + 3] / 255, X = x / k + seed, Y = y / k, s = (.28 + 1.14 * nl) * depth * (.95 + .1 * fbm2(X * .02, Y * .03)), st = fbm2(X * .012 + 5, Y * .03), wear = a * (.74 + .26 * vnoise(X * .8, Y * .8));
      for (let j = 0; j < 3; j++) { const base = [222, 197, 157][j] * (1 - Math.max(0, st - .5) * [.12, .32, .62][j]); D[o + j] = (base + (I[o + j] - base) * wear) * s; } D[o + 3] = Math.min(1, E[i] + .5) * 255; }
    x2.putImageData(O, 0, 0); el.querySelector(':scope>canvas')?.remove(); el.prepend(cv); el.classList.add('cut');
  }
  let due = 0; const dress = root => { due = 0; (root || document).querySelectorAll(SEL).forEach(e => { if (e.offsetParent !== null || e.getClientRects().length) carve(e); }); }, soon = () => { if (!due) due = requestAnimationFrame(() => dress()); };
  new MutationObserver(m => { if (m.some(q => q.type === 'attributes' || [...q.addedNodes].some(e => e.nodeName !== 'CANVAS'))) soon(); }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'data-mode', 'disabled'] });
  addEventListener('resize', soon); document.fonts.ready.then(soon); document.fonts.addEventListener('loadingdone', soon);
  return { carve, dress, lamp(x) { const v = x > 0 ? .6 : -.6; if (v !== LIGHT.x) { LIGHT.x = v; document.body.style.setProperty('--sx', v > 0 ? '-1' : '1'); soon(); } } };
})();
