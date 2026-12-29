{
const $ = id => document.getElementById(id);
const MAX = 4, SITE = 'https://gadbaruch.com/odd-day/';
// Day 1 is 28 Dec 2026. The day turns over at midnight wherever the player is,
// and when the drawings run out the week starts again.
const FIRST = Date.UTC(2026, 11, 28);
const today = () => { const d = new Date(); return Math.max(1, Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - FIRST) / 864e5) + 1); };
const puzzleFor = n => PUZZLES[(n - 1) % PUZZLES.length];
let NO = today(), PZ = puzzleFor(NO), KEY = 'oddday-' + NO;
const store = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
// days: { [number]: mistakes made, or -1 for a loss }. First finish counts, replays don't.
const days = () => store.get('oddday-days') || {};
const LOOKS = { asleep: 'fast asleep', moustache: 'with a big moustache', cyclops: 'with a single eye', flipped: 'upside down', crying: 'in tears', blank: 'with no face',
  shades: 'wearing sunglasses', lovestruck: 'with hearts for eyes', dizzy: 'with spinning eyes', crosseyed: 'cross-eyed', wink: 'winking', eyepatch: 'wearing an eyepatch', threeeyes: 'with three eyes', furious: 'looking furious', clown: 'wearing a clown nose', lipstick: 'wearing lipstick', dotted: 'drawn in dotted lines', tiny: 'very tiny', sideways: 'lying on its side', bitten: 'with a bite taken out of it', negative: 'in white on black' };
const lookOf = (id, p = PZ) => p.groups.find(g => g.look && g.items.includes(id))?.look || '';
const altOf = id => ART[id].alt + (LOOKS[lookOf(id)] ? ', ' + LOOKS[lookOf(id)] : PZ.groups.some(g => g.look === 'blank') ? ', with a face' : '');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, calm ? Math.min(ms, 350) : ms));
const groupOf = id => PZ.groups.findIndex(g => g.items.includes(id));
const pickOne = a => a[Math.floor(Math.random() * a.length)];
const shuffled = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const firstOrder = () => PZ.layout.slice(); // same opening for everyone
const fresh = () => ({ order: firstOrder(), solved: [], found: 0, tries: [], over: false });
let S = fresh(), picked = [], busy = false;
// ---- counting (anonymous, see track.js) ----
// `version` changes when a puzzle's answers change, so old and new numbers don't mix.
const version = () => { let h = 7; for (const c of JSON.stringify(PZ.groups.map(g => [g.name, g.items]))) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36); };
const count = (name, more) => Track.event(name, { puzzle: (NO - 1) % PUZZLES.length + 1, day: NO, version: version(), hard: PZ.hard, is_today: NO === today(), replay: !!S.replay, racing: !!S.clock, days_played: Object.keys(days()).length, seconds: S.secs || 0, ...more });
// Counted once, the first time the drawings are really on screen.
const seen = () => { if (S.seen || S.over || document.hidden || $('game').hidden || Friends.waiting()) return; S.seen = true; save(); count('puzzle_opened'); };
setInterval(() => { if (S.seen && !S.over && !document.hidden && !$('game').hidden) S.secs = (S.secs || 0) + 1; }, 1000);
addEventListener('pagehide', () => { if (S.seen && !S.over) save(); });
const wrong = () => S.tries.filter(t => new Set(t.map(groupOf)).size > 1).length;

// ---- sprites ----
function sprite(name, mood = 'idle', host = document.createElement('span'), look = lookOf(name)) {
  host.className = 'sp'; host.dataset.mood = mood;
  const c = document.createElement('canvas');
  Ink.paint(c, name, mood, look); c.style.animationDelay = -Math.random() * .5 + 's';
  host.replaceChildren(c); return host;
}
const setMood = (tile, mood) => { const sp = tile.querySelector('.sp'); if (sp.dataset.mood !== mood) sprite(tile.dataset.id, mood, sp); };
const RING = 'M22 20C48 -2 92 6 96 44C100 82 66 100 38 94C6 88 -4 48 14 26C34 2 84 -2 98 30C106 60 88 92 56 99';
let tiles = {};
function deal() {
  tiles = {};
  for (const id of firstOrder()) {
  const b = document.createElement('button');
  b.className = 'tile'; b.dataset.id = id; b.setAttribute('aria-label', altOf(id)); b.setAttribute('aria-pressed', 'false');
  b.style.setProperty('--r', (Math.random() * 9 - 4.5).toFixed(1) + 'deg');
  b.append(sprite(id));
  b.insertAdjacentHTML('beforeend', `<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="${RING}"/></svg>`);
  b.onclick = () => tap(id);
  tiles[id] = b;
  }
}

