// Everything that happens: objects, people, hotspots and scripted beats.
const f = new Proxy({}, { get: (_, k) => S.f[k], set: (_, k, v) => (S.f[k] = v, true) });
const REFUSE = ['I can’t see that helping.', 'Those two have nothing to say to each other.', 'No. I’d only be tidying.'];

// ---- field notes: what is true, what is told, what we made up ---------------
const NOTES = {
  theon: ['A very cross letter', 'History', 'The letter is real, and it is in Greek, the everyday written language of Roman Egypt. Around the year 200 a boy named Theon wrote to his father, also Theon, who had gone to Alexandria without him. He promises never to write or speak to him again, and to stop eating and drinking unless he gets a lyre. It was dug up at Oxyrhynchus in Egypt and is now in Oxford. The text in our puzzle is shortened.'],
  papyrus: ['Loose, hard, stiff, flat', 'History', 'Conservators do work in roughly this order: brush away the loose dirt along the fibres, lift hard mud with fine tools, moisten a little, then flatten under a light weight. They do it far more slowly, and they are trained not to do it at midnight.'],
  yetzirah: ['The Book of Formation', 'History', 'The page from Prague quotes Sefer Yetzirah, a very short and very old Hebrew book. It says the world was made by engraving, weighing and swapping twenty-two letters. Medieval readers took it as a practical manual, and later golem stories grew out of it.'],
  palimpsest: ['Palimpsest', 'History', 'Parchment was expensive, so scribes scraped old pages and wrote on them again. The first ink often survives underneath. Conservators today read it with special light. A cotton swab, as in this game, would get you fired.'],
  loew: ['Rabbi Judah Loew', 'History', 'Judah Loew ben Bezalel, known as the Maharal, was a real rabbi, teacher and philosopher in Prague. He died on 17 September 1609. He wrote many books. None of them mentions making a golem.'],
  lion: ['Why a lion?', 'History', 'Loew sounds like Löwe, German for lion. Judah is also the lion’s cub in Jacob’s blessing in Genesis 49. So a lion guards his real tombstone, a pun on both of his names.'],
  rudolf: ['The rabbi and the emperor', 'History', 'In February 1592 Rabbi Loew was received by Rudolf II, the emperor who collected alchemists, astronomers and curiosities. His pupil David Gans recorded the meeting, but said the subject was kept private. People have been guessing ever since.'],
  josefov: ['The vanished quarter', 'History', 'Between 1893 and 1913 Prague pulled down most of its old Jewish Town and laid out boulevards. The Old Jewish Cemetery, the Jewish Town Hall and six synagogues are what remains.'],
  synagogue: ['The Old-New Synagogue', 'History', 'Built around 1270, it is the oldest synagogue in Europe still in use. It has outlasted fires, pogroms, the clearance of the quarter and the Nazi occupation.'],
  attic: ['The attic', 'Legend', 'The story says that when the Golem was put to rest, its clay was laid in the attic of the Old-New Synagogue, and that nobody should go up.'],
  clock: ['The clock that runs backwards', 'History', 'The Jewish Town Hall has a clock with Hebrew letters for numbers. Hebrew is read from right to left, and the hands follow, turning the opposite way to every other clock in the street.'],
  berlin: ['November 1989', 'History', 'The Berlin Wall opened on the night of 9 November 1989. Eight days later a student march in Prague was beaten back by police, and the Velvet Revolution began. By the end of December Václav Havel was president.'],
  emet: ['Emet: truth', 'History', 'The Talmud calls truth the seal of God. Emet is spelled aleph, mem, tav: the first letter of the alphabet, one from the middle, and the last. The rabbis also noticed that its letters stand on firm feet, while those of sheker, falsehood, balance on a point. Father’s “three legs” is his own version.'],
  cemetery: ['The Old Jewish Cemetery', 'History', 'In use from 1439 to 1787. The community could not get more land, and Jewish law forbids moving the dead, so earth was brought in and new graves were laid above the old. The stones were lifted each time. That is why some 12,000 of them crowd and lean here.'],
  signs: ['Reading the stones', 'History', 'Carved signs tell you who lies here. Two blessing hands: a Kohen, from the priestly family. A pitcher: a Levite, who washed the priests’ hands. Grapes: a full and fruitful life. Animals often spell a family name.'],
  gans: ['The goose and the star', 'History', 'David Gans, 1541 to 1613, was a historian and astronomer who knew Kepler and Tycho Brahe. Gans is German for goose, so there is a goose on his stone. There is a Star of David too, for his name and for the book he called Magen David.'],
  pebble: ['Pebbles, not flowers', 'History', 'Jewish visitors leave a small stone on a grave to say that somebody came and remembered. At Rabbi Loew’s tomb people also push folded notes with wishes into the cracks.'],
  gematria: ['Letters are numbers', 'History', 'Aleph is 1, yod is 10, qof is 100. A Hebrew year is written as a word and usually drops its thousands. Shin, samekh, tet is 300 + 60 + 9, so 5369, which is 1609. Reading hidden meaning into such sums is called gematria.'],
  seventeen: ['Seventeen', 'History', 'In gematria the word tov, “good”, is tet 9 + vav 6 + bet 2. That makes 17. It is the word God uses again and again in the first chapter of Genesis.'],
  golem: ['The word golem', 'History', 'It appears once in the Bible, in Psalm 139, for something not yet formed. In the Talmud, Adam himself passes through it: dust is gathered in the first hour, he is a golem in the second, and only in the fourth does he get a soul.'],
  rava: ['The man who could not answer', 'Legend', 'The Talmud tells that the sage Rava created a man and sent him to Rabbi Zeira. Zeira spoke to him. He did not answer. “You come from my colleagues,” said Zeira. “Return to your dust.” It is one of the oldest golem stories, though it never uses the word.'],
  tale: ['How old is the Golem of Prague?', 'History', 'Younger than you think. No source from Rabbi Loew’s lifetime mentions it. The Prague story appears in print in the early nineteenth century, and the version most people know was published by Yudl Rosenberg in 1909, as if from an old manuscript. What people told each other before anyone printed it, nobody can say.'],
  met: ['One letter from death', 'Legend', 'In the tales, emet, truth, is written on the Golem’s forehead. Rub out the aleph and met is left: dead. The Golem falls back into clay.'],
  genizah: ['A grave for books', 'History', 'Worn-out writings that carry God’s name are not thrown away. They are stored in a genizah and often buried. One storeroom in Cairo filled up for about a thousand years; Solomon Schechter took some 193,000 fragments of it to Cambridge in the 1890s.'],
  forgery: ['Raking light', 'History', 'Conservators and museum scientists really do this. A lamp held almost level with a surface turns every scratch into a shadow, and shows tool marks, repairs and wear that vanish in ordinary light. The Golem’s thumb, and the scandal of 1970, are our invention.'],
  clay: ['Not too dry, not too wet', 'History', 'Potters call the stage between soft and dry “leather-hard”. Before it, clay smears. After it, clay cracks. Unfired clay that is allowed to soak in plain water simply falls apart into mud. Clay kept damp under cloth stays workable for a very long time, though four hundred years is ours.'],
  mizrach: ['Mizrach', 'History', 'Mizrach means east, and it comes from the word for the sun’s shining out. In Europe Jews traditionally pray facing east, towards Jerusalem, and many homes hang a decorated sign with this word on the eastern wall.'],
  mob: ['The night of the lamp', 'Our story', 'This night is our invention, and no record speaks of it. But the fear was real: Jews in Prague were attacked in 1389, when much of the community was killed, and expelled from the city in the 1540s and again in 1557.'],
  stb: ['Bartolomějská Street', 'History', 'The Czechoslovak secret police, the StB, had offices and cells in Bartolomějská Street in Prague. Václav Havel was among those held there.'],
  files: ['Making room', 'History', 'When the regime fell, the secret police burned and shredded files. It began in the last week of November 1989, and a general’s order followed on 1 December. In our story they start two weeks early. Much was lost for good, but many registers survived, and they show which files once existed.'],
  kinder: ['The children’s trains', 'History', 'Between March and August 1939, trains took 669 mostly Jewish children from Prague to Britain, organised by Nicholas Winton, Doreen Warriner, Trevor Chadwick and others. Many children on the transports to Britain wore a numbered label. The last train to get through left Prague on 2 August. Another was due on 1 September, the day the war began, and those children never reached Britain. Most of the parents were murdered. The Stein family is our invention.'],
  terezin: ['Terezín', 'History', 'From November 1941 the Germans used this fortress town north of Prague as a ghetto. From there trains went on “to the East”, to ghettos, killing sites and camps, most of them in the end to Auschwitz. The words on the paperwork did not say what they meant.'],
  nikolsburg: ['Mikulov, or Nikolsburg', 'History', 'A border town in South Moravia, and for centuries one of the great Jewish communities of the region. Rabbi Loew was rabbi there for about twenty years before he came to Prague. Germany took the town in October 1938, after the Munich agreement. Most of its Jews fled, many only as far as the next town the Germans would take. More than three hundred of them were murdered.'],
  neptune: ['Chests in a lake', 'History', 'In 1964 the Czechoslovak secret police sank chests in Černé jezero, the Black Lake, and had them found in front of television cameras. They held blank paper. The Nazi documents shown to the press afterwards had come from Moscow, and were meant to embarrass West Germany. It was called Operation Neptune. An officer who worked on it, Ladislav Bittman, described it after he defected.'],
  prints: ['Cover the names', 'History', 'People who compare fingerprints for a living can be swayed by what they already expect. In tests, experts shown the same pair of prints with a different story attached sometimes changed their minds. Hiding the names is good practice.'],
  border: ['Villages that were wiped out', 'History', 'After 1948 the strip along Czechoslovakia’s western and southern border was closed with wire and guards, and in the 1950s more than a hundred emptied villages inside it were demolished. The report on page forty and the village in it are our invention.'],
  invented: ['What we made up', 'Our story', ''] // the text grows with the story, see madeUp()
};

const ITEMS = {
  passport: { name: 'Passport', look: () => say('adam', 'Mine again. I could be home by tonight.') },
  toe: { name: 'Clay toe', look: () => talk('adam', 'East, and three strokes. It’s still damp.', 'adam', 'I shouldn’t like to have to explain it to anybody.') },
  page: { name: 'Father’s page', look: async () => { body.classList.add('high'); await still('page'); await wait(900); await talk('adam', 'The page from the parcel. His hand, pretending to be somebody else’s.', 'adam', 'A lion, a door, three wheels. And three ringed letters: the first, the middle and the last.', ...(f.toe ? ['adam', 'And fifteen, written as ten and five. The Keeper winced at it too.'] : [])); unstill(); body.classList.remove('high'); } },
  notebook: { name: 'Father’s notebook', look: () => talk('father', '“Truth stands on three legs: the first, the middle and the last.”', 'father', '“Remove the first and what is left is dead.”', 'adam', f.under ? 'The three ringed letters. First, middle, last.' : 'He wrote like that. Shopping lists, too.') },
  package: { name: 'Package', look: () => talk('adam', 'My name, in Father’s handwriting. No note. I’ll open it at the worktable.') },
  photo: { name: 'Photograph', look: async () => { await still('photo'); await talk('adam', 'An arched door. Number 17. On the back: “Loew. By flame, not by lamp.”'); unstill(); } },
  seal: { name: 'Clay seal', look: () => talk('adam', 'The lion of Loew.', 'adam', ['lane', 'cellar'].includes(S.room) ? 'It’s too hot to hold for long.' : ['square', 'cemetery'].includes(S.room) ? 'It’s warmer than it was in London. I’ve tried to think of a reason.' : 'Still warm. Nobody has been holding it.') },
  ticket: { name: 'Ticket', look: () => talk('adam', 'London to Prague, 9 November. The return half is dated the eleventh.') },
  scotch: { name: 'Scotch', look: () => talk('adam', 'Islay, sixteen years old. Accepted currency on both sides of the Curtain.') },
  walkman: { name: 'Walkman', look: () => talk('adam', 'With one cassette in it. The Velvet Underground.') },
  matches: { name: 'Matches', look: () => talk('adam', 'Solo Sušice. Every pocket in this country has a box, except mine, until now.') },
  lantern: { name: 'Lantern', look: () => talk('adam', 'Paraffin and a real flame. Shadows behave differently around it.') }
};

