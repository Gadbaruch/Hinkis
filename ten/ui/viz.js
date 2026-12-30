"use strict";
/* =====================================================================
   TEN · Studio — THE RIGHT SIDE: four live pictures and the folded clips.

   Gad, 2026-12-28: "we can use more bigger space on the right side… put [the
   clips] in a collapsed way for now and make more and bigger visualizers".

     LOOP     everything that plays, as rings round one hand: channel 1 in the
              middle, 9 outside, and round them how loud the mix was there
     MIX      who is where: each channel's spectrum in its own colour, the
              whole mix as the white line over them
     CHANNEL  the one you are on, close up: its wave over its spectrum
     WIDTH    left against right. A line straight up is mono, a cloud is wide

   It reads. Its own analysers hang off the OUTPUT of the engine's (an analyser
   passes sound through), so nothing of the engine's is changed and the finer
   resolution is not asked of the ones the meters use. Everything eases by TIME,
   never by frame. Drawn on a sheet of its own, #st-pics (see the end).
   ===================================================================== */
(function(){
const ST = window.STUDIO, put = ST.put, HUE = ST.HUE, C = ST.C, Dw = ST.draw;
const $ = id => document.getElementById(id), TAU = Math.PI * 2, clampv = (v, a, b) => v < a ? a : v > b ? b : v, mod = (a, n) => ((a % n) + n) % n;
const lB = ST.panel(6, 'sv-loop', 'Loop'), wB = ST.panel(7, 'sv-wid', 'Width'), mB = $('sp-viz-b'), cB = $('sp-chs-b');

/* ---------------- THE FOLD ---------------- */
/* closed until you open it, and it stays how you left it. Its own key in the
   browser, like the first steps': a set does not carry it */
const KEY = 'ten-clips', box = $('sp-clips'), fold = $('sp-fold');
let open = false; try { open = localStorage[KEY] === '1'; } catch (_) {}
ST.clipsOpen = on => {
  if (on === undefined) return open;
  open = !!on; try { localStorage[KEY] = open ? '1' : '0'; } catch (_) {}
  dress(); ST.moved();
};
const dress = () => { box.className = open ? 'open' : ''; fold.setAttribute('aria-expanded', open); };
fold.addEventListener('click', () => ST.clipsOpen(!open)); dress();
ST.texts.push(() => {
  const L = k => CLIPKEYS[k | 0].toUpperCase(), at = CHANS().map(i => (S.clipAt && S.clipAt[i]) || 0), same = at.every(k => k === at[0]);
  put($('sp-fold-s'), 'scene ' + L(S.sceneAt) + (same ? ', clip ' + L(at[0]) : ', clips mixed'));
});

/* ---------------- WHAT THE MIX PICTURE SHOWS ---------------- */
/* Gad, 2026-12-29: "switch the spectrogram to show final mix or all or selected
   channels". Selected follows the channel you are on until you pick some by number;
   put the last one out and it follows you again. */
const VK = 'ten-mixview', V9 = { m: 'all', p: [] }; try { const v = JSON.parse(localStorage[VK] || '{}'); if (/^(mix|all|sel)$/.test(v.m)) V9.m = v.m; if (Array.isArray(v.p)) V9.p = v.p.filter(i => i >= 1 && i <= 9); } catch (_) {}
$('sp-viz-t').insertAdjacentHTML('afterend', '<span id="sv-sw" role="group" aria-label="What the picture shows"><button type="button" data-m="mix">Final mix</button><button type="button" data-m="all">All</button><button type="button" data-m="sel">Selected</button></span>');
mB.insertAdjacentHTML('beforebegin', '<div id="sv-pick"></div>');
const swB = $('sv-sw'), pkB = $('sv-pick'); let pkSig = '';
const shown = () => V9.m === 'mix' ? [] : V9.m === 'all' ? CHANS() : V9.p.length ? V9.p : S.mSel ? [] : [S.curPreset];
ST.mixView = (m, p) => { if (m) V9.m = m; if (p) V9.p = p; if (m || p) { try { localStorage[VK] = JSON.stringify(V9); } catch (_) {} pkSig = ''; ST.moved(); } return { ...V9, shown: shown() }; };
swB.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) ST.mixView(b.dataset.m); });
pkB.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i, now = shown(); ST.mixView('sel', now.includes(i) ? V9.p.filter(x => x !== i) : [...now, i].sort()); });
ST.texts.push(() => {
  const now = shown(), sig = V9.m + now + '|' + V9.p + CHANS().map(i => HUE[i] + (S.presets[i] || {}).name); if (sig === pkSig) return; pkSig = sig;
  for (const b of swB.children) b.setAttribute('aria-pressed', b.dataset.m === V9.m);
  pkB.className = V9.m === 'sel' ? 'on' : '';
  pkB.innerHTML = V9.m === 'sel' ? CHANS().filter(i => i).map(i => `<button type="button" data-i="${i}" aria-pressed="${now.includes(i)}" aria-label="${ST.word.name((S.presets[i] || {}).name) || 'channel ' + i}" style="--hue:${HUE[i]}">${i}</button>`).join('') + (V9.p.length ? '' : '<span>follows the channel you are on</span>') : '';
  ST.moved();
});

