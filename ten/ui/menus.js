"use strict";
/* =====================================================================
   TEN · Studio — the three menus (canvas boards 7 and 8, and the set list).
     PROJECT   drops from the TEN button: the ten set slots, save, new,
               export / import, undo / redo
     MASTER    a page over the body: the master chain (S.master), the ten
               DJ pads (S.dj), every channel's fader, the scenes
     SETTINGS  a page over the body: the engine's SETTINGS, every section on
               one sheet. It IS the settings layer — open while S.layer is
               -1, opened and closed by ⇧esc, so the arrows walk it too.
   The tabs Play / Master / Settings sit in the top bar. Every write is the
   engine's own function or its key: loadSlot, saveToSlot, newSet, exportSet,
   importSet, doUndo/doRedo, a settings row's a(d), meterNudge, and the
   keys 0, -/=, the home row and ⇧esc.
   ===================================================================== */
(function(){
const ST = window.STUDIO, put = ST.put, HUE = ST.HUE;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const root = $('st'), top = $('st-top');

/* ---------------- the tabs ---------------- */
const nav = document.createElement('nav');
nav.id = 'st-nav'; nav.setAttribute('aria-label', 'Pages');
nav.innerHTML = '<button type="button" id="st-nav-play">Play</button><button type="button" id="st-nav-master">Master <span class="st-cap">0</span></button><button type="button" id="st-nav-set">Settings <span class="st-cap">esc</span></button>';
top.insertBefore(nav, $('st-meter'));
/* the switch is where you ARE. Finding your way is beside it, not in it (Gad, 2026-12-29) */
const help = document.createElement('div'); help.id = 'st-help'; top.insertBefore(help, $('st-meter'));
let page = 'play';                         // the face's own view; the engine's state is read, not kept
const toSettings = on => { if ((S.layer === -1) !== on) ST.global('Escape'); };
const go = p => {
  if (p === 'set') { toSettings(true); page = 'play'; }
  else { toSettings(false); page = p; if (p === 'master' && !S.mSel) ST.tap('Digit0', { key: '0' }); }
  ST.moved();
};
addEventListener('click', e => { if (e.target.closest('#pg-start')) { go('play'); ST.firstSteps(true); } });
$('st-nav-play').addEventListener('click', () => go('play'));
$('st-nav-master').addEventListener('click', () => go(page === 'master' ? 'play' : 'master'));
$('st-nav-set').addEventListener('click', () => go(S.layer === -1 ? 'play' : 'set'));
/* esc leaves the master page the way it leaves everything — and still does
   its own work in the engine, which this does not stop */
addEventListener('keyup', e => { if (e.code === 'Escape' && page === 'master' && !e.shiftKey) { page = 'play'; ST.spendEsc(); ST.moved(); } }, true);

/* ---------------- PROJECT ---------------- */
const proj = $('st-proj');
const pm = document.createElement('div');
pm.id = 'st-pm'; pm.className = 'st-menu';
pm.innerHTML = `<div class="pm-h">Sets <span>kept in this browser. Click one to open it, an empty one to save here. What is open now is kept as you go</span></div><div id="pm-slots"></div>
  <div class="pm-row">
    <button type="button" data-a="save">Save <span class="st-cap">⌘S</span></button>
    <button type="button" data-a="new">New set</button>
  </div>
  <div class="pm-row">
    <button type="button" data-a="export">Export… <span class="st-cap">⌘E</span></button>
    <button type="button" data-a="import">Import… <span class="st-cap">⌘I</span></button>
  </div>
  <div class="pm-row">
    <button type="button" data-a="link">Keep in a file <span class="st-cap">⌘⇧E</span></button>
    <button type="button" data-a="bak">Go back… <span class="st-cap">⌘L B</span></button>
  </div>
  <div class="pm-row">
    <button type="button" data-a="undo">Undo <span class="st-cap">⌘Z</span></button>
    <button type="button" data-a="redo">Redo <span class="st-cap">⌘⇧Z</span></button>
  </div>
  <div class="pm-row">
    <button type="button" data-a="about" title="What TEN is, why, and every key. Opens beside this one">About TEN, and the manual</button>
  </div>`;
document.body.appendChild(pm);
let pmOpen = false, confirmAt = null;       // a click that loses work asks once: {a, i, t}
const askedTwice = (a, i) => {
  const now = performance.now();
  if (confirmAt && confirmAt.a === a && confirmAt.i === i && now - confirmAt.t < 4000) { confirmAt = null; return true; }
  confirmAt = { a, i, t: now }; return false;
};
const placePm = () => { const b = proj.getBoundingClientRect(); pm.style.left = b.left + 'px'; pm.style.top = (b.bottom + 8) + 'px'; };
proj.addEventListener('click', e => { e.stopPropagation(); pmOpen = !pmOpen; confirmAt = null; placePm(); ST.moved(); });
addEventListener('pointerdown', e => { if (pmOpen && !pm.contains(e.target) && !proj.contains(e.target) && !e.target.closest('#sk-Escape')) { pmOpen = false; ST.moved(); } });
addEventListener('keydown', e => { if (pmOpen && e.code === 'Escape') { pmOpen = false; ST.spendEsc(); ST.moved(); } }, true);
pm.addEventListener('click', e => {
  const s = e.target.closest('.pm-slot'), b = e.target.closest('button[data-a]');
  if (s) {
    const i = +s.dataset.i, full = !!sessAll()[i];
    if (e.target.closest('.pm-save')) {     // save HERE: overwriting a set asks once, as the picker does
      if (full && i !== S.setSlot && !askedTwice('save', i)) { flash('there is a set in place ' + ((i + 1) % 10) + '      click save again to write over it'); ST.moved(); return; }
      saveToSlot(i);
    } else if (full) { if (i !== S.setSlot) loadSlot(i); }
    else saveToSlot(i);                      // an empty slot has nothing to open, and nothing to lose
    ST.moved(); return;
  }
  if (!b) return;
  const a = b.dataset.a;
  if (a === 'save') {
    if (S.setSlot != null && S.setSlot >= 0) saveToSlot(S.setSlot);
    else { const free = sessAll().findIndex(x => !x); saveToSlot(free >= 0 && free < 10 ? free : 0); }
  }
  if (a === 'new') {
    if (!askedTwice('new', 0)) { flash('a new set empties every channel      click again to do it, undo brings it back'); ST.moved(); return; }
    newSet();
  }
  /* the engine's own choosers, drawn by ui/find.js */
  if (a === 'export') { pmOpen = false; ST.chord(['MetaLeft', 'KeyE']); }
  if (a === 'bak') { pmOpen = false; ST.chord(['MetaLeft', 'KeyL']); ST.tap('KeyB'); }
  if (a === 'link') linkFile();
  if (a === 'import') importSet();
  if (a === 'about') { pmOpen = false; window.open('about/index.html', '_blank', 'noopener'); }   // a page of its own: the music goes on here
  if (a === 'undo') doUndo();
  if (a === 'redo') doRedo();
  ST.moved();
});
let slotSig = '';
/* '2026-12-15 11:49' → '11:49' today, '15 Dec' before that */
const when = at => { const m = /^(\d+)-(\d+)-(\d+) (\d+):(\d+)/.exec(at || ''); if (!m) return at || '';
  const t = new Date(Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5])), two = n => String(n).padStart(2, '0');      // the engine stamps it in UTC
  return new Date().toDateString() === t.toDateString() ? two(t.getHours()) + ':' + two(t.getMinutes()) : t.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][t.getMonth()]; };