const CAST = {
  square: () => [{ kind: 'sweeper', x: 118, y: 180, face: 1, phase: 0 }, { kind: 'captain', x: 268, y: 184, face: -1, phase: 0 }],
  cellar: () => [{ kind: 'keeper', x: 258, y: 182, face: -1, phase: 0 }]
};
const night = () => A.tone(73, 3, 'triangle', .14, 0, 0, 1);

// ---- London ----------------------------------------------------------------
async function doDesk() {
  if (!f.brushed) {
    if (!f.lookd) { f.lookd = 1; await talk('adam', 'A letter on papyrus, in Greek, from a rubbish heap in Roman Egypt. About the year 200.', 'adam', 'I clean. I flatten. I never add anything. That’s the whole job.'); }
    const care = await cleanLetter(); f.brushed = 1; f.care = care; pose(3, 0); await still('studio'); learn('theon'); learn('papyrus');
    await talk('adam', 'The doorbell.', 'adam', care === 5 ? 'Eighteen hundred years without a scratch, and I flinched.' : 'I flinched. Another scar. That one is entirely mine.');
    await talk('adam', 'It’s a boy writing to his father. “Fine thing you did, not taking me with you to the city.”', 'adam', '“I won’t write to you again. I won’t eat. I won’t drink. So there.”', 'adam', 'Nobody knows if he got an answer.');
    unstill(); pose(null, 1); refresh(); sfx.bell(); await say('adam', 'All right. I’m coming.');
  } else if (!f.gotPkg) await say('adam', f.opened ? 'It’s drying, under the frog. First, whatever they’ve left on the step.' : 'It’s drying, under the frog. First, whoever is at the door.');
  else if (!f.called) await talk('adam', 'I’m not opening it.', 'adam', 'I’m going to ring him and ask what he wants. Like a reasonable person.');
  else if (!f.notebook) await talk('adam', 'It’s the last thing he’ll ever send me. Once it’s open, there isn’t any more.', 'adam', 'His rooms first. There’s a late train to Cambridge. The door.');
  else if (!f.seal) {
    await talk('adam', 'Posted on the Tuesday. He died on the Monday.', 'adam', 'So somebody else posted it.'); if (!f.untied) { await say('adam', 'He never cut string. He said it was a waste of a good knot.'); await untie(); f.untied = 1; save(); await talk('adam', 'Two reef knots, pulled flat. He taught me that one on my school shoes. It took a whole Sunday.', 'adam', 'And a granny. Somebody undid his knot, and couldn’t do it again.', 'adam', f.toldPell ? 'So it was opened, read, and tied up again. On the way here, or in a police station.' : 'So it was opened, read, and tied up again. And then they let me have it.'); } await talk('adam', 'A photograph of a door. A Hebrew page. And something in pieces, wrapped in Czech newspaper.'); give('photo'); await still('photo'); await talk('adam', 'A house. It’s old. The photograph, I mean. And the house.', 'adam', 'On the back, in pencil: “Loew, number 17. By flame, not by lamp.”'); unstill();
    await say('adam', 'Fired clay. Broken clean, and recently. Let’s see what you were.');
    await mendSeal(); f.seal = 1; lose('package'); give('seal'); learn('lion'); await talk('adam', 'So that’s what was in the drawer. Or part of it.', 'adam', 'Now the page.');
  } else if (!f.under) {
    await talk('adam', 'The page he sent. Prague, about 1590, by the look of it. And torn, near the middle.', 'adam', 'Father would never tear a page. Not by accident.', 'adam', 'There’s ink under the tear. There shouldn’t be an underneath.'); await liftInk(); f.under = 1; give('page'); f.jud = f.thumb = f.offer = 0; learn('yetzirah'); learn('palimpsest'); await talk('adam', 'The top layer is easy. The clay lies in the attic of the Old-New Synagogue, set there “in the fifteenth year”.', 'adam', 'He’s written fifteen as ten and five. Nobody does that. It starts to spell the name of God, so every scribe writes nine and six. A careless one, then.', 'adam', 'And underneath, three ringed letters. There’s a line about that in his notebook.');
    await talk('adam', 'The same lion, the same door as the photograph.', 'adam', 'This is beyond me. Fortunately, there’s somebody whose job it is.', 'adam', 'Judith can have all of it. The museum has a cupboard for this sort of thing.');
  } else await say('adam', 'It told me what it had to tell me.');
}
const pose = (p, row) => { hero.pose = p; if (row != null) hero.row = hero.want = row; };
async function doPhone() {
  if (!f.gotPkg) return say('adam', 'It’s late. Nobody I know deserves that.');
  if (f.called) return say('adam', 'His is the only number I know by heart.');
  sfx.dial(); pose(3, 4); await wait(1900); await still('call'); await talk('adam', 'He won’t pick up. He never picks up.', 'officer', 'Hello?', 'adam', 'Father? It’s Adam. What have you sent me?', 'officer', 'Who’s speaking, please?', 'adam', 'His son. Who is this?', 'officer', 'Sergeant Pell, Cambridge police. I’m sorry, sir. Nobody told you. He’s dead.', 'officer', 'Two weeks ago tonight, at his desk.', 'adam', 'Two weeks.', 'officer', 'We’d no next of kin, sir. There’s a line for it on the college form. He’d written “No children”.');
  let c, asked = new Set; const q = [['How did he die?', 'how'], ['Then why are you in his rooms?', 'why'], ['Was that his handwriting?', 'form']];
  do { c = await choose([...q.filter(x => !asked.has(x[1])), ...(asked.size ? [['Is there anything else?', 'end']] : [])]); asked.add(c);
    if (c === 'how') await talk('officer', 'His heart, the doctor says. Only, his hands were covered in clay, sir. Wet clay. Was he a potter?', 'adam', 'He was a professor of Semitic languages.');
    if (c === 'why') await talk('officer', 'Somebody broke in this evening. Turned the place over. We’re just putting tape on the door.', 'adam', 'What did they take?', 'officer', 'With respect, sir, I couldn’t tell you what was mess before.');
    if (c === 'form') await talk('officer', 'Blue ink. Very neat. He’d underlined it.');
  } while (c !== 'end' && asked.size < 4);
  await talk('officer', 'One thing, sir. Did he send you anything? Before he passed.');
  const told = await choose([['“No. Nothing.”', 0], ['“A parcel. It came tonight.”', 1]]); f.toldPell = told;
  if (told) await talk('officer', 'Then don’t open it, sir. I’ll have somebody collect it in the morning. You’ll get it back.'); else await talk('officer', 'No. Well. If you think of something.', 'adam', 'That was the first lie I’ve told in years. It was no trouble at all.');
  unstill(); pose(null, 2); f.called = 1; await wait(500); await still('frustrated'); await talk('adam', '…', 'adam', '“No children.”', 'adam', 'Other boys got a bicycle, you know. I got a paperweight.', 'adam', 'I still have a key to his rooms. He never asked for it back. I don’t suppose he noticed.'); unstill();
}
async function pack(id, line) {
  if (!f.ticket) return say('adam', id === 'scotch' ? 'Sixteen-year-old Islay. For emergencies and auctions.' : 'My Walkman. The Velvet Underground, side two. Not tonight.');
  if (f.gift) return say('adam', 'The bag is full. One bribe per border.');
  if (await choose([[`Pack the ${id === 'scotch' ? 'Scotch' : 'Walkman'}. There’s only room for one.`, 1], ['Leave it for now.', 0]])) { f.gift = id; f.packed = 1; give(id); await say('adam', line); await say('adam', 'Coat. Passport. Go.'); }
}
// ---- Cambridge: Father's rooms, seen from wherever you turn ---------------------
const LOST = [['machine', 'Somebody’s voice'], ['knife', 'Something still wet'], ['drawer', 'Something emptied'], ['gap', 'Something missing'], ['cup', 'Somebody’s company'], ['tag', 'Somebody small']];
const found = id => (f.found || []).includes(id), allFound = () => LOST.every(l => found(l[0]));
async function find(id, ...lines) {
  if (found(id)) return talk('adam', lines[lines.length - 1]); f.found = [...(f.found || []), id]; f.hintN = 0; sfx.snap(); drawList(); for (let i = 0; i < lines.length; i++) { const l = lines[i]; await (Array.isArray(l) ? say(l[0], l[1]) : say('adam', l)); }
  if (S.room === 'study' && allFound()) await talk('adam', 'That’s everything they left. None of it is what they came for.', 'adam', 'He used to hide my birthday present and draw me a clue. It only ever made sense from one place in the room.', 'adam', 'His chair.');
}
const drawList = () => { const L = S.room === 'archive' ? ABSENT : LOST, on = S.room === 'study' ? !f.notebook : S.room === 'archive' && !f.deal; body.classList.toggle('search', on); if (on) $('list').replaceChildren(...L.map(([id, l]) => { const e = document.createElement('li'); e.textContent = l; e.className = found(id) ? 'got' : ''; return e; })); };
const LOOK = ['desk', 'shelf', 'door'];
async function turn(d) { const a = { office: ['judith', 'bench'], archive: ['captain', 'files', 'table'], house: ['elders', 'hearth'], cell: ['bunk', 'celldoor'], slavia: ['cafe', 'quay'] }[S.room] || LOOK; await lookTo(a[(a.indexOf(f.dir) + d + a.length) % a.length], d); }
async function lookTo(to, d) { S.pan = { from: f.dir, to, d, t0: G.t }; A.hiss(.25, 500, .12); await wait(calm ? 60 : 460); S.pan = null; f.dir = to; }
async function toStudy() {
  mark(2);   await fade(1); await card('Cambridge', 'The last train. The police have gone, and taken their tape with them, more or less.'); f.dir = 'door'; enter('study', 192, 190, 1); await uncard(); await fade(0);
  await talk('adam', 'Six years. It still smells of pipe smoke and damp wool.', 'adam', 'Somebody has been through all of this in a hurry. But he was never tidy either.', 'adam', 'So: not what’s untidy. What’s wrong.');
}
async function takeBook() {
  sfx.snap(); f.notebook = 1; give('notebook'); drawList(); await talk('adam', 'Red leather. His notebook. In plain sight, among four thousand others.', 'father', '“Truth stands on three legs: the first, the middle and the last.”', 'adam', 'They walked past it. You’d have to sit in his chair, and you’d have to be me.', 'adam', 'So he knew somebody would look. And he knew I’d come.', 'adam', 'He might have written that on the form.');
}
async function leaveStudy() {
  if (!f.notebook) return say('adam', 'Not yet. Something here was meant for me. Or I’d like to think so.');
  mark(3); sfx.latch(); await fade(1); await card('Tuesday', 'I identified him at nine. It took less than a minute.'); A.mood(); enter('studio', 187, 182, -1); await uncard(); await fade(0);
  if (f.toldPell) await talk('adam', 'The police gave me the parcel back on my way out. Same paper. The string looks the same as well.', 'adam', 'So now it isn’t only my secret. I wonder whose.'); else await talk('adam', 'They’ve closed the file. Natural causes.', 'adam', 'Nobody asked who had the second cup of tea. I could have told them to.');
  await say('adam', 'All right, Father. Let’s see what you sent.');
}
// ---- the museum: Judith ---------------------------------------------------------
async function toMuseum() {
  mark(4);   await fade(1); await card('Wednesday', 'The museum, after closing. The dead kings are on the ground floor. Judith is on the third.'); f.dir = 'judith'; enter('office', 192, 190, 1); await uncard(); await fade(0);
  await talk('judith', 'Adam. You never come in. You post things.', 'adam', 'I’ve brought you something. I’d like it to be yours.');
}
async function doJudith() {
  if (f.ticket) return talk('judith', 'Go home and pack, Adam.');
  if (!f.jud) {
    await talk('adam', 'A clay seal, a photograph and a page. My father sent them to me.', 'judith', 'Yes. I’m so sorry, Adam. I should have said that first.', 'adam', 'Thank you.', 'adam', 'I hadn’t said he was dead.');
    await talk('judith', 'Before I look at yours, look at mine. It’s on the bench. You’ll want the lamp.', 'judith', 'It’s wrong in three places. If you can’t tell me where, you shouldn’t be carrying the other one.'); f.jud = 1; return;
  }
  if (!f.thumb) return say('judith', 'The bench, Adam. Three places. Take your time. I did.');
  if (!f.offer) {
    await talk('adam', 'So you’ll take the seal.', 'judith', 'No.', 'judith', 'Yours wasn’t cut by a machine, and it wasn’t baked in an afternoon. I don’t know what it is. I can’t sign for something I don’t know.');
    await talk('judith', 'There’s a man in Prague who might. That’s his door in your photograph. He won’t speak to me. He speaks to family.', 'judith', 'There’s a flight tomorrow evening.', 'adam', 'That’s very kind. No.', 'adam', 'I have a papyrus drying. I’m not good with doors. And I didn’t know him well enough to be family.', 'judith', 'Think about it. I’ll find you a biscuit.'); f.offer = 1; await say('adam', 'She’s stopped looking at me. She’s looking at what’s on the desk.'); return;
  }
  if (!f.clip || !f.visa) return say('adam', f.clip || f.visa ? 'There’s something else on that desk.' : 'She keeps glancing at the desk. A cutting. An envelope. I don’t read other people’s desks. As a rule.');
  await still('judith'); await say('judith', 'You’ve seen them, then.');
  f.askedJ = await choose([['Why didn’t you tell me he was dead?', 'dead'], ['Why is there a visa in my name?', 'visa'], ['Say nothing.', 'none']]);
  if (f.askedJ === 'dead') await talk('judith', 'Because I didn’t know how. That’s true. It isn’t all of it.', 'adam', 'What’s the rest?');
  if (f.askedJ === 'visa') await talk('judith', 'Because somebody has to go, and he wouldn’t have trusted anybody else.', 'adam', 'He told you that?', 'judith', 'It’s a figure of speech.');
  if (f.askedJ === 'none') await talk('judith', 'You’re not going to ask.', 'judith', 'He did that too. He just waited, until you heard what you’d said.', 'adam', 'Then I’ll go. If only so that I can stop hearing it.');
  await talk('judith', 'You can stay here and ask me, or you can go and find out. I don’t believe you’ll get to do both.'); unstill();
  f.ticket = 1; give('ticket'); await talk('adam', 'Two days. I hand it to whoever lives there, and I come home.', 'judith', 'Of course.');
}
async function doBench() {
  if (!f.jud) return say('adam', 'Something small, on velvet. It isn’t mine to touch.');
  if (f.thumb) return say('adam', 'Sawn, baked and thumbed. He must have wanted it to be real very badly.');
  await say('adam', 'A thumb. Clay, life size, broken at the joint.'); await readThumb(); f.thumb = 1; learn('forgery');
  await talk('adam', 'It’s a fake. Quite a recent one.', 'judith', 'Nineteen seventy. Your father stood up in front of two hundred people and told them it was the Golem’s.', 'judith', 'I was his best student. It took me four months to find what you’ve just found.', 'adam', 'You’re the one who told them.');
  await talk('judith', 'I was right, Adam. It’s a dreadful thing to be, sometimes.', 'adam', 'Whoever made it was good. Almost too good to leave a fingerprint.', 'adam', 'Who was it?', 'judith', 'Nobody ever found out.', 'adam', 'She moved a pencil that was already straight.');
}
async function doClip() { if (!f.offer) return say('adam', 'A newspaper cutting, face down. I don’t read other people’s desks.'); f.clip = 1; await talk('adam', 'Father’s obituary. The twenty-sixth of October. Cut out with a ruler.', 'adam', '“He leaves no family.”', 'adam', 'She’s had this for a fortnight. She sent me two parcels of potsherds in that time, and a card about the weather.'); }
async function doVisa() { if (!f.offer) return say('adam', 'An envelope, sealed with wax. She still does that.'); f.visa = 1; await talk('adam', 'A visa for Czechoslovakia. My name. My photograph, from the staff file.', 'adam', 'Stamped last Wednesday.', 'adam', 'The parcel came on Monday.'); }
async function leaveMuseum() {
  if (!f.ticket) return say('adam', f.offer ? 'I could just go home. I said no. It was a perfectly good no.' : 'Not until she’s taken it off my hands.');
  sfx.latch(); await fade(1); await card('Thursday', '9 November. The flight is at seven.'); A.mood(); enter('studio', 187, 182, -1); await uncard(); await fade(0); await talk('adam', 'One small bag. There’s room for a present, in case somebody needs persuading.', 'adam', 'The frog can stay and mind the papyrus.');
}
async function leaveLondon() {
  mark(5);   await say('adam', 'I don’t believe in the Golem. I believe in handwriting.'); lose('ticket'); await fade(1); G.cue = 'border'; const v = passportView(); runView(v); await fade(0);
  await talk('guard', 'Pas, prosím. Passport.', 'guard', 'Purpose of visit?'); f.told0 = await choose([['Tourism.', 'tourism'], ['Business. I restore antiques.', 'business'], ['I’m calling on a rabbi who died in 1609.', 'rabbi']]);
  await talk('guard', { tourism: 'In November. Of course. For the beaches.', business: 'Antiques stay in Czechoslovakia, Mister Stone. Remember it on the way out.', rabbi: 'Then you will not need a return ticket.' }[f.told0]); v.stamp = G.t; sfx.stamp(); G.shake = .5; await wait(1500); await fade(1); v.end(); S.room = 'square'; G.cue = null;
  await card('Prague', 'Josefov, the Jewish Quarter. 9 November 1989, close to midnight.'); enter('square', 40, 190, 1); await uncard(); await fade(0);
  await talk('adam', 'Josefov. Six synagogues, one cemetery, and everything between them knocked down for boulevards.', 'adam', 'Somewhere in here is a door with a 17 on it.');
}

