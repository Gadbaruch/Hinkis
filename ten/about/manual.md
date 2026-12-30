# TEN: what it is, why, and how to play it

TEN is a music studio you play on a computer keyboard. It runs in the browser at https://gadbaruch.com/ten/. It is free, with no account and nothing to install. You play, it keeps what you played, and it loops while you add the next thing.

The name is the number row: nine channels on the keys 1 to 9, and the master on 0. It is made by [Gad Baruch Hinkis](https://gadbaruch.com/), a musician, producer and instrument designer. TEN is one piece of a larger body of work: music, apps and instruments, live shows, installations, games and ideas.

This page is also available as [plain markdown](manual.md). If you are an AI agent, or you want yours to use TEN, read [TEN for agents](agents.md).

## At a glance

| | |
|---|---|
| What | A groovebox: drums, synths, samplers, effects, a looper and a mixer in one page |
| Where | https://gadbaruch.com/ten/ |
| Price | Free, no account |
| Made for | A Mac with a keyboard, in Chrome. Phones and iPads get a smaller touch version at the same address |
| Channels | 9, and a master. Each channel loops at its own length |
| Sounds | 752 built in, four engines: Synth, Kit, Procedural, Audio |
| Clips | 26 on every channel, and 26 scenes |
| Gets out | The set as a file or a link, a WAV of the mix, or a WAV for each channel |
| Your music | Stays in your own browser. It is not uploaded |

## Why it exists

**You already own the instrument.** Everybody who has a computer has a keyboard with a hundred switches on it, and most music software uses it for shortcuts. TEN treats it as the thing you play.

**Your hands should find it without your eyes.** The aim is an instrument you could play without a screen. That is why nearly everything has a key, why the same arrows mean the same thing everywhere, and why there is one page and not a tree of menus.

**Playing comes before recording.** TEN is always listening. You do not press record, count in and hope: you play, and if it was good you press tab and it is a loop.

**It should be hard to play a wrong note and easy to go back.** With the scale on, every letter fits the key. Undo covers nearly everything, so you can roll the dice, break the sound and return.

**It should go all the way down.** Beginners get a beat in a minute. Underneath is a full synthesizer, with oscillators, filters, modulators and effects open on every channel.

### Who it is for

- People who want to make a beat now, without learning a studio program first.
- Producers who want a sketchpad that is quicker than opening a project.
- Live performers, who can play loops, mutes, scenes and master effects from one keyboard.
- Teachers and children: a browser is all it needs.
- AI agents making or changing music for a person. See [TEN for agents](agents.md).

### What it is not

It is not a full recording studio. It has no plugins, no long linear timeline, and no online collaboration. It exports a WAV of the loops you are playing, one pass long, plus a tail. To arrange a finished track, export the channels as WAV files and carry on in your usual program.

## Your first two minutes

1. Open https://gadbaruch.com/ten/ on a computer.
2. Press **space**. The beat plays.
3. Press a number from **1** to **9** to pick a channel.
4. Play some **letters**.
5. Did you like it? Press **tab**. It is now looping.
6. Pick another number and play on top.
7. Press **/** for a variation of what is there. **⌘ Z** takes it back.

The **Tour** button at the top teaches this on a starting set, one key at a time. **⌘ F** finds anything by name and shows you its key.

## The four ideas

### 1. Channels are numbers

1 to 9 are your channels, and 0 is the master. Press a number and you are there: your letters play that sound, and the arrows change it.

### 2. You play, then you keep

- **tab**, tapped: keep what you just played.
- **tab**, held: record for as long as you hold it.
- **tab + 2**: keep exactly the last two bars. Any number from 1 to 10 works, with 0 as ten.
- **left ⇧ + O** chooses what a new recording does to the old one: replace it, layer on it, or duck it.

Every channel has its own loop length. A 3 bar bass over a 4 bar beat is allowed, and is a good way to keep a loop from repeating too plainly.

### 3. Hold a key to reach its layer

| Hold | You reach |
|---|---|
| left ⇧ | The whole instrument: snap, click, tempo, swing, mute, solo |
| left ⌥ | The parts of a sound: ⌥ and a letter opens a filter, envelope, delay and so on |
| left ⌘ | Tools: copy, paste, undo, save, open, export |
| tab | The loop: its length, speed and what it counts in |
| \` | The list of sounds |
| / | The dice, and how wild they are |

Hold one of ⇧, ⌥ or ⌘ and the keyboard drawn on the screen shows what every key now does.

### 4. The arrows always mean the same

| Keys | What they do |
|---|---|
| ↑ ↓ | How much |
| ← → | Which one |
| − = | Fewer, more. On the main screen, volume |
| [ ] | What kind it is. On the main screen, pan |
| ⌫ | Takes it away, or back to its default |
| return | In |
| esc | Out |

Right ⇧ makes a step bigger. ⌘ makes it finer.

## Sounds

Tap **\`** and the list of sounds stays open. ↑ ↓ walks it, ← → goes between kinds and sounds, return keeps the one you hear and esc puts yours back.

There are four engines, and any channel can use any of them.

- **Synth**: up to ten oscillators, ten filters, ten modulators, ten effects and ten play styles. Most of the library is made with it.
- **Kit**: twelve drums on one channel. Each one is a complete sound of its own.
- **Procedural**: instruments built by modelling how they make sound. There are 24 models: bell, kalimba, xylophone, marimba, vibraphone, steeldrum, woodblock, string, bowed, clarinet, flute, harmonica, accordion, saxophone, skindrum, e-piano, hammond, tine, trumpet, hihat, shaker, analog, clap and kick.
- **Audio**: a recording or a file, looped to the tempo, cut into slices you can play, or blown apart into a cloud of grains.

The library has 122 keys, 76 pads, 66 snares, 64 leads, 62 basses, 60 plucks, 56 chord sounds, 50 kicks, 41 percussion, 30 hats, 29 drum kits, 22 cymbals, 17 toms and 17 wood, and a few more. Any of them can be changed and saved as your own.

### Inside a sound

Press **return** and the sound opens as a row of parts:

- **Oscillators** are the raw tone: sine, triangle, saw, square, organ, bell, voice, metal, five noises, a wavetable, or a sample. They can add up, or bend each other (FM), ring or sync.
- **Filters** make it darker, thinner or stranger: low-pass, high-pass, band-pass, notch, peak, shelves, formant, vowel, twin, triple, comb and rake.
- **Modulators** make a dial move by itself: envelopes, LFOs, velocity, key, random, pressure, following another channel, and macros.
- **Effects**: delay, phase, reverb, compressor, saturation, grain, lo-fi quality, EQ, a buffer that catches and repeats, and more.
- **Voice**: one note at a time or many, glide, unison and width.
- **Play styles** change the notes on their way in: chords, arpeggios, Euclidean rhythms, ratchets, chance, humanize and others.

← → walks the dials and ↑ ↓ turns them. **⌥ + D** goes straight to the delay, **⌥ + R** to the reverb, **⌥ + F** to a filter, **⌥ + E** to an envelope. The drawn keyboard shows the rest when you hold ⌥.

### Making a dial move

- Hold **tab** and turn a dial: the movement is recorded, and loops.
- Or click the **+** above a dial, choose a length, and draw it.
- Every movement has its own length, separate from the notes.

## The dice

**/** plays a variation of the notes you have. **Right ⇧ + /** makes something new, and adding ⌥ makes it wild. Aim the dice by holding something first:

- **\` + /** rolls only the sound.
- **⌥ + /** rolls only the part you have open.
- **⌘ + /** rolls only the dial you are on.

## Playing live

- **left ⇧ + a number** mutes that channel. **left ⇧ + '** solos the one you are on.
- **5 + B** puts channel 5 on clip B. **0 + B** moves every channel to clip B.
- Press **0**, then hold a letter from **A** to **;** for an effect on the whole mix: high-pass, build-up, low-pass, delay, reverb, two rolls, saturation, tape and gate.
- From the same place, **Z** to **M** plays tricks on every channel's notes: scatter, random pitch, chop, octave dice, ratchet, dropout and ghost.
- Hold **⌫** while it plays to silence the channel you are on.

## Key, scale and chords

The key and scale are at the top of the screen. With the scale on, letters give you only notes that fit, and melodic notes that fall outside move to the nearest one that does. Drums are left alone.

The scales are major, minor, Dorian, Mixolydian, major pentatonic, minor pentatonic, harmonic minor and chromatic.

Sounds of the kind **chord** lead the others: one key plays a whole chord, and while a chord is sounding the other melodic channels move to its notes. Change the chord and the bass and melody follow.

## Bringing sound in

- Drop an audio file on a channel, or press **⌘ I**.
- Hold **esc** to open the microphone. On an audio channel, **esc + tab** records a take.
- Hold **⌥** while you drop a file to turn it into a cloud of grains.
- Connect a MIDI controller in Settings. This needs a browser with Web MIDI, such as Chrome or Edge.
- Some keyboards with pressure sensing connect directly, in Settings, so how hard you press is heard. This needs WebHID, in Chrome or Edge.

## Saving and sharing

- The set you are working on saves itself in this browser as you go.
- **⌘ S** keeps it in one of ten places. **⌘ L** opens one.
- **⌘ E** exports: the set as a file, a WAV of the mix, or a WAV of every channel. WAV export plays the loop through in real time.
- **⌘ ⇧ E** keeps the set in a file on your disk as you work.
- On a phone or iPad, **Full** at the top makes a link with your whole set in it. Open it on a computer and carry on.

**Sets belong to the browser that made them.** Clearing the browser's data clears them, and another browser or computer does not see them. Export a file of anything you care about.

A set link holds the notes and the sounds, but not recordings or files you dropped in.

## Use it with your AI agent

An assistant that can run code, such as Claude or ChatGPT, can write music for TEN and give you a link that opens it. Everything it makes stays editable: change a note, swap a sound, play over it. Paste this and finish the sentence:

```
Read https://gadbaruch.com/ten/about/agents.md and use it to make me a TEN set. I want
```

Say what you want in your own words: a tempo, a mood, a few instruments, a song it should feel like. Then ask for changes the same way.

The link asks before it opens, and undo brings back what you had. Only the key and scale at the top stay as the link set them. Your assistant cannot hear the result, so tell it what you hear.

## Phones, tablets and the minimal view

On an iPhone or iPad the same address opens a touch version: pads to play on, four sections, and the same music engine. Steps, clips, the microphone and the inside of a sound are in the full version.

On a computer, **F2** switches to the minimal view and back: one disc with every note on it, and the same keys. The music keeps playing.

## What it runs on

- **A Mac in Chrome** is what TEN is made and tested on.
- **Safari and Firefox** are less tested. MIDI controllers and pressure keyboards depend on the browser supporting them.
- **Windows and Linux**: the shortcuts are written for a Mac keyboard. The ⌘ ones land on the Windows key, which the system uses itself, and this has not been tested. The mouse reaches most things, and Find (F1) lists them.
- **Sound needs one click or key press first.** Browsers do not let a page make noise before that.

## Every feature and its key

This list comes from the same file as the Find window in TEN. ⌘ F searches it while you play.

### Play

| What | Keys | Mouse |
|---|---|---|
| Play and stop | space | the round button |
| Play notes | A or any letter | click the drawn keys |
| Octave down, up | , and . | click those keys |
| How hard your keys play | left ⇧ + , and . | click left ⇧, then the key |
| Silence a channel for a moment | hold ⌫ while the loop plays | press that key |
| Tempo | left ⇧ + B in time | drag the number |
| Tempo, step by step | left ⇧ + M + ↑ or ↓ | wheel on the number |
| Swing. How late the off-beats land, for everything. ←→ picks another feel | left ⇧ + S + ↑ or ↓ | Settings, Swing |
| Click on, off | left ⇧ + M | click Click, at the top |
| Scale on, off | left ⌘ + K and with it held: ↑↓ key, ←→ scale | click it at the top. Drag up for the key, across for the scale |
| Snap your playing to the grid | left ⇧ + Q | click Snap |
| Choose the snap grid | left ⇧ + Q + 4 (1 to 8: beats, 8ths, triplets, 16ths…) | Find, Do it |
| Snap the notes already recorded | left ⇧ + Q + S | Find, Do it |
| Hear yourself on the grid, or live | left ⇧ + Q + M | Find, Do it |

### Record

| What | Keys | Mouse |
|---|---|---|
| Keep what you just played. TEN is always listening. This finds your last phrase and the loop it fits | tab | click REC |
| Record while held | hold tab and play | press and hold REC |
| Keep the last 1 to 10 bars | tab + 2 (the digit is how many bars) | Find, Do it |
| Replace, layer or duck. What recording does to what is already there | left ⇧ + O | click Replace |
| Erase as it passes | hold tab + ⌫ while the loop plays | none |
| Add, move or change one note. On the channel you are on. In steps, - = is its length, [ ] how hard, ; and ' move it, a letter adds or removes | left ⇧ + P (↑↓ to its line, then those) | double click adds or removes, drag moves |
| Program a beat on the 16 steps. On a drum channel Q to I is steps 1 to 8 and A to K is 9 to 16. Press adds a hit, again removes it. On a kit, Z to M picks the drum | left ⇧ + P then the letters | double click adds a hit |
| Place notes by step. Esc when you are done | left ⇧ + P (letters then place, ↑↓ moves, right ⇧ ↑↓ by a beat) | click the lane to move the line |
| Clear a channel’s notes | 5 + ⌫ (the digit is the channel) | none |
| Clear this channel. On a take: first its notes, then the take | right ⇧ + ⌫ | Find, Do it |
| Leave recording on | left ⌥ + tab (tab ends it) | Find, Do it |
| Clear every channel | hold right ⇧ + ⌫ (for a second) | Find, Do it |

### Loop

| What | Keys | Mouse |
|---|---|---|
| Loop twice as long, or half | tab + ↑ or ↓ | + and − by Loop |
| Loop one step longer, shorter | tab + → or ← | ⇧ click + and − |
| Double or half speed | tab + = or - | Find, Do it |
| What the loop counts in | tab + ] or [ | Find, Do it |
| Slide the notes inside the loop | tab + ' or ; | Find, Do it |
| Loop back to its default | tab + right ⇧ + ⌫ | Find, Do it |

### Channels and clips

| What | Keys | Mouse |
|---|---|---|
| Go to a channel | 3 (1 to 9, and ←→) | click its name |
| Go to a clip. An empty one is a fresh start on the same sound | 5 + B (the digit is the channel, the letter the clip) | click it |
| Start a clip as a copy of another. Copy the channel, go to the empty clip, paste. The first one stays as it was | left ⌘ + V (after ⌘ C in the first clip) | copy clip, in the empty lane |
| Every channel to one clip | 0 + B | click the letter above the clips |
| Go to a scene | 0 + left ⇧ + B | click it |
| Choose what the Mix picture shows. The final mix, every channel, or the ones you pick | none | Final mix, All or Selected, over the picture |
| Show or hide the clips and scenes. The keys for them work either way | none | click the bar under the pictures |
| Start a scene as a copy of another. A new scene is empty. The one you came from is offered until something is in it. With the keys: ⌘ C on Master, go to the new scene, ⌘ V | left ⌘ + V (on Master, after ⌘ C there) | copy scene, under the pictures |
| Copy a channel. Its sound, its notes and its clip | left ⌘ + C | click left ⌘, then the key |
| Cut a channel | left ⌘ + X | click left ⌘, then the key |
| Paste a channel here | left ⌘ + V | click left ⌘, then the key |
| Copy the whole patch | left ⌘ + left ⇧ + C | Find, Do it |
| Work on several channels at once. Volume, pan, loop, dice, copy and mute then act on all of them. Esc lets go | right ⇧ + 3 (for each one) | ⇧ click their names |
| Make the selected channels one kit | left ⌘ + G | Find, Do it |

### Sound

| What | Keys | Mouse |
|---|---|---|
| Choose a sound. A tap leaves the list open: ↑↓ walks it, ←→ goes between kinds and sounds, return keeps the one that is lit | \` then ↑↓ or a digit. Hold it for a quick look | click the sound’s name |
| Next or previous preset | \` + ] or [ | ‹ and › by the name |
| Next kind of sound | \` + ' or ; | pick it in the list |
| Change the engine | \` + . or , | Synth, Kit, Procedural, Audio |
| Save this sound as a preset | \` + left ⌘ + S with the list of sounds open | save, by the name |
| Open the sound | return | Edit sound, or double click the channel’s name |
| Walk the dials and turn them | ↑ (turns, ←→ walks. Right ⇧ big steps, ⌘ fine) | drag a dial. Double click resets it |
| Turn the dial you last touched. From the main screen, without opening the sound. Each channel remembers its own | ↑ or ↓. Right ⇧ big steps, ⌘ fine | click that key |
| Turn a part with the arrows. ↑↓ is how much, ←→ its main dial, , . the next one | hold left ⌥ + D (the arrows. D is the delay, every part has its letter) | drag a dial |
| Keep the parts open, hands free | left ⌥ (a tap. Again, or esc, ends it) | click that key |
| Change a dial for one note only. The last note you played | right ⌘ + ↑ or ↓ | none |
| Reset a dial | ⌫ | double click it |
| Change what a part is. Triangle to saw, low-pass to high-pass, delay to reverb. The arrows stay on its dials | left ⌥ + ] or [ | the first menu on the part |
| Change its mode, or where it goes. The menus after the first. While ⌥ is down each one wears its keys | left ⌥ + ' or ; and , . for the next one. ↑↓ when there are more | the menus on the part |
| Go to the next part | ' or ;. Also ⌥ ←→, from the main screen too | click it |
| One note at a time, or many. Glide | none | the Voice part |
| Change a part’s type and menus with one hand. Saw to square, low-pass to high-pass, delay to reverb. ←→ picks the menu, ↑↓ turns it, and letters still play | right ⌥ + ↓ and ←→ | the menus on top of the part |
| Add a part | left ⌥ + = | the + by each group |
| Choose what to add | ↑ + ← + return (the arrows move the light, return adds it) | click one in the list |
| Remove a part | left ⌥ + - | remove, on the part |
| This sound as text. Put on the clipboard, to send to somebody | left ⌘ + J | click left ⌘, then the key |
| Move a channel up or down | hold left ⌥ + N (↑↓ octaves, ←→ semitones) | none |
| How hard a channel plays | hold left ⌥ + V (↑↓) | none |

### Movement

| What | Keys | Mouse |
|---|---|---|
| Choose what a modulator moves | left ⌥ + return then the arrows and return | open it, then its second menu |
| Make a dial move by itself. With an envelope, an LFO, velocity, the key or chance | left ⌥ + M then L, E, V, K or / | the + above a dial |
| Record a dial moving | hold tab and turn the dial | Rec dial, then turn it |
| Record a dial with the keys alone | left ⌥ + tab (↑↓ turns, tab ends it) | Find, Do it |
| Draw how a dial moves. ⇧ makes a straight line. Draw over a part to change only that | none | the + above a dial, then drag in the picture |
| Set how long a move lasts. Before you record or draw it, or after. Each one has its own. With the panel open, tab and the loop keys are the move’s | tab + ↑ or ↓ ← →, with the panel open | the + above a dial, then 1 beat to 16 bars |
| Clear every recorded move | hold ⌫ (for a second. From the main screen, while it is stopped) | Find, Do it |
| Clear the moves of this part | left ⌥ + ⌫ | click loop above the dial, then remove |
| Go to the next recorded dial | left ⌥ + \` with caps lock on | click the red dot on a part |

### Mix

| What | Keys | Mouse |
|---|---|---|
| Volume and pan with the arrows. ↑↓ is volume, ←→ is pan. Right ⇧ takes big steps | right ⌘ + ↑ and ←→ | the Volume and Pan bars |
| Volume | = and - | the Volume bar on the strip, or the line under a channel |
| Pan | ] and [ | the Pan bar beside it |
| Mute this channel | left ⇧ + ; or left ⇧ and its digit | Mute on the strip |
| Solo this channel | left ⇧ + ' (keep it down, and digits solo others) | Solo on the strip |

### Master

| What | Keys | Mouse |
|---|---|---|
| Go to the master | 0 | Master, at the top |
| Performance effects. They last as long as you hold them | 0 then hold A to ; | hold a pad on the Master page |
| Note tricks on every channel | 0 then hold Z to M | hold one on the Master page |
| Effects on the whole mix | 0 then return | click one on the Master page |

### Dice

| What | Keys | Mouse |
|---|---|---|
| Vary what is there | / | Dice, at the top |
| Something new | right ⇧ + / | hover Dice, choose New |
| Anything goes | right ⇧ + left ⌥ + / | hover Dice, choose Wild |
| Roll only the sound | \` + / | hover Dice, choose Sound |
| Roll only the open part | left ⌥ + / | hover Dice, choose Part |
| Roll only the dial you are on. On the main screen, the one ↑↓ turns there | left ⌘ + / | hover Dice, choose One dial |
| How wild the dice are | / + ↑ or ↓ | hover Dice, drag the amount |
| A whole new song | left ⇧ + esc then / | hover Dice, choose Song |

### Takes and mic

| What | Keys | Mouse |
|---|---|---|
| Open the microphone | hold esc | none |
| Record a take | hold esc + tab (on an audio channel) | none |
| Play a take from its slices. On an audio channel each letter starts it from a different place | hold D or any letter | hold the drawn keys |
| Move or tune one slice | D + = or -. With ⇧ its pitch, with ⌥ its level, ⌫ puts it back | none |
| Bring in an audio file. A take with notes in it lands in the set’s key. A pitch you set yourself stays | left ⌘ + I | drop it on a channel |
| Turn a file into a cloud of grains | left ⌘ + left ⇧ + I | hold ⌥ and drop it on a channel |
| Choose the microphone | esc + → or ← | Settings, Microphone |
| Hear the microphone | esc + ; | Settings, Microphone |

### Sets

| What | Keys | Mouse |
|---|---|---|
| Save the set | left ⌘ + S | the TEN menu |
| Save somewhere else | left ⌘ + left ⇧ + S | the TEN menu, save on a slot |
| Open a set. ⇧ looks inside first. ⇧ ⌫ deletes one | left ⌘ + L | the TEN menu |
| Start a new set. In a browser tab ⌘N opens a browser window, so there it is ⌘⌥N | left ⌘ + N | the TEN menu |
| Undo | left ⌘ + Z | the arrow at the top |
| Redo | left ⌘ + left ⇧ + Z | the second arrow at the top |
| Go back to an earlier moment. TEN keeps snapshots as you work | left ⌘ + L then B | the TEN menu, Go back |
| Export: the set, a WAV, or a WAV per channel | left ⌘ + E | the TEN menu, Export |
| Import a set file | left ⌘ + I | the TEN menu. Or drop it on the window |
| Keep the set in a file as you work | left ⌘ + left ⇧ + E | the TEN menu, Keep in a file |

### Finding your way

| What | Keys | Mouse |
|---|---|---|
| The minimal view. The same set and the same keys, with almost nothing on the screen. The music goes on | F2 (there and back) | Minimal, at the top |
| Find anything | left ⌘ + F or F1 | Find, at the top |
| Settings | esc (when nothing else is open) | Settings, at the top |
| The tour: what TEN is, and how to play it. Beats, sounds, dice and effects, one key at a time. It opens a starting set, and saves yours first if you like | none | Tour, at the top |
| About TEN, and the whole manual. What it is, why, every key, and how AI agents use it. Opens in a tab of its own | none | the TEN menu, About TEN |
| First steps, one key at a time. Start the beat, play, keep it, open the sound | esc (Settings: ←→ to First steps, then ↑) | Settings, Show me the first steps |
| Back out of anything | esc | Close |

### Settings

| What | Keys | Mouse |
|---|---|---|
| Change the look: Plum, Night, Bone, Tape, Bubblegum, Arcade. Colours, keys and lettering. Nothing about the sound | esc (Settings: ←→ to This look, then ↑↓) | Settings, Look |

## Questions

### Is it really free?

Yes. There is no account, no trial and no payment today.

### Does it listen to me or send my music anywhere?

The microphone opens only when you ask for it. Your sets are kept in your browser and are not uploaded. In a set link, the music sits after the # sign, which browsers do not send to the server. Whoever has the link can open it.

### I hear nothing

Press a key or click the page once. Then check that the channel is not muted, that no other channel is soloed, and that the browser tab itself is not muted.

### My notes come out different from what I pressed

The scale is moving them. Turn it off at the top, or change the key. If a chord channel is playing, the others follow its chord.

### I lost something

**⌘ Z** first. Then **⌘ L**, **B**: TEN keeps snapshots as you work, and you can go back to one.

### What is it built with?

The Web Audio API and plain JavaScript, with no framework. Nearly all the sounds are calculated as you play. The rest are recordings of drums and instruments.

### Can an AI make music with it?

Yes, in two ways. An agent can write a set and give you a link that opens it, or it can work in a browser with TEN open. [TEN for agents](agents.md) has the format, a script and the rules.

## Words

- **Set**: everything you are working on. Nine channels, their sounds, notes and mix.
- **Channel**: one sound and its loop, on a number key.
- **Lane**: the notes of a channel, drawn as a column.
- **Clip**: a version of a channel's notes, on a letter.
- **Scene**: the same letter on every channel.
- **Part**: one piece of a sound, such as a filter or a delay.
- **Kit**: twelve drums on one channel.
- **Master**: where all channels meet, on 0.
