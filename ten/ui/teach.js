"use strict";
/* =====================================================================
   TEN · Studio — rest the mouse on anything and the keyboard shows its key.

   Gad, 2026-12-15: "add more ways to learn the key commands" and "more
   explanation labels and text on the keys". Two things come from here:

     a CONTROL   a dial, a tile, a clip, a button: its keys light on the drawn
                 keyboard, named for what they would do, and the line above
                 reads the gesture out
     a KEY       the line above says in a sentence what it does right now

   Nothing is listed by hand that the engine can be asked: which letter opens a
   slot, and which pair turns a dial, are read off OPTRACK and its mag row, the
   table the gesture itself runs on. A control with no key of its own says so.
   It waits for the mouse to rest, so crossing the screen lights nothing, and
   it only draws: no key is pressed, no state is touched.
   ===================================================================== */
(function(){
const ST = window.STUDIO, W = ST.word, P = ST.printed, HUE = ST.HUE;
const REST = 280;
const safe = f => { try { return f(); } catch (_) { return null; } };
const up = c => P(c).length === 1 ? P(c).toUpperCase() : P(c);
const dig = n => 'Digit' + n;

/* the letter that opens this slot, and which of its kind it is. The doors with
   a name of their own first; ⌥X (any effect) last; ⌥M follows the cursor, so
   it is never a promise. */
function door(c, pi) {
  if (c.master || c.si < 0) return null;
  const pre = S.presets[pi], rk = modHolder(pre, c.rid)[c.rid]; if (!rk) return null;
  const codes = Object.keys(OPTRACK).filter(k => OPTRACK[k].id === c.rid && k !== 'KeyM').sort((a, b) => (a === 'KeyX') - (b === 'KeyX'));
  for (const code of codes) {
    const T2 = OPTRACK[code];
    if (!T2.nav) { const sl = optSlot(pi, code, false); if (sl && !sl.off && rk[c.si] === sl) return { code, T2, n: 0, many: 1 }; continue; }
    const ls = T2.find(rk), n = ls.indexOf(c.si); if (n >= 0 && n < 9) return { code, T2, n, many: ls.length };
  }
  return null;
}
/* inside that scope, the keys that turn this param */
function turn(D, c, pi, key) {
  const H = { c: D.code, ch: pi, nav: 1, si: c.si };
  if (!D.T2.nav) { const T2 = D.T2; return key === T2.dial.p ? ['ArrowUD'] : T2.mode && key === T2.mode.p ? ['ArrowLeft', 'ArrowRight'] : T2.size && key === T2.size.p ? ['Comma', 'Period'] : null; }
  const C = magCtx(H); if (!C) return null;
  const at = k => { const F = magSpec(C, magKey(k, C.slot)); return F && F.spec.key; };
  const ax = magAx(C);
  if (at(ax[0]) === key) return ['ArrowUD'];
  if (at(ax[1]) === key) return ['ArrowLeft', 'ArrowRight'];
  for (const p of MAGPAIR) if (at(magCell(C, p.cell)) === key) return [p.lo, p.hi];
  for (const k in C.mag.keys || {}) if (at(C.mag.keys[k]) === key) return [k, 'ArrowUD'];
  return null;
}
const show = ks => ks.map(k => k === 'ArrowUD' ? '↑↓' : up(k)).join(ks[1] === 'ArrowUD' ? ', then ' : ' ');
function cardLesson(c, i, pi) {
  const d = i == null ? null : c.dials[i], sp = d && d.sp, hue = HUE[c.master ? 0 : pi];
  const name = c.prst ? 'Sound' : W.title(c.rid, c.title, true), what = sp ? W.param(sp.lbl, c.rid) : '', say = what && W.say(what);
  const head = (what ? name + ' ' + what : name) + (say ? ' · ' + say : ''), out = {};
  const D = safe(() => door(c, pi));
  /* a menu in the header: ⌥ and one of the three pairs, on whatever part is open */
  const hd = sp ? ST.heads(c.dials.map(x => x.sp), {}) : [], hp = hd.indexOf(i), PR = [['BracketLeft', 'BracketRight'], ['Semicolon', 'Quote'], ['Comma', 'Period']][hp];
  if (hp >= 0 && !(D && safe(() => turn(D, c, pi, sp.key)))) {
    if (S.layer < 2) out.Enter = ['edit', 'the sound', 'lay'];
    out.AltLeft = ['hold', S.layer < 2 ? 'then' : 'first', 'lay']; if (!PR) out.ArrowUD = ['choices', 'go to it', 'lay now'];
    const ks = PR || ['Comma', 'Period']; out[ks[0]] = [what, 'previous', 'lay now']; out[ks[1]] = [what, 'next', 'lay now'];
    return { hue, out, keys: Object.keys(out), text: head + '      with this part open, hold ⌥, then ' + (PR ? '' : '↓ until it is lit, then ') + show(ks) };
  }
  if (!D) {
    out.Enter = ['edit', 'the sound', 'lay']; if (what) { out.ArrowLeft = ['back', 'one dial', 'lay']; out.ArrowRight = ['next', 'one dial', 'lay']; out.ArrowUD = ['turn', what, 'lay']; }
    return { hue, out, keys: Object.keys(out), text: head + '      no key of its own: return' + (what ? ', ←→ to reach it, ↑↓ to turn' : ' opens the sound') };
  }
  const word = D.T2.name === 'sound' ? 'osc' : D.T2.name, steps = ['hold ⌥ ' + up(D.code)];
  out.AltLeft = ['hold', 'first', 'lay']; out[D.code] = [word, 'hold too', 'lay now'];
  if (D.n > 0 || D.many > 1) { out[dig(D.n + 1)] = ['number ' + (D.n + 1), word, 'lay']; if (D.n > 0) steps.push(String(D.n + 1)); }
  if (sp) {
    const ks = safe(() => turn(D, c, pi, sp.key));
    if (ks) { steps.push(show(ks)); for (const k of ks) out[k] = [what, k === 'ArrowUD' ? 'turn it' : k === ks[0] ? (ks[1] === 'ArrowUD' ? 'pick it' : 'less') : 'more', 'lay now']; }
    else { out.AltLeft = out[D.code] = null; for (const k in out) delete out[k];
      Object.assign(out, { Enter: ['edit', 'the sound', 'lay'], ArrowLeft: ['back', 'one dial', 'lay'], ArrowRight: ['next', 'one dial', 'lay'], ArrowUD: ['turn', what, 'lay'] });
      return { hue, out, keys: Object.keys(out), text: head + '      no key of its own: return, ←→ to reach it, ↑↓ to turn' }; }
  }
  return { hue, out, keys: Object.keys(out), door: D, text: head + '      ' + steps.join(', then ') };
}

/* ---- everything that is not the sound: [selector, (el) → lesson] ---- */
const L = (text, out, hue) => ({ text, out, hue, keys: Object.keys(out) });
const SH = { ShiftLeft: ['hold', 'first', 'lay'] }, OP = { MetaLeft: ['hold', 'first', 'lay'] }, BS = { Backquote: ['hold', 'first', 'lay'] };
const nameOf = i => i ? (S.presets[i] && ST.word.name(S.presets[i].name)) || 'ch ' + i : 'Master';
const PLAIN = [
  ['#st-play', () => L('play and stop      space', { Space: ['play · stop', '', 'lay now'] })],
  ['#st-mode', () => L('whether recording replaces what is there or adds to it      hold left ⇧, then O', { ...SH, KeyO: ['overdub', 'on, off', 'lay now'] })],
  ['#st-snap', () => L('snap what you play to the grid      hold left ⇧, then Q', { ...SH, KeyQ: ['snap', 'on, off', 'lay now'] })],
  ['#st-click', () => L('a click on every beat, for playing in time      hold left ⇧, then M. Keep M down, ↑↓ the tempo', { ...SH, KeyM: ['click', 'on, off', 'lay now'] })],
  ['#st-un', () => { const u = UNDO.stack[UNDO.stack.length - 1]; return L((u ? 'take back ' + W.what(u.label) : 'nothing to take back yet') + '      ⌘ Z', { ...OP, KeyZ: ['undo', 'last step', 'lay now'] }); }],
  ['#st-re', () => { const u = UNDO.redo[UNDO.redo.length - 1]; return L((u ? 'put back ' + W.what(u.label) : 'nothing to put back') + '      ⌘ ⇧ Z', { ...OP, ...SH, KeyZ: ['redo', 'put it back', 'lay now'] }); }],
  ['#sg-from', () => L('begin this clip with the notes of the other one. That one stays as it is      ⌘ C before you leave it, ⌘ V here', { ...OP, KeyC: ['copy', 'first', 'lay'], KeyV: ['paste', 'here', 'lay now'] }, HUE[S.curPreset])],
  ['#st-rec', () => L('keep what you just played      tap tab. Or hold it while the loop runs, and play', { Tab: ['rec', 'tap: keep it', 'lay now'] }, '#FF8A80')],
  ['#st-bpm', () => L('the tempo      hold left ⇧ and tap B in time', { ...SH, KeyB: ['tap', 'in time', 'lay now'] })],
  ['#st-key', () => L('the scale your keys play. Click: on, off. Drag up for the key, across for the scale      hold left ⌘, then K. Keep it down, ↑↓ key, ←→ scale', { ...OP, KeyK: ['scale', 'on, off', 'lay now'] })],
  ['#st-nav-play', () => L('back to the notes      esc', { Escape: ['back', '', 'lay now'] })],
  ['#st-proj', () => L('your sets: open, save, start a new one      hold left ⌘, then S saves, L opens', { ...OP, KeyS: ['save', 'this set', 'lay now'], KeyL: ['load', 'a set', 'lay now'] })],
  ['#ss-mute', () => { const i = S.curPreset, l = S.patterns[S.editPat].lanes[i]; return L((l && l.mute ? 'let ' + nameOf(i) + ' be heard again' : 'silence ' + nameOf(i) + ', its notes stay') + '      hold left ⇧, then ' + i, { ...SH, [dig(i)]: [nameOf(i), 'mute', 'lay now'] }, HUE[i]); }],
  ['#ss-solo', () => { const i = S.curPreset, l = S.patterns[S.editPat].lanes[i]; return L((l && l.solo ? 'let everyone play again' : 'hear only ' + nameOf(i)) + "      hold left ⇧, then '", { ...SH, Quote: ['solo', 'only this', 'lay now'] }, HUE[i]); }],
  ['#ss-vol', () => L('how loud ' + nameOf(S.mSel ? 0 : S.curPreset) + ' is      - and =', { Minus: ['vol −', 'quieter', 'lay now'], Equal: ['vol +', 'louder', 'lay now'] }, HUE[S.mSel ? 0 : S.curPreset])],
  ['#ss-pan', () => L('where ' + nameOf(S.curPreset) + ' sits, left to right. Double click: the middle      [ and ]', { BracketLeft: ['pan L', 'left', 'lay now'], BracketRight: ['pan R', 'right', 'lay now'] }, HUE[S.curPreset])],
  ['#ss-lp', () => L('how long this channel’s loop is. ⇧ click: one step at a time      hold tab, then ↑↓', { Tab: ['hold', 'first', 'lay'], ArrowUD: ['length', '×2, half', 'lay now'] }, '#FF8A80')],
  ['#st-nav-tour', () => L('what TEN is for, and how to play it, step by step', {})],
  ['#st-nav-find', () => L('search everything TEN can do      ⌘ F, or F1', { ...OP, KeyF: ['find', 'anything', 'lay now'] })],
  ['#sp-save', () => L('keep this sound as a preset of your own', {})],
  ['#st-nav-master', () => L('the whole mix      0', { Digit0: ['Master', 'the mix', 'lay now'] })],
  ['#st-nav-set', () => L('settings      esc', { Escape: ['settings', '', 'lay now'] })],
  ['.dz-t', el => { const m = el.dataset.mode; return m === 'var' ? L('a variation of what is there      /', { Slash: ['dice', 'vary it', 'lay now'] }, '#A88BFF') : m === 'fresh' ? L('something new, from nothing      hold right ⇧, then /', { ShiftRight: ['hold', 'first', 'lay'], Slash: ['dice', 'new', 'lay now'] }, '#A88BFF') : L('anything can happen      hold right ⇧ and ⌥, then /', { ShiftRight: ['hold', 'first', 'lay'], AltLeft: ['hold', 'too', 'lay'], Slash: ['dice', 'wild', 'lay now'] }, '#A88BFF'); }],
  ['.dz-a', el => { const a = el.dataset.aim; return a === 'sound' ? L('roll the sound      hold `, then /', { ...BS, Slash: ['dice', 'the sound', 'lay now'] }, '#A88BFF') : a === 'vel' ? L('roll how hard the notes play      hold ⌥ and V, then /', { AltLeft: ['hold', 'first', 'lay'], KeyV: ['feel', 'hold too', 'lay'], Slash: ['dice', 'the feel', 'lay now'] }, '#A88BFF') : a === 'slot' ? L('roll only the part you have open      hold ⌥, then / in the editor', { AltLeft: ['hold', 'first', 'lay'], Slash: ['dice', 'this part', 'lay now'] }, '#A88BFF') : a === 'dial' ? L('roll only the dial you are on      hold ⌘, then /', { MetaLeft: ['hold', 'first', 'lay'], Slash: ['dice', 'this dial', 'lay now'] }, '#A88BFF') : a === 'song' ? L('a whole new song, over every channel      / in settings', { ShiftLeft: ['hold', 'then esc', 'lay'], Slash: ['dice', 'then this', 'lay now'] }, '#A88BFF') : L('roll the notes of this channel      /', { Slash: ['dice', 'vary it', 'lay now'] }, '#A88BFF'); }],
  ['#st-dice', () => isAudioCh(S.curPreset) && !S.mSel ? L('the dice have nothing to roll on a take. Pick another one instead      hold `, then [ ]', { ...BS, BracketLeft: ['take', 'previous', 'lay now'], BracketRight: ['take', 'next', 'lay now'] }, HUE[S.curPreset]) : L('the dice: new notes on this channel      /', { Slash: ['dice', 'vary it', 'lay now'] }, '#A88BFF')],
  ['#ss-title', () => S.mSel || S.layer >= 2 ? null : L('every sound there is, by kind. Click, or tap `', { ...BS }, HUE[S.curPreset])],
  ['#ss-fold', () => S.layer >= 2 ? L('back to the notes      return, or esc', { Enter: ['close', 'the sound', 'lay now'] }) : L('open this sound: its oscillators, filters, effects      return', { Enter: ['edit', 'the sound', 'lay now'] })],
  ['#ss-pv,#ss-nx', () => L(isAudioCh(S.curPreset) ? 'the next take on the shelf      hold `, then [ ]' : 'the next preset of this kind      hold `, then [ ]', { ...BS, BracketLeft: ['preset', 'previous', 'lay now'], BracketRight: ['preset', 'next', 'lay now'] }, HUE[S.curPreset])],
  ['#sb-e button', el => L('the engine: ' + ST.word.engine(el.dataset.v) + '      hold `, then , .', { ...BS, Comma: ['engine', 'previous', 'lay now'], Period: ['engine', 'next', 'lay now'] }, HUE[S.curPreset])],
  ['.sb-r', el => isKit(S.presets[S.curPreset]) ? L(el.textContent + ', this drum      play its key. A click opens it', {}, HUE[S.curPreset]) : L('kind: ' + el.textContent.toLowerCase() + "      hold `, then ; '", { ...BS, Semicolon: ['kind', 'previous', 'lay now'], Quote: ['kind', 'next', 'lay now'] }, HUE[S.curPreset])],
  ['.sp-pr', el => { const n = +el.dataset.n, nm = el.lastChild.textContent; return n < 10 ? L((isAudioCh(S.curPreset) ? 'the take ' : 'the preset ') + nm + '      hold `, then ' + (n + 1) % 10, { ...BS, [dig((n + 1) % 10)]: [nm, 'preset', 'lay now'] }, HUE[S.curPreset]) : L((isAudioCh(S.curPreset) ? 'the take ' : 'the preset ') + nm + '      past the tenth: tap `, then ↑↓', { ...BS, ArrowUD: ['preset', 'next ones', 'lay now'] }, HUE[S.curPreset]); }],
  ['.sp-ck', el => { const c = 'Key' + String.fromCharCode(65 + +el.dataset.k); return L('every channel to clip ' + c.slice(3) + '      hold 0, then ' + up(c), { Digit0: ['hold', 'first', 'lay'], [c]: ['all ' + c.slice(3), 'go there', 'lay now'] }, HUE[0]); }],
  ['.sp-c', el => { const i = +el.dataset.ch, c = 'Key' + String.fromCharCode(65 + +el.dataset.k); return L(nameOf(i) + ', clip ' + c.slice(3) + '      hold ' + i + ', then ' + up(c), { [dig(i)]: ['hold', nameOf(i), 'lay'], [c]: ['clip ' + c.slice(3), 'play it', 'lay now'] }, HUE[i]); }],
  ['#sp-fold', () => L((ST.clipsOpen() ? 'fold the clips and scenes away' : 'show the clips and scenes') + '      no key of its own. Hold a channel’s number and the letters are its clips', {})],
  ['#sv-loop', () => L('everything that plays, once round. Channel 1 is in the middle, and the outside is how loud it all is', {})],
  ['#sp-viz', () => L('who is where: low sounds left, high ones right, each channel in its colour. The white line is all of it', {})],
  ['#sp-chs', () => L('the channel you are on, close up', {})],
  ['#sv-wid', () => L('left against right: a line straight up is mono, a cloud is wide', {})],
  ['#sp-from', () => L('start from the one you came from: change this one, that one stays as it was', {})],
  ['.sp-s', el => { const c = 'Key' + String.fromCharCode(65 + +el.dataset.k); return L('scene ' + c.slice(3) + '      hold 0 and ⇧, then ' + up(c), { Digit0: ['hold', 'first', 'lay'], ShiftLeft: ['hold', 'too', 'lay'], [c]: ['scene ' + c.slice(3), 'go there', 'lay now'] }, HUE[0]); }],
  ['.sg-gf', el => { const i = +el.id.slice(2); return L(nameOf(i) + ', volume and pan      ' + i + ', then - = for volume' + (i ? ', [ ] for pan' : ''), { [dig(i)]: [nameOf(i), 'pick it', 'lay'], Minus: ['vol −', 'quieter', 'lay now'], Equal: ['vol +', 'louder', 'lay now'], ...(i ? { BracketLeft: ['pan L', 'left', 'lay now'], BracketRight: ['pan R', 'right', 'lay now'] } : {}) }, HUE[i]); }],
  ['.sg-gc', el => { const i = +el.dataset.ch; return L(nameOf(i) + (i ? '      ' + i + ' goes to it. Hold ' + i + ' and the letters are its clips' : ', the whole mix      0'), { [dig(i)]: [nameOf(i), i ? 'go to it' : 'the mix', 'lay now'] }, HUE[i]); }]
];
const BEFORE = { racks: 'hold ⌥, then ', scope: '', shift: 'hold left ⇧, then ', tools: 'hold left ⌘, then ', clips: '', sound: 'hold `, then ' };
function keyLesson(code) {
  const k = ST.keyAt(code); if (!k) return null;
  const nm = (code === 'ArrowUD' ? '↑↓' : up(code));
  if (/note|root/.test(k.kind)) return { text: nm + '      plays ' + k.word + (k.more && k.more !== 'home' ? ', ' + k.more : k.more ? ', the home note' : ''), keys: [], out: null };
  if (/pick/.test(k.kind)) return { text: nm + '      ' + k.word + ': the 16 steps play it from now on', keys: [], out: null };
  if (/^stp/.test(k.kind)) return { text: nm + '      step ' + k.word + (/hit/.test(k.kind) ? ': press it to take the hit away' : ': press it to add a hit'), keys: [], out: null };
  if (/^ch/.test(k.kind)) { const i = +code.slice(5); return { text: nm + '      goes to ' + nameOf(i) + (i ? '. Hold it and the letters are its clips' : ', the whole mix. Hold it and a letter moves every channel'), keys: [], out: null }; }
  if (!k.word) return { text: nm + '      does nothing here', keys: [], out: null };
  return { text: (/^lay/.test(k.kind) && BEFORE[k.layer] || '') + nm + '      ' + (W.say(k.word) || k.word + (k.more ? ' · ' + k.more : '')), keys: [], out: null };
}

/* the + of a rack: its letter, then the digit after the last one, which is the
   engine's own way of adding. An effect and a modulator have a letter each, so
   the one named is an example */
const ADD = { osc: ['KeyO', 'an oscillator'], flt: ['KeyF', 'a filter'], mod: ['KeyL', 'a modulator. An LFO, say'], fx: ['KeyD', 'an effect. A delay, say'] };
function addLesson(gi) {
  const v = ST.view(), g = v && v.groups[gi], id = g && g.mi >= 0 && MODULES[g.mi] && MODULES[g.mi].id, A = ADD[id];
  if (!A || v.master) return L('add one here, after the last', {});
  const T2 = OPTRACK[A[0]], rk = safe(() => modHolder(S.presets[v.pi], T2.id)[T2.id]), n = rk ? T2.find(rk).length + 1 : 10;
  if (n > 9) return L('add ' + A[1], {});
  return L('add ' + A[1] + '      hold ⌥ ' + up(A[0]) + ', then ' + n, { AltLeft: ['hold', 'first', 'lay'], [A[0]]: [T2.name === 'sound' ? 'osc' : T2.name, 'hold too', 'lay'], [dig(n)]: ['new', 'add one', 'lay now'] }, HUE[v.pi]);
}

/* what is under the pointer, as a lesson. ST.lessonAt is for tools/probe.js */
function lessonAt(t) {
  if (!t || !t.closest) return null;
  const key = t.closest('.sk'); if (key) return keyLesson(key.dataset.code);
  if (t.closest('.lz-rec,.mv-arm')) return L('press, turn a dial, let go: the move loops. All keys: ⌥ + tab, ↑↓ turns, tab ends it      or hold tab and turn a dial', { AltLeft: ['hold', 'first', 'lay'], Tab: ['rec', 'tap it', 'lay now'], ArrowUD: ['turn', 'the dial', 'lay'] }, '#FF8A80');
  if (t.closest('.ss-by')) return L('what moves this dial: add, change or remove it      or hold ⌥, then M', { AltLeft: ['hold', 'first', 'lay'], KeyM: ['mod', 'move it', 'lay now'] }, HUE[S.curPreset]);
  if (t.closest('.tl-mv')) return L('a recorded move on this part: click to open its dial      hold ⌫ to clear every move', { Backspace: ['clear moves', 'hold it', 'lay now'] }, '#FF8A80');
  if (t.closest('.lz-aim')) return L('let this modulator move one more dial: press, then click the dial', {}, HUE[S.curPreset]);
  const el = t.closest('[id^="ss-"]') && t.closest('#st-strip');
  if (el) for (let n = t; n && n !== el; n = n.parentElement) {
    const v = ST.stripCards().find(c => n.id && n.id.startsWith('ss-' + c.key + '-')); if (!v) continue;
    const m = /-[dvlo](\d+)(_\d+)?$/.exec(n.id);
    return cardLesson(v, m ? +m[1] : null, HOLD.opt ? HOLD.opt.ch : S.curPreset);
  }
  const ad = t.closest('.ss-rk-add,.sg-add'); if (ad) return addLesson(+ad.dataset.g);
  const rm = t.closest('.lz-x'), lc = rm && ST.lens(); if (lc) { const D = safe(() => door(lc, lc.pi)); return L('remove it. ⌘ Z brings it back' + (D ? '      hold ⌥ ' + up(D.code) + (D.n ? ', then ' + (D.n + 1) : '') + ', then ⌫' : ''), D ? { AltLeft: ['hold', 'first', 'lay'], [D.code]: [D.T2.name === 'sound' ? 'osc' : D.T2.name, 'hold too', 'lay now'], ...(D.n ? { [dig(D.n + 1)]: ['number ' + (D.n + 1), '', 'lay'] } : {}), Backspace: ['remove', 'it goes', 'lay now'] } : {}, HUE[lc.pi]); }
  const N = t.closest('.sg-gl') && ST.noteAt && ST.noteAt();
  if (N) { const K2 = { ...SH, KeyP: ['steps', 'on, off', 'lay now'] }, hue = HUE[N.i];
    return L(N.ev ? (N.end ? 'pull to make this note longer or shorter' : 'drag this note to move it: down is later, across is higher. Double click removes it') : 'double click puts a note here. With the keys: hold left ⇧, then P', N.ev ? {} : K2, hue); }
  for (const [sel, f] of PLAIN) { const n = t.closest(sel); if (n) return f(n); }
  return null;
}
ST.lessonAt = t => safe(() => t.closest('.sg-keep .sg-gn span') ? L('put these notes in the loop      tab', { Tab: ['keep', 'these', 'lay now'] }, '#FF8A80') : lessonAt(t));

let over = null, since = 0, on = false, pressed = null;
addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; over = e.target; since = performance.now(); }, true);
document.addEventListener('pointerleave', () => { over = null; }, true);