// ---- Prague ----------------------------------------------------------------
async function talkSweeper() {
  if (!f.metR) { f.metR = 1; await still('sweeper'); await talk('sweeper', 'Synagogue is closed. God is closed. Come back in spring.', 'adam', 'You’re sweeping in the rain.', 'sweeper', 'Leaves do not know it is raining.'); unstill(); }
  for (;;) {
    const o = []; if (!f.q17) o.push(['I’m looking for Rabbi Loew’s house. Number 17.', '17']); if (f.q17 && !f.qdad) o.push(['Has anyone else asked about it?', 'dad']); if (f.wall && !f.lantern && (!f.wantFire || has('matches'))) o.push([f.wantFire ? 'I’ve brought fire for the lantern.' : 'May I borrow your lantern?', 'lamp']); if (f.refused && !f.blessed && !f.qdoor) o.push(['The door came, and then it went away.', 'door']); if (!f.qtale) o.push(['Do you believe in the Golem?', 'tale']); if (f.lantern && !f.qread) o.push(['“Truth stands on three legs.” Mean anything?', 'legs']); if (!f.qwall) o.push(['People are up late tonight.', 'berlin']); o.push(['Good night.', 'bye']);
    const c = await choose(o);
    if (c === '17') { f.q17 = 1; await talk('sweeper', 'There is fifteen. There is nineteen. Seventeen they pulled down in 1906.', 'adam', 'I have a photograph of it. It looks quite well.', 'sweeper', 'They took down everything, my grandmother said. Whole streets. Only God’s houses they left, and the dead.'); learn('josefov'); await talk('sweeper', 'She kept the old plan. For the day they put it back. You have one of today?', 'adam', 'From the hotel. Half of it’s an advertisement.', 'sweeper', 'So. Put hers on top. The streets lie. The synagogues don’t.'); await oldPlan(); f.map17 = 1; save(); await talk('adam', 'So that’s where it was. Between fifteen and nineteen, against the cemetery.', 'sweeper', 'So go look. Through the arch. By day it is a wall.', 'adam', 'And by night?', 'sweeper', 'By night also a wall. But not so sure about it.'); }
    if (c === 'dad') { f.qdad = 1; await talk('sweeper', 'A professor. English. Your same hair, only white. He carried a parcel.', 'adam', 'When was this?', 'sweeper', 'Two weeks ago. Tuesday.', 'adam', 'He died on the Monday.', 'sweeper', 'Yes. He looked tired.', 'sweeper', 'And he spoke Czech like a boy of fifteen. Slang from before the war.', 'adam', 'My father was born in Hendon.', 'sweeper', 'So. Then they have very good schools there.'); }
    if (c === 'berlin') { f.qwall = 1; await talk('sweeper', 'Austrian radio says the Wall is open. Tonight. People are dancing on it.', 'sweeper', 'When one wall opens, others hear about it.'); learn('berlin'); }
    if (c === 'legs') { f.qread = 1; await talk('sweeper', 'Aleph, mem, tav. First, middle, last. Emet: truth. The rabbis say it is God’s own seal. And it was written on his forehead.', 'adam', 'Whose forehead?', 'sweeper', 'You know whose. And read from the right, young man. Always from the right.'); learn('emet'); }
    if (c === 'lamp') { if (has('matches')) { await giveFire(); return; } f.wantFire = 1; await talk('sweeper', 'Take it. But it is dead, and I have no fire. The rain ate my matches.', 'sweeper', 'Him by the car, he always has fire. He never gives it for nothing.'); }
    if (c === 'door') { f.qdoor = 1; await talk('sweeper', 'You walk into a man’s house and you do not say good evening?', 'adam', 'He’s been dead for three hundred and eighty years.', 'sweeper', 'So he is easy to find. In the cemetery, by the lane. Look for the lion. And bring a stone, not flowers. We are not at the opera.'); }
    if (c === 'tale') { f.qtale = 1; await talk('sweeper', 'He protected us, they say. He carried water, he caught liars. On Friday evening the rabbi switched him off.', 'adam', 'The oldest book I’ve found it in was printed two centuries after the rabbi died.', 'sweeper', 'Yes. That is how long it took somebody to dare write it down.'); learn('tale'); }
    if (c === 'bye') return say('sweeper', 'It is a night. Good we will see.');
  }
}
async function giveFire() { await talk('adam', 'I’ve brought fire.', 'sweeper', 'From him? What did it cost you? No, don’t say.'); sfx.match(); await wait(600); lose('matches'); f.lantern = 1; give('lantern'); refresh(); await talk('sweeper', 'My grandmother’s lamp. She was Růžena also. In my family we do not waste a name.', 'sweeper', 'Electric light shows you what is there.', 'sweeper', 'This one is older. It shows you what was.'); }
async function talkCaptain() {
  if (!f.metC) {
    f.metC = 1; await still('captain'); await talk('captain', 'Good evening, Doctor Stone.', 'adam', 'I don’t believe we’ve met.', 'captain', 'No. That is why it is impressive.', 'captain', 'What brings a restorer of old paper to this street at midnight?'); unstill();
    f.told = await choose([['Insomnia. And architecture.', 'lie'], ['My father died. I want to know why.', 'truth'], ['Am I under arrest?', 'cheek']]);
    await talk('captain', { lie: 'I write “architecture”. My superiors enjoy a joke.', truth: 'Then we want the same thing. That should worry you.', cheek: 'Doctor, this month I am not certain who arrests whom.' }[f.told]);
    await talk('captain', 'People go through that arch. I have written four names since October. I have not written anyone coming out.');
  }
  if (has('matches') || f.lantern) return say('captain', 'I am here all night. It is my best quality.');
  const c = await choose([['Could you spare some matches?', 'fire'], ...(f.asked ? [[`Offer him the ${f.gift === 'scotch' ? 'Scotch' : 'Walkman'}.`, 'gift']] : []), ['Good night.', 'bye']]);
  if (c === 'fire') { f.asked = 1; await talk('captain', 'Matches are the property of the people. The people are thirsty, and they are bored.', 'adam', 'He wants something from the West. Preferably from my bag.'); }
  if (c === 'gift') await bribe(); if (c === 'bye') await say('captain', 'We’ll see.');
}
async function bribe() {
  if (!f.metC) return talkCaptain(); if (f.lantern || has('matches')) return; const s = f.gift === 'scotch';
  await talk('adam', s ? 'It’s a cold night to stand in.' : 'It’s a long night to stand in.', 'captain', s ? 'Sixteen years old. When this went into the barrel, I still believed things.' : 'The Velvet Underground. You know this is illegal? I have it on tape at home. Very bad tape.', 'captain', 'You dropped these matches, Doctor. I saw nothing. I am trained in it.'); lose(f.gift); give('matches');
}
async function lightWall() {
  if (!f.blessed) { f.wall = 1; sfx.match(); await fade(.45, 350, '255,219,122'); sfx.stone(); G.shake = .4; await fade(0, 700, '255,219,122'); if (f.refused) return say('adam', 'A hinge, a number, and gone. It won’t open for a stranger. I should pay my respects first.'); f.refused = 1; return talk('adam', 'There. A hinge. A number…', 'adam', 'Gone. As if somebody looked through the spyhole and didn’t know my face.', 'adam', 'Growing up, I was taught to greet the owner of a house before walking into it.'); }
  await say('adam', 'By flame, not by lamp. All right, Father.'); hero.face = 1; sfx.match(); await fade(.8, 400, '255,219,122'); f.lit = 1; refresh(); sfx.stone(); G.shake = .8; await fade(0, 1400, '255,219,122'); await wait(400);
  await talk('adam', '…', 'adam', 'That was not there.', 'adam', 'Seventeen. Tet, vav, bet: tov. Good. Let’s hope so.'); learn('seventeen');
}
async function knock(prologue) {
  await still('knock'); await wait(500); sfx.knock(); await wait(1300); sfx.chant(); await say('tell', 'Behind the door, faint voices. A chant.'); await still('recognise');
  await talk('adam', 'That’s not Czech. It’s a prayer, in Aramaic.', 'father', '“Truth stands on three legs…”', 'adam', 'Those are my father’s words. From his notes.'); sfx.latch(); sfx.door(); await wait(500); await still('opens'); await wait(1500);
}
const WISH = { truth: 'You asked him for the truth. He never could refuse that.', father: 'You left a note about your father. It was read.', none: 'You left him a stone and asked for nothing. He liked that.' };
async function doorAgain() { // the story catches up with its own first scene
  mark(6); await say('adam', 'Rain. The middle of the night. I have found the address, and I am not sure what I am walking into.'); await knock();
  await talk('keeper', 'You have his hair.', 'adam', 'Who are you?', 'keeper', 'I keep things. People call me that. The Keeper.', 'adam', 'You knew my father.', 'keeper', 'I buried him. He did not stay.', 'adam', 'He’s in Cambridge. I had to say that it was him.', 'keeper', 'That was later.', 'keeper', WISH[f.wish] || WISH.none, 'keeper', 'Come in, before the street changes its mind.'); await fade(1); unstill(); await card('Below number 17', 'A house that was pulled down in 1906.', 2200); enter('cellar', 80, 190, 1); await uncard(); await fade(0);
  await talk('keeper', 'The rabbi made one door for what he made, and one key. Your father broke the key so that it could not be used.', 'adam', 'And then posted it to a man who repairs things.', 'keeper', 'Yes. We argued about this.'); f.inside = 1;
}
async function talkKeeper() {
  for (;;) {
    const o = [['What is behind the door?', 'what'], ['Did Rabbi Loew really make it?', 'made'], ['How did my father post a parcel after he died?', 'dad'], ['How do I open it?', 'how'], ['Excuse me.', 'bye']].filter(x => !f['k' + x[1]]), c = await choose(o);
    if (c === 'bye') return; if (c !== 'how') f['k' + c] = 1;
    if (c === 'what') await talk('keeper', 'You restore old things. So did he. The rabbi took clay and restored it to what it was before Adam.', 'adam', 'Before me?', 'keeper', 'Before the first one. In the Talmud, Adam is dust in the first hour. In the second he is a golem. Only in the fourth does he get a soul.', 'keeper', 'So a golem is only a man who was not finished. You see why your name amused me.'), learn('golem');
    if (c === 'made') await talk('keeper', 'His own books say nothing. A careful man does not write down everything.', 'keeper', 'But he was not the first. Rava made a man, it is written, and sent him to Rabbi Zeira. Zeira spoke to him. No answer. “Return to your dust,” he said.', 'adam', 'It couldn’t speak.', 'keeper', 'That one could not.'), learn('rava');
    if (c === 'dad') await talk('keeper', 'With great effort. He had clay on his hands, yes? He had been given a little more time. A few days only.', 'adam', 'Given by whom?', 'keeper', 'Open the door. Then ask me again.');
    if (c === 'how') await talk('keeper', 'The seal in the middle. Then the word that woke him. Three letters: first, middle, last.', 'keeper', 'From the right. The English always begin on the wrong side.');
  }
}
async function finalDoor() {
  if (!f.cellarOpen) {
    if (!f.sealed) { await say('adam', 'A round hollow, and a lion missing from it.'); sfx.snap(); lose('seal'); f.sealed = 1; await say('keeper', 'It knows you are here now.'); }
    if (!await openWheels()) return;
    sfx.stone(); G.shake = 1; learn('met'); await wait(900); f.cellarOpen = 1; refresh(); save(); await wait(2200); hero.face = 1;
  }
  if (!f.toe) await doToe(); if (!f.night) await night1590(); await takePassport();
}
async function doToe() {
  await say('keeper', 'There. That is all I was given of him.'); await still('toe'); await wait(900);
  await talk('adam', 'All that door, for this.', 'keeper', 'You were expecting somebody taller?', 'adam', 'I was expecting to give you a parcel and say good night. It’s all here. My father’s page, his photograph.');
  await talk('tell', 'The Keeper reads the page slowly, from the right. At the word “fifteen” he winces.', 'adam', 'What is it?', 'tell', 'He folds the page and gives it back.', 'keeper', 'You will need that. And you will take this.', 'adam', 'I only came to return something.', 'keeper', 'So did he.');
  await talk('keeper', 'There are five. A toe, an ear, a cheek, a mouth, a brow. Five families took one each. And now somebody has started buying.', 'keeper', 'Something is pressed into every piece, on the side that does not show. For thirty years I kept them damp. Since the spring my hands do not manage it, and this one is drying out. Somebody must clean him.', 'adam', 'I clean. I never add anything.', 'keeper', 'Yes. He said you would say that.');
  unstill(); await wetClay(); learn('clay'); f.toe = 1; give('page'); give('toe'); refresh(); save();
  await talk('adam', 'Mizrach. East. And three strokes. Three what?', 'keeper', 'If I knew, I would be worth buying. Each piece says which way to go. Only the brow says where to start.'); learn('mizrach');
  await talk('adam', 'It’s still damp inside. It’s four hundred years old.', 'keeper', 'I wet the cloth every night.', 'adam', 'Every night?', 'keeper', 'Most nights.', 'adam', 'My father’s hands were covered in wet clay.');
  await talk('adam', 'What was it for? All of him, I mean.', 'keeper', 'I can only tell you what I was told. It was told by the boy who held the lamp.');
}
async function night1590() { // told, never played: whoever moves the lamp knows too much. The boy sees a closed door, and we see only faces
  await fade(1, 900); unstill(); body.classList.add('past'); await card('Prague, about 1590', 'As the boy who held the lamp told it.', 3000); await still('rabbi'); await uncard(); await fade(0, 900); await wait(700);
  await talk('scribe', 'Rabbi? There are men at the bridge. They have torches.', 'rabbi', 'I know. I have been asking Him since yesterday.', 'scribe', 'And what does He say?', 'rabbi', 'He is waiting to see what we will do.');
  sfx.glass(); G.shake = .4; await wait(900); await talk('scribe', 'That was the glazier’s house.', 'tell', 'The old man looks at the candle a little longer. Then he gets up and puts on his coat.');
  await talk('rabbi', 'I have asked long enough. There is a way of calling Him that He cannot refuse.', 'scribe', 'Is that allowed?', 'rabbi', 'No. Wash your hands, and bring the lamp.');
  await fade(1, 900); body.classList.add('high'); await still('yard'); await fade(0, 900); await wait(900);
  await talk('tell', 'River clay. Two hours, four hands. Before the breast is closed, the rabbi unwraps something and presses it in.', 'scribe', 'What is that?', 'rabbi', 'Older than this. Now go outside, and shut the door.');
  await talk('tell', 'The boy stands in the yard. Through the door he can hear the rabbi speak, and stop, and wait, the way you wait when somebody is answering.');
  sfx.torches(); await talk('tell', 'Then boots. Then the bar of the gate, breaking.', 'tell', 'Behind the boy, the door opens.');
  await fade(1, 200); await wait(600); body.classList.remove('high'); await still('mob'); sfx.roar(); G.shake = .6; await fade(0, 250); await wait(2600);
  await talk('tell', 'Nobody struck them. Nobody came near enough.', 'tell', 'By morning each of them had seen something different, and all of them had seen it clearly.');
  await fade(1, 700); await still('rabbi'); await fade(0, 700);
  await talk('scribe', 'Rabbi, what did they see?', 'rabbi', 'What did you see?', 'scribe', 'I had my eyes shut.', 'rabbi', 'Good. Then you will be able to sleep.', 'tell', 'He looks at the clay on his hands for a long time.', 'rabbi', 'We must never do that to Him again.');
  learn('mob'); f.night = 1; await fade(1, 900); unstill(); body.classList.remove('past'); refresh(); await wait(500); await fade(0, 900);
  await talk('keeper', 'In the morning there was wet clay on the stones, all the way from the door to the gate.', 'adam', 'They’d been carrying clay all night.', 'keeper', 'Yes. And it had rained. My grandfather also said so.');
  await talk('keeper', 'That same day they broke him into pieces, and gave them to people who could keep quiet. One does not do that to a statue.', 'adam', 'One might, if one didn’t want anybody to look at it closely.', 'keeper', 'You see? One hour, and already you argue like one of us.');
}
async function takePassport() {
  f.lit = 0; f.out = 1; await fade(1, 500); await card('Three in the morning', '', 1600); enter('lane', 196, 190, -1); await uncard(); await fade(0); save();
  await talk('adam', 'Fifteen. Nineteen. Between them, a wall.', 'adam', 'There’s a wet toe in my pocket, so I can’t have been asleep.'); await still('captain');
  await talk('captain', { lie: 'Doctor Stone. And how was the architecture?', truth: 'Doctor Stone. Did you find out why?', cheek: 'Doctor Stone. You asked if you were under arrest. I have now inquired.' }[f.told] || 'Doctor Stone. You came out. That is new.', 'captain', 'Passport, please.');
  sfx.brush(); await talk('tell', 'He reads every page of it, the empty ones too. Then he puts it inside his own coat.', 'adam', 'My flight home is on Saturday.', 'captain', 'It was.');
  await talk('captain', 'We opened your parcel before you did. Your father’s page sent us up a ladder. Eleven men in the attic of a synagogue, all night. We found a pigeon.', 'captain', 'So he was hiding something, and it is not there. Find it, and you may go home.', 'adam', 'And if I can’t?', 'captain', 'Then you will see Prague in the spring. People pay for that.', 'captain', 'Your pocket is dripping.');
  f.toeTold = await choose([['It’s a toe.', 'truth'], ['A stone, from the cemetery.', 'lie'], ['Say nothing.', 'none']]);
  await talk('captain', { truth: 'My superiors would ask whose. I write: “one toe-shaped stone”.', lie: 'One leaves stones there, Doctor. One does not take them. I write: “one toe-shaped stone”.', none: 'Good. You are learning. I write: “one toe-shaped stone”.' }[f.toeTold], 'captain', 'Nine o’clock. Bartolomějská Street. They will know your name.'); learn('stb');
  await wait(400); await fade(1, 900); unstill(); f.done = 1; await toArchive();
}

