"use strict";
/* =====================================================================
   TEN · Studio — the channel's sound: a CHAIN and a LENS.

   Gad, 2026-12-15: "still not happy with the placement of the strip and the
   slots are too buzy, especially on their top parts". Every slot used to show
   all of its wiring at once. Now:

     FOLDED         the sound and nothing else: which channel, engine, kind,
                    presets (Gad, 2026-12-15: "maybe the strips collapsed
                    version is just the engine/sound/preset selector"). Drawn by
                    ui/panels.js. What you reach for while playing is which
                    sound, not what is in it.
     OPEN           the same selector down the left, then the CHAIN on top: a
                    line of quiet tiles in the order the arrows walk, a picture,
                    a name, one number; a drag on a tile turns it. Under it the
                    LENS: one editor, always the same size, for the lit slot.
     PLAY / SHAPE   folded and open ARE the engine's own two depths. A held
                    scope opens it for as long as it is held. The channel's name
                    and its buttons come first in both, and the sound under or
                    beside them (Gad: "under the main title and stuff").
     MASTER         has no sound to pick: folded, it shows its effects
     LINKS          a lit mod marks the slots it moves; a dial that mods move
                    names them, and a click on a name goes to that mod

   The rule is unchanged: the mouse never writes engine state. A control
   first moves the engine's cursor to its card (mouseFocus mod/sl/msl), then
   focuses its param and turns it through the arrow (mouseBump) — the key's
   own path, step and undo. Lists come from the engine's own tables, so the
   strip cannot disagree with what the arrows walk.
   ===================================================================== */