/* ---------------- listening ---------------- */
const FFT = 4096, TAP = {};
const tapOf = i => {
  if (TAP[i]) return TAP[i];
  const src = i ? engine.buses[i] && engine.buses[i].an : engine.mAn; if (!src) return null;
  const an = AC.createAnalyser(); an.fftSize = i ? 2048 : FFT; an.smoothingTimeConstant = 0; src.connect(an);
  return TAP[i] = { an, raw: new Float32Array(an.frequencyBinCount), sm: new Float32Array(N), top: 0 };
};
let LR = null;
const sides = () => {
  if (LR || !engine.mAn) return LR;
  const sp = AC.createChannelSplitter(2), l = AC.createAnalyser(), r = AC.createAnalyser(); l.fftSize = r.fftSize = 1024;
  engine.mAn.connect(sp); sp.connect(l, 0); sp.connect(r, 1);
  return LR = { l, r, a: new Float32Array(1024), b: new Float32Array(1024), pk: 0.2, wide: 0 };
};
/* one spectrum, 30 Hz to 16 kHz in even steps to the ear, tilted 3 dB an octave
   so a balanced mix lies level instead of falling away to the right */
const N = 96, F = Float32Array.from({ length: N }, (_, i) => 30 * Math.pow(16000 / 30, i / (N - 1))), STEP = Math.pow(16000 / 30, 0.5 / (N - 1));
function listen(t, dt) {
  const { an, raw, sm } = t, hz = AC.sampleRate / 2 / raw.length, up = 1 - Math.exp(-dt / 0.018), dn = 1 - Math.exp(-dt / 0.16);
  an.getFloatFrequencyData(raw); t.top = 0;
  for (let i = 0; i < N; i++) {
    const a = F[i] / STEP / hz, b = F[i] * STEP / hz; let d;
    if (b - a < 1) { const x = F[i] / hz, k = Math.floor(x), f = x - k; d = raw[k] * (1 - f) + raw[Math.min(raw.length - 1, k + 1)] * f; }
    else { d = -200; for (let k = Math.ceil(a); k <= b && k < raw.length; k++) if (raw[k] > d) d = raw[k]; }
    d += 3 * Math.log2(F[i] / 1000);
    const v = d > -84 ? clampv((d + 84) / 56, 0, 1) : 0;         // a silent bin is -Infinity
    sm[i] += (v - sm[i]) * (v > sm[i] ? up : dn); if (sm[i] > t.top) t.top = sm[i];
  }
}

/* ---- where they are ---- */
let R = {};
ST.measures.push(r => { R = { loop: r(lB), mix: r(mB), ch: r(cB), wid: r(wB) }; });
const seen = B => B && B.w > 24 && B.h > 24;
const lanesNow = () => { const p = S.patterns && S.patterns[S.editPat]; return p ? p.lanes : []; };
const heard = i => { const L = lanesNow(), l = L[i]; return !!l && !l.mute && (!L.some((x, n) => n && x && x.solo) || l.solo); };
let last = 0, dt = 0;