// ---- chapter seven: the police archive -------------------------------------------
const ABSENT = [['page', 'A page'], ['face', 'A photograph'], ['box', 'A box'], ['name', 'A name']];
async function toArchive() {
  mark(7);   await card('End of act one', 'He came for two days. He has a toe, a direction, and no passport.', 3600); await uncard(); await card('Friday, 10 November', 'Bartolomějská Street, nine o’clock. They kept him in the corridor until it was dark.', 3200);
  f.lit = 0; f.hintN = 0; f.dir = 'captain'; enter('archive', 192, 190, 1); await uncard(); await fade(0); save();
  await talk('captain', { truth: 'You told me it was a toe. I have thought about it all day. I believe you.', lie: 'You told me it was a stone from the cemetery. I had a man count the stones. He was wet, and he was angry, and none was missing.', none: 'Last night you said nothing. I have had all day to decide what you meant by it.' }[f.toeTold] || 'Doctor Stone. You came. Most people do.');
  await talk('captain', 'Your father has a file. Forty pages, twenty-five years. My colleagues read it and saw a fool.', 'captain', 'You read paper for a living. Tell me what you see.', 'adam', 'I mend paper. I don’t inform on it.', 'captain', 'Forty pages, Doctor. Then perhaps your passport.');
  await talk('adam', 'Somebody has tidied in here, and lately. I know tidying when I see it.', 'adam', 'So: not what’s here. What isn’t.'); learn('files');
}
async function absent(id, ...lines) {
  const was = found(id); await find(id, ...lines); if (was || !ABSENT.every(l => found(l[0]))) return;
  await talk('adam', 'A page, a photograph, a box and a name. All gone in the same week.', 'adam', 'Now I know what to ask for.');
}
async function doCaptain() {
  if (f.free) return passportBack();
  if (!ABSENT.every(l => found(l[0]))) {
    const c = await choose([['What are you looking for?', 'what'], ['Why is everything being shredded?', 'why'], ['I’ll go on reading.', 'bye']]);
    if (c === 'what') await talk('captain', 'What he was hiding. For twenty-five years I have known that there was something. It is like a stone in the shoe.'); if (c === 'why') await talk('captain', 'We are making room.', 'adam', 'What for?', 'captain', 'That is what everyone upstairs would like to know.'); return;
  }
  if (!f.deal) {
    await talk('adam', 'Page thirteen. A box that stood between 1969 and 1971. The photograph from that wall. And a card for somebody called Stein.', 'captain', 'I asked you to read what is there.', 'adam', 'What isn’t there was easier to read.');
    await talk('captain', 'Nineteen years I have waited for somebody to say that.', 'captain', 'Thirteen is in the basket, with everything else. Tell me what it says, and I will find the box.'); f.deal = 1; return;
  }
  if (!f.p13) return say('captain', 'The basket, Doctor. I would help, but I am officially destroying it.');
  if (!f.ears) return say('captain', 'The box is open. I am busy with my telephone.');
}
async function doBasket() {
  if (f.p13) return say('adam', 'The rest of it is coal and minutes.'); if (!found('page')) return say('adam', 'Shredded paper. Somebody’s been busy. I’d need to know what I was looking for.'); if (!f.deal) return say('adam', 'Page thirteen will be in there. But I’m being watched, very politely. I’d better ask.');
  await say('adam', 'Three sheets went through together, and somebody stirred.'); await shredded(); await still('boy'); await wait(900);
  await talk('adam', 'A children’s transport. Prague to London, 1939.', 'adam', 'Stein. Fifteen years old. From Nikolsburg. Label number 152.', 'adam', 'There’s a label in his trunk, with a number on it. I thought it was from a cloakroom.'); learn('kinder');
  await talk('captain', 'Parents: no visas. It is at the bottom.', 'adam', 'And afterwards?', 'captain', 'Father, mother, one sister. Hana, eleven. To Terezín, December 1941. The next year, transported.', 'adam', 'Where?', 'captain', 'East.'); await wait(900);
  await talk('tell', 'Adam’s hand goes to his pocket, and comes out again.', 'adam', 'He told me he was born in Hendon.', 'adam', 'I asked him once why there were no pictures of his side. He changed the subject.'); learn('terezin'); learn('nikolsburg'); unstill(); f.p13 = 1; save();
  await ringBack(); await fade(1); await card('Monday, 13 November', 'He has read thirty-one pages. He has not made a joke since Friday.', 3000); f.dir = 'captain'; enter('archive', 192, 190, 1); await uncard(); await fade(0);
  await say('captain', f.gift === 'scotch' ? 'There is a little left in your bottle, Doctor. No? No. I will leave it here.' : 'I have been playing your cassette. It is a sad thing to put on a second side.'); await say('captain', 'I found your box.');
}
async function ringBack() {
  await talk('captain', 'A man telephoned your hotel. Three times. No name. He said you would know him by the draught.', 'adam', 'The Keeper.');
  f.rang = await choose([['Ring him back.', 1], ['Not now. Go on reading.', 0]]);
  if (f.rang) { sfx.dial(); await wait(1500); await talk('keeper', 'You are reading his file.', 'adam', 'It’s the first thing he’s ever told me.', 'keeper', 'Then stop. What he did, he did so that nobody would look. You are looking. Go home.', 'adam', 'They have my passport.', 'keeper', 'That is not why you are still there.', 'tell', 'The line closes.'); await say('captain', 'I did not listen. I say this for politeness.'); }
  else await talk('adam', 'He’ll still be there tomorrow.', 'captain', 'People say this.');
}
async function doEars() {
  if (f.ears) return say('adam', 'One of them is his. In both senses.');
  await talk('captain', 'We took this from your father at the airport, in 1970. He wept. It was very convincing.', 'adam', 'There are two ears.', 'captain', 'Yes. One expert told us the left is real. Another told us the right. We promoted them both.');
  await readEars(); let c, no = 0; while ((c = await choose([['The left one is real.', 'l'], ['The right one is real.', 'r'], ['They’re both fakes.', 'b']])) !== 'r') { no++; await say('adam', c === 'l' ? 'No. Those even cracks are an oven’s work. That’s the fake.' : 'No. You can’t fake a crack like the one on the right. You can only wait for it.'); }
  await talk('adam', 'The right one is real. The left was made in an afternoon, by somebody very good.', 'adam', 'And he left a thumb on it.', 'captain', 'We have a cabinet full of thumbs.', 'adam', 'Then cover the names. If I know whose they are, I’ll see what I expect to see.');
  await matchPrint(); await wait(300); await talk('tell', 'The captain takes his finger off the name.', 'adam', 'Stone.', 'adam', 'It’s his. That’s my father’s thumb.'); await wait(700);
  await talk('adam', 'He wasn’t fooled by the fakes. He made them.', 'adam', 'He made them, and stood up in front of two hundred people, and waited to be caught.', 'captain', 'Yes.', 'adam', 'You knew.', 'captain', 'I have read liars for twenty-five years. He is the only one I would have paid to read.'); learn('prints');
  await still('men'); await wait(900); await talk('captain', 'This did not fall off the wall. I took it down. The card also, and page thirteen. I wanted to see who would miss them. This is 1964. The policeman is me.', 'adam', 'He’s looking away.', 'captain', 'He always did. That summer my service sank some chests in a lake and found them again, for the cameras. It was crude work. Afterwards they wanted somebody with taste.', 'adam', 'He forged for you.', 'captain', 'For nineteen years I have asked myself what we paid him with. It was not money.'); learn('neptune'); unstill();
  await talk('adam', 'Nineteen years I’ve been ashamed of him, for the wrong thing.'); await still('earback'); await wait(700); await talk('adam', 'The real one has marks on the back, like the other. Tzafon. North. And five strokes.', 'captain', 'North. I write it down. I do not write down that I understand it.', 'adam', 'And the ear itself?', 'captain', 'It goes back in its box. It has been lost in this building for nineteen years. There is no safer place.'); unstill(); f.ears = 1; save();
  await fade(1); await card('Tuesday, 14 November', 'Page thirty-nine.', 2600); f.free = 1; f.dir = 'captain'; enter('archive', 192, 190, 1); await uncard(); await fade(0); await passportBack();
}
async function passportBack() {
  if (!has('passport')) { sfx.brush(); await talk('tell', 'The captain puts a British passport on the desk and slides it across with one finger.', 'captain', 'You have told me more in five days than the file did in twenty-five years. Go home, Doctor.', 'adam', 'What will you write?', 'captain', 'That you found nothing. It is nearly true.'); give('passport'); }
  const c = await choose([['Thank you. Good night.', 'go'], ['Could I just see page forty?', 'forty']]);
  if (c === 'go') { sfx.latch(); await wait(900); await talk('tell', 'He gets as far as the door. His hand is on it.', 'adam', 'You said forty pages.', 'captain', 'Did I?', 'adam', 'I’ve read thirty-nine.', 'adam', 'Could I just see page forty?'); }
  await wait(500); await say('captain', 'You were free, Doctor. I want you to remember that I said so.'); f.forty = c; await still('page40'); await wait(1200);
  await talk('adam', '“Village demolished. Ground mined. Subsoil collapsing. Entry forbidden.”', 'adam', 'A border village that isn’t there any more. It’s a perfectly ordinary report.', 'adam', 'It’s perfect. Nobody in this building writes a perfect report.');
  await talk('adam', 'Look at the sevens. Everybody here crosses them. Nobody else gives them that little hook. They’re on every clue he ever drew me.', 'adam', 'He made this too.', 'captain', 'Every five years somebody must go and confirm it. Those are my signatures.', 'adam', 'And what did you find there?', 'captain', 'I never went. I wrote that I had.'); learn('border');
  await talk('adam', 'He didn’t forge it to hide himself. He forged it to hide a village.', 'adam', 'And he’s left the way to it. Under the stamp, very small. A chapel, an oak, boundary stone forty.', 'adam', 'Břeclav district. Where is that?', 'captain', 'The border. The nearest town is Mikulov. In German one says Nikolsburg.'); await wait(900); await talk('adam', 'There’s a morning train, I expect.', 'captain', 'I did not hear that. Ten past seven.'); await fade(1, 900); unstill(); learn('invented'); f.end = 7; save(); await toHills();
}
const ENDS = {}; // what the last card says, by chapter
async function endCard() { // the save stays, so the next chapter can go on from here
  const [title, line] = ENDS[f.end]; $('card').innerHTML = '<b></b><p></p><p></p><button>Back to title</button> <button>Read the field notes</button>'; $('card').firstChild.textContent = title; const p = $('card').querySelectorAll('p'); p[0].textContent = typeof line === 'function' ? line() : line; p[1].textContent = `Field notes found: ${(f.notes || []).length} of ${Object.keys(NOTES).length}. Your game is saved here. This is a beta: the story isn’t finished, and more chapters are coming.`; $('card').classList.add('on', 'end'); $('card').querySelectorAll('button')[1].onclick = e => { e.stopPropagation(); openNotes(); };
  await new Promise(r => $('card').querySelector('button').onclick = e => { e.stopPropagation(); r(); }); $('card').classList.remove('on', 'end'); await toTitle();
}

