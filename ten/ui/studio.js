"use strict";
/* =====================================================================
   TEN · Studio — the new face, step 1: the shell and the transport bar.
   Loaded unless the address says ?ui=old (see the loader at the end of index.html), so
   the old <pre> stays one URL away for comparison.

   It READS the engine's globals (T, S, CFG, LATCH, posNow, flashMsg…) — they
   are top-level bindings of the main script and every classic script on the
   page shares them. It never writes them: the keyboard handler in index.html
   still owns every gesture, and this file only draws.

   Two layers, deliberately:
     DOM     text that changes rarely. Written ONLY when its string changes.
     canvas  everything that moves, redrawn every animation frame, at whatever
             rate the display runs (120 on ProMotion).
   ===================================================================== */
(function(){
const STUDIO = window.STUDIO = { fps: 0, frames: 0,
  /* the parts (ui/grid.js, …) hook in here: text at ≤30 Hz, measure when
     something may have moved, draw every frame */
  texts: [], measures: [], draws: [],
  /* what the canvas paints that is not a channel: filled by ui/looks.js */
  C: {},
  /* the channel colours, 1–9 and the master on 0 — every part reads these */
  HUE: { 0: '#F7F4FF', 1: '#FF7A6B', 2: '#FFB547', 3: '#C7F25A', 4: '#5CF0B5', 5: '#4FD8F0', 6: '#6C9BFF', 7: '#A88BFF', 8: '#F27BD8', 9: '#E8D5A8' } };
/* each part runs on its own: one that throws must not blank the others, and
   it says so once rather than sixty times a second */
const failed = new Set();
STUDIO.each = (list, ...a) => { for (const f of list) { try { f(...a); } catch (e) { if (!failed.has(f)) { failed.add(f); console.error('studio part', e); } } } };
/* nobody has played here yet: ui/tour.js offers itself. Asked now, before the first autosave */
try { STUDIO.fresh = !localStorage['ten-v1'] || localStorage['ten-tour'] === 'offer'; if (STUDIO.fresh && !localStorage['ten-tour']) localStorage['ten-tour'] = 'offer'; } catch (_) {}
if (window.TENSENT || window.JUNIOR && JUNIOR.on) STUDIO.fresh = false;      // opened in the minimal view: the tour of this one can wait
document.body.classList.add('studio');

const css = document.createElement('link');
css.rel = 'stylesheet'; css.href = 'ui/studio.css';
css.onload = () => layout();
document.head.appendChild(css);
const font = document.createElement('link');
font.rel = 'stylesheet';
font.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fredoka:wght@500;600;700&family=Righteous&family=Chakra+Petch:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap';
document.head.appendChild(font);

const root = document.createElement('div');
root.id = 'st';
root.innerHTML = `
<header id="st-top">
  <button id="st-proj" type="button" aria-label="Projects menu"><b>TEN</b><i></i><span id="st-set">set</span>
    <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
  <div style="display:flex;align-items:center;gap:10px">
    <button id="st-play" type="button" aria-label="Play or stop"></button>
    <div id="st-beats"></div>
    <span id="st-pos"></span>
  </div>
  <div id="st-bpm"><span id="st-bpmv"></span><span>BPM</span></div>
  <button type="button" class="st-k" id="st-key"></button>
  <div id="st-undo"><button type="button" id="st-un" aria-label="Undo"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3L2.5 6.5 6 10M3 6.5h6.2a3.6 3.6 0 010 7.2H6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" id="st-re" aria-label="Redo"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3l3.5 3.5L10 10M13 6.5H6.8a3.6 3.6 0 000 7.2h2.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
  <div id="st-flash"></div>
  <div id="st-rec"><div class="ring"></div><span class="w" id="st-recw">REC</span><span id="st-recwhat"></span>
    <span class="sep"></span><span id="st-mode"></span><span id="st-snap"></span><span id="st-click"></span></div>
  <span id="st-meter"></span>
</header>
<div id="st-body">
  <section id="st-grid" aria-label="Channels"></section>
  <section id="st-strip" class="st-slot">THE CHANNEL STRIP</section>
  <div id="st-kb" class="st-slot">YOUR KEYBOARD</div>
  <aside class="st-wing" id="st-side" aria-label="Pictures">
    <div class="st-slot" data-p="6">LOOP</div><div class="st-slot" data-p="5">MIX</div>
    <div id="sv-row"><div class="st-slot" data-p="2">CHANNEL</div><div class="st-slot" data-p="7">WIDTH</div></div>
    <div id="sp-clips"><button type="button" id="sp-fold" aria-expanded="false" aria-controls="sp-clip sp-scn"><b>Clips</b><span id="sp-fold-s"></span><svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button><div class="st-slot" data-p="3">CLIPS</div><div class="st-slot" data-p="4">SCENES</div></div>
  </aside>
</div>`;
document.body.appendChild(root);

if (window.JUNIOR && JUNIOR.button) root.querySelector('#st-top').insertBefore(JUNIOR.button, root.querySelector('#st-rec').nextSibling);

const cv = document.createElement('canvas');
cv.id = 'st-fx';
document.body.appendChild(cv);
const g = cv.getContext('2d');

const $ = id => document.getElementById(id);
const el = { set: $('st-set'), play: $('st-play'), pos: $('st-pos'), bpm: $('st-bpmv'), key: $('st-key'),
  flash: $('st-flash'), rec: $('st-rec'), recwhat: $('st-recwhat'), recw: $('st-recw'), mode: $('st-mode'), snap: $('st-snap'), click: $('st-click'), un: $('st-un'), re: $('st-re'),
  meter: $('st-meter'), beats: $('st-beats') };
const ringEl = el.rec.querySelector('.ring');

/* the play glyph is two shapes, swapped by class — never rebuilt per frame */
el.play.innerHTML = '<svg width="11" height="13" viewBox="0 0 12 14" aria-hidden="true"><path class="pl" d="M1 1l10 6-10 6z" fill="#1B1730"/><path class="sq" d="M1 2h10v10H1z" fill="#1B1730"/></svg>';
/* ---- THE MOUSE, for every part (Gad, 2026-12-14: "ALL UI must be usable
   with a mouse as well"). Two ways in and only two: press the KEY through the
   real handler, or call the engine's own mouse layer (mouseFocus, mouseBump,
   meterNudge) that the old face has always used. ---- */
/* a mouse click leaves the focus on the button, and then a ring round it and the
   next space or return pressed IT. The keys belong to the instrument. */
addEventListener('click', e => { if (e.detail > 0 && document.activeElement && document.activeElement.tagName === 'BUTTON') document.activeElement.blur(); });
const ST9say = m => STUDIO.word ? STUDIO.word.flash(m) : m;
const fire = (type, code, o = {}) => document.dispatchEvent(new KeyboardEvent(type, { code, key: o.key || code, bubbles: true, cancelable: true, ...o }));
STUDIO.keyDown = (c, o) => fire('keydown', c, o);
STUDIO.keyUp = (c, o) => fire('keyup', c, o);
STUDIO.tap = (c, o) => { fire('keydown', c, o); fire('keyup', c, o); };
/* a left-shift (global) chord: shift goes down, the letter is tapped, shift up */
STUDIO.global = c => { fire('keydown', 'ShiftLeft', { key: 'Shift', shiftKey: true }); STUDIO.tap(c, { shiftKey: true }); fire('keyup', 'ShiftLeft', { key: 'Shift' }); };
/* into the sound layer if we are not there. Which slot it lands on is the
   engine's answer (landSlot), the same for the key and the mouse */
/* diveIn, not a pressed return: with the sounds open, return is theirs */
STUDIO.enter = () => { if (S.layer < 2) diveIn(); };
/* a potentiometer: drag up/down (or across), the wheel, each STEP px one notch.
   down(e) runs first (focus, undo point); step(d, e, axis) does the notch. */
STUDIO.dial = (node, { down, step, px = 6, axes = 'y', up, wheel = true }) => {
  let on = false, x = 0, y = 0, ax = 0, ay = 0, wh = 0;
  node.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.preventDefault(); on = true; x = e.clientX; y = e.clientY; ax = ay = 0;
    if (down) down(e);
    try { node.setPointerCapture(e.pointerId); } catch (_) {}
  });
  node.addEventListener('pointermove', e => {
    if (!on) return;
    ay += y - e.clientY; ax += e.clientX - x; x = e.clientX; y = e.clientY;
    if (axes.includes('y')) while (Math.abs(ay) >= px) { const d = ay > 0 ? 1 : -1; ay -= d * px; step(d, e, 'y'); }
    if (axes.includes('x')) while (Math.abs(ax) >= px) { const d = ax > 0 ? 1 : -1; ax -= d * px; step(d, e, 'x'); }
  });
  const end = e => { if (!on) return; on = false; try { node.releasePointerCapture(e.pointerId); } catch (_) {} if (up) up(e); };
  node.addEventListener('pointerup', end); node.addEventListener('pointercancel', end);
  if (wheel) node.addEventListener('wheel', e => {
    e.preventDefault();
    if (down && !wh) down(e);
    wh += e.deltaMode ? e.deltaY * 30 : e.deltaY;
    while (Math.abs(wh) >= 30) { const d = wh < 0 ? 1 : -1; wh += d * 30; step(d, e, 'y'); }
    clearTimeout(node._wt); node._wt = setTimeout(() => { wh = 0; }, 250);
  }, { passive: false });
};

