// The recorder itself: tracks on the left, their sound on the right, all on one timeline.
import { S, $, barN, beatN, pos, caps, songAt, ch, grp, members, color, recording, waiting, locked, setPunch, pickPieces, seek, useTake, dragJoin, save, audition, hear, pressRec, removePart, heads, levels, select, bounce, stop, removeVoice, ask, ui } from './main.js';
import { pieces, piecesOf } from './edit.js'; import { peaks } from './audio.js'; import { icon } from './icons.js'; import { pop } from './shell.js';
import { partAt, allParts, tint, drawView } from './timeline.js';
let L = [], R = [], css, K, hover = null, drag = null, V = { a: 0, b: 1, auto: true };
const pk = o => o._pk ||= peaks(o.data), el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; };
export const need = () => { for (const r of R) r.dirty = true; }, view = () => V;

// ---- what is on screen: one part at a time, unless you zoom ----
function viewAt(p) { const q = partAt(p); if (!q) return { a: 0, b: S.len || 1, auto: true }; const W = 16 * barN(), k = q.b - q.a > W * 1.15 ? Math.max(0, Math.floor((p - q.a) / W + 1e-6)) : -1, a = q === allParts()[0] && k < 1 ? 0 : k < 0 ? q.a : q.a + k * W; return { a, b: k < 0 ? q.b : Math.min(q.b, q.a + (k + 1) * W), auto: true }; }
// Only takes with sound in the part on screen are listed.
const inView = c => c.takes.filter(t => { const p = pieces(t), q = p.length ? p : [[t.start, t.start + t.data.length]]; return q.some(([a, b]) => b > V.a + 2400 && a < V.b - 2400); }), listed = () => S.chs.map(c => inView(c).map(t => t.id)).join('|'); let shown = '';
function show(v) { V = v; if (R.length && listed() !== shown) buildRows(); layout(); need(); drawView(); context(); }
export const focusPart = p => show(viewAt(p));
export function follow(p) { if (!S.beat || p >= V.a && p < V.b || p >= S.len) return; if (V.auto) return focusPart(p); const w = V.b - V.a, a = Math.max(0, Math.min(S.len - w, S.bar1 + Math.floor((p - S.bar1) / barN() + 1e-6) * barN())); show({ a, b: a + w, auto: false }); }
export function zoom(f, at) { const w0 = V.b - V.a, w = Math.max(barN(), Math.min(S.len, w0 * f)), p = pos(), c = at ?? (p >= V.a && p < V.b ? p : (V.a + V.b) / 2), a = Math.max(0, Math.min(S.len - w, c - (c - V.a) / w0 * w)); show({ a, b: a + w, auto: false }); }
function pan(d) { const w = V.b - V.a, a = Math.max(0, Math.min(S.len - w, V.a + d)); if (a !== V.a) show({ a, b: a + w, auto: false }); }

// ---- lyrics: pinned to the song, one box every few bars, per track ----
export const owner = c => c.group || c.id; const mainOwner = () => owner(S.chs[0]), mineL = (x, o) => (x.ch ?? mainOwner()) === o;
export function lines() {
  if (!S.beat) return []; const o = [], B = barN(), n = Math.max(1, Math.ceil((S.len - S.bar1) / B - .02)), secs = new Map(S.sections.map(s => [Math.max(0, Math.round((s.p - S.bar1) / B)), s])); let c = null;
  if (S.bar1 > beatN() * .5) o.push({ a: 0, b: S.bar1, bar: 0, pickup: true });
  for (let i = 0; i < n; i++) { const sec = secs.get(i); if (!c || sec || c.n === S.per) { c = { a: Math.round(S.bar1 + i * B), bar: i + 1, n: 0, sec }; o.push(c); } c.n++; c.b = Math.min(S.len, Math.round(S.bar1 + (i + 1) * B)); }
  return o;
}
const textOf = (l, o) => S.lyr.filter(x => mineL(x, o) && x.p >= l.a && x.p < l.b).sort((a, b) => a.p - b.p).map(x => x.text).join(' ');
function setText(l, o, t) { S.lyr = S.lyr.filter(x => !(mineL(x, o) && x.p >= l.a && x.p < l.b)); if (t.trim()) S.lyr.push({ p: l.a, text: t, ch: o }); save(); }
export function lyricsText() { let o = ''; const T = [...new Set(S.chs.map(owner))]; for (const l of lines()) { if (l.sec) o += `${o ? '\n' : ''}[${l.sec.name}]\n`; for (const v of T) { const t = textOf(l, v); if (t) o += (v === T[0] ? '' : `(${(grp(v) || ch(v)).name}) `) + t + '\n'; } } return S.lyr.length ? o.trim() + '\n' : ''; }

