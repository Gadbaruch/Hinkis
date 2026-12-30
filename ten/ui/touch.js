"use strict";
/* =====================================================================
   TEN · the minimal view for fingers: iPhone and iPad. Loaded only on a screen you touch
   (index.html asks, `JUNIOR.touch`), so nothing here exists where there is a mouse.

   Gad, 2026-12-30: "more usable on mobile, iPad, and iPhones somehow".

     THE DISC    is ui/junior.js's own, moved to where there is room for it. Its middle still
                 says the one thing to do now: play, keep, stop
     THE NAMES   all nine channels in one row you can push sideways
     PLAY        pads. As many fingers as you have; sliding goes from note to note, not on drums
     SOUND       another sound, new notes, tone, volume, mute, solo, clear
     MIX         nine levels and the whole
     EFFECTS     the master's pads and note tricks, for as long as you hold them
   A phone shows one of the four at a time. An iPad has room for sound and mix beside the pads.

   A pad IS its key: it presses the same letter through the same handler, so what is recorded,
   kept and snapped is the engine's own doing. This file reads the engine and calls its
   functions; it writes no state of its own but which tab is open.
   ===================================================================== */
(function(){
const J = window.JUNIOR; if (!J || !J.touch || !J.kit) return;
const K = J.kit, root = document.getElementById('jr'), ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9], html = document.documentElement;
const clampv = (v, a, b) => v < a ? a : v > b ? b : v, el = (h, p) => { const d = document.createElement('div'); d.innerHTML = h; return p.appendChild(d.firstElementChild); };
const setting = (n, d) => { const r = SETTINGS.find(x => x.n === n); if (r) { r.a(d); saveCfg(); dirty = true; dirtySave = true; } };
const cur = () => S.curPreset, preset = () => S.presets[cur()], laneOf = i => S.patterns[S.editPat].lanes[i];
root.classList.add('t');

/* ---- THE PAGE ---- */
const DIE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="currentColor"/><g fill="#0B0B0C"><circle cx="7.5" cy="7.5" r="2.1"/><circle cx="16.5" cy="7.5" r="2.1"/><circle cx="12" cy="12" r="2.1"/><circle cx="7.5" cy="16.5" r="2.1"/><circle cx="16.5" cy="16.5" r="2.1"/></g></svg>';
const slide = (id, a, b) => `<div class="t-sl" id="${id}" role="slider" tabindex="0" aria-label="${a}"><span>${a}</span><i><u></u></i><span>${b}</span></div>`;
const T9 = el(`<div id="jt" data-tab="play">
  <header class="t-top">
    <button type="button" id="t-bpm" aria-label="Tempo"><b></b><span>Tempo</span></button>
    <button type="button" id="t-key" aria-label="Key"><b></b><span></span></button>
    <button type="button" id="t-full" aria-label="The full version, on a computer"><svg width="20" height="16" viewBox="0 0 20 16" aria-hidden="true"><path d="M3.5 2.5h13v8.5h-13zM1 14h18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Full</span></button>
    <button type="button" id="t-un" aria-label="Undo"><svg width="22" height="22" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3L2.5 6.5 6 10M3 6.5h6.2a3.6 3.6 0 010 7.2H6.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <button type="button" id="t-more" aria-label="Sets and settings"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><g fill="currentColor"><circle cx="4" cy="11" r="2.2"/><circle cx="11" cy="11" r="2.2"/><circle cx="18" cy="11" r="2.2"/></g></svg></button>
  </header>
  <div class="t-disc"></div>
  <nav class="t-names" aria-label="Sounds">${ALL.map(i => `<button type="button" data-i="${i}"><b></b><sup>${i}</sup><i><u></u></i></button>`).join('')}</nav>
  <section class="t-p t-play" aria-label="Pads"><div class="t-oct"><button type="button" data-oct="Comma" aria-label="Lower">−</button><span></span><button type="button" data-oct="Period" aria-label="Higher">+</button></div><div class="t-pads"></div></section>
  <section class="t-p t-sound" aria-label="Sound">
    <div class="t-pre"><button type="button" data-pre="ss-pv" aria-label="The sound before">‹</button><b></b><button type="button" data-pre="ss-nx" aria-label="The next sound">›</button></div>
    <div class="t-dice"><button type="button" data-a="s">${DIE}New sound</button><button type="button" data-a="n">${DIE}New notes</button></div>
    ${slide('t-tone', 'Dark', 'Bright')}${slide('t-vol', 'Quiet', 'Loud')}
    <div class="t-row"><button type="button" data-a="mute">Mute</button><button type="button" data-a="solo">Solo</button><button type="button" data-a="x">Clear notes</button></div>
  </section>
  <section class="t-p t-mix" aria-label="Mix">${ALL.concat(0).map(i => `<div class="t-ch" data-i="${i}" style="--h:${i ? K.HUE[i] : '#fff'}"><div class="t-fd"><u></u><s></s></div><button type="button">${i || 'All'}</button></div>`).join('')}</section>
  <section class="t-p t-fx" aria-label="Effects"></section>
  <nav class="t-tabs">${[['play', 'Play'], ['sound', 'Sound'], ['mix', 'Mix'], ['fx', 'Effects']].map(([k, n]) => `<button type="button" data-tab="${k}">${n}</button>`).join('')}</nav>
  <div class="t-sheet" role="dialog" hidden><div class="t-card"></div></div>
</div>`, root);
const $ = s => T9.querySelector(s), $$ = s => [...T9.querySelectorAll(s)];
/* where the disc goes: the box the grid left for it */
J.place = (W, H) => { const b = $('.t-disc').getBoundingClientRect(), say = document.getElementById('jr-say'); if (b.width) { say.style.left = b.x + b.width / 2 + 'px'; say.style.top = b.y + 'px'; say.style.maxWidth = b.width - 34 + 'px'; } return b.width ? { x: b.x + b.width / 2, y: b.y + b.height / 2, r: Math.max(40, Math.min(b.width, b.height) / 2 - 8) } : { x: W / 2, y: H / 2, r: Math.min(W, H) * 0.3 }; };

/* ---- WHICH WAY IT LIES ---- */
let cols = 4, rows = 4, seen = 0;
function lay() {
  const W = innerWidth, H = innerHeight, small = Math.min(W, H) < 600;
  T9.className = small ? (W > H ? 'phl' : 'ph') : (W > H ? 'padl' : 'pad');
  [cols, rows] = { ph: H < 640 ? [4, 3] : [4, 4], phl: [6, 3], pad: [8, 3], padl: [8, 3] }[T9.className];
  build(); K.size(); seen = 0;                               // the row of names finds its place again
}

/* ---- PADS ---- */
const pads = $('.t-pads'), HOME = KBSEQ.indexOf('KeyA'), NOTES = 'C C♯ D E♭ E F F♯ G A♭ A B♭ B'.split(' ');
const DRUM = { kik: 'Kick', snr: 'Snare', hh: 'Hat', cymb: 'Cymbal', perc: 'Perc', tom: 'Tom', wood: 'Wood', zap: 'Zap' };
let codes = [], padSig = '';
function codesNow() {
  const p = preset(), n = cols * rows;
  if (!p) return [];
  if (isKit(p)) return kbFull() ? KBSEQ.slice(HOME, HOME + 12) : Object.keys(NOTEKEYS_PIANO).slice(0, 12);
  if (isDrumCat(p.cat) && !isAudioCh(cur())) return ['KeyA'];
  if (!kbFull()) return Object.keys(NOTEKEYS_PIANO).slice(0, n);
  return n > 20 || isAudioCh(cur()) ? KBSEQ.slice(0, n) : KBSEQ.slice(HOME, HOME + n);      // a small screen starts at home, and − goes under it
}
const rawOf = c => isKit(preset()) ? KBBASE + noteOf(c, cur()) : KBBASE + S.oct * 12 + noteOf(c, cur());
function build() {
  const p = preset(); if (!p) return;
  const kit = isKit(p), one = !kit && isDrumCat(p.cat) && !isAudioCh(cur()); codes = codesNow();
  const sig = [cur(), T9.className, cols, rows, S.oct, CFG.scaleOn, CFG.scale, CFG.key, CFG.kbd, kit ? (p.kit || []).map(x => x && x.cat).join() : p.cat, codes.length].join('|');
  if (sig === padSig) return; padSig = sig; letGo();
  const c = kit ? (cols > 4 ? 6 : 4) : one ? 1 : cols, r = Math.ceil(codes.length / c);
  pads.style.gridTemplate = `repeat(${r},minmax(0,1fr)) / repeat(${c},minmax(0,1fr))`;
  /* low at the bottom left, as pads are */
  pads.innerHTML = codes.map((code, n) => {
    const m = rawOf(code), pc = ((m % 12) + 12) % 12, x = kit && p.kit && p.kit[pc];
    const name = kit ? DRUM[x && x.cat] || (x && x.cat ? 'Hit' : '') : one ? K.role(cur()) : isAudioCh(cur()) ? String(n + 1) : NOTES[pc];
    const root9 = !kit && !one && !isAudioCh(cur()) && pc === (CFG.scaleOn ? (CFG.key || 0) : 0);
    return `<div class="t-pad${root9 ? ' root' : ''}" data-c="${code}" style="grid-area:${r - Math.floor(n / c)}/${n % c + 1}"><b>${name}</b></div>`; }).join('');
  T9.classList.toggle('nooct', kit || one);
  $('.t-oct span').textContent = S.oct ? 'Octave ' + (S.oct > 0 ? '+' : '−') + Math.abs(S.oct) : 'Octave';
}
const fingers = new Map();                                  // pointer -> the key it holds
const down = (id, c) => { for (const [k, v] of fingers) if (v === c) { fingers.set(k, ''); K.send('keyup', c); }      // two thumbs on one pad: it is struck again
  fingers.set(id, c); K.send('keydown', c); K.struck((pads.querySelector(`[data-c="${c}"] b`) || {}).textContent || ''); lit(c, true); };
const up = id => { const c = fingers.get(id); fingers.delete(id); if (c) { K.send('keyup', c); lit(c, false); } };
const lit = (c, v) => { const n = pads.querySelector(`[data-c="${c}"]`); if (n) n.classList.toggle('dn', v); };
function letGo() { for (const id of [...fingers.keys()]) up(id); }
pads.addEventListener('pointerdown', e => { const n = e.target.closest('.t-pad'); e.preventDefault(); if (!n) return; try { pads.setPointerCapture(e.pointerId); } catch (_) {} down(e.pointerId, n.dataset.c); });
pads.addEventListener('pointermove', e => {
  if (!fingers.has(e.pointerId) || isDrumCat(preset().cat) || isKit(preset())) return;
  const n = document.elementFromPoint(e.clientX, e.clientY), t = n && n.closest('.t-pad'); if (!t || t.dataset.c === fingers.get(e.pointerId)) return;
  up(e.pointerId); down(e.pointerId, t.dataset.c);
});
for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) pads.addEventListener(k, e => up(e.pointerId));

