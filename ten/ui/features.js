"use strict";
/* =====================================================================
   TEN · Studio — EVERYTHING IT DOES, once.

   Gad, 2026-12-15: "do a code sweep of ALL features and make sure everything is
   accounted for and findable in the UI, and create some system that you can more
   easily keep track on the features we have and if they are in the keyboard or
   other ui."

   This list is that system. Three things read it, so it cannot sit in a drawer:
     ui/find.js          the Find window: search it, be shown the place, run it
     tools/features.js   every key branch in the engine must belong to a line here;
                         writes FEATURES.md
     probe `features`    in the running page: is the key really drawn, is the
                         control really on screen

   A line:
     id, g (group), n (name), s (a sentence, only if the name is not enough)
     k     the gesture as key codes; all but the last are held, the last is
           tapped. hold:1 = the last is held as well
     t     extra words after the keys
     at    where you are standing for it: desk (default) edit master page set menu
     sel   the control the mouse uses, in that place
     m     what the mouse does with it
     run:1 pressing the gesture from a button makes sense
     w     other words somebody might search for
   ONE RULE: no new key or control lands without its line.
   ===================================================================== */
window.STUDIO.FEATS = /*FEATS*/[
{g:'Play',id:'play',n:'Play and stop',k:['Space'],sel:'#st-play',m:'the round button',run:1,w:'start transport'},
{g:'Play',id:'notes',n:'Play notes',k:['KeyA'],t:'or any letter',sel:'#st-keys .sk',m:'click the drawn keys',w:'keyboard midi'},
{g:'Play',id:'octave',n:'Octave down, up',k:['Comma'],t:'and .',sel:'#sk-Comma',m:'click those keys',w:'register transpose'},
{g:'Play',id:'kbvel',n:'How hard your keys play',k:['ShiftLeft','Comma'],t:'and .',sel:'#sk-ShiftLeft',m:'click left ⇧, then the key',w:'velocity dynamics softer harder'},
{g:'Play',id:'silence',n:'Silence a channel for a moment',k:['Backspace'],hold:1,t:'while the loop plays',sel:'#sk-Backspace',m:'press that key',w:'mute choke drop'},
{g:'Play',id:'tempo',n:'Tempo',k:['ShiftLeft','KeyB'],t:'in time',sel:'#st-bpm',m:'drag the number',w:'faster slower bpm speed tap'},
{g:'Play',id:'tempo2',n:'Tempo, step by step',k:['ShiftLeft','KeyM','ArrowUp'],t:'or ↓',sel:'#st-bpm',m:'wheel on the number',w:'faster slower bpm'},
{g:'Play',id:'swing',n:'Swing',s:'How late the off-beats land, for everything. ←→ picks another feel',k:['ShiftLeft','KeyS','ArrowUp'],t:'or ↓',sel:'#st-nav-set',m:'Settings, Swing',w:'groove shuffle feel mpc drunk timing'},
{g:'Play',id:'click',n:'Click on, off',k:['ShiftLeft','KeyM'],sel:'#st-click',m:'click Click, at the top',run:1,w:'metronome'},
{g:'Play',id:'scale',n:'Scale on, off',k:['MetaLeft','KeyK'],t:'and with it held: ↑↓ key, ←→ scale',sel:'#st-key',m:'click it at the top. Drag up for the key, across for the scale',run:1,w:'key mode minor major chromatic'},
{g:'Play',id:'snap',n:'Snap your playing to the grid',k:['ShiftLeft','KeyQ'],sel:'#st-snap',m:'click Snap',run:1,w:'quantise quantize timing'},
{g:'Play',id:'snapgrid',n:'Choose the snap grid',k:['ShiftLeft','KeyQ','Digit4'],t:'1 to 8: beats, 8ths, triplets, 16ths…',run:1,w:'quantise quantize triplet 16th'},
{g:'Play',id:'snapnow',n:'Snap the notes already recorded',k:['ShiftLeft','KeyQ','KeyS'],run:1,w:'quantise quantize fix timing'},
{g:'Play',id:'snaphear',n:'Hear yourself on the grid, or live',k:['ShiftLeft','KeyQ','KeyM'],run:1,w:'monitor quantize latency'},

{g:'Record',id:'keep',n:'Keep what you just played',s:'TEN is always listening. This finds your last phrase and the loop it fits',k:['Tab'],sel:'#st-rec',m:'click REC',run:1,w:'retro capture loop record take'},
{g:'Record',id:'rec',n:'Record while held',k:['Tab'],hold:1,t:'and play',sel:'#st-rec',m:'press and hold REC',w:'live record punch'},
{g:'Record',id:'lastbars',n:'Keep the last 1 to 10 bars',k:['Tab','Digit2'],t:'the digit is how many bars',run:1,w:'retro capture longer reveal'},
{g:'Record',id:'overdub',n:'Replace, layer or duck',s:'What recording does to what is already there',k:['ShiftLeft','KeyO'],sel:'#st-mode',m:'click Replace',run:1,w:'overdub overwrite'},
{g:'Record',id:'erase',n:'Erase as it passes',k:['Tab','Backspace'],hold:1,t:'while the loop plays',w:'delete remove notes punch'},
{g:'Record',id:'notehand',n:'Add, move or change one note',s:'On the channel you are on. In steps, - = is its length, [ ] how hard, ; and \' move it, a letter adds or removes',k:['ShiftLeft','KeyP'],t:'↑↓ to its line, then those',sel:'.sg-gl',m:'double click adds or removes, drag moves',w:'piano roll draw edit delete pencil wrong note'},
{g:'Record',id:'drumsteps',n:'Program a beat on the 16 steps',s:'On a drum channel Q to I is steps 1 to 8 and A to K is 9 to 16. Press adds a hit, again removes it. On a kit, Z to M picks the drum',k:['ShiftLeft','KeyP'],t:'then the letters',sel:'.sg-gl',m:'double click adds a hit',run:1,w:'drum machine step sequencer 808 kick pattern grid sixteen'},
{g:'Record',id:'steps',n:'Place notes by step',s:'Esc when you are done',k:['ShiftLeft','KeyP'],t:'letters then place, ↑↓ moves, right ⇧ ↑↓ by a beat',sel:'.sg-gl',m:'click the lane to move the line',run:1,w:'step sequencer edit pattern grid'},
{g:'Record',id:'clear',n:'Clear a channel’s notes',k:['Digit5','Backspace'],t:'the digit is the channel',w:'delete erase empty'},
{g:'Record',id:'clear2',n:'Clear this channel',s:'On a take: first its notes, then the take',k:['ShiftRight','Backspace'],run:1,w:'delete erase empty'},
{g:'Record',id:'reclatch',n:'Leave recording on',k:['AltLeft','Tab'],t:'tab ends it',run:1,w:'latch record hands free'},
{g:'Record',id:'clearall',n:'Clear every channel',k:['ShiftRight','Backspace'],hold:1,t:'for a second',run:1,w:'delete reset pattern init'},

{g:'Loop',id:'looplen',n:'Loop twice as long, or half',k:['Tab','ArrowUp'],t:'or ↓',sel:'#ss-lp2',m:'+ and − by Loop',w:'length bars double halve'},
{g:'Loop',id:'loopstep',n:'Loop one step longer, shorter',k:['Tab','ArrowRight'],t:'or ←',sel:'#ss-lp2',m:'⇧ click + and −',w:'length'},
{g:'Loop',id:'loopspd',n:'Double or half speed',k:['Tab','Equal'],t:'or -',run:1,w:'stretch time'},
{g:'Loop',id:'loopunit',n:'What the loop counts in',k:['Tab','BracketRight'],t:'or [',run:1,w:'unit bars beats steps polymeter'},
{g:'Loop',id:'loopoff',n:'Slide the notes inside the loop',k:['Tab','Quote'],t:'or ;',run:1,w:'offset shift rotate nudge'},
{g:'Loop',id:'loopreset',n:'Loop back to its default',k:['Tab','ShiftRight','Backspace'],run:1,w:'reset length'},

{g:'Channels and clips',id:'channel',n:'Go to a channel',k:['Digit3'],t:'1 to 9, and ←→',sel:'.sg-gc',m:'click its name',w:'track select'},
{g:'Channels and clips',id:'clip',n:'Go to a clip',s:'An empty one is a fresh start on the same sound',k:['Digit5','KeyB'],t:'the digit is the channel, the letter the clip',sel:'.sp-c',m:'click it',w:'variation pattern snapshot'},
{g:'Channels and clips',id:'clipfrom',n:'Start a clip as a copy of another',s:'Copy the channel, go to the empty clip, paste. The first one stays as it was',k:['MetaLeft','KeyV'],t:'after ⌘ C in the first clip',m:'copy clip, in the empty lane',w:'duplicate variation version b section'},
{g:'Channels and clips',id:'cliprow',n:'Every channel to one clip',k:['Digit0','KeyB'],sel:'.sp-ck',m:'click the letter above the clips',w:'scene row'},
{g:'Channels and clips',id:'scene',n:'Go to a scene',k:['Digit0','ShiftLeft','KeyB'],sel:'.sp-s',m:'click it',w:'section song part'},
{g:'Channels and clips',id:'mixview',n:'Choose what the Mix picture shows',s:'The final mix, every channel, or the ones you pick',sel:'#sv-sw',m:'Final mix, All or Selected, over the picture',w:'spectrum spectrogram analyzer analyser visualizer frequency eq view'},
{g:'Channels and clips',id:'clipfold',n:'Show or hide the clips and scenes',s:'The keys for them work either way',sel:'#sp-fold',m:'click the bar under the pictures',w:'collapse fold launcher panel visualizer'},
{g:'Channels and clips',id:'scenefrom',n:'Start a scene as a copy of another',s:'A new scene is empty. The one you came from is offered until something is in it. With the keys: ⌘ C on Master, go to the new scene, ⌘ V',k:['MetaLeft','KeyV'],t:'on Master, after ⌘ C there',sel:'#sp-from, #sp-scn',m:'copy scene, under the pictures',w:'duplicate variation section song verse chorus'},
{g:'Channels and clips',id:'copy',n:'Copy a channel',s:'Its sound, its notes and its clip',k:['MetaLeft','KeyC'],sel:'#sk-MetaLeft',m:'click left ⌘, then the key',run:1,w:'duplicate'},
{g:'Channels and clips',id:'cut',n:'Cut a channel',k:['MetaLeft','KeyX'],sel:'#sk-MetaLeft',m:'click left ⌘, then the key',run:1,w:'move'},
{g:'Channels and clips',id:'paste',n:'Paste a channel here',k:['MetaLeft','KeyV'],sel:'#sk-MetaLeft',m:'click left ⌘, then the key',run:1,w:'duplicate'},
{g:'Channels and clips',id:'patchcopy',n:'Copy the whole patch',k:['MetaLeft','ShiftLeft','KeyC'],run:1,w:'sound duplicate'},
{g:'Channels and clips',id:'select',n:'Work on several channels at once',s:'Volume, pan, loop, dice, copy and mute then act on all of them. Esc lets go',k:['ShiftRight','Digit3'],t:'for each one',sel:'.sg-gc',m:'⇧ click their names',w:'multi selection group bulk'},
{g:'Channels and clips',id:'fold',n:'Make the selected channels one kit',k:['MetaLeft','KeyG'],run:1,w:'merge fold group drums'},

{g:'Sound',id:'browser',n:'Choose a sound',s:'A tap leaves the list open: ↑↓ walks it, ←→ goes between kinds and sounds, return keeps the one that is lit',k:['Backquote'],t:'then ↑↓ or a digit. Hold it for a quick look',run:1,sel:'#ss-title',m:'click the sound’s name',w:'preset browser instrument library'},
{g:'Sound',id:'nextpre',n:'Next or previous preset',k:['Backquote','BracketRight'],t:'or [',sel:'#ss-nx',m:'‹ and › by the name',run:1,w:'browse patch'},
{g:'Sound',id:'kind',n:'Next kind of sound',k:['Backquote','Quote'],t:'or ;',at:'browse',sel:'.sb-r',m:'pick it in the list',w:'category bass lead pad drums'},
{g:'Sound',id:'engine',n:'Change the engine',k:['Backquote','Period'],t:'or ,',at:'browse',sel:'#sb-e button',m:'Synth, Kit, Procedural, Audio',w:'sampler granular wavetable type'},
{g:'Sound',id:'savepre',n:'Save this sound as a preset',k:['Backquote','MetaLeft','KeyS'],t:'with the list of sounds open',at:'edit',sel:'#sp-save',m:'save, by the name',w:'library store'},
{g:'Sound',id:'edit',n:'Open the sound',k:['Enter'],sel:'#ss-fold',m:'Edit sound, or double click the channel’s name',run:1,w:'editor shape synth'},
{g:'Sound',id:'walk',n:'Walk the dials and turn them',k:['ArrowUp'],t:'turns, ←→ walks. Right ⇧ big steps, ⌘ fine',at:'edit',sel:'#ss-lens .ss-d',m:'drag a dial. Double click resets it',w:'knob parameter'},
{g:'Sound',id:'lastdial',n:'Turn the dial you last touched',s:'From the main screen, without opening the sound. Each channel remembers its own',k:['ArrowUp'],t:'or ↓. Right ⇧ big steps, ⌘ fine',sel:'#sk-ArrowUD',m:'click that key',w:'knob quick filter cutoff live tweak'},
{g:'Sound',id:'grab',n:'Turn a part with the arrows',s:'↑↓ is how much, ←→ its main dial, , . the next one',k:['AltLeft','KeyD'],hold:1,t:'the arrows. D is the delay, every part has its letter',at:'edit',sel:'#ss-lens .ss-d',m:'drag a dial',w:'mix amount time joystick xy'},
{g:'Sound',id:'partstay',n:'Keep the parts open, hands free',k:['AltLeft'],t:'a tap. Again, or esc, ends it',sel:'#sk-AltLeft',m:'click that key',w:'latch option alt sticky'},
{g:'Sound',id:'notetweak',n:'Change a dial for one note only',s:'The last note you played',k:['MetaRight','ArrowUp'],t:'or ↓',at:'edit',w:'per note pad prep'},
{g:'Sound',id:'reset',n:'Reset a dial',k:['Backspace'],at:'edit',sel:'#ss-lens .ss-d',m:'double click it',w:'default init'},
{g:'Sound',id:'kindof',n:'Change what a part is',s:'Triangle to saw, low-pass to high-pass, delay to reverb. The arrows stay on its dials',k:['AltLeft','BracketRight'],t:'or [',at:'edit',sel:'.lz-h',m:'the first menu on the part',w:'type wave filter effect source switch'},
{g:'Sound',id:'choices',n:'Change its mode, or where it goes',s:'The menus after the first. While ⌥ is down each one wears its keys',k:['AltLeft','Quote'],t:"or ; and , . for the next one. ↑↓ when there are more",at:'edit',sel:'.lz-h',m:'the menus on the part',w:'destination route slope mode sync trigger'},
{g:'Sound',id:'nextpart',n:'Go to the next part',k:['Quote'],t:'or ;. Also ⌥ ←→, from the main screen too',at:'edit',sel:'.tl',m:'click it',w:'slot walk jump'},
{g:'Sound',id:'voice',n:'One note at a time, or many. Glide',at:'edit',sel:'.tl-voice',m:'the Voice part',w:'voice mono poly monophonic polyphonic legato portamento slide unison spread wide stereo'},
{g:'Sound',id:'toptype',n:'Change a part’s type and menus with one hand',s:'Saw to square, low-pass to high-pass, delay to reverb. ←→ picks the menu, ↑↓ turns it, and letters still play',k:['AltRight','ArrowDown'],t:'and ←→',at:'edit',sel:'.lz-h',m:'the menus on top of the part',w:'type wave kind mode slot option alt right'},
{g:'Sound',id:'addslot',n:'Add a part',k:['AltLeft','Equal'],at:'edit',sel:'.ss-rk-add',m:'the + by each group',w:'slot rack oscillator filter effect modulator'},
{g:'Sound',id:'addpick',n:'Choose what to add',k:['ArrowUp','ArrowLeft','Enter'],t:'the arrows move the light, return adds it',m:'click one in the list',w:'effect picker list new part type'},
{g:'Sound',id:'rmslot',n:'Remove a part',k:['AltLeft','Minus'],at:'edit',sel:'.lz-x',m:'remove, on the part',w:'slot delete'},
{g:'Sound',id:'pastetext',n:'This sound as text',s:'Put on the clipboard, to send to somebody',k:['MetaLeft','KeyJ'],sel:'#sk-MetaLeft',m:'click left ⌘, then the key',run:1,w:'json share patch export'},
{g:'Sound',id:'octnotes',n:'Move a channel up or down',k:['AltLeft','KeyN'],hold:1,t:'↑↓ octaves, ←→ semitones',w:'transpose pitch tune'},
{g:'Sound',id:'feel',n:'How hard a channel plays',k:['AltLeft','KeyV'],hold:1,t:'↑↓',w:'velocity dynamics'},

{g:'Movement',id:'destlist',n:'Choose what a modulator moves',k:['AltLeft','Enter'],t:'then the arrows and return',at:'edit',sel:'.tl',m:'open it, then its second menu',w:'destination target route aim'},
{g:'Movement',id:'modadd',n:'Make a dial move by itself',s:'With an envelope, an LFO, velocity, the key or chance',k:['AltLeft','KeyM'],t:'then L, E, V, K or /',at:'edit',sel:'.ss-by',m:'the + above a dial',w:'modulate modulation lfo envelope route automation'},
{g:'Movement',id:'recdial',n:'Record a dial moving',k:['Tab'],hold:1,t:'and turn the dial',at:'edit',sel:'#ss-rec',m:'Rec dial, then turn it',w:'automation modcap motion knob loop'},
{g:'Movement',id:'recdial2',n:'Record a dial with the keys alone',k:['AltLeft','Tab'],t:'↑↓ turns, tab ends it',at:'edit',run:1,w:'automation motion'},
{g:'Movement',id:'drawmove',n:'Draw how a dial moves',s:'⇧ makes a straight line. Draw over a part to change only that',at:'edit',sel:'.ss-by',m:'the + above a dial, then drag in the picture',w:'automation curve lane pencil envelope line'},
{g:'Movement',id:'movelen',n:'Set how long a move lasts',s:'Before you record or draw it, or after. Each one has its own. With the panel open, tab and the loop keys are the move’s',k:['Tab','ArrowUp'],t:'or ↓ ← →, with the panel open',at:'edit',sel:'.ss-by',m:'the + above a dial, then 1 beat to 16 bars',w:'automation length loop bars duration'},
{g:'Movement',id:'clearmoves',n:'Clear every recorded move',k:['Backspace'],hold:1,t:'for a second. From the main screen, while it is stopped',at:'edit',run:1,w:'automation delete erase'},
{g:'Movement',id:'clearmove1',n:'Clear the moves of this part',k:['AltLeft','Backspace'],at:'edit',sel:'.ss-by',m:'click loop above the dial, then remove',run:1,w:'automation delete'},

{g:'Movement',id:'walkmoves',n:'Go to the next recorded dial',k:['AltLeft','Backquote'],t:'with caps lock on',at:'edit',sel:'.tl-mv, .ss-by',m:'click the red dot on a part',w:'automation'},

{g:'Mix',id:'mixkeys',n:'Volume and pan with the arrows',s:'↑↓ is volume, ←→ is pan. Right ⇧ takes big steps',k:['MetaRight','ArrowUp'],t:'and ←→',sel:'#ss-vol',m:'the Volume and Pan bars',w:'mixer level balance louder quieter command right'},
{g:'Mix',id:'vol',n:'Volume',k:['Equal'],t:'and -',sel:'#ss-vol',m:'the Volume bar on the strip, or the line under a channel',w:'mixer mix balance level louder quieter gain fader'},
{g:'Mix',id:'pan',n:'Pan',k:['BracketRight'],t:'and [',sel:'#ss-pan',m:'the Pan bar beside it',w:'stereo left right'},
{g:'Mix',id:'mute',n:'Mute this channel',k:['ShiftLeft','Semicolon'],t:'or left ⇧ and its digit',sel:'#ss-mute',m:'Mute on the strip',run:1,w:'silence off'},
{g:'Mix',id:'solo',n:'Solo this channel',k:['ShiftLeft','Quote'],t:'keep it down, and digits solo others',sel:'#ss-solo',m:'Solo on the strip',run:1,w:'listen alone'},

{g:'Master',id:'master',n:'Go to the master',k:['Digit0'],sel:'#st-nav-master',m:'Master, at the top',run:1,w:'mix bus'},
{g:'Master',id:'pads',n:'Performance effects',s:'They last as long as you hold them',k:['Digit0'],t:'then hold A to ;',at:'page',sel:'#pg-pads > *',m:'hold a pad on the Master page',w:'dj filter sweep roll stutter'},
{g:'Master',id:'tricks',n:'Note tricks on every channel',k:['Digit0'],t:'then hold Z to M',at:'page',sel:'#pg-notes > *',m:'hold one on the Master page',w:'scatter ratchet dropout ghost'},
{g:'Master',id:'masterfx',n:'Effects on the whole mix',k:['Digit0'],t:'then return',at:'page',sel:'#pg-chain > *',m:'click one on the Master page',w:'compressor limiter reverb send'},

{g:'Dice',id:'dice',n:'Vary what is there',k:['Slash'],sel:'#st-dice',m:'Dice, at the top',run:1,w:'random roll generate variation'},
{g:'Dice',id:'dicenew',n:'Something new',k:['ShiftRight','Slash'],sel:'#st-dice',m:'hover Dice, choose New',run:1,w:'random fresh generate'},
{g:'Dice',id:'dicewild',n:'Anything goes',k:['ShiftRight','AltLeft','Slash'],sel:'#st-dice',m:'hover Dice, choose Wild',run:1,w:'random extreme'},
{g:'Dice',id:'dicesound',n:'Roll only the sound',k:['Backquote','Slash'],sel:'#st-dice',m:'hover Dice, choose Sound',run:1,w:'random patch'},
{g:'Dice',id:'diceslot',n:'Roll only the open part',k:['AltLeft','Slash'],at:'edit',sel:'#st-dice',m:'hover Dice, choose Part',w:'random slot'},
{g:'Dice',id:'dicedial',n:'Roll only the dial you are on',s:'On the main screen, the one ↑↓ turns there',k:['MetaLeft','Slash'],sel:'#st-dice',m:'hover Dice, choose One dial',run:1,w:'random parameter knob param'},
{g:'Dice',id:'wildness',n:'How wild the dice are',k:['Slash','ArrowUp'],t:'or ↓',sel:'#st-dice',m:'hover Dice, drag the amount',w:'random amount'},
{g:'Dice',id:'song',n:'A whole new song',k:['ShiftLeft','Escape'],t:'then /',sel:'#st-dice',m:'hover Dice, choose Song',w:'random generate everything'},

{g:'Takes and mic',id:'mic',n:'Open the microphone',k:['Escape'],hold:1,w:'record voice audio input sing'},
{g:'Takes and mic',id:'mictake',n:'Record a take',k:['Escape','Tab'],hold:1,t:'on an audio channel',w:'sample voice audio loop'},
{g:'Takes and mic',id:'slices',n:'Play a take from its slices',s:'On an audio channel each letter starts it from a different place',k:['KeyD'],hold:1,t:'or any letter',sel:'#st-keys .sk',m:'hold the drawn keys',w:'cue jump chop sampler points'},
{g:'Takes and mic',id:'cueedit',n:'Move or tune one slice',k:['KeyD','Equal'],t:'or -. With ⇧ its pitch, with ⌥ its level, ⌫ puts it back',w:'cue chop nudge pitch'},
{g:'Takes and mic',id:'drop',n:'Bring in an audio file',s:'A take with notes in it lands in the set’s key. A pitch you set yourself stays',k:['MetaLeft','KeyI'],run:1,sel:'#st-grid',m:'drop it on a channel',w:'import sample wav mp3 loop key scale tune'},
{g:'Takes and mic',id:'cloud',n:'Turn a file into a cloud of grains',k:['MetaLeft','ShiftLeft','KeyI'],run:1,sel:'#st-grid',m:'hold ⌥ and drop it on a channel',w:'granular texture sample'},
{g:'Takes and mic',id:'micdev',n:'Choose the microphone',k:['Escape','ArrowRight'],t:'or ←',at:'set',sel:'#pg-sheet .pg-sr',m:'Settings, Microphone',w:'input device'},
{g:'Takes and mic',id:'micmon',n:'Hear the microphone',k:['Escape','Semicolon'],at:'set',sel:'#pg-sheet .pg-sr',m:'Settings, Microphone',w:'monitor input'},

{g:'Sets',id:'save',n:'Save the set',k:['MetaLeft','KeyS'],at:'menu',sel:'#st-pm [data-a=save]',m:'the TEN menu',run:1,w:'project store'},
{g:'Sets',id:'saveas',n:'Save somewhere else',k:['MetaLeft','ShiftLeft','KeyS'],at:'menu',sel:'#st-pm .pm-slot',m:'the TEN menu, save on a slot',run:1,w:'copy project as'},
{g:'Sets',id:'open',n:'Open a set',s:'⇧ looks inside first. ⇧ ⌫ deletes one',k:['MetaLeft','KeyL'],at:'menu',sel:'#st-pm .pm-slot',m:'the TEN menu',run:1,w:'load project delete'},
{g:'Sets',id:'newset',n:'Start a new set',s:'In a browser tab ⌘N opens a browser window, so there it is ⌘⌥N',k:['MetaLeft','KeyN'],run:1,at:'menu',sel:'#st-pm [data-a=new]',m:'the TEN menu',w:'empty blank project'},
{g:'Sets',id:'undo',n:'Undo',k:['MetaLeft','KeyZ'],sel:'#st-un',m:'the arrow at the top',run:1,w:'back mistake'},
{g:'Sets',id:'redo',n:'Redo',k:['MetaLeft','ShiftLeft','KeyZ'],sel:'#st-re',m:'the second arrow at the top',run:1,w:'forward'},
{g:'Sets',id:'bak',n:'Go back to an earlier moment',s:'TEN keeps snapshots as you work',k:['MetaLeft','KeyL'],t:'then B',at:'menu',sel:'#st-pm [data-a=bak]',m:'the TEN menu, Go back',w:'backup snapshot recover history lost'},
{g:'Sets',id:'export',n:'Export: the set, a WAV, or a WAV per channel',k:['MetaLeft','KeyE'],at:'menu',sel:'#st-pm [data-a=export]',m:'the TEN menu, Export',run:1,w:'mixdown stems audio bounce render file download'},
{g:'Sets',id:'import',n:'Import a set file',k:['MetaLeft','KeyI'],run:1,at:'menu',sel:'#st-pm [data-a=import]',m:'the TEN menu. Or drop it on the window',w:'load json'},
{g:'Sets',id:'link',n:'Keep the set in a file as you work',k:['MetaLeft','ShiftLeft','KeyE'],at:'menu',sel:'#st-pm [data-a=link]',m:'the TEN menu, Keep in a file',w:'autosave disk backup'},

{g:'Finding your way',id:'minimal',n:'The minimal view',s:'The same set and the same keys, with almost nothing on the screen. The music goes on',k:['F2'],t:'there and back',sel:'#st-min',m:'Minimal, at the top',w:'junior simple zen focus fullscreen disc'},
{g:'Finding your way',id:'find',n:'Find anything',k:['MetaLeft','KeyF'],t:'or F1',sel:'#st-nav-find',m:'Find, at the top',w:'help search keys shortcuts manual'},
{g:'Finding your way',id:'settings',n:'Settings',k:['Escape'],t:'when nothing else is open',sel:'#st-nav-set',m:'Settings, at the top',run:1,w:'preferences options controller midi'},
{g:'Finding your way',id:'tour',n:'The tour: what TEN is, and how to play it',s:'Beats, sounds, dice and effects, one key at a time. It opens a starting set, and saves yours first if you like',sel:'#st-nav-tour',m:'Tour, at the top',w:'onboarding welcome intro introduction tutorial guide walkthrough learn help start'},
{g:'Finding your way',id:'about',n:'About TEN, and the whole manual',s:'What it is, why, every key, and how AI agents use it. Opens in a tab of its own',at:'menu',sel:'#st-pm [data-a=about]',m:'the TEN menu, About TEN',w:'help docs documentation guide ai agent claude chatgpt what is'},
{g:'Finding your way',id:'firststeps',n:'First steps, one key at a time',s:'Start the beat, play, keep it, open the sound',k:['Escape'],t:'Settings: ←→ to First steps, then ↑',at:'set',sel:'#pg-start',m:'Settings, Show me the first steps',w:'tutorial help learn how to start begin guide tour onboarding'},
{g:'Settings',id:'look',n:'Change the look: Plum, Night, Bone, Tape, Bubblegum, Arcade',s:'Colours, keys and lettering. Nothing about the sound',at:'set',k:['Escape'],sel:'#pg-looks',m:'Settings, Look',t:'Settings: ←→ to This look, then ↑↓',w:'theme colour color mode skin dark light pink brown neon appearance design'},
{g:'Finding your way',id:'back',n:'Back out of anything',k:['Escape'],sel:'#ss-fold',at:'edit',m:'Close',run:1,w:'exit close leave'}
]/*END*/;