(function(){
const ST = window.STUDIO, put = ST.put, HUE = ST.HUE, C = ST.C;
const word = ST.word;
const host = document.getElementById('st-strip');
host.className = ''; host.textContent = '';
host.innerHTML = `<div class="ss-snd"><div class="ss-brw" id="ss-brw"><div class="sb-e" id="sb-e"></div><div class="sb-two"><div class="sp-b" id="sb-k"></div><div class="sp-b" id="sp-pre-b"></div></div></div>
  <div class="ss-id"><span class="ss-key" id="ss-key"></span><b id="ss-title"></b><span class="ss-sub" id="ss-sub"></span><span class="ss-mx" id="ss-mx"><button type="button" id="ss-mute">Mute</button><button type="button" id="ss-solo">Solo</button><span class="mx" id="ss-vol"><i>Volume</i><u><b id="ss-volb"></b></u><em id="ss-volv"></em></span><span class="mx" id="ss-pan"><i>Pan</i><u class="c"><b id="ss-panb"></b></u><em id="ss-panv"></em></span></span><span class="ss-lp" id="ss-lp">Loop <button type="button" id="ss-lp1" aria-label="Loop half as long">−</button><b id="ss-lpv"></b><button type="button" id="ss-lp2" aria-label="Loop twice as long">+</button></span>
    <button type="button" id="ss-rec" class="lz-rec"><b></b><span>Rec dial</span><i>tab</i></button><div class="ss-go"><button type="button" id="ss-pv" title="previous preset" aria-label="Previous preset">‹</button><button type="button" id="ss-nx" title="next preset" aria-label="Next preset">›</button><button type="button" id="sp-save" title="save this sound to the library">save</button><button type="button" id="ss-fold"></button></div></div></div>
  <div class="ss-main"><div class="ss-cells" id="ss-cells"></div><div id="ss-lens"></div></div>`;
const bodyEl = document.getElementById('st-body');
const lensEl = document.getElementById('ss-lens');
const cellsEl = document.getElementById('ss-cells');
const $ = id => document.getElementById(id);

/* ---- reading the engine ---- */
const safe = (f, d) => { try { return f(); } catch (_) { return d; } };
/* THE ORDER OF THE STRIP: what makes the sound, what filters it, what moves it,
   then what it runs through (Gad, 2026-12-15: "effects should be after
   movements"). It is the engine's own order, and the engine's arrows ask here. */
ST.racks = () => MODULES.map((M, i) => i);
const RACKS = pi => ST.racks().map(mi => ({ M: MODULES[mi], mi })).filter(x => x.M.id && (x.M.id !== 'vox' || voxShown(pi)));   // no voices, no Voice tile
const PRSI = () => MODULES.findIndex(M => M.prs);
/* the cloud's defaults for a key a take was saved without — the old face's GDEF2 */
const GDEF = { pos: 0, spray: 0.05, size: 0.12, dens: 20, semis: 0, jit: 0, shape: 0.5, rev: 0.1, width: 0.5, scan: 1, gain: 0.8, fade: 0.06, flow: 0.5, dif: 0, live: 0, frz: 0, fb: 0, pmode: 0 };
const INFO = new Set(['ainfo', 'kinfo', 'ginfo']);
/* THE SOUND IS A BROWSER ON THE LEFT (Gad, 2026-12-15: "put them together as the
   main part on the left"): engine, kind and presets, drawn by ui/panels.js. What
   a channel sets up besides those (a pad's level, what a take's keys do) keeps
   the chain's first tile; a channel with nothing more has no such tile. */
const SIDE = new Set(['engine', 'type', 'model', 'kit', 'pad', 'sample', 'preset', 'kinfo']);
const inSide = (pre, lbl) => SIDE.has(lbl) || (lbl === 'prst' && pre.cat !== 'kit');

function norm(spec, v) {
  if (!spec || typeof v !== 'number' || !isFinite(v)) return null;
  if (spec.type === 'enum') { const n = (spec.opts || []).length; return n > 1 ? Math.max(0, Math.min(1, Math.round(v) / (n - 1))) : null; }
  const lo = spec.min, hi = spec.max;
  /* no range of its own: the engine's (destSpan). The cutoff and every time were
     read as 0..1 here, so a 117 Hz cutoff drew a full dial */
  if (typeof lo !== 'number' || typeof hi !== 'number' || hi <= lo) return spanPos(spec, v);
  let t = (v - lo) / (hi - lo);
  if ((spec.type === 'freq' || spec.type === 'time') && lo > 0) t = Math.log(v / lo) / Math.log(hi / lo);
  else if (spec.type === 'time') t = Math.sqrt(Math.max(0, t));
  return Math.max(0, Math.min(1, t));
}
const dOf = (sp, v, extra) => Object.assign({ sp, raw: v, lbl: sp.lbl, txt: safe(() => fmtVal(sp, v), '—'), n: norm(sp, v), bi: sp.min < 0 }, extra || {});

/* ---- what a slot IS, for its picture ---- */
const PLYK = new Set(['chord', 'arp', 'grv', 'euc', 'chc', 'vel', 'rndp', 'hmnz', 'flam', 'rtc', 'len', 'cyc', 'spry']);
const fxKind = t => ({ comp: 'comp', limit: 'comp', dly: 'dly', verb: 'verb', sat: 'sat', drv: 'sat', phase: 'swp', fla: 'swp', pha: 'swp', trm: 'swp', gate: 'gate', duck: 'duck' })[t] || null;
const edKind = (rid, sl) => {
  if (!sl) return null;
  if (rid === 'osc') return sl.amt > 0.001 ? 'osc' : null;
  if (rid === 'flt') return sl.typ ? 'flt' : null;
  if (rid === 'mod') return sl.src === 1 ? 'env' : sl.src === 2 ? 'lfo' : 'amt';
  if (rid === 'fx') return fxKind(XTYPES[sl.typ]);
  if (rid === 'vox') return 'uni';
  if (rid === 'ply') return PLYK.has(PTYPES[sl.typ]) ? 'ply' : null;
  return null;
};
/* each play type's handle: x / y params, px per step, what the wheel turns, x/y inverted */
const PLYH = { chord: ['inv', 'sprd', 18, 18, 'chord'], arp: ['div', 'oct', 14, 14, 'mode'], grv: [null, 'amt', 0, 3, 'src'],
  euc: ['hits', null, 10, 0, 'hits'], chc: [null, 'chance', 0, 3], vel: [null, 'amt', 0, 3], rndp: [null, 'amt', 0, 3], hmnz: [null, 'range', 0, 2],
  flam: ['gap', 'level', 3, 3, 'hits', true], rtc: ['divs', 'fade', 12, 4, 'bnce', false, true], len: ['length', null, 4, 0, 'add'], cyc: ['gate', null, 4, 0],
  spry: ['dens', 'sprd', 4, 5, 'chaos'] };
const plyX = () => ({ chordShape, GROOVES, ARPDIVB, grvTyp: S.grv ? S.grv.typ : 0, t: T.playing ? ((posNow() % 4) + 4) % 4 / 4 : null });
const FTW = sl => (typeof FTYPE_W !== 'undefined' && FTYPE_W[sl.typ]) || 'bandpass';
const tm = sl => Math.max(0.1, Math.min(4, sl.tmul ?? 1));     // stored 0.1..4, the dial says 10..400
const bus = pi => pi === 0 ? engine.mAn : engine.buses[pi] && engine.buses[pi].an;
const live = (pi, si) => { const b = pi ? engine.buses[pi] : null; return b && b.fxLive && b.fxLive[si]; };

/* ---- A HELD SCOPE (⌥ + a letter), read from the engine's own record of it:
   which channel, which slot, which param its arrows are on. It opens the sound
   for real (index.html, scopeOpens) and leaves it open, so there is no view of
   it to draw here: the mouse only has to know whose arrows it would be pressing. ---- */
function scope() {
  const H = HOLD.opt, T2 = H && OPTRACK[H.c], pre = H && S.presets[H.ch]; if (!T2 || !pre) return null;
  return safe(() => {
    const mi = MODULES.findIndex(M => M && M.id === T2.id), rk = modHolder(pre, T2.id)[T2.id];
    const si = H.nav ? H.si : rk.indexOf(optSlot(H.ch, H.c, false)); if (mi < 0 || !rk[si]) return null;
    return { H, ch: H.ch, mi, si, key: H.nav ? H.fld : T2.dial.p };
  }, null);
}

/* ---- THE MODEL: every group and card, from the engine, every text tick ---- */
function model() {
  const out = { title: '', sub: '', hue: '#8CF0D2', groups: [], prst: null, live: S.layer >= 2, pi: 0, editing: false };
  if (S.mSel) {
    out.title = 'Master'; out.sub = 'the whole mix'; out.hue = HUE[0]; out.editing = true; out.master = true;
    const ms = S.master || [], cur = S.mSlot | 0;
    /* two racks, because they are two paths: the chain is in series on the whole mix,
       a send only hears what a channel's Send feeds it (Gad, 2026-12-16) */
    const g0 = { key: 'M', name: 'MASTER FX', mi: -1, rt: 0, cards: [], add: true }, g1 = { key: 'MS', name: 'SENDS', mi: -1, rt: 1, cards: [], add: true };
    ms.forEach((sl, si) => {
      if (!(sl && sl.typ) && si !== cur) return;
      const g = sl && Math.round(sl.rt) === 1 ? g1 : g0;
      const specs = safe(() => FX_P(sl).concat([SP('route', 'rt', 'enum', { opts: ['on the mix', 'as a send'] })]), []);
      g.cards.push({ key: 'm' + si, master: true, mi: -1, si, rid: 'fx', slot: sl, kind: 'mpr', pi: 0,
        title: sl && sl.typ ? XTYPES[sl.typ] : 'empty', rm: !!(sl && sl.typ),
        on: S.layer >= 2 && si === cur, foc: S.mParam | 0,
        /* specVal: an old set's master slot has no p4..p8, and 0 is not what the engine plays */
        dials: specs.map(sp => dOf(sp, specVal(sl, sp, 'fx', si))) });
    });
    out.groups.push(g0, g1);
    return out;
  }
  const pi = S.layer >= 2 ? S.editSnd : S.curPreset, pre = S.presets[pi];
  out.pi = pi; out.editing = pi === S.editSnd;
  if (!pre) return out;
  out.title = word.name(pre.name) || 'Ch ' + pi; out.hue = HUE[pi] || out.hue;
  out.sub = 'ch ' + pi + ' · ' + safe(() => engineName(pre), '');
  const ed = out.editing, kit = safe(() => isKit(pre), false), noPad = kit && S.prepFocus == null;
  const onRack = mi => ed && S.layer >= 2 && S.curMod === mi;
  const atSlot = S.curSlot, focOf = cp => cp ? S.curParam | 0 : S.slotParam | 0;
  /* PRST, for the left panel: the engine's own instFields, which read the
     edited channel — so only while this IS the edited channel */
  const pm = PRSI();
  if (pm >= 0) {
    out.prst = { key: 'p', mi: pm, si: -1, rid: 'prs', kind: 'cp', title: word.name(pre.name) || 'sound', pi, prst: true, on: onRack(pm), foc: S.curParam | 0, dials: [] };
    if (ed) out.prst.dials = (safe(() => instFields(), []) || []).map(fd => {
      if (fd.spec) { const v = safe(() => fd.spec.get ? fd.spec.get(pre.vox) : pre.vox[fd.spec.key], 0); return dOf(fd.spec, v, { lbl: fd.k }); }
      const txt = String(safe(() => fd.v(), ''));
      if (fd.k === 'kinfo' || fd.k === 'pad') return { lbl: fd.k, txt, n: null, pads: pads12(pre), now: S.prepFocus == null ? -1 : pcOf(S.prepFocus) };
      const picks = picksOf(fd.k, pre);
      return { lbl: fd.k, txt, n: null, info: INFO.has(fd.k), picks, now: picks && pickNow(fd.k, pre, txt) };
    });
    out.prst.dials.forEach(d => { d.side = inSide(pre, d.lbl); });
    { const own = out.prst.dials.filter(d => !d.side).length; out.prst.bare = !own; out.prst.solo = own === 1; }
    out.prst.title = kit ? 'This pad' : pre.cat === 'audio' ? 'Loop' : word.param((out.prst.dials.find(d => !d.side) || {}).lbl || '', 'prs').replace(/^./, x => x.toUpperCase()) || 'Setup';
  }
  for (const { M, mi } of RACKS(pi)) {
    if (M.prs) continue;
    const g = { key: M.id, name: M.name, mi, cards: [], add: !!M.slot, on: onRack(mi) };
    out.groups.push(g);
    const base = { mi, rid: M.id, pi };
    /* a procedural channel's OSC is its model's eight code params, an audio
       channel's is the audio page — the arrows there go to codeAction /
       audAction by curParam, and the operators are not played at all */
    if (M.id === 'osc' && safe(() => isCodeCh(pi), false)) {
      g.add = false; g.name = 'MODEL';
      const cp = pre.cp || [1, 1, 1, 0.5, 0, 0, 0.5, 0.3];
      g.cards.push(Object.assign({ key: 'code', si: -1, kind: 'cp', title: word.cat(pre.pmodel || 'model'), on: onRack(mi), foc: S.curParam | 0,
        dials: ed ? (safe(() => CODEF(), []) || []).map((sp, i) => dOf(sp, cp[i] ?? 0, { bi: false })) : [], closed: !ed }, base));
      continue;
    }
    if (M.id === 'osc' && safe(() => isAudioCh(pi) || isGranCh(pi), false)) {
      g.add = false; g.name = 'TAKE';
      const gr = pre.gr || {}, au = pre.au || {};
      g.cards.push(Object.assign({ key: 'aud', si: -1, kind: 'cp', title: word.name(safe(() => engine.audName[pi] || (engine.granName || [])[pi], '')) || 'no take', on: onRack(mi), foc: S.curParam | 0, wide: true,
        dials: ed ? (safe(() => AUDPAGE(), []) || []).map(sp => { const st = sp.st === 'gr' ? gr : au;
          return dOf(sp, safe(() => sp.get ? sp.get(st) : st[sp.key] ?? (sp.st === 'gr' ? GDEF[sp.key] : AUDDEF[sp.key] ?? 0), 0)); }) : [], closed: !ed }, base));
      continue;
    }
    /* a KIT edits one pad at a time: until one is picked, its racks have
       nothing to edit — the pads stand in for OSC, the rest wait */
    if (noPad && M.id !== 'fx') {
      g.add = false;
      if (M.id === 'osc') g.name = 'PADS';
      if (M.id === 'osc') g.cards.push(Object.assign({ key: 'pads', si: -1, kind: 'cp', title: 'Pick a drum', long: 'Pick a drum: click one, or play its key', on: onRack(mi), foc: 0, pads: pads12(pre).map(([i, nn, name]) => ({ i, nn, name })), dials: [] }, base));
      else g.wait = true;
      continue;
    }
    const fv = safe(() => flatView(mi), !!M.flat);
    if (M.flat) {
      const sl = pre[M.id] || null;
      const specs = safe(() => paramsFor(mi, null), []) || [];
      g.cards.push(Object.assign({ key: M.id, si: -1, slot: sl, kind: fv ? 'cp' : 'slot', title: M.name.toLowerCase(), on: onRack(mi),
        foc: fv ? (S.curParam | 0) : (S.slotParam | 0),
        dials: specs.map(sp => { const pd = safe(() => prepDisp(pre, mi, -1, sp), { v: 0, dot: false }); return dOf(sp, pd.v, { dot: pd.dot, txt: (pd.dot ? '• ' : '') + safe(() => fmtVal(sp, pd.v), '—') }); }) }, base));
      continue;
    }
    if (!M.slot) continue;
    const rk = safe(() => modHolder(pre, M.id)[M.id], []) || [];
    rk.forEach((sl, si) => {
      const t = safe(() => M.abbr(sl), '?'), here = onRack(mi) && si === atSlot;
      if (t === '···' && !here) return;
      const specs = safe(() => paramsFor(mi, sl), []) || [];
      g.cards.push(Object.assign({ key: M.id + si, si, slot: sl, kind: fv ? 'cp' : 'slot', title: t === '···' ? 'new' : t, rm: t !== '···', off: !!(sl && sl.off),
        on: here, foc: focOf(fv),
        dials: specs.map(sp => { const pd = safe(() => prepDisp(pre, mi, si, sp), { v: 0, dot: false }); return dOf(sp, pd.v, { dot: pd.dot, txt: (pd.dot ? '• ' : '') + safe(() => fmtVal(sp, pd.v), '—') }); }) }, base));
    });
  }
  return out;
}
/* ---- WHAT A SLOT DOES, IN ONE SENTENCE, beside its name (Gad, 2026-12-15:
   "even more intuitive, channel strip especially"). From the slot's own numbers,
   so it is about THIS slot: which way it moves, where it cuts, who it listens to.
   A slot that cannot be heard says that first: that is the question it raises. ---- */
const chName = t => { const m = /^ch(\d)$/.exec(t), p = m && S.presets[+m[1]]; return p ? word.name(p.name) || t : t; };
const FXSAY = { dly: 'repeats what you play', dub: 'repeats that get darker', tec: 'repeats, like old tape', res: 'rings like a string', wob: 'a delay that wobbles', roll: 'loops the last moment', phase: 'thickens, like a few at once', fla: 'a sweep, like a jet passing', pha: 'a slow swirl', trm: 'the volume goes up and down', verb: 'puts it in a room',
  comp: 'evens out the loud and the quiet', limit: 'stops it getting too loud', clip: 'cuts the loudest peaks off', sat: 'warmth first, then distortion', tape: 'wears it, like tape', grain: 'breaks it into a cloud of pieces', qual: 'wears the sound down', buf: 'catches what just played and repeats it', amix: 'turns down what gets loud or harsh', send: 'sends some of it to the master’s effects', gate: 'cuts the quiet parts out', grs8: 'chops it in rhythm', bld: 'thins, echoes and swells' };
function tell(c) {
  if (!c || c.prst || c.pads || c.closed || isNew(c)) return '';
  if (c.off) return 'turned off';
  const at = l => c.dials.find(d => d.lbl === l), txt = l => (at(l) || {}).txt || '', sl = c.slot;
  if (c.key === 'code') return 'a real instrument, worked out as you play';
  if (c.key === 'aud') return '';
  if (c.rid === 'osc') {
    if (!(sl.amt > 0.001)) return 'silent: its level is at 0';
    const m = OPMODE[sl.mode | 0], to = Math.round(sl.dst || 0), who = to ? 'osc ' + to : 'the one before it';
    if (c.si > 0 && m === 'ring') return 'not heard by itself: it multiplies ' + who + ', for a metal tone';
    if (c.si > 0 && (m === 'fm' || m === 'pm')) return 'not heard by itself: it bends ' + who + ', for bells and growls';
    return word.does('osc', 'wave', c.title);
  }
  if (c.rid === 'flt') { const f = txt('freq').replace(/^• /, '').replace(/(k?)$/, (m, k) => k ? ' kHz' : ' Hz').replace(/ (kHz|Hz) (kHz|Hz)$/, ' $1').replace(/hz Hz$/i, 'Hz');
    return ({ lp: 'lets through what is below ' + f, hp: 'lets through what is above ' + f, bp: 'lets through only what is around ' + f, ntc: 'cuts a hole at ' + f, peq: 'lifts or dips around ' + f, lsh: 'more or less bass', hsh: 'more or less top' })[c.title] || word.does('flt', 'type', c.title); }
  if (c.rid === 'mod') {
    const R = (sl.routes || []).filter(r => r && r.addr), d = txt('dest'), a = at('amt'), amt = a ? +a.raw || 0 : 0; if (!d || /^\??off$/.test(d)) return 'moves nothing yet';
    if (!amt) return 'does nothing while amount is at 0';
    const vol = word.place(d) === 'volume', T9 = word.place(d, true) + (R.length > 1 ? ' and ' + (R.length - 1) + ' more' : ''), hi = amt > 0, way = vol ? (hi ? 'the louder it gets' : 'the quieter it gets') : 'the ' + (hi ? 'higher' : 'lower') + ' the ' + T9;
    switch (MSRC[sl.src | 0]) {
      case 'env': return vol ? 'how each note starts, holds and dies away' : 'every note pushes the ' + T9 + (hi ? ' up' : ' down') + ', then lets go';
      case 'lfo': return 'the ' + T9 + (R.length > 1 ? ' go' : ' goes') + ' up and down by itself';
      case 'vel': return 'the harder you play, ' + way;
      case 'key': return 'the higher you play, ' + way;
      case 'press': return 'the deeper you press, ' + way;
      case 'rnd': return 'the ' + T9 + (R.length > 1 ? ' jump' : ' jumps') + ' about';
      case 'flw': return 'the louder ' + chName(txt('follow')) + ' is, the ' + (vol ? (hi ? 'louder this gets' : 'quieter this gets') : (hi ? 'higher' : 'lower') + ' the ' + T9);
      case 'macro': return 'one dial that moves the ' + T9;
    }
    return '';
  }
  if (c.rid === 'fx') { const t = XTYPES[sl.typ], mix = at('mix'), am = at('amt');
    if (mix && mix.n === 0) return 'not heard while mix is at 0';
    if (t === 'send') return 'feeds the master’s ' + busName(txt('bus')) + (am && am.n === 0 ? ', but amount is at 0' : '');
    if (t === 'duck') return am && am.n === 0 ? 'does nothing while amount is at 0' : 'makes room: dips every time ' + chName(txt('follow')) + ' plays';
    const say = FXSAY[t] || word.does('fx', 'fx', t);
    return c.master && Math.round(sl.rt) === 1 ? say + ', for what channels send here' : say; }
  if (c.rid === 'vox') { const n = parseInt(txt('uni')) || 1; return (({ poly: 'plays every note you hold', mono: 'one note at a time', legato: 'one note at a time, gliding from the last' })[txt('voices')] || '') + (n > 1 ? ', ' + n + ' voices on each' : ''); }
  if (c.rid === 'ply') return word.does('ply', 'type', PTYPES[sl.typ]);
  return '';
}
/* for the line above the keys (ui/keys.js): the dial the arrows are on */
ST.pickDrum = () => { const c = V && S.layer === 2 && !S.mSel && CARDS.find(x => x.on); return !!c && c.key === 'pads'; };
ST.dialSay = () => { if (ST.pickDrum()) return 'play a drum to edit it, or click one';
   const c = V && S.layer === 2 && CARDS.find(x => x.on), d = c && !c.prst && c.dials[c.foc]; if (!d || isNew(c)) return '';
  const w = word.param(d.lbl, c.rid), mdl = c.rid === 'osc' && isCodeCh(c.pi), say = (mdl && word.proc(S.presets[c.pi].pmodel || PROCNAMES[0], w)) || word.dial(c.rid, w); return w + (say ? ': ' + say : '') + '      ↑↓ ' + (d.sp && d.sp.type === 'enum' ? 'picks' : 'turns') + ' it, ←→ the next one'; };
/* folded, the master's line says what is on it */
const masterLine = v => { const n = g => g.cards.map(c => nameOf(c)), a = n(v.groups[0]), b = n(v.groups[1]); return a.join('  →  ') + (b.length ? (a.length ? '  ·  ' : '') + 'sends: ' + b.join(', ') : ''); };
const kindLine = v => { const p = S.presets[v.pi], e = ENGINES.find(x => x.k === (engineOf(p) === 'gran' ? 'audio' : engineOf(p))), k = isKit(p) ? '' : isCodeCh(v.pi) ? word.cat(p.pmodel || '') : isAudioCh(v.pi) ? '' : word.cat(p.cat || 'misc'); return (e ? e.n : '') + (k ? ' · ' + k : ''); };
const kitCat = t => CATS.includes(t) ? word.cat(t) : t;
const allCards = v => (v.prst ? [v.prst] : []).concat(...v.groups.map(g => g.cards));

/* a slot nobody has chosen a kind for yet: the editor is the choice itself */
const isNew = c => !!c && !c.rm && c.si >= 0 && !!c.dials[0] && !!c.dials[0].sp && c.dials[0].sp.type === 'enum' && Math.round(c.dials[0].raw) === 0;
/* a modulator says where it points, in the words its target's own dial wears */
const nameOf = (c, full) => { if (isNew(c)) return 'New'; const t = word.title(c.rid, c.title, full), d = c.rid === 'mod' && c.dials.find(x => x.sp && x.sp.key === '_dest');
  return d ? t.split(' → ')[0] + ' → ' + word.place(d.txt, !full) + (/\+\d+$/.exec(c.title) || [''])[0] : t; };
/* a send says which of the master's effects it feeds, not a slot number */
const busName = t => { const m = /^slot(\d+)$/.exec(t), x = m && (S.master || [])[m[1] - 1]; return x && x.typ ? word.kind('fx', XTYPES[x.typ]) : t.replace('slot', 'empty '); };
const sayVal = (c, d) => d.lbl === 'follow' ? chName(d.txt) : d.lbl === 'bus' ? busName(d.txt) : d.sp && d.sp.key === '_dest' ? word.place(d.txt) : d.lbl === 'route' && /^R\d+\/\d+$/.test(d.txt) ? d.txt.slice(1).replace('/', ' of ') : d.sp && d.sp.type === 'enum' ? word.opt(c.rid, d.lbl, d.txt) : d.lbl === 'smpl' ? d.txt.replace(/^[■▪]\s*/, '') : d.txt;

/* ---- WHAT EACH PARAM GETS. A dial for an amount you sweep; two choices a
   toggle, a few a row of buttons, a long list a menu, a count a stepper. ---- */
const optsOf = sp => (sp.opts || []).map((o, k) => ({ o: String(o), k })).filter(x => !(sp.skip && sp.skip.has && sp.skip.has(x.k)));
/* THE SOUND PAGE SHOWS ITS CHOICES (2026-12-15). Engine and type were a − and a
   + over a word: you could not see what there was to choose. [value, word] */
const pads12 = pre => Array.from({ length: 12 }, (_, i) => [i, (ST.pcn || NN)[i], word.cat((pre.kit && pre.kit[i] && pre.kit[i].cat) || '')]);
function picksOf(lbl, pre) {
  const aud = pre.cat === 'audio', two = (...a) => a.map(x => [x[0], x[1]]), w = L => L.map(c => [c, word.cat(c)]);
  switch (lbl) {
    case 'engine': return ENGINES.filter(e => !e.soon).map(e => [e.k, e.n]);
    case 'type': return w(aud ? LOOPCATS : SYNTHCATS);
    case 'model': return w(PROCNAMES);
    case 'sound': return w(SYNTHCATS);
    case 'auto': return two(['loop', 'yes'], ['off', 'no']);
    case 'keys mode': return two(['position', 'from places'], ['pitch', 'as notes']);
    case 'slices': return two(['rhythm', 'on the beat'], ['transient', 'on the hits']);
    case 'input': return two(['mic', 'the mic'], ['mstr', 'the mix']);
  }
  return null;
}
const pickNow = (lbl, pre, txt) => lbl === 'engine' ? (engineOf(pre) === 'gran' ? 'audio' : engineOf(pre)) : lbl === 'type' ? (pre.cat === 'audio' ? LOOPCAT || 'all' : pre.cat || 'misc') : txt;
function ctlKind(d) {
  const sp = d.sp;
  if (d.pads) return 'pads';
  if (d.picks) return 'pick';
  if (d.info) return 'info';
  if (!sp) return 'step';
  if (sp.type === 'enum') {
    const os = optsOf(sp);
    if (os.length <= 2) return 'tog';
    if (os.length <= 4 && os.every(x => x.o.length <= 7)) return 'seg';
    return 'menu';
  }
  if (sp.type === 'lin' && (sp.step || 0) >= 1 && isFinite(sp.min) && isFinite(sp.max) && (sp.max - sp.min) / sp.step <= 32) return 'step';
  return 'dial';
}
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ID = (c, s) => 'ss-' + c.key + '-' + s;
function ctlHtml(c, d, k) {
  const K = d.kind, id = s => ID(c, s + k);
  const lab = `<span class="ss-l" id="${id('l')}"></span>`;
  if (K === 'dial') return `<div class="ss-d" id="${id('d')}"><div class="ss-arc"></div><span class="ss-v" id="${id('v')}"></span>${lab}</div>`;
  if (K === 'pick') return `<div class="ss-c pick${d.picks.length > 7 ? ' row' : ''}" id="${id('d')}">${lab}<div class="ss-segs">${d.picks.map(([v, w], n) => `<button type="button" data-n="${n}" id="${id('o')}_${n}">${esc(w)}</button>`).join('')}</div>${d.lbl === 'engine' ? `<small id="${id('s')}"></small>` : ''}</div>`;
  if (K === 'pads') return `<div class="ss-c pick pads row" id="${id('d')}"><span class="ss-l">pads</span><div class="ss-segs">${d.pads.map(([v, nn, w], n) => `<button type="button" data-n="${n}" id="${id('o')}_${n}"><i>${nn}</i>${esc(w)}</button>`).join('')}</div></div>`;
  if (K === 'info') return `<div class="ss-c info" id="${id('d')}"><span class="ss-v" id="${id('v')}"></span></div>`;
  if (K === 'seg') return `<div class="ss-c seg" id="${id('d')}">${lab}<div class="ss-segs">${optsOf(d.sp).map(x => `<button data-o="${x.k}" id="${id('o')}_${x.k}">${esc(word.opt(c.rid, d.lbl, x.o))}</button>`).join('')}</div></div>`;
  if (K === 'step') return `<div class="ss-c step" id="${id('d')}">${lab}<div class="ss-stp"><button data-b="-1" aria-label="less">−</button><span class="ss-v" id="${id('v')}"></span><button data-b="1" aria-label="more">+</button></div></div>`;
  return `<div class="ss-c ${K}" id="${id('d')}">${lab}<button type="button" class="ss-pill"><span class="ss-v" id="${id('v')}"></span>${K === 'menu' ? '<i>▾</i>' : ''}</button></div>`;
}

/* ---- moving the engine's cursor to a card: the click's first job ---- */
const mine = (c, h) => !!h && !c.master && c.mi === h.mi && c.si === h.si && V && V.pi === h.ch;
function goCard(c) {
  ST.enter();
  if (c.master) { if (!S.mSel) return; if ((S.mSlot | 0) !== c.si) mouseFocus('msl', c.si); return; }
  if (S.curMod !== c.mi) mouseFocus('mod', c.mi);
  if (c.si >= 0 && S.curSlot !== c.si) mouseFocus('sl', c.si);
}
/* the setup tile opens on its own first field, not on the engine in the browser */
function toCard(c) { goCard(c); if (!c.prst) return; const i = fresh(c).dials.findIndex(d => !d.side); if (i >= 0) mouseFocus('cp', i); }
/* WHILE A SCOPE IS HELD THE ARROWS ARE ITS OWN, and the mouse turns params
   through the arrows — so aim the scope at the param (its letters' own call)
   instead of moving a cursor it does not read. On any other slot the arrow
   would turn the scope's param, not yours: then nothing is turned. */
let aimed = true, flip = false;          // flip: in the arp and euc scopes ↓ is the next one along
const focusP = (c, i) => {
  const h = scope(); aimed = true; flip = !!h && !h.H.nav;
  if (!h) { goCard(c); mouseFocus(c.kind, i); return; }
  const sp = (c.dials[i] || {}).sp;
  aimed = mine(c, h) && !!sp && (h.H.nav ? magAim(h.H, sp.key) : sp.key === h.key);
  if (!aimed) flash('let go of the ' + OPTRACK[h.H.c].name + ' scope to turn this');
};
const bump = (d, shift, alt) => { if (aimed) mouseBump(flip ? -d : d, shift, alt); };
/* the card's dials as the engine has them NOW (after a step), by key */
const fresh = c => allCards(model()).find(x => x.key === c.key) || c;
/* walk an enum to an option through the arrow, one step at a time, so
   skipped options, wraps and the undo point are the engine's own */
function seek(c, i, target) {
  focusP(c, i);
  const lim = (((c.dials[i] || {}).sp || {}).opts || []).length + 8;
  for (let n = 0; n < lim; n++) {
    const d = fresh(c).dials[i]; if (!d) return;
    const cur = Math.round(d.raw); if (cur === target) break;
    bump(target > cur ? 1 : -1, false, false);
    const d2 = fresh(c).dials[i]; if (!d2 || Math.round(d2.raw) === cur) break;   // the end of the list
  }
  landDial();                            // chosen with the mouse: the arrows go back to the dials
}
let menuEl = null;
function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }
function openMenu(c, i, anchor) {
  closeMenu();
  const d = c.dials[i], b = anchor.getBoundingClientRect(), cur = Math.round(d.raw);
  menuEl = document.createElement('div'); const dest = d.sp.key === '_dest', say = optsOf(d.sp).some(x => word.does(c.rid, d.lbl, x.o)); menuEl.className = 'ss-menu' + (say || dest ? ' say' : ''); menuEl.id = 'ss-menu'; menuEl.style.setProperty('--hue', V.hue);
  menuEl.innerHTML = optsOf(d.sp).map(x => `<button data-o="${x.k}"${x.k === cur ? ' class="on"' : ''}>${esc(dest ? word.place(x.o) : word.opt(c.rid, d.lbl, x.o))}${say ? `<span>${esc(word.does(c.rid, d.lbl, x.o))}</span>` : ''}</button>`).join('');
  document.body.appendChild(menuEl);
  const h = menuEl.offsetHeight, up = b.top - h - 6 > 0;
  menuEl.style.left = Math.min(innerWidth - menuEl.offsetWidth - 8, b.left) + 'px';
  menuEl.style.top = (up ? b.top - h - 6 : b.bottom + 6) + 'px';
  menuEl.addEventListener('pointerdown', e => e.stopPropagation());
  menuEl.addEventListener('click', e => { const o = e.target.closest('[data-o]'); if (!o) return; seek(c, i, +o.dataset.o); closeMenu(); });
  menuEl._k = c.key + i;
}
addEventListener('pointerdown', e => { if (menuEl && !e.target.closest('.ss-c.menu,#sk-Escape')) closeMenu(); });
/* AN OPEN LIST IS WALKED WITH THE ARROWS, the way it looks: to the nearest one
   in that direction. Return takes it, esc leaves it. */
addEventListener('keydown', e => {
  if (!menuEl) return;
  if (e.code === 'Escape') { closeMenu(); ST.spendEsc(); return; }
  const ar = /^Arrow(Up|Down|Left|Right)$/.exec(e.code); if (!ar && e.code !== 'Enter') return;
  e.preventDefault(); e.stopImmediatePropagation();
  const all = [...menuEl.querySelectorAll('[data-o]')], cur = menuEl.querySelector('.at') || menuEl.querySelector('.on') || all[0]; if (!cur) return;
  if (!ar) { if (!e.repeat) cur.click(); return; }
  const c = cur.getBoundingClientRect(), v = ar[1] === 'Up' || ar[1] === 'Down', d = ar[1] === 'Down' || ar[1] === 'Right' ? 1 : -1;
  let best = null, bd = 1e9;
  for (const b of all) { if (b === cur) continue; const r = b.getBoundingClientRect(), dx = (r.left - c.left), dy = (r.top - c.top), go = (v ? dy : dx) * d, off = Math.abs(v ? dx : dy); if (go > 2 && go + off * 4 < bd) { bd = go + off * 4; best = b; } }
  if (!best && v) best = all[all.indexOf(cur) + d];           // the end of a column: on into the next
  if (best) { cur.classList.remove('at'); best.classList.add('at'); best.scrollIntoView({ block: 'nearest' }); }
}, true);
/* ⌥ and return on a modulator: the whole list of places it can go */
ST.destList = k => { const c = CARDS.find(x => x.on), b = c && $(ID(c, 'd' + k)), p = b && b.querySelector('.ss-pill'); if (p) { openMenu(c, k, p); menuEl._k = c.key + k; } };

/* PICK A KIT PAD, and hear it */
function pickPad(pc) { ST.enter(); focusPad(pc); hear(pc); }
/* + and ×: the keys' own functions, from the card's own place */
function addTo(g) {
  ST.enter();
  if (g.mi < 0) { if (S.mSel) addSlotHere(g.rt); return; }
  if (S.curMod !== g.mi) mouseFocus('mod', g.mi);
  const last = g.cards.length ? g.cards[g.cards.length - 1].si : -1;
  if (last >= 0) mouseFocus('sl', last);        // the new one goes after the last, not after the first
  addSlotHere();
}
function removeCard(c) { const desk = S.layer < 2; goCard(c); removeSlotHere(); if (desk) leave(); }

/* ---- PLAY / SHAPE. Which one you are in IS the engine's layer, so there is
   no mode here to be in the wrong one of. The only thing kept is DRAG: turning
   a param goes through the arrows, the arrows need the sound layer, so a drag
   that began on the desk goes in for as long as it lasts and comes back out
   the way escape does — and the lens stays folded while it does. ---- */
let DRAG = null;                        // { key, desk, x, y, ax, ay, on }
const shaping = v => S.layer >= 2 ? !(DRAG && DRAG.desk) : false;
/* out of the sound: escape's own last line. The library (layer 3) goes through
   escape itself, which puts back the sound you were auditioning over. */
function leave() { if (S.layer === 3) ST.tap('Escape'); if (S.layer === 2) surface(); }
/* FOLDED, THE STRIP IS ONE LINE (Gad, 2026-12-15: "much more minimal without ALL
   the options on screen"): the sound's name, ‹ ›, and the way in. The name opens
   the browser as a card OVER the notes, so nothing moves; holding ` does too. It
   stays up while you try sounds, until esc, return or a click anywhere else. */
/* The engine holds whether it is open (HOLD.i): a click on the name is a tap of `,
   so the arrows, the digits and return mean the same whichever way you came in. */
ST.browse = on => { if ((on == null ? !HOLD.i : !!on) !== !!HOLD.i) ST.tap('Backquote', { key: '`' }); };
const brwKey = () => { const l = S.layer === 1 && !S.mSel && ST.keyLayer && ST.keyLayer(); return !!l && l.id === 'sound'; };
host.querySelector('.ss-id').addEventListener('click', e => { if (S.layer >= 2 || e.target.closest('button,.ss-mx,.ss-lp')) return; if (S.mSel) ST.enter(); else ST.browse(); });
addEventListener('pointerdown', e => { if (HOLD.i && HOLD.iStay && !e.target.closest('.ss-snd,#st-keys')) soundsShut(); }, true);
/* THE LOOP'S LENGTH was nowhere on this face and had no mouse at all (the sweep,
   2026-12-15). The buttons press tab and an arrow, which is the whole gesture */
for (const [id, d] of [['ss-lp1', 0], ['ss-lp2', 1]]) $(id).addEventListener('click', e => ST.chord(['Tab', e.shiftKey ? (d ? 'ArrowRight' : 'ArrowLeft') : (d ? 'ArrowUp' : 'ArrowDown')]));
/* MUTE, SOLO, VOLUME, PAN, WITH THEIR NAMES ON (2026-12-15). They were two thin
   lines under a channel with no word on them, and mute had no mouse at all. A
   press on a bar goes where you pressed; both go through the engine's own calls,
   to every channel you have picked. */
const mixOf = i => i ? (S.presets[i] && S.presets[i].mix) || { lvl: 0.8, pan: 0 } : { lvl: S.mLvl ?? 0.8, pan: 0 };
const vol = i => volToF(mixOf(i).lvl), fChs = i => i && CHSEL.has(i) ? [...CHSEL] : [i];
const panTo = (i, p) => { for (const k of fChs(i)) meterNudge(k, 0, ((Math.abs(p) < 0.06 ? 0 : p) - mixOf(k).pan) / 0.05); };
const moveVol = (i, d) => { if (!Math.abs(d)) return; if (!i) masterNudge(d); else for (const k of fChs(i)) meterNudge(k, d, 0); };
function bar(id, set, wheel) {
  const n = $(id), tr = n.querySelector('u'); let on = false;
  const go = e => { const b = tr.getBoundingClientRect(); set(V.pi, Math.max(0, Math.min(1, (e.clientX - b.left) / b.width))); };
  n.addEventListener('pointerdown', e => { if (e.button || !e.target.closest('u,em')) return; e.preventDefault(); if (V.pi) pushUndo('mix'); on = true; try { n.setPointerCapture(e.pointerId); } catch (_) {} if (e.target.closest('u')) go(e); });
  n.addEventListener('pointermove', e => { if (on) go(e); });
  for (const x of ['pointerup', 'pointercancel']) n.addEventListener(x, () => { on = false; });
  let wh = 0; n.addEventListener('wheel', e => { e.preventDefault(); wh += e.deltaY; while (Math.abs(wh) >= 30) { const d = wh < 0 ? 1 : -1; wh += d * 30; if (V.pi) pushUndo('mix'); wheel(V.pi, d); } }, { passive: false });
}
bar('ss-vol', (i, t) => moveVol(i, Math.round(t * 100) - Math.round(vol(i))), (i, d) => moveVol(i, d));
bar('ss-pan', (i, t) => panTo(i, t * 2 - 1), (i, d) => { for (const k of fChs(i)) meterNudge(k, 0, d); });
$('ss-pan').addEventListener('dblclick', () => panTo(V.pi, 0));
for (const k of ['mute', 'solo']) $('ss-' + k).addEventListener('click', () => { for (const i of fChs(V.pi)) msToggle(i, k); });
function mixText(v) {
  const i = v.pi, l = i && S.patterns[S.editPat] && S.patterns[S.editPat].lanes[i], f = Math.round(vol(i)), p = mixOf(i).pan || 0, P = Math.round(p * 100);
  for (const k of ['mute', 'solo']) put($('ss-' + k), (l && l[k] ? 'on' : '') + (MSPEND[i + '|' + k] ? ' wait' : ''), 'class');
  put($('ss-volv'), String(f)); put($('ss-volb'), 'width:' + f + '%', 'style');
  put($('ss-panv'), P ? (P < 0 ? 'L ' : 'R ') + Math.abs(P) : 'middle'); put($('ss-panb'), 'left:' + (50 + P / 2) + '%', 'style');
}
const loopSay = l => { if (!l) return ''; if (l.auto && !l.events.length) return 'auto'; const b = l.len / 4, n = x => String(+x.toFixed(2)); return b >= 1 && !(b * 2 % 1) ? n(b) + (b === 1 ? ' bar' : ' bars') : n(l.len) + (l.len === 1 ? ' beat' : ' beats'); };
$('ss-fold').addEventListener('click', () => { if (S.layer >= 2) { leave(); return; } ST.enter(); });

/* ---- DOM, rebuilt only when the SHAPE changes: which cards, their params,
   their picture. Values are written on change; the arcs and pictures are
   on the canvas, eased toward the value every frame ---- */
let sig = '', V = null, CARDS = [], lastOn = '';
const HEADLBL = new Set(['route', 'dest', 'src', 'type']);
const isHead = d => !d.body && (d.kind === 'tog' || d.kind === 'seg' || d.kind === 'menu' || d.kind === 'info' || HEADLBL.has(d.lbl));
const coreOf = c => c.dials.map((d, i) => isHead(d) ? -1 : i).filter(i => i >= 0);
/* the one number a tile carries, and its drag turns */
const MAINLBL = ['level', 'freq', 'amt', 'mix', 'chance'];
const mainOf = c => {
  if (c.rid === 'vox') { const i = c.dials.findIndex(d => d.lbl === 'uni'); if (i >= 0) return i; }
  if (c.prst) return c.dials.findIndex(d => d.lbl === 'engine');
  if (c.key === 'aud') { const i = c.dials.findIndex(d => d.lbl === 'pitch'); if (i >= 0) return i; }
  for (const l of MAINLBL) { const i = c.dials.findIndex(d => d.lbl === l); if (i >= 0) return i; }
  const k = coreOf(c); return k.length ? k[0] : -1;
};
/* A TILE IS AN XY PAD (Gad, 2026-12-15: "the minimized slots could work like XY
   … so we can have 2 main params there"). Up/down is the tile's own number
   (mainOf); left/right is its partner here — the first of these the slot has. */
const XLBL = { osc: ['width', 'ratio'], flt: ['reso'], mod: ['rate', 'div', 'dec'], vox: ['wide', 'sprd'],
  fx: ['time', 'size', 'drive', 'rate', 'thresh', 'ceil', 'freq', 'rel'], aud: ['start'] };
function xyOf(c) {
  let y = mainOf(c), x = -1; if (c.prst || y < 0) return { x: -1, y: -1 };
  const core = coreOf(c), has = l => c.dials.findIndex(d => d.lbl === l);
  /* an envelope: how much up and down, its time across (Gad, 2026-12-28: "it doesn't
     make sense to put time and decay because they're kind of both doing the same thing") */
  if (c.ek === 'env' && has('amt') >= 0 && has('time') >= 0) return { x: has('time'), y: has('amt') };
  for (const l of XLBL[c.key === 'aud' ? 'aud' : c.rid] || []) { const i = has(l); if (i >= 0 && i !== y && core.includes(i)) { x = i; break; } }
  /* only a source with no shape (key, velocity…) has one amount and no partner */
  if (x < 0 && c.ek !== 'amt') x = core.find(i => i !== y) ?? -1;
  /* a filter reads left to right as low to high, on every filter ever drawn */
  if (c.dials[y].lbl === 'freq' && x >= 0) [x, y] = [y, x];
  return { x, y };
}
let XY = null, hoverT = '';             // the tile under a drag, and under the pointer
let LENS = '', L = null;                 // the card key in the lens, and its card
/* WHAT IS DRAWN FIRST: the pills in the header, then the dials. The Sound tile is
   one row, in its own order. ST.order is the same rule as indexes, for the
   engine's arrows (walkStrip): what they walk is what is drawn. */
function prep(c) { c.dials.forEach(d => { d.kind = ctlKind(d); d.body = !!c.prst; if (c.prst && !c.solo && d.kind === 'dial') d.kind = 'step'; }); c.ek = c.key === 'aud' ? 'aud' : c.slot ? edKind(c.rid, c.slot) : null; }
/* which of them are CHOICES (the header's menus) and not dials: the engine keeps
   its arrows off these, and ⌥'s pairs turn them (index.html, partKey) */
ST.heads = (specs, M) => specs.map((sp, i) => i).filter(i => { const sp = specs[i]; if (!sp || !sp.type) return false; const d = { sp, lbl: sp.lbl || sp.k }; d.kind = ctlKind(d); return d.kind !== 'info' && isHead(d); }).sort((a, b) => (specs[a].key === '_rt') - (specs[b].key === '_rt') || a - b);      // which of several places comes after the place itself
ST.order = (specs, M) => { const ix = specs.map((x, i) => i);
  if (M && M.prs) return ix.filter(i => !inSide(S.presets[S.editSnd], specs[i].k));      // the engine and the sounds are the list's, not the arrows'
  const hd = specs.map(sp => { const d = { sp: sp && sp.type ? sp : null, lbl: sp && (sp.lbl || sp.k) }; d.kind = ctlKind(d); return isHead(d); });
  return ix.filter(i => hd[i]).concat(ix.filter(i => !hd[i])); };
/* everything a group's + offers, for Find: [name, what it does, the engine's word] */
ST.addable = rid => { const M = MODULES.find(m => m && m.id === rid), sp = M && M.params && M.params({ typ: 0, src: 0, wave: 0 })[0]; if (!sp) return [];
  return optsOf(sp).filter(x => x.k > 0).map(x => [ST.word.kind(rid, x.o), ST.word.does(rid, sp.lbl, x.o), String(x.o)]); };
const X = c => c.rm ? `<button type="button" class="sc-x" title="remove this slot (undo brings it back)">×</button>` : '';
function tileHtml(c) {
  return `<div class="tl${c.rid === 'vox' ? ' tl-voice' : ''}" id="${ID(c, 'c')}"><i class="tl-p${c.ek ? '' : ' none'}" id="${ID(c, 'm')}"></i><div class="tl-h"><span class="sc-t" id="${ID(c, 't')}"></span><span class="tl-v" id="${ID(c, 'mv')}"></span></div>${X(c)}</div>`;
}
/* ADDING SHOWS WHAT THERE IS TO ADD (2026-12-15). The + gave you a slot called
   'new', a menu saying Off, and an empty page.
   IT IS A LIST YOU STAND IN (2026-12-29). The first ↑ used to BE the choice: it
   made a Delay and shut the list, so there was never anything lit to see. Now the
   arrows only move the light, return (or a click) takes it. ← before the first
   and → after the last still go to the part beside, as they always did. */
const PKEY = { fx: { dly: 'KeyD', phase: 'KeyP', verb: 'KeyR', comp: 'KeyC', sat: 'KeyS', grain: 'KeyG', qual: 'KeyQ', buf: 'KeyB' }, mod: { env: 'KeyE', lfo: 'KeyL', key: 'KeyK' }, ply: { arp: 'KeyA', euc: 'KeyU' }, flt: { lp: 'KeyF' } };
let PAT = { k: '', o: 0 };                 // which picker, and the option the light is on
const pickKey = (c, o) => { const k = !c.master && (PKEY[c.rid] || {})[o]; return k && OPTRACK[k] && OPTRACK[k].id === c.rid ? k : ''; };
/* the ⌥ letter goes to the one you HAVE, and makes one when there is none */
const hasOne = (c, code) => { try { const h = modHolder(S.presets[c.pi], c.rid); return OPTRACK[code].find(h[c.rid]).length > 0; } catch (_) { return false; } };
const pickName = c => { const d = c.dials[0], x = optsOf(d.sp).find(q => q.k === PAT.o); return x ? word.opt(c.rid, d.lbl, x.o) : ''; };
const pickHtml = c => { const lbl = c.dials[0].lbl, os = optsOf(c.dials[0].sp).filter(x => x.k > 0);
  if (PAT.k !== c.key || !os.some(x => x.k === PAT.o)) PAT = { k: c.key, o: os[0] ? os[0].k : 0 };
  return `<div class="lz-r nw-w"><div class="lz-h"><b>${c.master ? 'Add an effect' : ({ osc: 'Add an oscillator', flt: 'Add a filter', mod: 'Add a modulator', fx: 'Add an effect', ply: 'Add a play style' })[c.rid] || 'Add'}</b><span class="nw-s"><kbd>↑↓←→</kbd> choose <kbd>return</kbd> add it</span></div><div class="nw">`
  + os.map(x => { const k = pickKey(c, x.o), had = k && hasOne(c, k);
    return `<button type="button" data-o="${x.k}"${x.k === PAT.o ? ' class="at"' : ''}><span class="nw-n"><b>${esc(word.opt(c.rid, lbl, x.o))}${had ? '<i>on</i>' : ''}</b><span>${esc(word.does(c.rid, lbl, x.o))}</span></span>`
      + (k ? `<kbd class="nw-k" title="${had ? 'you have one: this opens it' : 'hold ⌥ and press ' + ST.printed(k).toUpperCase()}">⌥ ${esc(ST.printed(k).toUpperCase())}</kbd>` : '') + '<kbd class="nw-r">↵</kbd></button>'; }).join('') + '</div></div>'; };
const pickTo = b => { if (!b || +b.dataset.o === PAT.o) return; PAT.o = +b.dataset.o; for (const x of b.parentNode.children) x.classList.toggle('at', x === b); b.scrollIntoView({ block: 'nearest' }); };
/* the picker is up and the arrows are its own: nothing held, no window over it */
const picking = () => S.layer === 2 && L && L.on && isNew(L) && !menuEl && !PICK && !DPICK && !HOLD.opt && !HOLD.tab && !HOLD.i && !HOLD.n && !HOLD.v && !HOLD.r && !HOLD.q && !HOLD.m && !HOLD.sw && !HOLD.sc && !HOLD.ms && !(HOLD.dig >= 0)
  && !KM.scp && !KM.altLatch && !KM.top && !KM.tl && !KM.shl && !KM.sr && !KM.metaR && !inEdit() && !!lensEl.querySelector('.nw') && !document.querySelector('#st-find.open,#st-pm.open');
/* for the drawn keyboard: what return would add */
ST.pickAt = () => picking() ? pickName(L) : '';
addEventListener('keydown', e => {
  const ar = /^Arrow(Up|Down|Left|Right)$/.exec(e.code); if (!ar && e.code !== 'Enter') return;
  if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || (e.target.closest && e.target.closest('input,textarea')) || !picking()) return;
  const all = [...lensEl.querySelectorAll('.nw button')], i = all.findIndex(b => +b.dataset.o === PAT.o), cur = all[i]; if (!cur) return;
  if (ar && /Left|Right/.test(ar[1]) && !all[i + (ar[1] === 'Right' ? 1 : -1)]) { if (e.repeat) { e.preventDefault(); e.stopImmediatePropagation(); } return; }     // off either end: the part beside it
  e.preventDefault(); e.stopImmediatePropagation();
  if (!ar) { if (!e.repeat) cur.click(); return; }
  if (/Left|Right/.test(ar[1])) { pickTo(all[i + (ar[1] === 'Right' ? 1 : -1)]); return; }
  const d = ar[1] === 'Down' ? 1 : -1, r = cur.getBoundingClientRect();
  let best = null, bd = 1e9;
  for (const b of all) { const q = b.getBoundingClientRect(), dy = (q.top - r.top) * d; if (dy > 2) { const s = dy * 100 + Math.abs(q.left - r.left); if (s < bd) { bd = s; best = b; } } }
  pickTo(best);
}, true);
function lensHtml(c) {
  if (isNew(c)) return pickHtml(c);
  const body = c.pads ? `<div class="ss-pads">${c.pads.map(x => `<button type="button" data-pad="${x.i}"><b>${x.nn}</b>${x.name && x.name.toUpperCase() !== x.nn.toUpperCase() ? `<span>${esc(x.name)}</span>` : ''}</button>`).join('')}</div>`
    : c.closed ? '<div class="ss-none">↵ return opens it</div>'
    : c.dials.length ? `<div class="lz-d${c.prst && !c.solo ? ' lz-c' : ''}${c.dials.filter(d => !isHead(d)).length > 10 && !c.prst ? ' two' : ''}">${c.dials.map((d, k) => isHead(d) || d.side ? '' : ctlHtml(c, d, k)).join('')}</div>` : '<div class="ss-none">nothing to set</div>';
  return `${c.ek ? `<i class="sc-pic${c.ek === 'aud' ? ' wave' : ''}" id="${ID(c, 'p')}"></i>` : ''}<div class="lz-r"><div class="lz-t${c.prst && !c.solo ? ' gone' : ''}"><b id="ss-lz-t"></b><span id="ss-lz-s"></span>${c.rm ? '<button type="button" class="lz-x">remove</button>' : ''}</div>${c.pads || c.closed ? '' : `<div class="lz-h${c.prst && !c.solo ? ' gone' : ''}">`
    + c.dials.map((d, k) => isHead(d) ? ctlHtml(c, d, k) : '').join('') + (c.rid === 'mod' && c.si >= 0 ? '<button type="button" class="lz-aim"></button>' : '') + '</div>'}${body}</div>`;
}
/* one control's gestures — the same for a pill on top, the shown param, or
   a control in a full card */
