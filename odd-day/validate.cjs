// Proves each board splits into its four groups exactly one way, given every `also` tag,
// and that the month as a whole holds together. Run: node validate.cjs
const fs = require('fs'), { PUZZLES } = require('./puzzles.js');
const art = ['art.js', 'art2.js', 'art3.js'].map(f => fs.readFileSync(__dirname + '/' + f, 'utf8')).join('\n');
const known = new Set([...art.matchAll(/(?:^  |add\(')(\w+)(?:: \{|',)/gm)].map(m => m[1]));
const looks = new Set([...fs.readFileSync(__dirname + '/ink.js', 'utf8').matchAll(/look === '(\w+)'/g)].map(m => m[1]));
const all = p => p.groups.flatMap(g => g.items), seen = new Map();
let bad = 0;
PUZZLES.forEach((p, n) => {
  const ids = all(p), err = [], need = (ok, msg) => ok || err.push(msg);
  need(p.no === n + 1, 'number does not match its place');
  need([1, 2, 3].includes(p.hard), 'hard must be 1, 2 or 3');
  need(ids.length === 16 && new Set(ids).size === 16, 'needs 16 different drawings');
  need([...p.layout].sort().join() === [...ids].sort().join(), 'layout does not match the groups');
  need(p.groups.map(g => g.level).sort().join() === '1,2,3,4', 'levels must be 1 to 4');
  need(p.groups.map(g => g.mark).join('') === '●▲■✚', 'marks');
  for (const x of ids) need(known.has(x), 'no drawing called ' + x);
  for (const g of p.groups) {
    need(g.items.length === 4, g.name + ' is not four');
    need(g.name.length <= 27, 'long name: ' + g.name);
    need(!g.look || looks.has(g.look), 'no look called ' + g.look);
    const k = [...g.items].sort().join();
    need(!seen.has(k), 'same group as No. ' + seen.get(k)); seen.set(k, p.no);
  }
  for (const [k, v] of Object.entries(p.also)) for (const x of v) need(ids.includes(x), `${k}: ${x} is not on the board`);
  if (n > 1) { const again = all(PUZZLES[n - 1]).filter(x => ids.includes(x)); need(!again.length, 'repeats yesterday: ' + again); }
  // every tag with four or more members could be a group
  const tags = {};
  for (const g of p.groups) tags[g.name] = new Set(g.items);
  for (const [k, v] of Object.entries(p.also)) (tags[k] ||= new Set()), v.forEach(x => tags[k].add(x));
  const quads = new Set();
  for (const t of Object.values(tags)) {
    const m = [...t].map(x => ids.indexOf(x));
    for (let a = 0; a < m.length; a++) for (let b = a + 1; b < m.length; b++) for (let c = b + 1; c < m.length; c++) for (let d = c + 1; d < m.length; d++) quads.add(1 << m[a] | 1 << m[b] | 1 << m[c] | 1 << m[d]);
  }
  const Q = [...quads];
  const count = used => { if (used === 65535) return 1; let low = 0; while (used >> low & 1) low++; return Q.reduce((s, q) => q >> low & 1 && !(q & used) ? s + count(used | q) : s, 0); };
  const c = count(0);
  need(c === 1, c + ' valid solutions');
  if (err.length) bad++;
  console.log(`No. ${p.no}: ${err.length ? 'FAIL ' + err.join('; ') : 'ok, one solution'}. Hard ${p.hard}. Decoys: ${Object.entries(tags).filter(([k, v]) => v.size > (p.groups.some(g => g.name === k) ? 4 : 2)).map(([k, v]) => `${k} (${v.size})`).join(', ')}`);
});
process.exit(bad ? 1 : 0);
