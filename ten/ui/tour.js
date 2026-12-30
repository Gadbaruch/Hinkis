"use strict";
/* =====================================================================
   TEN · Studio — THE TOUR.

   Gad, 2026-12-29: "make an onboarding path that can be accessed from one button…
   offer to walk you through on first visit", then: "the first popup is too text
   heavy… highlight more strongly, show the text of what to do bigger, less words…
   make it for younger people".

   and after playing that one: a new set first, make a few channels, sounds and the four
   engines, the dice on their own, loop length, the inside of a sound, every key has a key.

     HELLO     one line and a row of keys that really play. By itself on the first
               visit only; after that it is the Tour button's
     ROOM      only when there is music in the way: save it, then the starting set
               (sets/start.js, built by tools/start_set.js). 5, 7 and 8 are empty in it
     STEPS     five chapters. One key at a time, drawn huge, everything else dimmed. A
               step passes when the ENGINE shows it happened, whatever road you took
     THE END   everything has a key, and three ways to find it

   ONE RULE FOR THE WORDS: the title is the thing to do, five words at most, and there
   is one short line under it or none. A step that needs more is two steps.
   It never presses a key for you and never blocks one, but for esc on the desk, which
   asks about leaving instead of opening Settings. On the cards return and esc are
   the card's. ui/start.js stays silent meanwhile. Kept in localStorage 'ten-tour'.
   ===================================================================== */