/* ---------------- LOOP ---------------- */
/* one time round is the longest loop there is, up to four bars. A shorter one
   repeats inside it; a longer one shows the stretch you are in */
const HALO = 192, halo = new Float32Array(HALO); let cycWas = 0, core = 0, haloAt = -1;
const turn = f => f * TAU - Math.PI / 2;
const rings = document.createElement('canvas'), rg = rings.getContext('2d'); let ringSig = '', PR = 1;
function paintRings(B, LS, list, cyc, from, r0, r1, w) {
  const g = rg, cx = B.w / 2, cy = B.h / 2; rings.width = Math.round(B.w * PR); rings.height = Math.round(B.h * PR); g.setTransform(PR, 0, 0, PR, 0, 0);
  /* the beats, faint, bars a little stronger */
  g.lineWidth = 1;
  for (let b = 0; b < cyc; b++) { const a = turn(b / cyc), c = Math.cos(a), s = Math.sin(a); g.strokeStyle = b % 4 ? C.w1 : C.w2; g.beginPath(); g.moveTo(cx + c * r0, cy + s * r0); g.lineTo(cx + c * r1, cy + s * r1); g.stroke(); }
  list.forEach((i, n) => {
    const l = LS[i], r = r0 + (n + 0.5) * w, hue = HUE[i], len = l.len || 4, me = i === S.curPreset && !S.mSel, least = 3 / r / TAU * cyc;
    g.lineWidth = me ? 2 : 1; g.strokeStyle = me ? hue + '66' : C.w2; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke();
    g.lineWidth = Math.max(2, w * 0.56); g.strokeStyle = hue;
    for (let z = 0; z < 3; z++) {                                // three loudnesses, three strokes
      g.beginPath();
      for (const e of l.events) {
        if (e.t < 0 || e.t >= len || Math.min(2, Math.floor((e.vel ?? 0.9) * 3)) !== z) continue;
        const d = Math.min(cyc * 0.98, Math.max(least, (e.dur || 0.25) * 0.94));
        for (let t = e.t + Math.ceil((from - e.t - 1e-6) / len) * len; t < from + cyc - 1e-6; t += len) { const a = turn((t - from) / cyc); g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.arc(cx, cy, r, a, a + d / cyc * TAU); }
      }
      g.globalAlpha = (heard(i) ? 1 : 0.3) * [0.4, 0.62, 0.9][z]; g.stroke();
    }
    g.globalAlpha = 1;
  });
}
function drawLoop(g, B, pos) {
  const LS = lanesNow(), list = CHANS().filter(i => LS[i]);
  let cyc = 4; for (const i of list) { const l = LS[i]; if (l.events.length || isAudioCh(i) || isGranCh(i)) cyc = Math.max(cyc, l.len || 4); }
  cyc = Math.min(16, cyc);
  if (cyc !== cycWas) { halo.fill(0); cycWas = cyc; haloAt = -1; }
  const from = Math.floor(pos / cyc) * cyc, at = mod(pos, cyc) / cyc, cx = B.x + B.w / 2, cy = B.y + B.h / 2, O = Math.min(B.w, B.h) / 2 - 8;
  const r0 = O * 0.24, r1 = O * 0.83, w = (r1 - r0) / Math.max(1, list.length), lv = ST.level || {};
  /* round the outside: how loud the whole mix was at that place, last time by */
  const now = T.playing ? Math.floor(at * HALO) % HALO : -1;
  if (now >= 0) { const v = Math.pow(Math.min(1, lv[0] || 0), 0.7); if (now !== haloAt) { for (let k = haloAt < 0 ? now : (haloAt + 1) % HALO, n = 0; n < 12; k = (k + 1) % HALO, n++) { halo[k] = v; if (k === now) break; } haloAt = now; } else halo[now] = Math.max(halo[now], v); }
  else { haloAt = -1; const k = Math.exp(-dt / 0.9); for (let i = 0; i < HALO; i++) halo[i] *= k; }
  g.lineCap = 'round'; g.lineWidth = Math.max(1.5, TAU * O * 0.9 / HALO * 0.55);
  for (let q = 0; q < 6; q++) {                                  // six strengths, six strokes, not 192
    g.beginPath(); let any = false;
    for (let i = 0; i < HALO; i++) {
      const age = now < 0 ? 0.4 : mod(now - i, HALO) / HALO; if (Math.min(5, Math.floor(age * 6)) !== q) continue;
      const a = turn((i + 0.5) / HALO), h = halo[i] * (O - r1 - 7), c = Math.cos(a), s = Math.sin(a), e = r1 + 6;
      g.moveTo(cx + c * e, cy + s * e); g.lineTo(cx + c * (e + h + 0.01), cy + s * (e + h + 0.01)); any = true;
    }
    if (any) { g.strokeStyle = '#8CF0D2' + ['F0', 'B8', '90', '70', '58', '44'][q]; g.stroke(); }
  }
  /* what stands still (the beats, the grooves, the notes) is painted once on a sheet
     of its own and laid down, and painted again only when one of these changes */
  let h = 0; const lit = [];
  for (const i of list) { const l = LS[i], on = heard(i), len = l.len || 4, n = list.indexOf(i); h = Math.imul(h, 31) + (on ? 7 : 3) | 0;
    for (const e of l.events) { h = Math.imul(h, 31) + ((e.t * 960 | 0) ^ ((e.dur || 0.25) * 961 | 0) << 9 ^ ((e.vel ?? 0.9) * 3 | 0) << 20) | 0;
      if (!T.playing || !on || e.t < 0 || e.t >= len) continue;
      const into = mod(pos - e.t, len); if (into < Math.max(0.12, Math.min(len, e.dur || 0.25)) && mod(pos - into, cyc) <= at * cyc + 1e-6) lit.push(i, n, turn(mod(pos - into, cyc) / cyc), Math.min(cyc * 0.98, Math.max(3 / (r0 + (n + 0.5) * w) / TAU * cyc, (e.dur || 0.25) * 0.94)) / cyc * TAU, into); }
    h = Math.imul(h, 31) + len * 16 | 0; }
  const me0 = S.mSel ? 0 : S.curPreset, sig = [B.w, B.h, cyc, from % 960, list, me0, C.w1, C.w2, HUE[1], HUE[5], PR, h].join('|');
  if (sig !== ringSig) { ringSig = sig; paintRings(B, LS, list, cyc, from, r0, r1, w); }
  /* the groove lights with the channel's own level, so a tail and a take show too */
  list.forEach((i, n) => { const x = heard(i) ? Math.pow(Math.min(1, lv[i] || 0), 0.6) : 0; if (x < 0.03) return; g.globalAlpha = x * 0.3; g.strokeStyle = HUE[i]; g.lineWidth = w * (0.25 + 0.6 * x); g.beginPath(); g.arc(cx, cy, r0 + (n + 0.5) * w, 0, TAU); g.stroke(); });
  g.globalAlpha = 1; g.drawImage(rings, B.x, B.y, B.w, B.h);
  const thick = Math.max(2, w * 0.56); g.lineCap = 'butt';
  for (let k = 0; k < lit.length; k += 5) {                      // sounding: white, in a glow that dies away
    const r = r0 + (lit[k + 1] + 0.5) * w, p = lit[k + 2], q = p + lit[k + 3], fade = Math.max(0, 1 - lit[k + 4] / 0.6);
    g.globalAlpha = 0.25 + 0.4 * fade; g.strokeStyle = HUE[lit[k]]; g.lineWidth = thick + 4 + 10 * fade; g.beginPath(); g.arc(cx, cy, r, p, q); g.stroke();
    g.globalAlpha = 1; g.strokeStyle = '#FFFFFF'; g.lineWidth = thick; g.beginPath(); g.arc(cx, cy, r, p, q); g.stroke();
  }
  /* the middle breathes with the low end */
  const m = TAP[0]; let low = 0; if (m) for (let i = 0; i < 22; i++) low = Math.max(low, m.sm[i]);
  core += (low - core) * (1 - Math.exp(-dt / (low > core ? 0.015 : 0.14)));
  const cr = r0 * (0.3 + 0.5 * core); g.fillStyle = '#8CF0D2'; g.globalAlpha = 0.14 + 0.2 * core; g.beginPath(); g.arc(cx, cy, cr * 1.35, 0, TAU); g.fill(); g.globalAlpha = 0.35 + 0.65 * core; g.beginPath(); g.arc(cx, cy, cr, 0, TAU); g.fill(); g.globalAlpha = 1;
  if (T.playing) { const a = turn(at), c = Math.cos(a), s = Math.sin(a), rec = (S.patterns[S.editPat] || {}).state === 'rec'; g.strokeStyle = rec ? '#FF5A50' : '#FFFFFFD0'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + c * r0, cy + s * r0); g.lineTo(cx + c * (r1 + 4), cy + s * (r1 + 4)); g.stroke(); }
  g.lineCap = 'butt';
}