// ---- the cemetery ----------------------------------------------------------
async function sign(id, line) { await say('adam', line); const a = f.signs || []; if (!a.includes(id)) f.signs = [...a, id]; if (f.signs.length === 3) learn('signs'); }
async function doTomb() {
  if (f.blessed) return say('adam', 'Good evening, Rabbi. I’ll try to be a good guest.');
  if (!f.known) {
    await say('adam', 'Two slabs and two gables, joined like a little house. A husband and a wife. And over the names…');
    const c = await choose([['A lion. Löwe. This is Rabbi Loew.', 1], ['Priest’s hands. This is a Kohen.', 2], ['A goose. This is David Gans.', 3]]);
    if (c !== 1) return say('adam', c === 2 ? 'No. Those hands are on the stone by the gate. Rabbi Loew’s name sounds like Löwe, German for lion. Which animal is on this one?' : 'No, the goose is next door. Gans means goose, and Loew means lion. So I want the lion.');
    f.known = 1; await say('adam', 'Judah Loew and his wife Pearl. She followed him a year later.'); learn('loew'); learn('lion');
  }
  if (!f.year) { await talk('adam', 'The rain has eaten the year. “Died on 18 Elul, in the year…” and then nothing.', 'adam', 'It’s in every book. September 1609. By the Jewish count that’s 5369, and a mason leaves off the thousands. So the stone said 369.', 'adam', 'I can’t walk past that. It’s a condition.'); await carveYear(); f.year = 1; refresh(); await say('adam', 'Three hundred, sixty, nine. That’s how he’d have read it himself.'); learn('gematria'); }
  await say('adam', 'People leave notes in the cracks, with wishes.');
  f.wish = await choose([['Write: “Show me what is true.”', 'truth'], ['Write: “What happened to my father?”', 'father'], ['No note. Only a pebble.', 'none']]);
  await wait(300); sfx.snap(); f.blessed = 1; learn('pebble'); await say('adam', 'A stone on a stone. Somebody was here.'); S.lionT = G.t; sfx.stone(); G.shake = .3; await wait(1500); await talk('adam', 'The lion on the tomb…', 'adam', 'Its eyes were shut a moment ago.');
}