/* ---- EFFECTS ---- held, or kept on with Hold */
const DJC = Object.keys(DJCODE).sort((a, b) => DJCODE[a] - DJCODE[b]), GMC = Object.keys(GMCODE).sort((a, b) => GMCODE[a] - GMCODE[b]);
const fx = $('.t-fx'), fxOn = new Map(); let keep = false, fxSig = '';
function buildFx() {
  const W = window.STUDIO && STUDIO.word, a = DJC.map((_, i) => STUDIO.padName ? STUDIO.padName(i) : djName(i)), b = GMFX.map(f => W ? W.trick(f.n) : f.n), sig = a + '|' + b;
  if (sig === fxSig) return; fxSig = sig;
  fx.innerHTML = a.map((n, i) => `<div class="t-f" data-dj="${i}"><b>${n}</b></div>`).join('') + b.map((n, i) => `<div class="t-f nt" data-gm="${i}"><b>${n}</b></div>`).join('') + '<button type="button" class="t-hold">Hold</button>';
}
fx.addEventListener('pointerdown', e => {
  const n = e.target.closest('.t-f'); if (!n) return; e.preventDefault(); try { fx.setPointerCapture(e.pointerId); } catch (_) {}
  const dj = n.dataset.dj !== undefined, i = +(dj ? n.dataset.dj : n.dataset.gm);
  if (dj) djPress(i, keep); else gmPress(i, keep);
  fxOn.set(e.pointerId, dj ? DJC[i] : GMC[i]);
});
const fxUp = e => { const c = fxOn.get(e.pointerId); if (!c) return; fxOn.delete(e.pointerId); if (![...fxOn.values()].includes(c)) K.send('keyup', c); };
for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) fx.addEventListener(k, fxUp);
/* Hold off lets everything go that it was keeping */
fx.addEventListener('click', e => { if (!e.target.closest('.t-hold')) return; keep = !keep; if (!keep) { for (const i of Object.keys(djLatch)) djPress(+i, false); for (const i of Object.keys(gmLatch)) gmPress(+i, false); } });