// ---- building the rows ----
export function buildPage() { L = lines(); hover = null; V = V.auto || V.b > S.len ? viewAt(pos()) : V; buildRows(); show(V); }
// A track name is only a text box while you rename it.
const rename = e => { if (!e?.matches('input')) return; e.readOnly = false; e.focus(); e.select(); };
const btn = (k, ic, label, onclick, cls = '') => { const b = el('button', { className: 'ib ' + cls, ariaLabel: label, onclick }, icon(ic)); b.dataset.k = k; b.dataset.tip = label; return b; };
const range = (k, label, v, max, fn) => { const i = el('input', { type: 'range', min: 0, max, step: .01, value: v, ariaLabel: label, oninput: e => { fn(+e.target.value); fill(e.target); levels(); save(); } }); fill(i); i.dataset.k = k; i.dataset.tip = label; return i; };
const row = (kind, head, o = {}, body) => { const lane = el('div', { className: 'lane' }), r = { kind, lane, dirty: true, ...o }; if (body) lane.append(...body); else lane.append(r.cv = el('canvas')); lane.row = r; r.el = el('div', { className: 'row ' + kind }, el('div', { className: 'head' }, ...head), lane); if (o.col != null) r.el.style.setProperty('--c', `var(--c${o.col})`); R.push(r); return r; };
// Every take has its own color, the same in the list and in the track, so you see which cut came from where. Take 1 has the track's color.
const TC = [0, 3, 2, 4, 5, 1]; export const takeColor = (c, t) => TC[(TC.indexOf(color(c) % 6) + t.n - 1) % 6];
// The filled part of a slider.
export const fill = i => i.style.setProperty('--f', (i.value - i.min) / (i.max - i.min));
export function buildRows() {
  const box = $('rows'), was = document.activeElement?.dataset?.k, tag = document.activeElement?.tagName, caret = document.activeElement?.selectionStart; R = []; shown = listed(); if (!S.id || !S.beat) return box.replaceChildren(); const cur = ch(S.sel), seen = new Set(); document.body.style.setProperty('--v', cur ? `var(--c${color(cur)})` : 'var(--c0)');
  const beatMute = btn('bm', S.beatMute ? 'mute' : 'vol', 'Mute the beat', () => { S.beatMute = !S.beatMute; heads(); }, S.beatMute ? 'lit' : ''); beatMute.ariaPressed = !!S.beatMute;
  const bv = range('bv', 'Beat volume', S.beatVol, 1.2, v => S.beatVol = v); bv.id = 'beatVol'; row('ruler', [el('div', { className: 'h1' }, icon('note'), el('b', { textContent: 'Beat' }), bv, beatMute)]);
  for (const c0 of S.chs) {
    const g = c0.group && grp(c0.group); if (g && seen.has(g.id)) continue; if (g) seen.add(g.id); const o = g || c0, ms = g ? members(g) : [c0], on = ms.includes(cur), c = on ? cur : ms.find(x => x.arr.length) || ms[0], T = inView(c), n = T.length, id = o.id, open = on && (o.show ?? n > 1), first = () => (ms.find(x => !x.takes.length) || ms[0]).id;
    const rec = btn(id + 'r', 'mic', `Record on ${o.name}`, () => { if (recording()) return stop(); if (waiting()) return; if (!on) select(first()); S.ctx.resume(); pressRec(); }, 'arm');
    const name = on ? el('input', { className: 'vn', value: o.name, maxLength: 40, ariaLabel: 'Track name', readOnly: true, ondblclick: e => rename(e.target), onblur: e => { const v = e.target.value.trim(); e.target.readOnly = true; if (!v || v === o.name) return void (e.target.value = o.name); o.name = v; if (g) ms.forEach((x, i) => x.name = `${g.name} ${i + 1}`); save(); setTimeout(() => { heads(); ui(); }); }, onkeydown: e => { if (e.key === 'Escape') e.target.value = o.name; if (e.key === 'Enter' || e.key === 'Escape') { e.stopPropagation(); e.target.blur(); } } }) : el('button', { className: 'vn', textContent: o.name, onclick: () => select(first()) }); name.dataset.k = id + 'n';
    const takes = btn(id + 't', 'takes', n ? `${open ? 'Hide' : 'Show'} takes` : 'No takes here yet', () => { o.show = !open; save(); heads(); ui(); }, 'tk' + (open && n ? ' lit' : '')); takes.append(`${n} ${n === 1 ? 'take' : 'takes'}`); takes.hidden = !n; takes.ariaExpanded = open;
    const mute = btn(id + 'm', o.mute ? 'mute' : 'vol', 'Mute', () => { o.mute = !o.mute; save(); heads(); }, o.mute ? 'lit' : ''), solo = btn(id + 's', 'solo', 'Hear only this', () => { o.solo = !o.solo; heads(); }, o.solo ? 'lit' : ''); mute.ariaPressed = !!o.mute; solo.ariaPressed = !!o.solo;
    const more = btn(id + 'b', 'more', 'More', e => { const at = e.currentTarget, P = $('boP'), full = ms.some(x => x.arr.length), go = f => () => { P.hidePopover(); f(); }; $('boTake').disabled = $('boFile').disabled = !full; $('boDel').disabled = S.chs.length <= ms.length; $('boName').onclick = go(() => rename(document.querySelector('.ch.on .vn'))); $('boTake').onclick = go(() => bounce(ms, g, false)); $('boFile').onclick = go(() => bounce(ms, g, true)); $('boDel').onclick = go(async () => { if (locked()) return; const t = ms.reduce((a, x) => a + x.takes.length, 0); if (t && !await ask(`Delete ${o.name}?`, `Its ${t} ${t === 1 ? 'take' : 'takes'} will be gone for good.`, 'Delete')) return; removeVoice(ms, g || null); }); pop(P, at); });
    // The track you are on gets the room. The others stay slim: record, name, volume, mute.
    const vol = range(id + 'v', 'Volume', o.vol, 1.5, v => o.vol = v), full = ms.some(x => x.arr.length), H = on ? full ? [el('div', { className: 'h1' }, rec, name, takes), el('div', { className: 'h2' }, mute, solo, vol, more)] : [el('div', { className: 'h1' }, rec, name, more)] : [el('div', { className: 'h1' }, rec, name, ...(full ? [vol, mute] : []))];
    if (g && on) H.push(el('div', { className: 'h3' }, el('span', { textContent: 'Layers' }), el('div', { className: 'dots', role: 'group', ariaLabel: g.name + ' layers' }, ...ms.map((x, i) => { const b = el('button', { className: (x.arr.length ? 'full' : '') + (x === cur ? ' cur' : ''), textContent: i + 1, ariaLabel: `${x.name}, ${x.arr.length ? 'recorded' : 'empty'}`, onclick: () => select(x.id) }); b.dataset.k = x.id + 'd'; return b; })), ...(on ? [el('label', { className: 'wd' }, icon('wide'), range(id + 'w', 'Width', g.width, 1, v => g.width = v))] : [])));
    const r = row('ch', H, { c, g, ms, on, col: o.color }); r.el.classList.add('voice'); r.el.classList.toggle('on', on); r.el.classList.toggle('off', !!o.mute);
    if (open) for (const t of [...T].reverse()) { const p = btn(`p${t.id}`, S.t?.audition === t ? 'stop' : 'play', `Play take ${t.n}`, () => audition(c, t, Math.max(0, pieces(t)[0]?.[0] - 9600 || t.start), t.start + t.data.length), 'pl'), u = btn(`u${t.id}`, 'check', `Use take ${t.n} here`, () => useWhole(c, t), 'us'); { const mine = c.arr.filter(a => a.take === t && a.end > V.a && a.start < V.b), others = c.arr.some(a => a.take !== t && a.end > Math.max(V.a, t.start) && a.start < Math.min(V.b, t.start + t.data.length)); u.append(!mine.length ? 'Use' : others ? 'Use all' : 'Using'); u.classList.toggle('some', !!mine.length && others); } row('take', [p, el('b', { textContent: `Take ${t.n}` }), u], { c, t, col: takeColor(c, t) }).el.classList.toggle('used', c.arr.some(a => a.take === t && a.end > V.a && a.start < V.b)); }
    const own = owner(c); if (on) { const cells = L.map((l, i) => cell(l, i, own, c)); row('lyr', [el('span', { textContent: 'Lyrics' })], { c, cells, col: o.color }, cells).el.classList.toggle('none', !L.some(l => wordsOn(l, own))); }
  }
  box.replaceChildren(...R.map(r => r.el)); layout(); if (was) { const e = box.querySelector(`[data-k="${CSS.escape(was)}"]`); if (e && e !== document.activeElement && e.tagName === tag) { e.focus({ preventScroll: true }); if (caret != null && e.matches('textarea')) e.setSelectionRange(caret, caret); } }
}
// A track with no words of its own on a line shows the lead's, so doubles and ad-libs can follow along.
const wordsOn = (l, own) => textOf(l, own) || textOf(l, owner(S.chs[0]));
function cell(l, i, own, c) {
  const e = el('textarea', { className: 'lyr', value: textOf(l, own), rows: 2, placeholder: wordsOn(l, own) || 'Write lyrics', ariaLabel: l.pickup ? 'Lyrics before bar 1' : `Lyrics, bar ${l.bar}`, spellcheck: false }); e.dataset.k = `${own}l${i}`; e.line = l; const near = d => R.find(r => r.kind === 'lyr' && r.cells.includes(e))?.cells[i + d];
  e.oninput = () => setText(l, own, e.value); e.onfocus = () => { if (recording()) return; if (owner(ch(S.sel)) !== own) return select(c.id); if (!(S.punch >= l.a && S.punch < l.b)) setPunch(l.a); follow(l.a); };
  e.onkeydown = v => { if (v.key === 'Enter' || v.key === 'Tab') { const n = near(v.shiftKey ? -1 : 1); if (n || v.key === 'Enter') v.preventDefault(); if (n) { follow(n.line.a); n.hidden = false; n.focus(); } } if (v.key === 'Escape') { e.blur(); v.stopPropagation(); } };
  e.onpaste = v => { const t = v.clipboardData.getData('text').split(/\r?\n/).filter(x => x.trim() && !/^\[.*\]$/.test(x.trim())); if (t.length < 2) return; v.preventDefault(); t.forEach((x, k) => { const m = near(k); if (m) { m.value = x; setText(m.line, own, x); } }); }; return e;
}
function layout() { const w = V.b - V.a; for (const r of R) for (const e of r.cells || []) { const { a, b } = e.line; e.hidden = b <= V.a + 100 || a >= V.b - 100; if (!e.hidden) { const x = Math.max(a, V.a), y = Math.min(b, V.b); e.style.left = `calc(${(x - V.a) / w * 100}% + 2px)`; e.style.width = `calc(${(y - x) / w * 100}% - 4px)`; } } }

