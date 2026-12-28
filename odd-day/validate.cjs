// node validate.cjs : proves each puzzle has exactly one way to split into four groups of four.
const { PUZZLES } = require('./puzzles.js');
let bad = 0;
for (const p of PUZZLES) {
  const all = p.groups.flatMap(g => g.items), errs = [];
  if (p.groups.length !== 4 || p.groups.some(g => g.items.length !== 4) || new Set(all).size !== 16) errs.push('not 4 x 4 different drawings');
  if (p.layout.slice().sort().join() !== all.slice().sort().join()) errs.push('layout does not match the groups');
  if (p.groups.map(g => g.level).sort().join() !== '1,2,3,4') errs.push('levels must be 1 to 4, once each');
  const tags = {};
  for (const g of p.groups) tags[g.name] = new Set(g.items);
  for (const [t, xs] of Object.entries(p.also)) for (const x of xs) { if (!all.includes(x)) errs.push(`unknown ${x}`); (tags[t] ??= new Set()).add(x); }
  const pick4 = (a, k = 4) => k ? a.flatMap((x, i) => pick4(a.slice(i + 1), k - 1).map(r => [x, ...r])) : [[]];
  const quads = Object.entries(tags).flatMap(([t, s]) => pick4([...s]).map(q => ({ t, q })));
  const found = new Set();
  (function cover(left, used) {
    if (!left.length) return found.add(used.map(u => u.q.slice().sort().join('+')).sort().join(' | '));
    for (const u of quads) if (u.q.includes(left[0]) && u.q.every(x => left.includes(x)) && !used.some(v => v.t === u.t))
      cover(left.filter(x => !u.q.includes(x)), [...used, u]);
  })(all, []);
  if (found.size !== 1) errs.push(`${found.size} valid solutions`);
  const near = Object.entries(tags).filter(([t, s]) => s.size === 3 || (s.size > 4)).map(([t, s]) => `${t} (${s.size})`);
  console.log(`No. ${p.no}: ${errs.length ? 'FAIL ' + errs.join('; ') : 'ok, one solution'}. Decoys: ${near.join(', ')}`);
  bad += errs.length;
}
process.exit(bad ? 1 : 0);