/* ---- SLIDERS AND FADERS ---- a drag moves it from where it is: nothing jumps to the finger */
function drag(node, axis, px, start, step) {
  let id = null, at = 0, acc = 0;
  node.addEventListener('pointerdown', e => { if (id !== null) return; e.preventDefault(); id = e.pointerId; at = axis === 'x' ? e.clientX : -e.clientY; acc = 0; try { node.setPointerCapture(id); } catch (_) {} if (start) start(); });
  node.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const v = axis === 'x' ? e.clientX : -e.clientY, u = px(node); acc += v - at; at = v; const n = Math.trunc(acc / u); if (n) { acc -= n * u; step(n); } });
  for (const k of ['pointerup', 'pointercancel']) node.addEventListener(k, e => { if (e.pointerId === id) id = null; });
}
const len = n => n.querySelector('i').getBoundingClientRect().width;
drag($('#t-tone'), 'x', n => len(n) / 60, null, n => { for (let k = Math.abs(n); k > 0; k--) K.turnTone(n > 0 ? 'ArrowUp' : 'ArrowDown'); });
drag($('#t-vol'), 'x', n => len(n) / 100, () => pushUndo('mix'), n => meterNudge(cur(), n, 0));
for (const c of $$('.t-ch')) { const i = +c.dataset.i, f = c.querySelector('.t-fd');
  drag(f, 'y', () => f.getBoundingClientRect().height / 100, () => pushUndo('mix'), n => i ? meterNudge(i, n, 0) : masterNudge(n));
  c.querySelector('button').addEventListener('click', () => { if (i) K.go(i); }); }