ST.when = when;
ST.texts.push(() => {
  put(pm, 'st-menu' + (pmOpen ? ' open' : ''), 'class');
  put(proj, pmOpen ? 'open' : '', 'class');
  if (!pmOpen) return;
  const all = sessAll();
  const sig = JSON.stringify(Array.from({ length: 10 }, (_, i) => all[i] ? all[i].at : '')) + S.setSlot;
  if (sig === slotSig) return;
  slotSig = sig;
  $('pm-slots').innerHTML = Array.from({ length: 10 }, (_, i) => {
    const s = all[i], on = i === S.setSlot;
    return `<div class="pm-slot${s ? ' full' : ''}${on ? ' on' : ''}" data-i="${i}"><span class="pm-k">${(i + 1) % 10}</span>
      <span class="pm-n">${s ? (on ? 'this set' : 'set ' + ((i + 1) % 10)) : 'empty'}</span><span class="pm-at">${s ? ST.inSet(i + s.at, s.snap, s.cfg).pic + esc(when(s.at)) : ''}</span>
      <button type="button" class="pm-save" title="save this set here">${s ? 'save' : 'save here'}</button></div>`;
  }).join('');
});

/* ---------------- the pages ---------------- */
const pg = document.createElement('section');
pg.id = 'st-page';
pg.innerHTML = `
<div id="pg-master" class="pg">
  <div class="pg-t"><b>Master</b><span>Every channel lands here. Click an effect to edit it.</span></div>
  <div class="pg-chain" id="pg-chain"></div>
  <div class="pg-two">
    <section class="pg-card"><div class="pg-ct"><b>Performance pads</b><span>hold one: it lasts as long as you hold it</span></div><div class="pg-pads" id="pg-pads"></div><div class="pg-ct pg-nt"><b>Note tricks</b><span>the same, on the notes of every channel</span></div><div class="pg-pads pg-notes" id="pg-notes"></div></section>
    <section class="pg-card"><div class="pg-ct"><b>Mix</b><span>drag a fader · ⇧ coarse</span></div><div class="pg-mix" id="pg-mix"></div></section>
  </div>
</div>
<div id="pg-set" class="pg">
  <div class="pg-t"><b>Settings</b><button type="button" id="pg-start">Show me the first steps</button><span>Click a row to change it, drag a number. Or ←→ to walk, ↑↓ to change, esc to go back.</span></div>
  <div class="pg-sheet" id="pg-sheet"></div>
</div>`;
root.appendChild(pg);