// ---- stop-motion moves: everything runs on chunky steps, never smooth ----
const move = (el, frames, ms, delay = 0) => calm ? Promise.resolve() : el.animate(frames, { duration: ms, delay, easing: `steps(${Math.max(2, Math.round(ms / 75))})`, fill: 'backwards' }).finished.catch(() => {});
const hop = (el, delay = 0, h = 22) => calm || el.animate([{ transform: 'none' }, { transform: 'scale(1.12,.8)' }, { transform: `translateY(-${h}%) rotate(-7deg) scale(.93,1.1)` }, { transform: 'translateY(0) scale(1.1,.86)' }, { transform: 'none' }], { duration: 420, delay, easing: 'steps(2)' });

// ---- drawing the page ----
const left = () => S.order.filter(id => !S.solved.includes(groupOf(id)));
function layout() {
  $('grid').replaceChildren(...left().map(id => tiles[id]));
  $('done').replaceChildren(...S.solved.map((gi, n) => {
    const g = PZ.groups[gi], el = document.createElement('div');
    el.className = 'group'; el.dataset.g = gi;
    const m = document.createElement('div'); m.className = 'minis'; m.setAttribute('role', 'img'); m.setAttribute('aria-label', g.items.map(altOf).join('. '));
    g.items.forEach(i => { const s = sprite(i, n < S.found ? 'good' : 'idle'); s.dataset.id = i; m.append(s); });
    const c = document.createElement('div'); c.className = 'cap l' + g.level; c.textContent = g.name; c.style.setProperty('--r', [-2, 1.5, -1, 2][n] + 'deg');
    el.append(m, c); return el;
  }));
  rules(); hud();
}
function rules() { // hand-ruled lines between the drawings
  const w = $('grid').clientWidth, rows = Math.ceil(left().length / 4), t = w / 4; let d = '';
  if (rows) {
    for (let i = 0; i <= rows; i++) d += Ink.line([[i % 2 ? -4 : 3, i * t], [w + (i % 2 ? 2 : 6), i * t + 1]], i + 3, 1.7);
    for (let i = 0; i <= 4; i++) d += Ink.line([[i * t, i % 2 ? -6 : 2], [i * t + 1, rows * t + (i % 2 ? 2 : 6)]], i + 20, 1.7);
  }
  $('lines').innerHTML = `<path d="${d}"/>`;
}
function hud() {
  const n = picked.length, lost = wrong();
  $('go').disabled = n !== 4 || busy;
  $('go').textContent = n === 4 ? 'these four!' : n ? `${4 - n} more` : 'pick four';
  $('drop').disabled = !n || busy; $('mix').disabled = busy;
  $('picked').setAttribute('aria-label', `${n} of 4 picked`);
  $('picked').innerHTML = [0, 1, 2, 3].map(i => `<path class="slot" d="M${10 + i * 24} 28h13"/>` + (i < n ? `<path d="M${15 + i * 24} 3L${17 + i * 24 + (i % 2) * 3} 25"/>` : '')).join('');
  $('lives').setAttribute('aria-label', `${MAX - lost} of ${MAX}`);
  if ($('lives').dataset.n !== String(lost)) {
    const was = +$('lives').dataset.n;
    $('lives').dataset.n = lost;
    $('lives').replaceChildren(...[...Array(MAX)].map((_, i) => sprite(i < MAX - lost ? 'odd' : 'gone')));
    if (lost > was) hop($('lives').children[MAX - lost]);
  }
  for (const id in tiles) { const on = picked.includes(id); tiles[id].setAttribute('aria-pressed', on); if (!busy) setMood(tiles[id], on ? 'picked' : 'idle'); }
}
const say = t => { $('say').textContent = t; if (t) move($('say'), [{ transform: 'rotate(-3deg) scale(1.15)' }, { transform: 'none' }], 220); };

