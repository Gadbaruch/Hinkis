"use strict";
/* =====================================================================
   TEN · the minimal view ("Junior"). F2, or the button at the top. ?ui=junior opens in it

   Gad, 2026-12-29: "a most minimal version of it", "radically more simple… needs to look super
   cool and new school", and then: "a way to go from full to minimal, basically they should work
   together, ideally all the shortcuts work the same in both views its just a minimal interface".

     THE DISC     every note there is, going round under one needle. The sound you are on
                  opens up, the others are thin. What you play lands under the needle
     THE MIDDLE   says the ONE thing to do now: start, play, keep. A click on it does it
     THE CORNERS  four sounds, the ones round where you are (1-4, 5-8, 6-9), in type that swells
                  with how loud each is, each with its volume. The one you are on has its dice
     THE SIDES    tempo on the left, key on the right
     THE COLOUR   of the whole screen is the sound you are on

   ONE PAGE, ONE SET. It lies over the full view and is another picture of the same instrument,
   so going across is an animation and not a page: the disc flies into the Loop ring, the names
   into their channels, and the music does not notice. Under it the full view stops drawing
   (STUDIO.away).
   EVERY KEY MEANS WHAT IT MEANS IN THE FULL VIEW. What this view cannot show (parts, steps,
   settings, pages) is stopped at the door and says where it lives, so there is no mode to
   fall into. It reads the engine and calls the engine's own functions.
   ===================================================================== */
(function(){
const J = window.JUNIOR, TAU = Math.PI * 2, INK = '#0B0B0C';
const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9], HUE = { 1: '#FF5130', 2: '#D3FF37', 3: '#74B8FF', 4: '#FF9BEA', 5: '#FFC83A', 6: '#46E6BE', 7: '#B9A0FF', 8: '#FF9650', 9: '#EDE6D6' };
/* what a channel is, in a word that can stand six centimetres high */
const ROLE = { kit: 'Drums', kik: 'Kick', snr: 'Snare', hh: 'Hats', cymb: 'Cymbal', perc: 'Perc', tom: 'Toms', wood: 'Wood', zap: 'Zap', drum: 'Drum', bass: 'Bass', keys: 'Keys', chord: 'Chords', lead: 'Lead', pad: 'Pad', plk: 'Pluck', fx: 'FX', audio: 'Take', proc: 'Synth', misc: 'Sound' };
const role = i => { const p = S.presets[i]; return p ? isKit(p) ? 'Drums' : ROLE[p.cat] || 'Sound' : ''; };
const clampv = (v, a, b) => v < a ? a : v > b ? b : v, mod = (a, n) => ((a % n) + n) % n;
/* ---- WHAT IT OPENS WITH ---- the set that is here. Somebody new gets the starting loop */
const chords = (mood, fill) => { for (const i of ALL) if (S.presets[i] && S.presets[i].cat === 'chord') { chordLead(i, mood); if (fill) chordFill(i); } };
if (J.first && window.JUNIORSTART) {
  const j = window.JUNIORSTART;
  Object.assign(CFG, j.cfg, { overdub: 1, qOn: 1 }); saveCfg();       // keeping something never takes the beat away
  load(JSON.stringify(j.set)); S.mSel = false; S.curPreset = S.editSnd = 4; chords(true, true); dirty = true; dirtySave = true;
}
const lane = i => S.patterns[S.editPat].lanes[i], has = i => !!lane(i) && lane(i).events.length > 0;

/* ---- THE KEYS ---- this listener is the first on the page. It stops every real key and
   hands on a clean one for the few that are played here */
const NOTE = c => (/^Key[A-Z]$/.test(c) || c === 'Semicolon' || c === 'Quote') && (kbFull() ? KBSEQ.includes(c) : c in NOTEKEYS_PIANO);
const on = new Set(); let num = 0, rsh = false, bq = false, kk = 0;
const send = (type, code, shiftKey = on.has('ShiftLeft')) => document.dispatchEvent(new KeyboardEvent(type, { code, key: code === 'Space' ? ' ' : code.replace(/^(Key|Digit)/, '').toLowerCase(), shiftKey, bubbles: true, cancelable: true }));
const tap = c => { send('keydown', c); send('keyup', c); };
const letGo = () => { for (const c of [...on]) { on.delete(c); send('keyup', c); } num = 0; bq = false; };
const go = i => { if (i !== S.curPreset || S.mSel) tap('Digit' + i); };
const newSound = () => { roll('fresh', 'sound'); chords(true); boom(S.curPreset, 1); hear(); hit('s'); };
const newNotes = () => { roll('fresh', 'notes'); if (S.presets[S.curPreset].cat === 'chord') chordFill(S.curPreset); boom(S.curPreset, 0.7); if (!T.playing) tap('Space'); hit('n'); };
/* the engine's own gesture for it: the number held, then ⌫ */
const empty = i => { if (!has(i)) return; boom(i, 1); send('keydown', 'Digit' + i); tap('Backspace'); send('keyup', 'Digit' + i); };
/* a new sound with nothing written for it yet still has to be heard */
let hearT = 0;
function hear() { if (T.playing && has(S.curPreset)) return; clearTimeout(hearT); const c = S.presets[S.curPreset].cat === 'chord' ? 'KeyA' : 'KeyG'; if (on.has(c)) return; send('keydown', c); hearT = setTimeout(() => send('keyup', c), 420); }
/* right ⇧ is the big step, as it is everywhere */
const step = (c, big) => { if (big) send('keydown', 'ShiftRight', true); send('keydown', c, big); send('keyup', c, big); if (big) send('keyup', 'ShiftRight', false); };
const GLOBAL = { KeyB: 1, KeyM: 1, KeyQ: 1, KeyO: 1, KeyS: 1 };       // what left ⇧ does that needs no window: tap tempo, click, snap, overdub, swing
const say = m => flash(m, 2600);
addEventListener('keydown', e => {
  if (e.isTrusted && e.code === 'F2') { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) J.go(!J.on); return; }
  if (!e.isTrusted || !J.on) return;
  const c = e.code, right = e.getModifierState && rsh; e.stopImmediatePropagation();
  if (c === 'ShiftRight') { rsh = true; return; }
  if (e.metaKey || e.ctrlKey) {                                    // the browser's, but for two. A Mac sends no key-up under ⌘
    if (c === 'KeyZ') { letGo(); e.preventDefault(); if (!e.repeat) (e.shiftKey ? doRedo : doUndo)(); }
    else if (c === 'KeyK') { e.preventDefault(); if (!kk) kk = 1; }
    else if (kk && /^Arrow/.test(c)) { e.preventDefault(); kk = 2; const d = c === 'ArrowUp' || c === 'ArrowRight' ? 1 : -1; /Up|Down/.test(c) ? toKey(d) : toScale(CFG.scale + d); }
    else if (!/^(Meta|Control)/.test(c)) letGo();
    return;
  }
  if (/^F\d+$/.test(c)) return;
  e.preventDefault(); learn(e);
  const tabbed = on.has('Tab'), glob = on.has('ShiftLeft');
  if (/^Arrow(Up|Down)$/.test(c)) { if (glob) tap(c); else if (!tabbed) turnTone(c, right); return; }
  if (/^Arrow/.test(c)) { if (glob) tap(c); else if (!tabbed && !e.repeat) tap(c); return; }
  if (/^(Minus|Equal|BracketLeft|BracketRight)$/.test(c)) { if (!tabbed) { step(c, right); press(c); } return; }
  if (e.repeat) return;
  if (c === 'ShiftLeft') { on.add(c); send('keydown', c, true); }
  else if (glob && /^Key/.test(c)) { if (GLOBAL[c]) { on.add(c); send('keydown', c); press(c); } }
  else if (/^Digit[1-9]$/.test(c)) { num = +c[5]; if (!tabbed) go(num); }
  else if (c === 'Backspace') {
    if (num || right) empty(num || S.curPreset);
    else if (T.playing && !tabbed) { on.add(c); send('keydown', c); }        // held, it is silence, as in the full view
    else say('hold ' + S.curPreset + ' and delete to clear its notes');
  }
  else if (c === 'Backquote' || c === 'IntlBackslash') bq = true;
  else if (c === 'Slash') { if (!tabbed) (bq ? newSound : newNotes)(); }
  else if (c === 'Comma' || c === 'Period') tap(c);
  else if (c === 'Tab' || c === 'Space' || NOTE(c)) { on.add(c); send('keydown', c); if (NOTE(c)) struck(name(c)); }
  else if (/^(Enter|Alt|Digit0|Escape|Backslash|CapsLock)/.test(c)) say('that one is in the full view');
}, true);
addEventListener('keyup', e => {
  if (!e.isTrusted) return; const c = e.code;
  if (c === 'ShiftRight') rsh = false;
  if (/^Meta|^Control/.test(c)) { if (kk === 1 && J.on) scaleSwitch(); kk = 0; }
  if (!J.on) return; e.stopImmediatePropagation();
  if (c === 'Digit' + num) num = 0;
  if (c === 'Backquote' || c === 'IntlBackslash') bq = false;
  if (on.delete(c)) { e.preventDefault(); send('keyup', c); }
}, true);
addEventListener('blur', () => { letGo(); rsh = false; kk = 0; });
for (const t of ['dragover', 'drop']) addEventListener(t, e => { if (!J.on) return; e.preventDefault(); e.stopImmediatePropagation(); }, true);

