"use strict";
/* =====================================================================
   TEN · Studio — step 2: the channel grid.
   Ten columns in the order of the digit row (1…9, then the master on 0), each
   one a lane at ITS OWN length: a 12-step perc and a 32-step lead end level,
   because each divides the same height by its own step count.

   The DOM holds what is read (the digit, the name, the preset); the canvas
   holds what moves (steps, playhead, level, volume). Clicking a column asks
   the keyboard handler to press that digit — the mouse never gets its own
   way of selecting.
   ===================================================================== */
(function(){
const ST = window.STUDIO, put = ST.put;
const ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
const HUE = ST.HUE, C = ST.C;

const host = document.getElementById('st-grid');
host.innerHTML = ORDER.map(i => `
  <div class="sg-gc" id="gc${i}" data-ch="${i}" style="--hue:${HUE[i]}">
    <div class="sg-gh"><span class="sg-gk">${i}</span><div class="sg-gn"><b id="gn${i}"></b><span id="gs${i}"></span></div></div>
    <div class="sg-gl" id="gl${i}"></div>
    <div class="sg-gf" id="gf${i}"></div>
  </div>`).join('');

/* the mouse picks a channel by pressing its digit, through the real handler */
let footDragged = false;        // a drag on a foot is a mix move, not a channel pick
/* a double click on a channel opens its sound, as it does on a track anywhere */
host.addEventListener('dblclick', e => {
  const c = e.target.closest('.sg-gc'); if (!c || e.target.closest('.sg-gf') || S.curPreset !== +c.dataset.ch || S.mSel) return;
  const i = +c.dataset.ch, l = e.target.closest('.sg-gl');
  if (!l || !byHand(i)) { STUDIO.enter(); return; }
  if (wasOn !== i) return;                      // the first of the two clicks only came to this channel
  const h = hitAt(i, e);
  if (h.ev) handDrop(i, h.ev); else handAdd(i, h.t, h.midi);
});
host.addEventListener('click', e => {
  if (dragged) { dragged = false; return; }
  if (footDragged && e.target.closest('.sg-gf')) { footDragged = false; return; }
  const c = e.target.closest('.sg-gc'); if (!c) return;
  const code = 'Digit' + c.dataset.ch;
  /* ⇧ click picks channels out, as right ⇧ and the digit do */
  if (e.shiftKey && +c.dataset.ch) { ST.chord(['ShiftRight', code]); return; }
  document.dispatchEvent(new KeyboardEvent('keydown', { code, key: c.dataset.ch, bubbles: true }));
  document.dispatchEvent(new KeyboardEvent('keyup', { code, key: c.dataset.ch, bubbles: true }));
});

/* ---- THE NOTES, WITH THE MOUSE ---- on the channel you are on: drag a note to
   move it (down the lane is later, across is higher), pull its lower end to make
   it longer, double click it away, double click an empty place for a new one.
   The engine's own handAdd / handMove / handDrop do it, each with its undo. The
   place and the pitch are read off the very numbers the lane is drawn with. */
const GEO = {};                                // per channel, what the last frame drew: lo, hi, width of a semitone
let DRAG = null, HOV = null, dragged = false, wasOn = -1;
const byHand = i => !!i && !isAudioCh(i) && !isGranCh(i) && !!lane(i) && pat().state !== 'rec';
const isDrumCh = i => { const p = S.presets[i]; return !!p && !isKit(p) && isDrumCat(p.cat); };
/* the note to write so that this pitch is HEARD: key, chord and octave all bend it */
function rawFor(i, want, dir) {                 // between two notes of the scale: the one you are dragging towards
  let best = want, d = 1e9;
  for (let m = want - 48; m <= want + 48; m++) { const o = heardMidi(i, m) - want, e = Math.abs(o) * 100 - (dir || 0) * o * 10 + Math.abs(m - want) * 0.01; if (e < d) { d = e; best = m; } }
  const h = heardMidi(i, best), clean = isKit(S.presets[i]) ? h : h - trFor(i);      // written as it is heard, so it is still that note when the key is off
  return heardMidi(i, clean) === h ? clean : best;
}
function hitAt(i, e) {
  const l = lane(i), G = GEO[i], b = document.getElementById('gl' + i).getBoundingClientRect(); if (!l || !G) return {};
  const x = e.clientX - b.left, y = e.clientY - b.top, len = l.len;
  let best = null, bd = 1e9, end = false;
  for (const ev of l.events) {
    if (ev.t < 0 || ev.t >= len) continue;
    const nx = 3 + (heardMidi(i, ev.midi) - G.lo) * G.w, top = ev.t / len * b.height, h = Math.max(5, Math.min(b.height - top, (ev.dur || 0.25) / len * b.height));
    if (x < nx - 3 || x > nx + G.w + 3 || y < top - 3 || y > top + h + 3) continue;
    const d = Math.abs(x - nx - G.w / 2) + Math.abs(y - top) * 0.1; if (d < bd) { bd = d; best = ev; end = h > 16 && y > top + h - 6; }
  }
  if (best) return { ev: best, end };
  const gr = l.grid || 0.25, t = Math.max(0, Math.min(len - gr, Math.floor(y / b.height * len / gr + 1e-6) * gr)), one = isDrumCh(i);
  const pitch = one ? null : Math.max(G.lo, Math.min(G.hi, G.lo + Math.floor((x - 3) / G.w)));
  const midi = one ? (l.events[0] ? l.events[0].midi : KBBASE + S.oct * 12) : rawFor(i, pitch);
  return { t, midi, heard: heardMidi(i, midi) };
}
host.addEventListener('pointerdown', e => {
  const c = e.target.closest('.sg-gc'); dragged = false; if (!c || e.button) return;
  const i = +c.dataset.ch, on = S.curPreset === i && !S.mSel;
  if (e.detail < 2 && performance.now() - lastDown > 450) wasOn = on ? i : -1; lastDown = performance.now();
  if (!on || e.shiftKey || !e.target.closest('.sg-gl') || !byHand(i)) return;
  const l = lane(i), h = hitAt(i, e);
  if (pat().state === 'edit' && !h.ev && h.t !== undefined) mouseFocus('cell', Math.floor(h.t / cellOf(l) + 1e-6));      // placing by step: the line goes where you click
  if (!h.ev) return;
  DRAG = { i, ev: h.ev, end: h.end, x: e.clientX, y: e.clientY, t: h.ev.t, dur: h.ev.dur || 0.25, midi: h.ev.midi, heard: heardMidi(i, h.ev.midi), w: GEO[i].w, live: false };
});
let lastDown = -1e9;
host.addEventListener('pointermove', e => {
  if (DRAG) {
    const D = DRAG, l = lane(D.i), H = document.getElementById('gl' + D.i).offsetHeight, dx = e.clientX - D.x, dy = e.clientY - D.y;
    if (!D.live) { if (Math.hypot(dx, dy) < 5) return; D.live = true; dragged = true; handGrab(); try { host.setPointerCapture(e.pointerId); } catch (_) {} }
    const gr = l.grid || 0.25, raw = dy / H * l.len, dt = e.metaKey ? raw : Math.round(raw / gr) * gr;      // ⌘ is the fine step here too
    const semi = D.end ? 0 : Math.round(dx / D.w), midi = semi ? rawFor(D.i, D.heard + semi, Math.sign(semi)) : D.midi;
    const t = D.end ? D.t : Math.max(0, Math.min(l.len - gr, D.t + dt)), dur = D.end ? Math.max(e.metaKey ? 0.05 : gr, D.dur + dt) : D.dur;
    if (t !== D.ev.t || midi !== D.ev.midi || dur !== D.ev.dur) handMove(D.i, D.ev, t, midi, dur);
    return;
  }
  const c = e.target.closest('.sg-gl'), i = c ? +c.id.slice(2) : 0;
  HOV = c && i === S.curPreset && !S.mSel && byHand(i) && !e.buttons ? { i, ...hitAt(i, e) } : null;
  if (c) c.style.cursor = HOV ? (HOV.ev ? (HOV.end ? 'ns-resize' : 'grab') : 'default') : '';
});
const drop = () => { if (DRAG && DRAG.live) setTimeout(() => { dragged = false; }, 0); DRAG = null; };
host.addEventListener('pointerup', drop); host.addEventListener('pointercancel', drop); addEventListener('blur', drop);
host.addEventListener('pointerleave', () => { HOV = null; });
/* for ui/teach.js: what the mouse is over in a lane */
ST.noteAt = () => HOV && HOV.i === S.curPreset && !S.mSel ? HOV : null;
function handDraw(g, A, i, l) {
  const G = GEO[i], at = DRAG && DRAG.i === i ? { ev: DRAG.ev } : HOV && HOV.i === i ? HOV : null; if (!G || !at) return;
  const ev = at.ev, t = ev ? ev.t : at.t, m = ev ? heardMidi(i, ev.midi) : at.heard; if (t === undefined || (ev && !l.events.includes(ev))) return;
  const x = A.x + 3 + (m - G.lo) * G.w, y = A.y + t / l.len * A.h, h = Math.min(A.y + A.h - y, Math.max(5, (ev ? ev.dur || 0.25 : l.grid || 0.25) / l.len * A.h - 1));
  g.save(); g.strokeStyle = ev ? '#FFFFFF' : '#FFFFFF80'; g.lineWidth = ev ? 2 : 1; if (!ev) g.setLineDash([3, 2]);
  rr(g, x, y, Math.max(3, G.w - 1.5), h, 3); g.stroke(); g.restore();
}

/* the foot is the fader AND the pan pot in one picture, as the old meter is:
   drag up/down for level, across for pan, wheel for level — through the
   engine's own meterNudge, one undo point per drag */
for (const i of ORDER) {
  if (i === 0) continue;
  ST.dial(document.getElementById('gf' + i), { px: 4, axes: 'xy',
    down: e => { if (e.type === 'pointerdown') footDragged = false; pushUndo('mix'); },
    step: (d, e, ax) => (footDragged = true, meterNudge(i, ax === 'y' ? d * (e.shiftKey ? 10 : 1) : 0, ax === 'x' ? d * (e.shiftKey ? 5 : 1) : 0)) });
}

const pat = () => S.patterns && S.patterns[S.editPat];
const lane = i => { const p = pat(); return p && p.lanes[i]; };
const soloing = () => CHANS().some(i => lane(i) && lane(i).solo);
const audible = i => { const l = lane(i); return !!l && !l.mute && (!soloing() || l.solo || i === 0); };

/* ---- text: names, presets, who is selected, who is silent, who records ---- */
ST.texts.push(() => {
  const p = pat(), rec = !!(p && p.state === 'rec'), uk = !rec && !S.mSel && ST.unkept();
  /* which letter a channel is on is only news once a second one exists */
  const many = ORDER.some(i => i && (S.clipAt[i] || (S.clips && S.clips[i] && Object.keys(S.clips[i]).some(k => +k && S.clips[i][k]))));
  for (const i of ORDER) {
    const pr = i === 0 ? null : S.presets[i];
    /* the preset's own name in bold (the category alone said "Kik" over
       "Kick"), and under it the clip it is playing — engineOf() calls a kick
       a synth, which is true and tells you nothing */
    put(document.getElementById('gn' + i), i === 0 ? 'Master' : (pr && ST.word.name(pr.name)) || 'Ch ' + i);
    const l = lane(i);
    const sub = i === 0 ? (!many && !S.sceneAt ? '' : 'scene ' + CLIPKEYS[S.sceneAt | 0].toUpperCase())
      : uk && uk.pi === i ? 'tab keeps ' + uk.n
      : (rec && i === S.curPreset && !S.mSel ? '● REC ' + CLIPKEYS[S.clipAt[i] | 0].toUpperCase()
        : [many || S.clipAt[i] ? 'clip ' + CLIPKEYS[S.clipAt[i] | 0].toUpperCase() : '', l && l.mute ? 'muted' : l && l.solo ? 'solo' : ''].filter(Boolean).join(' · '));
    put(document.getElementById('gs' + i), DRAGA.on && i && i === dragTgt() ? 'drop here' : sub);
    const sel = i === 0 ? !!S.mSel : (i === S.curPreset && !S.mSel);
    const cls = 'sg-gc' + (sel ? ' sg-sel' : '') + (sel && rec ? ' sg-rec' : '') + (uk && uk.pi === i ? ' sg-keep' : '') + (!audible(i) && i ? ' sg-dim' : '')
      + (l && l.solo ? ' sg-solo' : '') + (CHSEL.has(i) ? ' sg-pick' : '')
      + (DRAGA.on && i && i === dragTgt() ? ' sg-drop' : '');
    put(document.getElementById('gc' + i), cls, 'class');
  }
});

/* AN EMPTY CLIP OFFERS THE ONE YOU CAME FROM. A second version nearly always
   begins as the first, so the offer stands in the empty lane until something is in it */
const CAME = {}, LASTAT = {}, notesIn = (i, k) => { const c = S.clips && S.clips[i] && S.clips[i][k]; return !!(c && c.lane && c.lane.events && c.lane.events.length); };
const from = document.createElement('button'); from.type = 'button'; from.id = 'sg-from'; let fromK = -1;
for (const t of ['pointerdown', 'dblclick']) from.addEventListener(t, e => e.stopPropagation());
from.addEventListener('click', e => { e.stopPropagation(); if (fromK >= 0) clipFrom(S.curPreset, fromK); ST.moved(); });
ST.texts.push(() => {
  for (const i of ORDER) if (i) { const at = S.clipAt && S.clipAt[i] || 0; if (LASTAT[i] !== undefined && LASTAT[i] !== at) CAME[i] = LASTAT[i]; LASTAT[i] = at; }
  const i = S.curPreset, l = lane(i), box = document.getElementById('gl' + i); let k = -1;
  if (box && l && !l.events.length && !S.mSel && S.layer === 1 && !isAudioCh(i) && !isGranCh(i) && pat().state === 'on' && !ST.unkept() && box.offsetHeight > 200)
    k = CAME[i] !== undefined && notesIn(i, CAME[i]) ? CAME[i] : CLIPKEYS.split ? CLIPKEYS.split('').findIndex((_, n) => notesIn(i, n)) : CLIPKEYS.findIndex((_, n) => notesIn(i, n));
  if (k === fromK && (k < 0 || from.parentNode === box)) return;
  fromK = k; if (k < 0) { from.remove(); ST.moved(); return; }
  from.textContent = 'copy clip ' + CLIPKEYS[k].toUpperCase(); box.appendChild(from); ST.moved();
});

/* the pill under the name is the key: a click on it keeps them too */
addEventListener('pointerdown', e => { if (e.button || !e.target.closest('.sg-keep .sg-gn span')) return; e.preventDefault(); e.stopPropagation(); ST.tap('Tab', { key: 'Tab' }); }, true);

/* ---- measure: where each lane and foot sits ---- */
let R = {};
ST.measures.push(r => {
  R = {};
  for (const i of ORDER) R[i] = { lane: r(document.getElementById('gl' + i)), foot: r(document.getElementById('gf' + i)) };
});

/* ---- levels: our own peak follower, decaying by TIME, not by frame —
   chLevel() decays per call, which at 120 fps is four times faster than the
   old 30 fps face it was tuned for ---- */
const buf = new Float32Array(256), PK = ST.level = {};
let lastLv = 0;
function levels(now) {
  const dt = lastLv ? Math.min(0.1, (now - lastLv) / 1000) : 0; lastLv = now;
  const k = Math.exp(-dt / 0.18);
  for (const i of ORDER) {
    const an = i === 0 ? engine.mAn : engine.buses[i] && engine.buses[i].an;
    let mx = 0;
    if (an && (i === 0 || audible(i))) {
      an.getFloatTimeDomainData(buf);
      for (let n = 0; n < buf.length; n++) { const a = buf[n] < 0 ? -buf[n] : buf[n]; if (a > mx) mx = a; }
    }
    PK[i] = Math.max(mx, (PK[i] || 0) * k);
  }
}

function rr(g, x, y, w, h, r) {
  r = Math.min(r, h / 2, w / 2);
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

/* A TAKE IN ITS LANE (Gad, 2026-12-15: "you also need to do the audio channel
   visualizer"). Time runs down here like in every other lane, so the wave is
   drawn as the LOOP hears it: row by row, the place in the take the tape is at
   on that beat, wrapped round the crop the way every cursor wraps. The line
   that crosses the desk crosses the sound you are hearing. The whole take, crop
   and all, is in the editor. A take being recorded is drawn where it will land. */
const TAKEAT = ST.takeAt = [];            // per channel: loop position 0..1 → place in the take (the probe checks it against the cursor)
function takeLane(g, A, i, l, hue) {
  const Dw = STUDIO.draw, pre = S.presets[i], au = pre.au || {}, L = l.len || 4, keep = g.globalAlpha, rec = engine.audRec;
  const B = { x: A.x + 4, y: A.y, w: A.w - 8, h: A.h };
  if (rec && rec.pi === i && rec.pks) {
    const sr = AC.sampleRate, cl = Math.max(256, Math.round(L * spb() * sr)), p0 = fmod(rec.startBeat - editAnchor(), L) * spb() * sr - (rec.lat ?? AUDLATC);
    const N = rec.pks.length, at = k => fmod(p0 + k * rec.blk, cl) / cl, mid = B.x + B.w / 2;
    g.fillStyle = '#FF5A50'; g.beginPath();
    for (let k = Math.max(0, N - Math.ceil(cl / rec.blk)); k < N; k++) { const h = Math.max(0.75, Math.min(1, rec.pks[k]) * B.w / 2); g.rect(mid - h, B.y + at(k) * B.h, h * 2, Math.max(1, rec.blk / cl * B.h)); }
    g.fill(); g.fillRect(A.x, B.y + at(N) * B.h - 1, A.w, 2);
    return true;
  }
  const buf = engine.audBuf[i] || (engine.granBuf || [])[i];
  if (isGranCh(i) && Math.round((pre.gr || {}).live || 0) === 1) {          // a live ring: what the cloud is holding
    const st = engine.gn && engine.gn[i] && engine.gn[i].stat, env = (st && st.renv) || []; if (!env.length) return false;
    g.fillStyle = hue; g.globalAlpha = keep * 0.8; env.forEach((v, k) => { const h = Math.max(0.75, v * B.w / 2); g.fillRect(B.x + B.w / 2 - h, B.y + k / env.length * B.h, h * 2, Math.max(1, B.h / env.length - 1)); });
    g.globalAlpha = keep; if (Number.isFinite(st.rw)) { g.fillStyle = '#FF5A50'; g.fillRect(A.x, B.y + st.rw * B.h, A.w, 2); }
    return true;
  }
  if (!buf) return false;
  const W = audWin(au), D9 = buf.duration, dur = Math.max(1e-6, (W.hi - W.lo)), semis = Math.round(au.pmode || 0) ? 0 : (au.semis || 0);
  const rate = audRate(au, dur * D9, L * spb()) * (W.rev ? -1 : 1) * Math.pow(2, semis / 12), perBeat = spb() * rate / D9;
  const a0 = rate < 0 ? W.hi : W.lo, at = u => { const x = Math.min(u, 0.99999) * L * perBeat; return rate < 0 ? a0 - fmod(-x, dur) : a0 + fmod(x, dur); };
  TAKEAT[i] = at;
  const run = autoCur(pre);                // off: only your keys play it, so it is a picture, not a part
  Dw.take(g, B, Dw.peaks(buf), at, () => run, Math.max(0, Math.min(1, au.gain ?? 0.9)), hue, true);
  return true;
}

/* ---- WHAT YOU JUST PLAYED, BEFORE IT IS KEPT ---- the engine remembers every note
   (retroBuf) and tab turns the last of them into the loop, but nothing on screen
   said so. These are the notes a tap of tab would take, where it would put them:
   the window and the anchor are retroCapture's own. Read only. ---- */
const SEEN = {}; let UK = null, ukSig = '', ukAt = 0;
ST.unkept = () => {
  const pi = S.layer >= 2 ? S.editSnd : S.curPreset, b = !S.mSel && retroBuf[pi], l = b && lane(pi); if (!b || !b.length || !l) return UK = null;
  const last = b.reduce((a, n) => Math.max(a, n.t), -1e9);
  if (pat() && pat().state === 'rec') SEEN[pi] = last;                        // already going into the loop
  if (SEEN[pi] > last) SEEN[pi] = last;
  const s = pi + '|' + b.length + '|' + last + '|' + RETRO.end[pi] + '|' + SEEN[pi] + '|' + l.len + '|' + l.auto + '|' + T.playing;
  if (s !== ukSig) {
    if (last !== (UK && UK.last)) ukAt = performance.now();
    ukSig = s; UK = null;
    if (last > (SEEN[pi] ?? -1e9) + 1e-6 && b.some(n => !n.kept)) {
      const p = retroTake(pi), ns = p ? p.seg.filter(n => n.midi !== undefined) : [];      // the engine's own answer to "what would tab keep"
      UK = { pi, L: p ? p.L : 4, last, n: ns.filter(n => !n.kept).length, notes: ns.map(n => ({ t: (((n.t - p.t0) % p.L) + p.L) % p.L, midi: n.midi, dur: n.dur || 0.25 })) };
      if (!UK.n) UK = null;
    }
  }
  if (UK) UK.age = performance.now() - ukAt;
  return UK && UK.age < 30000 ? UK : null;
};
function ghosts(g, A, u, hue) {
  const ms = u.notes.map(e => heardMidi(u.pi, e.midi)); let lo = Math.min(...ms), hi = Math.max(...ms);
  if (hi - lo < 4) { const c = Math.round((lo + hi) / 2); lo = c - 2; hi = c + 2; }
  const W = A.w - 6, w = W / (hi - lo + 1), nw = Math.max(3, w - 1.5);
  g.save(); g.globalAlpha = Math.min(1, (30000 - u.age) / 4000); g.strokeStyle = '#FFFFFFCC'; g.fillStyle = hue + '40'; g.lineWidth = 1.25;
  u.notes.forEach((e, k) => { const top = e.t / u.L * A.h, h = Math.min(A.h - top, Math.max(5, e.dur / u.L * A.h - 1)); rr(g, A.x + 3 + (ms[k] - lo) * w, A.y + top, nw, h, Math.min(3, nw / 2)); g.fill(); g.stroke(); });
  g.restore();
}

/* the moment tab takes them: the outlines fill, so the key and the notes are
   seen to be one thing. Half a second, over the notes themselves. */
let WAS = null, LAND = null;
function landed(g, A, i, uk, l, hue) {
  if (i !== S.curPreset) return;
  const sum = l.events.length + '|' + (l.events[0] ? l.events[0].t : '');
  if (uk) { WAS = { i, uk, sum }; return; }
  if (WAS) { if (WAS.i === i && WAS.sum !== sum) LAND = { i, uk: WAS.uk, at: performance.now() }; WAS = null; }
  if (!LAND || LAND.i !== i) return;
  const t = (performance.now() - LAND.at) / 600; if (t > 1) { LAND = null; return; }
  g.save(); g.globalAlpha = (1 - t) * 0.8; g.strokeStyle = '#FFFFFF'; g.lineWidth = 2; const s = t * 7;
  for (const e of l.events) { const y = A.y + e.t / l.len * A.h; rr(g, A.x + 3 - s / 2, y - s, A.w - 6 + s, 6 + s * 2, 4); g.stroke(); }
  g.restore();
}

/* ---- draw: every frame ---- */
ST.draws.push((g, pos) => {
  levels(performance.now());
  const p = pat(); if (!p) return;
  const rec = p.state === 'rec';
  for (const i of ORDER) {
    const box = R[i]; if (!box) continue;
    const l = lane(i), hue = HUE[i], A = box.lane;
    g.globalAlpha = (!audible(i) && i) ? 0.35 : 1;
    if (i === 0) {
      /* the master has no steps of its own: its column is the whole mix, as level */
      const lv = Math.pow(Math.min(1, PK[0] || 0), 0.5), bw = (A.w - 6) / 2;
      for (let k = 0; k < 2; k++) {
        const v = lv * (k ? 0.94 : 1), x = A.x + 2 + k * (bw + 2), h = (A.h - 4) * v;
        if (h < 1) continue;
        const gr = g.createLinearGradient(0, A.y + A.h, 0, A.y);
        gr.addColorStop(0, '#8CF0D255'); gr.addColorStop(0.8, '#8CF0D2'); gr.addColorStop(1, '#FF5A50');
        g.fillStyle = gr; rr(g, x, A.y + A.h - 2 - h, bw, h, 3); g.fill();
      }
    } else if (l && A.h > 4) {
      /* A PIANO ROLL PER LANE, as the old face drew it: time runs down, PITCH
         runs across. So a held note is a tall bar, a chord is marks side by
         side in one row, and a kit spreads its pads across the column instead
         of stacking them on one step. The range is the lane's own notes
         (at least five semitones), so a bassline uses the full width too. */
      const len = l.len, grid = l.grid || 0.25;
      const n = Math.max(1, Math.round(len / grid));
      const ph = T.playing && len > 0 ? (((pos % len) + len) % len) : -1;
      const cur = ph >= 0 ? Math.floor(ph / grid) : -1;
      const H = A.h, ch = H / n;
      /* the rows: one per step, beats a shade lighter, the playhead row lit */
            if (ch >= 3) for (let s = 0; s < n; s++) {
        const here = s === cur;
        if (!here && s % 4) continue;
        g.fillStyle = here ? (rec && i === S.curPreset ? '#5E2238' : C.w2) : C.w1;
        g.fillRect(A.x, A.y + s * ch, A.w, Math.max(1, ch - 1));
      }
      const tape = isAudioCh(i) || isGranCh(i) ? takeLane(g, A, i, l, hue) : false;
      if (i && ST.mv) ST.mv.down(g, A, i, len);       // recorded moves, as lines
      const evs = l.events.filter(e => e.t >= 0 && e.t < len - 1e-9);
      if (!evs.length) { const c = heardMidi(i, KBBASE + S.oct * 12); GEO[i] = { lo: c - 2, hi: c + 9, w: (A.w - 6) / 12 }; if (isDrumCh(i)) GEO[i] = { lo: c - 2, hi: c + 2, w: (A.w - 6) / 5 }; }
      if (evs.length) {
        let lo = Infinity, hi = -Infinity;
        const hm = e => heardMidi(i, e.midi);
        for (const e of evs) { const m = hm(e); if (m < lo) lo = m; if (m > hi) hi = m; }
        if (hi - lo < 4) { const c = Math.round((lo + hi) / 2); lo = c - 2; hi = c + 2; }
        /* under the mouse the range may grow and never shrinks, so what you are
           pointing at stays under the pointer */
        const K = GEO[i]; if (K && i === S.curPreset && ((DRAG && DRAG.i === i) || (HOV && HOV.i === i))) { lo = Math.min(lo, K.lo); hi = Math.max(hi, K.hi); }
        const span = hi - lo + 1, pad = 3, W = A.w - pad * 2;
        const nw = Math.max(2, W / span - (W / span > 5 ? 1.5 : 0));
        GEO[i] = { lo, hi, w: W / span };
        const dim = (!audible(i) && i) ? 0.35 : 1;
        for (const e of evs) {
          const x = A.x + pad + (hm(e) - lo) / span * W;
          const top = e.t / len * H, full = Math.max(2, (e.dur || 0.25) / len * H - 1);
          /* sounding = the playhead is inside it, wrapped tail included */
          const into = ph >= 0 ? (((ph - e.t) % len) + len) % len : -1;
          const on = into >= 0 && into < (e.dur || 0.25);
          g.globalAlpha = dim * (on ? 1 : 0.35 + 0.65 * (e.vel ?? 0.9));
          g.fillStyle = on ? '#FFFFFF' : hue;
          if (on) { g.shadowColor = hue; g.shadowBlur = 14; }
          /* a note held past the loop point re-enters at the top, where it is heard */
          const h1 = Math.min(full, H - top);
          rr(g, x, A.y + top, nw, h1, Math.min(4, nw / 2)); g.fill();
          if (nw > 5 && h1 > 4) { g.fillStyle = '#FFFFFF59'; g.fillRect(x + 2, A.y + top + 1, nw - 4, 1.5); g.fillStyle = '#1B173059'; g.fillRect(x + 2, A.y + top + h1 - 2, nw - 4, 2); g.fillStyle = on ? '#FFFFFF' : hue; }
          let over = full - h1;
          for (let k = 0; over > 0.5 && k < 4; k++) { const hh = Math.min(over, H); rr(g, x, A.y, nw, hh, Math.min(3, nw / 2)); g.fill(); over -= H; }
          g.shadowBlur = 0;
          /* where it BEGINS: a wrapped tail joining its own head is one bar that
             says nothing about when it was played, so the attack gets a line */
          if (full > ch * 1.5) { g.globalAlpha = dim; g.fillStyle = '#FFFFFF'; g.fillRect(x, A.y + top, nw, 1.5); }
        }
        g.globalAlpha = 1;
      }
      const uk = !rec && i === S.curPreset && ST.unkept(); if (uk && uk.pi === i && uk.notes.length) ghosts(g, A, uk, hue); landed(g, A, i, uk, l, hue);
      /* nothing here yet, and it is the one you are on: say how it starts */
      if (!uk && !tape && !l.events.length && !autoLanes(S.presets[i] || {}).length && i === S.curPreset && !S.mSel && H > 110 && A.w > 60) {
        const t = rec ? ['play', 'something'] : isAudioCh(i) ? ['no take yet', '', 'drop a file here', 'or hold esc + tab', 'to record'] : p.state === 'edit' ? [] : ['nothing yet', '', 'play, then tab'].concat(isGranCh(i) ? [] : ['or / rolls some', 'or double click']);   // the dice cannot write for a cloud
        g.textAlign = 'center'; g.textBaseline = 'middle';
        t.forEach((w, n) => { g.font = (n ? '500 ' : '600 ') + '11px Inter, sans-serif'; g.fillStyle = n ? '#BDB6D8' : '#E3DEF2'; g.fillText(w, A.x + A.w / 2, A.y + H / 2 + (n - (t.length - 1) / 2) * 16, A.w - 6); });
        g.textAlign = 'start'; g.textBaseline = 'alphabetic';
      }
      if (i === S.curPreset && !S.mSel) {
        /* PLACING BY STEP (left ⇧ P): the letters write here, so here is drawn */
        if (p.state === 'edit' && S.layer === 1) { const c = cellOf(l), k = curCell(l), y = A.y + k * c / len * H, h = Math.max(4, c / len * H); g.fillStyle = '#FFFFFF38'; g.fillRect(A.x, y, A.w, h); g.strokeStyle = '#FFFFFF'; g.lineWidth = 2; g.strokeRect(A.x + 1, y, A.w - 2, h); }
        handDraw(g, A, i, l);
      }
      if (ph >= 0) { g.fillStyle = rec && i === S.curPreset ? '#FF5A50' : '#FFFFFF55'; g.fillRect(A.x, A.y + ph / len * H, A.w, 1.5); }
    }
    /* the foot: stereo-less level (one peak, drawn as two bars for weight) and the volume line */
    const F = box.foot; g.globalAlpha = 1;
    if (F && F.h > 6) {
      const lv = Math.pow(Math.min(1, PK[i] || 0), 0.5), mh = F.h - 8;
      const bw = (F.w - 3) / 2;
      if (lv > 0.003) {
        const gr = g.createLinearGradient(0, F.y + mh, 0, F.y); gr.addColorStop(0, hue + '55'); gr.addColorStop(1, hue);
        g.fillStyle = gr;
        g.fillRect(F.x, F.y + mh * (1 - lv), bw, mh * lv);
        g.fillRect(F.x + bw + 3, F.y + mh * (1 - lv * 0.94), bw, mh * lv * 0.94);
      }
      const mx = i === 0 ? { lvl: S.mLvl ?? 0.8, pan: 0 } : ((S.presets[i] && S.presets[i].mix) || { lvl: 0.8, pan: 0 });
      g.fillStyle = C.tr; g.fillRect(F.x, F.y + F.h - 3, F.w, 3);
      g.fillStyle = i || !C.light ? hue : C.tk; g.fillRect(F.x, F.y + F.h - 3, F.w * Math.min(1, mx.lvl ?? 0.8), 3);
      const px = F.x + F.w * (0.5 + 0.5 * Math.max(-1, Math.min(1, mx.pan || 0)));
      g.fillStyle = C.tk; g.fillRect(px - 1, F.y + F.h - 6, 2, 9);
    }
  }
  g.globalAlpha = 1;
});

/* the canvas lies over the page: what the lane drew where the button stands goes */
let fromR = null;
ST.measures.push(r => { fromR = from.isConnected ? r(from) : null; });
ST.draws.push(g => { if (fromR && from.isConnected && S.layer === 1) g.clearRect(fromR.x, fromR.y, fromR.w, fromR.h); });

ST.moved();
})();