el.play.addEventListener('click', () => STUDIO.tap('Space', { key: ' ' }));
/* REC is tab: press and hold records while held, a click is the tap that keeps
   what you just played — the same two gestures as the key */
el.rec.addEventListener('pointerdown', e => {
  if (e.target.closest('#st-mode,#st-snap,#st-click')) return;
  e.preventDefault(); STUDIO.keyDown('Tab', { key: 'Tab' });
  const up = () => { STUDIO.keyUp('Tab', { key: 'Tab' }); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
});
el.mode.addEventListener('click', () => STUDIO.global('KeyO'));
el.snap.addEventListener('click', () => STUDIO.global('KeyQ'));
el.click.addEventListener('click', () => STUDIO.global('KeyM'));
/* the most used pair there is, one click away and saying what it would take back */
el.un.addEventListener('click', () => doUndo()); el.re.addEventListener('click', () => doRedo());
/* the key: a click is on and off, a drag up or down is the home note, across is the
   scale. The settings' own rows do it, so there is one way it is written */
{ const row = (n, d) => { const r = SETTINGS.find(x => x.n === n); if (r) { r.a(d); saveCfg(); } }; let turned = false;
  STUDIO.dial(el.key, { px: 12, axes: 'xy', wheel: false, down: () => { turned = false; },
    step: (d, e, ax) => { turned = true; if (!CFG.scaleOn) row('scale', 1); row(ax === 'y' ? 'key' : 'mode', d); },
    up: e => { if (!turned && e.type === 'pointerup') row('scale', 1); } }); }
/* the tempo is a dial: drag or wheel, ⇧ for tens */
STUDIO.dial($('st-bpm'), { px: 4, step: (d, e) => { setBpm(Math.round(T.bpm) + d * (e.shiftKey ? 10 : 1)); flash('bpm ' + T.bpm); } });

/* write a DOM string only when it changed: the whole point of the split */
const last = new Map();
let moved = true;                 // a string changed size: the canvas must re-read where things are
/* one esc closes one thing. A window of ours that went with this press says so,
   or the engine, which sees nothing left open, would go on to the settings */
let spent = false; STUDIO.spendEsc = () => { spent = true; }; STUDIO.escSpent = () => spent;
addEventListener('keydown', e => { if (e.code === 'Escape' && !e.repeat) spent = false; }, true);
STUDIO.put = put; STUDIO.moved = () => { moved = true; };
/* a part that REBUILDS its nodes must forget what it wrote into the old ones,
   or put() sees the same id and the same string and leaves the new node blank */
STUDIO.forget = pre => { for (const k of [...last.keys()]) if (k.startsWith(pre)) last.delete(k); };
function put(node, s, prop) {
  if (!node) return false;
  const k = node.id + (prop || '');
  if (last.get(k) === s) return false;
  last.set(k, s); moved = true;
  if (prop === 'class') node.className = s; else if (prop === 'style') node.style.cssText = s; else node.textContent = s;
  return true;
}

const SCN = { maj: 'major', min: 'minor', dor: 'dorian', mix: 'mixolydian', pmaj: 'major pent', pmin: 'minor pent', hmin: 'harmonic minor', chr: 'chromatic' };
const LETTER = i => String.fromCharCode(97 + (i | 0));

function text() {
  const pos = posNow(), bar = Math.floor(pos / 4) + 1, beat = Math.floor(((pos % 4) + 4) % 4) + 1;
  put(el.set, S.setSlot != null && S.setSlot >= 0 ? 'Set ' + (S.setSlot + 1) % 10 : 'untitled');
  put(el.play, T.playing ? 'on' : '', 'class');
  put(el.pos, T.playing ? String(bar).padStart(3, '0') + '.' + beat : 'stopped');
  put(el.bpm, (Math.round(T.bpm * 10) / 10).toFixed(1));
  const sc = SCALES[CFG.scale | 0], scn = sc ? (SCN[sc[0]] || sc[0]) : '';
  put(el.key, CFG.scaleOn ? KEYN[CFG.key | 0] + ' ' + scn : 'any note');
  put(el.un, UNDO.stack.length ? '' : 'none', 'class'); put(el.re, UNDO.redo.length ? '' : 'none', 'class');
  const pat = S.patterns && S.patterns[S.editPat], rec = !!(pat && pat.state === 'rec');
  const uk = !rec && STUDIO.unkept && STUDIO.unkept();
  put(el.rec, rec ? 'on' : uk ? 'keep' : '', 'class'); put(el.recw, uk ? 'KEEP ' + uk.n : 'REC');
  const ch = S.curPreset;
  put(el.recwhat, rec ? 'ch ' + ch + ' · clip ' + LETTER(S.clipAt[ch]) + (LATCH.on ? ' · latched' : '') : 'play, then tab');
  put(el.mode, ['Replace', 'Layer', 'Duck'][CFG.overdub | 0] + ' ⇧O');
  put(el.snap, 'Snap ⇧Q'); put(el.snap, CFG.qOn ? 'lit' : '', 'class');
  put(el.click, 'Click ⇧M'); put(el.click, S.metro ? 'lit' : '', 'class');
  const on = performance.now() < flashUntil;
  put(el.flash, on ? ST9say(flashMsg) : (last.get('st-flash') || ''));
  put(el.flash, on ? 'on' : '', 'class');
  const dsp = dspOn ? dspLoad : cpuLoad;
  put(el.meter, STUDIO.fps + ' fps · ' + Math.min(99, Math.round(dsp)) + '% ' + (dspOn ? 'dsp' : 'cpu'));
  STUDIO.each(STUDIO.texts);
  fitRow(); fitTop();                                           // last: the look sets its font in there
}

/* the top bar gives things up one at a time until it fits. Measured, not a
   window width: each look has its own font and a set has its own name */
const GIVE = 8; let topSig = '', topAt = 0;
function fitTop() {
  const t = $('st-top'), sig = [innerWidth, CFG.look, document.fonts ? document.fonts.status : '', el.set.textContent, el.key.textContent, el.recw.textContent, el.mode.textContent, el.bpm.textContent.length].join('|');
  /* …and once a second it looks again: the first fit can run before the
     stylesheet is in, and then nothing it reads here would ever change */
  if (sig === topSig) { const now = performance.now(); if (now - topAt < 1000) return; topAt = now; if (t.scrollWidth <= t.clientWidth) return; }
  topSig = sig;
  for (let n = 0; n <= GIVE; n++) { t.dataset.give = Array.from({ length: n }, (_, i) => i + 1).join(' '); if (t.scrollWidth <= t.clientWidth) break; }
  measure();
}

/* the channel's row on the desk does the same: Edit sound is never the part that
   falls off the end. (1281 to 1430 px wide it was, by up to 120.) */
let rowSig = '', rowAt = 0;
function fitRow() {
  if (!root.classList.contains('play') && !document.querySelector('.play #st-strip')) return;
  const s = $('st-strip'), f = $('ss-fold'), now = performance.now(); if (!s || !f) return;
  const over = () => f.getBoundingClientRect().right > s.getBoundingClientRect().right - 9;
  const sig = [innerWidth, CFG.look, S.mSel, S.layer, $('ss-title').textContent, $('ss-sub').textContent, $('ss-lpv').textContent, $('ss-rec').className, f.textContent].join('|');
  if (sig === rowSig) { if (now - rowAt < 1000) return; rowAt = now; if (!over()) return; }
  rowSig = sig;
  for (let n = 0; n <= 6; n++) { s.dataset.give = Array.from({ length: n }, (_, i) => i + 1).join(' '); if (!over()) break; }
  measure();
}

/* ---- the canvas: sized to the device, positions read from the DOM ---- */
let dpr = 1, rects = {};
/* where the drawn things sit is read from the DOM, and only when something
   could have moved: a resize, the fonts or the stylesheet arriving, or a text
   that changed length (put() raises the flag). Never every frame. */
function layout() {
  topSig = rowSig = '';
  dpr = Math.min(window.devicePixelRatio || 1, 3);
  cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr);
  measure();
}
function measure() {
  const r = n => { const b = n.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; };
  rects = { beats: r(el.beats), ring: r(ringEl), body: r($('st-body')) };
  STUDIO.each(STUDIO.measures, r);
}
addEventListener('resize', layout);
requestAnimationFrame(layout);
addEventListener('load', layout);
document.fonts && document.fonts.ready.then(layout);
/* a look's font arrives after its colours do */
document.fonts && document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', () => { topSig = rowSig = ''; });