// ---- playing ----
function tap(id) {
  if (busy || S.over) return;
  if (picked.includes(id)) picked = picked.filter(x => x !== id);
  else if (picked.length < 4) { picked.push(id); hop(tiles[id].firstChild); }
  else { say('Four is plenty. Put one back first.'); return; }
  if ($('say').textContent) say('');
  hud(); save();
}
async function submit() {
  if (picked.length !== 4 || busy) return;
  const set = picked.slice().sort().join();
  if (S.tries.some(t => t.slice().sort().join() === set)) { say('You already tried exactly that.'); return; }
  busy = true; S.tries.push(picked.slice());
  const counts = [0, 0, 0, 0]; picked.forEach(id => counts[groupOf(id)]++);
  const hit = counts.indexOf(4);
  const over = hit >= 0 ? S.found === 3 : wrong() >= MAX, close = Math.max(...counts) === 3;
  count('guess', { guess: S.tries.length, right: hit >= 0, one_away: close, group: hit >= 0 ? PZ.groups[hit].name : close ? PZ.groups[counts.indexOf(3)].name : null, picks: picked.slice().sort().join(' '), found: S.found + (hit >= 0 ? 1 : 0), wrong: wrong() });
  if (over) count('finished', { won: hit >= 0, wrong: wrong(), guesses: S.tries.length, found: S.found + (hit >= 0 ? 1 : 0), missed: hit >= 0 ? [] : PZ.groups.filter((g, i) => !S.solved.includes(i)).map(g => g.name) });
  if (hit >= 0) {
    say(pickOne(['Yes. Obviously.', 'Correct, you weirdo.', 'They were hoping you\'d notice.', 'Yep. Family reunion.']));
    const ids = picked.slice(); S.found++;
    if (S.found === 4) Friends.finished(NO, wrong());
    await collect(hit, ids, 'good');
    busy = false; if (S.solved.length === 4) return finish();
  } else {
    if (wrong() >= MAX) Friends.finished(NO, MAX);
    hud(); say(Math.max(...counts) === 3 ? 'So close. One is an impostor.' : pickOne(['No. They\'ve never met.', 'Nope. Awkward.', 'They don\'t like each other.', 'Absolutely not.']));
    save();
    picked.forEach((id, i) => { setMood(tiles[id], 'bad'); move(tiles[id].firstChild, [0, -9, 8, -7, 6, 0].map(x => ({ transform: `translateX(${x}%) rotate(${x}deg)` })), 450, i * 40); });
    await wait(1000);
    if (wrong() >= MAX) { picked = []; for (const g of [0, 1, 2, 3]) if (!S.solved.includes(g)) { say('It was these.'); await collect(g, PZ.groups[g].items, 'idle'); } busy = false; return finish(); }
    busy = false;
  }
  hud(); save();
}
// Tie four drawings together with string, then drop them on the shelf.
async function collect(g, ids, mood) {
  picked = ids.slice(); hud();
  const box = $('board').getBoundingClientRect();
  const order = ids.map(id => { const r = tiles[id].getBoundingClientRect(); return { id, x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }; }).sort((a, b) => a.y - b.y || a.x - b.x);
  order.forEach(o => setMood(tiles[o.id], mood));
  const loops = order.flatMap(o => [[o.x, o.y], [o.x + 9, o.y - 10], [o.x + 2, o.y - 15], [o.x - 6, o.y - 6], [o.x, o.y]]);
  $('string').innerHTML = `<path pathLength="1" d="${Ink.line(loops, g + 40, 3.5)}"/>`;
  move($('string').firstChild, [{ strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDasharray: 1, strokeDashoffset: 0 }], 650);
  if (mood === 'good') order.forEach((o, i) => hop(tiles[o.id].firstChild, 150 + i * 150, 34));
  await wait(1150);
  const from = {}; for (const id of left()) from[id] = tiles[id].getBoundingClientRect();
  $('string').innerHTML = ''; S.solved.push(g); picked = []; layout(); save();
  const land = [];
  document.querySelectorAll(`[data-g="${g}"] .sp`).forEach((el, i) => land.push(fly(el, from[el.dataset.id], i * 70, 26)));
  land.push(move(document.querySelector(`[data-g="${g}"] .cap`), [{ opacity: 0, transform: 'rotate(14deg) scale(1.7)' }, { opacity: 1, transform: 'rotate(var(--r))' }], 220, 420));
  left().forEach((id, i) => land.push(fly(tiles[id], from[id], i * 18, 0)));
  await Promise.all(land); await wait(250);
}
function fly(el, a, delay, spin) {
  const b = el.getBoundingClientRect(), x = a.left - b.left + (a.width - b.width) / 2, y = a.top - b.top + (a.height - b.height) / 2, k = a.width / b.width;
  if (Math.abs(x) + Math.abs(y) < 1) return;
  return move(el, [{ transform: `translate(${x}px,${y}px) scale(${k})` }, { transform: `translate(${x * .3}px,${y * .3 - 14}px) scale(${(k + 1) / 2}) rotate(${spin}deg)`, offset: .6 }, { transform: 'none' }], 480, delay);
}
const rowsOf = () => S.tries.map(t => t.map(id => ['🟨', '🟩', '🟦', '🟪'][PZ.groups[groupOf(id)].level - 1]).join('')).join('\n');
// Solved days in a row, counting back from today (or yesterday, if today is still open).
function streak() { const d = days(); let n = today(), k = 0; if (!(d[n] >= 0)) n--; while (d[n] >= 0) { k++; n--; } return k; }
function finish(quiet) {
  S.over = true; save();
  const w = wrong(), won = S.found === 4;
  if (!quiet && NO === today()) { const d = days(); if (!(NO in d)) { d[NO] = won ? w : -1; store.set('oddday-days', d); } }
  if (!quiet && NO !== today()) { const o = store.get('oddday-old') || {}; if (!(NO in o)) { o[NO] = won ? w : -1; store.set('oddday-old', o); } }
  const k = streak(); $('streak').textContent = NO !== today() ? 'An old one. Doesn\'t count for your streak.' : won ? (k > 1 ? k + ' days in a row.' : 'Day one of your streak.') : 'Your streak starts again tomorrow.';
  $('again').hidden = NO === today(); tick(); Friends.ended();
  $('verdict').textContent = won ? ['Suspiciously good.', 'One slip. Forgiven.', 'Crooked, but there.', 'By a whisker!'][w] : 'The drawings win.';
  sprite('odd', won ? 'good' : 'bad', $('mascot'));
  $('hist').replaceChildren(...S.tries.map(t => { const row = document.createElement('div'); row.append(...t.map(id => { const g = PZ.groups[groupOf(id)], i = document.createElement('i'); i.className = 'l' + g.level; i.textContent = g.mark; return i; })); return row; })); $('hist').setAttribute('aria-label', `${S.tries.length} guesses, ${w} wrong`);
  $('play').hidden = $('how').hidden = $('say').hidden = true; $('end').hidden = false; say('');
  if (!quiet) { hop($('mascot'), 100, 40); if (won) document.querySelectorAll('#done .sp').forEach((el, i) => { hop(el, i * 70, 40); hop(el, 1300 + i * 70, 40); }); }
}
$('go').onclick = submit;
$('drop').onclick = () => { picked = []; say(''); hud(); save(); };
$('mix').onclick = () => {
  if (busy) return;
  const from = {}; left().forEach(id => from[id] = tiles[id].getBoundingClientRect());
  S.order = shuffled(S.order); layout(); save();
  left().forEach((id, i) => fly(tiles[id], from[id], i * 12, 20));
};
$('again').onclick = () => { S = fresh(); S.replay = true; picked = []; save(); start(); enter(); seen(); };
$('copy').onclick = async () => {
  count('result_copied', { won: S.found === 4 });
  const t = `ODD DAY no. ${NO}\n${S.found === 4 ? (wrong() ? wrong() + ' wrong' : 'no mistakes') : 'the drawings won'}\n${rowsOf()}\n${SITE}`;
  try { await navigator.clipboard.writeText(t); $('copy').textContent = 'copied!'; }
  catch { $('copyBox').value = t; $('copyBox').hidden = false; $('copyBox').select(); }
};