/* ---------------- MIX ---------------- */
const lineOf = (g, B, sm, first) => { for (let i = 0; i < N; i++) { const x = B.x + i / (N - 1) * B.w, y = B.y + B.h - sm[i] * B.h; i || !first ? g.lineTo(x, y) : g.moveTo(x, y); } };
let pkDb = -Infinity, pk = 0; const pkBuf = new Float32Array(FFT), hang = new Float32Array(N);
function drawMix(g, B) {
  const m = TAP[0];
  g.strokeStyle = C.w1; g.lineWidth = 1; g.fillStyle = C.wt; g.font = '500 10px ui-monospace,monospace'; g.beginPath();
  for (const [f, t] of [[100, '100'], [1000, '1k'], [10000, '10k']]) { const x = Math.round(B.x + Math.log(f / 30) / Math.log(16000 / 30) * B.w) + 0.5; g.moveTo(x, B.y); g.lineTo(x, B.y + B.h); g.fillText(t, x + 4, B.y + 10); }
  g.stroke(); if (!m) return;
  const keep = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round';
  const only = V9.m === 'mix';
  if (only) {                                                    // alone it is the picture: filled, its peaks hanging for a moment
    const G = g.createLinearGradient(B.x, 0, B.x + B.w, 0); [1, 2, 3, 4, 5, 6, 7, 8].forEach((c, k) => G.addColorStop(k / 7, HUE[c]));
    g.beginPath(); g.moveTo(B.x, B.y + B.h); lineOf(g, B, m.sm); g.lineTo(B.x + B.w, B.y + B.h); g.closePath(); g.fillStyle = G; g.globalAlpha = 0.42; g.fill();
    for (let i = 0; i < N; i++) hang[i] = Math.max(m.sm[i], hang[i] - dt * 0.16);
    g.beginPath(); lineOf(g, B, hang, true); g.strokeStyle = G; g.globalAlpha = 0.75; g.lineWidth = 1.25; g.stroke(); g.globalAlpha = 1;
  }
  for (const i of shown()) {
    const t = TAP[i]; if (!t || t.top < 0.02 || !heard(i)) continue;
    const me = V9.m === 'sel' || i === S.curPreset && !S.mSel;
    g.beginPath(); g.moveTo(B.x, B.y + B.h); lineOf(g, B, t.sm); g.lineTo(B.x + B.w, B.y + B.h); g.closePath(); g.fillStyle = HUE[i] + (me ? '50' : '2A'); g.fill();
    g.beginPath(); lineOf(g, B, t.sm, true); g.strokeStyle = HUE[i] + (me ? 'FF' : 'A0'); g.lineWidth = me ? 2 : 1.25; g.stroke();
  }
  g.globalCompositeOperation = keep;
  if (m.top > 0.02) { g.beginPath(); lineOf(g, B, m.sm, true); g.strokeStyle = only ? '#F7F4FF' : V9.m === 'sel' ? '#F7F4FF48' : '#F7F4FF90'; g.lineWidth = only ? 2 : 1.5; g.stroke(); }
  m.an.getFloatTimeDomainData(pkBuf); let p = 0; for (let i = FFT - 1024; i < FFT; i++) { const a = Math.abs(pkBuf[i]); if (a > p) p = a; }
  pk = Math.max(p, pk * Math.exp(-dt / 0.4)); pkDb = pk > 0.0005 ? 20 * Math.log10(pk) : -Infinity;
}

