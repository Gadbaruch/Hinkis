// Chapter nine: the level crossing, the colonel's questions and a night of knocking. Loaded after village.js.
Object.assign(WHO, { colonel: ['The colonel', '#c8c4b4'], policeman: ['The policeman', '#a8b890'] });
Object.assign(VOICE, { colonel: 84, policeman: 118 });
Object.assign(TINT, { crossing: '#98a4bc' });
Object.assign(NOTES, {
  papers: ['A person with no card', 'History', 'In Communist Czechoslovakia everyone had to have an identity card from the age of fifteen, and carry it. The land along the Austrian border was a zone of its own, closed for decades to anybody without a permit. Natan has neither.'],
  p6: ['Cells for rent', 'History', 'The building in Bartolomějská Street was a convent until the state took it in 1950. Its rooms became holding cells, and Václav Havel was among the people held there. The nuns got it back after 1989 and let some of the rooms to tourists. For a while you could book Havel’s.'],
  endings: ['Which ending is true?', 'Books', 'Dickens first ended Great Expectations with Pip and Estella meeting by chance and parting for good. His friend Bulwer-Lytton asked for something kinder, and Dickens rewrote it. Readers learned of the first ending only after he died, from John Forster’s biography.']
});

sfx.pipe = () => { A.tone(392, .5, 'triangle', .16, 0, 0, 1); A.tone(1046, .22, 'sine', .07); A.hiss(.02, 2400, .2); };
sfx.train = () => { A.hiss(6.4, 190, 1, 0, .6, 130, 2.6); A.tone(46, 6, 'sawtooth', .16, 0, 40); for (const n of [349, 440]) A.note('reed', n, .5, .2, 1.3); for (let i = 0; i < 16; i++) { const v = Math.sin((i + 1) / 17 * Math.PI); for (const [k, f] of [[0, 420], [.12, 380]]) { A.hiss(.07, f, 1.1 * v, i * .36 + k); A.tone(72, .09, 'sine', .4 * v, i * .36 + k, 48); } } };
sfx.cough = () => { for (const t of [0, .3, .55]) A.hiss(.12, 620, .3, t, 2); };

// ---- what was in the lining ------------------------------------------------------------
PIC.copy = () => cached('piccopy' + (f.copied ? 1 : 0), () => {
  const g = mk(); g.drawImage(darkTable(), 0, 0); P(g, 'rgba(0,0,0,.6)', 88, 26, 306, 18, 316, 196, 96, 204); P(g, '#b9ab84', 84, 20, 300, 12, 308, 188, 90, 196);
  for (let i = 0; i < 700; i++) { const x = 90 + _h(i, 1) * 208, y = 20 + _h(i, 2) * 168; R(g, _h(i, 3) > .5 ? '#c8bb95' : '#a59872', x, y, 2, 1); }
  if (f.copied) for (let y = 40; y < 188; y += 12) L(g, '#93a0a0', 88, y, 304, y - 7); else { L(g, '#8f8260', 194, 16, 200, 191, 2); L(g, '#8f8260', 86, 106, 304, 98, 2); } // a notebook page, or a sheet folded in four
  [['מזרח', 3], ['צפון', 5], ['מטה', 2]].forEach(([w, n], i) => { const y = 54 + i * 50; heb(g, w, 246, y, 26, f.copied ? '#1f2a44' : '#2c1a14'); for (let k = 0; k < n; k++) L(g, f.copied ? '#1f2a44' : '#2c1a14', 176 - k * 15, y - 13, 175 - k * 15, y + 11, 2); });
  if (!f.copied) { heb(g, 'לאדם', 120, 182, 12, '#6b2a28'); } return g.canvas; });