// ---- paper ----
function dirt() {
  const c = $('dirt'), w = c.width = innerWidth, h = c.height = innerHeight, x = c.getContext('2d'), r = Ink.rng(8), n = Ink.noise(4);
  x.fillStyle = PAPER; x.fillRect(0, 0, w, h);
  for (let i = 0; i < w * h / 260; i++) { x.fillStyle = r() < .72 ? `rgba(23,19,15,${r() * .13})` : `rgba(255,255,255,${r() * .4})`; x.fillRect(r() * w, r() * h, 1 + r() * 1.4, 1 + r() * 1.4); }
  x.fillStyle = INK;
  for (let i = 0; i < 46; i++) { x.beginPath(); x.arc(r() * w, r() * h, .4 + r() * r() * 1.7, 0, 7); x.fill(); }
  for (let y = 0; y < h; y += 2) x.fillRect(0, y, Math.max(0, 3.5 + n(y / 60) * 4 + r() * 2), 2); // copier shadow on the spine
  x.globalAlpha = .13; x.fillRect(w * .73, 0, 1, h); x.fillRect(w * .73 + 3, h * .3, 1, h * .5);
}

// ---- save & start ----
function save() { store.set(KEY, { S, picked }); }
function start() {
  const over = S.over;
  $('copyBox').hidden = true; $('copy').textContent = 'copy result'; say('');
  $('play').hidden = $('how').hidden = $('say').hidden = over; $('end').hidden = !over; busy = false;
  layout(); if (over) finish(true);
}
const enter = () => left().forEach((id, i) => move(tiles[id].firstChild, [{ transform: `translateY(-${innerHeight}px) rotate(${i % 2 ? 60 : -60}deg)` }, { transform: 'translateY(0) scale(1.15,.75)', offset: .8 }, { transform: 'rotate(var(--r))' }], 520, 60 + i * 45));
// One thing on the page at a time.
function pane(id) { for (const p of ['game', 'shelf', 'friends', 'curtain']) $(p).hidden = p !== id; $('how').hidden = id !== 'game' || S.over; if (id !== 'game') scrollTo(0, 0); }
function open(n) {
  NO = n; PZ = puzzleFor(n); KEY = 'oddday-' + n; S = fresh(); picked = []; busy = false;
  $('no').textContent = 'No. ' + n; $('string').innerHTML = ''; pane('game');
  deal();
  const d = store.get(KEY);
  if (d && d.S && d.S.order?.length === 16 && d.S.order.every(id => tiles[id])) {
    S = d.S; picked = (d.picked || []).filter(id => left().includes(id));
    // closed mid-reveal: finish the reveal
    if (!S.over && (wrong() >= MAX || S.solved.length === 4)) { S.over = true; for (const g of [0, 1, 2, 3]) if (!S.solved.includes(g)) S.solved.push(g); picked = []; }
  }
  start(); Friends.tock();
  if (Friends.waiting()) Friends.curtain(); else if (!S.tries.length) enter();
  seen();
}
// ---- old ones ----
function shelf() {
  const n = today(), d = { ...store.get('oddday-old'), ...days() }, list = [];
  for (let i = n; i >= 1; i--) {
    const b = document.createElement('button'), p = puzzleFor(i), r = d[i];
    b.className = 'old'; b.dataset.no = i;
    b.append(sprite(p.layout[0], r === undefined ? 'idle' : r < 0 ? 'bad' : 'good', undefined, lookOf(p.layout[0], p)));
    const t = document.createElement('span');
    t.textContent = `No. ${i}` + (i === n ? ', today' : ''); const u = document.createElement('small');
    u.textContent = r === undefined ? 'not finished' : r < 0 ? 'they won' : r ? `solved, ${r} wrong` : 'solved clean';
    b.append(t, u); b.onclick = () => open(i); list.push(b);
  }
  $('pile').replaceChildren(...list);
  pane('shelf');
}
$('olds').onclick = () => { if (!busy) $('shelf').hidden ? shelf() : open(NO); };
$('back').onclick = () => open(NO);