/* ---- TEMPO AND KEY ---- the notes on the disc follow the key */
const tempo = d => { pushUndo('tempo'); setBpm(Math.round(T.bpm) + d); dirty = true; dirtySave = true; };
const major = () => [0, 3, 4].includes(CFG.scale), toKey = d => { keyTo(CFG.key + d, CFG.scale); chords(true); }, toScale = s => { keyTo(CFG.key, s); chords(true); };
const flip = () => toScale(({ 0: 1, 1: 0, 4: 5, 5: 4 })[CFG.scale] ?? (major() ? 5 : 4));
const MODES = ['Major', 'Minor', 'Dorian', 'Mixolydian', 'Major, five notes', 'Minor, five notes', 'Harmonic minor', 'Every note'];
const ROOT = () => (major() ? 'C D♭ D E♭ E F F♯ G A♭ A B♭ B' : 'C C♯ D E♭ E F F♯ G G♯ A B♭ B').split(' ')[CFG.key || 0];
const TURN = { slower: () => tempo(-1), faster: () => tempo(1), lower: () => toKey(-1), higher: () => toKey(1) };

/* ---- ACROSS AND BACK ---- `at` is where the picture is: 0 all minimal, 1 all full */
let at = J.on ? 0 : 1, ring = null, running = false, parts = [];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const gone = () => { for (const a of parts) a.cancel(); parts = []; };
/* the full view comes up out of where the disc is, and sinks back towards it */
function studioMoves(up) {
  gone(); if (calm.matches) return; const q$ = id => document.getElementById(id), cx = up ? innerWidth / 2 : ring.x, cy = up ? innerHeight / 2 : ring.y;
  for (const n of [...document.querySelectorAll('.sg-gc'), q$('st-strip'), q$('st-keys'), q$('st-side'), q$('st-top'), q$('st-fx')]) { if (!n) continue;
    const q = n.getBoundingClientRect(), dx = q.x + q.width / 2 - cx, dy = q.y + q.height / 2 - cy, d = Math.hypot(dx, dy), low = { opacity: 0, transform: `translate(${-dx * 0.12}px,${-dy * 0.12 + 26}px) scale(.94)` }, no = { opacity: 1, transform: 'none' };
    parts.push(n.animate(up ? [low, no] : [no, low], up ? { duration: 600, delay: 230 + d * 0.5, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' } : { duration: 420, delay: d * 0.2, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'both' })); }
}
/* where things fly to: the Loop ring, and the names of the channels */
function aim() {
  const n = document.getElementById('sv-loop-b'), b = n && n.getBoundingClientRect(), ok = b && b.width > 60 && b.height > 60;
  ring = ok ? { x: b.x + b.width / 2, y: b.y + b.height / 2, r: (Math.min(b.width, b.height) / 2 - 8) * 0.86 } : { x: innerWidth / 2, y: innerHeight / 2, r: 60 };
  for (const x of box) { x.s.style.transform = ''; const h = x.s.getBoundingClientRect(), to = document.getElementById('gn' + x.i), q = to && to.getBoundingClientRect();
    x.fly = q && q.width ? { dx: q.x - h.x, dy: q.y + q.height / 2 - h.y - h.height / 2, k: parseFloat(getComputedStyle(to).fontSize) / parseFloat(getComputedStyle(x.s).fontSize) } : null; }
}
/* out of anything this view has no picture of: a page, a sound that is open, steps, the master */
function settle() {
  if (PICK) tap('Escape'); if (window.STUDIO && STUDIO.tour && STUDIO.touring) STUDIO.tour(false);
  const nav = document.getElementById('st-nav-play'); if (nav && S.layer < 1) nav.click(); if (S.layer > 1) surface();
  if (inEdit()) patEditToggle();
  if (S.mSel || !ALL.includes(S.curPreset)) tap('Digit1');
  chords(false);
}
J.go = to => {
  if (to === J.on || (!to && !document.getElementById('gn4'))) return;       // the full view is not there yet
  letGo();
  if (to) { settle(); root.style.display = ''; words(performance.now()); size(); aim(); studioMoves(false); }
  else { window.STUDIO.away = false; STUDIO.moved && STUDIO.moved(); aim(); studioMoves(true); }
  J.on = to; root.classList.add('bye'); root.style.pointerEvents = to ? '' : 'none';
  document.documentElement.classList.remove('jr-boot');
  const u = new URLSearchParams(location.search); to ? u.set('ui', 'junior') : J.touch ? u.set('ui', 'full') : u.delete('ui'); const q = u.toString();
  try { history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash); } catch (_) {}
  if (!running) { running = true; frame.t = 0; requestAnimationFrame(frame); }
};

/* ---- WHAT IS PRINTED ON THE KEYS ---- Gad: "show it fully like ` also has ~ on it so easier to
   find, but check the keyboard language first". The browser says what a key types (Chrome does,
   Safari and Firefox do not); what shift makes of it is looked up; and whatever a key really
   typed wins over both. A layout that is not Latin (Hebrew, Arabic, Russian) still has the
   Latin signs printed, and those are the ones shown. */
const US = { Backquote: '`', Slash: '/', Minus: '-', Equal: '=', Comma: ',', Period: '.', BracketLeft: '[', BracketRight: ']' }, UP = { '`': '~', '/': '?', '-': '_', '=': '+', "'": '?', '+': '?', 'ß': '?', '´': '`', '^': '°', '<': '>', ')': '°', '@': '#', '!': '§', '\\': '|', 'º': 'ª', '¡': '¿', 'ì': '^', ',': '<', '.': '>', ';': ':', '[': '{', ']': '}', 'ü': 'Ü', 'å': 'Å', '$': '*', '*': '^' };
const LATIN = /^[\u0021-\u024F]$/, typed = {}; let lay = null, latin = true;
const mac = /Mac|iP/.test(navigator.platform || '');
const plain = c => { const v = latin && ((typed[c] || {})[0] || (lay && lay.get(c))); return v && LATIN.test(v) ? v : US[c] || c.replace(/^(Key|Digit)/, '').toLowerCase(); };
const name = c => c === 'Semicolon' || c === 'Quote' ? (latin && lay && lay.get(c) || { Semicolon: ';', Quote: "'" }[c]).toUpperCase() : plain(c).toUpperCase();
const over = c => { const p = plain(c); return (latin && typed[c] && typed[c][1]) || (p === '§' ? (latin && lay && lay.get('Semicolon') === ';' ? '±' : '°') : /[,.]/.test(p) && latin && lay && lay.get('Slash') !== '/' ? { ',': lay.get('KeyQ') === 'a' ? '?' : ';', '.': ':' }[p] : UP[p]) || ''; };
const esc = s => s.replace(/[&<>"]/g, m => '&#' + m.charCodeAt(0) + ';');
const WORD = { Tab: ['tab', '⇥'], Space: ['space', ''], Backspace: ['delete', '⌫'], ArrowUp: ['↑', ''], ArrowDown: ['↓', ''], F2: ['F2', ''], Undo: mac ? ['⌘ Z', ''] : ['Ctrl Z', ''] };
const cap = c => { const w = WORD[c]; if (w) return w[0] + (w[1] ? ' ' + w[1] : ''); if (/^Key/.test(c)) return esc(name(c)); const o = over(c); return (o ? '<s>' + esc(o) + '</s>' : '') + '<em>' + esc(plain(c)) + '</em>'; };
const key = c => '<kbd class="jr-k' + (US[c] ? ' two' : '') + '" data-k="' + c + '">' + cap(c) + '</kbd>';
function relabel() { orbSay = ''; for (const k of root.querySelectorAll('[data-k]')) { const h = cap(k.dataset.k); if (k._h !== h) { k._h = h; k.innerHTML = h; } } }
function askLayout() { if (navigator.keyboard && navigator.keyboard.getLayoutMap) navigator.keyboard.getLayoutMap().then(m => { const l = /^[a-z]$/.test(m.get('KeyA') || 'a'), was = lay && lay.get('Slash') + lay.get('KeyQ') + latin; lay = m; latin = l; if (was !== m.get('Slash') + m.get('KeyQ') + l) { for (const k in typed) delete typed[k]; relabel(); } }).catch(() => {}); }
function learn(e) {
  const k = e.key; if (e.altKey || !k || k.length !== 1) return;
  if (/^Key/.test(e.code) && !lay) { const l = LATIN.test(k); if (l !== latin) { latin = l; relabel(); } }
  if (!US[e.code] || !latin || !LATIN.test(k) || e.getModifierState('CapsLock')) return;
  const y = typed[e.code] || (typed[e.code] = []), i = e.shiftKey ? 1 : 0; if (y[i] !== k) { y[i] = k; relabel(); }
}
addEventListener('focus', askLayout);

/* ---- WHAT YOU PLAYED AND HAVE NOT KEPT ---- the engine's own answer to what tab would take */
const SEEN = {}; let UK = null, ukSig = '';
function unkept() {
  const pi = S.curPreset, b = retroBuf[pi], l = lane(pi); if (!b || !b.length || !l) return UK = null;
  const last = b.reduce((a, n) => Math.max(a, n.t), -1e9);
  if (S.patterns[S.editPat].state === 'rec' || SEEN[pi] > last) SEEN[pi] = last;
  const s = [pi, b.length, last, RETRO.end[pi], SEEN[pi], l.len, T.playing, b[b.length - 1].dur].join();
  if (s === ukSig) return UK; ukSig = s; UK = null;
  if (last > (SEEN[pi] ?? -1e9) + 1e-6 && b.some(n => !n.kept)) {
    const p = retroTake(pi), ns = p ? p.seg.filter(n => n.midi !== undefined) : [], n = ns.filter(x => !x.kept).length;
    if (n) UK = { L: p.L, n, notes: ns.map(x => ({ t: mod(x.t - p.t0, p.L), midi: x.midi, dur: x.dur || 0.25 })) };
  }
  return UK;
}

/* ---- THE PAGE ---- */
const FONT = 'https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,400..900&display=swap';
for (const [rel, href] of [['stylesheet', 'ui/junior.css'], ['stylesheet', FONT]]) document.head.appendChild(Object.assign(document.createElement('link'), { rel, href }));
const root = document.createElement('div'); root.id = 'jr';
const DIE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="currentColor"/><g fill="#0B0B0C"><circle cx="7.5" cy="7.5" r="2.1"/><circle cx="16.5" cy="7.5" r="2.1"/><circle cx="12" cy="12" r="2.1"/><circle cx="7.5" cy="16.5" r="2.1"/><circle cx="16.5" cy="16.5" r="2.1"/></g></svg>';
const dial = (cls, a, b, title) => `<div class="jr-t ${cls}" title="${title}">${a}<i><u></u><s></s><b></b></i>${b}</div>`;
root.innerHTML = '<canvas aria-hidden="true"></canvas>' + [1, 2, 3, 4].map(i => `<section class="jr-s" id="jr${i}"><button type="button" class="jr-w" data-go><span></span><sup></sup></button>
  ${dial('vol', `<button type="button" class="jr-n" data-tap="Minus" aria-label="Quieter">${key('Minus')}</button>`, `<button type="button" class="jr-n" data-tap="Equal" aria-label="Louder">${key('Equal')}</button>`, 'Volume')}
  <div class="jr-c"><div class="jr-d"><button type="button" class="jr-b" data-a="s"><span>${DIE}<span class="jr-two">${key('Backquote')}${key('Slash')}</span></span>New sound</button><button type="button" class="jr-b" data-a="n"><span>${DIE}${key('Slash')}</span>New notes</button></div>
  ${dial('ton', `<span>Dark</span>${key('ArrowDown')}`, `${key('ArrowUp')}<span>Bright</span>`, 'Tone')}<button type="button" class="jr-x" data-a="x">Clear notes <kbd class="jr-k jr-num"></kbd>${key('Backspace')}</button></div></section>`).join('')
  + `<div class="jr-g" id="jr-t"><span>Tempo</span><div><button type="button" class="jr-r" data-turn="slower" aria-label="Slower">−</button><b title="drag"></b><button type="button" class="jr-r" data-turn="faster" aria-label="Faster">+</button></div><span><kbd class="jr-k">⇧</kbd> ${key('KeyB')} tap it</span></div>
  <div class="jr-g" id="jr-y"><span>Key</span><div><button type="button" class="jr-r" data-turn="lower" aria-label="Key down">−</button><b title="drag"></b><button type="button" class="jr-r" data-turn="higher" aria-label="Key up">+</button></div><span><button type="button" class="jr-m" title="major or minor"></button> <kbd class="jr-k">${mac ? '⌘' : 'Ctrl'}</kbd> ${key('KeyK')} <kbd class="jr-k">↑↓</kbd></span></div>`
  + `<button type="button" id="jr-o"></button><button type="button" id="jr-f">Full view ${key('F2')}</button><button type="button" id="jr-u">Undo ${key('Undo')}</button><p id="jr-say" role="status"></p>`;
root.style.display = J.on ? '' : 'none'; document.body.appendChild(root);
J.button = Object.assign(document.createElement('button'), { type: 'button', id: 'st-min', title: 'The minimal view: the same set, almost nothing on the screen   F2', innerHTML: '<i></i>Minimal' });
J.button.addEventListener('click', () => { J.button.blur(); J.go(true); });
const $ = s => root.querySelector(s), cv = $('canvas'), g = cv.getContext('2d'), orb = $('#jr-o');
let bank = [1, 2, 3, 4];
const box = [1, 2, 3, 4].map(i => { const n = $('#jr' + i); return { i, n, w: n.querySelector('.jr-w'), s: n.querySelector('.jr-w span'), no: n.querySelector('sup'), nk: n.querySelector('.jr-num'), t: n.querySelector('.ton'), u: n.querySelector('.ton u'), b: n.querySelector('.ton b'), vo: n.querySelector('.vol'), vu: n.querySelector('.vol u'), vb: n.querySelector('.vol b'), vm: n.querySelector('.vol i s'), x: n.querySelector('.jr-x'), wd: 0 }; });
const boxOf = n => box.find(b => b.n.contains(n));
root.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; if (e.detail) b.blur();
  if (b.dataset.turn) TURN[b.dataset.turn](); else if (b.className === 'jr-m') flip(); else if ('go' in b.dataset) go(boxOf(b).i); else if (b.dataset.tap) { go(boxOf(b).i); tap(b.dataset.tap); press(b.dataset.tap); } else if (b.dataset.a) ({ s: newSound, n: newNotes, x: () => empty(S.curPreset) })[b.dataset.a]();
  else if (b === orb) tap(UK ? 'Tab' : 'Space'); else if (b.id === 'jr-f') J.go(false); else doUndo();
});
const press = c => { for (const k of root.querySelectorAll('.on [data-k="' + c + '"],.jr-g [data-k="' + c + '"]')) { k.classList.add('hit'); clearTimeout(k._t); k._t = setTimeout(() => k.classList.remove('hit'), 110); } };
function hit(a) { const b = $('.on [data-a="' + a + '"]'); if (!b) return; const v = b.querySelector('svg'); v._r = (v._r || 0) + 360; v.style.transform = 'rotate(' + v._r + 'deg)'; b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 110); }
/* a drag is the keys: the tone one notch every few pixels, the volume as many as it takes to
   be under the finger. Taking hold of a sound's volume is also being on that sound */
const vol = i => volToF(S.presets[i].mix.lvl);
for (const x of box) {
  let at = null, acc = 0;
  const end = t => { for (const k of ['pointerup', 'pointercancel']) t.addEventListener(k, () => { at = null; }); };
  x.t.addEventListener('pointerdown', e => { at = e.clientX; acc = 0; x.t.setPointerCapture(e.pointerId); });
  x.t.addEventListener('pointermove', e => { if (at === null) return; acc += e.clientX - at; at = e.clientX; while (Math.abs(acc) >= 4) { const d = Math.sign(acc); acc -= d * 4; turnTone(d > 0 ? 'ArrowUp' : 'ArrowDown'); } });
  end(x.t);
  const line = x.vo.querySelector('i'), set = e => { const r = line.getBoundingClientRect(), n = Math.round(clampv((e.clientX - r.x) / r.width, 0, 1) * 100 - vol(x.i)); for (let k = Math.abs(n); k > 0; k--) tap(n > 0 ? 'Equal' : 'Minus'); };
  x.vo.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; go(x.i); at = 1; x.vo.setPointerCapture(e.pointerId); set(e); });
  x.vo.addEventListener('pointermove', e => { if (at !== null) set(e); });
  end(x.vo);
}
/* the number itself can be dragged, up or to the right for more */
const SAYS = $('#jr-say'), BPM = $('#jr-t b'), ROOTB = $('#jr-y b'), MODE = $('.jr-m');
for (const [n, less, more, px] of [[BPM, 'slower', 'faster', 3], [ROOTB, 'lower', 'higher', 14]]) {
  let at = null, acc = 0;
  n.addEventListener('pointerdown', e => { at = e.clientX - e.clientY; acc = 0; n.setPointerCapture(e.pointerId); });
  n.addEventListener('pointermove', e => { if (at === null) return; const v = e.clientX - e.clientY; acc += v - at; at = v; while (Math.abs(acc) >= px) { const d = Math.sign(acc); acc -= d * px; TURN[d > 0 ? more : less](); } });
  for (const k of ['pointerup', 'pointercancel']) n.addEventListener(k, () => { at = null; });
}
const sayIn = (n, v) => { if (n._v !== v) { n._v = v; n.textContent = v; } };
const tone = i => { const p = S.presets[i], k = isKit(p), f = k ? p.fx && p.fx[0] : p.flt && p.flt[0]; if (isAudioCh(i)) return null; if (!f || !f.typ) return k && f ? 1 : null;
  return clampv(k ? XTYPES[f.typ] === 'filt' ? f.p1 : 1 : Math.log(f.frq / 40) / Math.log(18000 / 40), 0, 1); };
