// The whole song, left to right, one color per part. Click a part to work on it. Its tools sit right above it.
import { S, $, barN, pos, setPunch, seek, resizePart, locked, recording, members, save, ui, mark, say } from './main.js';
import { piecesOf } from './edit.js'; import { focusPart, buildPage, view, bars as beatBars } from './page.js';
let P = [], cur = null, cutting = null; const PCT = p => p / S.len * 100 + '%'; export const bars = p => Math.max(1, Math.round((p.b - p.a) / barN()));
// Until parts are named, the song is shown in blocks of 8 bars.
export function parts() {
  if (!S.beat) return []; const B = barN(), o = [], N = S.sections.filter(s => s.p < S.len - 10), first = N[0]?.p ?? S.len;
  for (let p = S.bar1, i = 1; p < first - B * .5; i++) { const e = Math.min(first, Math.round(S.bar1 + i * 8 * B)); o.push({ a: Math.round(p), b: first - e < B * .5 ? first : e, name: `Part ${i}` }); p = o.at(-1).b; }
  N.forEach((s, i) => o.push({ a: s.p, b: N[i + 1]?.p ?? S.len, name: s.name, s })); return o;
}
// The same name always gets the same color, so every hook looks alike.
const KNOWN = [[/^intro/, 0], [/^verse/, 1], [/^(hook|chorus)/, 2], [/^bridge/, 3], [/^outro/, 4], [/^pre/, 5]], ORDER = [1, 2, 4, 3, 6, 0, 5, 7];
export function tint(name) { const n = name.trim().toLowerCase(), k = KNOWN.find(([r]) => r.test(n)), m = /^part (\d+)$/.exec(n); if (k) return k[1]; if (m) return ORDER[(m[1] - 1) % 8]; let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 8; }
export const allParts = () => P;
export const partAt = p => P.find(x => p >= x.a - 2 && p < x.b - 2) || (p < (P[0]?.a ?? 0) ? P[0] : P.at(-1));
// Playing always begins here. The first part also covers anything before bar 1.
export const startOf = p => { const q = partAt(p); return !q || q === P[0] ? 0 : q.a; };
export function buildTimeline() {
  P = parts(); cur = null; endCut(); $('parts').replaceChildren(...P.map(p => { const e = document.createElement('button'); e.className = 'part'; e.style.left = PCT(p.a); e.style.width = `calc(${PCT(p.b - p.a)} - 4px)`; e.style.setProperty('--p', `var(--s${tint(p.name)})`); e.textContent = p.name; e.ariaLabel = `${p.name}, ${bars(p)} bars`; p.el = e; e.onclick = () => { if (locked()) return; setPunch(p.a); if (S.t) seek(startOf(p.a)); focusPart(p.a); }; return e; }));
  timelineUi(); drawTimeline();
}
export function drawTimeline() {
  if (!S.beatPk || !S.beat) return; const c = $('tlC'), r = devicePixelRatio, w = $('track').clientWidth, h = $('track').clientHeight, H = h; if (!w) return; c.width = w * r; c.height = h * r; const g = c.getContext('2d'), css = getComputedStyle(document.body), K = n => css.getPropertyValue('--' + n), X = p => p / S.len * w; g.scale(r, r);
  for (const q of P) { g.fillStyle = q === cur ? K('ink') : `color-mix(in srgb, ${K('s' + tint(q.name))} ${K('mix')}, ${K('fg')})`; beatBars(g, S.beatPk, 0, S.len, w, q.a + 5 * S.len / w, Math.min(q.b, S.len) - 8 * S.len / w, H / 2 + 5, H - 52, q === cur ? .9 : .8); }
  // One mark per track in every part: filled where something is recorded, so you see what is still missing.
  const R = [...new Set(S.chs.map(c => c.group || c.id))].map(id => S.groups.find(g => g.id === id) || S.chs.find(c => c.id === id)), P2 = R.map(o => (o.width != null ? members(o) : [o]).flatMap(x => piecesOf(x.arr)));
  for (const q of P) { const x0 = X(q.a) + 11, room = X(q.b) - X(q.a) - 26, step = Math.min(24, room / R.length); if (step < 7) continue; R.forEach((o, i) => { const full = P2[i].some(([a, b]) => b > q.a + 2400 && a < q.b - 2400); g.beginPath(); g.roundRect(x0 + i * step, H - 15, step - 4, 7, 3.5); g.fillStyle = q === cur ? K('ink') : full ? K('c' + o.color) : K('fg'); g.globalAlpha = full ? 1 : .2; g.fill(); }); } g.globalAlpha = 1; drawView();
}
export function drawView() { const v = view(), e = $('tlV'); e.hidden = !S.beat || v.auto; e.style.left = PCT(v.a); e.style.width = PCT(v.b - v.a); }
export function timelineUi() {
  if (!S.beat || !P.length) return; const p = recording() ? Math.max(pos(), S.cap.rec.in) : pos(), q = partAt(p), n = bars(q);
  if (q !== cur) { cur?.el.classList.remove('on'); cur?.el.removeAttribute('aria-current'); cur = q; q.el.classList.add('on'); q.el.setAttribute('aria-current', 'true'); document.body.style.setProperty('--part', `var(--s${tint(q.name)})`); $('tools').style.setProperty('--p', `var(--s${tint(q.name)})`); $('dblN').textContent = `${n * 2} bars`; $('halfN').textContent = n > 1 ? `${half(n)} ${half(n) === 1 ? 'bar' : 'bars'}` : ''; const g = next(q); $('tlGlue').dataset.tip = $('tlGlue').ariaLabel = g ? `Glue to ${g.name}` : 'Glue'; place(); drawTimeline(); }
  $('tlBar').textContent = !S.t ? `${n} ${n === 1 ? 'bar' : 'bars'}` : `${Math.max(1, Math.min(n, Math.floor((p - q.a) / barN() + 1e-3) + 1))} / ${n}`; const l = locked(); $('partDbl').disabled = $('tlEdit').disabled = l; $('partHalf').disabled = l || n < 2; $('tlCut').disabled = l || n < 2; $('tlGlue').disabled = l || P.length < 2; $('track').classList.toggle('loop', S.loop);
}
// The tools follow the selected part and stay inside the window.
function place() { const t = $('tools'), w = $('track').clientWidth, a = cur.a / S.len * w, b = cur.b / S.len * w, x = Math.max(0, Math.min(w - t.offsetWidth - $('zoom').offsetWidth - 10, (a + b - t.offsetWidth) / 2)); t.style.left = x + 'px'; t.style.setProperty('--x', Math.max(16, Math.min(t.offsetWidth - 16, (a + b) / 2 - x)) + 'px'); }
const next = q => P[P.indexOf(q) + 1] || P[P.indexOf(q) - 1];
const half = n => Math.max(1, Math.round(n / 2));
// Gives the 8-bar blocks real names, so they keep their place when something changes.
function freeze() { const u = P.filter(x => !x.s); S.sections = [...u.map(x => ({ p: x.a, name: x.name })), ...S.sections.map(x => ({ ...x }))]; }
async function resize(up) { const q = cur, had = S.sections, n = bars(q); if (!q || locked()) return; freeze(); if (!await resizePart(q.a, q.b, n, up ? n * 2 : half(n))) { S.sections = had; buildTimeline(); } }
function changed() { S.sections.sort((a, b) => a.p - b.p); save(); buildTimeline(); buildPage(); ui(); }
// ---- scissors: show the bar lines of the part, cut on the one you click ----
const AUTO = /^Part \d+$/, lineAt = p => { const q = cur, B = barN(), n = bars(q), k = Math.max(1, Math.min(n - 1, Math.round((p - q.a) / B))); return Math.round(q.a + k * B); };
function showCut(p) { cutting = p; const n = bars(cur), k = Math.round((p - cur.a) / barN()), e = $('tlX'); e.style.left = PCT(p); e.dataset.l = k; e.dataset.r = n - k; }
function endCut() { if (cutting == null) return; cutting = null; $('tlX').hidden = $('tlG').hidden = true; $('tlCut').classList.remove('lit'); $('track').classList.remove('cutting'); say(''); }
function startCut() {
  if (cutting != null) return endCut(); if (locked() || bars(cur) < 2) return; const q = cur; $('tlX').hidden = $('tlG').hidden = false; $('tlCut').classList.add('lit'); $('track').classList.add('cutting'); $('tlG').style.left = PCT(q.a); $('tlG').style.width = PCT(q.b - q.a); $('tlG').style.backgroundSize = `${100 * barN() / (q.b - q.a)}% 100%`;
  showCut(lineAt(S.punch > q.a + 100 && S.punch < q.b - 100 ? S.punch : (q.a + q.b) / 2)); say('Click where to cut.');
}
function cut(p) {
  const q = cur, i = P.indexOf(q); mark(); freeze(); const run = []; if (AUTO.test(q.name)) for (let k = i; k < P.length && AUTO.test(P[k].name); k++) run.push(P[k]);
  // Cutting the 8-bar blocks moves the ones after it too, so one cut fixes a song with a short intro.
  if (run.length && run.every((x, k) => bars(x) === 8 || k === run.length - 1)) { const end = run.at(-1).b, ps = []; for (let x = p; x < end - barN() * .5; x += 8 * barN()) ps.push(Math.round(x)); S.sections = S.sections.filter(s => s.p <= q.a || s.p >= end - 2).concat(ps.map(p => ({ p, name: 'Part 0' }))); }
  else S.sections.push({ p, name: AUTO.test(q.name) ? 'Part 0' : q.name });
  S.sections.sort((a, b) => a.p - b.p); let n = 0; for (const s of S.sections) { if (!AUTO.test(s.name)) continue; s.name = `Part ${++n}`; } endCut(); S.punch = q.a; changed(); setPunch(q.a); focusPart(q.a);
}
function glue() { const q = cur, i = P.indexOf(q), o = P[i + 1] || q, at = P[i + 1] ? q.a : P[i - 1]?.a; if (locked() || at == null) return; mark(); freeze(); S.sections = S.sections.filter(s => s.p !== o.a); changed(); setPunch(at); focusPart(at); }
function rename() {
  const q = cur; if (!q || locked()) return; const set = n => { mark(); freeze(); S.sections.find(s => s.p === q.a).name = n; $('secD').close(); changed(); focusPart(S.punch); };
  $('secC').replaceChildren(...['Intro', 'Verse', 'Pre-hook', 'Hook', 'Bridge', 'Outro'].map(n => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.style.setProperty('--p', `var(--s${tint(n)})`); b.onclick = () => set(n); return b; })); $('secN').value = q.name; $('secF').onsubmit = e => { e.preventDefault(); const n = $('secN').value.trim(); if (n) set(n); }; $('secD').showModal();
}
export function initTimeline() {
  $('partDbl').onclick = () => resize(true); $('partHalf').onclick = () => resize(false); $('tlEdit').onclick = rename; $('tlCut').onclick = startCut; $('tlGlue').onclick = glue; const T = $('track'), at = e => { const r = T.getBoundingClientRect(); return (e.clientX - r.left) / r.width * S.len; };
  T.addEventListener('pointermove', e => { if (cutting != null) showCut(lineAt(at(e))); });
  T.addEventListener('click', e => { if (cutting == null) return; e.stopPropagation(); const p = at(e); if (p < cur.a || p > cur.b) return endCut(); cut(lineAt(p)); }, true);
  addEventListener('pointerdown', e => { if (cutting != null && !e.target.closest('#track,#tlCut')) endCut(); });
  addEventListener('keydown', e => { if (cutting == null || !['Escape', 'Enter', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return; e.preventDefault(); e.stopImmediatePropagation(); if (e.key === 'Escape') endCut(); else if (e.key === 'Enter') cut(cutting); else showCut(lineAt(cutting + (e.key === 'ArrowLeft' ? -1 : 1) * barN())); }, true);
  new ResizeObserver(() => { if (cur) place(); drawTimeline(); }).observe($('track')); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', drawTimeline);
  const tick = () => { requestAnimationFrame(tick); if (!S.beat || !P.length) return; $('tlH').style.left = PCT(Math.max(0, Math.min(S.len, pos()))); if (S.t) timelineUi(); }; tick();
}