function draw() {
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, innerWidth, innerHeight);
  const pos = posNow(), inBar = ((pos % 4) + 4) % 4;
  /* four beat lights: the one you are in is lit and fades through the beat */
  const B = rects.beats;
  if (B) for (let i = 0; i < 4; i++) {
    const cx = B.x + 4 + i * 13, cy = B.y + B.h / 2;
    let a = 0.12;
    if (T.playing) { const d = inBar - i; a = d >= 0 && d < 1 ? 1 - 0.6 * d : d >= 1 ? 0.28 : 0.12; }
    g.fillStyle = (STUDIO.C.light ? `rgba(20,110,85,${a * 0.9 + 0.1})` : `rgba(140,240,210,${a})`);
    g.beginPath(); g.arc(cx, cy, 4, 0, 6.2832); g.fill();
  }
  /* the record ring: the bar it is in, sweeping, red while recording */
  const R = rects.ring;
  if (R) {
    const pat = S.patterns && S.patterns[S.editPat], rec = !!(pat && pat.state === 'rec');
    const cx = R.x + R.w / 2, cy = R.y + R.h / 2;
    g.lineWidth = 4;
    g.strokeStyle = rec ? '#5E2238' : STUDIO.C.rt;
    g.beginPath(); g.arc(cx, cy, 11, 0, 6.2832); g.stroke();
    if (T.playing) {
      g.strokeStyle = rec ? '#FF5A50' : STUDIO.C.ring;
      g.beginPath(); g.arc(cx, cy, 11, -1.5708, -1.5708 + 6.2832 * (inBar / 4)); g.stroke();
    }
    if (rec) { g.fillStyle = '#FF5A50'; g.beginPath(); g.arc(cx, cy, 4, 0, 6.2832); g.fill(); }
  }
  /* a page (Master, Settings) covers the body: nothing drawn below its top */
  const paged = root.classList.contains('paged') && rects.body;
  if (paged) { g.save(); g.beginPath(); g.rect(0, 0, innerWidth, rects.body.y); g.clip(); }
  STUDIO.each(STUDIO.draws, g, pos);
  const C = STUDIO.cover; if (C) g.clearRect(C.x, C.y, C.w, C.h);      // a card standing over the drawing: ui/strip.js's browser
  if (paged) g.restore();
}