// ---- midnight ----
let shown = today();
function tick() {
  const now = new Date(), t = today(), m = Math.max(1, Math.ceil((new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now) / 6e4));
  $('next').textContent = `No. ${t + 1} turns up in ${m >= 60 ? Math.floor(m / 60) + 'h ' : ''}${m % 60}m.`;
  if (t !== shown && !busy) { const wasToday = NO === shown; shown = t; if (wasToday && (S.over || !S.tries.length) && $('friends').hidden) open(t); }
}
setInterval(tick, 15000); document.addEventListener('visibilitychange', () => { tick(); if (document.hidden) { if (S.seen && !S.over) save(); } else seen(); });

sprite('logo', 'idle', $('logo'));
if (innerWidth > 1180) for (const [side, name, m] of [['left', 'odd', 'idle'], ['right', 'gone', 'idle']]) { const s = sprite(name, m); s.classList.add('margin'); s.style[side] = '4vw'; s.setAttribute('aria-hidden', 'true'); document.body.append(s); }
dirt();
let lastW = innerWidth, lastH = innerHeight;
addEventListener('resize', () => { rules(); if (innerWidth !== lastW || Math.abs(innerHeight - lastH) > 120) { lastW = innerWidth; lastH = innerHeight; dirt(); } });
const Game = { sprite, open, today, enter: () => { enter(); seen(); }, say, save, pane, no: () => NO, state: () => S, busy: () => busy };
if (/^#(gang|me)-/.test(location.hash)) { deal(); const d = store.get(KEY); if (d?.S?.order?.every(id => tiles[id])) S = d.S; start(); $('no').textContent = 'No. ' + NO; Friends.init(Game); } else { Friends.init(Game); open(NO); }
tick();
}