/* the master chain: S.master, ten slots, the used ones as cards */
let chainSig = '';
$('pg-chain').addEventListener('click', e => {
  const c = e.target.closest('.pg-slot'); if (!c) return;
  if (!S.mSel) ST.tap('Digit0', { key: '0' });
  ST.enter(); mouseFocus('msl', +c.dataset.i);
  page = 'play'; ST.moved();             // the editor is on the desk: go where it opened
});
/* the pads: the home row's own keys, held while the mouse is */
const DJC = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon'];
const NTC = Object.keys(GMCODE).sort((a, b) => GMCODE[a] - GMCODE[b]);
for (const box of [$('pg-pads'), $('pg-notes')]) box.addEventListener('pointerdown', e => {
  const p = e.target.closest('.pg-pad'); if (!p) return;
  e.preventDefault();
  if (!S.mSel) ST.tap('Digit0', { key: '0' });
  const code = (box.id === 'pg-notes' ? NTC : DJC)[+p.dataset.i], key = p.dataset.k;
  ST.keyDown(code, { key, shiftKey: e.shiftKey });
  const up = () => { ST.keyUp(code, { key }); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
});
/* the mix: each channel's fader through meterNudge (its own undo point per
   drag), the master's through its own key, -/= with the master selected */
let mixSig = '';
function buildMix() {
  const chs = CHANS();
  $('pg-mix').innerHTML = chs.concat([0]).map(i => `<div class="pg-fd" id="pg-fd${i}" style="--hue:${HUE[i] || '#F7F4FF'}"><div class="pg-ft" id="pg-ft${i}"><i></i></div><span class="pg-fv" id="pg-fv${i}"></span><span class="pg-fk">${i === 0 ? 'M' : i}</span><span class="pg-fn" id="pg-fn${i}"></span></div>`).join('');
  for (const i of chs.concat([0])) {
    const el = $('pg-ft' + i);
    ST.dial(el, { px: 3,
      down: e => { if (i !== 0) pushUndo('mix'); },
      /* the master through masterNudge, the same step -/= takes — not by
         pressing =, which belongs to the open slot once the strip is in one */
      step: (d, e) => {
        if (i === 0) masterNudge(d * (e.shiftKey ? 10 : 1));
        else meterNudge(i, d * (e.shiftKey ? 10 : 1), 0);
      } });
  }
}

/* the settings sheet: every visible row, all three sections side by side */
let sheetSig = '', litRow = -1;
const isWord = row => { try { return !isFinite(parseFloat(String(row.v()))); } catch (_) { return true; } };
/* a row whose a() takes no direction is an ACTION (check for an update, free
   stuck voices, copy the patch, measure the mic) — a button you press once.
   'build' and 'stuck' SHOW numbers, so they were drawn as dials and every
   notch of a drag ran the action again. */
const isAct = row => typeof row.a === 'function' && row.a.length === 0;
const kindOf = row => isAct(row) ? 'act' : isWord(row) ? 'word' : 'num';
const stepRow = (row, d) => { try { row.a(d); saveCfg(); } catch (e) { console.error('setting', row.n, e); } };
/* THE ROWS BY WHAT THEY ARE FOR, in columns that fit without scrolling. The
   engine's own three sections put seventeen rows in one. ←→ walks this order
   (STUDIO.setCards, read by the key handler). The text screen's own rows change
   nothing you can see from here, so they are only over there. */
const CARDS = [['Your keys', 0, ['keys', 'vel', 'scale', 'key', 'mode', 'latch', 'midi in', 'dial', 'hid']],
  ['Recording and loops', 1, ['rec', 'listen', 'defLen', 'swing', 'groove', 'smix']],
  ['Microphone', 2, ['mic dev', 'mic gain', 'monitor', 'mic sync', 'mic trim']],
  ['Look', 1, ['look']],
  ['Help', 2, ['steps1', 'build', 'copy patch', 'stuck']]];
ST.setCards = () => {
  const vis = setVis().filter(x => x.g !== 'Look'), placed = new Set(CARDS.flatMap(c => c[2]));
  const out = CARDS.map(([title, col, ns]) => ({ title, col, rows: ns.map(n => vis.find(x => x.n === n)).filter(Boolean) }));
  out.find(c => c.col === 0).rows.push(...vis.filter(x => !placed.has(x.n)));   // a connected board brings its own rows
  return out.filter(c => c.rows.length).sort((a, b) => a.col - b.col);
};
function buildSheet() {
  ST.forget('pg-sv'); ST.forget('pg-sr');
  const cs = ST.setCards();
  $('pg-sheet').innerHTML = [0, 1, 2].map(col => `<div class="pg-col">${cs.filter(c => c.col === col).map(c => `<section class="pg-card"><div class="pg-ct"><b>${c.title}</b></div>${c.title === 'Look' ? '<div class="lks" id="pg-looks">' + ST.lookPics() + '</div>' : ''}` +
    c.rows.map(row => {
      const i = SETTINGS.indexOf(row);
      return `<div class="pg-sr ${kindOf(row)}" id="pg-sr${i}" data-i="${i}"><span><em>${esc(ST.word.set(row.n))}</em>${ST.word.setSay(row.n) ? '<small>' + esc(ST.word.setSay(row.n)) + '</small>' : ''}</span><b id="pg-sv${i}"></b></div>`;
    }).join('') + '</section>').join('')}</div>`).join('');
  for (const b of $('pg-sheet').querySelectorAll('.lk')) b.addEventListener('click', () => setLook(b.dataset.look));
  for (const r of $('pg-sheet').querySelectorAll('.pg-sr')) {
    const row = SETTINGS[+r.dataset.i];
    if (r.classList.contains('act')) r.addEventListener('click', () => stepRow(row, 1));
    else if (r.classList.contains('num')) ST.dial(r, { px: 6, step: d => stepRow(row, d) });
    else r.addEventListener('click', e => stepRow(row, e.shiftKey ? -1 : 1));
  }
}

ST.texts.push(() => {
  const inSet = S.layer === -1, inMaster = !inSet && page === 'master';
  if (page === 'master' && !S.mSel && !inSet) page = 'play';     // picked a channel: the master page has nothing to say
  put(pg, inSet ? 'set' : inMaster ? 'master' : '', 'class');
  put($('st-nav-play'), !inSet && !inMaster ? 'on' : '', 'class');
  put($('st-nav-master'), inMaster ? 'on' : '', 'class');
  put($('st-nav-set'), inSet ? 'on' : '', 'class');
  put(root, inSet || inMaster ? 'paged' : '', 'class');

  if (inMaster) {
    const ms = S.master || [];
    const sig = ms.map(sl => (sl && sl.typ) + ':' + (sl && sl.off ? 1 : 0) + ':' + (sl && sl.rt)).join(',') + '|' + (S.mSlot | 0);
    if (sig !== chainSig) {
      chainSig = sig;
      /* the chain runs into OUT; the sends sit beside it, fed by the channels */
      const used = ms.map((sl, i) => ({ sl, i })).filter(x => x.sl && x.sl.typ), isSend = x => Math.round(x.sl.rt) === 1;
      const box = ({ sl, i }) => `<button type="button" class="pg-slot${i === (S.mSlot | 0) ? ' on' : ''}${sl.off ? ' off' : ''}" data-i="${i}">
          <b>${esc(ST.word.kind('fx', XTYPES[sl.typ] || '?'))}</b><span>${isSend({ sl }) ? 'send' : 'on the mix'} ${XTYPES[sl.typ] === 'limit' ? '' : ' · ' + Math.round(volToF(sl.mix ?? 0))}</span></button>`;
      const arrow = '<span class="pg-arrow">→</span>', chain = used.filter(x => !isSend(x)), sends = used.filter(isSend);
      $('pg-chain').innerHTML = '<span class="pg-out">MIX</span>' + arrow + chain.map(x => box(x) + arrow).join('') + '<span class="pg-out">OUT</span>' + (sends.length ? '<span class="pg-out pg-sends">SENDS</span>' + sends.map(box).join('') : '');
    }
    const pads = (S.dj || []).map((p, i) => [DJKEYS[i], ST.padName(i), !!(djHeld[i] || djLatch[i]), ST.word.tip(ST.word.pad(djName(i)))]);
    const box = $('pg-pads');
    if (box.childElementCount !== pads.length) box.innerHTML = pads.map(([k], i) => `<button type="button" class="pg-pad" id="pg-pad${i}" data-i="${i}" data-k="${esc(k)}"><span>${esc(k)}</span><b id="pg-pn${i}"></b><small id="pg-pt${i}"></small></button>`).join('');
    const nb = $('pg-notes'); if (!nb.childElementCount) nb.innerHTML = GMFX.map((f, i) => `<button type="button" class="pg-pad" id="pg-nd${i}" data-i="${i}" data-k="${GMKEYS[i]}"><span>${GMKEYS[i]}</span><b>${esc(ST.word.trick(f.n))}</b><small>${esc(ST.word.tip(f.n))}</small></button>`).join('');
    GMFX.forEach((f, i) => put($('pg-nd' + i), 'pg-pad' + (gmHeld[i] || gmLatch[i] ? ' on' : ''), 'class'));
    pads.forEach(([k, n, on, tip], i) => { put($('pg-pn' + i), n); put($('pg-pt' + i), tip); put($('pg-pad' + i), 'pg-pad' + (on ? ' on' : '') + (n === 'off' ? ' dim' : ''), 'class'); });
    const ms2 = CHANS().join(',');
    if (ms2 !== mixSig) { mixSig = ms2; ST.forget('pg-f'); buildMix(); }
    for (const i of CHANS().concat([0])) {
      const lv = i === 0 ? (S.mLvl ?? 0.8) : ((S.presets[i] && S.presets[i].mix && S.presets[i].mix.lvl) ?? 0.8);
      const f = volToF(lv);
      const ft = $('pg-ft' + i); if (ft) ft.style.setProperty('--v', Math.min(1, f / 100).toFixed(3));
      put($('pg-fv' + i), f.toFixed(0));
      put($('pg-fn' + i), i ? (S.presets[i] && ST.word.name(S.presets[i].name)) || '' : 'all');
    }
  }
  if (inSet) {
    for (const b of document.querySelectorAll('.lk')) b.classList.toggle('on', b.dataset.look === (CFG.look || 'plum'));
    const vis = setVis();
    const sig = vis.map(x => x.n).join('|');
    if (sig !== sheetSig) { sheetSig = sig; buildSheet(vis); }
    if ((S.setSel || 0) !== litRow) { litRow = S.setSel || 0; const el = $('pg-sr' + litRow); if (el) el.scrollIntoView({ block: 'nearest' }); }   // the arrows can walk below the fold
    for (const row of vis) {
      const i = SETTINGS.indexOf(row); let v = '';
      try { v = row.v(); } catch (_) {}
      put($('pg-sv' + i), ST.word.setVal(row.n, String(v)));
      put($('pg-sr' + i), 'pg-sr ' + kindOf(row) + (i === (S.setSel || 0) ? ' on' : ''), 'class');
    }
  }
});

ST.moved();
})();