const on = (dir, x, y, w, h) => ({ x, y, w, h, when: () => f.dir === dir });
const AT = { machine: on('desk', 232, 104, 40, 24), knife: on('desk', 232, 130, 36, 24), drawer: on('desk', 254, 160, 78, 40), chair: on('desk', 134, 186, 106, 30), chair2: on('shelf', 42, 86, 62, 84), chair3: on('door', 188, 144, 48, 72), gap: on('shelf', 150, 112, 24, 34), cup: on('door', 245, 58, 32, 28), tag: on('door', 194, 90, 42, 34), exit: on('door', 124, 16, 52, 122) };
const SPOTS = {
  studio: [
    { id: 'desk', name: () => f.notebook && !f.seal ? 'Open the package' : f.seal && !f.under ? 'The page from Prague' : 'Worktable', x: 218, y: 112, w: 126, h: 52, sx: 242, sy: 184, gx: 291, gy: 141, face: 1, act: doDesk },
    { id: 'phone', name: 'Telephone', x: 18, y: 102, w: 30, h: 19, sx: 40, sy: 178, act: doPhone },
    { id: 'radio', name: 'Wireless', x: 58, y: 84, w: 40, h: 36, sx: 78, sy: 178, gy: 110, act: () => talk('radio', f.notebook && !f.ticket ? '…that the government of East Germany has resigned. Nobody there can yet say who will replace it…' : f.ticket ? '…in East Berlin, where the party leadership has now resigned as well. New rules on travel are expected…' : '…half a million people in East Berlin on Saturday. The government there is expected to resign…', 'adam', 'Everything’s coming unstuck at once.') },
    { id: 'scotch', name: 'Scotch', x: 103, y: 93, w: 25, h: 27, sx: 112, sy: 178, when: () => f.gift !== 'scotch', act: () => pack('scotch', 'Diplomacy, sixteen years old.') },
    { id: 'walkman', name: 'Walkman', x: 131, y: 102, w: 22, h: 18, sx: 138, sy: 178, when: () => f.gift !== 'walkman', act: () => pack('walkman', 'Somebody over there will want this more than I do.') },
    { id: 'window', name: 'Window', x: 14, y: 12, w: 138, h: 70, sx: 90, sy: 178, act: () => say('adam', f.called ? 'Father used to say rain was just the sky doing conservation work.' : 'London, dissolving. Good night for staying in.') },
    { id: 'frog', name: 'Paperweight', get x() { return frogAt()[0] - 11; }, get y() { return frogAt()[1] - 13; }, w: 22, h: 16, sx: 338, sy: 184, act: () => talk('adam', ...((f.frog = (f.frog || 0) + 1) > 1 ? ['It’s still looking at me.'] : ['A frog. Or a potato. My father made it.', 'adam', 'He gave it to me when I was fifteen. It’s very good at being heavy.'])) },
    { id: 'files', name: 'Archive', x: 246, y: 10, w: 134, h: 88, sx: 330, sy: 186, face: -1, act: async () => { await talk('adam', 'Everything has a box. Every box has a label. It’s the only part of life that cooperates.', 'adam', '“Prague, 1592. Rabbi Loew received by Emperor Rudolf II. Subject: not recorded.” The best labels are the ones that give up.'); learn('rudolf'); } },
    { id: 'door', name: () => f.packed ? 'Leave for Prague' : f.called && !f.notebook ? 'Catch the train to Cambridge' : f.under && !f.ticket ? 'Take it all to Judith' : 'Downstairs', x: 166, y: 56, w: 42, h: 96, sx: 187, sy: 177, act: async () => { if (!f.brushed) return say('adam', 'Not until this letter is clean.'); if (f.packed) return leaveLondon(); if (f.called && !f.notebook) return toStudy(); if (f.under && !f.ticket) return toMuseum(); sfx.latch(); await go('hall', 288, 184, -1); } }
  ],
  study: [
    { id: 'left', name: 'Turn left', edge: -1, bare: 1, x: 0, y: 60, w: 24, h: 96, when: () => f.dir !== 'chair', act: () => turn(-1) },
    { id: 'right', name: 'Turn right', edge: 1, bare: 1, x: 360, y: 60, w: 24, h: 96, when: () => f.dir !== 'chair', act: () => turn(1) },
    { id: 'machine', name: 'Answering machine', ...AT.machine, act: () => doMachine() },
    { id: 'knife', name: 'Something among the papers', ...AT.knife, act: () => find('knife', 'A modelling knife. And clay, wrapped in a wet cloth. Two weeks, and it hasn’t dried.', 'He was making something. He never made anything. Apart from the frog.') },
    { id: 'drawer', name: 'Open drawer', ...AT.drawer, act: () => find('drawer', 'Empty. There’s a label inside, in his writing. “Loew.”', 'Loew. As in Rabbi Loew. As in the Golem. This is what ended his career.') },
    { id: 'gap', name: 'Bookcase', ...AT.gap, act: () => find('gap', 'The journal he published in. Every year from 1951. There’s no 1970.', 'The dust is clean where it stood. Somebody took it lately.') },
    { id: 'cup', name: 'Mantelpiece', ...AT.cup, act: () => find('cup', 'A teacup. And there’s another on the desk, by the lamp.', 'Lipstick on this one. He had a visitor, and she didn’t finish.') },
    { id: 'tag', name: 'Small trunk', ...AT.tag, act: () => find('tag', 'A child’s trunk. There’s a cardboard label on a string. Just a number, no name.', 'I’ve never seen it before. I didn’t know he’d had a childhood.') },
    { id: 'marks', name: 'Chalk marks', x: 330, y: 14, w: 30, h: 44, bare: 1, when: () => f.dir === 'shelf', act: () => talk('adam', 'Somebody’s been at the wall and the books with chalk. It doesn’t mean anything. Not from here.', 'adam', 'When I was small he drew my clues to be read from one place. Usually wherever he was sitting.') },
    { id: 'chair', name: 'Father’s chair', ...AT.chair, act: async () => { if (!allFound()) return say('adam', 'His chair. Nobody else was allowed to sit in it. I’ll look round first.'); await lookTo('chair', 1); await wait(500); await talk('adam', 'Oh.', 'adam', 'It’s a frog.'); } },
    { id: 'chair2', name: 'Father’s chair', ...AT.chair2, act: () => SPOTS.study.find(s => s.id === 'chair').act() },
    { id: 'chair3', name: 'Father’s chair', ...AT.chair3, act: () => SPOTS.study.find(s => s.id === 'chair').act() },
    { id: 'book', name: 'The end of its tongue', x: 64, y: 100, w: 28, h: 42, when: () => f.dir === 'chair' && !f.notebook, act: takeBook },
    { id: 'stand', name: 'Stand up', edge: 1, bare: 1, x: 250, y: 176, w: 100, h: 40, when: () => f.dir === 'chair', act: () => lookTo('door', 1) },
    { id: 'exit', name: 'Door', ...AT.exit, bare: 1, act: leaveStudy }
  ],
  archive: [
    { id: 'left', name: 'Turn left', edge: -1, bare: 1, x: 0, y: 60, w: 24, h: 96, act: () => turn(-1) },
    { id: 'right', name: 'Turn right', edge: 1, bare: 1, x: 360, y: 60, w: 24, h: 96, act: () => turn(1) },
    { id: 'captain', name: 'The man in the hat', ...on('captain', 56, 50, 118, 112), bare: 1, act: doCaptain },
    { id: 'ears', name: 'Evidence box', x: 190, y: 140, w: 66, h: 42, bare: 1, when: () => f.dir === 'captain' && f.p13, act: doEars },
    { id: 'window', name: 'Window', ...on('captain', 296, 4, 64, 108), act: () => talk('adam', 'Bars, and behind the bars, rain.', 'adam', f.p13 ? 'The house across the street has no curtains any more. And no typewriters, I suppose.' : 'Somebody across the street is packing a typewriter into a car.') },
    { id: 'box', name: 'Shelf', ...on('files', 84, 90, 34, 26), act: () => absent('box', 'Boxes for 1968, 1969, 1971. And between them a clean square in the dust.', 'So there was a 1970. That’s the year he was laughed out of his job.') },
    { id: 'face', name: 'Bare wall', ...on('files', 168, 28, 40, 40), act: () => absent('face', 'A pale patch, and a nail that’s still bright.', 'Somebody took a photograph down this week, and didn’t think of the wall.') },
    { id: 'name', name: 'Card drawer', ...on('files', 207, 144, 76, 40), act: () => absent('name', '“Stone: see Stein.” And there is no card for Stein.', 'They took the card, and forgot the one that points to it.', 'Who’s Stein?') },
    { id: 'page', name: 'Father’s file', ...on('table', 86, 86, 118, 56), act: () => absent('page', 'Eleven. Twelve. Fourteen.', 'Every page is numbered by hand. Whoever took thirteen hoped that nobody would count.') },
    { id: 'basket', name: 'Waste basket', ...on('table', 274, 120, 92, 92), act: doBasket },
    { id: 'exit', name: 'Steel door', ...on('table', 226, 0, 130, 110), act: () => say('adam', 'There’s a man outside it with a chair and a newspaper. He’s been on the same page since I came.') }
  ],
  office: [
    { id: 'left', name: 'Turn left', edge: -1, bare: 1, x: 0, y: 60, w: 24, h: 96, act: () => turn(-1) },
    { id: 'right', name: 'Turn right', edge: 1, bare: 1, x: 360, y: 60, w: 24, h: 96, act: () => turn(1) },
    { id: 'judith', name: 'Judith', ...on('judith', 98, 28, 90, 120), act: doJudith },
    { id: 'clip', name: 'Newspaper cutting', ...on('judith', 260, 170, 42, 26), act: doClip },
    { id: 'visa', name: 'Envelope', x: 302, y: 170, w: 52, h: 30, when: () => f.dir === 'judith' && !f.ticket, act: doVisa },
    { id: 'tea', name: 'Teacup', ...on('judith', 210, 156, 44, 34), act: () => talk('adam', 'Her tea. Half finished.', 'adam', 'Lipstick on the rim. The same shade as a cup in Cambridge. Plenty of people wear red.') },
    { id: 'heads', name: 'Plaster heads', ...on('judith', 262, 20, 96, 120), act: () => say('adam', 'Casts. The originals went back, or were lost, or never existed. She keeps them in no particular order. It’s agony.') },
    { id: 'bench', name: 'Clay on velvet', ...on('bench', 154, 110, 72, 54), act: doBench },
    { id: 'sheets', name: 'Statues under sheets', ...on('bench', 90, 4, 150, 100), act: () => say('adam', 'Everything here is waiting for somebody to decide what it is.') },
    { id: 'leave', name: 'Leave', bare: 1, x: 28, y: 196, w: 60, h: 20, act: leaveMuseum }
  ],
  hall: [
    { id: 'front', name: 'Front door', x: 160, y: 34, w: 72, h: 110, sx: 176, sy: 178, act: async () => { if (f.called) return say('adam', 'Rain. Nobody. I’ve started listening for cars.'); if (f.gotPkg) return say('adam', 'Whoever it was has gone. They were in a hurry not to be thanked.'); if (f.opened) return say('adam', 'Nobody. Just rain, and that.'); sfx.latch(); sfx.door(); f.opened = 1; A.mood(); S.car = 0; sfx.car(); for (let i = 0; i <= 40; i++) { S.car = i / 28; await wait(45); } S.car = null; await talk('adam', 'Hello?', 'adam', 'Black car. No lights, no plates. No manners.', 'adam', 'They’ve left something on the step.'); } },
    { id: 'pkg', name: 'Package', x: 178, y: 143, w: 36, h: 24, sx: 164, sy: 184, face: 1, when: () => f.opened && !f.gotPkg, act: async () => { await still('parcel'); await talk('adam', 'No sender. No note. Just my name.', 'adam', 'Posted in Prague, on the twenty-fourth of October. Two weeks. That’s slow, even for them.'); unstill(); f.gotPkg = 1; f.opened = 0; sfx.latch(); A.mood(); give('package'); await talk('adam', 'I know this handwriting. This is from my father.', 'adam', 'Six years, and he sends a parcel. No.', 'adam', 'I’ll ring him.'); } },
    { id: 'mirror', name: 'Mirror', x: 250, y: 46, w: 32, h: 40, sx: 262, sy: 180, act: () => say('adam', 'Thirty-three. The glasses add ten years. The hair takes them off again.') },
    { id: 'portrait', name: 'Portrait', x: 18, y: 42, w: 38, h: 46, sx: 74, sy: 180, act: () => say('adam', 'My mother’s father. Father had no pictures of his own side. I asked once. He changed the subject to Assyria.') },
    { id: 'post', name: 'Unopened post', x: 88, y: 112, w: 40, h: 14, sx: 112, sy: 180, gx: 98, act: () => say('adam', 'Gas. Electric. The British Library, politely furious.') },
    { id: 'up', name: 'Upstairs', x: 288, y: 60, w: 96, h: 118, sx: 296, sy: 182, act: () => go('studio', 187, 180, 1) }
  ],
  square: [
    { id: 'sweeper', name: 'Street sweeper', x: 100, y: 106, w: 32, h: 76, sx: 154, sy: 190, face: -1, act: talkSweeper, use: { matches: () => f.wall ? giveFire() : talk('adam', 'I’ve got matches.', 'sweeper', 'Congratulations. Now find something worth looking at.'), scotch: () => say('sweeper', 'At my age I need no help falling over.'), walkman: () => say('sweeper', 'I have already music. It is called silence.'), photo: () => talk('sweeper', 'Ah. Seventeen. Pulled down in 1906.', 'sweeper', 'Through the arch. Take fire.') } },
    { id: 'captain', name: 'Man in the hat', x: 252, y: 106, w: 32, h: 78, sx: 232, sy: 188, face: 1, act: talkCaptain, use: { scotch: bribe, walkman: bribe, photo: () => say('captain', 'I have the same photograph. Mine is only a wall.') } },
    { id: 'lamp', name: 'Old lantern', x: 131, y: 152, w: 15, h: 24, sx: 156, sy: 184, face: -1, when: () => !f.lantern, act: () => say('adam', f.wantFire ? 'She’s lending it to me. It’s no use until I have fire to put in it.' : f.wall ? 'A proper flame lantern. I should ask her for it.' : 'A paraffin lantern, unlit. It belongs to the sweeper.') },
    { id: 'syn', name: 'Old-New Synagogue', x: 30, y: 20, w: 120, h: 96, sx: 70, sy: 182, act: () => talk('adam', 'The Old-New Synagogue. Seven centuries old. They say what’s left of the Golem is up in the attic.', 'adam', 'They also took the ladder away. People who don’t believe in things don’t take the ladder away.').then(() => { learn('synagogue'); learn('attic'); }) },
    { id: 'clock', name: 'Town Hall clock', x: 249, y: 33, w: 27, h: 25, sx: 240, sy: 184, act: async () => { await talk('adam', 'The Jewish Town Hall. The numbers are Hebrew letters, and the hands go backwards.', 'adam', 'Not backwards. From the right. It’s everybody else who’s doing it wrong.'); learn('clock'); } },
    { id: 'poster', name: 'State poster', x: 287, y: 102, w: 28, h: 38, sx: 306, sy: 186, act: () => say('adam', '“With the Soviet Union for all time.” Somebody has pencilled in “until Friday”.') },
    { id: 'arch', name: 'Through the arch', x: 332, y: 112, w: 36, h: 54, sx: 350, sy: 178, edge: 1, act: async () => { if (!f.q17 && !f.lane) return talk('adam', 'There are half a dozen lanes through there, and no signs.', 'adam', 'The street sweeper looks as if she’d know. I’ll ask about number 17.'); await go('lane', 40, 188, 1); if (!f.lane) { f.lane = 1; night(); await talk('adam', 'The numbers go fifteen, nineteen. Between them, a wall.', 'adam', 'And my photograph matches it stone for stone, except for the door.'); } } }
  ],
  lane: [
    { id: 'wall', name: () => f.lit ? 'Number 17' : 'Blank wall', x: 160, y: 54, w: 74, h: 112, sx: 180, sy: 180, gy: 122, face: 1, act: async () => { if (f.lit) return doorAgain(); if (has('lantern')) return lightWall(); f.wall = 1; await talk('adam', 'My torch shows me plaster and stone. Father wrote “by flame, not by lamp”.', 'adam', has('matches') ? 'A match goes out in the rain. I need something to put the flame in.' : 'I need a real flame.'); }, use: { lantern: () => f.lit ? doorAgain() : lightWall(), matches: () => { f.wall = 1; return say('adam', 'Out in a second. But for that second there was a hinge.'); }, photo: () => talk('adam', 'Same stones. Same lion. The photograph has a door and the street does not.'), seal: () => say('adam', 'The lion above matches the seal. The seal is almost too hot to hold.') } },
    { id: 'lion', name: 'Stone lion', x: 174, y: 6, w: 44, h: 42, sx: 196, sy: 180, act: () => say('adam', 'A lion with its eyes shut. Same as the seal. Loew: lion.') },
    { id: 'graves', name: 'Old Jewish Cemetery', x: 24, y: 128, w: 70, h: 32, sx: 60, sy: 178, gx: 80, act: async () => { await go('cemetery', 44, 192, 1); if (!f.cem) { f.cem = 1; night(); await talk('adam', 'They ran out of ground, so they stacked the centuries. Graves on graves on graves.', 'adam', 'No two stones agree on which way is up.'); learn('cemetery'); } } },
    { id: 'back', name: 'Back to the square', x: 0, y: 160, w: 26, h: 54, sx: 32, sy: 190, edge: -1, act: () => go('square', 346, 182, -1) }
  ],
  cemetery: [
    { id: 'hands', name: 'Stone with two hands', x: 26, y: 126, w: 34, h: 50, sx: 48, sy: 184, act: () => sign('hands', 'Two hands, fingers parted. The priestly blessing. A Kohen lies here.') },
    { id: 'pitcher', name: 'Stone with a pitcher', x: 74, y: 130, w: 32, h: 49, sx: 88, sy: 185, act: () => sign('pitcher', 'A pitcher. A Levite, whose family poured water over the priests’ hands.') },
    { id: 'grapes', name: 'Stone with grapes', x: 118, y: 123, w: 32, h: 52, sx: 132, sy: 184, act: () => sign('grapes', 'Grapes. A full life, a fruitful one. Or somebody who was good company.') },
    { id: 'goose', name: 'Stone with a goose', x: 164, y: 126, w: 34, h: 52, sx: 178, sy: 185, act: async () => { await talk('adam', 'A goose and a star. Gans is German for goose: David Gans, astronomer and historian.', 'adam', 'He was the rabbi’s pupil. He won’t be far from his teacher.'); learn('gans'); } },
    { id: 'tomb', name: () => f.known ? 'Rabbi Loew’s tomb' : 'Tomb like a small house', x: 206, y: 84, w: 126, h: 94, sx: 244, sy: 188, gx: 249, gy: 102, act: doTomb, use: { seal: async () => { f.known = 1; await say('adam', 'The same lion. The seal is purring, if clay can purr.'); learn('lion'); }, notebook: ITEMS.notebook.look, lantern: doTomb } },
    { id: 'moon', name: 'Moon', x: 58, y: 16, w: 26, h: 26, sx: 78, sy: 188, act: () => say('adam', 'Nearly full, whenever the rain lets me see it. The Hebrew months begin with the new moon, so it must be the middle of one.') },
    { id: 'out', name: 'Back to the lane', x: 0, y: 178, w: 24, h: 36, sx: 28, sy: 194, edge: -1, act: () => go('lane', 62, 180, 1) }
  ],
  cellar: [
    { id: 'gate', name: () => f.cellarOpen ? 'Open door' : 'Stone door', x: 152, y: 36, w: 88, h: 128, sx: 176, sy: 182, gy: 72, face: 1, act: finalDoor, use: { seal: finalDoor, notebook: ITEMS.notebook.look } },
    { id: 'keeper', name: 'The Keeper', x: 243, y: 104, w: 34, h: 80, sx: 226, sy: 188, face: 1, act: talkKeeper, use: { photo: () => say('keeper', 'I took it. In 1905. Do not count.'), seal: () => say('keeper', 'Not to me. To the door.') } },
    { id: 'scrolls', name: 'Buried books', x: 24, y: 40, w: 84, h: 110, sx: 72, sy: 180, act: () => talk('adam', 'A genizah. Worn-out books, buried because you can’t throw away a holy word.', 'adam', 'I could spend my life in here. I have a feeling somebody has.').then(() => learn('genizah')) }
  ]
};