/* ---- TEMPO, KEY, SETS ---- one card over the disc */
const sheet = $('.t-sheet'), card = $('.t-card'); let open = '', sheetSig = '', ask = null;
const twice = k => { if (ask && ask.k === k && performance.now() - ask.t < 4000) { ask = null; return true; } ask = { k, t: performance.now() }; return false; };
const show = k => { open = open === k ? '' : k; sheet.hidden = !open; sheetSig = ''; ask = null; draw(); };
const SHEET = {
  bpm: () => `<h2>Tempo</h2><div class="t-big"><button type="button" data-s="bpm-">−</button><b>${Math.round(T.bpm)}</b><button type="button" data-s="bpm+">+</button></div><button type="button" class="wide" data-s="tap">Tap the beat here</button>
    <div class="t-line"><span>Swing</span><button type="button" data-s="sw-">−</button><b>${S.grv.amt | 0}%</b><button type="button" data-s="sw+">+</button></div>
    <div class="t-two"><button type="button" class="${S.metro ? 'on' : ''}" data-s="click">Click</button><button type="button" class="${CFG.qOn ? 'on' : ''}" data-s="snap">Snap to the beat</button></div>`,
  key: () => `<h2>Key</h2><div class="t-keys">${NOTES.map((n, i) => `<button type="button" data-s="k${i}" class="${CFG.scaleOn && i === (CFG.key || 0) ? 'on' : ''}">${n}</button>`).join('')}</div><div class="t-two">${K.MODES.map((n, i) => `<button type="button" data-s="m${i}" class="${CFG.scaleOn && CFG.scale === i ? 'on' : ''}">${n}</button>`).join('')}</div>`,
  more: () => { const all = sessAll(); return `<h2>Your sets</h2><div class="t-sets">${Array.from({ length: 10 }, (_, i) => `<button type="button" data-s="o${i}" class="${i === S.setSlot ? 'on' : all[i] ? '' : 'mt'}">${i + 1}<small>${i === S.setSlot ? 'open' : all[i] ? 'saved' : 'empty'}</small></button>`).join('')}</div>
    <div class="t-two"><button type="button" data-s="save">Save</button><button type="button" data-s="new">${ask && ask.k === 'new' ? 'Sure? Tap again' : 'New set'}</button><button type="button" data-s="wav">Record to WAV</button><button type="button" data-s="exp">Save as a file</button><button type="button" data-s="imp">Open a file</button><button type="button" data-s="redo">Redo</button></div>
    ${/^ph/.test(T9.className) ? '' : '<button type="button" class="wide" data-s="full">Full view</button>'}${navigator.standalone === false ? '<p>For the whole screen: Share, then Add to Home Screen.</p>' : ''}`; }
};
const free = () => { const a = sessAll(); for (let i = 0; i < 10; i++) if (!a[i]) return i; return -1; };
card.addEventListener('click', e => {
  const b = e.target.closest('[data-s]'); if (!b) return; const s = b.dataset.s, n = +s.slice(1);
  if (s === 'bpm-' || s === 'bpm+') K.tempo(s === 'bpm+' ? 1 : -1);
  else if (s === 'sw-' || s === 'sw+') setting('swing', s === 'sw+' ? 1 : -1);
  else if (s === 'click') STUDIO.global('KeyM'); else if (s === 'snap') STUDIO.global('KeyQ');
  else if (/^k\d/.test(s)) { if (!CFG.scaleOn) scaleSwitch(); K.toKey(n - (CFG.key || 0)); }
  else if (/^m\d/.test(s)) { if (!CFG.scaleOn) scaleSwitch(); K.toScale(n); }
  else if (/^o\d/.test(s)) { if (n === S.setSlot) return; if (sessAll()[n]) { loadSlot(n); show(''); } else saveToSlot(n); }      // an empty place is a place to save
  else if (s === 'save') { const at = S.setSlot != null && S.setSlot >= 0 ? S.setSlot : free(); if (at < 0) flash('all ten places are full: open one, then save'); else saveToSlot(at); }
  else if (s === 'new') { if (twice('new')) { newSet(); show(''); } }
  else if (s === 'wav') { show(''); exportAudio(false); } else if (s === 'exp') exportSet(); else if (s === 'imp') { show(''); importSet(); }
  else if (s === 'redo') doRedo(); else if (s === 'full') { show(''); J.go(false); }
  sheetSig = ''; draw();
});
card.addEventListener('pointerdown', e => { if (e.target.closest('[data-s=tap]')) { e.preventDefault(); STUDIO.global('KeyB'); } });
sheet.addEventListener('click', e => { if (e.target === sheet) show(''); });