/* DONE WITH THE MOUSE, SHOWN AS KEYS (Gad, 2026-12-15: "need more connection to
   teach key command everywhere"). The moment you click or turn something is the
   moment its key is worth knowing, so the press keeps its own lesson up while it
   lasts and a little after. The place is taken now: a click may rebuild what it hit. */
const HOW = '      ', AFTER = 3500;
const boxOf = t => { const n = t.closest('.ss-d,.tl,.sp-c,.sp-ck,.sp-s,.sp-pr,.sb-r,.sg-gc,.sg-gf,.lz-aim,.ss-by,button,[role=button],canvas,[id]') || t, r = n.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
addEventListener('pointerdown', e => {
  over = null; pressed = null;
  if (e.button || e.target.closest('.sk')) return;
  const l = ST.lessonAt(e.target); if (!l || !l.out || !l.keys.length) return;
  pressed = { l, at: boxOf(e.target), until: Infinity };
  /* a dial being turned is the moment to say its turning can be recorded */
  if (e.target.closest('#ss-lens .ss-d') && !S.mSel && MREC.pi < 0 && !l.out.Tab)
    pressed.l = { ...l, out: { ...l.out, Tab: ['rec', 'hold, turn', 'lay'] }, keys: l.keys.concat('Tab'), text: l.text + HOW + 'tab held while you turn records it', how: (/^no key/.test(l.text.split(HOW)[1] || '') ? '' : l.text.split(HOW)[1] + '   ·   ') + 'hold tab to record it' };
}, true);
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { if (pressed) pressed.until = performance.now() + AFTER; }, true);
/* a key is doing, not asking: a mouse left lying on something stays quiet */
addEventListener('keydown', () => { over = null; pressed = null; }, true);

