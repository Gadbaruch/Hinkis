"use strict";
/* =====================================================================
   TEN · Studio — step 3: your keyboard, drawn.
   The real map, not a picture of one: every letter shows the note it plays
   right now (scale, key, chord, piano or full layout all go through kbNote),
   the digits are the channels in their colours, and the few controls whose
   bare meaning is fixed say what they do. A key whose bare meaning depends on
   what is open is drawn plain rather than labelled with a guess.

   Labels come from the browser's own layout map where it offers one, so an
   AZERTY or Dvorak board shows its own letters on the keys that play.

   HOLD something and the keys say what they do NOW (Gad, 2026-12-15: "more
   intuitive"): ⌥ names the racks, a held scope puts its dials on the arrows
   and pairs, ⇧ and left ⌘ show their settings and tools, a held digit its clips.
   Read off the engine's own tables (OPTRACK, its mag row, MAGPAIR), so a
   binding that moves there moves here; a key with no meaning goes dark.

   What is held is read from the keyboard events themselves (window, capture
   phase, read-only) so modifiers and controls light too; latched notes come
   from the engine's noteLatch. Lighting is a class flip on change, never a
   rebuild; the afterglow of a press is drawn on the canvas.
   ===================================================================== */
(function(){
const ST = window.STUDIO, put = ST.put, HUE = ST.HUE;

/* ANSI, 15 units a row. [code, width] */
const ROWS = [
  [['Backquote',1],['Digit1',1],['Digit2',1],['Digit3',1],['Digit4',1],['Digit5',1],['Digit6',1],['Digit7',1],['Digit8',1],['Digit9',1],['Digit0',1],['Minus',1],['Equal',1],['Backspace',2]],
  [['Tab',1.5],['KeyQ',1],['KeyW',1],['KeyE',1],['KeyR',1],['KeyT',1],['KeyY',1],['KeyU',1],['KeyI',1],['KeyO',1],['KeyP',1],['BracketLeft',1],['BracketRight',1],['Backslash',1.5]],
  [['CapsLock',1.75],['KeyA',1],['KeyS',1],['KeyD',1],['KeyF',1],['KeyG',1],['KeyH',1],['KeyJ',1],['KeyK',1],['KeyL',1],['Semicolon',1],['Quote',1],['Enter',2.25]],
  [['ShiftLeft',2.25],['KeyZ',1],['KeyX',1],['KeyC',1],['KeyV',1],['KeyB',1],['KeyN',1],['KeyM',1],['Comma',1],['Period',1],['Slash',1],['ShiftRight',2.75]],
  [['ControlLeft',1.25],['AltLeft',1.25],['MetaLeft',1.25],['Space',5.75],['MetaRight',1.25],['AltRight',1.25],['ArrowLeft',1],['ArrowUD',1],['ArrowRight',1]]
];
/* bare keys whose meaning does not move: label = what it does */
const CTRL = {
  Tab: ['rec', 'tab', 'rec'], Space: ['play · stop', 'space', 'go'], Slash: ['dice', '/', 'dice'],
  Comma: ['oct −', ',', 'go'], Period: ['oct +', '.', 'go'], Enter: ['in', 'return', 'go'],
  Backspace: ['', '⌫', 'plain'], ShiftLeft: ['options', '⇧', 'mod'], ShiftRight: ['big steps', '⇧', 'mod'],
  ControlLeft: ['', '⌃', 'plain'], AltLeft: ['parts', '⌥', 'mod'], MetaLeft: ['tools', '⌘', 'mod'], MetaRight: ['levels', '⌘', 'mod'],
  AltRight: ['type', '⌥', 'mod'], CapsLock: ['', '⇪', 'plain'],
  ArrowLeft: ['', '←', 'arrow'], ArrowRight: ['', '→', 'arrow'], ArrowUD: ['', '↑↓', 'arrow']
};
/* on the desk and inside a sound alike, these four are the channel's mix (the
   master's volume on 0), and ` (or \\) held is the sound scope */
const MIX = { Minus: ['vol −', '-', 'mix'], Equal: ['vol +', '=', 'mix'], BracketLeft: ['pan L', '[', 'mix'], BracketRight: ['pan R', ']', 'mix'], Backquote: ['sound', 'the list', 'mix'], Backslash: ['sound', 'presets', 'mix'] };
const CAP = { Escape: 'esc', Tab: 'tab', Space: 'space', Backspace: '⌫', Enter: 'return', ShiftLeft: '⇧', ShiftRight: '⇧', ControlLeft: '⌃', AltLeft: '⌥', AltRight: '⌥', MetaLeft: '⌘', MetaRight: '⌘', CapsLock: '⇪', ArrowLeft: '←', ArrowRight: '→', ArrowUD: '↑↓' };
const FALLBACK = { Backquote: '`', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/' };
let layout = null;   // the browser's code -> printed character, where it gives one
if (navigator.keyboard && navigator.keyboard.getLayoutMap)
  navigator.keyboard.getLayoutMap().then(m => { layout = m; ST.moved(); }).catch(() => {});
const printed = code => (layout && layout.get(code)) || FALLBACK[code]
  || (code.startsWith('Key') ? code.slice(3).toLowerCase() : code.startsWith('Digit') ? code.slice(5) : '');

/* ---- the DOM: built once ---- */
const slot = document.getElementById('st-kb');
const host = document.createElement('section');
host.id = 'st-keys'; host.setAttribute('aria-label', 'Your keyboard');
host.innerHTML = `<div class="sk-head"><span class="st-lbl">Your keyboard</span><span id="sk-info"></span></div>
<div class="sk-board">${ROWS.map(r => `<div class="sk-row">${r.map(([c, w]) =>
  `<div class="sk" id="sk-${c}" data-code="${c}" style="--w:${w}"><i></i><b></b><span></span></div>`).join('')}</div>`).join('')}</div>`;
slot.replaceWith(host);
/* ESC is not in the rows: it sits above the corner, where the line of text is, so
   it costs the other keys no height */
host.querySelector('.sk-board').insertAdjacentHTML('afterbegin', '<div class="sk" id="sk-Escape" data-code="Escape" style="--w:2"><i></i><b></b><span></span></div>');
const ALL = [[['Escape', 2]], ...ROWS];
const K = {};
for (const r of ALL) for (const [c] of r) { const n = document.getElementById('sk-' + c); K[c] = { n, cap: n.firstChild, top: n.children[1], sub: n.lastChild }; }
const info = document.getElementById('sk-info');

/* ---- what is physically down: read-only listeners, capture phase ---- */
const down = new Set(), glow = new Map();
const press = c => { if (c === 'ArrowUp' || c === 'ArrowDown') c = 'ArrowUD'; return c; };
addEventListener('keydown', e => { const c = press(e.code); if (!K[c] || down.has(c)) return; down.add(c); glow.set(c, performance.now()); }, true);
addEventListener('keyup', e => { down.delete(press(e.code)); }, true);
addEventListener('blur', () => down.clear());

/* ---- the mouse plays it: press a key and it is pressed, through the real
   handler; slide across and the next one is pressed as the last lets go.
   ⌥ left ⌘ and left ⇧ STAY DOWN when clicked, until they are clicked again (or esc,
   or a real key says otherwise): the board is drawn to be explored, and one
   pointer cannot hold two keys. The rest of the modifiers are not buttons. ---- */
const NOCLICK = /^(Shift|Control|Alt|Meta|Caps)/;
const STICK = { AltLeft: ['Alt', 'altKey'], AltRight: ['Alt', 'altKey'], MetaLeft: ['Meta', 'metaKey'], ShiftLeft: ['Shift', 'shiftKey'], MetaRight: ['Meta', 'metaKey'] };
let stuck = null;
const mods = () => stuck ? { [STICK[stuck][1]]: true } : {};
const unstick = () => { if (!stuck) return; const c = stuck; stuck = null; ST.keyUp(c, { key: STICK[c][0] }); down.delete(c); };
const stick = c => { const was = stuck; unstick(); if (was === c) return; stuck = c; ST.keyDown(c, { key: STICK[c][0], [STICK[c][1]]: true }); };
addEventListener('keydown', e => { if (stuck && e.isTrusted) { if (e.code === 'Escape') ST.spendEsc(); unstick(); } }, true);
addEventListener('blur', unstick);
/* one key for each pointer: the mouse is one, and on a screen you touch every finger is */
const holds = new Map(), sticky = new Map();
const codeAt = (node, e) => {
  const c = node.dataset.code;
  if (c !== 'ArrowUD') return c;
  const b = node.getBoundingClientRect(); return e.clientY < b.top + b.height / 2 ? 'ArrowUp' : 'ArrowDown';
};
const keyName = c => c === 'Space' ? ' ' : /^(Arrow|Tab|Enter|Backspace)/.test(c) ? c : printed(c) || c;
const mDown = (c, id) => { if ([...holds.values()].includes(c)) { holds.set(id, ''); return; } holds.set(id, c); ST.keyDown(c, { key: keyName(c), ...mods() }); };
const mUp = id => { const c = holds.get(id); holds.delete(id); if (c) { ST.keyUp(c, { key: keyName(c), ...mods() }); if (stuck === 'MetaLeft' && /^Key/.test(c)) unstick(); } };
host.addEventListener('pointerdown', e => {
  const n = e.target.closest('.sk'); if (!n || e.button !== 0) return;
  /* a finger stays on the key it landed on unless it is let go of; sliding is sliding */
  if (e.pointerType === 'touch') { try { e.target.releasePointerCapture(e.pointerId); } catch (_) {} if (STICK[n.dataset.code]) sticky.set(e.pointerId, performance.now()); }
  if (STICK[n.dataset.code]) { e.preventDefault(); stick(n.dataset.code); return; }
  if (NOCLICK.test(n.dataset.code)) return;
  if (stuck && n.dataset.code === 'Escape') { e.preventDefault(); unstick(); return; }
  e.preventDefault(); mDown(codeAt(n, e), e.pointerId);
});
host.addEventListener('pointerover', e => {
  if (!holds.has(e.pointerId) || !(e.buttons & 1)) return;
  const n = e.target.closest('.sk'); if (!n || NOCLICK.test(n.dataset.code)) return;
  const c = codeAt(n, e); if (c === holds.get(e.pointerId)) return;
  mUp(e.pointerId); mDown(c, e.pointerId);
});
/* a modifier tapped stays down; held by a finger while another plays, it is let go with the finger */
const lift = e => { const t = sticky.get(e.pointerId); if (t !== undefined) { sticky.delete(e.pointerId); if (performance.now() - t > 350) unstick(); } mUp(e.pointerId); };
addEventListener('pointerup', lift); addEventListener('pointercancel', lift); addEventListener('blur', () => { for (const id of [...holds.keys()]) mUp(id); });

const isNote = code => kbFull() ? KBSEQ.includes(code) : (code in NOTEKEYS_PIANO);
/* the engine's own answer for the channel under your hands: a kit is read note by
   note whatever the scale says, and the channel that sets the chord does not follow it */
const pitchOf = code => { try { return noteOf(code, S.layer >= 2 ? S.editSnd : S.curPreset); } catch (_) { return null; } };
/* a kit's keys are its pads: say the drum */
const DRUM = { kik: 'Kick', snr: 'Snare', hh: 'Hi-hat', cymb: 'Cymbal', perc: 'Perc', tom: 'Tom', wood: 'Wood', zap: 'Zap' };
const PCN = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
ST.pcn = PCN;                                                   // one spelling of a note, on the keys and in a kit

/* ---- THE LAYERS: what the keys mean while something is held. Each returns
   code → [word, small print, class], a line for the header, and `keep` — the
   keys that still do what they did (notes under a riding or latched scope). ---- */
const W = () => ST.word, safe9 = f => { try { return f(); } catch (_) { return null; } };
const SCN = { euc: 'euclid', keytrack: 'track', saturation: 'sat', quality: 'quality', mod: 'mod', sound: 'osc' };
const scopeWord = T2 => SCN[T2.name] || T2.name;
const SHIFT = { KeyQ: 'snap', KeyO: 'overdub', KeyB: 'tap', KeyM: 'click', KeyS: 'swing', KeyP: 'steps', Semicolon: 'mute', Quote: 'solo' };
/* Q and M are left out: ⌘Q ⌘M are the Mac's before they are ours; snap and click
   are on left ⇧. ⌘N reaches us when TEN is its own app window; in a browser tab
   the browser takes it for a new window and ⌘⌥N is the way */
const TOOLS = { KeyC: 'copy', KeyX: 'cut', KeyV: 'paste', KeyZ: 'undo', KeyS: 'save', KeyN: 'new', KeyL: 'load', KeyE: 'export', KeyI: 'import', KeyK: 'scale', KeyB: 'tap', KeyO: 'overdub', KeyJ: 'as text', KeyF: 'find', KeyG: 'one kit' };
/* a setting's key says how it is set, not only what it is */
const NOWIS = { snap: () => CFG.qOn ? 'on' : 'off', click: () => S.metro ? 'on' : 'off', swing: () => S.grv.amt ? S.grv.amt + '%' : 'off', scale: () => CFG.scaleOn ? KEYN[CFG.key | 0] + ' ' + SCALES[CFG.scale | 0][0] : 'off', overdub: () => ['off', 'on', 'ducks'][CFG.overdub | 0], tap: () => T.bpm ? String(Math.round(T.bpm)) + ' bpm' : '' };
/* ⌥'s other letters, from inside a scope: quieter, so the dials of the one you
   hold read first */
const noOsc = c => !S.mSel && OPTRACK[c].id === 'osc' && (isAudioCh(focusCh()) || isCodeCh(focusCh()));
const others = (out, kind) => { for (const c in OPTRACK) if (c !== 'Slash' && !out[c] && !noOsc(c)) out[c] = [scopeWord(OPTRACK[c]), printed(c), kind]; if (kind === 'lay') for (const c in OPTRACK) if (noOsc(c)) out[c] = ['', '', 'dark']; if (!out.KeyV) out.KeyV = ['feel', printed('KeyV'), kind]; if (!out.KeyN) out.KeyN = ['notes', printed('KeyN'), kind]; return out; };
const racks = out => { for (const c in OPTRACK) if (c !== 'Slash' && !out[c] && !noOsc(c)) out[c] = [scopeWord(OPTRACK[c]), printed(c), 'lay']; return out; };
function scopeLayer(H) {
  const T2 = OPTRACK[H.c], out = {}, riding = ALTSUS.has(H.c), latched = HOLD.optLatched, hue = HUE[H.ch];
  const two = (a, b, word, sa, sb) => { if (word) { out[a] = [word, sa, 'lay']; out[b] = [word, sb, 'lay']; } };
  let line = '';
  if (H.nav) {
    const C = magCtx(H); if (!C) return null;
    if (T2.id !== 'fx' && isKit(S.presets[H.ch]) && S.prepFocus == null) { if (!latched) others(out, riding ? 'lay' : 'lay empty'); out[H.c] = [scopeWord(T2), printed(H.c), 'lay now'];
      return { id: 'scope', out, hue, keep: riding || latched, dead: 'Backquote Minus Equal BracketLeft BracketRight Semicolon Quote Comma Period ArrowUD ArrowLeft ArrowRight Backslash Slash Backspace', line: 'click a drum first: ' + scopeWord(T2) + ' belongs to one drum' }; }
    const f = key => magSpec(C, magKey(key, C.slot)), w = key => { const F = f(key); return F ? W().param(F.spec.lbl, T2.id) : ''; };
    /* the two ways a pair goes, in the param's own terms */
    const ways = key => { const F = f(key), t = F && F.spec.type; return t === 'enum' ? ['previous', 'next'] : t === 'time' ? ['shorter', 'longer'] : t === 'freq' ? ['lower', 'higher'] : ['less', 'more']; };
    const val = key => { const F = f(key); return F ? ' ' + (F.spec.key === '_dest' ? W().place(magVal(C, F)) : W().opt(T2.id, F.spec.lbl, magVal(C, F))) : ''; };
    const uk = magCur(H, C), up = w(uk), sk = magAx(C)[1], side = w(sk);
    if (up) out.ArrowUD = [up, W().tip(up), 'lay now']; two('ArrowLeft', 'ArrowRight', side, ...ways(sk));
    const pairs = [];
    for (const P of MAGPAIR) { if (P.grow) { out.Minus = ['remove', 'this one', 'lay']; const room = !C.holder || !C.holder[T2.id] || C.list.length < C.holder[T2.id].length; out.Equal = room ? ['add', 'another', 'lay'] : ['full', 'no more fit', 'lay empty']; continue; } const k = magCell(C, P.cell), x = w(k); two(P.lo, P.hi, x, ...ways(k)); if (x) pairs.push(P.lbl + ' ' + x + val(k)); }
    /* the letter still down: its sub-fields (env: a d s r). Riding: the next scope */
    if (!riding && !latched && C.mag.keys) for (const c in C.mag.keys) { const x = w(C.mag.keys[c]); if (x) out[c] = [x, printed(c), 'lay' + (C.mag.keys[c] === H.fld ? ' now' : '')]; }
    C.list.slice(0, 9).forEach((si, n) => { out['Digit' + (n + 1)] = [scopeWord(T2), si === C.si ? 'this one' : 'number ' + (n + 1), 'lay' + (si === C.si ? ' now' : '')]; });
    if (C.list.length < 9) out['Digit' + (C.list.length + 1)] = ['new', 'add one', 'lay'];
    if (!latched) out.Backspace = ['remove', '⌫', 'lay'];
    line = [up && '↑↓ ' + up + val(uk), side && '←→ ' + side + val(sk), ...pairs].filter(Boolean).join('   '); if (!latched) out.Slash = H.c === 'KeyM' && Math.round(C.slot.src) !== 5 ? ['chance', 'as its source', 'lay'] : ['dice', 'this part', 'lay'];
  } else {
    const D = T2.dial, sl = optSlot(H.ch, H.c, false); if (!sl) return null;
    const at = Math.round(sl[D.p]), dw = T2.name === 'arp' ? 'rate' : 'hits';
    out.ArrowUD = [dw, W().tip(dw), 'lay now']; two('Minus', 'Equal', dw, ...(T2.mode ? ['previous', 'next'] : ['fewer', 'more']));
    if (T2.mode) two('ArrowLeft', 'ArrowRight', 'order', 'previous', 'next');
    if (T2.size) two('Comma', 'Period', 'octaves', 'fewer', 'more');
    for (let n = 0; n < Math.min(10, D.n()); n++) out['Digit' + (n + 1) % 10] = [String(D.lbl(n)).split(' ')[0], T2.mode ? 'of a bar' : 'hits', 'lay' + (n === at ? ' now' : '')];
    if (!latched) out.Backspace = ['remove', '⌫', 'lay'];
    if (!latched) out.Slash = ['dice', 'this part', 'lay'];
    line = '↑↓ ' + dw + (T2.mode ? '   ←→ order' : '') + (T2.size ? '   , . octaves' : '');
  }
  if (!latched) others(out, riding ? 'lay' : 'lay empty');
  if (riding) { delete out.KeyV; delete out.KeyN; }        // the letters play there
  out[H.c] = [scopeWord(T2), printed(H.c), 'lay now'];
  /* a rack scope swallows every pair, the ones it has no dial for too; the arp
     and euclid leave the rest of the desk alone */
  return { id: 'scope', out, hue, keep: riding || latched, desk: !H.nav, dead: 'Backquote ' + (H.nav ? 'Minus Equal BracketLeft BracketRight Semicolon Quote Comma Period ' : T2.size ? '' : 'Comma Period ') + (latched ? '' : 'Backslash Slash Backspace'), line: scopeWord(T2) + ' on ' + nm(H.ch) + '      ' + line };
}
function layerNow() {
  /* one of the engine's windows is up (ui/find.js draws it): every key is its */
  if (PICK) { const out = {}, n = PICK.mode === 'export' ? 3 : PICK.mode === 'new' ? 0 : 10; for (let i = 0; i < n; i++) out['Digit' + (i + 1) % 10] = [PICK.mode === 'export' ? ['set', 'mix', 'parts'][i] : PICK.mode === 'bak' ? 'moment' : 'set ' + (i + 1) % 10, PICK.mode === 'export' ? ['a file', 'one WAV', 'WAV each'][i] : PICK.mode === 'bak' ? (bakAll()[i] ? 'pick it' : 'none yet') : sessAll()[i] ? i === S.setSlot ? 'this one' : 'pick it' : 'empty', 'lay' + (i === PICK.sel ? ' now' : '')];
    out.Tab = ['', '', 'lay empty']; out.Enter = [{ export: 'export', save: 'save', bak: 'go back', new: 'start' }[PICK.mode] || (sessAll()[PICK.sel] ? 'open' : 'new set'), PICK.mode === 'new' ? 'a new set' : 'this one', 'lay now']; if (n) { out.ArrowLeft = ['back', 'one', 'lay']; out.ArrowRight = ['next', 'one', 'lay']; } if (n !== 3) out.KeyB = ['go back', 'snapshots', 'lay']; if (PICK.mode === 'save' || PICK.mode === 'load') out.Slash = ['dice', 'a new song', 'lay'];
    return { id: 'pick', desk: true, dead: 'Tab Comma Period Minus Equal BracketLeft BracketRight Backquote Backslash Backspace ArrowUD' + (n === 3 ? ' Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Slash' : n ? '' : ' Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Slash'), out, hue: '#8CF0D2', stay: true, line: 'pick one, then return      esc cancels' }; }
  if (S.layer < 1) return null;
  if (HOLD.opt) { const l = scopeLayer(HOLD.opt); if (l) { if (KM.altLatch) l.out.AltLeft = ['done', 'letters play', 'lay now']; return l; } }
  if (HOLD.dig >= 0) {
    const pi = HOLD.dig, out = {};
    for (let k = 0; k < 26; k++) { const c = 'Key' + String.fromCharCode(65 + k);
      const has = pi === 0 ? !!(S.scenes && S.scenes[k]) : !!(S.clips && S.clips[pi] && S.clips[pi][k]), at = (pi === 0 ? S.sceneAt | 0 : (S.clipAt && S.clipAt[pi]) | 0) === k;
      out[c] = [(pi === 0 ? 'all ' : 'clip ') + CLIPKEYS[k].toUpperCase(), at ? 'here now' : has ? (pi ? 'play it' : 'go there') : pi ? 'empty' : '', at ? 'lay now' : has ? 'lay' : 'lay empty']; }
    if (pi) out.Backspace = ['clear notes', '⌫', 'lay'];
    return { id: 'clips', out, hue: HUE[pi], desk: true, line: pi === 0 ? 'a letter sends every channel to that clip · with ⇧, to a scene' : 'a letter opens that clip on ' + (W().name((S.presets[pi] || {}).name) || 'ch ' + pi) + '      an empty one waits for you to play' };
  }
  /* tab held: the notes still play, and everything around them works the loop */
  /* tab, with a dial's own move in view, is that loop's (Gad, 2026-12-29) */
  { const m = HOLD.tab && !S.mSel && ST.mv && ST.mv.seen(); if (m) { const out = { Tab: ['rec', 'turn the dial', 'rec now'], ArrowUD: ['length', '×2, half', 'lay'], ArrowLeft: ['shorter', 'one step', 'lay'], ArrowRight: ['longer', 'one step', 'lay'],
      Minus: ['slower', 'half speed', 'lay'], Equal: ['faster', 'double', 'lay'], BracketLeft: ['counts in', 'smaller', 'lay'], BracketRight: ['counts in', 'bigger', 'lay'] };
      if (!isNote('Quote')) { out.Semicolon = ['slide it', 'earlier', 'lay']; out.Quote = ['slide it', 'later', 'lay']; }
      if (KM.sr) Object.assign(out, { ArrowUD: ['slide', 'the move', 'lay now'], ArrowLeft: ['unit', 'smaller', 'lay now'], ArrowRight: ['unit', 'bigger', 'lay now'] });
      return { id: 'loop', out, hue: '#FF8A80', desk: true, play: /^Key/, line: 'how ' + m.n + ' moves: ' + m.len + (KM.sr ? '      ↑↓ slides it   ←→ what it counts in' : '      ↑↓ ←→ length   - = speed   ; \' slide') }; } }
  if (HOLD.tab && !S.mSel) { const ch = S.layer >= 2 ? S.editSnd : S.curPreset, aud = isAudioCh(ch), out = { Tab: ['rec', aud ? 'held' : 'play now', 'rec now'],
      ArrowUD: ['length', '×2, half', 'lay'], ArrowLeft: ['shorter', 'one step', 'lay'], ArrowRight: ['longer', 'one step', 'lay'],
      Minus: ['slower', 'half speed', 'lay'], Equal: ['faster', 'double', 'lay'], BracketLeft: ['counts in', 'smaller', 'lay'], BracketRight: ['counts in', 'bigger', 'lay'] };
    if (!isNote('Quote')) { out.Semicolon = ['slide notes', 'earlier', 'lay']; out.Quote = ['slide notes', 'later', 'lay']; }
    if (T.playing) out.Backspace = ['erase', 'while held', 'lay'];
    if (KM.sr) { Object.assign(out, { ArrowUD: ['slide', 'the notes', 'lay now'], ArrowLeft: ['unit', 'smaller', 'lay now'], ArrowRight: ['unit', 'bigger', 'lay now'], Backspace: ['default', 'loop length', 'lay now'] });
      return { id: 'loop', out, hue: '#FF8A80', desk: true, play: /^Key/, line: 'the loop of ' + (W().name((S.presets[ch] || {}).name) || 'ch ' + ch) + '      ↑↓ slides its notes   ←→ what it counts in   ⌫ back to default' }; }
    if (!aud) for (let n = 1; n <= 10; n++) out['Digit' + n % 10] = ['last ' + n, n === 1 ? 'bar' : 'bars', 'lay'];
    return { id: 'loop', out, hue: '#FF8A80', desk: true, play: /^Key/, line: aud ? 'the loop of ' + (W().name((S.presets[ch] || {}).name) || 'ch ' + ch) + '      ↑↓ ←→ length   - = speed' : 'recording ' + (W().name((S.presets[ch] || {}).name) || 'ch ' + ch) + (S.layer >= 2 ? ': play, or turn a dial with the mouse. Let go and it loops' : ': play, then let go') + '      or a digit keeps the last bars' }; }
  if (HOLD.i && !S.mSel) { const out = {}, two = (a, b, w) => { out[a] = [w, 'previous', 'lay']; out[b] = [w, 'next', 'lay']; };
    /* a kit's two lists are its drums and the kits, a take's its shelves and the takes */
    const ci = S.curPreset, p = S.presets[ci], kit = isKit(p), aud = isAudioCh(ci), code = isCodeCh(ci), list = aud ? poolView('loop', LOOPCAT).map(i => POOL[i]) : code ? [] : libAll().filter(en => en && en.cat === (p.cat || 'misc')), cur = aud ? engine.audName[ci] : p.name, what = aud ? 'take' : kit ? 'kit' : 'preset', kind = kit ? 'drum' : code ? 'model' : 'type', inK = HOLD.iCol === 'type', stay = HOLD.iStay;
    two('BracketLeft', 'BracketRight', what); if (!kit) two('Semicolon', 'Quote', kind); two('Comma', 'Period', 'engine');
    list.slice(0, 10).forEach((en, n) => { out['Digit' + (n + 1) % 10] = [W().name(en.name), en.name === cur ? 'this one' : what, en.name === cur ? 'lay now' : 'lay']; });
    out.ArrowUD = [inK ? kind : what, 'up, down', 'lay now']; out.ArrowLeft = [kind + 's', 'this list', inK ? 'lay empty' : 'lay']; out.ArrowRight = [what + 's', 'this list', inK ? 'lay' : 'lay empty'];
    if (!aud) out.Slash = ['dice', 'new one', 'lay']; out[HOLD.i === 'Backslash' ? 'Backslash' : 'Backquote'] = stay ? ['close', 'the list', 'lay now'] : ['sound', 'held', 'lay now'];
    if (stay) out.Enter = ['keep it', 'and close', 'lay']; if (!aud && !code) out.MetaLeft = ['+ S', 'save as preset', 'lay'];
    return { id: 'sound', out, hue: HUE[ci], keep: true, stay, dead: (aud ? 'Slash ' : '') + 'BracketLeft BracketRight Semicolon Quote ArrowUD ArrowLeft ArrowRight', line: '↑↓ walks the ' + (inK ? kind : what) + 's   ←→ ' + (inK ? 'the ' + what + 's' : 'the ' + kind + 's') + (code ? '' : '   digits pick one') + '   , . engine' + (aud ? '' : '   / dice') + (stay ? '   return keeps it' : '') }; }
  if (HOLD.v || HOLD.n) { const v = HOLD.v, c = v ? 'KeyV' : 'KeyN', out = { ArrowUD: [v ? 'feel' : 'octave', v ? 'soft, hard' : 'up, down', 'lay now'], ...(v ? {} : { ArrowLeft: ['semi', 'down', 'lay'], ArrowRight: ['semi', 'up', 'lay'] }), Slash: ['dice', v ? 'vary feel' : 'vary notes', 'lay'] };
    out[c] = [v ? 'feel' : 'notes', printed(c), 'lay now'];
    if (!v) out.Backspace = ['clear notes', '⌫', 'lay'];
    return { id: v ? 'feel' : 'notes', desk: true, dead: 'Minus Equal Backquote Backslash Comma Period' + (v ? ' Backspace ArrowLeft ArrowRight' : ''), out: others(out, 'lay empty'), hue: HUE[S.curPreset], line: (v ? 'how hard ' + nm(S.curPreset) + ' plays   ↑↓' : 'the pitch of ' + nm(S.curPreset) + '   ↑↓ octave   ←→ semitone') + '   / dice' }; }
  /* right ⌥: the menus on top of the part, one hand on the arrows */
  if (KM.top && S.layer >= 1 && !HOLD.opt) { const out = {}, P = S.layer >= 2 ? safe9(() => partHere()) : null, nmP = i => W().param(P.specs[i].lbl, P.M.id);
    if (P && P.ch.length) { const px = topPick(P), w = nmP(px); out.ArrowUD = [w, 'the next one', 'lay now']; if (P.ch.length > 1) { out.ArrowLeft = ['menu', 'before', 'lay']; out.ArrowRight = ['menu', 'after', 'lay']; }
      return { id: 'top', keep: true, out, hue: HUE[S.mSel ? 0 : S.editSnd], desk: true, line: '↑↓ ' + w + (P.ch.length > 1 ? '      ←→ ' + P.ch.filter(i => i !== px).map(nmP).join(', ') : '') + '      letters play' }; }
    out.ArrowUD = ['type', 'of this part', 'lay']; out.ArrowLeft = ['menu', 'before', 'lay']; out.ArrowRight = ['menu', 'after', 'lay'];
    return { id: 'top', keep: true, out, hue: HUE[S.mSel ? 0 : S.curPreset], desk: true, line: P ? 'this part has only dials' : 'the type and mode of the part you were on      ↑↓ changes it   ←→ the next menu' }; }
  /* right ⌘ on the arrows: the mix */
  if (KM.metaR && S.layer === 1) { const m = S.mSel; const out = { ArrowUD: ['volume', 'up, down', 'lay now'] }; if (!m) { out.ArrowLeft = ['pan', 'left', 'lay now']; out.ArrowRight = ['pan', 'right', 'lay now']; }
    return { id: 'mix', desk: true, out, hue: HUE[m ? 0 : S.curPreset], line: 'mix ' + (m ? 'the master' : nm(S.curPreset)) + '      ↑↓ volume' + (m ? '' : '   ←→ pan') + '   right ⇧ big steps' }; }
  /* held from inside another hold: each of these is a window of its own */
  if (HOLD.q) { const out = { KeyQ: ['snap', 'held', 'lay now'], KeyS: ['snap now', 'what is there', 'lay'], KeyM: ['hear it', 'grid or live', 'lay'], Digit0: ['off', 'no snap', 'lay' + (CFG.qOn ? '' : ' now')] }, G = ['', 'beats', '8ths', '8 triplet', '16ths', '8 dotted', '16 triplet', '7ths', '32nds'];
    for (let n = 1; n < 9; n++) out['Digit' + n] = [G[n], 'the grid', 'lay' + (CFG.qOn && Math.abs(CFG.grid - GRIDS[n]) < 1e-6 ? ' now' : '')];
    return { id: 'snap', desk: true, dead: 'Comma Period', out, hue: '#8CF0D2', line: 'the snap grid, for everything      a digit picks it   S snaps the notes already there' }; }
  if (HOLD.m) return { id: 'tempo', desk: true, out: { KeyM: ['click', 'tap: on, off', 'lay now'], ArrowUD: ['tempo', 'faster, slower', 'lay now'], KeyB: ['tap', 'in time', 'lay'] }, hue: '#8CF0D2', line: Math.round(T.bpm) + ' bpm      ↑↓ changes it' };
  if (HOLD.sw) { const f = W().setVal('groove', GROOVES[S.grv.typ].n); return { id: 'swing', desk: true, out: { KeyS: ['swing', S.grv.amt ? S.grv.amt + '%' : 'off', 'lay now'], ArrowUD: ['swing', 'more, less', 'lay now'], ArrowLeft: ['feel', 'previous', 'lay'], ArrowRight: ['feel', 'next', 'lay'] }, hue: '#8CF0D2', line: 'swing ' + S.grv.amt + '%, ' + f + '      ↑↓ how much   ←→ which feel' }; }
  if (HOLD.sc) return { id: 'scale', desk: true, out: { KeyK: ['scale', CFG.scaleOn ? 'on' : 'off', 'lay now'], ArrowUD: ['key', KEYN[CFG.key | 0], 'lay now'], ArrowLeft: ['scale', 'previous', 'lay'], ArrowRight: ['scale', 'next', 'lay'] }, hue: '#FFB547', line: KEYN[CFG.key | 0] + ' ' + SCALES[CFG.scale | 0][0] + '      ↑↓ the key   ←→ the scale' };
  if (HOLD.r) return { id: 'dice', desk: true, keep: true, out: { Slash: ['dice', 'let go: roll', 'lay now'], ArrowUD: ['wild', (CFG.wild ?? 35) + '%', 'lay now'] }, hue: '#A88BFF', line: 'let go to roll      ↑↓ how wild: ' + (CFG.wild ?? 35) + '%' };
  if (KM.metaR && S.layer >= 2 && !S.mSel) return { id: 'note', desk: true, keep: true, out: { ArrowUD: ['this note', 'and no other', 'lay now'], ArrowLeft: ['pan', 'left', 'lay'], ArrowRight: ['pan', 'right', 'lay'] }, hue: HUE[S.editSnd], line: 'the lit dial, for the last note you played only      ↑↓' };
  if (KM.tl && KM.scp && KM.shl) return { id: 'tools', desk: true, dead: 'Minus Equal BracketLeft BracketRight Backquote Backslash Comma Period', out: CHSEL.size > 1 ? { KeyK: ['one kit', 'of these', 'lay now'] } : {}, hue: '#FFB547', line: CHSEL.size > 1 ? 'K makes these ' + CHSEL.size + ' channels one kit' : 'pick channels first: right ⇧ and their digits' };
  if (KM.scp || KM.altLatch) { const out = racks({}), deep = S.layer >= 2, P = deep ? safe9(() => partHere()) : null; let line = 'hold a letter to open that part of ' + nm(S.curPreset) + (deep ? '' : ': it stays open   ←→ the parts   [ ] its kind   - = remove, add');
    if (KM.altLatch) { line = 'parts stay on: ' + line; out.AltLeft = ['done', 'letters play', 'lay now']; }
    if (!deep && !S.mSel) { const w = (a, b, x, y, z) => { out[a] = [x, y, 'lay']; out[b] = [x, z, 'lay']; }; w('ArrowLeft', 'ArrowRight', 'part', 'previous', 'next'); w('BracketLeft', 'BracketRight', 'kind', 'previous', 'next'); w('Semicolon', 'Quote', '2nd menu', 'previous', 'next'); w('Comma', 'Period', '3rd menu', 'previous', 'next'); out.Minus = ['remove', 'this part', 'lay']; out.Equal = ['add', 'a part', 'lay']; out.Slash = ['dice', 'this part', 'lay']; }
    if (deep) {
      const rid = P && P.M.id, nm = i => P && i >= 0 ? W().param(P.specs[i].lbl, rid) : '', pair = (a, b, i, x, y) => { const w = nm(i); if (w) { out[a] = [w, x, 'lay now']; out[b] = [w, y, 'lay now']; } };
      if (P) { pair('BracketLeft', 'BracketRight', P.typ, 'previous', 'next'); pair('Semicolon', 'Quote', P.a, 'previous', 'next'); pair('Comma', 'Period', P.b, 'previous', 'next');
        if (P.more) out.ArrowUD = ['choices', 'the others', 'lay'];
        line = 'this part:   ' + [[P.typ, '[ ]'], [P.a, "; '"], [P.b, ', .']].filter(x => x[0] >= 0).map(x => x[1] + ' ' + nm(x[0])).join('   ') + '   ←→ the next part'; if (rid === 'mod' && !S.mSel) out.Enter = ['where to', 'the list', 'lay']; }
      out.Equal = ['add', 'a part', 'lay']; out.Minus = ['remove', 'this part', 'lay']; line += '   = adds, - removes';
      out.ArrowLeft = ['part', 'previous', 'lay']; out.ArrowRight = ['part', 'next', 'lay']; out.Slash = ['dice', 'this part', 'lay'];
      if (hasMoves()) { out.Backspace = ['clear', 'its moves', 'lay']; if (autoOn()) out.Backquote = ['next', 'moving dial', 'lay']; }
    }
    out.Tab = ['rec', 'and stay on', 'lay'];
    if (KM.sr) out.Slash = ['dice', 'anything goes', 'lay now'];
    out.KeyV = ['feel', printed('KeyV'), 'lay']; out.KeyN = ['notes', printed('KeyN'), 'lay'];
    return { id: 'racks', desk: true, dead: 'Comma Period Minus Equal Backquote Backslash' + (deep ? ' BracketLeft BracketRight Semicolon Quote ArrowUD' : ''), out, hue: HUE[S.mSel ? 0 : S.curPreset], line }; }
  if ((KM.tl || HOLD.t) && KM.shl) return { id: 'tools', desk: true, dead: 'Minus Equal BracketLeft BracketRight Backquote Backslash Comma Period', out: { KeyZ: ['redo', printed('KeyZ'), 'lay'], KeyC: ['copy patch', 'all of it', 'lay'], KeyS: ['save as', 'somewhere else', 'lay'], KeyE: ['to a file', 'as you work', 'lay'], KeyI: ['a cloud', 'from a file', 'lay'], KeyF: ['', '', 'lay empty'] }, hue: '#FFB547', line: 'tools with ⇧' };
  if (KM.shl) { const out = {}; for (const c in SHIFT) out[c] = [SHIFT[c], NOWIS[SHIFT[c]] ? NOWIS[SHIFT[c]]() : printed(c), 'lay'];
    const pat = S.patterns[S.editPat]; for (const i of CHANS()) if (i) { const m = pat && pat.lanes[i] && pat.lanes[i].mute; out['Digit' + i] = [m ? 'unmute' : 'mute', (S.presets[i] && W().name(S.presets[i].name)) || 'ch ' + i, m ? 'lay now' : 'lay']; }
    out.Comma = ['softer', ',', 'lay']; out.Period = ['harder', '.', 'lay'];
    return { id: 'shift', desk: true, out, hue: '#8CF0D2', line: 'for the whole instrument   digits mute   esc settings' }; }
  if (KM.sr && !HOLD.ms && !S.mSel) { const out = { Slash: ['dice', 'something new', 'lay'], Backspace: ['clear', 'this channel', 'lay'] }; for (const i of CHANS()) if (i) out['Digit' + i] = [CHSEL.has(i) ? 'let go' : 'pick', W().name((S.presets[i] || {}).name) || 'ch ' + i, CHSEL.has(i) ? 'lay now' : 'lay'];
    return { id: 'right', desk: true, keep: true, out, hue: HUE[S.curPreset], line: 'digits pick channels to work on together' + (CHSEL.size ? '      esc lets go' : '') + '      arrows take big steps' }; }
  if (KM.tl || HOLD.t) { const out = {}; if (S.layer >= 2 || !S.mSel) out.Slash = ['dice', 'this dial', 'lay']; for (const c in TOOLS) out[c] = [TOOLS[c], NOWIS[TOOLS[c]] ? NOWIS[TOOLS[c]]() : printed(c), 'lay']; out.KeyG = ['one kit', CHSEL.size > 1 ? 'of these' : 'pick two', CHSEL.size > 1 ? 'lay now' : 'lay empty']; 
    /* under ⌘ a letter that is not a tool is the browser's: nothing plays. The
       arrows are the fine step */
    return { id: 'tools', desk: true, dead: 'Minus Equal BracketLeft BracketRight Backquote Backslash Comma Period', out, hue: '#FFB547', line: 'tools · with ⇧: redo, save as, whole patch · arrows turn finely' }; }
  if (S.mSel) { const out = {}; for (const c in DJCODE) out[c] = [W().pad(djName(DJCODE[c])).replace('High-pass', 'Hi‑pass').replace('Low-pass', 'Lo‑pass').replace('Build-up', 'Build'), djName(DJCODE[c]) === 'roll' ? ST.padName(DJCODE[c]).slice(5) : printed(c), 'lay pad' + (djHeld[DJCODE[c]] || djLatch[DJCODE[c]] ? ' now' : '')];
    for (const c in GMCODE) out[c] = [W().trick(GMFX[GMCODE[c]].n).replace('Any pitch', 'Pitch'), W().tip(GMFX[GMCODE[c]].n), 'lay pad' + (gmHeld[GMCODE[c]] || gmLatch[GMCODE[c]] ? ' now' : '')];
    out.Enter = S.layer >= 2 ? [onEnter(), onEnter() === 'close' ? 'to the notes' : 'an effect', 'lay'] : ['edit', 'the effects', 'lay'];
    const deepM = S.layer >= 2, on = W().name((S.presets[S.curPreset] || {}).name) || 'ch ' + S.curPreset;
    if (deepM) { out.Semicolon = ['part', 'previous', 'lay']; out.Quote = ['part', 'next', 'lay']; out.ArrowUD = ['turn', 'the value', 'lay']; out.ArrowLeft = ['back', 'one dial', 'lay']; out.ArrowRight = ['next', 'one dial', 'lay'];
      if (ST.pickAt && ST.pickAt()) { out.ArrowUD = ['choose', 'up, down', 'lay now']; out.ArrowLeft = ['choose', 'before', 'lay now']; out.ArrowRight = ['choose', 'after', 'lay now']; } }
    else { out.ArrowLeft = ['ch −', 'previous', 'lay']; out.ArrowRight = ['ch +', 'next', 'lay']; if (T.playing) out.Backspace = ['silence', on, 'lay']; }
    out.Slash = ['dice', (hasNotes() ? 'vary ' : 'fill ') + on, 'dice'];      // the letters above still play the channel you came from
    return { id: 'pads', desk: true, dead: 'Backquote Backslash', play: /^Key[QWERTYUIOP]$/, out, hue: '#F7F4FF', stay: true, line: 'hold a pad: effects on the home row, note tricks under it' }; }
  return null;
}
/* / varies what is there, and writes when there is nothing */
const hasNotes = () => { const P = S.patterns[S.editPat], L = P && P.lanes[S.curPreset]; return !!(L && L.events && L.events.length); };
/* for tools/probe.js: the legend as it would be drawn right now */
ST.keyLayer = layerNow;
/* a master pad by its name; two rolls are told apart by how long they loop */
ST.padName = i => { const d = S.dj && S.dj[i], n = djName(i); if (n !== 'roll') return W().kind('fx', n); return 'Roll ' + (['1/4', '1/8', '1/16', '1/32'][Math.max(0, Math.min(3, Math.round(d.p1)))]); };
/* a tap is not a hold: the legend waits a moment, so playing fast never
   flickers it. Once one is up, the next replaces it at once. */
const HOLDMS = 160;
let heard = '', heardAt = 0, heardT = 0, stay = 0;
let TEACH = null, quiet = '';
/* ui/teach.js: what the mouse is resting on, as keys */
ST.teach = t => { TEACH = t; };
ST.keyAt = c => K[c] && { word: K[c].word, more: K[c].more, kind: K[c].kind, layer: LY && LY.id };
ST.printed = c => CAP[c] || printed(c);
const hasMoves = () => { const p = S.presets[S.layer >= 2 ? S.editSnd : S.curPreset]; return !!(p && p.modLoop && autoLanes(p).length); };
let LY = null, seenAt = 0, shown = false;
function layerTick() {
  const l = layerNow(), t = performance.now();
  if (!l) { LY = null; seenAt = 0; shown = false; return; }
  if (!seenAt) seenAt = t;
  if (shown || l.stay || t - seenAt >= HOLDMS) { shown = true; LY = l; }
}

/* return inside a sound: diveIn's own order. On the '+' it adds, on a route's
   destination it opens the list, anywhere else it closes what it opened */
function onEnter() {
  try {
    if (ST.pickAt && ST.pickAt()) return 'add it';
    if (S.mSel) return (S.mParam | 0) >= FX_P(S.master[S.mSlot | 0]).length + 1 ? 'add one' : 'close';
    const M = MODULES[S.curMod]; if (!M.slot || M.prs) return 'close';
    const sl = modHolder(S.presets[S.editSnd], M.id)[M.id][S.curSlot], sp = paramsFor(S.curMod, sl);
    return M.id === 'mod' && sp[S.slotParam] && sp[S.slotParam].key === '_dest' ? 'pick a dial' : (S.slotParam | 0) >= sp.length ? 'add one' : 'close';
  } catch (_) { return 'close'; }
}

/* esc, in the order the engine and the windows take it: one press, one thing */
function escDoes() {
  if (PICK) return 'cancel';
  if (KM.altLatch) return 'let go';
  if (LY && !stuck && !/^(shift|right|pads|note|dice)$/.test(LY.id)) return LY.id === 'sound' ? 'close' : '';      // under any other hold it does nothing
  if (S.layer === -1) return 'close';
  if (document.querySelector('#st-pm.open,.ss-menu')) return 'close';
  if (stuck || CHSEL.size || SELALL != null) return 'let go';
  if (S.layer === 3 && !S.mSel) return 'never mind';
  if (S.layer === 1 && placing()) return 'done';
  if (S.layer >= 2 || (document.getElementById('st-page') || {}).className === 'master') return 'back';
  return 'settings';
}

/* A STATE YOU CAN BE STUCK IN says its name and its way out, for as long as it
   lasts. Recording first, then what is sounding, then what is silent. */
const PLACE = { Minus: ['note', 'shorter'], Equal: ['note', 'longer'], BracketLeft: ['note', 'softer'], BracketRight: ['note', 'harder'], Semicolon: ['move it', 'earlier'], Quote: ['move it', 'later'] };
const stepDrum = () => { const d = S.presets[S.curPreset].kit[((stepMidi() % 12) + 12) % 12]; return d ? DRUM[d.cat] || d.name : 'an empty pad'; };
const placing = () => S.layer === 1 && !S.mSel && !!S.patterns[S.editPat] && S.patterns[S.editPat].state === 'edit';
const nm = i => (S.presets[i] && W().name(S.presets[i].name)) || 'ch ' + i;
/* the letters change while a chord channel plays: that is the point of it, and it
   looks like a fault unless somebody says so */
const followed = () => {
  const p = S.presets[S.layer >= 2 ? S.editSnd : S.curPreset], c = p && !isChordMaster(p) && !isDrumCat(p.cat) && !isAudioCh(S.curPreset) && chordPCs();
  if (!c) return '';
  const i = CHANS().find(k => isChordMaster(S.presets[k]));
  return 'the letters follow ' + (i ? nm(i) : 'the chord') + ': ' + c.map(n => PCN[n]).join(' ');
};
let madeAt = 0, making = 0;                                // an export plays the loop through once: how far it is
function standing() {
  if (EXPORTING) { const m = /^● rendering (\d+)s/.exec(flashMsg); if (m) making = +m[1]; const s = Math.floor(performance.now() / 1000 - (madeAt = madeAt || performance.now() / 1000));
    return 'making the audio: ' + Math.min(s, making) + ' of ' + making + ' seconds      let it play through'; }
  madeAt = 0;
  if (S.layer < 1) return '';
  const p = S.patterns[S.editPat], ch = S.layer >= 2 ? S.editSnd : S.curPreset;
  if (placing() && stepsOn()) { const l = p.lanes[ch], n = stepCells(l), b = stepBase(l) / 16;
    return 'Q to I and A to K are the 16 steps' + (isKit(S.presets[ch]) ? ', playing ' + stepDrum() + '      Z to M picks the drum' : '') + (n > 16 ? '      part ' + (b + 1) + ' of ' + Math.ceil(n / 16) + ', ↑↓ goes on' : '') + '      [ ] hardness   - = length   esc'; }
  if (placing()) return 'a letter puts its note on the white line   ↑↓ moves the line, right ⇧ by a beat   - = length   [ ] hardness   ; \' moves the note   ⌫ empties   esc';
  if (LATCH.on) return 'recording ' + nm(ch) + ' until you tap tab';
  if (MIC.latched) return 'the microphone is open      hold esc for a moment to close it';
  if (CHSEL.size > 1) return [...CHSEL].sort().map(nm).join(' and ') .replace(/ and (?=.* and )/g, ', ') + ' together: what you change goes to all of them      ⌘ G makes them one kit      esc lets go';
  if (CHSEL.size) return nm([...CHSEL][0]) + ' is picked      right ⇧ and another digit adds one      esc lets go';
  if (S.mSel || !p) return '';
  const solo = CHANS().filter(i => i && p.lanes[i] && p.lanes[i].solo);
  if (solo.length) return 'you only hear ' + solo.map(nm).join(', ') + "      left ⇧ and ' ends it" + (solo.includes(ch) ? '' : ', on ' + nm(solo[0]));
  if (p.lanes[ch] && p.lanes[ch].mute) return nm(ch) + ' is muted      left ⇧ and ' + ch + ' brings it back';
  return '';
}

/* ---- text: what each key is, at ≤30 Hz, written only on change ---- */
ST.texts.push(() => {
  layerTick();
  const root = CFG.scaleOn ? (CFG.key | 0) : 0, here = S.presets[S.curPreset], pads = !S.mSel && here && isKit(here) ? here.kit : null;
  const deep = S.layer >= 2;
  const dd = !deep && !LY ? safe9(() => deskDial()) : null;       // on the desk ↑↓ is the dial you last turned there
  CTRL.ArrowUD[2] = deep || dd ? 'arrow' : 'plain';
  CTRL.Slash[1] = hasNotes() ? 'vary it' : 'fill it';
  CTRL.Enter[0] = S.layer === 1 ? 'edit' : S.layer === 3 ? 'keep it' : deep ? onEnter() : '';
  const seq = !LY && safe9(() => stepsOn()) ? { l: curHolder().lanes[S.curPreset], m: stepMidi() } : null; if (seq) { seq.b = stepBase(seq.l); seq.n = stepCells(seq.l); }
  const trying = S.layer === 3 && !S.mSel, uk = ST.unkept && ST.unkept();
  CTRL.Tab[0] = uk && !LY ? 'keep' : 'rec'; CTRL.Tab[1] = uk && !LY ? uk.n + (uk.n === 1 ? ' note' : ' notes') : 'tab'; CTRL.Tab[2] = uk && !LY ? 'rec keep' : 'rec';
  for (const r of ALL) for (const [c] of r) {
    const k = K[c];
    let top = '', sub = printed(c), kind = 'plain', hue = '';
    const at = seq ? STEPKEYS.indexOf(c) : -1, pk = seq && pads ? PICKKEYS.indexOf(c) : -1;
    if (at >= 0) { const k = seq.b + at, has = k < seq.n; top = has ? String(at + 1) : ''; sub = ''; kind = has ? 'stp' + (at % 4 ? '' : ' beat') + (stepAt(k, seq.m).length ? ' hit' : '') : 'dark'; hue = HUE[S.curPreset];
    } else if (pk >= 0) { const d = pads[pk], on = ((seq.m % 12) + 12) % 12 === pk; top = d ? DRUM[d.cat] || d.name : ''; sub = d ? on ? 'on the steps' : 'pick it' : 'no pad'; kind = 'stp pick' + (on ? ' hit' : ''); hue = HUE[S.curPreset];
    } else if (isNote(c)) {
      const p = pitchOf(c);
      if (p != null) { const pc = ((p % 12) + 12) % 12; top = PCN[pc]; kind = pc === root ? 'root' : 'note';
        if (pads) { const d = pads[pc]; sub = d ? PCN[pc] : 'no pad'; if (d) { top = DRUM[d.cat] || d.name; kind += ' drum'; } } else sub = pc === root && CFG.scaleOn ? 'home' : ''; }
    } else if (/^Digit\d$/.test(c)) {
      const i = +c.slice(5), pr = i ? S.presets[i] : null;
      const ln = i && S.patterns[S.editPat] && S.patterns[S.editPat].lanes[i];
      top = i ? (pr && W().name(pr.name).replace(/^(\w+) Snare$/, '$1 Snr')) || 'ch ' + i : 'Master'; sub = i ? (ln && ln.mute ? 'muted' : ln && ln.solo ? 'solo' : '') : '';
      kind = 'ch' + (top.length > 7 ? ' long' : '') + ((i === 0 ? S.mSel : i === S.curPreset && !S.mSel) ? ' sel' : ''); hue = HUE[i];
    } else if (c === 'Escape') { top = escDoes(); sub = top === 'back' ? 'to the notes' : S.layer === 1 && !LY ? 'hold: mic' : ''; kind = 'go';
    } else if (CTRL[c]) { [top, sub, kind] = CTRL[c]; if (!top) { top = sub; sub = ''; } }
    else if (MIX[c] && S.layer >= 1 && !(S.mSel && /^Bracket/.test(c))) [top, sub, kind] = MIX[c];
    else { top = printed(c); sub = ''; }
    if (!LY && S.layer >= 1) {                          // the arrows and ⌫ mean one thing on the desk, another inside a sound
      if (trying && /^Arrow/.test(c)) { if (c === 'ArrowUD') { top = 'preset'; sub = 'try next'; } else { top = ''; kind = 'plain'; } }
      else if (trying && c === 'Backspace') { top = 'delete'; sub = 'if it is yours'; kind = 'arrow'; }
      else if (c === 'ArrowUD' && placing()) { top = 'line'; sub = 'up, down'; kind = 'arrow'; }
      else if (c === 'Backspace' && placing()) { top = 'empty'; sub = 'this step'; kind = 'arrow'; }
      else if (placing() && PLACE[c] && !isNote(c)) { [top, sub] = PLACE[c]; kind = 'arrow'; }
      /* the macros: only where they exist (lab/macros-trial.py), until Gad says yes */
      else if (!deep && !isNote(c) && (c === 'Semicolon' || c === 'Quote') && typeof macPick === 'function' && dd && macCan(S.curPreset)) { const to = MACSEL + (c === 'Quote' ? 1 : -1); if (to >= -1 && to <= 2) { top = to < 0 ? 'dial' : MACN[to]; sub = '↑↓ turns it'; kind = 'arrow'; } }
      else if (deep && !S.mSel && !isNote(c) && (c === 'Semicolon' || c === 'Quote')) { top = 'part'; sub = c === 'Quote' ? 'next' : 'previous'; kind = 'arrow'; }
      else if (c === 'ArrowUD') { if (deep && ST.pickDrum && ST.pickDrum()) { top = ''; sub = ''; kind = 'plain'; } else if (deep) { const w = ST.pickAt && ST.pickAt(); top = w ? 'choose' : 'turn'; sub = w ? 'up, down' : 'the value'; } else if (dd) { top = W().param(dd.lbl, dd.id); sub = String(dd.val); } }
      else if (c === 'ArrowLeft') { const w = deep && ST.pickAt && ST.pickAt(); top = w ? 'choose' : deep ? 'back' : 'ch −'; sub = w ? 'before' : deep ? 'one dial' : 'previous'; kind = 'arrow'; }
      else if (c === 'ArrowRight') { const w = deep && ST.pickAt && ST.pickAt(); top = w ? 'choose' : deep ? 'next' : 'ch +'; sub = w ? 'after' : deep ? 'one dial' : 'next'; kind = 'arrow'; }
      else if (c === 'Backspace' && !S.mSel && T.playing && curHolder().state === 'rec') { top = 'erase'; sub = 'while held'; kind = 'arrow'; }
      else if (c === 'Backspace' && !deep && !S.mSel) { const mv = hasMoves(); if (T.playing) { top = 'silence'; sub = 'while held'; kind = 'arrow'; } else if (mv) { top = 'clear moves'; sub = 'hold it'; kind = 'arrow'; } }
      else if (c === 'Backspace' && deep && !S.mSel) { top = 'reset'; sub = hasMoves() ? 'long: clear moves' : 'this dial'; kind = 'arrow'; }
    }
    if (LY) {
      const a = LY.out[c];
      if (a) { [top, sub, kind] = a; hue = LY.hue || hue; }
      else if (/^(Escape|Shift|Control|Alt|Meta)/.test(c) || (LY.keep && !/^Digit/.test(c) && !(LY.dead || '').includes(c)) || (LY.digits && /^Digit/.test(c)) || (LY.play && LY.play.test(c)) || (LY.desk && !isNote(c) && !(LY.dead || '').includes(c)) || /^(Space|Tab|Enter)$/.test(c)) { /* as it was */ }
      else { top = ''; sub = ''; kind = 'dark'; }
    }
    const cap = CAP[c] || printed(c);
    if (top === cap) top = '';
    if (!sub || sub === cap) sub = (top && W().tip(top)) || '';
    k.word = top; k.more = sub; k.kind = kind;
    if (kind.startsWith('lay')) top = W().key(top);
    const t = !LY && TEACH && TEACH.out && TEACH.out[c]; if (t) { [top, sub, kind] = t; top = W().key(top); sub = sub || W().tip(top); hue = TEACH.hue || hue; }
    put(k.cap, cap, 'cap' + c);
    put(k.top, top, 'top' + c); put(k.sub, sub, 'sub' + c);
    put(k.n, 'sk k-' + kind.split(' ').join(' k-') + (!LY && TEACH && TEACH.keys.includes(c) ? ' k-hint' : '') + (!LY && (c === 'Tab' && uk || ST.next && ST.next.includes(c)) ? ' k-next' : '') + (stuck === c ? ' k-stuck' : '') + (down.has(c) ? ' on' : '') + (noteLatch.has(c) ? ' held' : ''), 'class');
    if (hue && k.hue !== hue) { k.hue = hue; k.n.style.setProperty('--hue', hue); }
  }
  const o = S.oct | 0;
  /* the engine reads a held scope out in its own short names; the line here
     says the same in words, with the same values, so that one is not shown */
  if (HOLD.opt && flashMsg && flashMsg !== quiet && performance.now() < flashUntil) { const nm = (OPTRACK[HOLD.opt.c] || {}).name;
    if (nm && new RegExp('^' + nm + '( \\d+)?( ch \\d+)?( \\d+/\\d+)? *(·|→)').test(flashMsg)) quiet = flashMsg; }
  /* a sentence needs longer than a name: the ones put into words stay 4.5s, or
     until something else is said or held */
  if (flashMsg !== heard || flashUntil !== heardAt) { heard = flashMsg; heardAt = flashUntil; heardT = performance.now(); const w = W().flash(flashMsg); stay = w.length > 26 && performance.now() < flashUntil ? performance.now() + 4500 : 0; }
  const said = (performance.now() < flashUntil || (performance.now() < stay && !LY && !TEACH)) && flashMsg !== quiet && !(EXPORTING && /^● rendering/.test(flashMsg)) && !(LY && LY.id === 'loop' && heardT < HOLD.tabAt) ? W().flash(flashMsg) : '';
  const held = standing();
  put(info, said || (trying && !LY && !TEACH ? 'trying presets on ' + (W().name((S.presets[S.editSnd] || {}).name) || '') + '      ↑↓ the next one      return keeps it      esc goes back to yours' : '') || (TEACH && TEACH.text) || (stuck && LY ? LY.line + '      click ' + CAP[stuck] + ' again to let go' : '') || (LY && LY.line) || (LATCH.on && held) || (uk ? uk.n + (uk.n === 1 ? ' note is' : ' notes are') + ' not in the loop yet      tab keeps ' + (uk.n === 1 ? 'it' : 'them') : '') || held || (ST.dialSay && ST.dialSay()) || (kbFull() ? '' : 'piano layout · ') + 'octave ' + (o > 0 ? '+' + o : o)
    + (ST.dialSay && ST.dialSay() ? '' : followed() ? ' · ' + followed() : CFG.scaleOn ? ' · ' + PCN[CFG.key | 0] + ' ' + W().setVal('mode', SCALES[CFG.scale | 0][0]) : ' · every note'));
  put(info, said ? 'said' : LY || TEACH || trying || uk || held ? 'lay' : '', 'class'); ST.idle = !said && !LY && !TEACH && !trying && (!held || !!uk && !LATCH.on);
  put(host, LY ? 'layer' : '', 'class');
});

/* put() keys its cache on node.id + prop: the label spans have no id, so give
   every write its own key through the prop argument (done above). Lighting
   happens per frame, as a class flip only when the set changed. */
const lit = new Map();
function light() {
  for (const c in K) {
    const want = (down.has(c) ? 2 : 0) | (noteLatch.has(c) ? 1 : 0);
    if ((lit.get(c) | 0) === want) continue;
    lit.set(c, want);
    K[c].n.classList.toggle('on', !!(want & 2));
    K[c].n.classList.toggle('held', !!(want & 1));
  }
}

/* ---- measure: size the board to its box, find each key for the glow ---- */
let R = {};
ST.measures.push(r => {
  const b = host.getBoundingClientRect();
  const u = Math.max(28, Math.min((b.width - 14 * 6) / 15, (b.height - 40 - 4 * 6) / 5));
  host.style.setProperty('--u', u.toFixed(1) + 'px');
  /* height is what runs out, not width: a key is as wide as a word needs */
  host.style.setProperty('--uw', Math.min((b.width - 14 * 6) / 15, u * 1.72).toFixed(1) + 'px');
  R = {};
  for (const c in K) R[c] = r(K[c].n);
});

/* ---- draw: the afterglow of a press, every frame ---- */
ST.draws.push(g => {
  light();
  const now = performance.now();
  g.save(); g.globalCompositeOperation = 'lighter';
  for (const [c, t0] of glow) {
    const a = 1 - (now - t0) / 450, B = R[c];
    if (a <= 0 || !B) { if (!down.has(c)) glow.delete(c); continue; }
    const col = /^Digit/.test(c) ? HUE[+c.slice(5)] : c === 'Tab' ? '#FF5A50' : c === 'Slash' ? '#A88BFF' : ST.look ? ST.look.press : '#FF7A6B';
    const cx = B.x + B.w / 2, cy = B.y + B.h / 2, rad = Math.max(B.w, B.h) * (0.7 + 0.5 * (1 - a));
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, rad);
    gr.addColorStop(0, col + Math.round(a * 120).toString(16).padStart(2, '0')); gr.addColorStop(1, col + '00');
    g.fillStyle = gr; g.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }
  g.restore();
});

ST.moved();
})();
