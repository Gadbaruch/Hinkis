import { SR, placeIn, placeOut, insert, cutPart, render, lanes, wav24, zip, chirp, findLag, voice, voicedAt, pieces, piecesOf, pauseBefore, pauseAfter, placeInPause, usePart, moveJoin, pans, mapLen, mapSlice, mapInsert, mapRemove, buildBeat, retime, starved, bleed } from './edit.js';
import { makeRack, strip, vocalBuffer, peaks, beatPeaks, glide } from './audio.js';
import { store } from './store.js';
import { detect } from './tempo.js';
import { initPage, buildPage, buildRows, focusPart, need, follow, lines, lyricsText, owner } from './page.js';
import { initShell, shellUi, showSong, startScreen, guestScreen, plug } from './shell.js';
import { LINK } from './share.js'; import { paint } from './icons.js';
import { initTimeline, buildTimeline, drawTimeline, timelineUi, partAt, startOf } from './timeline.js';
export { wav24 };

export const $ = id => document.getElementById(id), SIM = new URLSearchParams(location.search).get('sim');
// lyr holds lyric text pinned to song positions; per is how many bars make a line on the page.
export const S = { src: null, map: null, share: null, from: null, recv: null, id: null, name: '', bpm: 90, bar1: 0, ctx: null, beat: null, len: 0, chs: [], groups: [], sections: [], lyr: [], per: 4, fx: { polish: .3, reverb: .25, delay: 0 }, beatVol: .9, sel: null, hist: [], redo: [], punch: 0, range: null, win: null, cursor: 0, rtl: null, checked: false, t: null, cap: null, mon: ['play', 'rec', 'always'].includes(localStorage.getItem('mon')) ? localStorage.getItem('mon') : 'never', bits: null, loop: localStorage.getItem('loop') === '1' };
export const caps = new Set();
const TAIL = SR / 2, PRE = SR * .06;
export let stream; let node, src, split, splitSrc, master, rack, beatG, takeId = 0;
export const beatN = () => 60 / S.bpm * SR, barN = () => beatN() * 4, barNo = p => Math.floor((p - S.bar1) / barN() + 1e-6) + 1;
export const ch = id => S.chs.find(c => c.id === id), grp = id => S.groups.find(g => g.id === id), members = g => S.chs.filter(c => c.group === g.id);
export const color = c => c.group ? grp(c.group).color : c.color;
let sayT; export const say = (m, bad) => { const e = $('status'); if (e.textContent === m && e.className !== 'gone') return; e.textContent = m; e.className = bad ? 'bad' : ''; clearTimeout(sayT); if (!bad) sayT = setTimeout(() => e.className = 'gone', 5000); };
export const recording = () => !!(S.cap?.rec && !S.cap.rec.closed), waiting = () => [...caps].some(c => c.rec?.closed), locked = () => recording() || waiting() || !!S.syncing;
const uid = () => Math.random().toString(36).slice(2, 10);

// ---- channels and stacks ----
const newCh = (name, o = {}) => ({ id: uid(), name, group: null, color: 0, takes: [], arr: [], vol: 1, mute: false, ...o });
export function addStack(name, n, color) {
  if (n === 1) { const c = newCh(name, { color }); S.chs.push(c); return c; }
  const g = { id: uid(), name, color, width: .8, vol: .8, mute: false }; S.groups.push(g);
  for (let i = 1; i <= n; i++) S.chs.push(newCh(`${name} ${i}`, { group: g.id })); return members(g)[0];
}
export function select(id) { if (locked() || S.sel === id) return; S.sel = id; S.win = null; $('next').hidden = true; ui(); heads(); save(); }
export const heads = () => { buildRows(); levels(); need(); drawTimeline(); };
export function removeVoice(list, g) { stop(); const ids = new Set(list.map(c => c.id)); S.lyr = S.lyr.filter(x => (x.ch ?? owner(S.chs[0])) !== (g ? g.id : list[0].id)).map(x => ({ ...x, ch: x.ch ?? owner(S.chs[0]) })); S.chs = S.chs.filter(c => !ids.has(c.id)); if (g) S.groups = S.groups.filter(x => x !== g); if (!S.chs.length) S.chs.push(newCh('Lead')); if (!ch(S.sel)) S.sel = S.chs[0].id; S.hist = []; S.redo = []; save(); heads(); ui(); }