function wireCell(c, i, cel) {
  const d = c.dials[i];
  const cell = { el: cel, arc: null, cur: d.n ?? 0, kind: d.kind };
  const turnIt = { down: () => focusP(c, i), step: (dd, e) => { focusP(c, i); bump(dd, e.shiftKey, e.altKey); } };
  if (d.kind === 'dial') { cell.arc = cel.firstChild; ST.dial(cel, turnIt); }
  else if (d.kind === 'step') {
    ST.dial(cel.querySelector('.ss-v'), { ...turnIt, px: 14 });
    cel.querySelectorAll('[data-b]').forEach(b => {
      b.addEventListener('pointerdown', e => e.stopPropagation());
      b.addEventListener('click', e => { e.stopPropagation(); focusP(c, i); bump(+b.dataset.b, e.shiftKey, e.altKey); });
    });
  } else if (d.kind === 'pick' || d.kind === 'pads') {
    cel.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (!b) return; e.stopPropagation();
      if (d.kind === 'pads') { pickPad(c.dials[i].pads[+b.dataset.n][0]); return; }
      focusP(c, i); pickField(c.dials[i].lbl, c.dials[i].picks[+b.dataset.n][0]); });
  } else if (d.kind === 'seg') {
    cel.addEventListener('click', e => { const o = e.target.closest('[data-o]'); if (o) { e.stopPropagation(); seek(c, i, +o.dataset.o); } });
  } else if (d.kind === 'tog') {
    cel.addEventListener('click', e => { e.stopPropagation(); const dd = c.dials[i], os = optsOf(dd.sp), cur = Math.round(dd.raw); const nx = os.find(q => q.k !== cur); if (nx) seek(c, i, nx.k); });
  } else if (d.kind === 'menu') {
    const pill = cel.querySelector('.ss-pill');
    pill.addEventListener('click', e => { e.stopPropagation(); if (menuEl && menuEl._k === c.key + i) { closeMenu(); return; } focusP(c, i); openMenu(c, i, pill); });
    /* the wheel walks a menu one option a notch, without opening it */
    cel.addEventListener('wheel', e => { e.preventDefault(); e.stopPropagation(); cell._wh = (cell._wh || 0) + e.deltaY; if (Math.abs(cell._wh) >= 40) { const dd = cell._wh < 0 ? 1 : -1; cell._wh = 0; focusP(c, i); bump(dd, false, false); } }, { passive: false });
  }
  return cell;
}
const wireCells = c => c.dials.map((d, i) => { const cel = $(ID(c, 'd' + i)); return cel ? wireCell(c, i, cel) : null; });
function wireTile(c) {
  const el = $(ID(c, 'c')); if (!el) return;
  c.el = el;
  const x = el.querySelector('.sc-x');
  if (x) { x.addEventListener('pointerdown', e => e.stopPropagation()); x.addEventListener('click', e => { e.stopPropagation(); removeCard(c); }); }
  el.addEventListener('click', () => { if (dragged) return; toCard(c); });
  el.addEventListener('pointerenter', () => { hoverT = c.key; }); el.addEventListener('pointerleave', () => { if (hoverT === c.key) hoverT = ''; });
}
/* THE TILE AS A PAD. A press goes to the slot (a click, above); only a DRAG
   takes the tile's two params. The hands are on the ROW, not on the tile:
   entering a channel can rebuild the chain, and a drag wired to a tile that
   was just replaced is a drag that dies under your finger. */