// what we made up, naming only the people the player has already met
const madeUp = () => { const n = ['Adam', 'his father', 'Judith', 'Růžena', 'the captain', 'the Keeper'], late = f.f10, v = f.arrived; if (v) n.push('Ester', 'Natan', 'everyone in the village'); if (f.f9) n.push('the colonel'); n.push('Lila');
  return `${n.slice(0, -1).join(', ')} and ${n.at(-1)} are invented. So are number 17, the clay seal, the door below it and the five clay pieces. The inscription on the rabbi’s tomb in this game is shortened, and the year on the real one never needed Adam’s help.` + (madeUp.more || []).map(([when, s]) => when() ? ' ' + s : '').join(''); };
Object.defineProperty(NOTES.invented, 2, { get: madeUp });
// things from the satchel that a sensible person would try
const takes = (room, id, map) => { const h = SPOTS[room].find(s => s.id === id); h.use = { ...h.use, ...map }; };
takes('studio', 'desk', { package: doDesk, notebook: doDesk, page: doDesk, seal: doDesk, photo: doDesk }); takes('studio', 'phone', { package: doPhone, notebook: doPhone });
takes('studio', 'door', Object.fromEntries(['package', 'seal', 'page', 'photo', 'notebook'].map(i => [i, () => SPOTS.studio.find(s => s.id === 'door').act()])));
takes('office', 'judith', { seal: doJudith, photo: doJudith, page: doJudith, package: doJudith, notebook: () => talk('judith', 'That’s his hand. No. Put it away. I’d only read it.') });
takes('office', 'bench', { seal: () => f.jud ? f.thumb ? say('adam', 'Side by side it’s obvious. Hers was made. Mine was dug up.') : doBench() : doBench() });
takes('square', 'lamp', { matches: () => f.wall ? giveFire() : say('adam', 'It’s her lantern, and I haven’t anything to look at with it yet.') });
takes('square', 'sweeper', { seal: () => talk('sweeper', 'Put it back in your pocket. It is not a thing for the street.'), page: () => talk('sweeper', 'I read faces and leaves. Show it to somebody older.'), notebook: () => talk('sweeper', 'Truth stands on three legs. Yes. He said it also.'), lantern: () => say('sweeper', 'Not here. At the wall.') });
takes('square', 'captain', { seal: () => talk('captain', 'I have not seen this. If I had seen it, I would have to write it down.'), page: () => talk('captain', 'I have read it. Before you did.'), notebook: () => talk('captain', 'A father’s notebook. No, Doctor. Even I have a lower limit.'), matches: () => say('captain', 'Keep them. I have a drawer.') });
takes('cellar', 'keeper', { notebook: () => talk('keeper', 'He wrote small. He was always afraid of using up the paper.'), page: () => talk('keeper', 'Keep it. Read it again when you are less clever.'), toe: () => talk('keeper', 'No. I have given it once. My arms are tired.'), lantern: () => talk('keeper', 'Růžena’s. So she thinks well of you.') }); takes('cellar', 'gate', { page: finalDoor });
takes('archive', 'captain', { photo: () => say('captain', 'I have the same photograph. Mine is only a wall.'), toe: () => talk('adam', 'He’d have to write it down. I’ll leave it in my pocket.'), notebook: () => talk('captain', 'I have my own copy.') });