// ---- drawing ----
const X = (w, p) => (p - V.a) / (V.b - V.a) * w;
function fit(cv) { const r = devicePixelRatio, w = cv.clientWidth, h = cv.clientHeight, W = Math.round(w * r), H = Math.round(h * r); if (cv.width !== W) cv.width = W; if (cv.height !== H) cv.height = H; const g = cv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); return [g, w, h]; }
// Every waveform is one solid shape in one color.
export function bars(g, k, va, vb, w, a, b, y, h, alpha = 1) {
  const spp = (vb - va) / w, D = 1.5, x0 = Math.max(0, (a - va) / spp), x1 = Math.min(w, (b - va) / spp), T = [];
  for (let x = x0; x <= x1; x += D) { const s = Math.max(0, (va + x * spp) / 64 | 0), e = Math.min(k.a.length, Math.max(s + 1, (va + (x + D) * spp) / 64 | 0)); let m = 0, t = 0; for (let i = s; i < e; i++) { t += k.a[i]; if (k.a[i] > m) m = k.a[i]; } T.push(Math.max(.7, Math.min(1, (t / Math.max(1, e - s) * .6 + m * .4) / k.max) ** 1.25 * h / 2)); }
  g.globalAlpha = alpha; curve(g, T, x0, D, y); g.globalAlpha = 1;
}
function curve(g, T, x0, dx, y) {
  const n = T.length; if (n < 2) return; const t = T.map((v, i) => (T[Math.max(0, i - 1)] + 2 * v + T[Math.min(n - 1, i + 1)]) / 4), X = i => x0 + i * dx; g.beginPath(); g.moveTo(X(0), y);
  for (const s of [-1, 1]) { const at = i => s < 0 ? i : n - 1 - i; g.lineTo(X(at(0)), y + s * t[at(0)]); for (let i = 0; i < n - 1; i++) { const p = at(i), q = at(i + 1); g.quadraticCurveTo(X(p), y + s * t[p], (X(p) + X(q)) / 2, y + s * (t[p] + t[q]) / 2); } g.lineTo(X(at(n - 1)), y + s * t[at(n - 1)]); } g.closePath(); g.fill();
}
const lift = v => Math.min(1, v) ** .7;
export function columns(g, lv, at, va, vb, w, a, b, y, h, alpha = 1, gain = 1.15) {
  const spp = (vb - va) / w, D = 1.5, x0 = Math.max(0, (a - va) / spp), x1 = Math.min(w, (b - va) / spp), T = [];
  for (let x = x0; x < x1 + D; x += D) { const s = Math.max(0, (va + x * spp - at) / 64 | 0), e = Math.min(lv.length, Math.max(s + 1, (va + (x + D) * spp - at) / 64 | 0)); let m = 0; for (let k = s; k < e; k++) if (lv[k] > m) m = lv[k]; T.push(Math.max(.7, lift(m * gain) * h / 2)); }
  g.globalAlpha = alpha; curve(g, T, x0, D, y); g.globalAlpha = 1;
}
const wave = (g, w, o, a, b, y, h, al, gain = 1.05) => { if (b > V.a && a < V.b) { g.save(); g.beginPath(); g.rect(X(w, a), 0, X(w, b) - X(w, a), 9999); g.clip(); columns(g, pk(o).a, o.start, V.a, V.b, w, Math.max(a, V.a), Math.min(b, V.b), y, h, al, gain); g.restore(); } };
const box = (g, w, a, b, y, h, r = 12) => { const x = X(w, a), e = X(w, b); if (e < 0 || x > w) return; g.beginPath(); g.roundRect(x, y, Math.max(3, e - x), h, r); g.fill(); };
const runs = arr => arr.reduce((o, r) => { const l = o.at(-1); if (l && l[1] === r.start) l[1] = r.end; else o.push([r.start, r.end]); return o; }, []);
function grid(g, w, h, strong, beats = true) { const B = barN(), bt = beatN(), per = w / (V.b - V.a); g.fillStyle = K('tick'); for (let k = Math.ceil((V.a - S.bar1) / bt - 1e-6); ; k++) { const p = S.bar1 + k * bt; if (p >= V.b) break; const bar = k % 4 === 0; if (!bar && (!beats || bt * per < 14)) continue; g.globalAlpha = bar ? 1 : .45; g.fillRect(Math.round(X(w, p)), 0, 1, h); } g.globalAlpha = 1; }
// The red mark shows where playing and recording start, and where it ends if you picked a stretch.
function flag(g, w, h, p, dir, head) { if (p < V.a - 1 || p > V.b) return; const x = Math.max(1, Math.min(w - 1, X(w, p))); g.fillStyle = K('rec'); g.fillRect(x - 1, 0, 2, h); if (head) { const t = dir > 0 ? 'START' : 'END', W = dir > 0 ? 59 : 42, l = dir > 0 ? x - 1 : x + 1 - W; g.beginPath(); g.roundRect(l, 2, W, 22, dir > 0 ? [3, 11, 11, 3] : [11, 3, 3, 11]); g.fill(); g.fillStyle = K('onr'); g.font = '750 14px "Avenir Next",system-ui,sans-serif'; g.textBaseline = 'middle'; g.fillText(t, l + 7, 13.5); } }
function drawRow(r, now) {
  const [g, w, h] = fit(r.cv); if (!w) return; g.globalAlpha = 1; const end = S.range?.[1];
  if (r.kind === 'ruler') {
    const B = barN(), T = 26, px = B * w / (V.b - V.a), every = [1, 2, 4, 8, 16, 32].find(n => n * px > 34) || 64;
    for (const q of allParts()) { if (q.b <= V.a || q.a >= V.b) continue; g.fillStyle = `color-mix(in srgb, ${K('s' + tint(q.name))} ${K('mixb')}, ${K('fg')})`; bars(g, S.beatPk, V.a, V.b, w, Math.max(q.a, V.a), Math.min(q.b, V.b), T + (h - T) / 2, h - T - 6, S.beatMute ? .25 : 1); }
    if (S.range) { g.globalAlpha = .3; g.fillStyle = K('rec'); g.fillRect(X(w, S.range[0]), 0, X(w, end) - X(w, S.range[0]), T); g.globalAlpha = 1; }
    g.font = '650 15px "Avenir Next",system-ui,sans-serif'; g.textBaseline = 'middle'; for (let k = Math.max(0, Math.ceil((V.a - S.bar1) / B - 1e-4)); S.bar1 + k * B < V.b - 10; k++) { const p = S.bar1 + k * B, x = X(w, p); g.fillStyle = K('tick'); g.fillRect(x, 17, 1, T - 17); if (k % every === 0 && Math.abs(p - S.punch) > B / 2 && !(end != null && Math.abs(p + B - end) < B / 2)) { g.fillStyle = K('dim'); g.fillText(k + 1, x + 6, 13); } }
    flag(g, w, h, S.punch, 1, true); if (end != null) flag(g, w, h, end, -1, X(w, end) - X(w, S.punch) > 106); return;
  }
  const c = r.c, tc = t => K('c' + takeColor(c, t)), col = r.t ? tc(r.t) : K('c' + color(c)), mid = h / 2, H = h - (h > 100 ? 30 : 16); grid(g, w, h, r.on, r.on);
  if (r.kind === 'take') { const t = r.t, e = t.start + t.data.length; g.fillStyle = col; g.globalAlpha = .07; box(g, w, t.start, e, 3, h - 6); g.globalAlpha = 1; wave(g, w, t, t.start, e, mid, H, .34); g.fillStyle = col; pieces(t).forEach(([a, b], i) => { if (hover?.t === t && hover.i === i || drag?.t === t && drag.a != null && b > drag.a && a < drag.b) { g.globalAlpha = .35; box(g, w, a, b, 3, h - 6); g.globalAlpha = 1; } }); if (drag?.t === t && drag.a != null) { g.globalAlpha = .18; box(g, w, drag.a, drag.b, 3, h - 6); g.globalAlpha = 1; } for (const s of c.arr) if (s.take === t && s.end > V.a && s.start < V.b) { const x = X(w, s.start), y = X(w, s.end); g.save(); g.beginPath(); g.rect(x, 0, y - x, h); g.clip(); g.fillStyle = K('strip'); g.fillRect(x, 3, y - x, h - 6); g.fillStyle = col; g.globalAlpha = .3; box(g, w, s.start, s.end, 3, h - 6); g.globalAlpha = 1; wave(g, w, t, s.start, s.end, mid, H); g.restore(); } return; }
  const dim = c.mute || r.g?.mute ? .35 : 1; g.fillStyle = col;
  if (r.g) for (const x of r.ms) if (x !== c) { g.globalAlpha = .1; for (const [a, b] of runs(x.arr)) box(g, w, a, b, 3, h - 6); g.globalAlpha = 1; for (const s of x.arr) wave(g, w, { ...s.take, _pk: pk(s.take) }, s.start, s.end, mid, H, (r.on ? .28 : .5) * dim); }
  for (const [a, b] of runs(c.arr)) { if (b < V.a || a > V.b) continue; g.save(); g.beginPath(); g.roundRect(X(w, a), 3, Math.max(3, X(w, b) - X(w, a)), h - 6, 12); g.clip(); g.globalAlpha = .17 * dim; for (const s of c.arr) if (s.start >= a && s.end <= b) { g.fillStyle = tc(s.take); g.fillRect(X(w, s.start), 0, X(w, s.end) - X(w, s.start), h); } g.restore(); }
  g.fillStyle = K('fg');
  if (r.on || hover?.c === c) piecesOf(c.arr).forEach(([a, b], i) => { if (b < V.a || a > V.b) return; const sel = r.on && S.win && a >= S.punch - 1 && (end != null ? b <= end + 1 : a <= S.punch + 1); if (!sel && !(hover?.c === c && hover.kind === 'ch' && hover.i === i)) return; g.globalAlpha = sel ? .2 : .1; box(g, w, a, b, 3, h - 6); }); g.globalAlpha = 1;
  if (r.on && S.range && !S.win) { g.globalAlpha = .2; g.fillStyle = K('rec'); g.fillRect(X(w, S.range[0]), 0, X(w, end) - X(w, S.range[0]), h); g.globalAlpha = 1; }
  for (const s of c.arr) { g.fillStyle = tc(s.take); wave(g, w, s.take, s.start, s.end, mid, H, dim); }
  c.arr.forEach((s, i) => { if (!i || c.arr[i - 1].end !== s.start || s.start < V.a || s.start > V.b) return; const hv = hover?.c === c && hover.kind === 'join' && hover.i === i || drag?.kind === 'join' && drag.c === c && drag.i === i, x = X(w, s.start); g.fillStyle = K('fg'); g.globalAlpha = hv ? 1 : .55; g.fillRect(x - (hv ? 1.5 : .5), 3, hv ? 3 : 1, h - 6); g.beginPath(); g.arc(x, h - 9, hv ? 6 : 3.5, 0, 7); g.fill(); g.globalAlpha = 1; });
  for (const k of caps) if (k.rec?.ch === c.id) { const a = k.rec.in, e = Math.min(k.rec.stop ?? now, k.rec.out ?? Infinity); if (e <= a || a > V.b || e < V.a) continue; const x = Math.max(0, X(w, a)), y = Math.min(w, X(w, e)); g.fillStyle = K('strip'); g.fillRect(x, 0, y - x, h); g.fillStyle = K('rec'); g.globalAlpha = .16; box(g, w, Math.max(a, V.a), Math.min(e, V.b), 3, h - 6); g.globalAlpha = 1; const bins = new Float32Array(Math.ceil(w) + 1); for (const q of k.chunks) { const p = songAt(k, q.f); if (p < a || p > e || p < V.a - 1024 || p > V.b) continue; for (let i = Math.max(0, X(w, p) | 0), n = X(w, p + 1024); i <= n && i < bins.length; i++) bins[i] = Math.max(bins[i], q.pk); } g.save(); g.beginPath(); g.rect(x, 0, y - x, h); g.clip(); const i0 = x | 0, T = [...bins.slice(i0, Math.ceil(y) + 1)]; curve(g, T.map(v => Math.max(.7, lift(v * 1.05) * H / 2)), i0, 1, mid); g.restore(); }
  if (r.on && !r.ms.some(x => x.takes.length) && !recording()) { g.fillStyle = K('dim'); g.font = '600 24px "Avenir Next",system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const say = matchMedia('(hover:none)').matches ? 'Press Record' : 'Press R to record', tw = g.measureText(say).width; g.fillText(say, w / 2 + 14, h / 2); g.fillStyle = K('rec'); g.beginPath(); g.arc(w / 2 - tw / 2 - 6, h / 2, 9, 0, 7); g.fill(); g.textAlign = 'left'; }
  if (r.on) { flag(g, w, h, S.punch, 1); if (end != null) flag(g, w, h, end, -1); }
}
function frame() {
  requestAnimationFrame(frame); const ph = $('ph'); if (!S.beat || !R.length) { ph.hidden = true; return; } const now = pos();
  if (S.t) { const r = recording() && S.cap.rec, p = r ? Math.max(now, r.in) : now; if (p < S.len && p >= 0) follow(p); if (recording() || waiting()) for (const x of R) if (x.kind === 'ch' && [...caps].some(k => k.rec?.ch === x.c.id)) x.dirty = true; }
  sing(now); const lane = R[0].lane, w = lane.clientWidth; ph.hidden = now < V.a || now > V.b || !S.t && Math.abs(S.cursor - S.punch) < 2500; if (!ph.hidden) ph.style.height = $('rows').offsetHeight + 'px'; if (!ph.hidden) ph.style.transform = `translateX(${lane.getBoundingClientRect().left - $('page').getBoundingClientRect().left + X(w, now)}px)`;
  let any = false; const q = $('page').getBoundingClientRect(); for (const r of R) if (r.dirty && r.cv) { const b = r.el.getBoundingClientRect(); if (b.bottom < q.top - 50 || b.top > q.bottom + 50) continue; if (!any) { css = getComputedStyle(document.body); K = n => css.getPropertyValue('--' + n); any = true; } r.dirty = false; drawRow(r, now); }
}
// While you play, the line you are on lights up. While you record, it is shown large with the next one under it.
let sung = '';
function sing(now) {
  const r = R.find(x => x.kind === 'lyr'), i = S.t && !S.t.audition && r ? L.findIndex(l => now >= l.a - beatN() && now < l.b - beatN()) : -1, rec = recording(), k = `${i}|${rec}|${S.sel}`; if (k === sung) return; sung = k;
  r?.cells.forEach((c, j) => c.classList.toggle('now', j === i)); const own = owner(ch(S.sel)), T = L.map(l => wordsOn(l, own)), on = rec && T.some(Boolean); $('sing').hidden = !on; if (!on) return;
  const n = T.findIndex((t, j) => j > i && t); $('singA').textContent = i < 0 ? '' : T[i]; $('singB').textContent = n < 0 ? '' : T[n];
}
export function refresh() { for (const r of R) if (r.kind === 'ch') r.el.classList.toggle('live', recording() && r.ms.some(c => c.id === S.cap.rec.ch)); context(); }

// ---- pointing at the lanes ----
const clampP = p => Math.max(0, Math.min(S.len, Math.round(p))), snapTo = (p, u, how) => clampP(S.bar1 + Math[how]((p - S.bar1) / u + (how === 'floor' ? 1e-6 : how === 'ceil' ? -1e-6 : 0)) * u);
function where(e, r) { r ||= e.target.closest?.('.lane')?.row; if (!r || r.kind === 'lyr') return null; const q = R[0].lane.getBoundingClientRect(), px = (V.b - V.a) / q.width; return { r, px, p: Math.max(V.a, Math.min(V.b - 1, V.a + (e.clientX - q.left) * px)) }; }
const at = (ps, p, m) => ps.findIndex(([a, b]) => p >= a - m && p <= b + m);
// Speech has pauses, so you point at words. Playing that never pauses is picked by bars and beats.
const wordy = (ps, lo, hi) => !ps.some(([a, b]) => b > lo && a < hi && b - a > barN() * 1.5);
function hit({ r, p, px }) {
  if (r.kind === 'take') { const ps = pieces(r.t); return { kind: 'take', c: r.c, t: r.t, i: wordy(ps, p, p + 1) ? at(ps, p, px * 3) : -1 }; } if (r.kind !== 'ch') return { kind: 'grid' }; const c = r.c, j = c.arr.findIndex((s, i) => i && c.arr[i - 1].end === s.start && Math.abs(s.start - p) < px * 6); if (j > 0) return { kind: 'join', c, i: j }; const ps = piecesOf(c.arr); return { kind: 'ch', c, i: wordy(ps, p, p + 1) ? at(ps, p, px * 3) : -1 };
}
function choose(p0, p1, moved, free, bars) {
  const lo = Math.min(p0, p1), hi = Math.max(p0, p1), all = piecesOf(ch(S.sel).arr), ps = bars || !wordy(all, lo, hi + 1) ? [] : all, m = 1200;
  if (free) return moved ? setPunch(clampP(lo), clampP(hi)) : setPunch(clampP(p0)); const i = ps.findIndex(([, b]) => b + m >= lo), j = ps.findLastIndex(([a]) => a - m <= hi); if (i >= 0 && i <= j) return pickPieces(ch(S.sel), i, moved ? j : null);
  if (moved) setPunch(snapTo(lo, beatN(), 'floor'), snapTo(hi, beatN(), 'ceil')); else setPunch(p0 < S.bar1 ? 0 : snapTo(p0, barN(), 'floor'));
}
function useSpan(c, t, a, b) { const ps = pieces(t); if (!wordy(ps, a, b)) return useTake(c, t, Math.round(a), Math.round(b)); const i = ps.findIndex(q => (q[0] + q[1]) / 2 > a), j = ps.findLastIndex(q => (q[0] + q[1]) / 2 < b); if (i < 0 || i > j) return; const P = ps[i - 1]?.[1], N = ps[j + 1]?.[0], d = 2400; useTake(c, t, Math.round(Math.max(ps[i][0] - d, P != null ? (P + ps[i][0]) / 2 : 0)), Math.round(Math.min(ps[j][1] + d, N != null ? (N + ps[j][1]) / 2 : S.len))); }
// The tick uses a take for the part you are on, or for the part it was recorded in.
function useWhole(c, t) { const ps = pieces(t), inside = q => ps.some(([a, b]) => b > q.a + 2400 && a < q.b - 2400); let q = partAt(S.punch); if (!inside(q)) q = allParts().find(inside); if (q) useSpan(c, t, q.a, q.b); }
function context() {
  const c = $('ctx'), r = R.find(r => r.kind === 'ch' && r.on), e = S.range?.[1] ?? S.punch, on = r && S.beat && !S.t && !recording() && !waiting() && !drag && (S.range || S.win) && e >= V.a && S.punch < V.b; c.hidden = !on; if (!on) return;
  $('ctxDel').hidden = !piecesOf(ch(S.sel).arr).some(([a, b]) => b > S.punch && a < (S.range?.[1] ?? S.punch + 1)); const w = r.lane.clientWidth, x = r.lane.getBoundingClientRect().left - $('page').getBoundingClientRect().left, mid = X(w, (Math.max(V.a, S.punch) + Math.min(V.b, e)) / 2), top = r.el.offsetTop - c.offsetHeight - 6, room = top - $('page').scrollTop > R[0].el.offsetHeight; c.style.top = R[0].lane.getBoundingClientRect().bottom - c.offsetParent.getBoundingClientRect().top - c.offsetHeight + c.offsetParent.scrollTop + 'px'; c.style.left = x + Math.max(4, Math.min(w - c.offsetWidth - 4, mid - c.offsetWidth / 2)) + 'px';
}
export function initPage() {
  const P = $('rows');
  P.onpointerdown = e => { const w = where(e); if (!w || e.button || locked()) return; e.preventDefault(); document.activeElement?.blur(); const h = hit(w); drag = { ...h, row: w.r, x: e.clientX, p0: w.p }; P.setPointerCapture(e.pointerId); if (h.c && S.sel !== h.c.id) select(h.c.id); drag.orig = ch(S.sel).arr; if (h.kind === 'ch' || h.kind === 'grid') { choose(w.p, w.p, false, e.altKey, h.kind === 'grid'); if (h.kind === 'grid' && S.t) seek(S.punch); } need(); };
  P.onpointermove = e => {
    if (!drag) { const w = where(e), h = w && hit(w); if (h?.kind !== hover?.kind || h?.i !== hover?.i || h?.t !== hover?.t || h?.c !== hover?.c) { hover = h; need(); if (w) w.r.lane.style.cursor = h.kind === 'join' ? 'ew-resize' : 'pointer'; } return; }
    if (!drag.moved && Math.abs(e.clientX - drag.x) < 5) return; drag.moved = true; const { p } = where(e, drag.row); if (drag.kind === 'join') dragJoin(drag.c, drag.i, p, false, drag.orig); else if (drag.kind === 'take') { drag.a = Math.min(drag.p0, p); drag.b = Math.max(drag.p0, p); } else choose(drag.p0, p, true, e.altKey, drag.kind === 'grid'); drag.last = p; need();
  };
  P.onpointerup = () => { const d = drag; drag = null; if (!d) return; if (d.kind === 'join' && d.moved) dragJoin(d.c, d.i, d.last, true, d.orig); if (d.kind === 'take') { const ps = pieces(d.t); if (d.a != null) wordy(ps, d.a, d.b) ? useSpan(d.c, d.t, Math.max(0, d.a - 1), d.b + 1) : useSpan(d.c, d.t, snapTo(d.a, beatN(), 'floor'), snapTo(d.b, beatN(), 'ceil')); else if (d.i >= 0) useSpan(d.c, d.t, ...ps[d.i]); else if (!wordy(ps, d.p0, d.p0 + 1)) { const q = snapTo(d.p0, barN(), 'floor'); useSpan(d.c, d.t, q, snapTo(q + barN(), barN(), 'round')); } } context(); need(); };
  P.onpointercancel = () => { if (drag?.kind === 'join') drag.c.arr = drag.orig; drag = null; need(); }; P.onpointerleave = () => { if (hover) { hover = null; need(); } };
  P.addEventListener('wheel', e => { if (!S.beat || !R.length) return; const q = R[0].lane.getBoundingClientRect(), px = (V.b - V.a) / q.width; if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoom(Math.exp(e.deltaY * .01), V.a + Math.max(0, e.clientX - q.left) * px); } else { const d = e.shiftKey ? e.deltaY || e.deltaX : e.deltaX; if (Math.abs(d) > Math.abs(e.shiftKey ? 0 : e.deltaY)) { e.preventDefault(); pan(d * px); } } }, { passive: false });
  $('ctxRec').onclick = () => { S.ctx.resume(); pressRec(); }; $('ctxPlay').onclick = () => { const ps = piecesOf(ch(S.sel).arr); hear(S.punch - 2400, (S.range?.[1] ?? ps.find(p => p[1] > S.punch)?.[1] ?? S.punch + barN()) + 4800); }; $('ctxDel').onclick = removePart; $('ctxX').onclick = () => setPunch(S.punch);
  $('page').onscroll = () => { need(); context(); }; new ResizeObserver(() => { need(); context(); }).observe($('page')); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', need); frame();
}
export function step(d, up) { if (up) { const seen = [...new Set(S.chs.map(owner))], i = seen.indexOf(owner(ch(S.sel))) + d, o = seen[i]; if (o) select(ch(o) ? o : members(grp(o))[0].id); return; } setPunch(clampP(Math.min(S.punch < S.bar1 + 1 && d < 0 ? 0 : snapTo(S.punch, barN(), 'round') + d * barN(), S.len - 1))); follow(S.punch); }