const PADPX = 5;
let dragged = false;
cellsEl.addEventListener('pointerdown', e => {
  dragged = false;
  if (e.button !== 0 || e.target.closest('button')) return;
  const t = e.target.closest('.tl'), c = t && CARDS.find(x => x.el === t);
  if (!c || c.pads || c.prst) return;
  e.preventDefault();
  DRAG = { key: c.key, id: e.pointerId, desk: S.layer < 2, x: e.clientX, y: e.clientY, ax: 0, ay: 0, on: false };
});
addEventListener('pointermove', e => {
  const D = DRAG; if (!D || e.pointerId !== D.id) return;
  D.ax += e.clientX - D.x; D.ay += D.y - e.clientY; D.x = e.clientX; D.y = e.clientY;
  for (const [ax, k] of [['y', 'ay'], ['x', 'ax']]) while (Math.abs(D[k]) >= PADPX) { const d = D[k] > 0 ? 1 : -1; D[k] -= d * PADPX; padStep(D, d, ax, e); }
});
function padStep(D, d, ax, e) {
  let c = CARDS.find(x => x.key === D.key); if (!c) return;
  if (!D.on) { D.on = dragged = true; if (!scope()) goCard(c); try { cellsEl.setPointerCapture(D.id); } catch (_) {} }
  /* a take or a model shows its params only from inside: read them now */
  if (c.closed) { c = fresh(c); prep(c); }
  const i = xyOf(c)[ax]; if (i < 0) return;
  XY = c.key; focusP(c, i); bump(d, e.shiftKey, e.altKey);
}
const padEnd = e => {
  const D = DRAG; if (!D || e.pointerId !== D.id) return;
  DRAG = null; XY = null;
  if (D.on) { try { cellsEl.releasePointerCapture(D.id); } catch (_) {} if (D.desk) leave(); setTimeout(() => { dragged = false; }, 0); }
};
addEventListener('pointerup', padEnd); addEventListener('pointercancel', padEnd);
/* put a card in the lens: the one place the editor is built */
function showLens(c) {
  closeMenu();
  if (L && L !== c) { L.cells = []; L.R = []; L.PB = null; L.H = []; }
  L = c; LENS = c ? c.key : '';
  if (!c) { lensEl.innerHTML = ''; return; }
  lensEl.innerHTML = lensHtml(c);
  ST.forget('ss-');
  const nw = lensEl.querySelector('.nw'); if (nw) { nw.addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (b) seek(c, 0, +b.dataset.o); }); nw.addEventListener('pointermove', e => { if (e.movementX || e.movementY) pickTo(e.target.closest('[data-o]')); }); }
  c.cells = wireCells(c);
  const pic = $(ID(c, 'p')); if (pic) editor(pic, c);
  const x = lensEl.querySelector('.lz-x'); if (x) x.addEventListener('click', () => removeCard(c));
  const pp = lensEl.querySelector('.ss-pads');
  if (pp) pp.addEventListener('click', e => { const b = e.target.closest('[data-pad]'); if (b) pickPad(+b.dataset.pad); });
  ST.moved();
}
/* a long chain gets narrower tiles before it starts to scroll. Folded, it has no
   width to measure: opening it asks again */