/* ---- BUTTONS ---- */
T9.addEventListener('click', e => {
  /* it stops here: ui/junior.js under it takes any button it does not know for Undo, and a card that
     was just rewritten can no longer say whose button it was */
  e.stopPropagation(); if (document.activeElement && document.activeElement.tagName === 'BUTTON') document.activeElement.blur();
  const b = e.target.closest('button'); if (!b || b.closest('.t-sheet')) return; const d = b.dataset;
  if (d.tab) { T9.dataset.tab = d.tab; letGo(); lay(); } else if (d.oct) K.tap(d.oct); else if (d.pre) document.getElementById(d.pre).click();
  else if (b.closest('.t-names')) K.go(+d.i);
  else if (d.a) ({ s: K.newSound, n: K.newNotes, x: () => K.empty(cur()), mute: () => msToggle(cur(), 'mute'), solo: () => msToggle(cur(), 'solo') })[d.a]();
  else if (b.id === 't-bpm') show('bpm'); else if (b.id === 't-key') show('key'); else if (b.id === 't-more') show('more'); else if (b.id === 't-full') TENSEND.more(); else if (b.id === 't-un') doUndo();
});
/* the tempo can be dragged where it stands, too */
{ let moved = false; const n = $('#t-bpm'); drag(n, 'x', () => 5, () => { moved = false; }, k => { moved = true; K.tempo(k); });
  n.addEventListener('click', e => { if (moved) { moved = false; e.stopImmediatePropagation(); } }, true); }

