"use strict";
/* =====================================================================
   TEN · Studio — FIRST STEPS.

   Gad, 2026-12-15: "easy to discover how to start". Six things, one at a time, on
   the line above the keys: what to press, with the key ringed on the board and
   the same thing ringed for the mouse. It is never a window and never in the
   way: anything else that has something to say takes the line.

   A step is done when the ENGINE shows it was done, however you did it, so
   somebody who already knows skips through by playing. Done once, it is gone;
   Settings brings it back. After them come the TIPS: one thing to try, offered
   when what you have makes it worth trying, and never while your hands are busy.
   Reads only. What is done is kept in
   localStorage 'ten-start', which is this face's own.
   ===================================================================== */
(function(){
const ST = window.STUDIO, KEY = 'ten-start';
const kb = s => '<kbd>' + s + '</kbd>';
const STEPS = [
  { id: 'beat', keys: ['Space'], el: '#st-play', say: () => kb('space') + ' starts the beat' },
  { id: 'play', keys: ['KeyA', 'KeyS', 'KeyD', 'KeyF'], say: () => 'Now play along on ' + kb('A') + kb('S') + kb('D') + kb('F') + ', your ' + (isKit(S.presets[S.curPreset]) ? 'drums' : 'notes') },
  { id: 'keep', keys: ['Tab'], el: '#st-rec', say: () => ST.unkept() ? 'The outlined notes are yours: ' + kb('tab') + ' puts them in the loop' : 'Play a few notes, then ' + kb('tab') + ' puts them in the loop' },
  { id: 'pick', keys: ['Digit5', 'Digit6', 'Digit7', 'Digit8'], say: () => 'Pick another sound: ' + kb('1') + ' to ' + kb('9') + ', or click a channel' },
  { id: 'dice', keys: ['Slash'], el: '#st-dice', say: () => 'Out of ideas? ' + kb('/') + ' writes a part for you' },
  { id: 'sound', keys: ['Enter'], el: '#ss-fold', say: () => kb('return') + ' opens the sound, so you can change it' },
  { id: 'rest', get keys() { return S.layer >= 2 ? ['Escape'] : []; }, el: '#st-nav-find', say: () => S.layer >= 2 ? kb('esc') + ' goes back to the notes' : kb('⌘') + kb('F') + ' finds everything else. Rest the mouse on anything to see its key' }
];
let done = {}; try { done = JSON.parse(localStorage[KEY] || '{}') || {}; } catch (_) {}
const keep = () => { try { localStorage[KEY] = JSON.stringify(done); } catch (_) {} };
const mark = id => { if (!done[id]) { done[id] = 1; keep(); } };
ST.firstSteps = on => { const tips = done; done = {}; if (!on) { for (const k in tips) done[k] = tips[k]; for (const s of STEPS) done[s.id] = 1; } tip = null; keep(); at = null; was = null; ST.moved(); };

const head = document.querySelector('#st-keys .sk-head'), box = document.createElement('span'); box.id = 'st-start'; head.appendChild(box);
let at = null, was = null, html = '', ringed = null, openAt = 0;
box.addEventListener('click', e => { if (!e.target.closest('button')) return;
  if (tip) { mark('t-' + tip.id); tip = null; restAt = performance.now(); ST.moved(); } else ST.firstSteps(false); });

/* ---- TIPS: what the first steps leave out, each at the moment it is any use.
   `when` is that moment, `did` is the engine showing it has been done, by whatever
   road: somebody who already does it never sees it. One stays up for 20 seconds in
   all, comes round twice at most, and a minute passes before the next. ---- */
const lanes = () => (S.patterns[S.editPat] || {}).lanes || [], full = () => CHANS().filter(i => i && lanes()[i] && lanes()[i].events.length);
const nameOf = i => ST.word.name((S.presets[i] || {}).name) || 'channel ' + i, here = () => S.layer >= 2 ? S.editSnd : S.curPreset;
const TIPS = [
  { id: 'mute', keys: () => ['ShiftLeft', 'Digit' + full()[0]], when: () => T.playing && S.layer === 1 && full().length >= 3, did: () => CHANS().some(i => i && lanes()[i] && lanes()[i].mute), say: () => 'Take something out for a while: hold left ' + kb('⇧') + ' and press ' + kb(full()[0]) + ' to mute ' + nameOf(full()[0]) },
  { id: 'dial', keys: () => ['ArrowUD'], when: () => T.playing && S.layer === 1 && full().includes(S.curPreset) && !isAudioCh(S.curPreset), did: () => turned > 3, say: () => { const d = deskDial(); return d && kb('↑') + kb('↓') + ' turns ' + ST.word.param(d.lbl, d.id) + ' on ' + nameOf(S.curPreset) + ' while it plays'; } },
  { id: 'clip', keys: () => ['Digit' + S.curPreset, 'KeyB'], when: () => T.playing && S.layer === 1 && full().includes(S.curPreset) && full().length >= 3, did: () => CHANS().some(i => i && S.clipAt && S.clipAt[i]), say: () => 'Give ' + nameOf(S.curPreset) + ' a second version: hold ' + kb(S.curPreset) + ' and press ' + kb('B') + '. ' + kb('A') + ' brings this one back' },
  { id: 'part', keys: () => ['AltLeft', 'KeyF'], when: () => S.layer >= 2 && !S.mSel && !isAudioCh(here()) && !isKit(S.presets[here()]), did: () => !!HOLD.opt, say: () => 'Go straight to a part: hold ' + kb('⌥') + ' and press ' + kb('F') + ' for the filter, ' + kb('D') + ' for the delay' },
  { id: 'move', keys: () => ['Tab'], when: () => T.playing && S.layer >= 2 && !S.mSel && !!done['t-part'], did: () => CHANS().some(i => i && S.presets[i] && autoLanes(S.presets[i]).length), say: () => 'Make a dial move by itself: hold ' + kb('tab') + ', turn it, let go' },
  { id: 'pads', keys: () => ['Digit0'], when: () => T.playing && S.layer === 1 && full().length >= 4, did: () => S.mSel && Object.values(djHeld).some(Boolean), say: () => kb('0') + ' is the whole mix. There, hold ' + kb('A') + ' to ' + kb(';') + ' for effects on everything' },
  { id: 'save', keys: () => ['MetaLeft', 'KeyS'], when: () => S.layer === 1 && full().length >= 5, did: () => S.setSlot != null && S.setSlot >= 0, say: () => kb('⌘') + kb('S') + ' puts this set in a slot of its own, so you can start another' }
];
let tip = null, restAt = performance.now(), handAt = 0, shownFor = 0, lastTick = 0, turned = 0, dialWas = '';
addEventListener('keydown', () => { handAt = performance.now(); }, true);
addEventListener('pointerdown', () => { handAt = performance.now(); }, true);
const is = f => { try { return f(); } catch (_) { return false; } };
function tipNow() {
  const t = performance.now(), dt = Math.min(200, t - lastTick); lastTick = t;
  const d = S.layer === 1 && !S.mSel && is(deskDial), v = d ? S.curPreset + d.id + d.lbl : '', w = d ? v + d.val : '';
  if (d && dialWas && dialWas.startsWith(v) && dialWas !== w && !isKit(S.presets[S.curPreset])) turned++; dialWas = w;
  for (const x of TIPS) if (!done['t-' + x.id] && is(x.did)) { mark('t-' + x.id); if (tip === x) { tip = null; restAt = t; } }
  if (tip) { if (!is(tip.when)) { tip = null; restAt = t; }
    else if (ST.idle && (shownFor += dt) > 20000) { if (done['s-' + tip.id]) mark('t-' + tip.id); else mark('s-' + tip.id); tip = null; restAt = t; } }
  /* a pause, and hands that have been still for a moment: playing is not interrupted */
  if (!tip && t - restAt > (ST.tipRest || 60000) && t - handAt > 4000 && ST.idle && !ST.unkept()) { tip = TIPS.find(x => !done['t-' + x.id] && is(x.when) && is(x.say)) || null; shownFor = 0; }
  return tip;
}
/* for tools/probe.js */
ST.tips = { list: TIPS, now: () => tip, done: () => ({ ...done }), clear: () => { for (const k in done) if (/^[ts]-/.test(k)) delete done[k]; keep(); tip = null; turned = 0; restAt = -1e9; } };

/* what happened since the last look: each asks the engine, not the key */
addEventListener('keydown', e => { if (e.code === 'Slash' && !e.repeat && S.layer >= 1 && at && at.id === 'dice' && !document.querySelector('#st-find.open')) mark('dice'); }, true);
addEventListener('click', e => { if (at && at.id === 'dice' && e.target.closest('#st-dice button')) mark('dice'); }, true);
const sum = pi => { const l = S.patterns[S.editPat] && S.patterns[S.editPat].lanes[pi]; return l ? l.events.length + '|' + l.events.reduce((a, e) => a + e.t, 0) : ''; };
function watch() {
  const uk = ST.unkept(), pi = S.layer >= 2 ? S.editSnd : S.curPreset, now = { pi, uk: !!uk, sum: sum(pi) };
  if (T.playing) mark('beat');
  if (uk) mark('play');
  if (was && was.pi === pi && was.uk && !uk && was.sum !== now.sum) { mark('play'); mark('keep'); }
  if (at && at.id === 'pick' && was && was.pi !== pi) mark('pick');
  if (S.layer >= 2) mark('sound');
  if (at && at.id === 'rest') { openAt = openAt || performance.now(); if (document.querySelector('#st-find.open') || (S.layer === 1 && performance.now() - openAt > 12000)) mark('rest'); } else openAt = 0;
  was = now;
}
ST.texts.push(() => {
  if (STEPS.some(s => !done[s.id])) watch();
  /* notes waiting to be kept are the news, whatever step this is */
  const i = !done.keep && ST.unkept() ? 2 : STEPS.findIndex(s => !done[s.id]); at = i < 0 ? null : STEPS[i];
  const on = !ST.touring && !!at && ST.idle && S.layer >= 1 && !PICK && !S.mSel, tp = at || ST.touring ? null : tipNow(), show = !!tp && ST.idle && !PICK, line = show && is(tp.say);
  ST.next = on ? at.keys : line ? is(tp.keys) || null : null;
  const h = line ? '<span>' + line + '</span><button type="button">got it</button>' : on ? '<i>' + STEPS.map((_, n) => '<u' + (n === i ? ' class="now"' : done[STEPS[n].id] ? ' class="did"' : '') + '></u>').join('') + '</i><span>' + at.say() + '</span><button type="button">skip</button>' : '';
  if (h !== html) { html = h; box.innerHTML = h; head.classList.toggle('starting', on || !!line); box.className = line ? 'tip' : ''; ST.moved(); }
  const el = on && at.el ? document.querySelector(at.el) : null;
  if (el !== ringed) { if (ringed) ringed.removeAttribute('data-next'); if (el) el.setAttribute('data-next', ''); ringed = el; }
});
})();