function fit() {
  for (const k of ['', ' tight', ' tight tiny']) { cellsEl.className = 'ss-cells' + k; if (cellsEl.scrollWidth <= cellsEl.clientWidth + 1) break; }
  /* …and then shares out the width that was left, so a name is cut only when there is no room */
  cellsEl.style.removeProperty('--tw'); const last = cellsEl.lastElementChild, ts = cellsEl.querySelectorAll('.tl:not(.sg-add):not(.wait)');
  if (last && ts.length && cellsEl.classList.contains('tight')) { const free = cellsEl.clientWidth - 14 - last.offsetLeft - last.offsetWidth; if (free > ts.length) cellsEl.style.setProperty('--tw', Math.min(112, ts[0].offsetWidth + Math.floor(free / ts.length)) + 'px'); }
}
addEventListener('resize', () => fit());
function build(v) {
  closeMenu();
  const sl = cellsEl.scrollLeft;
  CARDS = allCards(v); CARDS.forEach(prep);
  const head = (j, name, add) => `<div class="ss-rk" data-j="${j}" id="ss-rk${j}">${esc(name)}${add ? `<button type="button" class="ss-rk-add" data-g="${j}" data-r="${(v.groups[j] || {}).key || ''}" title="add a ${esc(name.toLowerCase())} slot" aria-label="add to ${esc(name.toLowerCase())}">+</button>` : ''}</div>`;
  cellsEl.innerHTML = (v.prst && !v.prst.bare ? `<div class="sg" id="ss-gp">${head('p', S.presets[v.pi].cat === 'kit' ? 'Pad' : 'Setup', false)}<div class="sg-t">${tileHtml(v.prst)}</div></div>` : '')
    + v.groups.map((g, gi) => `<div class="sg" id="ss-g${gi}">${head(gi, ST.word.rack(g.name), g.add)}<div class="sg-t">`
      + g.cards.map(c => tileHtml(c)).join('')
      + (!g.cards.length ? (g.add ? `<button type="button" class="tl sg-add" data-g="${gi}">+</button>` : `<div class="tl wait">${g.wait ? 'pick a drum' : '—'}</div>`) : '')
      + `</div></div>`).join('');
  fit();
  CARDS.forEach(wireTile);
  document.querySelectorAll('.ss-rk-add,.sg-add').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); addTo(V.groups[+b.dataset.g]); }));
  cellsEl.querySelectorAll('.ss-rk[data-j]').forEach(r => r.addEventListener('click', () => {
    const j = r.dataset.j, g = j === 'p' ? null : V.groups[+j], c = j === 'p' ? V.prst : g && g.cards[0];
    if (c && !c.pads) toCard(fresh(c)); else if (g && g.mi >= 0) { ST.enter(); mouseFocus('mod', g.mi); }
  }));
  cellsEl.scrollLeft = sl;
  lastOn = '';            // a rebuild may have moved the lit tile: bring it back into view
  L = null;               // its card is gone; the text tick puts the right one back
  ST.moved();
}
/* the strip scrolls sideways: a trackpad swipe, ⇧wheel, or the plain wheel
   anywhere that is not a control (a dial's own wheel turns the dial — it
   claims the event first) */
