"use strict";
/* =====================================================================
   TEN · Studio — FIND, and the engine's own windows.

   FIND searches ui/features.js and everything the engine can list by itself
   (its scopes, settings, effects, performance pads). Resting on a line lights
   its keys on the drawn keyboard; clicking it takes you to the control; Do it
   presses the keys for you.

   THE ENGINE'S WINDOWS: save, open, go back and export each put the engine in a
   state where every key belongs to a chooser. The old face drew that chooser and
   this one did not, so ⌘S on a new set looked like a dead keyboard. Drawn here,
   and every button presses the key the engine is waiting for.
   ===================================================================== */
(function(){
const ST = window.STUDIO, $ = id => document.getElementById(id), W = ST.word, P = ST.printed;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pause = ms => new Promise(r => setTimeout(r, ms));
const FLAG = { MetaLeft: 'metaKey', MetaRight: 'metaKey', ShiftLeft: 'shiftKey', ShiftRight: 'shiftKey', ControlLeft: 'ctrlKey', AltLeft: 'altKey', AltRight: 'altKey' };
const SIDE = { MetaLeft: 'left ⌘', MetaRight: 'right ⌘', ShiftLeft: 'left ⇧', ShiftRight: 'right ⇧', ControlLeft: 'left ⌃', AltLeft: 'left ⌥', AltRight: 'right ⌥', Escape: 'esc', Backspace: '⌫', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Backquote: '`' };
const cap = c => SIDE[c] || (P(c).length === 1 ? P(c).toUpperCase() : P(c));
const caps = f => (f.k || []).map(c => `<kbd>${esc(cap(c))}</kbd>`).join('');
const ready = f => f.k && f.k.length;
/* press it: all but the last are held, the last is tapped */
ST.chord = k => { const fl = {}; for (const c of k.slice(0, -1)) { if (FLAG[c]) fl[FLAG[c]] = true; ST.keyDown(c, { ...fl, key: c.replace(/Left|Right/, '') }); }
  ST.tap(k[k.length - 1], { ...fl }); for (const c of k.slice(0, -1).reverse()) { if (FLAG[c]) delete fl[FLAG[c]]; ST.keyUp(c, { ...fl, key: c.replace(/Left|Right/, '') }); } };

/* ---- what the engine can list itself, so it is never out of date ---- */
function derived() {
  const out = [], SC = { arp: 'Arpeggiator', euc: 'Rhythm gate', delay: 'Delay', env: 'Envelopes', filter: 'Filter', lfo: 'LFO', keytrack: 'Follow the keys', mod: null, random: 'Chance', reverb: 'Reverb', grain: 'Grain', saturation: 'Saturation', phase: 'Chorus, flanger, phaser', comp: 'Compressor', quality: 'Lo‑fi', buffer: 'Repeat, reverse, stop', sound: 'Oscillators' };
  const TOO = { arp: 'arpeggio', euc: 'euclid euclidean', delay: 'echo dub', env: 'envelope adsr attack decay sustain release', filter: 'cutoff lowpass highpass muffled', lfo: 'wobble vibrato movement tremolo', reverb: 'room hall space', saturation: 'distortion overdrive warm drive', comp: 'sidechain side chain duck ducking pump pumping limiter clip glue louder', quality: 'bitcrusher crush', buffer: 'stutter', random: 'probability', lsh: 'eq equaliser equalizer bass', hsh: 'eq equaliser equalizer treble', peq: 'eq equaliser equalizer bell', filt: 'filter eq equaliser equalizer tone lowpass highpass formant vowel tilt', hmnz: 'human loose feel', rtc: 'roll repeat trap', chord: 'chords harmony triad', grv: 'swing shuffle', len: 'staccato short sustain long' };
  for (const c in OPTRACK) { const T = OPTRACK[c], n = SC[T.name]; if (n === null) continue; const ch = c === 'Slash';
    out.push({ id: 'sc-' + c, g: 'Parts of a sound', n: n || W.title(T.id, T.name, true), k: ch ? ['AltLeft', 'KeyM'] : ['AltLeft', c], hold: 1, t: ch ? 'then /' : T.nav ? 'then the arrows. ⌫ removes it' : 'then ↑↓', at: 'edit', sel: '.ss-rk-add', m: 'in the editor', s: T.name === 'comp' ? 'its type Duck is sidechain: it dips when another channel plays' : '', w: T.name + ' ' + T.id + ' effect ' + (TOO[T.name] || '') }); }
  /* and each kind of part the + offers, with the words people know it by */
  const seen = new Set(out.map(f => f.n).concat(['Comp', 'Saturate', 'Phase', 'Arp', 'Euclid', 'Envelope', 'Quality', 'Buffer', 'Repeats']));
  for (const [rid, what] of [['osc', 'an oscillator'], ['flt', 'a filter'], ['mod', 'a modulator'], ['fx', 'an effect'], ['ply', 'a play style']]) for (const [n, does, o] of ST.addable(rid)) { if (seen.has(n)) continue;
    out.push({ id: 'add-' + rid + '-' + o, g: 'Parts you can add', n, s: what + (does ? ': ' + does : ''), at: 'edit', sel: '.ss-rk-add[data-r="' + rid + '"]', m: 'the + by its group', w: 'add ' + (TOO[o] || '') }); }
  for (const x of setVis()) if (x.g !== 'Look') out.push({ id: 'set-' + x.n, g: 'Settings', n: W.set(x.n), s: W.setSay(x.n) || '', at: 'set', sel: '#pg-sr' + SETTINGS.indexOf(x), m: 'Settings', w: x.n });
  for (const c in DJCODE) { const n = djName(DJCODE[c]); if (n && n !== 'off') out.push({ id: 'dj-' + c, g: 'Master', n: 'Pad: ' + W.pad(n), k: [c], hold: 1, t: 'after 0', at: 'page', sel: '#pg-pads', m: 'the Master page', w: n + ' performance effect dj' }); }
  for (const c in GMCODE) { const x = GMFX[GMCODE[c]]; out.push({ id: 'gm-' + c, g: 'Master', n: 'Trick: ' + W.trick(x.n), s: x.d, k: [c], hold: 1, t: 'after 0', at: 'page', sel: '#pg-notes', m: 'the Master page', w: x.n }); }
  return out;
}
ST.allFeats = () => ST.FEATS.concat(derived());

/* ---- the window ---- */
const nav = document.createElement('button'); nav.type = 'button'; nav.id = 'st-nav-find'; nav.innerHTML = 'Find <span class="st-cap">⌘F</span>'; $('st-help').appendChild(nav);
const el = document.createElement('section'); el.id = 'st-find'; el.setAttribute('aria-label', 'Find'); document.body.appendChild(el);
el.innerHTML = '<header><input id="fd-q" type="text" placeholder="What do you want to do?" autocomplete="off" spellcheck="false"><button type="button" id="fd-x" aria-label="Close">esc</button></header><div id="fd-l"></div>';
const q = $('fd-q'), list = $('fd-l'); let open = false, rows = [], all = [], sel = 0, shown = null;
const place = () => { const b = $('st-body').getBoundingClientRect(), s = $('st-keys').getBoundingClientRect(), w = Math.min(820, innerWidth - 32); el.style.width = w + 'px'; el.style.left = (innerWidth - w) / 2 + 'px'; el.style.top = Math.max(12, b.top) + 'px'; el.style.height = Math.max(240, s.top - b.top - 8) + 'px'; };
function toggle(on) { open = on == null ? !open : on; el.className = open ? 'open' : ''; nav.className = open ? 'on' : ''; if (open) { all = ST.allFeats(); q.value = ''; place(); draw(); q.focus(); } else { q.blur(); ST.hold = null; } }
ST.find = toggle;
const score = (f, ws) => { const n = f.n.toLowerCase(), r = (f.g + ' ' + (f.s || '') + ' ' + (f.m || '') + ' ' + (f.w || '')).toLowerCase(); let s = 0;
  for (const w of ws) { if (n.startsWith(w)) s += 6; else if (new RegExp('(^|[^a-z])' + w.replace(/[^\w]/g, '\\$&')).test(n)) s += 4; else if (new RegExp('(^|[^a-z])' + w.replace(/[^\w]/g, '\\$&')).test(r)) s += 2; else return 0; } return s; };
function draw() {
  const ws = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  rows = ws.length ? all.map((f, i) => [score(f, ws), i, f]).filter(x => x[0]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map(x => x[2]) : all.filter(f => !/^(set-|dj-|gm-|add-)/.test(f.id));
  sel = Math.min(sel, Math.max(0, rows.length - 1)); let g = '';
  list.innerHTML = rows.map((f, i) => { const h = !ws.length && f.g !== g ? `<h4>${esc(g = f.g)}</h4>` : '';
    return h + `<div class="fd-r${i === sel ? ' on' : ''}" data-i="${i}"><div><b>${esc(f.n)}</b><span>${esc([f.s, f.m && 'Mouse: ' + f.m].filter(Boolean).join('. '))}</span></div><p>${ready(f) ? (f.hold ? '<i>hold</i>' : '') + caps(f) + (f.t ? `<i>${esc(f.t)}</i>` : '') : /^add-/.test(f.id) ? '<i>click to see where</i>' : '<i>mouse only</i>'}</p>${f.run ? '<button type="button" class="fd-go">Do it</button>' : ''}</div>`; }).join('')
    || '<div class="fd-no">Nothing by that name. Try a plainer word, like “louder” or “record”.</div>';
}
/* its keys, lit on the drawn keyboard while the line is under the mouse */
const lesson = f => { if (!ready(f)) return { text: f.n + '      ' + (f.m || ''), out: null, keys: [] };
  const out = {}; f.k.forEach((c, i) => { const last = i === f.k.length - 1; out[/^Arrow(Up|Down)$/.test(c) ? 'ArrowUD' : c] = [last ? 'this' : 'hold', last ? (f.hold ? 'hold it' : i ? 'then tap' : 'tap it') : i ? 'too' : 'first', last ? 'lay now' : 'lay']; });
  return { text: f.n + '      ' + (f.hold ? 'hold ' : '') + f.k.map(cap).join(' ') + (f.t ? ', ' + f.t : ''), out, keys: Object.keys(out), hue: '#8CF0D2' }; };
const pick = i => { sel = i; list.querySelectorAll('.fd-r').forEach((r, n) => r.classList.toggle('on', n === i)); };
/* stand where the control is, and point at it */
ST.goTo = async at => {
  const pg = $('st-page').className;
  if (at !== 'set' && S.layer === -1) ST.global('Escape');
  if (at !== 'page' && pg === 'master') $('st-nav-play').click();
  if (S.mSel && at !== 'page' && at !== 'master') ST.tap('Digit5', { key: '5' });
  if (at === 'edit') ST.enter(); else if (S.layer >= 2) ST.tap('Escape', { key: 'Escape' });
  if (at === 'browse') ST.browse(true);
  if (at === 'set' && S.layer !== -1) ST.global('Escape');
  if (at === 'page' && pg !== 'master') $('st-nav-master').click();
  if (at === 'menu' && !$('st-pm').classList.contains('open')) $('st-proj').click();
  await pause(260);
};
let point = null;
async function show(f) {
  toggle(false); await ST.goTo(f.at || 'desk');
  if (f.sel && ST.clipsOpen && [...document.querySelectorAll(f.sel)].some(n => n.closest('#sp-clip,#sp-scn'))) { ST.clipsOpen(true); await pause(60); }      // folded away: open it to show it
  const t = f.sel && [...document.querySelectorAll(f.sel)].find(n => n.getBoundingClientRect().width > 3); if (t) t.scrollIntoView({ block: 'nearest' });
  point = { f, t, until: performance.now() + 6000 };
}
const ring = document.createElement('div'); ring.id = 'st-ring'; document.body.appendChild(ring);
addEventListener('pointerdown', () => { point = null; }, true); addEventListener('keydown', () => { point = null; }, true);
function run(f) { toggle(false); ST.goTo(f.at === 'edit' ? 'edit' : 'desk').then(async () => { if (!f.hold) return ST.chord(f.k);
  /* a long press, for the ones that are one: the same keys, held for their second */
  const a = f.k[0], z = f.k[f.k.length - 1], two = f.k.length > 1, o = two && FLAG[a] ? { [FLAG[a]]: true } : {}; if (two) ST.keyDown(a, { ...o }); ST.keyDown(z, { ...o }); await pause(950); ST.keyUp(z, { ...o }); if (two) ST.keyUp(a); }); }

nav.addEventListener('click', () => toggle());
$('fd-x').addEventListener('click', () => toggle(false));
list.addEventListener('pointermove', e => { const r = e.target.closest('.fd-r'); if (r && +r.dataset.i !== sel) pick(+r.dataset.i); });
list.addEventListener('click', e => { const r = e.target.closest('.fd-r'); if (!r) return; const f = rows[+r.dataset.i]; if (e.target.closest('.fd-go')) run(f); else show(f); });
addEventListener('pointerdown', e => { if (open && !el.contains(e.target) && !nav.contains(e.target)) toggle(false); });
q.addEventListener('input', () => { sel = 0; draw(); list.scrollTop = 0; });
/* typing here is typing: nothing of it reaches the instrument */
for (const t of ['keydown', 'keyup', 'keypress']) el.addEventListener(t, e => {
  if (t !== 'keydown') { if (!/^(Meta|Shift|Alt|Control)/.test(e.code)) e.stopPropagation(); return; }
  if (/^(Meta|Shift|Alt|Control)/.test(e.code) && !e.repeat && !/^Shift/.test(e.code)) return;
  e.stopPropagation();
  if (e.code === 'ArrowDown' || e.code === 'ArrowUp') { e.preventDefault(); const n = rows.length; if (n) { pick((sel + (e.code === 'ArrowDown' ? 1 : n - 1)) % n); list.querySelectorAll('.fd-r')[sel].scrollIntoView({ block: 'nearest' }); } }
  if (e.code === 'Enter' && rows[sel]) { e.preventDefault(); if (rows[sel].run && !e.shiftKey && !/^clear/.test(rows[sel].id)) run(rows[sel]); else show(rows[sel]); }
});
addEventListener('keydown', e => {
  if (e.code === 'F1' || (e.code === 'KeyF' && e.metaKey && !e.shiftKey && !e.altKey)) { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) toggle(); return; }
  if (open && e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); toggle(false); }
}, true);
addEventListener('resize', () => { if (open) place(); });
ST.texts.push(() => {                                  // after ui/teach.js's own: a line here outranks the mouse
  if (point && performance.now() > point.until) point = null;
  const t = point && point.t && point.t.isConnected ? point.t.getBoundingClientRect() : null;
  ST.put(ring, t ? 'on' : '', 'class'); if (t) ring.style.cssText = `left:${t.left - 5}px;top:${t.top - 5}px;width:${t.width + 10}px;height:${t.height + 10}px`;
  if (open && rows[sel]) ST.teach(lesson(rows[sel])); else if (point) ST.teach(lesson(point.f));
});

/* ---------------- THE ENGINE'S WINDOWS ---------------- */
const pk = document.createElement('section'); pk.id = 'st-pick'; document.body.appendChild(pk); let pkSig = '';
const key = c => ST.tap(c, {});
/* WHAT IS IN A SET, at a glance: ten rows that differed only by a date were ten
   rows to open one after the other. Its tempo, its key, and a bar for each
   channel, as tall as it is busy. Read once from each save and kept. */
const inSets = new Map();
ST.inSet = (id, snap, cfg) => {
  let r = inSets.get(id); if (r) return r; r = { say: '', pic: '' };
  try { const o = JSON.parse(snap), n = Array(10).fill(0), add = (i, l) => { if (l && l.events) n[i] = Math.max(n[i], l.events.length); };
    for (const p of o.patterns || []) (p.lanes || []).forEach((l, i) => { if (i && i < 10) add(i, l); });
    for (const ch in o.clips || {}) for (const k in o.clips[ch] || {}) { const c = o.clips[ch][k]; if (c) add(+ch, c.lane || c); }
    (o.aud || []).forEach(a => { const i = a && (a.pi ?? a.ch); if (i > 0 && i < 10) n[i] = Math.max(n[i], 12); });
    r.say = Math.round(o.bpm) + ' bpm' + (cfg && cfg.scaleOn ? ', ' + ST.pcn[cfg.key | 0] + ' ' + W.setVal('mode', SCALES[cfg.scale | 0][0]) : '');
    r.pic = '<i class="st-in">' + n.slice(1).map((c, i) => `<u style="--hue:${ST.HUE[i + 1]};height:${c ? Math.min(100, 30 + c * 5) : 12}%"${c ? '' : ' class="no"'}></u>`).join('') + '</i>';
  } catch (_) {}
  if (inSets.size > 40) inSets.clear(); inSets.set(id, r); return r;
};
const WHY = { auto: 'as you worked', opened: 'when TEN opened', 'before loading a slot': 'before you opened a set', 'before new set': 'before a new set', 'before going back': 'before you went back', 'before importing a set': 'before a file came in', 'after importing a set': 'after a file came in' };
const ago = t => { const s = Math.max(0, (Date.now() - t) / 1000), n = (k, w) => k + ' ' + w + (k === 1 ? '' : 's') + ' ago'; return s < 60 ? 'just now' : s < 3600 ? n(Math.round(s / 60), 'minute') : s < 86400 ? n(Math.round(s / 3600), 'hour') : n(Math.round(s / 86400), 'day'); };
const TXT = { save: ['Save this set', 'Pick a place, then return'], load: ['Open a set', 'Pick one, then return. An empty one starts fresh'], export: ['Export', 'Audio is made by playing the loop once, in real time'], bak: ['Go back', 'Snapshots TEN took as you worked'], new: ['Start a new set', 'Every channel is emptied. Tempo, key and settings stay'] };
const EXP = [['The set', 'one file with everything in it, to open here again'], ['One WAV', 'the whole mix'], ['A WAV for each channel', 'and the whole mix']];
ST.texts.push(() => {
  const p = PICK; if (!p) { if (pkSig) { pkSig = ''; pk.className = ''; } return; }
  const sets = sessAll(), B = p.mode === 'bak' ? bakAll() : [];
  const sg = JSON.stringify([p.mode, p.sel, p.confirm, p.del, p.gen, sets.map(s => s && s.at), B.length]); if (sg === pkSig) return; pkSig = sg;
  const none = p.mode === 'load' && !sets.some(Boolean), T = none ? ['Open a set', 'Nothing saved yet. ⌘ S saves the one you are in'] : TXT[p.mode] || [p.mode, ''], opts = p.mode === 'export' ? EXP : p.mode === 'bak' ? B.slice(0, 10).map(b => [ago(b.t), b.n + (b.n === 1 ? ' note, ' : ' notes, ') + (WHY[b.why] || b.why || ''), ST.inSet('b' + b.t, b.s).pic]) : p.mode === 'new' ? [] : Array.from({ length: 10 }, (_, i) => { const s = sets[i], c = s && ST.inSet(i + s.at, s.snap, s.cfg); return s ? ['Set ' + (i + 1) % 10 + (i === S.setSlot ? ', this one' : ''), c.say + (c.say ? ', ' : '') + ST.when(s.at), c.pic] : ['Empty', '']; });
  const ask = p.del === p.sel ? 'This deletes set ' + (p.sel + 1) % 10 + '. Again to do it' : p.confirm ? (p.mode === 'save' ? 'This replaces set ' + (p.sel + 1) % 10 + '. Return again to do it' : p.mode === 'new' ? 'This empties all your notes. Return to do it' : 'Return again to do it') : p.gen === p.sel ? 'This writes a new song over it. / again to do it' : '';
  pk.innerHTML = `<header><b>${T[0]}</b><span class="${ask ? 'ask' : ''}">${esc(ask || T[1])}</span></header><div class="pk-l">${opts.map((o, i) => `<button type="button" data-n="${i}" class="${i === p.sel ? 'on' : ''}"><kbd>${(i + 1) % 10}</kbd><b>${esc(o[0])}</b><span>${esc(o[1])}</span>${o[2] || ''}</button>`).join('') || (p.mode === 'bak' ? '<p>Nothing yet. It fills up as you work.</p>' : '')}</div>`
    + `<footer><button type="button" data-c="Enter" class="pri">${{ save: 'Save', load: sets[p.sel] ? 'Open' : 'New set', export: 'Export', bak: 'Go back', new: 'Start' }[p.mode] || 'OK'} <kbd>return</kbd></button>${p.mode !== 'export' ? `<button type="button" data-c="KeyB">${p.mode === 'bak' ? 'Sets' : 'Earlier moments'} <kbd>B</kbd></button>` : ''}${/save|load/.test(p.mode) && sets[p.sel] ? '<button type="button" data-c="del">Delete <kbd>⇧ ⌫</kbd></button>' : ''}<button type="button" data-c="Escape">Cancel <kbd>esc</kbd></button></footer>`;
  pk.className = 'open';
});
pk.addEventListener('click', e => { const o = e.target.closest('[data-n]'), c = e.target.closest('[data-c]');
  if (o) { if (PICK && PICK.sel === +o.dataset.n && o.classList.contains('on') && e.detail > 1) key('Enter'); else key('Digit' + (+o.dataset.n + 1) % 10); }
  else if (c) { if (c.dataset.c === 'del') ST.tap('Backspace', { shiftKey: true }); else key(c.dataset.c); } });
addEventListener('pointerdown', e => { if (PICK && !pk.contains(e.target) && !e.target.closest('.sk')) key('Escape'); }, true);
})();