const GOALS = {};
function goal() {
  const r = S.room; if (GOALS[r]) return GOALS[r](); if (r === 'study') { // three hints for each thing still to find
    if (f.notebook) return 'Out, before somebody sees the light. The door.'; if (allFound()) return f.dir === 'chair' ? 'It’s putting out its tongue. At what?' : 'Father’s chair, the one at his desk. I should sit where he sat.';
    const id = LOST.find(l => !found(l[0]))[0], n = f.hintN = Math.min(3, (f.hintN || 0) + 1), H = { machine: ['Something here wants to talk.', 'It’s on the desk, right of the middle. There’s a red light.'], knife: ['His hands were covered in clay. So where is it?', 'Near the front edge of the desk, just below the answering machine.'], drawer: ['Somebody took something from the desk.', 'Below the desktop, on the right.'], gap: ['Four thousand books, and one of them isn’t there.', 'Look along the bookcase for a dark slot.'], cup: ['He wasn’t alone.', 'Over by the fire. Look along the mantelpiece.'], tag: ['Something here belonged to a child, and not to me.', 'In the corner between the door and the fire.'] }[id];
    if (n === 3) S.lit = id; return n < 3 ? H[n - 1] : 'There. I can see it from here.' + (AT[id].when() ? '' : ' If I turn round.');
  }
  if (r === 'archive') {
    if (f.free) return 'My passport is on his desk. So is something else.'; if (f.p13) return 'The box on his desk.'; if (f.deal) return 'Page thirteen. The basket by the table.'; const id = ABSENT.find(l => !found(l[0]))?.[0]; if (!id) return 'I know what’s missing. He’s behind the desk.';
    const n = f.hintN = Math.min(3, (f.hintN || 0) + 1), H = { page: ['Somebody took a page out of the file. The numbers will show it.', 'The file is on the table, under the lamp.'], face: ['Something used to hang in here.', 'Look at the bare wall between the shelves and the card cabinet.'], box: ['Boxes stand in order of year. Is every year there?', 'The shelves on the left, halfway up. One place is dark.'], name: ['A card can go missing. The card that points to it may not have.', 'The big cabinet. One drawer has been left open.'] }[id], v = { page: 'table' }[id] || 'files';
    if (n === 3) S.lit = id; return n < 3 ? H[n - 1] : 'There. I can see it from here.' + (f.dir === v ? '' : ' If I turn round.');
  }
  if (r === 'office') { if (f.ticket) return 'Home, then the airport.'; if (!f.jud) return 'I should give it all to Judith.'; if (!f.thumb) return 'The clay on her bench, behind me.'; if (!f.offer) return 'I found her three mistakes. Now she can take the seal.'; return f.clip && f.visa ? 'I’ve read her desk. She knows I have.' : 'The cutting and the envelope, on her desk.'; }
  if (r === 'studio' || r === 'hall') {
    if (!f.brushed) return 'The papyrus on my worktable won’t clean itself.'; if (!f.opened && !f.gotPkg) return 'Somebody rang. The front door is downstairs.'; if (!f.gotPkg) return 'There’s a package on the step.'; if (!f.called) return 'I should ring Father. The telephone is under the window.'; if (!f.notebook) return 'His rooms in Cambridge. There’s a late train. The door.'; if (!f.seal) return 'Now the package, at my worktable.'; if (!f.under) return 'Something is showing through the tear in the page Father sent.'; if (!f.ticket) return 'Take it all to Judith, at the museum. The door.'; if (!f.packed) return 'One gift for the East: the Scotch or the Walkman. Then the door.'; return 'Time to leave for Prague.';
  }
  if (r === 'cemetery' && f.blessed) return 'Back to the lane, and the wall.'; if (r === 'cemetery' && !f.blessed) return f.known ? 'The year on the rabbi’s stone has worn away. That I can mend.' : 'The signs say who lies here. Loew means lion.'; if (r === 'cellar' && f.cellarOpen) return f.toe ? 'He was going to tell me about the boy with the lamp. The open door.' : 'Something is lying behind that door, wrapped in a cloth.'; if (r === 'cellar') return 'The stone door. First, middle, last, read from the right.'; if (f.lit) return 'Knock.'; if (has('lantern') && f.refused && !f.blessed) return 'I should greet the householder first. The cemetery gate is in the lane.'; if (has('lantern')) return 'Take the lantern through the arch, to the blank wall.'; if (has('matches')) return f.wall ? 'The sweeper has the lantern. I have the fire.' : 'Through the arch. Let’s see this wall.'; if (!f.wall) return 'Number 17 should be through the arch. Look at the wall there.';
  if (!f.wantFire && !f.asked) return 'I need a flame. The sweeper has an old lantern.'; return f.asked ? `He wants something Western. I have the ${f.gift === 'scotch' ? 'Scotch' : 'Walkman'}.` : 'The man in the hat smokes. He’ll have matches.';
}

// ---- title, prologue, boot ---------------------------------------------------
async function toTitle() { unstill(); S.f = {}; S.inv = []; S.held = null; S.prologue = 0; enter('title'); G.fadeTo = 0; $('title').hidden = false; body.classList.add('atTitle'); $('bCont').hidden = !load(); tidy(); }
async function newGame() {
  A.init(); script(async () => {
    await fade(1); $('title').hidden = true; body.classList.remove('atTitle'); S.f = {}; S.inv = []; S.prologue = 1; await card('Prague', 'November 1989. The middle of the night.'); enter('lane', 34, 190, 1); drawBag(); await uncard(); await fade(0); await walkTo(128, 186); await talk('adam', 'This is the address.'); await still('photo'); await talk('adam', 'The arch. The stones. The number. It matches.', 'adam', 'Good. That’s the part that worries me.'); unstill(); await walkTo(178, 180); await knock(1);
    unstill(); G.fade = G.fadeTo = 1; G.fadeRGB = '0,0,0'; await card('Three days earlier', 'London. Monday 6 November 1989.'); S.prologue = 0; enter('studio', 236, 182, 1); pose(3, 0); await still('studio'); await uncard(); await fade(0);
    await talk('adam', 'Everything has its place. Every tool, every box, every hour.', 'adam', 'It’s other people who don’t.'); unstill(); pose(null, 0);
  });
}
// a save from the end of an older chapter goes straight on into the next one
function resume(d) { if (!d || !d.room || !ROOMS[d.room] || d.room === 'title') return false; A.init(); S.f = d.f || {}; S.inv = d.inv || []; S.prologue = 0; $('title').hidden = true; body.classList.remove('atTitle'); enter(d.room, d.x, d.y, 1); if (f.end) script(async () => { G.fade = G.fadeTo = 1; const on = { 7: toHills, 8: toCrossing, 9: toLila }[f.end]; await (on || endCard)(); }); else if (f.out && !f.done && d.room === 'lane') script(takePassport); else if (f.f9 === 2 && !f.f10 && d.room === 'cell') script(morning9); else if (f.ears && !f.free && d.room === 'archive') { f.free = 1; f.dir = 'captain'; refresh(); } return true; } // a scene that was cut off in the middle starts again
// a new game asks first; the furthest place is put aside, see chapters.js
let sure = 0; const unsure = () => { clearTimeout(sure); sure = 0; $('bNew').textContent = 'New game'; };
$('bNew').onclick = e => { e.stopPropagation(); if (G.busy) return; if (load() && !sure) { $('bNew').textContent = 'Start from the beginning?'; sure = setTimeout(unsure, 6000); return; } unsure(); putAside(); newGame(); };
$('bCont').onclick = e => { e.stopPropagation(); resume(load()); };
$('bNotes').onclick = () => { A.init(); openNotes(); }; $('bClose').onclick = () => $('notes').close();
$('bGoal').onclick = () => { A.init(); if (!G.busy && S.room !== 'title') script(() => say('adam', goal())); };
$('bMute').onclick = () => { A.init(); A.muted = !A.muted; if (A.ctx) A.out.gain.value = A.muted ? 0 : .8; $('bMute').textContent = A.muted ? 'Sound off' : 'Sound on'; $('bMute').setAttribute('aria-pressed', A.muted); };

(async () => {
  const fonts = Promise.all([document.fonts.load('16px Digits', '0123456789'), document.fonts.load(`700 20px "Frank Ruhl Libre"`, 'אמת'), document.fonts.load('400 40px "Jacquard 24"'), document.fonts.load('400 16px "Pixelify Sans"')]).catch(() => { });
  if (document.readyState === 'loading') await new Promise(r => addEventListener('DOMContentLoaded', r)); // the later chapters’ files too
  await artReady; await Promise.race([fonts, new Promise(r => setTimeout(r, 2500))]); await toTitle(); requestAnimationFrame(loop);
  const go = d => resume(d); if (!chapterAfterReload()) window.claude?.hot?.ready ? window.claude.hot.ready(go) : go(window.claude?.hot?.data);
  if (DEVMODE) { const s = document.createElement('script'); s.src = 'dev.js'; body.append(s); }
})();