/* ↑↓ is the dial the channel was last turned on. Here that is its tone, and it still is over there.
   A kit has no filter of its own and gets one, wide open, the first time it is asked for */
function turnTone(c, big) {
  const i = S.curPreset, p = S.presets[i]; if (isAudioCh(i)) { tap(c); return; } if (tone(i) === null) return;
  if (isKit(p)) { kitTone(i); if (XTYPES[p.fx[0].typ] !== 'filt') return; LASTDIAL[i] = { id: 'fx', si: 0, key: 'p1' }; } else LASTDIAL[i] = { id: 'flt', si: 0, key: 'frq' };
  step(c, big); press(c);
}

/* ---- WHAT THE WORDS SAY ---- thirty times a second, and only what changed */
const was = new Map(), put = (n, k, v, f) => { const id = k + (n.id || n.className + n.parentNode.id); if (was.get(id) !== v) { was.set(id, v); f(n, v); } };
let letter = '', letterAt = -1e9, played = false, orbSay = '';
function struck(k) { letter = k.length === 1 ? k.toUpperCase() : ''; letterAt = performance.now(); played = true; boom(S.curPreset, 0.3); }
function words(now) {
  const cur = S.curPreset, uk = unkept();
  if (J.on && at === 0 && (S.layer !== 1 || S.mSel || !ALL.includes(S.curPreset))) { settle(); return; }
  if (!bank.includes(cur)) bank = cur <= 4 ? [1, 2, 3, 4] : cur <= 8 ? [5, 6, 7, 8] : [6, 7, 8, 9]; else if (cur <= 4 && bank[0] > 1) bank = [1, 2, 3, 4];
  box.forEach((b, n) => { b.i = bank[n]; sayIn(b.s, role(b.i)); sayIn(b.no, String(b.i)); sayIn(b.nk, String(b.i)); b.n.classList.toggle('mt', !S.presets[b.i]); });
  root.style.setProperty('--c', HUE[cur]);
  for (const b of box) {
    b.n.classList.toggle('on', b.i === cur);
    const f = Math.round(vol(b.i)) / 100; if (b.f !== f) { b.f = f; b.vu.style.transform = 'scaleX(' + f + ')'; b.vb.style.left = f * 100 + '%'; }
    if (b.i !== cur) continue;
    const v = tone(b.i); b.t.classList.toggle('no', v === null); b.x.classList.toggle('no', !has(b.i));
    if (v !== null && b.v !== v) { b.v = v; b.u.style.transform = 'scaleX(' + v + ')'; b.b.style.left = v * 100 + '%'; }
  }
  sayIn(BPM, String(Math.round(T.bpm))); sayIn(ROOTB, CFG.scaleOn ? ROOT() : 'All'); sayIn(MODE, CFG.scaleOn ? MODES[CFG.scale] || 'Scale' : 'No scale');
  const m = performance.now() < flashUntil && flashMsg ? (window.STUDIO && STUDIO.word ? STUDIO.word.flash(flashMsg) : '') : ''; if (m) sayIn(SAYS, m); SAYS.classList.toggle('up', !!m);
  $('#jr-u').classList.toggle('no', !UNDO.stack.length);
  const say = !T.playing && !uk ? '<b>Play</b><span>' + key('Space') + '</span>' : now - letterAt < 380 && letter ? '<b class="l">' + letter.replace(/[<&]/g, '') + '</b>'
    : uk ? '<b>Keep it</b><span>' + key('Tab') + '</span>' : !played ? '<b>Jam on</b><span>' + key('KeyA') + ' ' + key('KeyS') + ' ' + key('KeyD') + '</span>' : '';
  if (say !== orbSay) { orbSay = say; orb.innerHTML = say; orb.setAttribute('aria-label', uk ? 'Keep what you played' : T.playing ? 'Stop' : 'Play'); fit(); }
}