cellsEl.addEventListener('wheel', e => {
  if (e.defaultPrevented) return;
  const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  if (!d) return;
  e.preventDefault(); cellsEl.scrollLeft += d;
}, { passive: false });
cellsEl.addEventListener('scroll', () => ST.moved(), { passive: true });

/* ---- the editor's hands: drag a handle and it turns the params it is
   tied to, each through the same arrow the dial uses ---- */
let grab = null, hoverH = null;
const turn = (c, lbl, d, e) => {
  const i = c.dials.findIndex(x => x.lbl === lbl); if (i < 0 || !d) return;
  focusP(c, i); bump(d, e.shiftKey, e.altKey);
};
const nearest = (c, e) => { let best = null, bd = 1e9; for (const h of (c.H || [])) { const dd = Math.hypot(h.x - e.clientX, h.y - e.clientY); if (dd < bd) { bd = dd; best = h; } } return best; };
function editor(el, c) {
  el.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.preventDefault(); e.stopPropagation();
    goCard(c);
    const best = nearest(c, e); if (!best) return;
    grab = { c, h: best, x: e.clientX, y: e.clientY, ax: 0, ay: 0 };
    try { el.setPointerCapture(e.pointerId); } catch (_) {}
  });
  el.addEventListener('pointermove', e => {
    if (!grab) { const b = nearest(c, e); hoverH = b && c.key + b.id; return; }
    const h = grab.h;
    grab.ax += e.clientX - grab.x; grab.ay += grab.y - e.clientY; grab.x = e.clientX; grab.y = e.clientY;
    if (h.follow) h.follow(e);
    else if (h.x_) { const px = h.xpx || 4; while (Math.abs(grab.ax) >= px) { const d = grab.ax > 0 ? 1 : -1; grab.ax -= d * px; turn(c, h.x_, h.xinv ? -d : d, e); } }
    if (h.y_) { const px = h.ypx || 4; while (Math.abs(grab.ay) >= px) { const d = grab.ay > 0 ? 1 : -1; grab.ay -= d * px; turn(c, h.y_, h.yinv ? -d : d, e); } }
  });
  const end = e => { if (!grab) return; grab = null; try { el.releasePointerCapture(e.pointerId); } catch (_) {} };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  el.addEventListener('pointerleave', () => { if (!grab) hoverH = null; });
  el.addEventListener('wheel', e => {
    e.preventDefault();
    const best = nearest(c, e); if (!best) return;
    el._wh = (el._wh || 0) + e.deltaY;
    while (Math.abs(el._wh) >= 30) { const d = el._wh < 0 ? 1 : -1; el._wh += d * 30; turn(c, best.w_ || best.y_ || best.x_, d, e); }
  }, { passive: false });
}

/* ---- LINKS: who moves what. Read from the mods' own routes ({rack, slot,
   key} on each), so it says what the engine will do, not what a name implies.
   Returns the tiles tied to the one in the lens, and writes the names of the
   mods that move a dial onto that dial. ---- */
const RID = { voice: 'vox' };
function links(v) {
  const out = new Set(); if (!L || L.prst) return out;
  const modG = v.groups.find(g => g.key === 'mod'); if (!modG) return out;
  const tgt = c => (c.slot && c.slot.routes || []).filter(r => r && r.addr && r.amt).map(r => ({ rid: RID[r.addr.rack] || r.addr.rack, si: r.addr.slot | 0, key: r.addr.key }));
  const hits = (t, c) => c.rid === t.rid && (c.si < 0 || c.si === t.si);
  if (L.rid === 'mod') for (const t of tgt(L)) for (const c of CARDS) if (hits(t, c)) out.add(c.key);
  const by = new Map();                       // dial index → the mods that move it
  for (const m of modG.cards) for (const t of tgt(m)) if (hits(t, L)) {
    out.add(m.key);
    const i = L.dials.findIndex(d => d.sp && d.sp.key === t.key); if (i < 0) continue;
    if (!by.has(i)) by.set(i, []); if (!by.get(i).some(x => x.key === m.key)) by.get(i).push(m);
  }
  L.dials.forEach((d, i) => {
    const cell = L.cells && L.cells[i]; if (!cell || cell.kind !== 'dial') return;
    if (ST.mv) { ST.mv.chip(L, i, cell); return; }
    const ms = by.get(i) || [], want = ms.map(m => m.key + '=' + String(m.title).split('→')[0]).join(' ');
    if (cell.by === want) return; cell.by = want;
    let box = cell.el.querySelector('.ss-by');
    if (!ms.length) { if (box) box.remove(); return; }
    if (!box) { box = document.createElement('span'); box.className = 'ss-by'; cell.el.appendChild(box);
      box.addEventListener('pointerdown', e => e.stopPropagation());
      box.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; e.stopPropagation(); const c = CARDS.find(x => x.key === b.dataset.m); if (c) goCard(c); }); }
    /* two key mods on one dial are one name with a count, not the name twice */
    const bySrc = new Map(); for (const m of ms) { const n = word.title('mod', m.title).split(' →')[0]; if (!bySrc.has(n)) bySrc.set(n, []); bySrc.get(n).push(m); }
    box.innerHTML = [...bySrc].slice(0, 3).map(([n, a]) => `<button type="button" data-m="${a[0].key}" title="${esc(word.title('mod', a[0].title, true))} — go to it">${esc(n)}${a.length > 1 ? '×' + a.length : ''}</button>`).join('') + (bySrc.size > 3 ? `<i>+${bySrc.size - 3}</i>` : '');
  });
  return out;
}

/* for ui/moves.js: the card in the editor, and the way to a dial */
ST.lens = () => L; ST.clip = () => CLIP; ST.view = () => V; ST.norm = norm;
ST.toDial = a => { const c = allCards(model()).find(x => x.rid === a.rack && (x.si < 0 || x.si === +a.slot)) || (a.rack === 'aud' && allCards(model()).find(x => x.key === 'aud')); if (!c) return null;
  goCard(c); const f = fresh(c); prep(f); const i = f.dials.findIndex(d => d.sp && d.sp.key === a.key); if (i >= 0) mouseFocus(f.kind, i); return i < 0 ? null : { c: f, i }; };
/* ---- WHILE ⌥ IS DOWN EVERY CONTROL WEARS ITS KEY: the pairs are only quick if
   you can see which one is the type and which one is where it goes ---- */
function keyMarks() {
  const M = {}, c = L;
  if (c && S.layer >= 2 && (KM.scp || KM.altLatch || KM.top)) safe(() => {
    const H = HOLD.opt;
    if (KM.top && !H) { const P = partHere(); if (P) M[topPick(P)] = '↑↓'; }
    else if (H && H.nav) { const C = magCtx(H), at = k => { const F = k && magSpec(C, k); return F ? F.px : -1; };
      M[at(magCur(H, C))] = '↑↓'; const s = at(magAx(C)[1]); if (s >= 0 && !M[s]) M[s] = '← →';
      for (const P of MAGPAIR) { const i = at(magCell(C, P.cell)); if (i >= 0 && !M[i]) M[i] = P.lbl; } }
    else if (!H) { const P = partHere(); if (P) { M[P.typ] = '[ ]'; M[P.a] = "; '"; M[P.b] = ', .'; } }
  });
  if (c) c.dials.forEach((d, i) => { const el = $(ID(c, 'd' + i)); if (el && (el.dataset.key || '') !== (M[i] || '')) { if (M[i]) el.dataset.key = M[i]; else delete el.dataset.key; } });
}
/* ---- text, ≤30 Hz ---- */
ST.texts.push(() => {
  const v = model(); V = v;
  const cs = allCards(v);
  cs.forEach(prep);
  const s = (v.master ? 'M' : v.pi + ':' + v.editing) + '|' + v.groups.map(g => g.key + (g.add ? '+' : '') + (g.wait ? 'w' : '') + ':' + g.cards.map(c => c.key + '/' + c.ek + '/' + (c.pads ? 'P' : '') + (c.closed ? 'C' : '') + (c.rm ? 'x' : '') + (isNew(c) ? 'N' : '') + c.dials.map(d => d.lbl + d.kind).join(',')).join(';')).join('|')
    + '|' + (v.prst ? v.prst.dials.map(d => d.lbl + d.kind).join(',') + v.editing + v.prst.bare : '');
  if (s !== sig) { sig = s; ST.forget('ss-'); build(v); }
  else {
    /* same shape: carry the fresh values into the wired cards */
    CARDS.forEach((c, i) => { const n = cs[i]; if (!n) return; c.dials = n.dials; c.slot = n.slot; c.on = n.on; c.foc = n.foc; c.bare = n.bare; c.title = n.title; c.off = n.off; });
  }
  /* what the lens holds: the lit slot; when nothing in the chain is lit, the
     slot it already held (so flicking through channels compares like with
     like), else the first one */
  const onC = CARDS.find(c => c.on);
  /* the arrows can stand in the browser (engine, kind): the editor keeps its slot */
  const onE = onC && onC.prst && (onC.bare || (onC.dials[onC.foc] || {}).side) ? null : onC;
  const want = onE || CARDS.find(c => c.key === LENS && !c.prst) || CARDS.find(c => !c.prst) || null;
  if (want !== L) showLens(want);
  put($('ss-key'), v.master ? '0' : String(v.pi));
  host.style.setProperty('--hue', v.hue);
  put($('ss-title'), v.title);
  const more = v.master || S.layer >= 2 ? [] : [...CHSEL].filter(i => i !== v.pi).sort();
  put($('ss-sub'), S.layer >= 2 ? v.sub : v.master ? masterLine(v) : more.length ? 'with ' + more.length + ' more' : kindLine(v));
  put($('ss-lp'), 'ss-lp' + (v.master ? ' gone' : ''), 'class'); if (!v.master) put($('ss-lpv'), loopSay(S.patterns[S.editPat].lanes[S.curPreset]));
  mixText(v);
  if (HOLD.i && HOLD.iStay && (S.mSel || S.layer < 1)) soundsShut();
  keyMarks();
  put($('ss-pv'), v.master ? 'gone' : '', 'class'); put($('ss-nx'), v.master ? 'gone' : '', 'class');
  const shape = shaping(v);
  put(host, (shape ? 'live' : '') + (v.master ? ' mst' : '') + (!shape && brwKey() ? ' brw' : ''), 'class') && ST.moved();
  if (put(bodyEl, shape ? 'shape' : 'play', 'class')) { if (!shape) closeMenu(); else { fit(); lastOn = ''; } ST.moved(); }
  put($('ss-fold'), shape ? 'Close ↵' : v.master ? 'Edit effects ↵' : 'Edit sound ↵');
  put($('ss-lz-t'), L ? (L.prst ? L.title : L.long || nameOf(L, true)) || '' : '');
  put($('ss-lz-s'), tell(L));
  if (v.prst && $('ss-rkp')) put($('ss-rkp'), 'ss-rk' + (v.prst.on ? ' on' : ''), 'class');
  v.groups.forEach((g, gi) => { /* past a slot's last param the arrows stop on the engine's '+' (↑ opens
       a new slot there): light the rack's own + so the cursor is never nowhere */
    const plus = g.add && g.cards.some(c => c.on && c.dials.length && c.foc >= c.dials.length);
    put($('ss-rk' + gi), 'ss-rk' + (g.on ? ' on' : '') + (plus ? ' plus' : ''), 'class'); });
  const aim = lensEl.querySelector('.lz-aim'); if (aim) { const d = L.dials.find(x => x.sp && x.sp.key === '_dest'), none = !!d && /^\??off$/.test(d.txt); put(aim, none ? 'Choose the dial it moves' : '+ another dial'); put(aim, 'lz-aim' + (none ? ' first' : ''), 'class'); }
  const tiny = cellsEl.classList.contains('tiny');
  const tied = v.master || !shape ? new Set() : links(v);
  for (const c of CARDS) {
    if (!c.el) continue;                  // the browser's own: no tile
    put($(ID(c, 'c')), 'tl' + (c.rid === 'vox' ? ' tl-voice' : '') + (c.on ? ' on' : '') + (c.off ? ' off' : '') + (c === L && shape ? ' lens' : '') + (tied.has(c.key) ? ' tied' : '') + (XY === c.key ? ' pad' : '') + (c.rid === 'mod' ? ' md' : ''), 'class');
    { /* at rest: its name and its one number. Under a drag: both params, by name */
      const q = xyOf(c), m = c.dials[mainOf(c)], dx = c.dials[q.x], dy = c.dials[q.y], pad = XY === c.key;
      const pn = d => word.param(d.lbl, c.rid);
      put($(ID(c, 'mv')), pad ? (dy ? pn(dy) + ' ' + dy.txt : '') : c.prst ? (t => kitCat(t))((c.dials.find(d => !d.side) || {}).txt || '') : isNew(c) ? '' : tiny && c.rid === 'mod' ? nameOf(c).split(' → ')[0] : m ? m.txt : '');
      const nm = c.prst ? c.title : nameOf(c);
      put($(ID(c, 't')), pad ? (dx ? pn(dx) + ' ' + dx.txt : nm) : (tiny && c.rid === 'mod' ? nm.replace(/^.* → /, '→ ') : nm) || '');
      if (c.el.title !== (c.hint = c.prst || q.y < 0 ? '' : 'drag ↕ ' + pn(dy) + (dx ? ' · ↔ ' + pn(dx) : ''))) c.el.title = c.hint; }
    c.dials.forEach((d, i) => {
      const vEl = $(ID(c, 'v' + i)); if (vEl) put(vEl, sayVal(c, d));
      put($(ID(c, 'l' + i)), d.lbl === 'auto' ? 'loops by itself' : word.param(d.lbl, c.rid));
      const cell = c.cells && c.cells[i]; if (!cell) return;
      const st = (c.on && i === c.foc ? (v.live ? ' foc live' : ' foc') : '') + (d.dot ? ' prep' : '');
      if (cell.kind === 'dial') put(cell.el, 'ss-d' + st + (d.n == null ? ' word' : ''), 'class');
      else {
        put(cell.el, 'ss-c ' + (cell.kind === 'pads' ? 'pick pads row' : cell.kind === 'pick' && d.picks.length > 7 ? 'pick row' : cell.kind) + st + (cell.kind === 'tog' && Math.round(d.raw) > 0 ? ' yes' : ''), 'class');
        if (cell.kind === 'pick' || cell.kind === 'pads') { (d.picks || d.pads).forEach((x, n) => put($(ID(c, 'o' + i) + '_' + n), x[0] === d.now ? 'on' : '', 'class')); if (d.lbl === 'engine') put($(ID(c, 's' + i)), word.engine(d.now)); }
        if (cell.kind === 'seg') { const cur = Math.round(d.raw); optsOf(d.sp).forEach(x => put($(ID(c, 'o' + i) + '_' + x.k), x.k === cur ? 'on' : '', 'class')); }
      }
    });
  }
  /* the keyboard walked somewhere off-screen: slide the card into view —
   only when the lit card CHANGES, so a scroll you made is left alone */
  const onKey = onC ? onC.key : '';
  if (onKey !== lastOn) { lastOn = onKey; if (onC && onC.el && cellsEl.contains(onC.el)) { const a = onC.el.offsetLeft, b = a + onC.el.offsetWidth, L = cellsEl.scrollLeft, W = cellsEl.clientWidth;
    if (a < L) cellsEl.scrollTo({ left: a - 24, behavior: 'smooth' }); else if (b > L + W) cellsEl.scrollTo({ left: b - W + 24, behavior: 'smooth' }); } }
});
/* for tools/probe.js `strip`: what the strip believes, read the way it draws */
ST.stripView = () => model();
ST.stripCards = () => CARDS;
const hear = pc => { if (!S.mSel) hearSound(S.curPreset, pc); };
/* for the browser (ui/panels.js): the sound's own fields, and a choice by name */
ST.sound = { card: () => V && !V.master ? V.prst : null, pad: pickPad, open: () => { if (V && V.prst) goCard(V.prst); },
  hear,
  pick(lbl, v) { const desk = S.layer < 2; ST.enter(); const was = [S.curMod, S.curSlot, S.slotParam, S.curParam]; const c = fresh(V.prst), i = c ? c.dials.findIndex(d => d.lbl === lbl) : -1; if (i < 0) return; focusP(c, i); if (aimed) pickField(lbl, v);
    /* the arrows stay on the dial they were on: the lists have their own (hold or tap `) */
    [S.curMod, S.curSlot, S.slotParam, S.curParam] = was; const sp = specsHere(), M = MODULES[S.curMod], at = flatView(S.curMod) ? S.curParam : S.slotParam; if (!sp || M.prs || !sp[at] || (M.slot && !flatView(S.curMod) && M.abbr(modHolder(S.presets[S.editSnd], M.id)[M.id][S.curSlot] || {}) === '···')) landSlot();
    if (desk && S.layer === 2) surface(); hear(); },     // picked on the desk: stay on the desk
  picks: lbl => picksOf(lbl, S.presets[V.pi]) || [], now: lbl => { const p = S.presets[V.pi]; return pickNow(lbl, p, lbl === 'model' ? p.pmodel || PROCNAMES[0] : ''); } };