/* A RECORDING DIAL has one lesson, and it outranks the mouse: the key that does
   the same thing without the button */
const RECL = () => L('recording: turn a dial and let go, and it loops' + HOW + 'next time: hold tab while you turn', { Tab: ['rec', 'hold, turn', 'lay now'] }, '#FF8A80');

/* THE KEYS, WHERE YOU ARE LOOKING: the drawn keyboard is far from the mouse, so
   the same gesture is also written beside the thing itself */
const chip = document.createElement('div'); chip.id = 'st-how'; document.body.appendChild(chip);
let chipT = '', chipAt = '';
function say(l, b) {
  const how = l && b ? (l.how || l.text.split(HOW)[1] || '') : '', t = /^no key/.test(how) ? '' : how;
  if (t !== chipT) { chipT = t; chip.textContent = t; chip.className = t ? 'on' : ''; chipAt = ''; }
  if (!t) return;
  const k = b.x + '|' + b.y + '|' + b.w; if (k === chipAt) return; chipAt = k;
  const w = chip.offsetWidth, h = chip.offsetHeight, up = b.y - h - 6;
  chip.style.left = Math.round(Math.max(8, Math.min(innerWidth - w - 8, b.x + b.w / 2 - w / 2))) + 'px';
  chip.style.top = Math.round(up >= 6 ? up : b.y + b.h + 6) + 'px';
}
ST.texts.push(() => {
  const t = performance.now();
  if (pressed && t > pressed.until) pressed = null;
  if (MREC.pi >= 0 && !S.mSel) { ST.teach(RECL()); say(null); on = false; return; }
  if (pressed) { ST.teach(pressed.l); say(pressed.l, pressed.at); return; }
  /* once one is up the next follows at once, the way a menu bar does */
  const ready = over && over.isConnected && (on || t - since > REST), l = ready ? ST.lessonAt(over) : null;
  if (!over || (!l && t - since > REST)) on = false; else if (l) on = true;
  ST.teach(l); say(l && l.out ? l : null, l && boxOf(over));
});
})();
