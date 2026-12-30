/* TEN · Studio — WHAT MOVES A DIAL (Gad, 2026-12-15: "a lot more easy and
   intuitive to set, edit, remove, change and control modulations on different
   params, and … to understand that you can record loops of params moving").
   One door, on the dial itself: its chip opens a panel with everything that
   moves it. Modulators and the recorded move side by side, because from the
   dial they are the same question. The arc shows how far it is moved and where
   it is now; a recorded move is a curve inside the dial and a line in the lane.
   The writing is index.html's (moverAdd, moverAmt, moveRec …), one undo each. */
(() => {
const ST = window.STUDIO, W = ST.word, HUE = ST.HUE, C = ST.C, $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SRCS = [['env', 'Envelope', 'moves on every note, then settles'], ['lfo', 'LFO', 'goes up and down by itself'], ['vel', 'Velocity', 'harder notes move it more'],
  ['key', 'Key', 'higher notes move it more'], ['rnd', 'Random', 'jumps to a new place'], ['flw', 'Follow', 'listens to another channel']];
const srcName = s => (SRCS.find(x => x[0] === MSRC[s]) || [0, MSRC[s]])[1];
const BI = new Set([2, 4, 5]);                       // these swing both ways round the dial
const chOf = () => S.editSnd, pre = pi => S.presets[pi];

/* ---- the dial's address, and what can be done with it ---- */
function addr(c, i) {
  const d = c.dials[i]; if (!d || !d.sp || c.prst || c.pads || c.master || S.mSel) return null;
  if (c.key === 'aud') return { rack: 'aud', slot: 0, key: d.sp.key, lbl: d.sp.lbl };
  if (c.mi < 0 || !MODULES[c.mi]) return null;
  const px = paramsFor(c.mi, c.slot).findIndex(s => s.key === d.sp.key && s.lbl === d.sp.lbl);
  return px < 0 ? null : autoAddr(pre(c.pi), c.mi, c.si, px);
}
const canMod = (pi, a) => { try { return !!destRate(a.rack, a.key) && resolveDest(pre(pi), a).length > 0; } catch (_) { return false; } };
const canRec = (pi, a) => { try { return !!autoWhere(pre(pi), a) && modHolder(pre(pi), a.rack) === pre(pi); } catch (_) { return false; } };
const laneOf = (pi, a) => a && autoLanes(pre(pi)).find(l => sameAddr(l.a, a));
const recOn = pi => { const p = pre(pi); return !!(p && p.modLoop && p.modLoop.state === 'rec'); };
/* read once a text tick, used by the canvas every frame */
function info(c, i, cell) {
  let a = null; try { a = addr(c, i); } catch (_) {}
  const m = a ? { a, mod: canMod(c.pi, a), rec: canRec(c.pi, a) } : { mod: false, rec: false };
  m.by = m.mod ? moversOf(c.pi, a) : []; m.lane = m.rec ? laneOf(c.pi, a) : null; return cell.mv = m;
}

/* ---- the chip over a dial ---- */
let AIM = null;                                      // { pi, si }: picking one more dial for a modulator
function chip(c, i, cell) {
  const m = info(c, i, cell), aim = AIM && AIM.pi === c.pi && m.mod;
  let box = cell.el.querySelector('.ss-by');
  if (!m.mod && !m.rec) { if (box) box.remove(); cell.by = ''; return; }
  const cnt = new Map(); for (const x of m.by) { const n = srcName(x.m.src).replace('Envelope', 'Env').replace('Velocity', 'Vel'); cnt.set(n, (cnt.get(n) || 0) + 1); }
  const names = [...cnt].map(([n, k]) => n + (k > 1 ? '×' + k : ''));
  const want = aim ? 'aim' : names.join(' ') + (m.lane ? '|rec' : '');
  cell.el.classList.toggle('armed', recOn(c.pi) && m.rec);
  if (cell.by === want && box) return; cell.by = want;
  if (!box) { box = document.createElement('button'); box.type = 'button'; box.className = 'ss-by'; cell.el.appendChild(box);
    box.addEventListener('pointerdown', e => e.stopPropagation());
    box.addEventListener('click', e => { e.stopPropagation(); const a = cell.mv && cell.mv.a; if (!a) return;
      if (AIM) { const A = AIM; AIM = null; moverAim(A.pi, A.si, a); return; } open(c, i); }); }
  box.className = 'ss-by' + (want ? ' has' : '') + (aim ? ' aim' : '');
  box.title = aim ? 'move this one too' : want ? 'what moves this: change or remove it' : 'make this move by itself';
  box.innerHTML = aim ? 'aim here' : want ? (m.lane ? '<i></i>' : '') + (esc(names.slice(0, 2).join(' ') + (names.length > 2 ? ' +' + (names.length - 2) : '')) || 'loop') : '+<u> move</u>';
}

/* ---- the arc: how far it is moved, and where it is now ---- */
const sounding = pi => (engine.act && engine.act[pi] || []).some(v => v && !v.killed);
function moved(pi, m, raw, sp) {
  let x = 0; const now = AC.currentTime;
  for (const b of m.by) { if (b.m.off) continue; if (b.m.src === 1 && !sounding(pi)) continue;
    const s = engine._modSrc(b.m, pi, now, b.si); if (s != null && isFinite(s)) x += (b.rt.amt || 0) * s / 200; }
  return ST.norm(sp, destApply(sp, raw, x));
}
function reach(m, raw, sp) {
  let lo = 0, hi = 0; for (const b of m.by) { if (b.m.off) continue; const k = (b.rt.amt || 0) / 200; if (BI.has(b.m.src)) { lo -= Math.abs(k); hi += Math.abs(k); } else if (k < 0) lo += k; else hi += k; }
  return [ST.norm(sp, destApply(sp, raw, lo)), ST.norm(sp, destApply(sp, raw, hi))];
}
function arc(g, c, i, cx, cy, rad, A0, SW, hue) {
  const m = c.cells[i].mv, d = c.dials[i]; if (!m || !m.a || d.n == null) return;
  const r = rad + 5;
  if (m.by.length) {
    const [lo, hi] = reach(m, d.raw, d.sp), v = moved(c.pi, m, d.raw, d.sp);
    g.lineWidth = 2; g.strokeStyle = hue + '77'; g.beginPath(); g.arc(cx, cy, r, A0 + SW * lo, A0 + SW * hi + 0.0001); g.stroke();
    const t = A0 + SW * v; g.fillStyle = C.tk; g.beginPath(); g.arc(cx + Math.cos(t) * r, cy + Math.sin(t) * r, 2.6, 0, 6.2832); g.fill();
  }
  /* the recorded move, inside the dial it moves */
  if (m.lane) { const w = rad * 1.16, h = rad * 0.74; across(g, { x: cx - w / 2, y: cy - h / 2, w, h }, c.pi, m.lane, '#FF8A80', true); }
}

/* ---- a recorded curve, sampled once per take ---- */
const CURVE = new WeakMap(), NS = 192;
function curve(pi, l) {
  const ml = l, k = (pre(pi).modLoop._rev | 0) + '/' + l.len; let c = CURVE.get(l);
  if (c && c.k === k) return c.y;
  const w = autoWhere(pre(pi), l.a); if (!w) return null;
  const pts = l.pts.filter(p => p.t < ml.len - 1e-9), y = new Float32Array(NS);
  for (let n = 0; n < NS; n++) { const v = autoValueAt(w.spec, pts, n / NS * ml.len, ml.len); y[n] = v == null ? 0 : spanPos(w.spec, v); }
  CURVE.set(l, { k, y }); return y;
}
const phase = ml => T.playing ? ((posNow() % ml.len) + ml.len) % ml.len / ml.len : -1;
/* across: time left to right. Used by a tile and by the panel */
function across(g, B, pi, l, hue, small) {
  const y = curve(pi, l); if (!y) return;
  g.beginPath(); for (let n = 0; n <= NS; n++) g[n ? 'lineTo' : 'moveTo'](B.x + n / NS * B.w, B.y + 2 + (1 - y[n % NS]) * (B.h - 4));
  g.strokeStyle = hue; g.lineWidth = small ? 1.4 : 1.8; g.stroke(); if (!small) { g.lineTo(B.x + B.w, B.y + B.h); g.lineTo(B.x, B.y + B.h); g.fillStyle = hue + '1C'; g.fill(); }
  const p = phase(l); if (p >= 0) { g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(B.x + p * B.w, B.y + 2 + (1 - y[Math.floor(p * NS) % NS]) * (B.h - 4), small ? 2 : 3, 0, 6.2832); g.fill(); }
}
/* down the channel's lane, over its notes: up in value is right */
function down(g, A, pi, len) {
  const p = pre(pi); if (!p || !p.modLoop || !p.modLoop.events.length || !(len > 0)) return;
  const w = A.w - 10;
  for (const l of autoLanes(p)) { const y = curve(pi, l); if (!y) continue;
    g.beginPath(); for (let n = 0, N = Math.min(160, Math.ceil(A.h / 2)); n <= N; n++) { const u = n / N * len / l.len, v = y[Math.floor((u % 1) * NS) % NS]; g[n ? 'lineTo' : 'moveTo'](A.x + 5 + v * w, A.y + n / N * A.h); }
    g.strokeStyle = '#FF8A80AA'; g.lineWidth = 1.4; g.stroke(); }
}

/* ---- RECORDED MOVES, WHERE THEY HAPPEN. They had tiles of their own in the
   chain, with the Record button among them: a button that looked like a slot,
   and a tile that was not a part of the sound (Gad, 2026-12-15: "im not sure
   about putting the rec button in the slots"). A move belongs to a dial, so it
   is drawn inside that dial; the slot that owns the dial is marked; and Record
   sits by the channel's name, in the same place whatever is open. ---- */
const pn = a => { const M = MODULES.find(x => x && x.id === a.rack); return W.param(a.lbl, a.rack) + (M && M.slot && +a.slot > 0 ? ' ' + (+a.slot + 1) : ''); };
const lanes = pi => pre(pi) && pre(pi).modLoop ? autoLanes(pre(pi)) : [];
const isOf = (c, l) => { if (l.a.rack === 'aud' || l.a.rack === 'grn') return c.key === 'aud'; const w = autoWhere(pre(c.pi), l.a); return !!w && w.mi === c.mi && (c.si < 0 || w.si === c.si); };
/* the mark is added to a tile that is already there, never through the chain's
   rebuild: a rebuild while a dial is under the mouse takes the dial away */
function marks() {
  const v = ST.view(); if (!v) return; const ls = v.master ? [] : lanes(v.pi);
  for (const c of ST.stripCards()) { if (!c.el || c.prst) continue;
    const mine = v.master ? [] : ls.filter(l => isOf(c, l)); c.mvs = mine; let b = c.el.querySelector('.tl-mv');
    if (!mine.length) { if (b) b.remove(); continue; }
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'tl-mv'; c.el.appendChild(b); b.addEventListener('pointerdown', e => e.stopPropagation());
      b.addEventListener('click', e => { e.stopPropagation(); const l = c.mvs && c.mvs[0]; if (l && ST.toDial(l.a)) WANT = l.a; }); }
    const say = mine.map(l => pn(l.a)).join(', '); if (b.title !== say) { b.title = say; b.setAttribute('aria-label', 'recorded move: ' + say); b.textContent = mine.length > 1 ? mine.length : ''; } }
}
/* RECORD, by the channel's name: the loop of moves is the channel's, so the
   button is too, and it stays put whatever part is open */
function header() {
  const b = $('ss-rec'), v = ST.view(); if (!b || !v) return; const on = !v.master && recOn(v.pi);
  ST.put(b, 'lz-rec' + (on ? ' on' : '') + (v.master ? ' gone' : ''), 'class'); ST.put(b.children[1], on ? 'Stop' : 'Rec dial');
}
$('ss-rec').addEventListener('click', () => { const v = ST.view(); if (v && !v.master) arm(v.pi, !recOn(v.pi), true); });
let WANT = null;                                     // a dial the editor is on its way to

/* ---- RECORD. Press it, turn a dial, let go: it loops. ---- */
let R0 = 0, RA = null, RT = 0;
function arm(pi, on, inside) {
  if (on) {
    if (inside && S.layer < 2) ST.enter();
    if (!T.playing) ST.tap('Space', { key: ' ' });
    moveRec(pi, true); RT = performance.now(); R0 = pre(pi).modLoop._rev | 0;
    flash('recording moves: turn ' + (RA ? 'it' : 'any dial') + ' while the loop plays, let go and it loops      or hold tab while you turn');
  } else { const ml = pre(pi).modLoop, got = (ml._rev | 0) !== R0, e = ml.events[ml.events.length - 1]; if (MREC.pi === pi) moveRec(pi, false); else ml.state = 'on'; RA = null;
    flash(got ? 'the move is kept: it repeats every ' + bars(e ? moveLoop(pre(pi), evAddr(pre(pi), e)) : ml) + '      next time: hold tab while you turn' : 'nothing was turned, so nothing was recorded'); }
}
const bars = ml => ml.len === 4 ? 'bar' : lenSay(ml.len);
addEventListener('pointerup', () => { if (MREC.pi < 0) return; const pi = MREC.pi; setTimeout(() => { if (MREC.pi === pi && (pre(pi).modLoop._rev | 0) !== R0) arm(pi, false); }, 0); }, true);

/* ---- the panel ---- */
let P = null;                                        // { el, pi, a, sig, change }
/* THE LENGTH, CHOSEN FIRST (Gad, 2026-12-29: "so i can set the length in advance and also draw it") */
const LENS = [1, 2, 4, 8, 16, 32, 64], lenSay = n => n % 1 ? +(n * 4).toFixed(2) + (n === 0.25 ? ' step' : ' steps') : n % 4 ? n + (n === 1 ? ' beat' : ' beats') : n / 4 + (n === 4 ? ' bar' : ' bars');
/* DRAWING. The stroke is kept as a row of heights across the loop, so a fast hand leaves
   no holes and going back over it redraws it. ⇧ is a straight line from where you pressed. */
const DN = 512;
let DR = null, HOV = null;                           // the stroke under the hand; where the mouse is, 0..1
function wireDraw(cv, pi) {
  const box = cv.parentNode;                         // a little bigger than the picture: a stroke can start at the very edge, corners too
  const at = e => { const B = cv.getBoundingClientRect(); return { x: Math.max(0, Math.min(1, (e.clientX - B.x) / B.width)), y: Math.max(0, Math.min(1, 1 - (e.clientY - B.y - 6) / (B.height - 12))) }; };
  const put = q => { const D = DR, a = Math.round(q.x * DN), l = D.last, i0 = Math.round(l.x * DN), lo = Math.min(a, i0), hi = Math.max(a, i0);
    for (let n = lo; n <= hi; n++) D.y[n] = hi === lo ? q.y : l.y + (q.y - l.y) * (n - i0) / (a - i0); D.lo = Math.min(D.lo, lo); D.hi = Math.max(D.hi, hi); };
  box.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); if (recOn(pi)) arm(pi, false); box.setPointerCapture(e.pointerId); const q = at(e); DR = { id: e.pointerId, first: q, last: q, y: new Float32Array(DN + 1), lo: DN + 1, hi: -1, W: null, x0: e.clientX, y0: e.clientY }; HOV = q; });
  box.addEventListener('pointermove', e => {
    const q = at(e); HOV = q; const D = DR; if (!D || e.pointerId !== D.id) return;
    if (!D.W) { if (Math.hypot(e.clientX - D.x0, e.clientY - D.y0) < 3) return; D.W = moveDrawOn(pi, P.a); if (!D.W) { DR = null; return; } }
    if (e.shiftKey) { D.lo = DN + 1; D.hi = -1; D.last = D.first; put(q); }
    else { for (const c of e.getCoalescedEvents ? e.getCoalescedEvents() : []) { const z = at(c); put(z); D.last = z; } put(q); D.last = q; }
    const L = moveLoop(pre(pi), P.a).len, pts = []; for (let n = D.lo; n <= D.hi; n++) pts.push({ t: n / DN * L, u: D.y[n] });
    if (!moveDraw(D.W, pts)) DR = null;
  });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) box.addEventListener(n, e => { if (!DR || e.pointerId !== DR.id) return; const had = !!DR.W; DR = null; if (P) P.sig = ''; if (!had) flash('drag across to draw how it moves'); });
  box.addEventListener('pointerleave', () => { if (!DR) HOV = null; });
}
function close() { DR = HOV = null; if (P) { P.el.remove(); P = null; } }
function open(c, i) {
  const a = addr(c, i); if (!a) return;
  if (P && sameAddr(P.a, a)) { close(); return; }
  close();
  const el = document.createElement('div'); el.className = 'mv-p'; el.id = 'mv-p'; el.style.setProperty('--hue', HUE[c.pi]); document.body.appendChild(el);
  el.addEventListener('pointerdown', e => e.stopPropagation());
  P = { el, pi: c.pi, a, sig: '', change: -1 }; draw();
}
/* the panel's dial, wherever the last rebuild put it */
function dial() {
  const L = ST.lens(); if (!P || !L || L.pi !== P.pi || S.mSel) return null;
  const i = (L.dials || []).findIndex((d, n) => { const m = L.cells && L.cells[n] && L.cells[n].mv; return m && m.a && sameAddr(m.a, P.a); });
  return i < 0 ? null : { c: L, i, d: L.dials[i], cell: L.cells[i] };
}
/* each source's own one control: how fast, how long */
const OWN = { 1: 'tmul', 2: m => Math.round(m.syn || 0) === 1 ? 'rdiv' : 'rate', 5: m => Math.round(m.syn || 0) === 1 ? 'rdiv' : 'rate', 7: 'fch' };
const OWNW = { tmul: 'time', rdiv: 'every', rate: 'speed', fch: 'channel' };
const own = m => { const k = typeof OWN[m.src] === 'function' ? OWN[m.src](m) : OWN[m.src]; if (!k) return null; const ps = paramsFor(modMi(), m), px = ps.findIndex(s => s.key === k); return px < 0 ? null : { k, px, sp: ps[px] }; };
const ownTxt = (m, o) => fmtVal(o.sp, o.sp.get ? o.sp.get(m) : m[o.k]);
function draw() {
  const at = dial(); if (!at) { close(); return; }
  const { d, cell } = at, m = cell.mv, pi = P.pi, ml = moveLoop(pre(pi), P.a), rec = recOn(pi);
  const sg = m.by.map(b => b.si + ':' + b.ri + ':' + b.m.src + (own(b.m) || {}).k).join() + '|' + (m.lane ? m.lane.k : '') + '|' + rec + '|' + P.change + '|' + ml.len + '|' + T.playing + '|' + HOLD.tab;
  if (sg !== P.sig && !DR) {                         // never rebuilt under a stroke
    P.sig = sg;
    const chips = (t, act) => `<div class="mv-add"><span>${t}</span>${SRCS.map(([k, n, say]) => `<button type="button" data-${act}="${MSRC.indexOf(k)}" title="${say}">${n}</button>`).join('')}</div>`;
    P.el.innerHTML = `<header><b>${esc(pn(P.a))}</b><span id="mv-v"></span><button type="button" class="mv-x" aria-label="Close">×</button></header>`
      + (m.mod ? `<h4>Moves by itself</h4>` + m.by.map((b, n) => { const o = own(b.m); return `<div class="mv-r" data-n="${n}"><button type="button" class="mv-s" data-chg="${n}" title="change what moves it">${esc(srcName(b.m.src))}</button><i class="mv-bar" title="how far: drag"><u></u><em></em></i><b class="mv-a"></b>`
          + (o ? `<span class="mv-o" title="drag up or down">${OWNW[o.k] || ''} <b></b></span>` : '<span class="mv-o"></span>') + `<button type="button" class="mv-go" title="open this modulator">open</button><button type="button" class="mv-del" title="stop this moving it" aria-label="Remove">×</button></div>`; }).join('')
        + (P.change >= 0 && m.by[P.change] ? chips('change to', 'to') : chips('add', 'add')) : '')
      + (m.rec ? `<h4>Drawn or recorded</h4><div class="mv-len"><span>lasts</span>${(LENS.includes(ml.len) ? LENS : [...LENS, ml.len].sort((x, y) => x - y)).map(n => `<button type="button" data-len="${n}"${n === ml.len ? ' class="on"' : ''}>${lenSay(n)}</button>`).join('')}${LENS.includes(ml.len) ? '<em><kbd>tab</kbd> + ↑↓ ←→</em>' : ''}</div><div class="mv-rec2"><div class="mv-cw"><canvas id="mv-c"></canvas></div><button type="button" class="mv-arm${rec ? ' on' : ''}"><b></b>${rec ? 'Stop' : m.lane ? 'Record again' : 'Record'}</button></div>`
        + `<p>${HOLD.tab ? '<span>↑↓ twice as long, or half. ←→ one step. Or turn the dial to record it.</span>' : rec ? '<span>Now turn the dial. Let go and the move loops. Next time, hold <kbd>tab</kbd> while you turn: no button needed.</span>' : m.lane ? `<span>Draw over any part to change it. <kbd>⇧</kbd> makes a straight line.</span><button type="button" class="mv-clr">remove</button>` : '<span>Draw it here. Or press record, or hold <kbd>tab</kbd>, and turn the dial. It repeats by itself.</span>'}</p>` : `<p class="mv-no">${isKit(pre(pi)) ? 'One drum in a kit cannot record its moves yet.' : ''}</p>`);
    wirePanel(m, pi); place(at);
  }
  ST.put($('mv-v'), d.txt);
  P.el.querySelectorAll('.mv-r').forEach((r, n) => { const b = m.by[n]; if (!b) return; const v = b.rt.amt || 0, u = r.querySelector('u');
    u.style.left = (v < 0 ? 50 + v / 4 : 50) + '%'; u.style.width = Math.abs(v) / 4 + '%'; r.querySelector('.mv-a').textContent = (v > 0 ? '+' : '') + Math.round(v) + '%';
    const o = own(b.m), ot = r.querySelector('.mv-o b'); if (o && ot) ot.textContent = W.opt('mod', o.sp.lbl, ownTxt(b.m, o)); r.classList.toggle('off', !!b.m.off); });
}
function wirePanel(m, pi) {
  const q = s => P.el.querySelectorAll(s);
  q('.mv-x')[0].addEventListener('click', close);
  q('[data-add]').forEach(b => b.addEventListener('click', () => { moverAdd(pi, P.a, +b.dataset.add); }));
  q('[data-to]').forEach(b => b.addEventListener('click', () => { const x = m.by[P.change]; P.change = -1; if (x) moverSrc(pi, x.si, +b.dataset.to); }));
  q('[data-chg]').forEach(b => b.addEventListener('click', () => { P.change = P.change === +b.dataset.chg ? -1 : +b.dataset.chg; draw(); }));
  q('.mv-r').forEach((r, n) => {
    const b = m.by[n], bar = r.querySelector('.mv-bar');
    const set = e => { const B = bar.getBoundingClientRect(); let v = ((e.clientX - B.x) / B.width * 4 - 2) * 100; if (Math.abs(v) < 6) v = 0; moverAmt(pi, b.si, b.ri, v); };
    bar.addEventListener('pointerdown', e => { bar.setPointerCapture(e.pointerId); set(e); bar._d = 1; }); bar.addEventListener('pointermove', e => { if (bar._d) set(e); });
    for (const n2 of ['pointerup', 'pointercancel']) bar.addEventListener(n2, () => { bar._d = 0; });
    bar.addEventListener('wheel', e => { e.preventDefault(); moverAmt(pi, b.si, b.ri, (b.rt.amt || 0) + (e.deltaY < 0 ? 5 : -5)); }, { passive: false });
    const o = own(b.m); if (o) ST.dial(r.querySelector('.mv-o'), { px: 8, down: () => pushUndo('modulator'), step: (dd, e) => { const o2 = own(b.m); writeParam(pi, modMi(), b.si, o2.px, adjust(o2.sp, o2.sp.get ? o2.sp.get(b.m) : b.m[o2.k], dd, e.shiftKey ? 10 : 1)); dirtySave = true; } });
    r.querySelector('.mv-go').addEventListener('click', () => { const si = b.si; close(); mouseFocus('mod', modMi()); mouseFocus('sl', si); });
    r.querySelector('.mv-del').addEventListener('click', () => moverDrop(pi, b.si, b.ri));
  });
  const ar = q('.mv-arm')[0]; if (ar) ar.addEventListener('click', () => { const on = !recOn(pi); RA = on ? P.a : null; arm(pi, on); });
  const cl = q('.mv-clr')[0]; if (cl) cl.addEventListener('click', () => { if (m.lane) moveClear(pi, m.lane.k); });
  q('[data-len]').forEach(b => b.addEventListener('click', () => moveLenTo(pi, P.a, +b.dataset.len)));
  const cv = $('mv-c'); if (cv) wireDraw(cv, pi);
}
/* over the dial, never on it: you turn it while the panel is up */
function place(at) { const b = at.cell.el.getBoundingClientRect(), w = P.el.offsetWidth, h = P.el.offsetHeight, up = b.top - h - 10 >= 8;
  let x = b.left + b.width / 2 - w / 2, y = b.top - h - 10;
  /* no room above it: beside it, so the dial stays in sight and in reach */
  if (!up) { x = b.right + 10 + w <= innerWidth - 8 ? b.right + 10 : b.left - w - 10; y = Math.max(8, b.bottom - h); }
  P.el.style.left = Math.max(8, Math.min(innerWidth - w - 8, x)) + 'px'; P.el.style.top = y + 'px'; }