(function(){
const ST = window.STUDIO, $ = id => document.getElementById(id), KEY = 'ten-tour', HUE = ST.HUE;
const is = f => { try { return f(); } catch (_) { return null; } };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lane = pi => ((S.patterns[S.editPat] || {}).lanes || [])[pi], nameOf = i => esc(ST.word.name((S.presets[i] || {}).name) || 'channel ' + i);
const sum = pi => { const l = lane(pi); return l ? l.events.length + '|' + l.events.reduce((a, e) => a + e.t + (e.midi || 0) / 1000, 0) : ''; };
const full = () => CHANS().filter(i => i && lane(i) && lane(i).events.length);
const plays = i => i && S.presets[i] && !isAudioCh(i);
const dialNow = () => { const d = is(deskDial); return d ? S.curPreset + d.id + d.lbl + '=' + d.val : ''; };
const muted = i => !!(lane(i) && lane(i).mute), col = () => '#gc' + S.curPreset;

const eng = i => { const e = engineOf(S.presets[i]); return e === 'gran' ? 'audio' : e; }, cur = () => S.layer >= 2 ? S.editSnd : S.curPreset;
const spare = want => { const ok = i => plays(i) && !(lane(i) && lane(i).events.length); return want.find(i => i !== cur() && ok(i)) || [9, 8, 7, 6, 5, 4, 3, 2, 1].find(i => i !== cur() && ok(i)) || want.find(i => i !== cur()); };      // an empty one: practice notes must not land on a real part
const listed = () => !!HOLD.i, home = f => (...a) => S.layer >= 2 ? ['esc'] : listed() ? ['esc'] : f(...a), homeK = f => (...a) => S.layer >= 2 || listed() ? ['Escape'] : f(...a);
/* a counter for anything that can be read: one up each time it reads differently */
const turns = (m, k, v) => { if (m[k] !== undefined && v != null && m[k] !== v) m.n++; if (v != null) m[k] = v; };
const BOARD = '#st-keys .sk-board';
const ENG = [['synth', 'Synth', 'Built from waves'], ['kit', 'Kit', 'A drum on every key'], ['proc', 'Procedural', 'Acts like a real instrument'], ['audio', 'Audio', 'Any recording']];
const ROLLS = [['notes', ['/'], ['Slash'], 'Roll the dice', 'They write a part for you', 'The notes'], ['sound', ['`', '+', '/'], ['Backquote', 'Slash'], 'Roll the whole sound', 'Hold `, tap /', 'The sound'],
  ['slot', ['⌥', '+', '/'], ['AltLeft', 'Slash'], 'Roll one part of it', 'Hold ⌥, tap /', 'One part'], ['dial', ['⌘', '+', '/'], ['MetaLeft', 'Slash'], 'Roll one dial', 'Hold ⌘, tap /', 'One dial']];
const roll = m => ROLLS.find(r => !m[r[0]]) || ROLLS[3];
const grab = (want, s) => ({ open: m => { m.to = spare(want); }, big: home(m => [m.to]), keys: homeK(m => ['Digit' + m.to]), see: m => ['#gc' + m.to], t: m => S.layer >= 2 || listed() ? 'Back to the music' : 'Grab ' + nameOf(m.to), s: () => S.layer >= 2 || listed() ? '' : s, ok: m => S.curPreset === m.to && !S.mSel && S.layer === 1 && !listed() });
const kept = m => { const ch = S.curPreset, s = sum(ch); if (m.ch !== ch) { m.ch = ch; m.s = s; } return m.s !== s; };
const letters = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ'];

/* c: the chapter it opens. big: the caps drawn on the card, '+' between two held together.
   keys: the ones lit on the board; board: the whole of it. see: what else stays bright.
   of: how many it takes, counted in m.n. more: what stands under the words. key(e, m)
   and dice(aim, m) hear about presses. `m` is the step's own memory, new each time it
   opens; ok() says it is done */
const STEPS = [
  { c: 'Make', yes: 'Nice!', skip: () => T.playing, big: () => ['space'], keys: () => ['Space'], see: () => ['#st-play'], t: () => 'Start the beat', ok: () => T.playing },
  { yes: 'Yes!', ...grab([5], 'Every number is a sound') },
  { yes: 'Sounds good!', of: 5, board: true, big: () => ['any letter'], see: () => [col()], t: () => 'Jam along', s: () => CFG.scaleOn ? 'They all fit' : '', key: (e, m) => { if (!e.metaKey && !e.ctrlKey && /^Key[A-Z]$/.test(e.code)) m.n++; }, ok: m => m.n >= 5 },
  { yes: 'Kept!', big: () => ST.unkept() ? ['tab'] : ['any letter'], board: () => !ST.unkept(), keys: () => ST.unkept() ? ['Tab'] : [], see: () => [col()], t: () => ST.unkept() ? 'Keep it' : 'Play a bit first', s: () => ST.unkept() ? 'TEN was listening all along' : 'then tab', ok: kept },
  { yes: 'Looping!', of: 2, big: m => ['tab', '+', m.n ? '↓' : '↑'], keys: () => ['Tab', 'ArrowUD'], see: () => [col()], t: m => m.n ? 'And short again' : 'Make the loop longer', s: m => 'Hold tab, tap ' + (m.n ? '↓' : '↑'), ok: m => { const l = lane(S.curPreset); turns(m, 'len', l && l.len); return m.n >= 2; } },
  { yes: 'Yes!', ...grab([8], 'One more') },
  { yes: 'That’s a band!', big: () => ST.unkept() ? ['tab'] : ['any letter'], board: () => !ST.unkept(), keys: () => ST.unkept() ? ['Tab'] : [], see: () => [col()], t: () => ST.unkept() ? 'Keep it' : 'Play something on top', s: () => ST.unkept() ? 'or play on, and tap it when you like it' : 'then tab', ok: kept },

  { c: 'Sounds', yes: 'So many!', big: () => ['`'], keys: () => ['Backquote'], see: () => ['#st-strip'], t: () => 'Open the sounds', s: () => 'One quick tap. It’s above tab', ok: () => listed() && HOLD.iStay },
  { yes: 'Ooh.', of: 3, big: () => listed() ? ['↑', '↓'] : ['`'], keys: () => listed() ? ['ArrowUD'] : ['Backquote'], see: () => ['#st-strip', '#ss-brw', BOARD, col()], t: () => listed() ? 'Try a few' : 'Open the sounds', s: () => listed() ? 'Play a letter to hear it' : 'One quick tap', ok: m => { turns(m, 'p', S.presets[cur()].name); return m.n >= 3; } },
  { yes: 'All four!', open: m => { m.seen = new Set(); }, big: () => listed() ? ['.'] : ['`'], keys: () => listed() ? ['Period'] : ['Backquote'], see: () => ['#st-strip', '#ss-brw', BOARD, col()], t: m => !listed() ? 'Open the sounds' : m.seen.size > 3 ? 'Back round to Synth' : 'Four kinds of sound', s: m => !listed() ? 'One quick tap' : m.seen.size > 3 ? 'Once more' : 'Tap . and play a letter',
    more: m => `<div class="tr-four">${ENG.map(([k, n, d]) => `<div class="${k === eng(cur()) ? 'now' : m.seen.has(k) ? 'did' : ''}"><b>${n}</b><span>${d}</span></div>`).join('')}</div>`, ok: m => { m.seen.add(eng(cur())); return m.seen.size > 3 && eng(cur()) === 'synth'; } },

  { c: 'Inside', yes: 'You’re in!', big: () => ['return'], keys: () => ['Enter'], see: () => ['#st-strip'], t: () => listed() ? 'Pick this one' : 'Look inside', s: () => listed() ? '' : 'Every sound is a row of parts', ok: () => S.layer >= 2 && !listed() && !S.mSel },
  { yes: 'Easy!', of: 3, big: () => S.layer < 2 ? ['return'] : ['⌥', '+', '→'], keys: () => S.layer < 2 ? ['Enter'] : ['AltLeft', 'ArrowRight'], see: () => ['#st-strip'], t: () => 'Walk along the parts', s: () => S.layer < 2 ? '' : 'Hold ⌥, tap →', ok: m => { turns(m, 'p', S.layer < 2 ? null : S.curMod + '.' + S.curSlot); return m.n >= 3; } },
  { yes: 'Your sound now!', of: 4, big: m => S.layer < 2 ? ['return'] : m.n < 1 ? ['←', '→'] : ['↑', '↓'], keys: m => S.layer < 2 ? ['Enter'] : m.n < 1 ? ['ArrowLeft', 'ArrowRight'] : ['ArrowUD'], see: () => ['#st-strip'], t: m => m.n < 1 ? 'Pick a dial' : 'Turn it', s: m => { const d = is(dialIn); return d ? 'You are on ' + esc(d.w) : ''; },
    ok: m => { const d = is(dialIn); if (!d) return false; if (!m.n) turns(m, 'k', d.k); else { if (m.k2 !== d.k) { m.k2 = d.k; m.v = d.v; } turns(m, 'v', d.v); } return m.n >= 4; } },

  { c: 'Dice', yes: 'Yes!', ...grab([7], 'It’s empty. Let’s fix that') },
  { yes: 'Lucky you!', dots: m => ROLLS.map(r => !!m[r[0]]), big: m => roll(m)[1], keys: m => roll(m)[2], see: () => S.layer >= 2 || listed() ? ['#st-strip', col()] : [col()], t: m => roll(m)[3], s: m => roll(m)[4],
    more: m => `<div class="tr-four dice">${ROLLS.map(r => `<div class="${m[r[0]] ? 'did' : r === roll(m) ? 'now' : ''}"><b>${r[5]}</b></div>`).join('')}</div>`, dice: (a, m) => { m[a] = 1; }, ok: m => ROLLS.every(r => m[r[0]]) },

  { c: 'Live', yes: 'What a drop!', of: 2, open: m => { m.to = full()[0] || 1; m.w = muted(m.to); }, big: home(m => ['⇧', '+', m.to]), keys: homeK(m => ['ShiftLeft', 'Digit' + m.to]), see: m => ['#gc' + m.to], t: m => S.layer >= 2 || listed() ? 'Back to the music' : m.n ? 'Now bring it back' : 'Drop the ' + nameOf(m.to), s: m => S.layer >= 2 || listed() ? '' : m.n ? 'Same keys' : 'Hold ⇧, tap ' + m.to, ok: m => { const w = muted(m.to); if (w !== m.w) { m.w = w; m.n++; } return m.n >= 2; } },
  { yes: 'You’re live!', big: () => S.mSel ? ['A'] : ['0'], keys: () => S.mSel ? letters : ['Digit0'], see: () => ['#gc0'], t: () => S.mSel ? 'Hold it down!' : 'Take the whole mix', s: () => S.mSel ? 'Every letter is a different effect' : '', ok: () => S.mSel && Object.values(djHeld).some(Boolean) }
];
const CHAP = STEPS.map((s, i) => s.c ? { c: s.c, i } : null).filter(Boolean);
const chapOf = n => CHAP.reduce((a, c) => c.i <= n ? c : a, CHAP[0]);
/* the dial under the cursor in an open sound: which, its name, what it reads */
const dialIn = () => { const P = S.layer >= 2 && partHere(); if (!P) return null; const sp = P.specs[S[P.cur] | 0]; return sp && { k: S.curMod + '.' + S.curSlot + '.' + sp.lbl, w: ST.word.param(sp.lbl, P.M.id), v: String(dialVal(sp)) }; };
const live = () => mode === 'step' && !doneAt ? STEPS[at] : null;
addEventListener('keydown', e => { const s = live(); if (!s || e.repeat) return; if (s.key) s.key(e, mem);
  if (s.dice && e.code === 'Slash') s.dice(e.metaKey ? 'dial' : e.altKey ? 'slot' : HOLD.i ? 'sound' : 'notes', mem); }, true);
addEventListener('click', e => { const s = live(); if (s && s.dice && e.target.closest('#st-dice .dz-t,#st-dice .dz-chip')) { const a = document.querySelector('.dz-a.on,.dz-a.picked'); s.dice(((document.querySelector('.dz-a.picked') || a || {}).dataset || {}).aim || 'notes', mem); } }, true);

const el = document.createElement('section'); el.id = 'st-tour'; el.setAttribute('aria-live', 'polite');
const dim = document.createElement('div'); dim.id = 'st-dim'; dim.setAttribute('aria-hidden', 'true'); document.body.append(dim, el);
const nav = document.createElement('button'); nav.type = 'button'; nav.id = 'st-nav-tour'; nav.textContent = 'Tour'; $('st-help').appendChild(nav);
let mode = '', at = 0, mem = { n: 0 }, doneAt = 0, html = '', lit = '', litAt = 0, down = null;
const keep = v => { try { localStorage[KEY] = v; } catch (_) {} };
const btn = (a, k, t, main) => `<button type="button" data-a="${a}"${main ? ' class="main"' : ''}>${t}<kbd>${k}</kbd></button>`;
const PLAY = 'ASDFGHJK';
const HELLO = () => `<div class="tr-card" role="dialog" aria-labelledby="tr-h">
  <div class="tr-keys">${[...PLAY].map((c, i) => `<b data-k="Key${c}" style="--hue:${HUE[i + 1]};--i:${i}">${c}</b>`).join('')}</div>
  <h1 id="tr-h">Your keyboard is a music studio</h1>
  <p>Loop it. Jam on it. Play it live.</p>
  <footer>${btn('go', 'return', 'Show me', true)}${btn('shut', 'esc', 'Just let me play')}</footer></div>`;
const END = () => `<div class="tr-card" role="dialog" aria-labelledby="tr-h">
  <div class="tr-pop" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<u style="--hue:${HUE[i % 9 + 1]};--a:${i * 137.5 % 360}deg;--d:${150 + i * 53 % 190}px"></u>`).join('')}</div>
  <h1 id="tr-h">Everything has a key</h1>
  <p>Really everything. You never need the mouse.</p>
  <ul><li><kbd>⌘ F</kbd>find any trick and its key</li><li><kbd>⇧</kbd><kbd>⌥</kbd><kbd>⌘</kbd>hold one: the keyboard shows what it does</li><li><kbd>⌘ Z</kbd>undo. Try anything</li></ul>
  <footer>${btn('shut', 'return', 'Keep jamming', true)}${btn('find', '⌘ F', 'See every trick')}</footer></div>`;
/* there is music in the way. `stuck`: the browser had no room for it */
const ROOM = () => `<div class="tr-card" role="dialog" aria-labelledby="tr-h">
  <h1 id="tr-h">${stuck ? 'No room to save here' : 'Let’s start fresh'}</h1>
  <p>${stuck ? 'Keep your music in a file instead.' : 'Save your music first?'}</p>
  <footer>${stuck ? btn('file', 'return', 'Save a file and start', true) : btn('save', 'return', 'Save it and start', true)}${btn('fresh', 'N', 'Start without saving')}${canStay() ? btn('stay', 'K', 'Keep playing this set') : ''}${btn('shut', 'esc', 'Not now')}</footer></div>`;

function show(m) {
  mode = m; html = ''; lit = ''; ST.touring = !!m; ST.next = null; dim.className = ''; dim.innerHTML = '';
  el.className = m ? (m === 'hi' || m === 'end' || m === 'room' ? 'big' : 'small') : ''; nav.className = m ? 'on' : ''; el.style.cssText = '';
  el.innerHTML = m === 'hi' ? HELLO() : m === 'end' ? END() : m === 'room' ? ROOM() : ''; ST.moved();
}
function step(n) {
  while (STEPS[n] && STEPS[n].skip && is(STEPS[n].skip)) n++;
  if (n >= STEPS.length) { ST.firstSteps(false); keep('done'); show('end'); return; }
  at = n; mem = { n: 0 }; doneAt = 0; is(() => STEPS[n].open && STEPS[n].open(mem)); show('step');
}
/* ---- ROOM FOR IT: the tour is played on the starting set. Somebody's music is saved, or
   left alone, before that opens; one step of undo and the snapshots have it either way ---- */
let stuck = false, wait = null;
const getSet = () => wait || (wait = new Promise(ok => { if (window.TENSTART) return ok(true); const s = document.createElement('script'); s.src = 'sets/start.js'; s.onload = () => ok(!!window.TENSTART); s.onerror = () => { wait = null; ok(false); }; document.body.appendChild(s); }));
const music = () => !ST.fresh && (noteCount() > 0 || CHANS().some(i => i && isAudioCh(i) && engine.audBuf[i]));
const canStay = () => CHANS().filter(i => plays(i) && !(lane(i) && lane(i).events.length)).length >= 3;
async function begin() { keep('seen'); if (ST.find) ST.find(false); await ST.goTo('desk'); stuck = false; if (music()) show('room'); else play(true); }
async function play(fresh) {
  show(''); ST.touring = true;
  if (fresh && await getSet()) { if (T.playing) ST.tap('Space', { key: ' ' }); openStart(window.TENSTART); ST.fresh = false; }
  await ST.goTo('desk'); step(0);
}
async function room(a) {
  if (a === 'save') { const all = sessAll(), free = Array.from({ length: 10 }, (_, i) => i).find(i => !all[i]), to = S.setSlot != null && S.setSlot >= 0 ? S.setSlot : free;
    if (to === undefined || saveToSlot(to) === false || /WITHOUT/.test(flashMsg)) { stuck = true; show('room'); return; } }
  if (a === 'file') { await exportSet(); if (!/^▼/.test(flashMsg)) return; }      // cancelled: still here, nothing lost
  play(a !== 'stay');
}
function shut() { const end = mode === 'end'; if (mode === 'hi') keep('seen'); show(''); if (end && S.mSel) ST.goTo('desk'); }
const act = a => { if (a === 'go') begin(); else if (a === 'shut') shut(); else if (a === 'skip') step(at + 1); else if (a === 'find') { shut(); if (ST.find) ST.find(true); } else if (mode === 'room') room(a); };
ST.tour = on => { if (on === false) shut(); else show('hi'); if (on !== false) getSet(); };
ST.tourAt = () => ({ mode, at, of: STEPS.length, title: mode === 'step' ? String(is(() => STEPS[at].t(mem))) : '', n: mem.n, done: !!doneAt });
nav.addEventListener('click', () => mode ? shut() : ST.tour());
el.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
/* the hello's keys play: with the mouse too */
el.addEventListener('pointerdown', e => { const b = e.target.closest('[data-k]'); if (!b) return; e.preventDefault(); ST.keyDown(b.dataset.k, { key: b.textContent.toLowerCase() });
  const up = () => { ST.keyUp(b.dataset.k, { key: b.textContent.toLowerCase() }); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); }; addEventListener('pointerup', up); addEventListener('pointercancel', up); });

/* the keys the cards take. Everything else goes on to the instrument */
const busy = () => S.layer !== 1 || S.mSel || PICK || HOLD.opt || document.querySelector('#st-find.open,#st-pick.open,#st-pm.open');
const pop = (c, on) => { const b = mode === 'hi' && el.querySelector(`[data-k="${c}"]`); if (b) b.classList.toggle('on', on); return !!b; };
addEventListener('keydown', e => {
  if (!mode) return;
  const c = e.code, eat = a => { e.preventDefault(); e.stopImmediatePropagation(); if (e.repeat) return; down = c; if (a) act(a); };
  if (down === c && e.repeat) return eat();
  if (mode === 'room') { const a = { Enter: stuck ? 'file' : 'save', NumpadEnter: stuck ? 'file' : 'save', KeyN: 'fresh', KeyK: canStay() ? 'stay' : '', Escape: 'shut' }[c]; if (e.metaKey || /^(Meta|Shift|Alt|Control)/.test(c)) return; return eat(a); }
  if (mode === 'end' && c === 'KeyF' && e.metaKey) return eat('find');
  if (mode === 'hi' || mode === 'end') {
    if (c === 'Enter' || c === 'NumpadEnter') return eat(mode === 'hi' ? 'go' : 'shut');
    if (c === 'Escape') return eat('shut');
    if (/^(Meta|Shift|Alt|Control)/.test(c) || e.metaKey || e.ctrlKey) return;
    if (mode === 'end') { shut(); return; }                      // they are playing already
    if (!e.altKey && !e.shiftKey && pop(c, true)) return;        // these really play
    return eat();
  }
  if (mode === 'ask') { if (c === 'Escape') return eat('shut'); if (c === 'Enter') return eat('skip'); show('step'); return; }
  if (c === 'Escape' && !e.repeat && !busy()) { eat(); show('ask'); }
}, true);
addEventListener('keyup', e => { pop(e.code, false); if (down && e.code === down) { down = null; e.preventDefault(); e.stopImmediatePropagation(); } }, true);

/* THE SPOTLIGHT: a dark sheet with a hole over each thing that matters, and a beating
   ring round the keys to press. Measured when the set changes and twice a second */
function spot(keys, see, board) {
  const id = keys + '|' + see + board, now = performance.now(); if (id === lit && now - litAt < 500) return; litAt = now;
  const at4 = (q, k) => { const n = document.querySelector(q), b = n && n.getBoundingClientRect(); if (!b || b.width < 4) return null; const p = k ? 3 : 6; return { x: b.left - p, y: b.top - p, w: b.width + p * 2, h: b.height + p * 2, k }; };
  const H = [...see.map(q => at4(q, 0)), ...(board ? [at4('#st-keys .sk-board', 1)] : keys.map(c => at4('#sk-' + c, 1)))].filter(Boolean), W = innerWidth, V = innerHeight;
  const r = h => `x="${h.x}" y="${h.y}" width="${h.w}" height="${h.h}" rx="${h.k ? 11 : 16}"`;
  const out = `<svg width="${W}" height="${V}"><defs><mask id="tr-m"><rect width="${W}" height="${V}" fill="#fff"/>${H.map(h => `<rect ${r(h)} fill="#000"/>`).join('')}</mask></defs><rect class="sh" width="${W}" height="${V}" mask="url(#tr-m)"/>${H.filter(h => h.k).map(h => `<rect class="rg" ${r(h)}/>`).join('')}</svg>`;
  lit = id; if (dim._h !== out || !dim.firstChild) { dim._h = out; dim.innerHTML = out; } dim.className = 'on';
}
/* the step's card stands on the bottom of the pictures, clear of the lanes and the keys */
ST.measures.push(r => { if (el.className !== 'small') return; const b = r($('st-side')), w = Math.max(320, b.w);
  if (b.w < 50) { const g = r($('gc' + S.curPreset) || $('st-grid')), t = r($('st-grid')); el.style.cssText = `left:${S.curPreset > 5 ? Math.max(8, g.x - w - 14) : innerWidth - w - 8}px;width:${w}px;top:${t.y + 8}px`; litAt = 0; return; }      /* a narrow window has no pictures to stand on: beside the channel, then */
  el.style.cssText = `left:${Math.min(b.x, innerWidth - w - 8)}px;width:${w}px;bottom:${Math.max(8, innerHeight - b.y - b.h)}px`; litAt = 0; });
ST.texts.push(() => {                                            // last of the parts, so its keys are the ones ringed
  if (mode !== 'step' && mode !== 'ask') return;
  const s = STEPS[at], now = performance.now(), ask = mode === 'ask';
  if (!ask && !doneAt && is(() => s.ok(mem))) doneAt = now;
  if (doneAt && now - doneAt > 1000) return step(at + 1);
  const whole = typeof s.board === 'function' ? !!is(s.board) : !!s.board, K = is(() => s.keys(mem)) || []; ST.next = doneAt || ask ? null : K;
  if (ask) { dim.className = ''; lit = ''; } else spot(doneAt ? [] : K, is(() => s.see(mem)) || [], !doneAt && whole);
  const caps = (is(() => s.big(mem)) || []).map(c => c === '+' ? '<i>+</i>' : `<kbd${String(c).length > 1 ? ' class="w"' : ''}>${esc(c)}</kbd>`).join('');
  const body = ask ? `<h2>Leave the tour?</h2><footer>${btn('shut', 'esc', 'Leave', true)}${btn('skip', 'return', 'Skip this one')}</footer>`
    : doneAt ? `<div class="tr-caps"><em>✓</em></div><h2>${s.yes || 'Nice!'}</h2><p>&nbsp;</p>`
    : `<div class="tr-caps">${caps}</div><h2>${is(() => s.t(mem)) || ''}</h2><p>${s.of ? `<span class="tr-n">${Array.from({ length: s.of }, (_, i) => `<u${i < mem.n ? ' class="did"' : ''}></u>`).join('')}</span>` : ''}${is(() => s.s && s.s(mem)) || '&nbsp;'}</p>${s.more ? is(() => s.more(mem)) || '' : ''}`;
  const h = `<div class="tr-card${doneAt ? ' did' : ''}"><div class="tr-bar"><b>${chapOf(at).c}</b><i>${STEPS.map((x, n) => `<u class="${x.c && n ? 'new ' : ''}${n < at || (n === at && doneAt) ? 'did' : n === at ? 'now' : ''}"></u>`).join('')}</i>${ask ? '' : '<button type="button" data-a="skip">skip</button><button type="button" data-a="shut">leave</button>'}</div>${body}</div>`;
  if (h !== html) { html = h; el.innerHTML = h; }
});

/* the first visit, once: offered until it is answered */
if (ST.fresh) ST.tour();
})();