// ---- the colonel's questions -------------------------------------------------------------
const PROOF = {
  ticket: { x: 100, y: 52, w: 74, h: 34, text: 'My train ticket. Prague to Mikulov, one way, bought at the counter yesterday morning. Nobody gets lost on a single.' },
  shoes: { x: 60, y: 128, w: 80, h: 46, text: 'My shoes, and one of his boots. The same white mud on both, still wet, and the same straw.' },
  paper: { x: 196, y: 100, w: 60, h: 46, text: 'The three words, and next to them a typed sheet. Somebody has already translated them, correctly.' },
  button: { x: 178, y: 168, w: 24, h: 24, text: 'A button from his waistcoat. It’s goat horn, cut with a knife. You can’t buy one like it. That’s what is wrong with it.' },
  form: { x: 226, y: 34, w: 64, h: 40, text: 'The register for my father’s file. Page forty, signed out and signed in again. By hand, with the hour.' }
};
const ASKS = [
  { q: 'You were in the frontier zone, Doctor, without a permit. Why?', a: [['I’m a tourist. I got lost.', 0, 'ticket', 'On a single ticket, bought by name of the town? No.'], ['My father was born in Mikulov.', 1, 0, 'Stein. Yes. That is in the file, now that we have looked properly. A son may be sentimental.'], ['The museum sent me.', 2, 'Judith', 'Which museum? Ah. A Miss Judith. Thank you. We shall ask her.']], h: ['A true thing he already knows costs nobody anything.', 'My father is in his file. So is where he came from.'] },
  { q: 'And the boy?', a: [['He was showing me the road.', 1, 0, 'A guide. That is almost a crime, but it is a small one.'], ['I’ve never seen him before.', 0, 'shoes', 'Then you have stepped by chance in the same mud, and slept by chance in the same straw.'], ['He’s from a village near there.', 2, 'A village', 'Near there. There is none near there. I shall have somebody look again.']], h: ['Look at the shoes. I can’t say we never met.', 'The least I can say, and still be believed, is that he showed me the road.'] },
  { q: 'These three words. What are they?', a: [['A shopping list.', 0, 'paper', 'East, five of north, and two of down. What do you cook, Doctor?'], ['An old man under the ghetto could tell you.', 2, 'The Keeper', 'Could he? Then we shall go down and be told.'], ['East, north, down. I don’t know from where.', 1, 0, 'I believe you. It is a great pity for both of us.']], h: ['He’s had it translated. It’s lying next to the paper.', 'He can read the words. What he can’t read is where they start, and neither can I.'] },
  { q: 'He has no card. No school, no doctor, no birth. We telephoned every office. Who is hiding him?', a: [['Nobody. He ran away from home.', 0, 'button', 'From which? Somebody carved him a button. Nobody has reported him gone.'], ['His family. They’re only frightened.', 2, 'A family', 'A family. So there are several of them.'], ['I don’t know. He never told me his name.', 1, 0, 'He has not told us either. He asked my sergeant what a card was.']], h: ['Somebody made that button for him. If I say he has nobody, he’ll see it’s a lie.', 'If I say “family”, there are more of them to find. I can only say I don’t know.'] },
  { q: 'Last. Somebody in this building showed you page forty.', a: [['The captain did.', 2, 'The captain', 'He heard you, you know. He is standing just there.'], ['Nobody. I stole a look.', 0, 'form', 'It is signed out, and signed in. Thieves do not sign.'], ['I asked for it. And I saw what none of you had seen.', 2, 'Doctor Stone', 'Did you. Then you are not a witness, Doctor. You are a tool, and I have been looking for one.']], h: ['There’s a signature on that register. I can’t say it was theft.', 'There’s no clean answer. It’s the captain, or it’s me.'] }
];
const asked = (q, opts) => { const r = choose(opts), p = document.createElement('p'); p.textContent = q; p.style.cssText = 'order:-1;margin:0 0 6px;padding:0 10px;color:#c8c4b4'; $('choices').append(p); $('choices').style.cssText = 'flex-direction:column'; return r.finally(() => $('choices').style.cssText = ''); }; // his question stays above the answers
function questions() {
  let n = 0, pad = [], caught = 0, look = null, hot = 0, live = 1, answer = null, seen = new Set();
  const v = {
    hint: 'He checks every answer against what is lying on the desk. Look at the things first, then answer. Whatever name you give him, he writes down.', kh: 'Keys: numbers answer.', cursor: 'pointer', get n() { return n; }, pad: () => pad, caught: () => caught,
    down(x, y) { const id = Object.keys(PROOF).find(k => { const p = PROOF[k]; return x > p.x - 8 && x < p.x + p.w + 8 && y > p.y - 8 && y < p.y + p.h + 8; }); if (id) { look = id; seen.add(id); A.hiss(.05, 1500, .3); tip(PROOF[id].text); } }, key(k) { const ids = Object.keys(PROOF), d = { left: -1, right: 1 }[k]; if (d) { look = ids[(ids.indexOf(look) + d + ids.length * 2) % ids.length]; tip(PROOF[look].text); return true; } },
    draw(g, t) {
      g.drawImage(darkTable(), 0, 0); const k = 1 + hot * .25; for (const q of [150, 110, 70]) C(g, `rgba(255,222,150,${.035 * k})`, 190, 90, q, q * .7);
      const S1 = (c, ...p) => { P(g, 'rgba(0,0,0,.5)', ...p.map((q, i) => q + (i % 2 ? 3 : 3))); P(g, c, ...p); };
      S1('#a89a72', 100, 56, 172, 50, 175, 82, 103, 88); type(g, 'PRAHA', 108, 66, 11, '#4a2f22'); type(g, 'MIKULOV', 108, 78, 11, '#4a2f22'); C(g, '#17110d', 166, 66, 3);
      for (const [x, y, c, d, hi] of [[58, 124, '#6a4630', '#875d40', 0], [98, 132, '#4a4540', '#6a635a', 1]]) { // his shoe, and the boy's boot
        P(g, 'rgba(0,0,0,.6)', x + 1, y + 37, x + 48, y + 38, x + 46, y + 44, x + 4, y + 43); const T = hi ? y - 8 : y + 6; P(g, '#120c09', x - 1, T - 1, x + 18, T - 1, x + 21, y + 17, x + 42, y + 24, x + 46, y + 37, x - 1, y + 37); P(g, c, x, T, x + 17, T, x + 20, y + 18, x + 41, y + 25, x + 44, y + 33, x, y + 33); P(g, d, x + 2, T + 2, x + 9, T + 2, x + 11, y + 19, x + 34, y + 25, x + 20, y + 26, x + 3, y + 24); R(g, '#120c09', x + 2, T, 13, 2);
        for (let i = 0; i < 4; i++) L(g, '#cbbf9c', x + 12 + i * 4, y + 13 + i * 3, x + 18 + i * 4, y + 11 + i * 3); R(g, '#1a1411', x, y + 33, 45, 4); for (let i = 0; i < 60; i++) R(g, _h(i, x) > .4 ? '#d6d1bd' : '#a49d88', x + _h(i, 2) * 43, y + 27 + _h(i, 7) * 10, 2, 1); L(g, '#d9b95e', x + 26, y + 33, x + 40, y + 27); }
      S1('#b9ab84', 198, 104, 230, 100, 234, 140, 201, 144); for (let i = 0; i < 3; i++) { R(g, '#2c1a14', 216, 108 + i * 10, 12, 4); for (let q = 0; q < [3, 5, 2][i]; q++) R(g, '#2c1a14', 212 - q * 2, 108 + i * 10, 1, 5); } S1('#c8c4b2', 236, 102, 256, 104, 253, 142, 233, 139); for (let i = 0; i < 6; i++) R(g, '#55524a', 238, 108 + i * 5, 8 + _h(i, 9) * 6, 1);
      C(g, 'rgba(0,0,0,.5)', 192, 182, 9, 7); C(g, '#6b5836', 190, 179, 9, 8); C(g, '#a58c5a', 189, 178, 7, 6); C(g, '#c4ad78', 187, 176, 3, 2); for (const [x, y] of [[187, 178], [192, 178], [187, 182], [192, 181]]) R(g, '#1d150e', x, y, 2, 2);
      S1('#b6b19c', 228, 38, 286, 32, 291, 68, 232, 74); for (let i = 0; i < 5; i++) L(g, '#77725f', 234, 44 + i * 6, 284, 39 + i * 6); R(g, '#2b3a63', 262, 56, 5, 1); L(g, '#2b3a63', 262, 60, 268, 53); L(g, '#2b3a63', 268, 53, 270, 61); L(g, '#2b3a63', 270, 61, 278, 55);
      S1('#d4ccb0', 302, 70, 372, 76, 366, 190, 296, 184); for (let i = 0; i < 7; i++) L(g, '#b0a88e', 304, 90 + i * 14, 366, 95 + i * 14); if (!pad.length) type(g, '. . .', 312, 90, 12, '#8d866f'); pad.forEach((w, i) => type(g, w, 304, 91 + i * 15, w.length > 8 ? 9 : 12, '#1d2747')); L(g, '#1a1a22', 330, 196, 372, 178, 3); L(g, '#c9a45c', 330, 196, 334, 194, 2);
      if (look) { const p = PROOF[look]; if (Math.sin(t * 5) > -.4) for (const [a, b] of [[p.x - 4, p.y - 4], [p.x + p.w + 4, p.y - 4], [p.x - 4, p.y + p.h + 4], [p.x + p.w + 4, p.y + p.h + 4]]) R(g, '#ffdb7a', a - 1, b - 1, 3, 3); }
      for (let i = 0; i < 5; i++) R(g, i < n ? '#8d8a78' : i === n ? '#c9a45c' : '#3a2c22', 148 + i * 18, 206, 14, 4);
    }
  };
  v.solve = () => { v.auto = 1; $('choices').querySelector('button')?.click(); };
  const run = async () => {
    await wait(300); await say('colonel', 'I am told you read things very well, Doctor. So. Everything I know is on this desk. I hide nothing.'); await say('adam', 'He’ll check whatever I say against those things. I’d better look at each of them before I answer.');
    for (; n < ASKS.length; n++) {
      const Q = ASKS[n]; let left = [...Q.a], hn = 0; await say('colonel', Q.q);
      for (;;) {
        tip('', Q.q); const best = () => Q.a.findIndex((a, i) => n === 4 ? i === 2 : a[1] === 1); let c = v.auto ? best() : await asked(Q.q, [...left.map(a => [a[0], Q.a.indexOf(a)]), ['(Think first.)', -1]]); if (v.auto) c = best();
        if (c < 0) { await say('adam', hn++ ? Q.h[1] : Q.h[0]); continue; }
        const [line, kind, what, back] = Q.a[c]; await say('adam', line);
        if (kind === 0) { look = what; caught++; hot = Math.min(3, hot + 1); sfx.snap(); await say('colonel', back); left = left.filter(a => a !== Q.a[c]); await say('tell', caught === 1 ? 'He turns the lamp a little towards Adam. He doesn’t seem annoyed.' : 'The lamp comes a little closer.'); continue; }
        if (kind === 2) { pad.push(what); sfx.brush(); } await say('colonel', back); break;
      }
    }
    await wait(500); v.end({ gave: pad, caught });
  };
  const e = runView(v); run(); return e;
}