addEventListener('pointerdown', e => { if (P && !e.target.closest('#ss-lens .ss-d')) close(); });
addEventListener('keydown', e => { if (e.code !== 'Escape') return; if (P || AIM) { close(); AIM = null; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
addEventListener('resize', close);
/* a modulator's own header: one more dial for it */
document.getElementById('ss-lens').addEventListener('click', e => { if (!e.target.closest('.lz-aim')) return; const L = ST.lens(); if (!L) return;
  AIM = { pi: L.pi, si: L.si }; flash('now open any sound part and click “aim here” on a dial      esc cancels'); });

ST.texts.push(() => {
  marks(); header();
  if (MREC.pi >= 0 && !recOn(MREC.pi)) { MREC.pi = -1; RA = null; }     // an undo or a stop put the loop back by itself
  if (MREC.pi >= 0 && !T.playing && performance.now() - RT > 1500) arm(MREC.pi, false);     // the loop was stopped: so is the recording
  if (AIM && (S.mSel || chOf() !== AIM.pi || S.layer < 2)) AIM = null;
  if (WANT) { const L = ST.lens(), i = L && L.cells ? L.cells.findIndex(c => c && c.mv && sameAddr(c.mv.a, WANT)) : -1; if (i >= 0) { const w = WANT; WANT = null; if (!P || !sameAddr(P.a, w)) open(L, i); } else if (S.layer < 2) WANT = null; }
  if (P) draw();
});
ST.measures.push(r => { const at = P && dial(); if (at) place(at); });
ST.draws.push(g => {
  const cv = P && $('mv-c'); if (!cv) return;
  const dp = devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * dp)) { cv.width = Math.round(w * dp); cv.height = Math.round(h * dp); }
  const q = cv.getContext('2d'); q.setTransform(dp, 0, 0, dp, 0, 0); q.clearRect(0, 0, w, h);
  const ml = moveLoop(pre(P.pi), P.a), l = laneOf(P.pi, P.a), nb = Math.round(ml.len); q.fillStyle = C.wl; for (let n = 1; n < nb && nb <= 64; n++) q.fillRect(n / nb * w, 0, n % 4 ? 0.5 : 1.5, h);
  if (l) across(q, { x: 0, y: 4, w, h: h - 8 }, P.pi, l, '#FF8A80'); else { const p = phase(ml); if (p >= 0) { q.fillStyle = '#FF8A80'; q.fillRect(p * w, 0, 1.5, h); }
    /* nothing yet: where the dial rests */
    const at = dial(); if (at && at.d.n != null) { q.strokeStyle = '#FF8A8066'; q.lineWidth = 1.5; q.setLineDash([4, 5]); q.beginPath(); q.moveTo(0, 6 + (1 - at.d.n) * (h - 12)); q.lineTo(w, 6 + (1 - at.d.n) * (h - 12)); q.stroke(); q.setLineDash([]); } }
  /* what the dial would read where the mouse is */
  if (HOV) { const at = autoWhere(pre(P.pi), P.a); if (at) { let v = spanVal(at.spec, HOV.y); if (stepSpec(at.spec)) v = Math.round(v); const M = MODULES[at.mi], s = String(W.opt(M ? M.id : '', at.spec.lbl, fmtVal(at.spec, v))), x = HOV.x * w, y = 6 + (1 - HOV.y) * (h - 12);
    q.fillStyle = '#FFFFFF30'; q.fillRect(x - 0.5, 0, 1, h); q.fillStyle = '#FFFFFF'; q.beginPath(); q.arc(x, y, 4, 0, 6.2832); q.fill();
    q.font = '600 12px ' + (getComputedStyle(cv).fontFamily || 'sans-serif'); q.textBaseline = 'middle'; const tw = q.measureText(s).width, tx = x + 12 + tw > w - 4 ? x - 12 - tw : x + 12; q.fillStyle = '#000000B0'; q.fillRect(tx - 5, Math.max(1, Math.min(h - 19, y - 9)), tw + 10, 18); q.fillStyle = '#FFFFFF'; q.fillText(s, tx, Math.max(10, Math.min(h - 10, y))); } }
});
ST.mv = { seen: () => P && P.el.isConnected && $('mv-c') ? { pi: P.pi, a: P.a, n: pn(P.a), len: lenSay(moveLoop(pre(P.pi), P.a).len) } : null, chip, arc, down, open, close, addr, arm, get panel() { return P; } };
})();