/* ---- measure: arcs and pictures, and the box each is clipped to ---- */
let CLIP = null, LCLIP = null;
ST.measures.push(r => {
  ST.cover = host.classList.contains('brw') ? r($('ss-brw')) : null;
  CLIP = r(cellsEl); LCLIP = r(lensEl);
  for (const c of CARDS) {
    c.R = (c.cells || []).map(cell => cell && cell.arc ? r(cell.arc) : null);
    const p = c === L && $(ID(c, 'p')); c.PB = p ? r(p) : null;
    const m = c.ek && $(ID(c, 'm')); c.MB = m ? r(m) : null;
  }
});

/* ---- draw ---- */
const A0 = Math.PI * 0.75, SW = Math.PI * 1.5;
const inset = (B, p) => ({ x: B.x + p, y: B.y + p, w: B.w - p * 2, h: B.h - p * 2 });
const dialNum = (c, lbl, d) => { const x = c.dials.find(q => q.lbl === lbl); const n = x && parseFloat(String(x.txt).replace(/[^0-9.\-]/g, '')); return isFinite(n) ? n : d; };
const dur9 = W => W.hi - W.lo < 0.999;
/* mini: the same picture on a tile — no handles, no analyser behind it */
function drawEditor(g, B, c, mini) {
  const Dw = ST.draw, sl = c.slot, hue = V.hue, an = bus(c.pi), EK = c.ek;
  if (!Dw || (!sl && EK !== 'aud')) return;
  const H0 = []; if (!mini) c.H = H0;
  const H = (id, x, y, x_, y_, xpx, ypx, w_) => { const h = { id, x, y, x_, y_, xpx, ypx, w_ }; H0.push(h); return h; };
  const dot = h => { const on = (grab && grab.c === c && grab.h.id === h.id) || hoverH === c.key + h.id; g.fillStyle = on ? '#FFFFFF' : '#1B1730'; g.strokeStyle = on ? '#FFFFFF' : hue; g.lineWidth = 2; g.beginPath(); g.arc(h.x, h.y, on ? 6 : 4.5, 0, 6.2832); g.fill(); g.stroke(); };
  const m = mini ? 0 : 8;        // the lens's picture is inset by 9: room for a handle on its edge
  g.save(); g.beginPath(); g.rect(B.x - m, B.y - m, B.w + m * 2, B.h + m * 2); g.clip();
  if (EK === 'aud') {
    /* THE WHOLE TAKE, left to right: what plays is lit, what is cropped off or
       never reached is dim. Drag the two edges; the letters are where each key
       jumps to; the white lines are every cursor reading it right now. */
    const pi = c.pi, pre = S.presets[pi], au = pre.au || {}, buf = engine.audBuf[pi] || (engine.granBuf || [])[pi];
    if (!buf) { if (!mini) { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#E3DEF2'; g.font = '600 13px Inter, sans-serif'; g.fillText('no take yet', B.x + B.w / 2, B.y + B.h / 2 - 10); g.fillStyle = '#BDB6D8'; g.font = '500 12px Inter, sans-serif'; g.fillText('drop a file here, or hold esc + tab to record', B.x + B.w / 2, B.y + B.h / 2 + 10, B.w - 12); g.textAlign = 'start'; g.textBaseline = 'alphabetic'; } g.restore(); return; }
    const W = audWin(au), l = S.patterns[S.editPat].lanes[pi], L = (l && l.len) || 4, X = f => B.x + f * B.w, gain = Math.max(0, Math.min(1, au.gain ?? 0.9));
    const semis = Math.round(au.pmode || 0) ? 0 : (au.semis || 0), rate = Math.abs(audRate(au, (W.hi - W.lo) * buf.duration, L * spb())) * Math.pow(2, semis / 12) || 1;
    const back = (audSpd(au) < 0) !== W.rev, beat = spb() * rate / buf.duration, end = L * beat;         // how much of the take one loop gets through
    const run = autoCur(pre), short = run && end < (W.hi - W.lo) - 0.004, lo = short && back ? W.hi - end : W.lo, hi = short && !back ? W.lo + end : W.hi;
    const T9 = mini ? B : { x: B.x, y: B.y + 13, w: B.w, h: B.h - 27 };
    if (!mini) { g.fillStyle = '#FFFFFF'; g.globalAlpha = 0.05; g.fillRect(X(lo), T9.y, (hi - lo) * B.w, T9.h); g.globalAlpha = 1; }
    Dw.take(g, T9, Dw.peaks(buf), u => u, f => f >= lo && f <= hi, gain, hue, false);
    if (!mini) {
      g.fillStyle = '#FFFFFF2E';                                            // the bars, on the take
      const nb = beat > 0 ? Math.floor((hi - lo) / (4 * beat) + 0.001) : 0; if (nb < 33) for (let b = 1; b <= nb; b++) { const f = back ? hi - b * 4 * beat : lo + b * 4 * beat; if (f > lo + 0.004 && f < hi - 0.004) g.fillRect(X(f), T9.y, 1, T9.h); }
      const cloud = cmodeOf(pre) === 2, st = engine.gn && engine.gn[pi] && engine.gn[pi].stat;
      if (cloud && st && Number.isFinite(st.cpos)) { const s = Math.max(0.006, Math.min(1, st.cspr || 0)); g.fillStyle = hue; g.globalAlpha = 0.18; for (const k of [-1, 0, 1]) g.fillRect(X(st.cpos - s / 2 + k), T9.y, s * B.w, T9.h); g.globalAlpha = 1; }
      /* the keys: which letter jumps where. Only as many as there is room to read */
      if (!kmodeOf(pre)) { const cuts = safe(() => engine.audCuts(pi), []) || []; g.font = '600 10px "JetBrains Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; let last = -99;
        const down = new Set(); for (const k in (AUD.gk || {})) { const h = AUD.gk[k]; if (h && h.pi === pi && h.sl != null) down.add(h.sl); }
        cuts.forEach((_, k) => { const x = X(cutAt(pi, k)), on = down.has(k); g.fillStyle = on ? '#FFFFFF' : '#FFFFFF22'; g.fillRect(x, T9.y, 1, on ? T9.h : 5); if (x - last < 11 && !on) return; last = x; g.fillStyle = on ? '#FFFFFF' : '#CFC9E4'; if (KBSEQ[k]) g.fillText(KBSEQ[k].slice(3), Math.max(B.x + 4, x), B.y + 9); }); g.textAlign = 'start'; }
      g.fillStyle = '#FFFFFF'; g.shadowColor = hue; g.shadowBlur = 8;
      for (const p of (engine.tapeViz && engine.tapeViz[pi]) || []) g.fillRect(X(p) - 0.75, T9.y, 1.5, T9.h);
      g.shadowBlur = 0; const gam = (st && st.gam) || [];
      ((engine.granViz && engine.granViz[pi]) || []).forEach((p, k) => { const a = Math.max(0.15, Math.min(1, gam[k] ?? 0.6)); g.globalAlpha = a; g.beginPath(); g.arc(X(p), T9.y + T9.h * (0.2 + 0.6 * ((k * 0.618) % 1)), 1.5 + 2.5 * a, 0, 6.2832); g.fill(); }); g.globalAlpha = 1;
      /* the two edges, and the numbers under them */
      const s9 = au.en ?? 1, one = B.w / 100, mid = T9.y + T9.h / 2;
      for (const f of [W.a, W.far]) { g.fillStyle = hue; g.fillRect(X(f) - 1, T9.y, 2, T9.h); }
      dot(H('s', X(W.a), mid, 'start', null, one)); dot(H('e', X(W.far), mid, 'length', null, Math.max(1, one * (s9 >= 0 ? 1 - W.a : W.a))));
      const sec = v => v.toFixed(v < 10 ? 2 : 1) + ' s'; g.font = '500 11px Inter, sans-serif'; g.fillStyle = '#CFC9E4'; g.textBaseline = 'alphabetic';
      g.fillText(sec(buf.duration) + ' take' + (dur9(W) ? ', plays ' + sec((hi - lo) * buf.duration) : '') + (back ? ', backwards' : '') + (run ? '' : ', only when you play it'), B.x, B.y + B.h - 1, B.w);
    }
  } else if (EK === 'flt') {
    if (!mini) Dw.grid(g, B);
    if (c.on && !mini) Dw.spectrum(g, B, an, '#BDB6D8', 0.35);
    const two = Math.round(sl.pol || 0) === 1;
    Dw.curve(g, B, Dw.response(FTW(sl), sl.frq || 1000, sl.q ?? 1, sl.gn || 0, two), hue, true);
    const x = Dw.freqX(B, sl.frq || 1000), shelf = /peaking|shelf/.test(FTW(sl));
    const y = shelf ? Dw.dbY(B, sl.gn || 0) : Dw.dbY(B, Math.min(24, 20 * Math.log10(Math.max(1, sl.q || 1))));
    const h = H('f', x, y, 'freq', shelf ? 'gain' : 'reso', 3, shelf ? 6 : 5);
    /* the cutoff follows the pointer: step until the corner sits under it */
    h.follow = e => {
      const tgt = Dw.xFreq(B, e.clientX);
      for (let n = 0; n < 48; n++) {
        const f0 = c.slot.frq || 1000, up = f0 < tgt;
        turn(c, 'freq', up ? 1 : -1, e);
        const f1 = c.slot.frq || 1000;
        if (f1 === f0 || (up ? f1 >= tgt : f1 <= tgt)) { if (Math.abs(Math.log(f1 / tgt)) > Math.abs(Math.log(f0 / tgt))) turn(c, 'freq', up ? -1 : 1, e); break; }
      }
      let acc = grab.ay; grab.ay = 0;
      while (Math.abs(acc) >= 5) { const d = acc > 0 ? 1 : -1; acc -= d * 5; turn(c, shelf ? 'gain' : 'reso', d, e); }
      grab.ay = acc;
    };
  } else if (EK === 'env') {
    const P = Dw.env(g, B, (sl.a ?? 0.01) * tm(sl), (sl.d ?? 0.2) * tm(sl), sl.s ?? 0.6, (sl.r ?? 0.3) * tm(sl), sl.crv, hue, true);
    H('a', P.A.x, P.A.y, 'atk', null, 4); H('d', P.D.x, P.D.y, 'dec', 'sus', 4, 3); H('r', P.R.x, P.R.y - 4, 'rel', null, 4);
  } else if (EK === 'lfo') {
    const free = !sl.syn, t = free ? AC.currentTime * (sl.rate || 1) : null;
    Dw.lfo(g, B, LFOW[sl.wav | 0], sl.skw, sl.ph, hue, t);
    H('l', B.x + B.w * 0.5, B.y + B.h * 0.5, free ? 'rate' : 'div', 'skew', 6, 4);
  } else if (EK === 'comp') {
    const L = live(c.pi, c.si), cp = L && L.cp, lim = XTYPES[sl.typ] === 'limit';
    const thr = cp ? cp.threshold.value : lim ? -30 + (sl.p1 ?? 0.5) * 30 : -60 + (sl.p1 ?? 0.5) * 60, ratio = cp ? cp.ratio.value : lim ? 20 : 1 + (sl.p2 ?? 0.3) * 19, knee = cp ? cp.knee.value : lim ? 0 : 6;
    const pk = an ? peakDb(an) : null;
    const p = Dw.comp(g, inset(B, 3), thr, ratio, knee, hue, pk, cp ? cp.reduction : 0);
    const lb = XTYPES[sl.typ] === 'comp';
    H('c', p.x, p.y, lb ? 'thresh' : 'ceil', lb ? 'ratio' : null, 4, 5);
    if (cp) { const gr = Math.min(24, -cp.reduction), bx = B.x + B.w - 7; g.fillStyle = C.wl; g.fillRect(bx, B.y + 3, 4, B.h - 6); g.fillStyle = '#FFB547'; g.fillRect(bx, B.y + 3, 4, (B.h - 6) * gr / 24); }
  } else if (EK === 'dly') {
    const sec = 0.02 + (sl.p1 ?? 0.3) * 1.3, pong = Math.round(sl.p3 || 0) >= 2;
    const p = Dw.echo(g, B, sec, sl.p2 ?? 0.4, pong, sl.mix ?? 0.5, sl.p5 || 0, hue);
    H('t', p.x, p.y, 'time', 'fdbk', 4, 6);
  } else if (EK === 'verb') {
    const sec = Math.round(sl.rv || 0) === 0 ? vrbSec(sl.p1 ?? 0.5) : 0.2 + (sl.p1 ?? 0.5) * 4.3;
    const p = Dw.tail(g, B, sec, sl.p2 ?? 0.5, (sl.p5 || 0) * 0.2, hue);
    H('p', p.pre.x, p.pre.y, 'pre', null, 4); const e2 = H('e', p.end.x, p.end.y, 'size', 'damp', 4, 3); e2.yinv = true;
  } else if (EK === 'sat') {
    const isSat = XTYPES[sl.typ] === 'sat', curve = safe(() => distCurve(isSat ? Math.round(sl.p3 || 0) + 1 : 1, sl.p1 ?? 0.3), null);
    const p = Dw.shaper(g, B, curve, hue, an && c.on ? peakAmp(an) : null);
    H('s', p.x, p.y, null, 'drive', 0, 3);
  } else if (EK === 'swp') {
    const t = XTYPES[sl.typ], hz = dialNum(c, 'rate', 1), dep = sl.p2 ?? 0.5;
    const p = Dw.sweep(g, B, hz, dep, hue, AC.currentTime, t === 'trm');
    H('w', p.x, p.y, 'rate', t === 'fla' ? 'fdbk' : 'depth', 5, 3);
  } else if (EK === 'gate') {
    const h = ring(c, an ? peakAmp(an) / 0.5 : 0, mini);
    const p = Dw.history(g, B, h.buf, h.at, hue, (sl.p1 ?? 0.3) * 0.25 / 0.5, C.wl);
    if (p) H('g', p.x, p.y, null, 'thresh', 0, 3);
  } else if (EK === 'duck') {
    const fch = Math.round(dialNum(c, 'follow', 1)), fan = bus(fch), amt = sl.p2 ?? 0.5;
    const lv = fan ? Math.min(1, peakAmp(fan) * 2) : 0, h = ring(c, lv, mini);
    Dw.history(g, B, h.buf, h.at, C.wt);
    g.strokeStyle = hue; g.lineWidth = 2; g.beginPath();
    for (let i = 0; i < h.buf.length; i++) { const v = h.buf[(h.at + i) % h.buf.length], gn = 1 - amt * v, x = B.x + i / (h.buf.length - 1) * B.w, y = B.y + 3 + (1 - gn) * (B.h - 6); i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke();
    const k = H('k', B.x + B.w - 10, B.y + 3 + amt * (B.h - 6), 'rel', 'amt', 5, 3); k.yinv = true;
  } else if (EK === 'amt') {
    /* a source with no shape of its own (key, velocity, wheel…): what it does
       to the target, low to high */
    const i = c.dials.findIndex(d => d.lbl === 'amt'), n = i < 0 || c.dials[i].n == null ? 0.5 : c.dials[i].n, v = c.dials[i] && c.dials[i].bi ? n * 2 - 1 : n;
    const y0 = B.y + B.h / 2, y1 = y0 - v * (B.h / 2 - 6);
    g.strokeStyle = C.wl; g.lineWidth = 1; g.beginPath(); g.moveTo(B.x, y0); g.lineTo(B.x + B.w, y0); g.stroke();
    g.fillStyle = hue + '22'; g.beginPath(); g.moveTo(B.x, y0); g.lineTo(B.x + B.w - 8, y1); g.lineTo(B.x + B.w - 8, y0); g.fill();
    g.strokeStyle = hue; g.lineWidth = 2; g.beginPath(); g.moveTo(B.x, y0); g.lineTo(B.x + B.w - 8, y1); g.stroke();
    H('v', B.x + B.w - 8, y1, null, 'amt', 0, 3);
  } else if (EK === 'uni') {
    const p = Dw.unison(g, B, sl.uni, sl.sprd || 0, sl.wide ?? 0.5, hue);
    H('u', p.x, p.y, 'wide', 'sprd', 4, 4, 'uni');
  } else if (EK === 'ply') {
    const pt = PTYPES[sl.typ], p = Dw.play(g, B, pt, sl, hue, plyX()), hd = PLYH[pt];
    if (p && hd) { const h = H('y', p.x, p.y, hd[0], hd[1], hd[2], hd[3], hd[4]); h.xinv = !!hd[5]; h.yinv = !!hd[6]; }
  } else if (EK === 'osc') {
    if (c.on && !mini) Dw.trace(g, B, an, '#BDB6D866', 3);
    Dw.wave(g, B, WAVES[sl.wav | 0], sl.amt, hue, 2);
    /* the handle sits on the wave's own first peak, whatever its shape */
    let pk = 0, at = 8; for (let i = 0; i <= 32; i++) { const v = Dw.waveAt(WAVES[sl.wav | 0], i / 64 * 2); if (v == null) break; if (v > pk + 0.001) { pk = v; at = i; } }
    H('o', B.x + B.w * at / 64, B.y + B.h / 2 - B.h / 2 * 0.9 * (pk || 1) * Math.max(0.06, Math.min(1, sl.amt)), null, 'level', 0, 3);
  }
  if (!mini) for (const h of H0) dot(h);
  g.restore();
}
const ampBuf = new WeakMap();
function peakAmp(an) {
  let t = ampBuf.get(an); if (!t) { t = new Float32Array(an.fftSize); ampBuf.set(an, t); }
  an.getFloatTimeDomainData(t); let p = 0; for (let i = 0; i < t.length; i++) p = Math.max(p, Math.abs(t[i]));
  return p;
}
/* a rolling level history for the gate and the ducker, one sample a frame, per card */
function ring(c, v, mini) { const R = c.ring || (c.ring = { buf: new Float32Array(120), at: 0 }); if (mini && c === L && c.PB && c.PB.w > 20) return R; /* the lens already wrote this frame's */ R.buf[R.at] = Math.min(1, v); R.at = (R.at + 1) % R.buf.length; return R; }
function peakDb(an) { const p = peakAmp(an); return p > 0 ? 20 * Math.log10(p) : null; }
const clipTo = (g, B) => { g.save(); g.beginPath(); g.rect(B.x, B.y, B.w, B.h); g.clip(); };
/* the cap's light, made once per place and size: a gradient a frame per dial is waste */
const KNOB = new Map(); ST.relook = () => { KNOB.clear(); };
function knob(g, x, y, r) {
  const k = x.toFixed(1) + ',' + y.toFixed(1) + ',' + r.toFixed(1); let f = KNOB.get(k); if (f) return f;
  if (KNOB.size > 200) KNOB.clear();
  f = g.createRadialGradient(x - r * 0.35, y - r * 0.5, r * 0.1, x, y, r * 1.15); f.addColorStop(0, C.knob[0]); f.addColorStop(0.55, C.knob[1]); f.addColorStop(1, C.knob[2]); KNOB.set(k, f); return f;
}
ST.draws.push(g => {
  if (!V) return;
  const hue = V.hue;
  for (const c of CARDS) {
    const box = LCLIP; if (!box) continue;
    clipTo(g, box);
    (c.cells || []).forEach((cell, i) => {
      const B = c.R && c.R[i], d = c.dials[i];
      if (!B || !cell || !d || d.n == null || B.w < 8) return;
      if (B.x + B.w < box.x || B.x > box.x + box.w) return;
      cell.cur += (d.n - cell.cur) * 0.35;
      if (Math.abs(d.n - cell.cur) < 0.001) cell.cur = d.n;
      const foc = c.on && i === c.foc, lv = foc && V.live;
      const cx = B.x + B.w / 2, cy = B.y + B.h / 2, rad = Math.min(B.w, B.h) / 2 - 4;
      if (rad < 3) return;
      const kr = rad - 6;
      if (kr > 5) {
        g.fillStyle = C.sh + '66'; g.beginPath(); g.arc(cx, cy + 3, kr + 1, 0, 6.2832); g.fill();
        g.fillStyle = knob(g, cx, cy, kr); g.beginPath(); g.arc(cx, cy, kr, 0, 6.2832); g.fill();
        g.lineWidth = 1; g.strokeStyle = '#FFFFFF30'; g.beginPath(); g.arc(cx, cy, kr - 0.5, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
      }
      g.lineCap = 'round'; g.lineWidth = lv ? 5 : 4;
      g.strokeStyle = C.tr;
      g.beginPath(); g.arc(cx, cy, rad, A0, A0 + SW); g.stroke();
      const from = d.bi ? A0 + SW / 2 : A0, to = A0 + SW * cell.cur;
      g.strokeStyle = lv ? hue : foc ? hue + 'CC' : hue + '88';
      if (lv) { g.shadowColor = hue; g.shadowBlur = 12; }
      g.beginPath(); g.arc(cx, cy, rad, Math.min(from, to), Math.max(from, to) + 0.0001); g.stroke();
      g.shadowBlur = 0;
      if (kr > 5) { g.strokeStyle = C.kp; g.lineWidth = Math.max(2, kr * 0.13); g.beginPath(); g.moveTo(cx + Math.cos(to) * kr * 0.42, cy + Math.sin(to) * kr * 0.42); g.lineTo(cx + Math.cos(to) * kr * 0.84, cy + Math.sin(to) * kr * 0.84); g.stroke(); }
      else { g.fillStyle = C.tk; g.beginPath(); g.arc(cx + Math.cos(to) * rad, cy + Math.sin(to) * rad, lv ? 3 : 2, 0, 6.2832); g.fill(); }
      if (ST.mv) ST.mv.arc(g, c, i, cx, cy, rad, A0, SW, hue);
    });
    g.lineCap = 'butt';
    if (c.PB && c.ek && c.PB.w > 20 && c.PB.x + c.PB.w > box.x && c.PB.x < box.x + box.w) drawEditor(g, inset(c.PB, 9), c);
    g.restore();
    if (c.MB && CLIP && c.MB.x + c.MB.w > CLIP.x && c.MB.x < CLIP.x + CLIP.w) { clipTo(g, CLIP); if (c !== L) g.globalAlpha = c.off ? 0.3 : 0.6; drawEditor(g, c.MB, c, true);
      /* the pad's puck: where the two params are, while you are on it */
      if (XY === c.key || hoverT === c.key) { const q = xyOf(c), n = i => c.dials[i] && c.dials[i].n != null ? c.dials[i].n : 0.5;
        if (q.y >= 0) { const M = c.MB, x = M.x + 4 + n(q.x) * (M.w - 8), y = M.y + 4 + (1 - n(q.y)) * (M.h - 8);
          g.globalAlpha = 1; g.strokeStyle = '#FFFFFF33'; g.lineWidth = 1; g.beginPath(); g.moveTo(M.x, y); g.lineTo(M.x + M.w, y); if (q.x >= 0) { g.moveTo(x, M.y); g.lineTo(x, M.y + M.h); } g.stroke();
          g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x, y, 3.5, 0, 6.2832); g.fill(); } }
      g.restore(); }
  }
});
})();