// ---- the night: the same code, with no table and a guard in the corridor -----------------
const NIGHT = [
  { who: 1, word: 'מי', say: ['Mem, yod. Mi. “Who?”'], sub: 'Mem is 40, yod is 10.' }, { who: 0, word: 'אדם', ask: 'My name. Aleph, dalet, mem.', say: ['Adam.'], sub: 'Aleph 1, dalet 4, mem 40.' },
  { who: 1, word: 'פחד', say: ['Pe, chet, dalet. Pachad.', '“Fear.” He’s telling me he’s afraid.'], sub: 'Pe is 80, chet is 8, dalet is 4.' }, { who: 0, word: 'גם', ask: 'Gimel, mem. Gam: “also”. So am I.', say: ['So am I.'], sub: 'Gimel 3, mem 40.' },
  { who: 1, word: 'ים', say: ['Yod, mem. Yam.', '“Sea.” He wants me to tell him about the sea.'], sub: 'Yod is 10, mem is 40.' }];
const times = n => ['', 'once', 'twice', 'three times', 'four times', 'five times', 'six times', 'seven times', 'eight times', 'nine times'][n];
const worth = c => VAL[ALEF.indexOf({ ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ', ך: 'כ' }[c] || c)];
function nightTalk() {
  let r = 0, got = 0, marks = [], mine = [0, 0], idle = 0, busy = 1, sel = 0, run = 0, flash = null, bangs = 0, wrong = 0, fin = 0, t00 = G.t, cool = 0, steps = 0;
  const CY = 17, near = () => { const q = (G.t - t00) % CY; return q > 11.5 && q < 15.5 ? (q - 11.5) / 4 : 0; }, tens = () => sfx.pipe(), ones = () => sfx.tap(), cellAt = i => [W - 28 - (i % 11) * 33, 119 + (i / 11 | 0) * 41], cur = () => NIGHT[r].word[got], same = (a, b) => worth(a) === worth(b);
  const play = async () => { const id = ++run, c = worth(cur()); busy = 1; marks = []; await wait(500); const hitOne = async (b, ms) => { while (near() && id === run && !v.gone) await wait(60); if (id !== run || v.gone) return 0; marks.push([b, G.t]); b ? tens() : ones(); await wait(ms); return 1; }; for (let i = 0; i < (c / 10 | 0); i++) if (!await hitOne(1, 430)) return; for (let i = 0; i < c % 10; i++) if (!await hitOne(0, 300)) return; if (id === run) busy = 0; };
  const begin = async () => { got = 0; marks = []; mine = [0, 0]; idle = 0; if (NIGHT[r].who) { if (r) tip('He’s knocking again. Listen, and count.', 'A new word. Big marks are ten, small ones are one. Choose the letter with that number. Tap the wall to hear it again.'); play(); } else { run++; busy = 0; tip(NIGHT[r].ask, NIGHT[r].ask + ' Fill in the marks: big ones are knocks on the pipe, small ones are taps on the wall. When feet pass in the light under the door, wait.'); } };
  const nextRound = async () => { busy = 1; run++; idle = 0; fin = r === NIGHT.length - 1 ? 1 : 0; for (const s of NIGHT[r].say) { tip(s); await wait(2300); if (v.gone) return; } if (fin) { v.gone = 1; return v.end({ bangs, wrong }); } r++; begin(); };
  const pick = async i => { if (!NIGHT[r].who || fin || got >= NIGHT[r].word.length) return; sel = i; if (worth(cur()) !== VAL[i]) { wrong++; flash = [i, G.t, 0]; sfx.tap(); tip(`No. That letter is ${VAL[i]}. I’ll listen again and count: big is ten, small is one.`); run++; await wait(900); if (!v.gone) play(); return; } flash = [i, G.t, 1]; got++; sfx.get(); if (got === NIGHT[r].word.length) return nextRound(); tip(['Yes. And the next letter.', 'That’s it. One more.'][Math.min(1, got - 1)]); play(); };
  const need = () => { const w = worth(cur()); return [w % 10, w / 10 | 0]; }, big = () => need()[1] > 0; // in these two words every letter is all pipe or all wall
  const hit = b => {
    if (NIGHT[r].who || busy || fin || idle || cool > G.t) return; b ? tens() : ones(); marks.push([b, G.t]);
    if (near()) { bangs++; cool = G.t + 2.5; mine = [0, 0]; marks = []; G.shake = .3; sfx.knock(); return tip('“Ticho!” Quiet. He was right outside. I’ll start that letter again when the shadow’s gone.', 'Don’t knock while there’s a shadow in the light under the door. Start this letter again.'); }
    if (!!b !== big()) { wrong++; marks.pop(); return tip('', big() ? 'Big marks: that’s the pipe, on the left.' : 'Small marks: that’s the wall, on the right.'); }
    const k = b ? 1 : 0, w = need()[k]; mine[k]++; if (mine[k] < w) return tip('', `${mine[k]} of ${w}. Keep going.`); idle = G.t + .9; tip('', 'That’s the letter.');
  };
  const commit = async () => { mine = [0, 0]; idle = 0; marks = []; got++; sfx.get(); if (got === NIGHT[r].word.length) return nextRound(); tip(['One down.', 'And the next.'][Math.min(1, got - 1)], big() ? 'The next letter: big marks, so the pipe.' : 'The next letter: small marks, so the wall.'); };
  const v = {
    hint: 'The same knocking. I’ve scratched the letters and their numbers into the plaster. A big mark is ten, a small one is one. Add them up and choose that number. Tap the wall to hear it again.', kh: 'Keys: arrows choose, E picks, R listens again. To answer: left arrow is the pipe, right arrow is the wall.', cellAt, near, get r() { return r; }, get got() { return got; }, get busy() { return busy; }, night: 1, bangs: () => bangs,
    stage: () => r * 5 + got, hints: () => NIGHT[r].who ? ['Big marks are ten, small marks are one.', 'Add them up. Then find that number under a letter.', `This one adds up to ${worth(cur())}. Choose the letter with ${worth(cur())} under it.`] : ['Now I’m the one who knocks. Each empty mark is one knock.', 'Big marks are the pipe, on the left. Small ones are the wall, on the right. If I see feet in the light under the door, I wait.', `This letter: ${big() ? 'the pipe' : 'the wall'}, ${times(Math.max(...need()))}.`],
    key(k) { if (!NIGHT[r].who) { if (k === 'left' || k === 'right') { hit(k === 'left' ? 1 : 0); return true; } return k === 'act'; } const D = { left: 1, right: -1, up: -11, down: 11 }[k]; if (D) { const n = sel + D; if (n >= 0 && n < 22) sel = n; return true; } if (k === 'act') { pick(sel); return true; } if (k === 'r' || k === 'R') { play(); return true; } },
    down(x, y) { if (fin) return; if (NIGHT[r].who) { if (y > 102) { const i = ALEF.findIndex((_, i) => { const [a, b] = cellAt(i); return Math.abs(x - a) < 17 && Math.abs(y - b - 4) < 21; }); if (i >= 0) pick(i); } else if (got < NIGHT[r].word.length) play(); } else if (y < 196) hit(x < 130 ? 1 : 0); },
    draw(g, t) {
      const q = near(); if (q && t > steps) { steps = t + .6; A.hiss(.05, 420, .35); } if (idle && t > idle && !busy) commit();
      g.drawImage(cached('cellwall', () => { const c = mk(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const m = Math.max(0, 1 - Math.hypot((x - 260) / 230, (y - 40) / 130)), n = fbm(x / 34, y / 26) * .6 + fbm(x / 5 + 40, y / 5) * .3 + m * .45 + BAYER[(y & 3) * 4 + (x & 3)] * .12; R(c, n > .86 ? '#4a5560' : n > .7 ? '#3a434d' : n > .54 ? '#2b323b' : n > .4 ? '#20252d' : '#171a21', x, y, 1, 1); } for (let i = 0; i < 9; i++) { let x = 150 + _h(i, 1) * 220, y = _h(i, 2) * 90; for (let k = 0; k < 16; k++) { const x2 = x + (_h(i, k + 5) - .5) * 7, y2 = y + 3; L(c, '#14171d', x, y, x2, y2); x = x2; y = y2; } } for (let x = 78; x < 104; x++) R(c, x < 80 || x > 101 ? '#08090c' : x < 84 ? '#1a1c22' : x < 88 ? '#5a626c' : x < 92 ? '#3a4048' : '#22262d', x, 0, 1, 200); for (const y of [30, 86]) { R(c, '#08090c', 74, y - 1, 34, 9); R(c, '#4a515a', 75, y, 32, 3); R(c, '#2a2e35', 75, y + 3, 32, 4); } return c.canvas; }), 0, 0);
      R(g, '#0a0a0d', 0, 197, W, 19); R(g, '#c9a24a', 0, 204, W, 3); R(g, '#7d6330', 0, 207, W, 2); if (q) { const x = q * (W + 140) - 100; R(g, '#0a0a0d', x, 203, 34, 6); R(g, '#0a0a0d', x + 46, 203, 34, 6); }
      let a = 0, b = 0; marks.forEach(([k, t0]) => { const age = t - t0, x = k ? 22 + (a % 4) * 14 : 160 + (b % 5) * 26, y = k ? 30 + (a / 4 | 0) * 22 : 42 + (b / 5 | 0) * 24; k ? a++ : b++; if (age < .5) for (let i = 0; i < 26; i++) R(g, k ? '#ffdb7a' : '#a8c0d8', x + Math.cos(i / 26 * 6.283) * (4 + age * 34), y + Math.sin(i / 26 * 6.283) * (4 + age * 26), 1, 1); C(g, k ? '#eab043' : '#c8dad6', x, y, k ? 4 : 2); });
      const N = NIGHT[r]; [...N.word].forEach((c, i) => { const x = 360 - i * 28, h = 24; R(g, !N.who && i === got ? '#ffdb7a' : '#08090d', x - 12, 5, 25, h + 2); R(g, i < got ? '#5e4a28' : '#262a34', x - 11, 6, 23, h); if (i < got || !N.who) heb(g, c, x, 18, 18, i < got ? '#ffe9a8' : i === got ? '#c8dad6' : '#6d7686'); });
      if (N.who) { knockKey(g, 250, 84); R(g, 'rgba(6,7,11,.8)', 0, 101, W, 86); ALEF.forEach((c, i) => { const [x, y] = cellAt(i), F = flash && flash[0] === i && t - flash[1] < .9, on = G.kb && sel === i; R(g, F ? (flash[2] ? '#8fbf6a' : '#8c2f2f') : on ? '#ffdb7a' : '#14161c', x - 15, y - 15, 31, 38); R(g, '#8f8a78', x - 14, y - 14, 29, 36); heb(g, c, x, y - 3, 17, '#15120f'); num(g, VAL[i], x, y + 12, '#5e1c1c'); }); } else { type(g, 'pipe', 76, 150, 15, '#d9c08c'); type(g, 'wall', 236, 150, 15, '#d9c08c'); if (q) type(g, 'He’s outside. Wait.', 150, 184, 14, '#ff9a6a');
        if (got < N.word.length) { const B = big() ? 1 : 0, w = need()[B], x0 = 262 - w * 13; R(g, '#08090d', x0 - 6, 84, w * 26 + 12, 36); R(g, '#262a34', x0 - 5, 85, w * 26 + 10, 34); for (let k = 0; k < w; k++) { const X = x0 + 13 + k * 26, full = k < mine[B], z = B ? 8 : 4; C(g, full ? (B ? '#eab043' : '#c8dad6') : '#6d7686', X, 102, z); if (!full) C(g, '#262a34', X, 102, z - 2); } } }
    }
  };
  v.solve = async () => { if (v.gone || fin) return; fin = 1; busy = 1; run++; for (const N of NIGHT) { tip(`${N.who ? 'He knocks: ' : 'I knock: '}${N.say.join(' ')}`); await wait(2400); if (v.gone) return; } v.gone = 1; v.end({ bangs, wrong }); };
  const e = runView(v); begin(); return e;
}

// ---- rooms ----------------------------------------------------------------------------------
ROOMS.crossing = { walk: [24, 186, 360, 206], outfit: 'coat', step: 'leaf', bg: () => cached('crossing', () => { const g = mk(); if (ART.r_crossing.width) g.drawImage(ART.r_crossing, 0, 0); return g.canvas; }),
  anim(g, t) {
    if (S.lamps) { const k = Math.min(1, (t - S.lamps) / .8); for (const x of [206, 238]) { for (const r of [34, 22, 12]) C(g, `rgba(255,236,190,${.1 * k})`, x, 108, r * k); C(g, '#fff6da', x, 108, 3); P(g, `rgba(255,236,190,${.05 * k})`, x - 3, 110, x + 3, 110, x + 60, 200, x - 60, 200); } P(g, '#0a0c10', 194, 100, 201, 88, 243, 88, 250, 100, 252, 116, 192, 116); R(g, '#3d4a58', 204, 90, 37, 8); C(g, '#fff6da', 203, 107, 4); C(g, '#fff6da', 241, 107, 4); }
    if (S.train != null) { const x0 = W + 60 - S.train * 1900; for (let i = 0; i < 9; i++) { const x = x0 + i * 150 | 0; if (x > W || x < -150) continue; R(g, '#0b0d10', x, 62, 146, 52); R(g, i ? '#26352c' : '#4a2622', x + 1, 64, 144, 44); R(g, i ? '#3a4d40' : '#6d3a33', x + 1, 64, 144, 3); R(g, '#8d8a6a', x + 1, 98, 144, 2); for (let q = 0; q < (i ? 8 : 2); q++) { const wx = x + (i ? 8 + q * 17 : 8 + q * 120), lit = !i || _h(i, q) > .22; R(g, '#0b0d10', wx - 1, 72, 14, 18); R(g, lit ? '#e8bd62' : '#2b3238', wx, 73, 12, 16); if (lit) { R(g, '#fbe2a0', wx, 73, 12, 5); if (i && _h(q, i) > .55) { C(g, '#241811', wx + 6, 84, 3); R(g, '#241811', wx + 2, 86, 8, 3); } } } for (const q of [16, 34, 108, 126]) { C(g, '#050608', x + q, 113, 6); C(g, '#33383d', x + q, 113, 2); } } for (let i = 0; i < 40; i++) R(g, 'rgba(232,189,98,.12)', _h(i, t * 20 | 0) * W, 120 + _h(i, 4) * 40, 16, 1); }
  } };
ROOMS.cell = {}; Object.assign(ROOMS.cell, ROOMS.study);
Object.assign(THING, { bunk() { }, celldoor(g, t) { if (f.mug) prop(g, 'shelfbare', 49, 113); const q = t % 17; if (q > 11.5 && q < 15.5) { const x = 146 + (q - 11.5) / 4 * 92; R(g, '#0a0a0a', x - 6, 174, 7, 5); R(g, '#0a0a0a', x + 5, 174, 7, 5); } } });
CAST.crossing = () => f.caught9 ? [{ kind: 'policeman', x: 262, y: 190, face: -1, phase: 0 }, ...(f.caught9 === 1 ? [{ kind: 'natan', x: 168, y: 192, face: 1, phase: 0 }] : [])] : [{ kind: 'natan', x: 196, y: 190, face: 1, phase: 0 }];

// ---- scenes ---------------------------------------------------------------------------------
Object.assign(ENDS, { 9: ['End of chapter nine', 'He is free to go. Nobody has said so of the boy.'] });
async function toCrossing() {
  mark(9);   await card('End of chapter eight', ENDS[8][1](), 3400); await uncard(); f.end = 0; f.hintN = 0; S.lamps = 0; S.train = null; unstill(); f.dawn = 1; enter('crossing', 60, 196, 1); await fade(0, 900); save();
  await talk('adam', 'The last tree was a mile ago.', 'natan', 'Yes. I noticed it also.'); await say('natan', 'Only as far as the iron. I want to see one. Then I go back, and I tell nobody but everybody.');
}
async function doRails() {
  await say('adam', 'They’re humming.'); await still('natandawn'); await talk('natan', 'It is singing. Is it always singing?', 'adam', 'Only when one’s coming. Stand back. Further.', 'natan', 'How far is further?'); unstill(); await wait(300);
  sfx.train(); S.train = 0; for (let i = 0; i <= 130; i++) { S.train = i / 130; if (i % 8 === 0) G.shake = .12; await wait(48); } S.train = null; await wait(700);
  await talk('natan', 'There was a woman asleep against the glass.', 'natan', 'She did not even look out. She has it every day, and she was asleep.'); await wait(400); S.lamps = G.t; sfx.car(); await wait(900);
  await talk('tell', 'Behind where the train was, on the other side of the rails, there is a car. It has been there for some time.'); const c = await choose([['Run. Back to the trees. Now.', 'run'], ['Stay by me. Say nothing.', 'stay']]); f.ran = c;
  if (c === 'run') await talk('tell', 'Natan runs. He gets as far as the edge of the light. He has never seen electric light from in front, and he stops, and puts up his hand to it.'); else await talk('tell', 'Natan stays. He stands very straight, the way he has been told the English do.');
  f.caught9 = 1; enter('crossing', 132, 194, 1); await wait(300); await talk('policeman', 'Good morning. Forgive me, I have a cold like a horse. Papers.', 'tell', 'He sneezes, and wipes his hand on his coat, and holds it out.'); await say('policeman', 'British. In the zone. Well, well. And the young man? Your card, please.');
  await talk('natan', 'What is a card?'); await wait(700); await talk('policeman', 'Is he simple?', 'adam', 'He’s only showing me the road.', 'policeman', 'Then he will not mind if I look in his pockets. Or in yours.'); await wait(300);
  await still('copy'); await wait(1200); if (f.copied) await talk('policeman', 'And this, in your notebook? Is this a number? Is it a code?', 'adam', 'It’s nothing. It’s letters. I copied them.', 'tell', 'Natan looks at the page, and then at Adam. He isn’t angry. He is working out what it means.'); else await talk('policeman', 'And this, inside your shirt? Is this a number? Is it a code?', 'natan', 'It is for him. It is a present. It was not finished.', 'tell', 'He has written “for Adam” at the bottom. He has a beautiful hand.');
  unstill(); await wait(300); await talk('policeman', 'I shall have to telephone Prague about this. Where do you live, boy?'); await wait(600); await talk('tell', 'Natan looks at Adam, and then for a long time at the rails.', 'natan', 'I do not live anywhere.'); learn('papers'); f.caught9 = 2; enter('crossing', 132, 194, 1); await still('car'); await wait(1400);
  await talk('tell', 'A second car comes for them. Natan has never been in one. He lays his hand on the window, to see if it is cold.'); await fade(1, 1200); unstill(); S.lamps = 0; await wait(300); await toColonel();
}
async function toColonel() {
  await card('Thursday, 16 November', 'Bartolomějská Street, by the other entrance.', 3000); f.dir = 'celldoor'; f.f9 = 1; enter('cell', 192, 190, 1); await still('colonel'); await uncard(); await fade(0, 700);
  await talk('colonel', 'Doctor Stone. Sit. They tell me that you were already free, and that you came back for one more page. I like that. It saves so much time.'); await wait(300); await talk('tell', 'There is another man in the room, at the window, with his back to them. Adam knows the hat.', 'colonel', 'The captain is here to listen. He has been telling me that you found nothing.'); await wait(300);
  const r = await questions(); f.gave = r.gave; f.lies = r.caught; save(); await still('colface'); await wait(600); const had = w => r.gave.includes(w);
  if (had('The captain')) await talk('tell', 'At the window the captain takes off his hat, looks into it, and puts it on again.', 'colonel', 'Twenty-five years. Leave your keys on the desk, please.'); else await talk('tell', 'At the window the captain breathes out. It leaves a small patch on the glass.');
  await talk('colonel', 'I will tell you what troubles me. Not your letters. The boy.', 'colonel', 'We have looked for him everywhere that a person can be written down. He was not born. He has not been to school, he has not been ill, he owes nobody anything.', 'colonel', 'You are a man of paper. You understand what that means.', 'adam', 'It means there’s been a mistake.', 'colonel', 'It means that there is no one in that cell.'); await wait(900);
  await talk('tell', 'Thirty people nobody can find. It was the best thing his father ever made. Adam hears it close.'); await fade(1, 1000); unstill(); f.dir = 'bunk'; enter('cell', 192, 190, 1); await fade(0, 900); learn('p6'); f.bag9 = S.inv; S.inv = []; S.held = null; drawBag(); save();
  await talk('tell', 'They have taken his belt, his watch, and everything in his satchel.', 'adam', 'There’s somebody on the other side of that wall.'); sfx.cough(); await wait(900); await say('tell', 'A cough. Young. Then nothing.');
}
async function doCellWall() {
  if (f.night9) return morning9(); if (!f.mug) return talk('adam', 'My knuckles hardly make a sound. The wall’s a foot thick.', 'adam', 'I need something hard.');
  await say('adam', 'The mug, against the wall. Once.'); sfx.tap(); await wait(1300); sfx.tap(); await wait(500); await say('adam', 'He’s answering.'); const r = await nightTalk(); f.night9 = 1; f.bangs = r.bangs;
  await wait(300); await fade(1, 900); await talk('tell', 'It takes an hour to say what two people in a room could say in a minute. Neither of them has anywhere to be.', 'tell', 'The sea, then.'); f.sea = await choose([['It’s never the same colour twice.', 'colour'], ['It’s loud. Even when it’s calm it’s loud.', 'loud'], ['You can’t see the other side. You have to be told it’s there.', 'side']]);
  await talk('tell', { colour: 'A long silence. Then, very quickly: “Which one is it now?”', loud: 'A long silence. Then: “Like the train?” And then: “Good.”', side: 'A long silence. Then: “We also.”' }[f.sea]); await talk('tell', 'He asks how the book ends.'); f.ending9 = await choose([['They meet again, and don’t part.', 'together'], ['They meet once more, and part.', 'part'], ['He wrote both, and let people choose.', 'both']]); learn('endings');
  await talk('tell', { together: '“I thought so,” Natan knocks. “It is what I would have written.”', part: '“Ah,” Natan knocks. Later he knocks: “It is a better book, then. I am sorry for them.”', both: '“Then I choose tomorrow,” Natan knocks.' }[f.ending9]); await wait(300); sfx.cough(); await wait(700);
  await talk('tell', 'He coughs. He says it is only the damp.', 'tell', f.copied ? 'Adam knocks: “It was my page. I promised, and I wrote it down.” It takes him a quarter of an hour.' : 'Adam knocks: “You did it for me. I made you want to.” It takes him a quarter of an hour.'); await wait(500);
  await talk('tell', f.copied ? 'For a while there is nothing. Then Natan knocks: “I know. I saw the candle.”' : 'Natan answers: “Nobody made me. I have sixteen years.”', 'tell', 'And then: “Do not say where I am from.”', 'tell', told9() ? 'Adam’s hand stays where it is for a long time. Then he knocks “ken”. Yes. He has already told them.' : 'Adam finds that he has knocked “ken” before he has thought about it. Yes.'); await wait(500); await fade(0, 900); f.dir = 'celldoor'; await wait(300); await morning9();
}
const told9 = () => ['A village', 'A family'].some(w => (f.gave || []).includes(w));
async function morning9() {
  f.f9 = 2; enter('cell', 192, 190, 1); save(); await talk('tell', 'Some time after it gets light, the footsteps stop at his door instead of passing.'); sfx.latch(); sfx.door(); await fade(1, 500); if (f.bag9) { S.inv = [...f.bag9]; f.bag9 = 0; drawBag(); } await card('Friday, 17 November', 'Ten past eight in the morning.', 2600); await still('colface'); await uncard(); await fade(0, 600);
  await talk('colonel', 'You slept? No. Here is your passport. Here are your things. ' + (f.copied ? 'I have kept a photograph of the interesting page.' : 'The boy’s page I have kept.'), 'colonel', 'You may go, Doctor. I would not leave the country just yet. There is a lady who would like to give you dinner.', 'adam', 'And the boy?', 'colonel', 'Which boy?'); await wait(900);
  await talk('adam', 'He’s sixteen. He’s got a cough. He needs a doctor and a blanket.', 'colonel', told9() ? `You gave me ${f.gave.includes('A village') ? 'a village' : 'a family'} yesterday, Doctor, without a name on it. I have two men and a dog looking for the name. Bring it to me first, and he shall have both.` : 'You see? You do know something about him. When you remember the rest, come and tell me, and he shall have both.'); await fade(1, 600); unstill(); await wait(300);
  await talk('tell', 'They take him out along the corridor. The next door is exactly like his own. The policeman is two steps ahead.'); const c = await choose([['Knock as he passes.', 'knock'], ['Keep walking. Don’t give him away.', 'walk']]); f.last9 = c;
  if (c === 'knock') { sfx.tap(); await wait(260); sfx.tap(); await wait(1100); for (let i = 0; i < 7; i++) { sfx.tap(); await wait(100 + i * 14); } await talk('tell', 'Two knocks, with one knuckle, not breaking step. Behind him, all at once, seven quick ones, like somebody running downstairs.'); } else await talk('tell', 'He doesn’t knock. He walks as loudly as he can, so that it can be heard who it is.');
  await wait(500); if (f.gave?.includes('The captain')) await talk('tell', 'At the street door there is a new man at the desk. The captain’s hat is on the hook.'); else { await talk('captain', 'I will see that he has a blanket. More I cannot do.', 'tell', 'He says it to the wall beside Adam’s head. Then he looks at Adam.'); }
  learn('invented'); f.end = 9; save(); await toLila();
}

Object.assign(SPOTS, {
  crossing: [
    { id: 'rails', name: 'Rails', x: 120, y: 106, w: 160, h: 26, sx: 160, sy: 188, when: () => !f.caught9, act: doRails },
    { id: 'natan', name: 'Natan', x: 178, y: 108, w: 36, h: 82, sx: 232, sy: 194, when: () => !f.caught9, act: async () => { const n = f.n9 = (f.n9 || 0) + 1; n === 1 ? await talk('natan', 'You go home on it? All the way to the sea?', 'adam', 'Most of the way. Then there’s a boat.', 'natan', 'First a train and then a boat.') : await talk('natan', 'Ester says that the last tree is where it stops being our fault.', 'adam', 'What does she mean?', 'natan', 'I think that after it, it is only mine.'); } },
    { id: 'hut', name: 'Signal hut', x: 26, y: 82, w: 34, h: 38, sx: 60, sy: 188, when: () => !f.caught9, act: () => say('adam', 'A light, and nobody in it. There’s a mug on the sill, still steaming. I wish it weren’t.') },
    { id: 'posts', name: 'Striped posts', x: 328, y: 84, w: 40, h: 58, sx: 326, sy: 190, when: () => !f.caught9, act: () => say('adam', 'Two striped posts, and no barrier between them. It isn’t much to stop a train with. Or a boy.') },
    { id: 'back', name: 'Back to the trees', x: 0, y: 150, w: 24, h: 64, sx: 26, sy: 198, edge: -1, when: () => !f.caught9, act: () => talk('adam', 'We should turn back.', 'natan', 'Yes. After.') }
  ],
  cell: [
    { id: 'left', name: 'Turn left', edge: -1, bare: 1, x: 0, y: 60, w: 24, h: 96, act: () => turn(-1) }, { id: 'right', name: 'Turn right', edge: 1, bare: 1, x: 360, y: 60, w: 24, h: 96, act: () => turn(1) },
    { id: 'wall', name: 'Wall', ...on('bunk', 296, 40, 60, 130), act: doCellWall }, { id: 'pipe', name: 'Pipe', ...on('bunk', 268, 0, 26, 204), act: () => f.mug ? doCellWall() : say('adam', 'It goes straight through into the next cell. If I had something to hit it with, it would ring.') },
    { id: 'bars', name: 'Window', ...on('bunk', 160, 12, 76, 84), act: () => say('adam', 'The moon’s three days past full. It’ll be over the hills as well.') }, { id: 'bed', name: 'Bunk', ...on('bunk', 38, 110, 122, 104), act: () => say('adam', 'Somebody has scratched a calendar under the edge. They were very neat about it. It goes on for some time.') },
    { id: 'mug', name: 'Enamel mug', x: 54, y: 108, w: 32, h: 26, when: () => f.dir === 'celldoor' && !f.mug, act: async () => { f.mug = 1; sfx.pipe(); await say('adam', 'Tin, with enamel on it. It rings. I’ll hang on to it.'); } },
    { id: 'steel', name: 'Cell door', ...on('celldoor', 144, 24, 94, 146), act: () => f.night9 ? morning9() : say('adam', 'No handle on this side. I went on looking for one for longer than I’d like to say.') }, { id: 'light', name: 'Light under the door', ...on('celldoor', 144, 171, 94, 16), act: () => say('adam', 'A shadow goes by, slowly. Then nothing for a bit. Then the shadow. He’s as bored as I am.') }
  ]
});
Object.assign(GOALS, {
  crossing: () => nudge('crossing', 'He wants to see a train. Just one.', 'The rails. I could hear if one’s coming.'),
  cell: () => f.f9 === 2 ? 'They’re coming for me.' : f.mug ? nudge('cellwall', 'Somebody’s on the other side of that wall.', 'The mug against the wall, by the pipe.') : nudge('cellmug', 'I need to make a noise that goes through a foot of wall.', 'Something hard. There’s a shelf by the door.')
});