/* ---- the loop: one rAF, text at most 30 times a second, the canvas every frame ---- */
let lastT = 0, lastText = 0, acc = 0, n = 0;
function frame(t) {
  requestAnimationFrame(frame);
  if (STUDIO.away) return;                   // the minimal view is over it (ui/junior.js)
  if (lastT) { acc += t - lastT; n++; if (acc >= 500) { STUDIO.fps = Math.round(1000 * n / acc); acc = 0; n = 0; } }
  lastT = t; STUDIO.frames++;
  try { if (t - lastText > 33) { lastText = t; text(); if (moved) { moved = false; measure(); } } draw(); }
  catch (e) { console.error('studio frame', e); }
}
requestAnimationFrame(frame);

/* the parts, in order — plain classic scripts, each one hooks into STUDIO */
['ui/looks.js', 'ui/words.js', 'ui/says.js', 'ui/draw.js', 'ui/strip.js', 'ui/moves.js', 'ui/grid.js', 'ui/keys.js', 'ui/teach.js', 'ui/start.js', 'ui/dice.js', 'ui/panels.js', 'ui/viz.js', 'ui/menus.js', 'ui/features.js', 'ui/find.js', 'ui/tour.js'].reduce((p, src) => p.then(() => new Promise(ok => {
  const s = document.createElement('script'); s.src = src;
  s.onload = s.onerror = () => { layout(); ok(); };
  document.body.appendChild(s);
})), Promise.resolve());
})();