// ---- history and saving ----
const snap = () => new Map(S.chs.map(c => [c.id, c.arr]));
function commit(c, arr) { S.hist.push(snap()); if (S.hist.length > 200) S.hist.shift(); S.redo = []; c.arr = arr; c._buf = null; save(); ui(); heads(); }
function restore(m) { if (m.full) return restoreAll(m); for (const c of S.chs) if (m.has(c.id) && m.get(c.id) !== c.arr) { c.arr = m.get(c.id); c._buf = null; } save(); ui(); heads(); }
export const undo = () => { if (locked() || !S.hist.length) return; stop(); S.redo.push(like(S.hist.at(-1))); restore(S.hist.pop()); }, redo = () => { if (locked() || !S.redo.length) return; stop(); S.hist.push(like(S.redo.at(-1))); restore(S.redo.pop()); };
const like = e => e.full ? { ...snapAll(), known: e.known } : snap();
const snapAll = () => ({ full: true, map: S.map, sections: S.sections, lyr: S.lyr, punch: S.punch, chs: new Map(S.chs.map(c => [c.id, { takes: c.takes, arr: c.arr }])) });
// Call before changing the parts, so it can be undone.
export function mark() { S.hist.push({ ...snapAll(), known: new Set(S.chs.flatMap(c => c.takes).map(t => t.id)) }); S.redo = []; }
// One mark for everything: play and record both start where you clicked, and stop comes back to it. A word gets a little air before it.
export const home = () => { if (!S.t) S.cursor = S.win ? Math.max(0, S.punch - 2400) : S.punch <= startOf(S.punch) || S.punch <= S.bar1 ? startOf(S.punch) : S.punch; };
// Swaps in new recordings and keeps storage in step.
function swapTakes(c, takes, arr) { const id = S.id, was = new Set(c.takes), now = new Set(takes.map(t => t.id)); saving = saving.then(async () => { for (const t of takes) if (!was.has(t)) await store.putTake({ song: id, ch: c.id, id: t.id, n: t.n, start: t.start, data: t.data, checked: t.checked, ...(t.tid ? { tid: t.tid } : {}) }); for (const t of was) if (!now.has(t.id)) await store.removeTake(id, t.id); }).catch(saveFail); c.takes = takes; c.arr = arr; c._buf = null; }
function applyMap() { S.beat = beatFrom(S.src, S.map); S.len = S.beat.length; S.beatPk = beatPeaks(S.beat.getChannelData(0)); }
function beatFrom(src, map) { if (!map) return src; const n = src.numberOfChannels, b = S.ctx.createBuffer(n, mapLen(map), SR); for (let i = 0; i < n; i++) b.copyToChannel(buildBeat(src.getChannelData(i), map), i); return b; }
function settle() { S.range = S.win = null; $('next').hidden = true; S.punch = Math.max(0, Math.min(S.len, S.punch)); save(); buildTimeline(); home(); buildPage(); heads(); ui(); }
// Takes recorded after the change being undone are kept.
function restoreAll(m) { S.map = m.map; S.sections = m.sections; S.lyr = m.lyr; S.punch = m.punch; for (const c of S.chs) { const o = m.chs.get(c.id); if (o) swapTakes(c, [...o.takes, ...c.takes.filter(t => !m.known.has(t.id))], o.arr); } applyMap(); settle(); }
// Doubles a part of n bars, or halves it. Copies start on a bar line, even when the beat file runs a little long or short.
export async function resizePart(a, b, n, m) {
  if (locked()) return false; const grow = m > n, src = S.src.length, M = S.map || [{ from: 0, to: src }], body = Math.round(n * barN()), even = Math.abs(b - a - body) <= 4 || b < S.len - 4, gap = even ? 0 : a + body - b;
  const at = grow ? even || gap > 0 ? b : a + body : a + Math.round(m * barN()), cut = grow ? at : even ? b : Math.min(b, a + body), pad = gap > 0 ? [{ from: src, to: src + gap }] : [], add = grow ? [...pad, ...mapSlice(M, a, at)] : [], shift = grow ? mapLen(add) : at - cut; if (!shift) return false;
  if (S.len + shift > SR * 60 * 20) { say('That would make the song longer than 20 minutes.', true); return false; }
  if (!grow && S.chs.some(c => piecesOf(c.arr).some(([x, y]) => y > at && x < cut)) && !await ask('Cut this part in half?', 'There are recordings in the half that goes. You can undo it.', 'Cut it')) return false;
  stop(); const e = snapAll(), nm = grow ? mapInsert(M, at, add) : mapRemove(M, at, cut); S.map = nm.length === 1 && nm[0].from === 0 && nm[0].to === src ? null : nm;
  for (const c of S.chs) { const q = retime(c.takes, c.arr, at, shift, () => ++takeId); swapTakes(c, q.takes, q.arr); }
  const mv = x => x.p >= cut ? { ...x, p: x.p + shift } : x, keep = x => grow || x.p < at || x.p >= cut; S.sections = S.sections.filter(keep).map(mv); S.lyr = S.lyr.filter(keep).map(mv);
  e.known = new Set([...[...e.chs.values()].flatMap(o => o.takes), ...S.chs.flatMap(c => c.takes)].map(t => t.id)); S.hist.push(e); S.redo = []; S.punch = a; applyMap(); settle(); focusPart(S.punch); return true;
}
// Turns a track's edits into one clean take, or saves the track as a file. Always dry.
export async function bounce(list, g, file) {
  if (locked()) return; const cs = list.filter(c => c.arr.length); if (!cs.length) return; stop();
  if (!file) { const todo = cs.filter(c => c.arr.length > 1); if (!todo.length) return say('This is already one clean take.'); S.hist.push(snap()); S.redo = []; for (const c of todo) { const lo = c.arr[0].start, hi = c.arr.at(-1).end, t = addTake(c, lo, render(c.arr, hi - lo, lo), c.arr.every(r => r.take.checked)); c.arr = [{ start: lo, end: hi, take: t }]; c._buf = null; } save(); heads(); ui(); return say('Bounced to one clean take.'); }
  let out; if (!g) out = [render(cs[0].arr, S.len)]; else { const P = pans(list.length, g.width); out = [new Float32Array(S.len), new Float32Array(S.len)]; let m = 0; for (const c of cs) { const x = (P[list.indexOf(c)] + 1) * Math.PI / 4, d = render(c.arr, S.len), l = Math.cos(x), r = Math.sin(x); for (let i = 0; i < d.length; i++) { m = Math.max(m, Math.abs(out[0][i] += d[i] * l), Math.abs(out[1][i] += d[i] * r)); } } if (m > .98) for (const o of out) for (let i = 0; i < o.length; i++) o[i] *= .98 / m; }
  download([wav24(out)], 'audio/wav', `${safe(S.name)} - ${safe((g || cs[0]).name)}.wav`); say('Saved. It starts at the first second of the beat.');
}
function download(parts, type, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(parts, { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
let saveT, saving = Promise.resolve();
export const meta = () => ({ map: S.map, share: S.share, from: S.from, recv: S.recv, id: S.id, name: S.name, bpm: S.bpm, bar1: S.bar1, len: S.len, sections: S.sections, lyr: S.lyr, per: S.per, fx: S.fx, beatVol: S.beatVol, sel: S.sel, punch: S.punch, groups: S.groups.map(({ solo, ...g }) => g), updated: Date.now(), chs: S.chs.map(({ id, name, group, color, vol, mute, show, arr }) => ({ id, name, group, color, vol, mute, show, arr: arr.map(r => ({ start: r.start, end: r.end, take: r.take.id })) })) });
export function save() { if (!S.id) return; $('saved').textContent = 'Saving'; clearTimeout(saveT); saveT = setTimeout(flush, 350); }
export function flush() { clearTimeout(saveT); saveT = null; if (!S.id) return saving; const m = meta(); return saving = saving.then(() => store.putSong(m)).then(() => { if (!saveT) $('saved').textContent = 'Saved'; }, saveFail); }
function saveFail(e) { $('saved').textContent = 'Not saved'; say(e?.name === 'QuotaExceededError' ? 'This computer is out of space. Export now so nothing is lost.' : 'Could not save on this computer. Export now so nothing is lost.', true); }

// ---- audio ----
export async function openCtx() {
  if (S.ctx) return; const c = S.ctx = new AudioContext({ sampleRate: SR, latencyHint: 0 });
  await c.audioWorklet.addModule('capture.js'); master = c.createGain(); beatG = c.createGain(); beatG.connect(master);
  rack = await makeRack(c, master); const lim = new AudioWorkletNode(c, 'limit', { outputChannelCount: [2] }); master.connect(lim).connect(c.destination);
  node = new AudioWorkletNode(c, 'capture'); node.port.onmessage = e => onChunk(e.data); const z = c.createGain(); z.gain.value = 0; node.connect(z).connect(c.destination);
  if (SIM !== null) { const d = c.createDelay(1); d.delayTime.value = Math.round(+SIM / 1000 * SR) / SR; master.connect(d).connect(node); }
}
export async function connect(id) {
  await openCtx(); await S.ctx.resume(); stop();
  if (SIM !== null) stream = 'sim'; else {
    const ns = await navigator.mediaDevices.getUserMedia({ audio: { deviceId: id ? { exact: id } : undefined, echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: { ideal: 2 }, latency: { ideal: 0 } } });
    if (stream) stream.getTracks().forEach(t => { t.onended = null; t.stop(); }); src?.disconnect(); stream = ns;
    stream.getAudioTracks()[0].onended = () => { stop(); stream = null; S.rtl = null; S.checked = false; $('connect').hidden = false; ui(); say('The mic disconnected. Everything up to that point is kept.', true); };
    src = S.ctx.createMediaStreamSource(stream); src.connect(node); routeMon();
  }
  S.checked = false; S.rtl = null; S.bits = null;
}
export function routeMon() { if (!src) return; if (split) { split.disconnect(); if (splitSrc === src) src.disconnect(split); } splitSrc = src; split = S.ctx.createChannelSplitter(2); src.connect(split); split.connect(rack.mic, Math.min(+$('ch').value, (stream.getAudioTracks()[0].getSettings().channelCount || 1) - 1)); }
// Whether you hear your own mic right now. The lead-in counts as recording, so you can find your voice before it starts.
export function hearing() { if (!stream || S.syncing) return false; const r = recording() && S.cap.rec; return S.mon === 'always' || (r ? S.mon === 'rec' && !(r.out != null && pos() >= r.out) : S.mon === 'play' && !!S.t); }
let heard = false; function monitor() { const h = hearing(); if (rack && h !== heard) rack.monitor(heard = h); }
const lat = () => S.rtl ?? Math.round((S.ctx.baseLatency + (S.ctx.outputLatency || 0)) * SR + 480);
export function levels() {
  if (!rack) return; glide(S.ctx, beatG.gain, S.beatMute ? 0 : S.beatVol); rack.set(S.fx, S.bpm); const only = S.chs.some(c => (c.group ? grp(c.group) : c).solo);
  for (const c of S.chs) { if (!c._s) continue; const g = c.group && grp(c.group), P = g ? pans(members(g).length, g.width)[members(g).indexOf(c)] : 0; c._s.set(P, c.mute || g?.mute || only && !(g || c).solo ? 0 : c.vol * (g ? g.vol : 1)); }
}
const bufOf = c => c._buf ||= { ...vocalBuffer(S.ctx, c.arr, S.len) };
export const pk = o => o._pk ||= peaks(o.data);
function startAt(buf, at, from, f0, dest) { const s = S.ctx.createBufferSource(), d = from - at; const e = S.ctx.createGain(); s.buffer = buf; s.fade = e.gain; s.connect(e).connect(dest); s.on = d < buf.length; if (d < 0) s.start((f0 - d) / SR); else if (d < buf.length) s.start(f0 / SR, d / SR); return s; }
// Four clicks right before recording starts, on the beat.
function countIn(p) {
  const bt = beatN(), at = Math.round(p - 4 * bt), b = S.ctx.createBuffer(1, Math.ceil(4 * bt), SR), d = b.getChannelData(0);
  for (let k = Math.ceil((at - S.bar1) / bt - 1e-3); ; k++) { const q = Math.round(S.bar1 + k * bt); if (q > p - bt / 3) break; const o = Math.max(0, q - at), f = k % 4 === 0 ? 1600 : 1000; for (let i = 0; i < 1400 && o + i < d.length; i++) d[o + i] += .4 * Math.sin(2 * Math.PI * f * i / SR) * Math.exp(-i / 260); }
  return { b, at };
}
function clicks(from, all) {
  const end = all ? S.len : 0, n = end - from; if (n <= 0) return null; const b = S.ctx.createBuffer(1, n, SR), d = b.getChannelData(0), bt = beatN();
  for (let k = Math.ceil((from - S.bar1) / bt - 1e-6); ; k++) { const p = Math.round(S.bar1 + k * bt) - from; if (p >= n) break; if (p < 0) continue; const f = k % 4 === 0 ? 1600 : 1000; for (let i = 0; i < 1400 && p + i < n; i++) d[p + i] += .35 * Math.sin(2 * Math.PI * f * i / SR) * Math.exp(-i / 260); }
  return b;
}
function play(from, rec, aud, until) {
  halt(); from = Math.round(from); const c = S.ctx, f0 = Math.ceil((c.currentTime * SR + PRE) / 128) * 128, q = S.loop && !aud && until == null && rec?.out == null ? partAt(rec ? rec.in : from) : null;
  const t = S.t = { from, f0, gates: new Map(), nodes: [], audition: aud?.t, until, loop: q && q.b > from && q.b - q.a > SR * .9 ? [q.a, q.b] : null };
  if (aud) { const b = c.createBuffer(1, aud.t.data.length, SR); b.copyToChannel(aud.t.data, 0); t.nodes = [startAt(S.beat, 0, from, f0, beatG), startAt(b, aud.t.start, from, f0, rack.vox)]; } else pass(t, from, f0, t.nodes);
  if (rec && from < rec.in && !$('click').checked) { const k = countIn(rec.in); if (k) t.nodes.push(startAt(k.b, k.at, from, f0, master)); }
  if (from > 0) for (const n of t.nodes) { n.fade.setValueAtTime(0, f0 / SR); n.fade.linearRampToValueAtTime(1, f0 / SR + .002); }
  levels(); S.cap = { t, chunks: [], rec: rec || null }; caps.add(S.cap); if (rec) gate(rec); ui(); if (aud) heads();
}
// Fills N as it goes, so Stop can always reach what already sounds. A recording that ends before this spot never starts, so it has nothing to stop.
// Starts everything at once from one spot. In a loop each round is cut to the sample and handed over without a gap.
function pass(t, from, f0, N) {
  const c = S.ctx, busy = recording() ? S.cap.rec.ch : null; N.push(startAt(S.beat, 0, from, f0, beatG));
  for (const x of S.chs) { if (!x.arr.length) continue; x._s ||= strip(c, rack.vox); let g = t.gates.get(x.id); if (!g) { g = c.createGain(); g.gain.value = x.id === busy ? 0 : 1; g.connect(x._s.in); t.gates.set(x.id, g); } const b = bufOf(x); N.push(startAt(b.buf, b.at, from, f0, g)); }
  const k = clicks(from, $('click').checked); if (k) N.push(startAt(k, from, from, f0, master)); if (t.loop) for (const n of N) if (n.on) n.stop((f0 + t.loop[1] - from) / SR);
}
function turn() {
  const t = S.t, [a, b] = t.loop; if (!t.next && S.ctx.currentTime * SR - t.f0 + t.from > b - SR / 2) { const f0 = t.f0 + b - t.from; t.next = { f0, nodes: [] }; pass(t, a, f0, t.next.nodes); levels(); }
  if (!t.next || pos() < b) return; const cap = S.cap, r = cap.rec; if (r?.out != null) return stop();
  // Recording in a loop: every round is its own take.
  if (r) { cap.t = { from: t.from, f0: t.f0 }; Object.assign(r, { stop: b, closed: true, round: true, p0: S.punch, need: b + TAIL }); }
  t.nodes = t.next.nodes; t.from = a; t.f0 = t.next.f0; t.next = null; if (r) { S.cap = { t, chunks: cap.chunks.slice(-150), rec: { auto: true, ch: r.ch, in: a, out: null, cont: false, win: null, again: true } }; caps.add(S.cap); }
}
export function toggleLoop() { if (locked()) return; S.loop = !S.loop; localStorage.setItem('loop', S.loop ? '1' : '0'); if (S.t && !S.t.audition && S.t.until == null) play(pos()); ui(); }
function halt() { if (!S.t) return; const a = S.t.audition; // A few milliseconds of fade, so stopping never clicks.
  const at = S.ctx.currentTime, N = [...S.t.nodes, ...(S.t.next?.nodes || [])], G = [...S.t.gates.values()]; for (const n of N) { n.fade.setTargetAtTime(0, at, .004); try { n.stop(at + .03); } catch {} } setTimeout(() => { for (const n of [...N, ...G]) n.disconnect(); }, 120); S.t = null; if (S.cap && !S.cap.rec) caps.delete(S.cap); S.cap = null; if (a) heads(); }
const timeOf = p => Math.max(S.ctx.currentTime, (p - S.t.from + S.t.f0) / SR);
function gate(r) {
  const g = S.t.gates.get(r.ch)?.gain; if (g) { const a = timeOf(r.in - 240); g.setValueAtTime(1, a); g.linearRampToValueAtTime(0, a + .005); if (r.out != null) ungate(r.ch, r.out); }
}
function ungate(id, p) { const g = S.t.gates.get(id)?.gain; if (g) { const a = timeOf(p); g.setValueAtTime(0, a); g.linearRampToValueAtTime(1, a + .005); } }
export const pos = () => S.t ? S.ctx.currentTime * SR - S.t.f0 + S.t.from - Math.min(lat(), (S.ctx.outputLatency || 0) * SR) : S.cursor;
export const songAt = (cap, f) => f - lat() - cap.t.f0 + cap.t.from;
export function audition(c, t, a, b) { if (locked()) return; const same = S.t?.audition === t; stop(); if (same) return; S.ctx.resume(); play(Math.max(0, a), null, { c, t }, b); }
export function hear(a, b) { if (locked()) return; stop(); S.ctx.resume(); play(Math.max(0, Math.round(a)), null, null, b); }

// ---- recording ----
function leadFrom(p) {
  if ($('lead').value === '0') return p;
  if (p < barN()) return p - Math.round(barN()); const v = $('lead').value;
  if (v !== 's') return Math.max(0, p - Math.round(barN() * +v));
  const s = S.sections.filter(s => s.p < p - SR / 10).pop(); return s ? s.p : Math.max(0, p - Math.round(barN() * 4));
}
export function pressRec() {
  if (!S.beat || S.syncing || waiting() && !recording()) return; if (!stream) return plug().then(ok => ok && pressRec()); if (S.t?.audition) stop();
  if (recording()) return S.cap.rec.auto ? stop() : punchOut();
  const out = S.range?.[1] ?? null, now = pos(), base = { auto: true, ch: S.sel, mark: takeId };
  $('next').hidden = true;
  if (S.t) { const ahead = now < S.punch && !!(S.range || S.win) && !(S.t.loop && S.punch >= S.t.loop[1]), r = { ...base, auto: ahead || out != null && now < out, in: ahead ? S.punch : Math.round(now), out: out != null && now < out ? out : null, cont: ahead && tail(S.punch), win: ahead ? S.win : S.win && { out: S.win.out } }; S.cap.rec = r; gate(r); }
  // From a stop: count in, then record from the mark. While playing: record at once, and R again drops out while the song goes on.
  else { const p = S.punch, from = leadFrom(p); play(from, { ...base, in: p, out, cont: tail(p), win: S.win }); follow(p); }
  ui();
}
// The last word of the line before may still be ringing at the mark. Then the new take waits for it.
const tail = p => ch(S.sel).arr.some(r => r.start < p && r.end > p && r.end - p < barN() / 2);
function closeRec(at) {
  const cap = S.cap, r = cap.rec; if (at <= r.in + SR * .05) { cap.rec = null; store.clearLive().catch(() => {}); if (!r.again) say('Nothing recorded.'); return; }
  r.stop = Math.min(Math.round(at), S.len); if (r.out != null && r.stop < r.out) r.out = null; r.p0 = S.punch; r.closed = true; r.need = (r.out ?? r.stop) + TAIL;
}
function punchOut() { const p = pos(), cap = S.cap; closeRec(p); if (!cap.rec) return ui(); ungate(cap.rec.ch, p); S.cap = { t: S.t, chunks: cap.chunks.slice(-150), rec: null }; caps.add(S.cap); ui(); }
export function stop() { if (!S.t) return; const p = pos(); if (recording()) closeRec(p); halt(); home(); follow(S.punch); ui(); }
let liveBuf = [];
function onChunk({ f, d, miss }) {
  const x = d[+$('ch').value]; let k = 0, zero = true; for (const v of x) { const a = Math.abs(v); if (a > k) k = a; if (a) zero = false; } $('lvl').value = k; $('fxB').style.setProperty('--lv', Math.min(1, k * 1.15).toFixed(2));
  if (S.bits === null && k > .01 && stream?.getAudioTracks?.()[0].getSettings().sampleRate === SR) S.bits = x.every(v => Number.isInteger(v * 32768)) ? 'looks like 16-bit' : 'finer than 16-bit';
  for (const cap of [...caps]) {
    cap.chunks.push({ f, x, pk: k, bad: miss > 0 || (zero && SIM === null) }); if (cap.sync) continue;
    if (!cap.rec) { while (cap.chunks.length > 150) cap.chunks.shift(); continue; }
    if (!cap.rec.closed && songAt(cap, f) > cap.rec.in - beatN()) { liveBuf.push(x); if (liveBuf.length >= 47) { const n = liveBuf.length * 1024, o = new Float32Array(n); liveBuf.forEach((b, i) => o.set(b, i * 1024)); store.putLive({ song: S.id, ch: cap.rec.ch, in: cap.rec.in, start: songAt(cap, f + 1024 - n), data: o }).catch(saveFail); liveBuf = []; } }
    if (cap.rec.closed && songAt(cap, f + x.length) >= cap.rec.need) { caps.delete(cap); liveBuf = []; finish(cap); }
  }
  if (S.t) { const p = pos(), r = S.cap?.rec; if (S.t.loop) turn(); else if (S.t.until != null && !r && p >= S.t.until) stop(); else if (r && r.out != null && p >= Math.min(S.len, r.out + barN())) stop(); else if (p >= S.len) stop(); }
}
function addTake(c, start, data, checked) { const t = { id: ++takeId, n: c.takes.reduce((a, t) => Math.max(a, t.n), 0) + 1, start, data, checked }; c.takes.push(t); saving = saving.then(() => store.putTake({ song: S.id, ch: c.id, ...t })).then(() => store.clearLive()).catch(saveFail); return t; }
function finish(cap) {
  const r = cap.rec, c = ch(r.ch), end1 = () => { if (!S.t && (r.again || r.round)) { (c.group ? grp(c.group) : c).show = true; say(`${c.takes.length} takes. Tick the one you like.`); } };
  // The round you stop in the middle of is kept as a take, but it does not replace the full one before it.
  if (r.again && !r.round && !cap.chunks.some(k => k.pk > .01 && songAt(cap, k.f) > r.in && songAt(cap, k.f) < r.stop)) { store.clearLive().catch(() => {}); end1(); heads(); return ui(); }
  const lo = r.in - Math.round(barN()), C = cap.chunks.filter(k => { const p = songAt(cap, k.f); return p + 1024 > lo && p < r.need; });
  const data = new Float32Array(C.length * 1024); C.forEach((k, i) => data.set(k.x, i * 1024)); const take = addTake(c, songAt(cap, C[0].f), data, S.checked);
  if (r.again && !r.round) { save(); end1(); heads(); return ui(); }
  const old = c.arr.find(a => a.start <= r.in && a.end > r.in);
  const start = r.again ? r.in : Math.max(0, r.win?.in ? placeInPause(take, r.win.in, true) : placeIn(take, r.in, beatN(), r.cont, old?.end ?? 0));
  const end = r.round ? r.stop : Math.min(S.len, r.out != null && r.win?.out ? placeInPause(take, r.win.out, false) : placeOut(take, { start, stop: r.stop, out: r.out, manual: !r.auto, bar: barN(), bar1: S.bar1, arr: c.arr }));
  commit(c, insert(c.arr, { start, end, take }));
  const inside = C.filter(k => { const p = songAt(cap, k.f); return p >= start && p < end; }), w = [];
  if (r.slow) w.push('the computer was too busy and the sound broke up, so close other apps and record it again'); if (SIM === null && bleed(take, S.beat.getChannelData(0))) w.push('the mic is picking up the beat, so use headphones'); if (inside.some(k => k.pk >= .99)) w.push('it clipped, so turn the mic down'); if (!voice(take).rms.some(x => x > .002)) w.push('it is almost silent, so check the mic'); else if (inside.some(k => k.bad)) w.push('some audio may be missing, so listen back');
  if (!r.round && !S.range) S.win = null;
  home(); const nx = nextVoice(c); $('next').hidden = !nx || recording();
  say(`Take ${take.n} kept on ${c.name}.` + (w.length ? ' Note: ' + w.join('; ') + '.' : ''), w.length > 0); if (r.round && !w.length) end1(); ui(); heads();
}
const nextVoice = c => { if (!c.group) return null; const m = members(grp(c.group)); return m[m.indexOf(c) + 1] || null; };
export function goNext() { const n = nextVoice(ch(S.sel)); if (!n || locked()) return; const r = [S.punch, S.range, S.win]; if (S.t) stop(); if (!S.range) { const l = ch(S.sel).arr; const t = l.find(x => x.take === ch(S.sel).takes.at(-1)); if (t) { r[0] = Math.max(0, Math.round(S.bar1 + Math.floor((t.start + 2400 - S.bar1) / barN()) * barN())); } } S.sel = n.id; [S.punch, S.range, S.win] = r; home(); $('next').hidden = true; follow(S.punch); say(`${n.name} is ready.`); heads(); ui(); }
export function removePart() { const c = ch(S.sel); if (locked() || !S.win && !S.range) return; const ps = piecesOf(c.arr), a = S.punch, b = S.range?.[1] ?? ps.find(p => p[1] > a)?.[1]; if (b == null) return; stop(); commit(c, cutPart(c.arr, a - 480, b + 480)); S.win = null; S.range = null; say('Removed. The recording is still in your takes.'); ui(); }
export function useTake(c, t, a, b) { if (locked()) return; const arr = usePart(c.arr, t, a, b); stop(); commit(c, arr); say(`Using that part of take ${t.n}.`); }
export function dragJoin(c, i, p, done, orig) { const arr = moveJoin(orig, i, p); if (done) { c.arr = orig; commit(c, arr); say('Join moved.'); } else { c.arr = arr; need(); } }

// ---- choosing where to punch ----
export function setPunch(a, b, win) { S.punch = a; S.range = b > a ? [a, b] : null; S.win = win || null; home(); $('next').hidden = true; ui(); need(); save(); }
export function pickPieces(c, i, j) { const ps = piecesOf(c.arr); if (j == null) setPunch(ps[i][0], null, { in: pauseBefore(ps, i) }); else setPunch(ps[i][0], ps[j][1], { in: pauseBefore(ps, i), out: pauseAfter(ps, j, S.len) }); }
export function seek(p) { if (recording()) return; S.cursor = p; if (S.t) play(p); need(); }

export async function check() {
  stop(); S.syncing = true; ui(); $('checkR').textContent = 'Listening...'; const sig = chirp(), gap = SR * .6, n = 6, b = S.ctx.createBuffer(1, gap * n, SR); for (let i = 0; i < n; i++) b.getChannelData(0).set(sig.map(x => x * .5), i * gap);
  const f0 = Math.ceil((S.ctx.currentTime + .3) * SR / 128) * 128, cap = { sync: true, chunks: [] }; caps.add(cap); const s = S.ctx.createBufferSource(); s.buffer = b; s.connect(master); s.start(f0 / SR);
  await new Promise(r => setTimeout(r, 300 + n * 600 + 700)); caps.delete(cap);
  const base = cap.chunks[0]?.f ?? 0, rec = new Float32Array(cap.chunks.length * 1024); cap.chunks.forEach((c, i) => rec.set(c.x, i * 1024)); const L = []; for (let i = 0; i < n; i++) { const l = findLag(rec, f0 - base + i * gap, sig, SR / 2); if (l !== null) L.push(l); } L.sort((a, b) => a - b);
  const m = L[L.length >> 1], ok = L.filter(x => Math.abs(x - m) <= 48).length >= 4; S.syncing = false; S.checked = ok; S.rtl = ok ? m : null;
  $('checkR').textContent = ok ? `Done, ${(m / 48).toFixed(1)} ms.` : 'No clear reading. Hold the headphone closer to the mic and try again.'; ui();
}

// ---- tempo ----
export const hasTakes = () => S.chs.some(c => c.takes.length);
// Recordings stay exactly where they were sung. Only the grid moves. Before the first take, lyrics and sections follow the grid.
export function setTempo(bpm, bar1 = S.bar1) {
  if (recording() || !(bpm >= 40 && bpm <= 240)) return; const o = { b: barN(), s: S.bar1 }, was = S.t && !S.t.audition ? pos() : null, bar = barNo(S.punch); S.bpm = Math.round(bpm * 100) / 100; S.bar1 = Math.max(0, Math.min(S.len, Math.round(bar1)));
  const mv = p => Math.max(0, Math.round(S.bar1 + (p - o.s) / o.b * barN())); if (!hasTakes()) { for (const x of [...S.lyr, ...S.sections]) x.p = mv(x.p); S.sections = S.sections.filter(s => s.p < S.len); S.punch = Math.min(S.len, mv(S.punch)); } else S.punch = Math.max(0, Math.min(S.len, Math.round(S.bar1 + (bar - 1) * barN())));
  S.range = S.win = null; levels(); buildTimeline(); home(); buildPage(); ui(); save(); if (was != null) play(was);
}
export const toggleClick = () => { if (S.t && !S.t.audition && !recording()) play(pos()); };
export function listenTempo() { const b = S.beat, l = b.getChannelData(0), r = b.numberOfChannels > 1 ? b.getChannelData(1) : l, n = Math.min(b.length, SR * 90), x = new Float32Array(n); for (let i = 0; i < n; i++) x[i] = (l[i] + r[i]) / 2; return detect(x, SR); }

// ---- songs ----
function clearSong() { stop(); for (const c of S.chs) c._s?.in.disconnect(); Object.assign(S, { hist: [], redo: [], range: null, win: null, bpm: 90, bar1: 0, beatMute: false }); $('next').hidden = true; }
export async function createSong(file) {
  await openCtx(); let b; try { b = await S.ctx.decodeAudioData(await file.arrayBuffer()); } catch { throw Error('Could not read that file. Try an MP3 or WAV.'); }
  await flush(); clearSong(); const wav = wav24(Array.from({ length: Math.min(2, b.numberOfChannels) }, (_, i) => b.getChannelData(i))), id = uid(); takeId = 0;
  Object.assign(S, { share: null, from: null, recv: null, src: b, map: null, id, name: file.name.replace(/\.[^.]+$/, ''), beat: b, len: b.length, chs: [], groups: [], sections: [], lyr: [], per: 4, fx: { polish: SIM === null ? .3 : 0, reverb: SIM === null ? .25 : 0, delay: 0 }, beatVol: .9 });
  const t = listenTempo(); S.bpm = t.bpm; S.bar1 = Math.round(t.first * SR); S.sel = addStack('Lead', 1, 0).id; addStack('Doubles', 2, 1); addStack('Ad-libs', 1, 2); S.punch = S.cursor = Math.min(S.bar1, S.len);
  await store.putBeat(id, wav.buffer); await flush(); navigator.storage?.persist?.(); shown(); return t;
}
export async function openSong(id) {
  const m = await store.song(id), wav = await store.beat(id); if (!m || !wav) return false; await openCtx(); await flush(); clearSong(); S.id = null; S.src = await S.ctx.decodeAudioData(wav); const segs = (m.map || []).filter(s => s.from >= 0 && s.to > s.from && s.from <= S.src.length && s.to <= S.src.length + SR * 6); S.map = segs.length ? segs : null; S.beat = beatFrom(S.src, S.map); const T = await store.takes(id); takeId = T.reduce((a, t) => Math.max(a, t.id), 0);
  const by = new Map(T.map(({ song, ch, ...t }) => [t.id, { t, ch }]));
  Object.assign(S, { share: m.share || null, from: m.from || null, recv: m.recv || null, id, name: m.name, bpm: m.bpm, bar1: m.bar1, len: S.beat.length, sections: m.sections, lyr: m.lyr || [], per: m.per || 4, fx: m.fx, beatVol: m.beatVol, groups: m.groups, sel: m.sel, punch: m.punch, cursor: m.punch, chs: m.chs.map(c => ({ ...c, takes: T.filter(t => t.ch === c.id).map(t => by.get(t.id).t), arr: c.arr.filter(r => by.has(r.take)).map(r => ({ ...r, take: by.get(r.take).t })) })) });
  const live = (await store.live()).filter(l => l.song === id && ch(l.ch)); let back = false;
  if (live.length) { const n = live.reduce((a, l) => a + l.data.length, 0), d = new Float32Array(n); let o = 0; for (const l of live) { d.set(l.data, o); o += l.data.length; } const c = ch(live[0].ch), t = addTake(c, live[0].start, d, false), s = Math.max(0, live[0].in), e = Math.min(S.len, t.start + n); if (e > s) { commit(c, insert(c.arr, { start: s, end: e, take: t })); back = true; } }
  if (m.lyrics && !m.lyr) { const L = lines().filter(l => !l.pickup); m.lyrics.split('\n').filter(t => t.trim()).forEach((t, i) => { const l = L[Math.min(i, L.length - 1)]; S.lyr.push({ p: l.a, text: t }); }); save(); }
  shown(); if (back) say('Your last recording was interrupted. It has been recovered.'); return true;
}
function shown() { if (!LINK) localStorage.setItem('song', S.id); S.beatPk = beatPeaks(S.beat.getChannelData(0)); showSong(); buildTimeline(); home(); buildPage(); heads(); ui(); focusPart(S.punch); $('saved').textContent = 'Saved'; say(''); }
export async function closeSong() { stop(); await flush(); startScreen(); }
export async function deleteSong(m) { if (!await ask(`Delete ${m.name}?`, 'The beat and every recording in it will be deleted from this computer for good.', 'Delete')) return; if (m.id === S.id) { stop(); clearTimeout(saveT); saveT = null; await saving; S.id = null; S.beat = null; S.chs = []; S.groups = []; } await store.remove(m.id); }
export const ask = (t, p, y) => new Promise(r => { $('askT').textContent = t; $('askP').textContent = p; $('askY').textContent = y; const d = $('askD'); let ok = false; $('askY').onclick = () => { ok = true; d.close(); }; $('askN').onclick = () => d.close(); d.onclose = () => r(ok); d.showModal(); });

// ---- export ----
const safe = s => (s || '').replace(/[\/\\:*?"<>|\x00-\x1f]/g, '-').replace(/^[. ]+/, '').trim() || 'Untitled';
async function files() {
  const F = [['Beat.wav', wav24(Array.from({ length: Math.min(2, S.beat.numberOfChannels) }, (_, i) => S.beat.getChannelData(i)))]], used = new Set(), uniq = n => { let x = n, i = 2; while (used.has(x)) x = `${n} (${i++})`; used.add(x); return x; };
  const spills = t => { for (let p = t.start; p < t.start + t.data.length; p += 480) if ((p + 480 <= 0 || p >= S.len) && voicedAt(t, p)) return true; };
  for (const c of S.chs) {
    if (!c.takes.length) continue; const g = c.group && grp(c.group), nm = uniq((g ? safe(g.name) + '/' : '') + safe(c.name)), flat = nm.replace('/', ' - ');
    if (c.arr.length) F.push([`Layers/${nm}.wav`, wav24([render(c.arr, S.len)])]);
    lanes(c.takes).forEach((l, i) => { const o = new Float32Array(S.len); for (const t of l) { const a = Math.max(0, -t.start); if (t.start < S.len) o.set(t.data.subarray(a, Math.max(a, S.len - t.start)), Math.max(0, t.start)); } F.push([`Raw takes/${flat} - lane ${i + 1}.wav`, wav24([o])]); });
    for (const t of c.takes) if (spills(t)) F.push([`Raw takes/Runs outside the beat/${flat}, take ${t.n}, not from 0-00.wav`, wav24([t.data])]);
  }
  const oc = new OfflineAudioContext(2, S.len + SR * 2, SR), bg = oc.createGain(); bg.gain.value = S.beatVol; bg.connect(oc.destination); const bs = oc.createBufferSource(); bs.buffer = S.beat; bs.connect(bg); bs.start(); const R = await makeRack(oc, oc.destination); R.set(S.fx, S.bpm);
  for (const c of S.chs) { const g = c.group && grp(c.group); if (!c.arr.length || c.mute || g?.mute) continue; const st = strip(oc, R.vox), P = g ? pans(members(g).length, g.width)[members(g).indexOf(c)] : 0; st.set(P, c.vol * (g ? g.vol : 1)); const b = bufOf(c), s = oc.createBufferSource(); s.buffer = b.buf; s.connect(st.in); s.start(b.at / SR); }
  const mix = await oc.startRendering(), M = [mix.getChannelData(0), mix.getChannelData(1)]; let m = 0; for (const d of M) for (const v of d) m = Math.max(m, Math.abs(v)); if (m > .98) for (const d of M) for (let i = 0; i < d.length; i++) d[i] *= .98 / m; F.push(['Reference/Rough mix with effects.wav', wav24(M)]);
  const txt = lyricsText(); if (txt) F.push(['Lyrics.txt', new TextEncoder().encode(txt)]);
  F.push(['session.json', new TextEncoder().encode(JSON.stringify({ song: S.name, bpm: S.bpm, bar1_sample: S.bar1, sample_rate: SR, ...(S.map ? { beat_changed: 'Parts of the beat were repeated or cut. Line vocals up to Beat.wav in this folder. These are the stretches of the original it plays, in order.', original_beat_samples: S.map } : {}), timing_checked: S.chs.every(c => c.takes.every(t => t.checked)), mic_resolution: S.bits, sections: S.sections.map(s => ({ name: s.name, sample: s.p })), stacks: S.groups.map(g => ({ name: g.name, width: g.width, voices: members(g).map((c, i, a) => ({ name: c.name, pan: pans(a.length, g.width)[i] })) })), channels: S.chs.filter(c => c.takes.length).map(c => ({ name: c.name, takes: c.takes.map(t => ({ take: t.n, start_sample: t.start, length: t.data.length, timing_checked: t.checked })), edits: c.arr.map(r => ({ from: r.start, to: r.end, take: r.take.n })) })) }, null, 2))]);
  return F;
}
async function exportZip() { stop(); $('export').disabled = true; say('Preparing'); try { const n = safe(S.name); download(zip((await files()).map(([f, d]) => [`${n}/${f}`, d])), 'application/zip', n + '.zip'); say('Exported. Every dry file starts at 0:00 of the beat.'); } catch (e) { say('Export failed: ' + e.message, true); } ui(); }

// ---- when the computer cannot keep up ----
let beatAt = null; setInterval(() => {
  const c = S.ctx, now = S.t && c?.state === 'running' ? { t: S.t, w: performance.now() / 1000, c: c.currentTime, u: c.playbackStats?.underrunDuration || 0 } : null, was = beatAt; beatAt = now;
  if (SIM !== null || !now || was?.t !== now.t || !starved(was, now)) return; if (now.c === was.c) { stop(); return say('The sound on this computer stopped. Reload the page to get it back.', true); } for (const k of caps) if (k.rec) k.rec.slow = true; if (!recording()) say('This computer is too busy, so the sound is breaking up. Close other apps, then play again.', true);
}, 1500);

// ---- interface ----
export function ui() { monitor(); shellUi(); timelineUi(); need(); }
setInterval(() => { if (recording()) ui(); }, 60);
let soon = false; // play was pressed while the mic is still turning on
export const toggle = () => { if (!S.beat || S.syncing) return; S.ctx.resume(); if (S.t) return stop(); if (!stream && ['play', 'always'].includes(S.mon)) { if (soon) return void (soon = false); soon = true; return plug().then(ok => { if (!ok) setMon('never'); if (soon && !S.t) play(S.cursor); soon = false; }); } play(S.cursor); };
export function setMon(m) { S.mon = m; localStorage.setItem('mon', m); ui(); if (m === 'never') return; say('Wear headphones, so the mic does not pick up the speakers.'); if (!stream) plug(); }
export { exportZip, files, play };
addEventListener('beforeunload', e => { if (recording() || waiting()) e.preventDefault(); else if (saveT) flush(); });
paint(); initPage(); initTimeline(); initShell(); if (SIM !== null) window.app = { hearing, toggleLoop, resizePart, bounce, S, files, pos, caps, stop, ch, members, grp, piecesOf, flush, store, lines, pickPieces, setPunch, commit, insert, ui, heads, buildPage, detect: listenTempo };
ui(); if (LINK) guestScreen(); else try { const id = localStorage.getItem('song'); if (!id || !await openSong(id)) startScreen(); } catch (e) { startScreen(); $('newE').textContent = 'Could not open the last song: ' + e.message; }