/* ---------------- CHANNEL ---------------- */
let chPk = 0;
function drawCh(g, B) {
  const V = ST.view && ST.view(); if (!V) return;
  const i = V.master ? 0 : V.pi, an = i ? engine.buses[i] && engine.buses[i].an : engine.mAn, t = TAP[i]; if (!an) return;
  if (t) { g.beginPath(); g.moveTo(B.x, B.y + B.h); lineOf(g, B, t.sm); g.lineTo(B.x + B.w, B.y + B.h); g.closePath(); g.fillStyle = V.hue + '3C'; g.fill(); }
  chPk = Math.max(Dw.trace(g, B, an, '#F7F4FF', 1.5) || 0, chPk * Math.exp(-dt / 0.4));
}

/* ---------------- WIDTH ---------------- */
/* its trail is kept on a sheet of its own that fades, so a hit leaves a shape */
const sheet = document.createElement('canvas'), sg = sheet.getContext('2d');
function drawWidth(g, B) {
  const q = sides(); if (!q) return;
  q.l.getFloatTimeDomainData(q.a); q.r.getFloatTimeDomainData(q.b);
  const W = Math.round(B.w), H = Math.round(B.h); if (sheet.width !== W * 2 || sheet.height !== H * 2) { sheet.width = W * 2; sheet.height = H * 2; }
  let p = 0, mm = 0, ss = 0; for (let i = 0; i < 1024; i++) { const l = q.a[i], r = q.b[i]; p = Math.max(p, Math.abs(l), Math.abs(r)); mm += (l + r) * (l + r); ss += (l - r) * (l - r); }
  q.pk = Math.max(p, 0.12, q.pk * Math.exp(-dt / 1.5));
  if (mm + ss > 1e-4) q.wide += (Math.sqrt(ss / (mm + ss)) - q.wide) * (1 - Math.exp(-dt / 0.4)); else if (p < 1e-4) q.wide *= Math.exp(-dt / 0.6);
  sg.globalCompositeOperation = 'destination-out'; sg.fillStyle = 'rgba(0,0,0,' + (1 - Math.exp(-dt / 0.13)).toFixed(3) + ')'; sg.fillRect(0, 0, sheet.width, sheet.height);
  const cx = W, cy = H, k = Math.min(W, H) * 0.94 / q.pk / 2, V = ST.view && ST.view();
  if (p > 1e-4) { sg.globalCompositeOperation = 'source-over'; sg.fillStyle = V && !V.master ? '#8CF0D2C0' : '#F7F4FFC0'; for (let i = 0; i < 1024; i += 2) sg.fillRect(cx + (q.b[i] - q.a[i]) * k * 1.4 - 1, cy - (q.a[i] + q.b[i]) * k - 1, 2.4, 2.4); }
  const x = B.x + B.w / 2, y = B.y + B.h / 2, e = Math.min(B.w, B.h) / 2 * 0.94;
  g.strokeStyle = C.w2; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y - e); g.lineTo(x, y + e); g.moveTo(x - e, y - e); g.lineTo(x + e, y + e); g.moveTo(x + e, y - e); g.lineTo(x - e, y + e); g.stroke();
  g.drawImage(sheet, B.x, B.y, B.w, B.h);
  g.fillStyle = C.wt; g.font = '500 10px ui-monospace,monospace'; g.fillText('L', x - e + 1, y - e + 14); g.textAlign = 'right'; g.fillText('R', x + e - 1, y - e + 14); g.textAlign = 'start';
}