/* ---- WHAT IT SAYS ---- written only when it changed */
const was = new WeakMap(), put = (n, k, v, f) => { let m = was.get(n); if (!m) was.set(n, m = {}); if (m[k] !== v) { m[k] = v; f(n, v); } };
const txt = (n, v) => put(n, 't', v, (a, b) => { a.textContent = b; }), cls = (n, c, v) => put(n, 'c' + c, !!v, (a, b) => a.classList.toggle(c, b));
const names = $$('.t-names button'), chans = $$('.t-ch'); let hue = '';
function draw() {
  const c = cur(), p = preset(); if (!p) return;
  if (hue !== K.HUE[c]) { hue = K.HUE[c]; for (const n of [html, document.body]) n.style.setProperty('background', hue, 'important'); }
  T9.dataset.tab = T9.dataset.tab || 'play'; for (const b of $$('.t-tabs button')) cls(b, 'on', b.dataset.tab === T9.dataset.tab);
  txt($('#t-bpm b'), String(Math.round(T.bpm))); txt($('#t-key b'), CFG.scaleOn ? K.ROOT() : 'All'); txt($('#t-key span'), CFG.scaleOn ? K.MODES[CFG.scale] || '' : 'every note'); cls($('#t-un'), 'no', !UNDO.stack.length);
  for (const b of names) { const i = +b.dataset.i, l = laneOf(i); txt(b.firstChild, K.role(i) || '–'); cls(b, 'on', i === c); cls(b, 'mu', l && l.mute); put(b.lastChild.firstChild, 'w', Math.round(Math.min(1, Math.sqrt(K.lv[i] || 0) * 1.1) * 40) / 40, (n, v) => { n.style.transform = `scaleX(${v})`; }); }
  if (seen !== c) { seen = c; const b = names[c - 1]; if (b) b.parentNode.scrollTo({ left: b.offsetLeft - (b.parentNode.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); }
  build();
  /* the pads show the loop playing itself */
  const ev = T.playing ? (l => l && !l.mute ? l.events.filter(e => { const d = (((posNow() - e.t) % l.len) + l.len) % l.len; return d < Math.max(0.12, Math.min(e.dur || 0.25, 4)); }).map(e => heardMidi(c, e.midi)) : [])(laneOf(c)) : [];
  for (const n of pads.children) cls(n, 'go', ev.length && ev.includes(heardMidi(c, rawOf(n.dataset.c))));
  const t9 = K.tone(c); cls($('#t-tone'), 'no', t9 === null); const bar = (n, v) => put(n.querySelector('u'), 'w', v, (a, b) => { a.style.transform = `scaleX(${b})`; n.setAttribute('aria-valuenow', Math.round(b * 100)); });
  bar($('#t-tone'), t9 || 0); bar($('#t-vol'), K.vol(c) / 100);
  txt($('.t-pre b'), (window.STUDIO && STUDIO.word ? STUDIO.word.name(p.name) : p.name) || K.role(c));
  const l = laneOf(c); cls($('[data-a=mute]'), 'on', l && l.mute); cls($('[data-a=solo]'), 'on', l && l.solo); cls($('[data-a=x]'), 'no', !K.has(c));
  for (const n of chans) { const i = +n.dataset.i, li = i && laneOf(i), v = i ? K.vol(i) / 100 : volToF(S.mLvl ?? 0.8) / 100; put(n.querySelector('u'), 'w', v, (a, b) => { a.style.transform = `scaleY(${b})`; });
    put(n.querySelector('s'), 'w', Math.round(Math.min(1, Math.sqrt(K.lv[i] || 0) * 1.1) * 60) / 60, (a, b) => { a.style.transform = `scaleY(${b})`; }); cls(n, 'on', i === c); cls(n, 'mu', li && li.mute); }
  if (window.STUDIO && STUDIO.padName) buildFx();
  for (const n of fx.children) { const d = n.dataset; cls(n, 'on', d.dj !== undefined ? djHeld[d.dj] || djLatch[d.dj] : d.gm !== undefined ? gmHeld[d.gm] || gmLatch[d.gm] : keep); }
  if (open) { if (ask && performance.now() - ask.t > 4000) ask = null; const h = SHEET[open](); if (h !== sheetSig) { sheetSig = h; card.innerHTML = h; } }
}

/* ---- WHAT AN iPHONE NEEDS ---- */
/* sound only starts from a finger lifting, and a phone call or the lock screen stops it: every touch asks again */
const wake = () => { if (AC.state !== 'running') AC.resume().catch(() => {}); };
for (const k of ['pointerup', 'touchend', 'click']) addEventListener(k, wake, true);
/* the ring switch on the side is for ringing: this is an instrument */
const ses = navigator.audioSession, ask4 = v => { try { if (ses) ses.type = v; } catch (_) {} }; ask4('playback');
if (ses && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) { const g = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia = c => { ask4('play-and-record'); return g(c); }; }
/* the screen does not go dark while the music plays */
let lock = null, asking = false;
setInterval(() => { if (!navigator.wakeLock || asking) return; const want = T.playing && !document.hidden;
  if (want && !lock) { asking = true; navigator.wakeLock.request('screen').then(l => { lock = l; l.addEventListener('release', () => { lock = null; }); }).catch(() => {}).finally(() => { asking = false; }); } else if (!want && lock) lock.release(); }, 2000);
/* no zoom from two quick taps, no magnifier, no menu on a long press */
for (const k of ['gesturestart', 'dblclick']) document.addEventListener(k, e => e.preventDefault());
document.addEventListener('contextmenu', e => e.preventDefault());
root.addEventListener('touchmove', e => { if (!e.target.closest('.t-names,.t-card')) e.preventDefault(); }, { passive: false });
document.addEventListener('visibilitychange', () => { if (document.hidden) letGo(); });

addEventListener('resize', lay); addEventListener('load', lay);
const css = document.querySelector('link[href="ui/touch.css"]'); if (css) css.addEventListener('load', lay);
if (document.fonts) document.fonts.ready.then(lay);
new ResizeObserver(() => K.size()).observe($('.t-disc'));
let at = 0; (function tick(t) { requestAnimationFrame(tick); if (!J.on || t - at < 33) return; at = t; try { draw(); } catch (e) { if (!tick.e) { tick.e = 1; console.error('touch', e); } } })(0);
/* the colour is this view's: the full view has its own */
/* and Safari colours its bars after what is fixed behind them: the full view is out of sight while this is up */
let awayT = 0; const under = () => { clearTimeout(awayT); if (J.on) awayT = setTimeout(() => html.classList.add('t-over'), html.classList.contains('t-over') ? 0 : 1300); else html.classList.remove('t-over'); };
const go = J.go; J.go = to => { go(to); under(); if (!J.on) { hue = ''; for (const n of [html, document.body]) n.style.removeProperty('background'); } else lay(); };
under(); if (J.on) html.classList.add('t-over');
lay(); J.touchState = () => ({ cls: T9.className, codes, fingers: fingers.size, fx: fxOn.size, open });
})();