/* ---- THE PICTURE ---- */
let W = 0, H = 0, X = 0, Y = 0, R1 = 0, r0 = 0, dpr = 1;
function fit() { const l = orb.querySelector('b'); orb.style.width = orb.style.height = r0 * 1.7 + 'px'; if (l) l.style.fontSize = (l.className ? r0 * 1.05 : r0 * 0.36) + 'px'; }
function size() { W = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2); cv.width = W * dpr; cv.height = H * dpr; X = W / 2; Y = H / 2; R1 = Math.min(H * 0.43, W * 0.285); if (J.place) { const p = J.place(W, H); X = p.x; Y = p.y; R1 = p.r; orb.style.left = X + 'px'; orb.style.top = Y + 'px'; } r0 = R1 * 0.3; root.style.setProperty('--w', Math.round(clampv(W / 2 - R1 * 1.03 - clampv(W * 0.026, 20, 44) - 10, 186, 262)) + 'px'); fit(); }
addEventListener('resize', () => { size(); if (at > 0 && running) aim(); }); size();
const flood = { c: HUE[S.curPreset], old: HUE[S.curPreset], at: -1e9 }, wt = Object.fromEntries(ALL.map(i => [i, 1])), lv = {}, waves = [], shake = {};
function boom(i, p) { waves.push({ i, p, at: performance.now() }); if (waves.length > 14) waves.shift(); if (p > 0.5) shake[i] = performance.now(); }
const buf = new Float32Array(512), edge = new Float32Array(128);
/* where the disc is turned to: the beat while it plays; stopped, it runs down like a record and idles */
let turn = 0, off = 0, spin = 0, ran = false, lastPos = 0;
const seenAt = {};
const mix = (a, b, k) => a + (b - a) * k;
function frame(t) {
  const goal = J.on ? 0 : 1; if (at !== goal) { const d = frame.t ? Math.min(50, t - frame.t) / (calm.matches ? 1 : J.ms || 1050) : 0; at = goal > at ? Math.min(1, at + d) : Math.max(0, at - d);
    if (at === goal) { gone(); for (const b of box) { b.s.style.transform = ''; b.s.style.color = ''; } root.style.opacity = ''; if (J.on) root.classList.remove('bye'); if (window.STUDIO) STUDIO.away = J.on; if (!J.on) { root.style.display = 'none'; running = false; frame.t = 0; return; } } }
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (t - (frame.t || t)) / 1000); frame.t = t; J.frames = (J.frames || 0) + 1;
  if (t - (frame.w || 0) > 33) { frame.w = t; try { words(t); } catch (e) { if (!frame.e) { frame.e = 1; console.error('junior', e); } } }
  if (!J.on && at < 0.08) aim();        // the full view writes its names in its first frames
  const cur = ALL.includes(S.curPreset) ? S.curPreset : 1, pos = posNow();
  let cyc = 8; for (const i of ALL) if (has(i)) cyc = Math.max(cyc, Math.min(16, lane(i).len));
  if (T.playing) { if (!ran) { off = mod(turn - pos + cyc / 2, cyc) - cyc / 2; lastPos = pos; } off *= Math.exp(-dt / 0.18); turn = pos + off; spin = T.bpm / 60; }
  else { spin += (0.18 - spin) * (1 - Math.exp(-dt / 0.5)); turn += spin * dt * (calm.matches ? 0 : 1); }
  ran = T.playing;
  /* how loud each one is, falling by time and not by frame */
  for (const i of [0, ...ALL]) { const an = i ? engine.buses[i] && engine.buses[i].an : engine.mAn; let m = 0;
    if (an) { an.getFloatTimeDomainData(buf); for (let k = 0; k < buf.length; k++) { const a = Math.abs(buf[k]); if (a > m) m = a; } }
    lv[i] = Math.max(m, (lv[i] || 0) * Math.exp(-dt / 0.16)); }
  const loud = Math.sqrt(Math.min(1, lv[0]));
  for (const b of box) { const w = Math.round(88 + (calm.matches ? 0 : Math.min(1, Math.sqrt(lv[b.i]) * 1.5) * 40)); if (b.wd !== w && !(at > 0)) { b.wd = w; b.w.style.fontVariationSettings = "'wdth' " + w; }
    const m = Math.round(Math.min(1, Math.sqrt(lv[b.i]) * 1.1) * 60) / 60; if (b.m !== m) { b.m = m; b.vm.style.transform = 'scaleX(' + m + ')'; } }

  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  /* on the way across, all of this is somewhere between the middle and the Loop ring */
  const k = at < 0.5 ? 4 * at * at * at : 1 - Math.pow(-2 * at + 2, 3) / 2, R = mix(R1, ring ? ring.r : R1, k), r0 = R * 0.3, cx = mix(X, ring ? ring.x : 0, k), cy = mix(Y, ring ? ring.y : 0, k), far = Math.hypot(Math.max(X, W - X), Math.max(Y, H - Y)), bye = J.on && at === 0 ? 0 : 1;
  if (at > 0) {
    root.style.opacity = at > 0.86 ? (1 - at) / 0.14 : 1; g.clearRect(0, 0, W, H); flood.c = HUE[cur];
    g.fillStyle = HUE[cur]; g.beginPath(); g.arc(cx, cy, mix(far + 4, R, k), 0, TAU); g.fill();
    for (const b of box) if (b.fly) { b.s.style.transform = `translate(${b.fly.dx * k}px,${b.fly.dy * k}px) scale(${mix(1, b.fly.k, k)})`; b.s.style.color = at > 0.12 ? (window.STUDIO && STUDIO.HUE || HUE)[b.i] : ''; }
  } else {
    /* the colour floods out from under the disc */
    if (flood.c !== HUE[cur]) { flood.old = flood.c; flood.c = HUE[cur]; flood.at = t; }
    const f = calm.matches ? 1 : Math.min(1, (t - flood.at) / 520), fe = 1 - Math.pow(1 - f, 3);
    g.fillStyle = f < 1 ? flood.old : flood.c; g.fillRect(0, 0, W, H);
    if (f < 1) { g.fillStyle = flood.c; g.beginPath(); g.arc(cx, cy, R * 0.9 + (far - R * 0.9) * fe, 0, TAU); g.fill(); }
  }
  /* what was just hit goes out as a ring of ink */
  for (const w of waves) { const a = (t - w.at) / 750; if (a >= 1 || a < 0) continue; g.strokeStyle = INK; g.globalAlpha = (1 - a) * (0.25 + w.p * 0.6); g.lineWidth = (1 - a) * (3 + w.p * 26); g.beginPath(); g.arc(cx, cy, R * (1 + a * (0.12 + w.p * 0.5)), 0, TAU); g.stroke(); }
  g.globalAlpha = 1;

  /* THE DISC: its edge is the sound itself */
  if (engine.mAn) engine.mAn.getFloatTimeDomainData(buf);
  g.fillStyle = INK; g.beginPath(); const E = edge.length, pt = [];
  for (let k = 0; k < E; k++) { const m = k < E / 2 ? k : E - k, v = (buf[m * 6] + buf[m * 6 + 2] + buf[m * 6 + 4]) / 3 * Math.min(1, m / 6); edge[k] += (v - edge[k]) * (1 - Math.exp(-dt / 0.035)); const r = R * (1 + loud * 0.018 + (calm.matches ? 0 : edge[k] * 0.16)), a = k / E * TAU + Math.PI / 2; pt.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  for (let k = 0; k < E; k++) { const a = pt[k], b = pt[(k + 1) % E], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; k ? g.quadraticCurveTo(a[0], a[1], mx, my) : g.moveTo(mx, my); }
  const a0 = pt[0], a1 = pt[1]; g.quadraticCurveTo(a0[0], a0[1], (a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2); g.fill();

  /* the four bands: the one you are on opens up */
  const rows = ALL.filter(i => bank.includes(i) || has(i)); let sum = 0; for (const i of rows) { wt[i] += ((i === cur ? 3.4 : 1) - wt[i]) * (1 - Math.exp(-dt / 0.09)); sum += wt[i]; }
  const inR = r0 * 1.12, outR = R * 0.955, ang = b => -Math.PI / 2 + (b - turn) / cyc * TAU; let r = outR;
  g.lineCap = 'round';
  for (let b = 0; b < cyc; b++) { const a = ang(b), c = Math.cos(a), s = Math.sin(a), big = b % 4 === 0; g.strokeStyle = big ? '#FFFFFF2E' : '#FFFFFF12'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx + c * inR, cy + s * inR); g.lineTo(cx + c * outR, cy + s * outR); g.stroke(); }
  for (const i of rows) {
    const h = (outR - inR) * wt[i] / sum, hi = r - h * 0.09, lo = r - h * 0.91, l = lane(i), me = i === cur; r -= h;
    g.lineCap = 'butt'; g.strokeStyle = me ? HUE[i] + '1C' : '#FFFFFF0B'; g.lineWidth = hi - lo; g.beginPath(); g.arc(cx, cy, (hi + lo) / 2, 0, TAU); g.stroke(); g.lineCap = 'round';
    const uk = me && UK && UK.notes, all = l.events.map(e => heardMidi(i, e.midi)).concat(uk ? uk.map(e => heardMidi(i, e.midi)) : []);
    if (!all.length) continue;
    let a = Math.min(...all), z = Math.max(...all); if (z - a < 4) { const m = (a + z) / 2; a = m - 2; z = m + 2; }
    const row = (hi - lo) / (z - a + 1), th = Math.min((hi - lo) * 0.5, Math.max(me ? 11 : 6, Math.min(row * 0.86, (hi - lo) * 0.3))), len = l.len, sh = shake[i] ? Math.max(0, 1 - (t - shake[i]) / 480) : 0;
    const draw = (e, L, ghost) => {
      const m = heardMidi(i, e.midi), wob = sh ? Math.sin(e.t * 9 + t / 38) * sh * sh * (hi - lo) * 0.3 : 0, rr = clampv(lo + (m - a + 0.5) * row, lo + th / 2, hi - th / 2) + wob;
      const since = T.playing ? mod(pos - e.t, L) : 99, d = Math.max(0.012, Math.min(e.dur || 0.25, L) / cyc * TAU - th / rr), ring = since < (e.dur || 0.25), glow = ring ? 1 : Math.max(0, 1 - (since - (e.dur || 0.25)) / 1.1);
      for (let k = 0; k * L < cyc - 1e-6; k++) { const s = ang(e.t + k * L) + th / rr / 2, near = mod(s + Math.PI / 2, TAU), live = near > TAU * 0.5 || near < 0.02, y = live ? glow : 0;
        if (ghost) { g.strokeStyle = '#FFFFFF'; g.lineWidth = th; g.beginPath(); g.arc(cx, cy, rr, s, s + d); g.stroke(); g.strokeStyle = INK; g.lineWidth = Math.max(1, th - 4); g.beginPath(); g.arc(cx, cy, rr, s, s + d); g.stroke(); continue; }
        if (y > 0.02) { g.globalAlpha = y * 0.3; g.strokeStyle = HUE[i]; g.lineWidth = th * (1.5 + y * 1.6); g.beginPath(); g.arc(cx, cy, rr, s, s + d); g.stroke(); }
        g.globalAlpha = me ? 0.6 + 0.4 * Math.max(y, e.vel ?? 0.9) : 0.55 + 0.45 * Math.max(y, (e.vel ?? 0.9) * 0.7); g.strokeStyle = ring && live ? '#FFFFFF' : HUE[i]; g.lineWidth = th * (1 + y * 0.22); g.beginPath(); g.arc(cx, cy, rr, s, s + d); g.stroke(); }
      g.globalAlpha = 1;
    };
    for (const e of l.events) if (e.t >= 0 && e.t < len) { draw(e, len);
      if (me && T.playing && pos > lastPos && mod(pos - e.t, len) < mod(lastPos - e.t, len) && pos - lastPos < 1) boom(i, 0.12); }
    if (uk) for (const e of uk) draw(e, UK.L, true);
  }
  lastPos = pos;
  /* the needle */
  g.globalAlpha = 1 - k; g.strokeStyle = '#FFFFFF'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy - inR); g.lineTo(cx, cy - outR); g.stroke(); g.globalAlpha = 1;
  /* the middle breathes with the sound you are on */
  const kk = r0 * (0.93 + Math.min(1, Math.sqrt(lv[cur] || 0)) * 0.13 + (t - letterAt < 160 ? 0.06 : 0));
  g.fillStyle = UK && t - letterAt > 380 ? '#FFFFFF' : HUE[cur]; g.beginPath(); g.arc(cx, cy, kk, 0, TAU); g.fill();
}
askLayout();
if (J.on) { words(performance.now()); running = true; requestAnimationFrame(frame); 
  /* the full view draws under here until it has drawn everything once: the first time costs 0.4 s, and
     that must not be in the middle of a song */
  const born = performance.now();       // the engine drops its library cache 2.5 s in: be past that
  (function away() { if (document.getElementById('sv-loop-b') && STUDIO.frames > 90 && performance.now() - born > 4000) { if (J.on && at === 0) STUDIO.away = true; } else setTimeout(away, 100); })(); }
/* for ui/touch.js, which lays this view out for fingers and plays it through the same road */
J.kit = { send, tap, go, newSound, newNotes, empty, turnTone, tone, role, HUE, has, struck, vol, tempo, toKey, toScale, MODES, ROOT, size, lv, major };
J.state = () => ({ uk: UK ? UK.n : 0, tone: tone(S.curPreset), orb: orb.innerText.replace(/\s+/g, ' '), bg: flood.c });
})();