const pane = $('st'), pad = (B, p) => ({ x: B.x + p, y: B.y + p, w: B.w - p * 2, h: B.h - p * 2 });
const each = (g, B, p, f, a) => { if (!seen(B)) return; g.save(); g.beginPath(); g.rect(B.x, B.y, B.w, B.h); g.clip(); try { f(g, pad(B, p), a); } finally { g.restore(); } };
/* A SHEET OF THEIR OWN (Gad, 2026-12-29: "make the right-side pictures lighter to
   draw"). On the big canvas they were painted 120 times a second with everything
   else, at every pixel the screen has. Here: sixty at most, two dots a point at most,
   ten when nothing sounds, and only the channels somebody is shown are listened to. */
const pc = document.createElement('canvas'), pg = pc.getContext('2d'); pc.id = 'st-pics'; pc.setAttribute('aria-hidden', 'true'); document.body.appendChild(pc);
let rct = null, blank = true;
ST.measures.push(r => {
  const b = r($('st-side')), d = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(b.w * d), H = Math.round(b.h * d);
  if (rct && rct.x === b.x && rct.y === b.y && pc.width === W && pc.height === H) return;
  rct = b; PR = d; pc.width = W; pc.height = H; pc.style.cssText = `left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px`; last = 0;
});
ST.draws.push((g0, pos) => {
  const t = performance.now(), lv = ST.level || {}, off = pane.classList.contains('paged') || !seen(R.loop) && !seen(R.mix) || typeof engine === 'undefined' || !rct;
  if (off) { if (!blank) { pg.setTransform(1, 0, 0, 1, 0, 0); pg.clearRect(0, 0, pc.width, pc.height); blank = true; } last = 0; return; }
  const quiet = !T.playing && !CHANS().some(i => lv[i] > 0.0008) && !(lv[0] > 0.0008) && core < 0.01 && pk < 0.002;
  if (last && t - last < (quiet ? 100 : 12)) return;
  dt = last ? Math.min(0.1, (t - last) / 1000) : 0; last = t; blank = false;
  const V = ST.view && ST.view(), want = new Set([0, ...shown(), V && !V.master ? V.pi : 0]);
  for (const i of want) { const q = TAP[i]; if (!i || lv[i] > 0.0008 || (q && q.top > 0.004)) { const x = tapOf(i); if (x) listen(x, dt); } }
  const g = pg; g.setTransform(PR, 0, 0, PR, -rct.x * PR, -rct.y * PR); g.clearRect(rct.x, rct.y, rct.w, rct.h);
  each(g, R.loop, 4, drawLoop, pos); each(g, R.mix, 8, drawMix); each(g, R.ch, 8, drawCh); each(g, R.wid, 6, drawWidth);
});
/* these numbers cost more than the pictures did: each change repainted the page round
   them, 76% of the graphics process against 31 without. A layer of their own (studio.css), five a second */
