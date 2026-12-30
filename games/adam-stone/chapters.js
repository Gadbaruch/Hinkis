// The chapter list. A chapter opens when the player reaches it, and stays open. Loads last.
// Each chapter keeps the state the player had at its start, so earlier choices still count when it is played again.
const CHAPTERS = [null,
  ['London'], ['Cambridge', () => toStudy()], ['The parcel', () => leaveStudy()], ['Judith', () => toMuseum()], ['Prague', () => leaveLondon()], ['Below number 17', () => doorAgain()], ['The archive', () => toArchive()],
  ['The hills'], ['The level crossing'], ['The table by the river']]; // eight to ten start from the end of the one before, see resume()
const CKEY = SAVE + '-chapters', copyOf = o => JSON.parse(JSON.stringify(o));
const book = () => { try { const b = JSON.parse(localStorage.getItem(CKEY)); return b && b.at ? b : { at: {} }; } catch { return { at: {} }; } };
const keep = b => { try { localStorage.setItem(CKEY, JSON.stringify(b)); } catch { } };
function mark(n) { const b = book(), s = copyOf(state()); if (n > 7) s.f.end = n - 1; b.at[n] = s; keep(b); }

// which chapter a save is in, and roughly how far along
function chapterOf(d) {
  const f = d.f || {}, r = d.room; if (f.end) return Math.min(10, f.end + 1); if (f.f10 || r === 'slavia') return 10; if (f.f9 || r === 'crossing' || r === 'cell') return 9; if (['strip', 'village', 'house'].includes(r)) return 8; if (r === 'archive' || f.done) return 7;
  if (r === 'cellar' || f.inside || f.out) return 6; if (['square', 'lane', 'cemetery'].includes(r)) return 5; if (r === 'office' || f.ticket) return 4; if (f.notebook && r !== 'study') return 3; return r === 'study' ? 2 : 1;
}
const rank = d => chapterOf(d) * 1000 + Object.keys(d.f || {}).length;

// saves from before there was a chapter list: rebuild the start of each chapter already played from what the save remembers
const KNOWN = { 2: 'notes lookd brushed care gotPkg called toldPell frog', 3: 'notebook found tape', 4: 'untied seal under', 5: 'jud thumb offer clip visa askedJ ticket gift packed', 6: 'map17 told0 metR metC told wall lane cem lantern asked wantFire signs q17 qdad qdoor qread qtale qwall refused known year blessed wish lit', 7: 'inside sealed cellarOpen toe night toeTold done', 8: 'deal p13 ears free forty rang', 9: 'line found8 arrived told8 inside8 mouth promised knock8 copied nq', 10: 'dawn caught9 f9 gave lies mug night9' };
const PLACE = { 2: ['studio', 'package'], 3: ['study', 'package notebook', 'door'], 4: ['studio', 'notebook photo seal page'], 5: ['studio', 'notebook photo seal page ticket'], 6: ['lane', 'notebook photo seal page lantern'], 7: ['lane', 'notebook photo lantern page toe'], 8: ['archive', 'notebook photo lantern page passport', 'captain'], 9: ['village', 'notebook photo lantern page passport'], 10: ['cell', 'notebook photo lantern page passport', 'celldoor'] };
function rebuild(d) {
  const b = book(), top = chapterOf(d); let known = [];
  for (let n = 2; n <= 10; n++) {
    known = known.concat(KNOWN[n].split(' ')); if (n > top) break; if (b.at[n]) continue;
    const f = {}, [room, bag, dir] = PLACE[n]; for (const k of known) if (d.f[k] !== undefined) f[k] = copyOf(d.f[k]); f.notes = f.notes || []; if (n > 2) f.found = [...LOST, ...(n > 7 ? ABSENT : [])].map(l => l[0]); if (dir) f.dir = dir; if (n === 6) f.lit = 1; else delete f.lit; if (n > 7) f.end = n - 1;
    b.at[n] = { room, f, inv: [...bag.split(' '), ...(n === 5 && f.gift ? [f.gift] : [])], x: 187, y: 186 };
  }
  keep(b);
}
// going back never costs anything: the furthest save is put aside first
function putAside() { const b = book(), s = load(); if (s && s.f && (!b.far || rank(s) > rank(b.far))) { b.far = s; keep(b); } }
function tidy() { const s = load(), b = book(); if (s && s.f) rebuild(s); const c = book(); if (s && s.f && c.far && rank(s) >= rank(c.far)) { delete c.far; keep(c); } $('bChap').hidden = !s && !Object.keys(b.at).length; }