let dbAt = 0;
const dB = p => p > 0.0005 ? (20 * Math.log10(p)).toFixed(1) + ' dB' : '';
ST.texts.push(() => {
  const V = ST.view && ST.view(), w = LR && pk > 0.002 ? LR.wide : -1;
  put($('sv-loop-sub'), cycWas ? (cycWas % 4 ? cycWas + ' beats' : cycWas / 4 + (cycWas === 4 ? ' bar' : ' bars')) + ' round' : '');
  const t = performance.now(); if (t - dbAt > 180) { dbAt = t; put($('sp-viz-sub'), dB(pk)); put($('sp-chs-sub'), dB(chPk)); }
  if (V) put($('sp-chs-t'), V.master ? 'Whole mix' : ST.word.name((S.presets[V.pi] || {}).name) || 'Channel');
  put($('sv-wid-sub'), w < 0 ? '' : w < 0.06 ? 'mono' : w < 0.25 ? 'narrow' : w < 0.5 ? 'open' : w < 0.75 ? 'wide' : 'very wide');
});
/* for the probe: what the pictures believe */
ST.viz = () => ({ cyc: cycWas, halo: Math.max(...halo), core, db: pkDb, wide: LR ? LR.wide : null, tops: Object.fromEntries(Object.entries(TAP).map(([i, t]) => [i, +t.top.toFixed(3)])), peakHz: Object.fromEntries(Object.entries(TAP).map(([i, t]) => [i, t.top > 0.02 ? Math.round(F[t.sm.indexOf(t.top)]) : 0])) });
ST.moved();
})();