function openChapter(n) { // n is a number, or 'far' for the place put aside
  $('chap').close(); if ($('notes').open) $('notes').close();
  if (S.room !== 'title' || G.busy) { try { sessionStorage.setItem('adam-chapter', n); } catch { return; } location.reload(); return; } // a running scene can’t be stopped halfway, so start afresh
  if (n === 'far') { const b = book(), d = b.far; if (!d) return; delete b.far; keep(b); resume(d); save(); return; }
  if (n === 'mine') { const m = book().mine; if (!m) return; keep({ at: m.at, ...(m.far ? { far: m.far } : {}) }); resume(m.save); save(); return; }
  putAside(); if (n === 1) return newGame(); const d = book().at[n]; if (!d) return; const old = load(); d.f.notes = [...new Set([...(d.f.notes || []), ...(old?.f?.notes || [])])]; // what Adam has learnt stays in the notebook
  const go = CHAPTERS[n][1]; resume(d); if (go) { G.fade = G.fadeTo = n === 7 ? 1 : 0; script(go); }
}
function openChapters() {
  tidy(); const b = book(), s = load(), box = $('chapList'), now = s ? chapterOf(s) : 0; box.replaceChildren();
  const row = (label, note, click) => { const e = document.createElement('button'), t = document.createElement('span'), m = document.createElement('small'); t.textContent = label; m.textContent = note; e.append(t, m); e.disabled = !click; if (click) e.onclick = ev => { ev.stopPropagation(); click(); }; box.append(e); };
  if (b.mine) row('Back to my own game', `Chapter ${chapterOf(b.mine.save)}`, () => openChapter('mine'));
  if (b.far) row('Back to where you had got to', `Chapter ${chapterOf(b.far)}`, () => openChapter('far'));
  for (let n = 1; n < CHAPTERS.length; n++) { const open = n === 1 || b.at[n]; row(`${n}. ${open ? CHAPTERS[n][0] : 'Not reached yet'}`, !open ? 'Locked' : n === now ? 'You are here' : '', open && (() => openChapter(n))); }
  if ($('notes').open) $('notes').close(); $('chap').showModal(); box.scrollTop = 0;
}
$('bChap').onclick = e => { e.stopPropagation(); if (!G.busy) openChapters(); }; $('bChap2').onclick = openChapters; $('bChapClose').onclick = () => $('chap').close();
function chapterAfterReload() { let n; try { n = sessionStorage.getItem('adam-chapter'); sessionStorage.removeItem('adam-chapter'); } catch { } if (n) openChapter(isNaN(n) ? n : +n); return !!n; }

// for the author: every chapter open, whatever has been played. The real game is put aside untouched, and comes back whole.
const FULL = { room: 'slavia', inv: [], f: { ...Object.fromEntries(Object.values(KNOWN).join(' ').split(' ').map(k => [k, 1])), notes: [], care: 5, toldPell: 0, frog: 0, askedJ: 'none', signs: ['a', 'b', 'c'], gift: 'scotch', told0: 'business', told: 'truth', wish: 'father', toeTold: 'truth', forty: 'forty', nq: [], caught9: 2, gave: ['Doctor Stone'], lies: 0, f10: 1 } };
function openAll() {
  if (S.room !== 'title' || G.busy || $('chap').open) return; tidy(); const b = book(), s = load(); if (s && s.f && !b.mine) { b.mine = { save: s, at: copyOf(b.at), far: b.far }; delete b.far; keep(b); }
  rebuild(FULL); sfx.latch(); openChapters();
}
let typed = '', taps = [];
addEventListener('keydown', e => { if (S.room !== 'title' || e.repeat || !/^Key/.test(e.code)) return; typed = (typed + e.code[3]).slice(-4); if (typed === [70, 82, 79, 71].map(c => String.fromCharCode(c)).join('')) { typed = ''; openAll(); } });
document.querySelector('.beta').addEventListener('click', () => { const t = Date.now(); taps = taps.filter(x => t - x < 4000); taps.push(t); if (taps.length > 6) { taps = []; openAll(); } });
