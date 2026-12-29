(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Yu={m9:[0,3,7,10,14],m7:[0,3,7,10],9:[0,4,7,10,14],13:[0,4,9,10,14],maj7:[0,4,7,11],maj9:[0,4,7,11,14],add9:[0,4,7,14],sus9:[0,5,7,10,14],"7#9":[0,4,7,10,15],"7b9":[0,4,7,10,13]},Tl={C:0,Db:1,"C#":1,D:2,Eb:3,E:4,F:5,"F#":6,G:7,"G#":8,Ab:8,A:9,Bb:10,B:11},wl=n=>{const[e,t]=n.split(":");return{root:Tl[e],notes:Yu[t].map(i=>(i+Tl[e])%12)}},Pt=(n,e,t,i)=>({key:n,lanes:e,bars:t,gold:i}),Ei={funk:{says:"funk in A",lift:3,bite:.38,top:19e4,chords:["A:m9","D:9","A:m9","E:7#9"],kit:{0:"kick",1:"tom@45",2:"snare",3:"clap",4:"hat",5:"open",6:"tom@52",7:"tom@57",8:"crash"},low:[1,6],band:{x:{s:"bass",name:"slap bass",db:-4},n:{s:"clav",name:"clav",lo:60,db:-13,dly:.08},v:{s:"brass",name:"brass",lo:60,db:-14,rev:.18,stack:!0},c:{s:"epiano",name:"wurli",lo:64,db:-12,rev:.2,dly:.1}},fill:"2.226771",pocket:{2:.006,3:.006},drop:{chords:["D:m9","G:13","C:maj9","E:7#9"],bass:"3..53...3.1.2.3.3..53...4.5.4.2.",drums:{0:"x..x..x...x..x..x..x..x...x.x...",2:"....x..x.x..x..x....x..x.x..x.xx",3:"....x.......x...",4:"x.xxx.x.x.xxx.x.",5:"......x.......x."},comp:["n","..x...x...x..x.."]},parts:[Pt("z",3,["1...3...1...3...","1...3...1.1.3..."],["......2.......2.","......2.......2."]),Pt("x",3,["1..1..3.....2...","2..2..3.....1..."],["..........3...3.","..........3...1."]),Pt("n",4,["..2.3...4...1...","..2.3...4.4.1..."],["......1.......2.","......3.......2."]),Pt("v",5,["2...4--.....5---","1...5--.3---...."],["..3.....2.3.....","..4.........3.5."]),Pt("c",5,["5..4..2...1.3...","5..4..3...1-----"],["........3.....5.","........2......."])],groove:["","4...4...4...4...","4.4.4.4.4.4.4.5.","4444444444444454"]},house:{says:"house in F minor",lift:2,bite:.44,top:19e4,chords:["F:m9","Db:maj9","Ab:maj9","Eb:add9"],kit:{0:"house_kick",1:"house_tom",2:"house_snare",3:"house_clap",4:"house_hat",5:"house_open",6:"house_perc",7:"house_perc",8:"crash"},low:[5,6],band:{x:{s:"organbass",name:"organ bass",db:-4},n:{s:"piano",name:"piano",lo:58,db:-15,rev:.15,stack:!0},v:{s:"strings",name:"strings",lo:60,db:-16,rev:.35},c:{s:"houseorgan",name:"organ",lo:63,db:-14,rev:.15,dly:.14}},fill:"..6.6727",pocket:{3:.004},drop:{chords:["Bb:m9","C:m7","Db:maj9","Eb:9"],bass:"..3..33...3..35...3..33...3.4.5.",drums:{0:"x...x...x...x...",3:"....x.......x...",2:"...............x",4:"x.xxx.xxx.xxx.xx",5:"..x...x...x...x.",6:"...x..x....x..x."},comp:["n","x..x..x...x..x.."]},parts:[Pt("z",3,["1...3...1...3...","1...3...1...3.3."],["..2...2...2...2.","..2...2...2...2."]),Pt("x",3,["..1...1...3...1.","..1...1...3...2."],["........2.......","........2......."]),Pt("n",4,["1..2..3.....4...","1..2..3...4.3..."],["..........2...2.","..............2."]),Pt("v",5,["3-------5-------","4-------2---1---"],["..............4.","..............3."]),Pt("c",5,["5...4.3.....2...","5...4.2...1-----"],["..........1...3.","........3......."])],groove:["","..5...5...5...5.","4.5.4.5.4.5.4.5.","4454445444544454"]},soul:{says:"hip hop in D minor",lift:1,bite:.46,top:2e5,chords:["D:m9","G:m9","Eb:maj9","A:7b9"],kit:{0:"dust_kick",1:"dust_low",2:"dust_snare",3:"dust_rim",4:"dust_hat",5:"dust_open",6:"dust_low",7:"dust_rim",8:"crash"},low:[3,1],band:{x:{s:"upright",name:"upright",db:-3},n:{s:"tine",name:"rhodes",lo:57,db:-12,rev:.18,stack:!0},v:{s:"flute",name:"flute",lo:64,db:-14,rev:.3,dly:.12},c:{s:"lowrider",name:"west lead",lo:67,db:-17,rev:.2,dly:.16}},fill:"2..22.27",pocket:{2:.018,3:.018,4:.007,5:.007},drop:{chords:["Bb:maj9","A:7b9","D:m9","D:m9"],bass:"3--3----..3-4-..3--3----..5-4-2-",drums:{0:"x..x......x..x..x.....xx..x.....",2:"....x.......x...",3:"....x.......x..x",4:"x.x.x.xxx.x.x.x.x.x.x.xxx.xxxxxx",5:"..............x."},comp:["n","x--.....x.....x."]},parts:[Pt("z",3,["1...3..1..1.3...","1...3..1..1.3..."],["..2...2.......2.","..2...2.......2."]),Pt("x",3,["1..1....3...2...","1..1....2...3..."],["......2.......3.","......3.......2."]),Pt("n",4,["2-----..4---....","3-----..1---4..."],["......3.....2...","......2........."]),Pt("v",5,["3...4.5---..4...","2...3.4---..1..."],["..............3.","..............2."]),Pt("c",5,["5--4--3---..2...","4--3--1-----...."],["..............4.","............3..."])],groove:["","4...4...4...4...","4.4.4.4.4.4.4.4.","4.4444.44.4.4454"]},desert:{says:"desert funk, E phrygian",lift:1,bite:.58,top:2e5,chords:["E:7b9","F:maj7","G:9","F:maj7"],kit:{0:"sand_kick",1:"tabla@48",2:"sand_clap",3:"tabla@60",4:"sand_shaker",5:"sand_open",6:"tabla@55",7:"tabla@60",8:"crash"},low:[1,6],band:{x:{s:"acid",name:"acid bass",db:-6},n:{s:"lute",name:"oud",lo:59,db:-11,rev:.2,dly:.12},v:{s:"shawm",name:"zurna",lo:62,db:-17,rev:.3},c:{s:"monks",name:"monks",lo:55,db:-13,rev:.4,stack:!0}},fill:"1.137673",pocket:{2:.004,4:.005},drop:{chords:["F:maj7","G:9","A:m7","E:7b9"],bass:"3.33.33.3.33.35.3.33.33.4.44.53.",drums:{0:"x..x..x.x..x..x.",2:"....x.......x...",4:"xxxxxxxxxxxxxxxx",6:"...x..x....x..x.",7:".x...x.x.x...x.x",1:"x.....x........."},comp:["n","x..x..x.....x.x."]},parts:[Pt("z",3,["1..1..3...1.3...","1..1..3.1.1.3..."],["........2.....2.","..............2."]),Pt("x",3,["1..1..1...3.2...","1..1..1...2.3..."],["........1.....3.","........3.....2."]),Pt("n",4,["4..3..2...1.2...","4..3..4...2.1..."],["........4.....3.","........3.....2."]),Pt("v",5,["3--4--5---..4.3.","5--4--2---..1..."],["..........2.....","..........3....."]),Pt("c",5,["1-------4-------","3-------2---5---"],["..............3.","..............4."])],groove:["","4...4...4...4...","4.747.4.4.747.4.","4474747447474754"]},rave:{says:"rave in C sharp minor",lift:3,bite:.7,top:2e5,chords:["C#:m9","A:maj9","F#:m9","G#:7b9"],kit:{0:"rave_kick",1:"rave_tom",2:"rave_snare",3:"rave_clap",4:"rave_hat",5:"rave_open",6:"rave_tom",7:"rave_clap",8:"crash"},low:[3,1],band:{x:{s:"reese",name:"reese bass",db:-5},n:{s:"stab",name:"rave stab",lo:58,db:-13,rev:.2,dly:.12,stack:!0},v:{s:"choirboy",name:"choir",lo:61,db:-14,rev:.35,dly:.1},c:{s:"ninetynine",name:"99 lead",lo:64,db:-17,rev:.2,dly:.18}},fill:"22.22222",pocket:{},drop:{chords:["A:maj9","B:9","C#:m9","E:add9"],bass:"3-----3---4-5---3-----3-5---4---",drums:{0:"x.x.......xx....x.x.......x.....",2:"....x..x.x..x..x....x..x.x....x.",3:"....x.......x...",4:"x.x.x.x.x.x.x.x.",5:"..x...x...x...x."},comp:["n","x..x..x...x..x.."]},parts:[Pt("z",3,["1...3.....1.3...","1...3...1.1.3..."],["......2.2.....2.","......2.......2."]),Pt("x",3,["1.....3...1.2...","1.....2...1.3..."],["..1.....1.......","..1.....1......."]),Pt("n",4,["4..4..3...2.....","4..4..2...1.3..."],["............1.3.","..............2."]),Pt("v",5,["3.4.5---..4.3...","2.3.4---..1.2..."],["..............5.","..............4."]),Pt("c",5,["5..4..3..2..1...","5..4..3..1..4..."],["..............3.","..............2."])],groove:["","..5...5...5...5.","4.5.4.5.4.5.4.5.","4454475444544757"]}};for(const n in Ei){const e=Ei[n];Object.assign(e,{id:n,chords:e.chords.map(wl),sections:[]}),e.drop.chords=e.drop.chords.map(wl)}function ah(n,e){const t=Math.floor(e/16),i=n.sections.find(s=>e>=s.from&&e<s.to);return i?i.chords[Math.min(i.chords.length-1,i.whole?Math.floor((e-i.from)/16):t-Math.floor(i.from/16))]:n.chords[(t%n.chords.length+n.chords.length)%n.chords.length]}function oh(n,e,t,i){const{notes:s}=ah(n,i),r=[];for(let o=t;r.length<=e;o++)s.includes(o%12)&&r.push(o);return r[Math.max(0,e)]}function $u(n,e,t){const{root:i,notes:s}=ah(n,t),r=s.includes((i+11)%12)?9:10,o=33+(i-9+12)%12;return o+[o>37?-5:7,o>34?r-12:r,0,7,12][Math.max(0,Math.min(4,e))]}const Ti="asdfghjkl",Dn=Ti.length,ju=57,xa=[0,3,5,7,10],Zu=n=>ju+12*Math.floor(n/xa.length)+xa[n%xa.length],lh=n=>440*Math.pow(2,(n-69)/12),Ku={3:[0,2,4],5:[0,2,3,4,5]},fe={lanes:Dn,keys:Ti,width:2.5,tones:null,drums:null,center:4,grown:0,song:null,lift:null},ch={3:4.6,4:4,5:3.6};function hh({lanes:n=Dn,tones:e=null}={}){Object.assign(fe,{lanes:n,keys:Ti.slice(Dn-n),width:ch[n]||2.5,tones:e,drums:Ku[n]||null,center:(n-1)/2,grown:0,song:null,lift:null})}function Ju(n){const e=fe.lanes+1,t={};for(const i in fe.tones)t[i]=[n.tones[i]??fe.tones[i][0],...fe.tones[i]];Object.assign(fe,{lanes:e,keys:Ti.slice(Dn-e),tones:t,drums:fe.drums&&[n.drum,...fe.drums],center:fe.center+1,grown:fe.grown+1})}const Qu=n=>{const e=fe.keys.indexOf(n);return e<0&&fe.lanes===3?"asd".indexOf(n):e},Hn=n=>Math.max(0,Math.min(fe.lanes-1,n)),uh=n=>fe.drums?fe.drums[n]:n,fh=n=>fe.lift&&n>=fe.lift.from?fe.lift.by:0;function ef(n,e,t,i=0){const s=Math.max(0,Math.min(4,Math.round(e)+5-fe.lanes));return fh(t)+(n==="x"?$u(fe.song,s,t):oh(fe.song,s+i,fe.song.band[n].lo,t))}const tf=(n,e)=>fh(e)+oh(fe.song,Math.max(0,n),57,e);function or(n,e){const t=Hn(n),i=Math.round(t),s=t-i,r=a=>Zu(fe.tones?.[e]?.[a]??a),o=Hn(i+Math.sign(s)*.5*Math.pow(2*Math.abs(s),2.2)),l=Math.min(fe.lanes-2,Math.floor(o));return r(l)+(r(l+1)-r(l))*(o-l)}class nf{constructor(){this.ctx=null,this.bpm=120,this.stepDur=.125,this.t0=0,this.spectrum=new Uint8Array(256),this.recorder=null}init(){if(this.ctx)return;const e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});this.master=e.createGain(),this.master.gain.value=.85;const t=e.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=10,t.ratio.value=2.5,t.attack.value=.014,t.release.value=.18;const i=e.createDynamicsCompressor();i.threshold.value=-2,i.knee.value=0,i.ratio.value=20,i.attack.value=.001,i.release.value=.06,this.filter=e.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=2e4,this.filter.Q.value=1.2,this.bus=e.createGain(),this.duck=e.createGain(),this.veil=e.createBiquadFilter(),this.veil.type="lowpass",this.veil.frequency.value=2e4,this.veil.Q.value=.8,this.duck.connect(this.veil).connect(this.bus),this.fx=e.createGain(),this.fx.gain.value=.6;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=4200,this.fx.connect(s).connect(this.duck);const r=e.createBiquadFilter(),o=e.createBiquadFilter();r.type="highpass",r.frequency.value=38,o.type="lowshelf",o.frequency.value=70,o.gain.value=-4,this.bus.connect(r).connect(o).connect(this.filter).connect(t).connect(i).connect(this.master),this.analyser=e.createAnalyser(),this.analyser.fftSize=512,this.analyser.smoothingTimeConstant=.78,this.master.connect(this.analyser),this.master.connect(e.destination),this.recordDest=e.createMediaStreamDestination(),this.master.connect(this.recordDest),this.reverb=e.createConvolver(),this.reverb.buffer=this.makeIR(3.2,2.6),this.reverbSend=e.createGain();const l=e.createGain();l.gain.value=.55,this.reverbSend.connect(this.reverb).connect(l).connect(this.duck),this.delay=e.createDelay(2),this.delaySend=e.createGain(),this.delayFb=e.createGain(),this.delayFb.gain.value=.38;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=3200,this.delayRet=e.createGain(),this.delayRet.gain.value=.45;const h=e.createStereoPanner();h.pan.value=.35,this.delaySend.connect(this.delay).connect(a).connect(this.delayFb).connect(this.delay),a.connect(h).connect(this.delayRet).connect(this.duck),this.delayRet.connect(this.reverbSend),this.noise=this.makeNoise(2),this.crush=e.createWaveShaper();const c=new Float32Array(1024);for(let u=0;u<1024;u++){const f=u/512-1;c[u]=Math.round(f*4)/4}this.crush.curve=c,this.crush.connect(this.bus),this.live=new Set;for(const u of["createOscillator","createBufferSource"]){const f=e[u].bind(e);e[u]=()=>{const m=f();return this.live.add(m),m.onended=()=>this.live.delete(m),m}}}panic(){if(this.ctx){for(const e of this.live)try{e.stop()}catch{}this.live.clear(),this.filter.frequency.cancelScheduledValues(this.ctx.currentTime),this.filter.frequency.setValueAtTime(2e4,this.ctx.currentTime),this.duck.gain.cancelScheduledValues(this.ctx.currentTime),this.duck.gain.setValueAtTime(1,this.ctx.currentTime),this.veil.frequency.cancelScheduledValues(this.ctx.currentTime),this.veil.frequency.setValueAtTime(2e4,this.ctx.currentTime)}}setVeil(e){this.veil.frequency.setTargetAtTime(2e4*Math.pow(.03,e),this.now,.12)}tapeStop(e){const t=this.now;for(const s of this.live)if(s.detune)try{s.detune.cancelScheduledValues(t),s.detune.setValueAtTime(s.detune.value,t),s.detune.linearRampToValueAtTime(s.detune.value-4800,t+e)}catch{}else{const r=s.playbackRate;r.cancelScheduledValues(t),r.setValueAtTime(r.value,t),r.linearRampToValueAtTime(r.value/16,t+e)}const i=this.filter.frequency;i.cancelScheduledValues(t),i.setValueAtTime(9e3,t),i.exponentialRampToValueAtTime(90,t+e)}makeNoise(e){const t=this.ctx.createBuffer(1,this.ctx.sampleRate*e,this.ctx.sampleRate),i=t.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;return t}makeIR(e,t){const i=this.ctx.sampleRate,s=i*e,r=this.ctx.createBuffer(2,s,i);for(let o=0;o<2;o++){const l=r.getChannelData(o);for(let a=0;a<s;a++)l[a]=(Math.random()*2-1)*Math.pow(1-a/s,t)}return r}startClock(e,t=0){this.swing=t,this.bpm=e,this.stepDur=60/e/4,this.t0=this.ctx.currentTime+.25,this.delay.delayTime.value=this.stepDur*3}setBpm(e){const t=this.now+.05,i=(t-this.t0)/this.stepDur;this.bpm=e,this.stepDur=60/e/4,this.t0=t-i*this.stepDur}swung(e){return e+(e%2?this.swing:0)}stepTime(e){return this.t0+this.swung(e)*this.stepDur}nearest(e){const t=Math.floor(e);return e-this.swung(t)<this.swung(t+1)-e?t:t+1}get now(){return this.ctx.currentTime}heardTime(){const e=this.ctx,t=e.getOutputTimestamp&&e.getOutputTimestamp();return t&&t.performanceTime>0&&t.contextTime>0?Math.min(e.currentTime,t.contextTime+(performance.now()-t.performanceTime)/1e3):e.currentTime-(e.outputLatency||e.baseLatency||0)}getSpectrum(){return this.analyser&&this.analyser.getByteFrequencyData(this.spectrum),this.spectrum}setFilter(e){const t=180*Math.pow(111.11111111111111,Math.min(1,Math.max(0,e)));this.filter.frequency.setTargetAtTime(t,this.ctx.currentTime,.03)}setDelayMix(e){this.delaySend.gain.setTargetAtTime(e,this.ctx.currentTime,.05),this.delayFb.gain.setTargetAtTime(.3+e*.35,this.ctx.currentTime,.05)}out(e,t=0,i=0,s=0){const r=this.ctx.createGain(),o=this.ctx.createStereoPanner();if(o.pan.value=t,r.connect(o).connect(e),i){const l=this.ctx.createGain();l.gain.value=i,o.connect(l).connect(this.reverbSend)}if(s){const l=this.ctx.createGain();l.gain.value=s,o.connect(l).connect(this.delaySend)}return r}noiseSrc(e,t){const i=this.ctx.createBufferSource();return i.buffer=this.noise,i.start(e,Math.random()*1.4),i.stop(e+t+.05),i}force=1;level=1;env(e,t,i,s,r,o=1e-4){s*=this.force*this.level,o*=this.force*this.level,e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(s,t+i),e.gain.exponentialRampToValueAtTime(Math.max(1e-4,o),t+i+r)}kick(e,t=1){const i=this.ctx,s=i.createOscillator();s.type="sine",s.frequency.setValueAtTime(170,e),s.frequency.exponentialRampToValueAtTime(44,e+.12);const r=this.out(this.bus);this.env(r,e,.003,1.1*t,.42),s.connect(r),s.start(e),s.stop(e+.5);const o=this.noiseSrc(e,.03),l=i.createBiquadFilter();l.type="highpass",l.frequency.value=2500;const a=this.out(this.bus);this.env(a,e,.001,.25*t,.02),o.connect(l).connect(a),this.pump(e)}pump(e){const t=this.duck.gain;t.cancelScheduledValues(e),t.setValueAtTime(1-.65*this.force,e),t.linearRampToValueAtTime(1,e+this.stepDur*2.2)}snare(e,t=0){const i=this.ctx,s=i.createOscillator();s.type="triangle",s.frequency.setValueAtTime(220,e),s.frequency.exponentialRampToValueAtTime(160,e+.08);const r=this.out(this.bus,t,.2);this.env(r,e,.002,.45,.12),s.connect(r),s.start(e),s.stop(e+.2);const o=this.noiseSrc(e,.25),l=i.createBiquadFilter();l.type="highpass",l.frequency.value=1400;const a=this.out(this.bus,t,.3);this.env(a,e,.002,.55,.2),o.connect(l).connect(a)}hat(e,t=0,i=!1){const s=this.ctx,r=this.noiseSrc(e,i?.35:.08),o=s.createBiquadFilter();o.type="highpass",o.frequency.value=7500;const l=s.createBiquadFilter();l.type="peaking",l.frequency.value=10500,l.gain.value=6;const a=this.out(this.bus,t,.05,i?.1:0);this.env(a,e,.001,i?.22:.18,i?.3:.045),r.connect(o).connect(l).connect(a)}fm(e,t,{ratio:i=2,index:s=3,decay:r=.4,vol:o=.2,pan:l=0,rev:a=.25,dly:h=.2,attack:c=.002,dest:u=this.duck}={}){const f=this.ctx,m=lh(t),g=f.createOscillator(),_=f.createOscillator(),p=f.createGain();g.frequency.value=m,_.frequency.value=m*i,p.gain.setValueAtTime(m*s,e),p.gain.exponentialRampToValueAtTime(m*.05,e+r*.7),_.connect(p).connect(g.frequency);const d=this.out(u,l,a,h);this.env(d,e,c,o,r),g.connect(d);for(const M of[g,_])M.start(e),M.stop(e+r+.1)}tick(e,t){const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.frequency.value=t?1900:1300,this.env(s,e,.001,t?.09:.05,.03),i.connect(s).connect(this.master),i.start(e),i.stop(e+.06)}toggleRecording(){if(this.recorder)return this.recorder.stop(),this.recorder=null,!1;const e=[],t=MediaRecorder.isTypeSupported("audio/webm;codecs=opus")?"audio/webm;codecs=opus":"",i=new MediaRecorder(this.recordDest.stream,t?{mimeType:t}:void 0);return i.ondataavailable=s=>s.data.size&&e.push(s.data),i.onstop=()=>{const s=new Blob(e,{type:i.mimeType||"audio/webm"}),r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=`cyber-ball-${new Date().toISOString().replace(/[:.]/g,"-")}.webm`,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),5e3)},i.start(),this.recorder=i,!0}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sl="170",sf=0,Al=1,rf=2,dh=1,af=2,ei=3,wi=0,cn=1,pn=2,yi=0,_s=1,Rl=2,Cl=3,Pl=4,of=5,Bi=100,lf=101,cf=102,hf=103,uf=104,ff=200,df=201,pf=202,mf=203,ro=204,ao=205,gf=206,_f=207,vf=208,xf=209,Mf=210,yf=211,Sf=212,bf=213,Ef=214,oo=0,lo=1,co=2,ys=3,ho=4,uo=5,fo=6,po=7,ph=0,Tf=1,wf=2,Si=0,Af=1,Rf=2,Cf=3,Pf=4,Lf=5,Df=6,If=7,mh=300,Ss=301,bs=302,mo=303,go=304,oa=306,_o=1e3,Vi=1001,vo=1002,mn=1003,Uf=1004,lr=1005,zn=1006,Ma=1007,Gi=1008,si=1009,gh=1010,_h=1011,Ys=1012,rl=1013,Wi=1014,Un=1015,Js=1016,al=1017,ol=1018,Es=1020,vh=35902,xh=1021,Mh=1022,bn=1023,yh=1024,Sh=1025,vs=1026,Ts=1027,ll=1028,cl=1029,bh=1030,hl=1031,ul=1033,Br=33776,zr=33777,Vr=33778,Gr=33779,xo=35840,Mo=35841,yo=35842,So=35843,bo=36196,Eo=37492,To=37496,wo=37808,Ao=37809,Ro=37810,Co=37811,Po=37812,Lo=37813,Do=37814,Io=37815,Uo=37816,No=37817,Fo=37818,ko=37819,Oo=37820,Bo=37821,Hr=36492,zo=36494,Vo=36495,Eh=36283,Go=36284,Ho=36285,Wo=36286,Nf=3200,Ff=3201,kf=0,Of=1,vi="",yn="srgb",As="srgb-linear",la="linear",yt="srgb",ji=7680,Ll=519,Bf=512,zf=513,Vf=514,Th=515,Gf=516,Hf=517,Wf=518,Xf=519,Dl=35044,ya=35048,Il="300 es",ti=2e3,Jr=2001;class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sa=Math.PI/180,Xo=180/Math.PI;function Qs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function an(n,e,t){return Math.max(e,Math.min(t,n))}function qf(n,e){return(n%e+e)%e}function ba(n,e,t){return(1-t)*n+t*e}function Is(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,i,s,r,o,l,a,h){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,h)}set(e,t,i,s,r,o,l,a,h){const c=this.elements;return c[0]=e,c[1]=s,c[2]=l,c[3]=t,c[4]=r,c[5]=a,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],a=i[6],h=i[1],c=i[4],u=i[7],f=i[2],m=i[5],g=i[8],_=s[0],p=s[3],d=s[6],M=s[1],E=s[4],v=s[7],P=s[2],w=s[5],R=s[8];return r[0]=o*_+l*M+a*P,r[3]=o*p+l*E+a*w,r[6]=o*d+l*v+a*R,r[1]=h*_+c*M+u*P,r[4]=h*p+c*E+u*w,r[7]=h*d+c*v+u*R,r[2]=f*_+m*M+g*P,r[5]=f*p+m*E+g*w,r[8]=f*d+m*v+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],c=e[8];return t*o*c-t*l*h-i*r*c+i*l*a+s*r*h-s*o*a}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],c=e[8],u=c*o-l*h,f=l*a-c*r,m=h*r-o*a,g=t*u+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*h-c*i)*_,e[2]=(l*i-s*o)*_,e[3]=f*_,e[4]=(c*t-s*a)*_,e[5]=(s*r-l*t)*_,e[6]=m*_,e[7]=(i*a-h*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){const a=Math.cos(r),h=Math.sin(r);return this.set(i*a,i*h,-i*(a*o+h*l)+o+e,-s*h,s*a,-s*(-h*o+a*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new Ye;function wh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yf(){const n=Qr("canvas");return n.style.display="block",n}const Ul={};function Gs(n){n in Ul||(Ul[n]=!0,console.warn(n))}function $f(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function jf(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zf(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const lt={enabled:!0,workingColorSpace:As,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(n.r=ni(n.r),n.g=ni(n.g),n.b=ni(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(n.r=xs(n.r),n.g=xs(n.g),n.b=xs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===vi?la:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Nl=[.64,.33,.3,.6,.15,.06],Fl=[.2126,.7152,.0722],kl=[.3127,.329],Ol=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt.define({[As]:{primaries:Nl,whitePoint:kl,transfer:la,toXYZ:Ol,fromXYZ:Bl,luminanceCoefficients:Fl,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:Nl,whitePoint:kl,transfer:yt,toXYZ:Ol,fromXYZ:Bl,luminanceCoefficients:Fl,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}});let Zi;class Kf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Zi===void 0&&(Zi=Qr("canvas")),Zi.width=e.width,Zi.height=e.height;const i=Zi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Zi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ni(t[i]/255)*255):t[i]=ni(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jf=0;class Ah{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Ta(s[o].image)):r.push(Ta(s[o]))}else r=Ta(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qf=0;class Zt extends Rs{constructor(e=Zt.DEFAULT_IMAGE,t=Zt.DEFAULT_MAPPING,i=Vi,s=Vi,r=zn,o=Gi,l=bn,a=si,h=Zt.DEFAULT_ANISOTROPY,c=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Qs(),this.name="",this.source=new Ah(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=a,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _o:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _o:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=mh;Zt.DEFAULT_ANISOTROPY=1;class It{constructor(e=0,t=0,i=0,s=1){It.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const a=e.elements,h=a[0],c=a[4],u=a[8],f=a[1],m=a[5],g=a[9],_=a[2],p=a[6],d=a[10];if(Math.abs(c-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(h+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(h+1)/2,v=(m+1)/2,P=(d+1)/2,w=(c+f)/4,R=(u+_)/4,D=(g+p)/4;return E>v&&E>P?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=w/i,r=R/i):v>P?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=D/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=D/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-c)*(f-c));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-_)/M,this.z=(f-c)/M,this.w=Math.acos((h+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ed extends Rs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Zt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ah(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends ed{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Rh extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class td extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let a=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3];const f=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(l===0){e[t+0]=a,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(l===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(u!==_||a!==f||h!==m||c!==g){let p=1-l;const d=a*f+h*m+c*g+u*_,M=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){const P=Math.sqrt(E),w=Math.atan2(P,d*M);p=Math.sin(p*w)/P,l=Math.sin(l*w)/P}const v=l*M;if(a=a*p+f*v,h=h*p+m*v,c=c*p+g*v,u=u*p+_*v,p===1-l){const P=1/Math.sqrt(a*a+h*h+c*c+u*u);a*=P,h*=P,c*=P,u*=P}}e[t]=a,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){const l=i[s],a=i[s+1],h=i[s+2],c=i[s+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return e[t]=l*g+c*u+a*m-h*f,e[t+1]=a*g+c*f+h*u-l*m,e[t+2]=h*g+c*m+l*f-a*u,e[t+3]=c*g-l*u-a*f-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,h=l(i/2),c=l(s/2),u=l(r/2),f=a(i/2),m=a(s/2),g=a(r/2);switch(o){case"XYZ":this._x=f*c*u+h*m*g,this._y=h*m*u-f*c*g,this._z=h*c*g+f*m*u,this._w=h*c*u-f*m*g;break;case"YXZ":this._x=f*c*u+h*m*g,this._y=h*m*u-f*c*g,this._z=h*c*g-f*m*u,this._w=h*c*u+f*m*g;break;case"ZXY":this._x=f*c*u-h*m*g,this._y=h*m*u+f*c*g,this._z=h*c*g+f*m*u,this._w=h*c*u-f*m*g;break;case"ZYX":this._x=f*c*u-h*m*g,this._y=h*m*u+f*c*g,this._z=h*c*g-f*m*u,this._w=h*c*u+f*m*g;break;case"YZX":this._x=f*c*u+h*m*g,this._y=h*m*u+f*c*g,this._z=h*c*g-f*m*u,this._w=h*c*u-f*m*g;break;case"XZY":this._x=f*c*u-h*m*g,this._y=h*m*u-f*c*g,this._z=h*c*g+f*m*u,this._w=h*c*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],h=t[2],c=t[6],u=t[10],f=i+l+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(c-a)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(i>l&&i>u){const m=2*Math.sqrt(1+i-l-u);this._w=(c-a)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(l>u){const m=2*Math.sqrt(1+l-i-u);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(a+c)/m}else{const m=2*Math.sqrt(1+u-i-l);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(a+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,h=t._z,c=t._w;return this._x=i*c+o*l+s*h-r*a,this._y=s*c+o*a+r*l-i*h,this._z=r*c+o*h+i*a-s*l,this._w=o*c-i*l-s*a-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,o=this._w;let l=o*e._w+i*e._x+s*e._y+r*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const a=1-l*l;if(a<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const h=Math.sqrt(a),c=Math.atan2(h,l),u=Math.sin((1-t)*c)/h,f=Math.sin(t*c)/h;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,i=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,h=2*(o*s-l*i),c=2*(l*t-r*s),u=2*(r*i-o*t);return this.x=t+a*h+o*u-l*c,this.y=i+a*c+l*h-r*u,this.z=s+a*u+r*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-i*a,this.z=i*l-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(an(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new X,zl=new ai;class Yi{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cr.copy(i.boundingBox)),cr.applyMatrix4(e.matrixWorld),this.union(cr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Us),hr.subVectors(this.max,Us),Ki.subVectors(e.a,Us),Ji.subVectors(e.b,Us),Qi.subVectors(e.c,Us),ci.subVectors(Ji,Ki),hi.subVectors(Qi,Ji),Ri.subVectors(Ki,Qi);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ri.z,Ri.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ri.z,0,-Ri.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ri.y,Ri.x,0];return!Aa(t,Ki,Ji,Qi,hr)||(t=[1,0,0,0,1,0,0,0,1],!Aa(t,Ki,Ji,Qi,hr))?!1:(ur.crossVectors(ci,hi),t=[ur.x,ur.y,ur.z],Aa(t,Ki,Ji,Qi,hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Xn=[new X,new X,new X,new X,new X,new X,new X,new X],An=new X,cr=new Yi,Ki=new X,Ji=new X,Qi=new X,ci=new X,hi=new X,Ri=new X,Us=new X,hr=new X,ur=new X,Ci=new X;function Aa(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ci.fromArray(n,r);const l=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),a=e.dot(Ci),h=t.dot(Ci),c=i.dot(Ci);if(Math.max(-Math.max(a,h,c),Math.min(a,h,c))>l)return!1}return!0}const nd=new Yi,Ns=new X,Ra=new X;class er{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):nd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);const t=Ns.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ns,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(Ra)),this.expandByPoint(Ns.copy(e.center).sub(Ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qn=new X,Ca=new X,fr=new X,ui=new X,Pa=new X,dr=new X,La=new X;class id{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ca.copy(e).add(t).multiplyScalar(.5),fr.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(Ca);const r=e.distanceTo(t)*.5,o=-this.direction.dot(fr),l=ui.dot(this.direction),a=-ui.dot(fr),h=ui.lengthSq(),c=Math.abs(1-o*o);let u,f,m,g;if(c>0)if(u=o*a-l,f=o*l-a,g=r*c,u>=0)if(f>=-g)if(f<=g){const _=1/c;u*=_,f*=_,m=u*(u+o*f+2*l)+f*(o*u+f+2*a)+h}else f=r,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*a)+h;else f=-r,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*a)+h;else f<=-g?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),m=-u*u+f*(f+2*a)+h):f<=g?(u=0,f=Math.min(Math.max(-r,-a),r),m=f*(f+2*a)+h):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),m=-u*u+f*(f+2*a)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*a)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ca).addScaledVector(fr,f),m}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),l=i-o,a=i+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,a;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),c>=0?(r=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(e.min.z-f.z)*u,a=(e.max.z-f.z)*u):(l=(e.max.z-f.z)*u,a=(e.min.z-f.z)*u),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,s,r){Pa.subVectors(t,e),dr.subVectors(i,e),La.crossVectors(Pa,dr);let o=this.direction.dot(La),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;ui.subVectors(this.origin,e);const a=l*this.direction.dot(dr.crossVectors(ui,dr));if(a<0)return null;const h=l*this.direction.dot(Pa.cross(ui));if(h<0||a+h>o)return null;const c=-l*ui.dot(La);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Lt{constructor(e,t,i,s,r,o,l,a,h,c,u,f,m,g,_,p){Lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,a,h,c,u,f,m,g,_,p)}set(e,t,i,s,r,o,l,a,h,c,u,f,m,g,_,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=l,d[13]=a,d[2]=h,d[6]=c,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),o=1/es.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),a=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*c,m=o*u,g=l*c,_=l*u;t[0]=a*c,t[4]=-a*u,t[8]=h,t[1]=m+g*h,t[5]=f-_*h,t[9]=-l*a,t[2]=_-f*h,t[6]=g+m*h,t[10]=o*a}else if(e.order==="YXZ"){const f=a*c,m=a*u,g=h*c,_=h*u;t[0]=f+_*l,t[4]=g*l-m,t[8]=o*h,t[1]=o*u,t[5]=o*c,t[9]=-l,t[2]=m*l-g,t[6]=_+f*l,t[10]=o*a}else if(e.order==="ZXY"){const f=a*c,m=a*u,g=h*c,_=h*u;t[0]=f-_*l,t[4]=-o*u,t[8]=g+m*l,t[1]=m+g*l,t[5]=o*c,t[9]=_-f*l,t[2]=-o*h,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){const f=o*c,m=o*u,g=l*c,_=l*u;t[0]=a*c,t[4]=g*h-m,t[8]=f*h+_,t[1]=a*u,t[5]=_*h+f,t[9]=m*h-g,t[2]=-h,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){const f=o*a,m=o*h,g=l*a,_=l*h;t[0]=a*c,t[4]=_-f*u,t[8]=g*u+m,t[1]=u,t[5]=o*c,t[9]=-l*c,t[2]=-h*c,t[6]=m*u+g,t[10]=f-_*u}else if(e.order==="XZY"){const f=o*a,m=o*h,g=l*a,_=l*h;t[0]=a*c,t[4]=-u,t[8]=h*c,t[1]=f*u+_,t[5]=o*c,t[9]=m*u-g,t[2]=g*u-m,t[6]=l*c,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sd,e,rd)}lookAt(e,t,i){const s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),fi.crossVectors(i,un),fi.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),fi.crossVectors(i,un)),fi.normalize(),pr.crossVectors(un,fi),s[0]=fi.x,s[4]=pr.x,s[8]=un.x,s[1]=fi.y,s[5]=pr.y,s[9]=un.y,s[2]=fi.z,s[6]=pr.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],a=i[8],h=i[12],c=i[1],u=i[5],f=i[9],m=i[13],g=i[2],_=i[6],p=i[10],d=i[14],M=i[3],E=i[7],v=i[11],P=i[15],w=s[0],R=s[4],D=s[8],T=s[12],S=s[1],L=s[5],G=s[9],Y=s[13],z=s[2],K=s[6],Z=s[10],Q=s[14],W=s[3],le=s[7],de=s[11],Ee=s[15];return r[0]=o*w+l*S+a*z+h*W,r[4]=o*R+l*L+a*K+h*le,r[8]=o*D+l*G+a*Z+h*de,r[12]=o*T+l*Y+a*Q+h*Ee,r[1]=c*w+u*S+f*z+m*W,r[5]=c*R+u*L+f*K+m*le,r[9]=c*D+u*G+f*Z+m*de,r[13]=c*T+u*Y+f*Q+m*Ee,r[2]=g*w+_*S+p*z+d*W,r[6]=g*R+_*L+p*K+d*le,r[10]=g*D+_*G+p*Z+d*de,r[14]=g*T+_*Y+p*Q+d*Ee,r[3]=M*w+E*S+v*z+P*W,r[7]=M*R+E*L+v*K+P*le,r[11]=M*D+E*G+v*Z+P*de,r[15]=M*T+E*Y+v*Q+P*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],h=e[13],c=e[2],u=e[6],f=e[10],m=e[14],g=e[3],_=e[7],p=e[11],d=e[15];return g*(+r*a*u-s*h*u-r*l*f+i*h*f+s*l*m-i*a*m)+_*(+t*a*m-t*h*f+r*o*f-s*o*m+s*h*c-r*a*c)+p*(+t*h*u-t*l*m-r*o*u+i*o*m+r*l*c-i*h*c)+d*(-s*l*c-t*a*u+t*l*f+s*o*u-i*o*f+i*a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],h=e[7],c=e[8],u=e[9],f=e[10],m=e[11],g=e[12],_=e[13],p=e[14],d=e[15],M=u*p*h-_*f*h+_*a*m-l*p*m-u*a*d+l*f*d,E=g*f*h-c*p*h-g*a*m+o*p*m+c*a*d-o*f*d,v=c*_*h-g*u*h+g*l*m-o*_*m-c*l*d+o*u*d,P=g*u*a-c*_*a-g*l*f+o*_*f+c*l*p-o*u*p,w=t*M+i*E+s*v+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=M*R,e[1]=(_*f*r-u*p*r-_*s*m+i*p*m+u*s*d-i*f*d)*R,e[2]=(l*p*r-_*a*r+_*s*h-i*p*h-l*s*d+i*a*d)*R,e[3]=(u*a*r-l*f*r-u*s*h+i*f*h+l*s*m-i*a*m)*R,e[4]=E*R,e[5]=(c*p*r-g*f*r+g*s*m-t*p*m-c*s*d+t*f*d)*R,e[6]=(g*a*r-o*p*r-g*s*h+t*p*h+o*s*d-t*a*d)*R,e[7]=(o*f*r-c*a*r+c*s*h-t*f*h-o*s*m+t*a*m)*R,e[8]=v*R,e[9]=(g*u*r-c*_*r-g*i*m+t*_*m+c*i*d-t*u*d)*R,e[10]=(o*_*r-g*l*r+g*i*h-t*_*h-o*i*d+t*l*d)*R,e[11]=(c*l*r-o*u*r-c*i*h+t*u*h+o*i*m-t*l*m)*R,e[12]=P*R,e[13]=(c*_*s-g*u*s+g*i*f-t*_*f-c*i*p+t*u*p)*R,e[14]=(g*l*s-o*_*s-g*i*a+t*_*a+o*i*p-t*l*p)*R,e[15]=(o*u*s-c*l*s+c*i*a-t*u*a-o*i*f+t*l*f)*R,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,a=e.z,h=r*o,c=r*l;return this.set(h*o+i,h*l-s*a,h*a+s*l,0,h*l+s*a,c*l+i,c*a-s*o,0,h*a-s*l,c*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,h=r+r,c=o+o,u=l+l,f=r*h,m=r*c,g=r*u,_=o*c,p=o*u,d=l*u,M=a*h,E=a*c,v=a*u,P=i.x,w=i.y,R=i.z;return s[0]=(1-(_+d))*P,s[1]=(m+v)*P,s[2]=(g-E)*P,s[3]=0,s[4]=(m-v)*w,s[5]=(1-(f+d))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(g+E)*R,s[9]=(p-M)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=es.set(s[0],s[1],s[2]).length();const o=es.set(s[4],s[5],s[6]).length(),l=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);const h=1/r,c=1/o,u=1/l;return Rn.elements[0]*=h,Rn.elements[1]*=h,Rn.elements[2]*=h,Rn.elements[4]*=c,Rn.elements[5]*=c,Rn.elements[6]*=c,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,o,l=ti){const a=this.elements,h=2*r/(t-e),c=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s);let m,g;if(l===ti)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(l===Jr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=h,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=c,a[9]=f,a[13]=0,a[2]=0,a[6]=0,a[10]=m,a[14]=g,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=ti){const a=this.elements,h=1/(t-e),c=1/(i-s),u=1/(o-r),f=(t+e)*h,m=(i+s)*c;let g,_;if(l===ti)g=(o+r)*u,_=-2*u;else if(l===Jr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=2*h,a[4]=0,a[8]=0,a[12]=-f,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-m,a[2]=0,a[6]=0,a[10]=_,a[14]=-g,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const es=new X,Rn=new Lt,sd=new X(0,0,0),rd=new X(1,1,1),fi=new X,pr=new X,un=new X,Vl=new Lt,Gl=new ai;class Fn{constructor(e=0,t=0,i=0,s=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],h=s[5],c=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-an(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(a,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class Ch{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ad=0;const Hl=new X,ts=new ai,Yn=new Lt,mr=new X,Fs=new X,od=new X,ld=new ai,Wl=new X(1,0,0),Xl=new X(0,1,0),ql=new X(0,0,1),Yl={type:"added"},cd={type:"removed"},ns={type:"childadded",child:null},Da={type:"childremoved",child:null};class gn extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new X,t=new Fn,i=new ai,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new Ye}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(Wl,e)}rotateY(e){return this.rotateOnAxis(Xl,e)}rotateZ(e){return this.rotateOnAxis(ql,e)}translateOnAxis(e,t){return Hl.copy(e).applyQuaternion(this.quaternion),this.position.add(Hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wl,e)}translateY(e){return this.translateOnAxis(Xl,e)}translateZ(e){return this.translateOnAxis(ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mr.copy(e):mr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Fs,mr,this.up):Yn.lookAt(mr,Fs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Yn),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yl),ns.child=e,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cd),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yl),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const a=l.shapes;if(Array.isArray(a))for(let h=0,c=a.length;h<c;h++){const u=a[h];r(e.shapes,u)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let a=0,h=this.material.length;a<h;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){const l=o(e.geometries),a=o(e.materials),h=o(e.textures),c=o(e.images),u=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(l){const a=[];for(const h in l){const c=l[h];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}gn.DEFAULT_UP=new X(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new X,$n=new X,Ia=new X,jn=new X,is=new X,ss=new X,$l=new X,Ua=new X,Na=new X,Fa=new X,ka=new It,Oa=new It,Ba=new It;class In{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Cn.subVectors(e,t),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Cn.subVectors(s,t),$n.subVectors(i,t),Ia.subVectors(e,t);const o=Cn.dot(Cn),l=Cn.dot($n),a=Cn.dot(Ia),h=$n.dot($n),c=$n.dot(Ia),u=o*h-l*l;if(u===0)return r.set(0,0,0),null;const f=1/u,m=(h*a-l*c)*f,g=(o*c-l*a)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,i,s,r,o,l,a){return this.getBarycoord(e,t,i,s,jn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,jn.x),a.addScaledVector(o,jn.y),a.addScaledVector(l,jn.z),a)}static getInterpolatedAttribute(e,t,i,s,r,o){return ka.setScalar(0),Oa.setScalar(0),Ba.setScalar(0),ka.fromBufferAttribute(e,t),Oa.fromBufferAttribute(e,i),Ba.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ka,r.x),o.addScaledVector(Oa,r.y),o.addScaledVector(Ba,r.z),o}static isFrontFacing(e,t,i,s){return Cn.subVectors(i,t),$n.subVectors(e,t),Cn.cross($n).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Cn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return In.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,l;is.subVectors(s,i),ss.subVectors(r,i),Ua.subVectors(e,i);const a=is.dot(Ua),h=ss.dot(Ua);if(a<=0&&h<=0)return t.copy(i);Na.subVectors(e,s);const c=is.dot(Na),u=ss.dot(Na);if(c>=0&&u<=c)return t.copy(s);const f=a*u-c*h;if(f<=0&&a>=0&&c<=0)return o=a/(a-c),t.copy(i).addScaledVector(is,o);Fa.subVectors(e,r);const m=is.dot(Fa),g=ss.dot(Fa);if(g>=0&&m<=g)return t.copy(r);const _=m*h-a*g;if(_<=0&&h>=0&&g<=0)return l=h/(h-g),t.copy(i).addScaledVector(ss,l);const p=c*g-m*u;if(p<=0&&u-c>=0&&m-g>=0)return $l.subVectors(r,s),l=(u-c)/(u-c+(m-g)),t.copy(s).addScaledVector($l,l);const d=1/(p+_+f);return o=_*d,l=f*d,t.copy(i).addScaledVector(is,o).addScaledVector(ss,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},gr={h:0,s:0,l:0};function za(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class St{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=qf(e,1),t=an(t,0,1),i=an(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=za(o,r,e+1/3),this.g=za(o,r,e),this.b=za(o,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=yn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){const i=Ph[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return lt.fromWorkingColorSpace(qt.copy(this),e),Math.round(an(qt.r*255,0,255))*65536+Math.round(an(qt.g*255,0,255))*256+Math.round(an(qt.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(qt.copy(this),t);const i=qt.r,s=qt.g,r=qt.b,o=Math.max(i,s,r),l=Math.min(i,s,r);let a,h;const c=(l+o)/2;if(l===o)a=0,h=0;else{const u=o-l;switch(h=c<=.5?u/(o+l):u/(2-o-l),o){case i:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-i)/u+2;break;case r:a=(i-s)/u+4;break}a/=6}return e.h=a,e.s=h,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=yn){lt.fromWorkingColorSpace(qt.copy(this),e);const t=qt.r,i=qt.g,s=qt.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(gr);const i=ba(di.h,gr.h,t),s=ba(di.s,gr.s,t),r=ba(di.l,gr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new St;St.NAMES=Ph;let hd=0;class ca extends Rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Qs(),this.name="",this.blending=_s,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=ao,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ro&&(i.blendSrc=this.blendSrc),this.blendDst!==ao&&(i.blendDst=this.blendDst),this.blendEquation!==Bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const l in r){const a=r[l];delete a.metadata,o.push(a)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Lh extends ca{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new X,_r=new it;class Nn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Is(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Is(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Is(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Is(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dl&&(e.usage=this.usage),e}}class Dh extends Nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ih extends Nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class kt extends Nn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ud=0;const xn=new Lt,Va=new gn,rs=new X,fn=new Yi,ks=new Yi,zt=new X;class kn extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?Ih:Dh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,i){return xn.makeTranslation(e,t,i),this.applyMatrix4(xn),this}scale(e,t,i){return xn.makeScale(e,t,i),this.applyMatrix4(xn),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];ks.setFromBufferAttribute(l),this.morphTargetsRelative?(zt.addVectors(fn.min,ks.min),fn.expandByPoint(zt),zt.addVectors(fn.max,ks.max),fn.expandByPoint(zt)):(fn.expandByPoint(ks.min),fn.expandByPoint(ks.max))}fn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){const l=t[r],a=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)zt.fromBufferAttribute(l,h),a&&(rs.fromBufferAttribute(e,h),zt.add(rs)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),l=[],a=[];for(let D=0;D<i.count;D++)l[D]=new X,a[D]=new X;const h=new X,c=new X,u=new X,f=new it,m=new it,g=new it,_=new X,p=new X;function d(D,T,S){h.fromBufferAttribute(i,D),c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),c.sub(h),u.sub(h),m.sub(f),g.sub(f);const L=1/(m.x*g.y-g.x*m.y);isFinite(L)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(L),p.copy(u).multiplyScalar(m.x).addScaledVector(c,-g.x).multiplyScalar(L),l[D].add(_),l[T].add(_),l[S].add(_),a[D].add(p),a[T].add(p),a[S].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,T=M.length;D<T;++D){const S=M[D],L=S.start,G=S.count;for(let Y=L,z=L+G;Y<z;Y+=3)d(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const E=new X,v=new X,P=new X,w=new X;function R(D){P.fromBufferAttribute(s,D),w.copy(P);const T=l[D];E.copy(T),E.sub(P.multiplyScalar(P.dot(T))).normalize(),v.crossVectors(w,T);const L=v.dot(a[D])<0?-1:1;o.setXYZW(D,E.x,E.y,E.z,L)}for(let D=0,T=M.length;D<T;++D){const S=M[D],L=S.start,G=S.count;for(let Y=L,z=L+G;Y<z;Y+=3)R(e.getX(Y+0)),R(e.getX(Y+1)),R(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new X,r=new X,o=new X,l=new X,a=new X,h=new X,c=new X,u=new X;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),l.fromBufferAttribute(i,g),a.fromBufferAttribute(i,_),h.fromBufferAttribute(i,p),l.add(c),a.add(c),h.add(c),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(l,a){const h=l.array,c=l.itemSize,u=l.normalized,f=new h.constructor(a.length*c);let m=0,g=0;for(let _=0,p=a.length;_<p;_++){l.isInterleavedBufferAttribute?m=a[_]*l.data.stride+l.offset:m=a[_]*c;for(let d=0;d<c;d++)f[g++]=h[m++]}return new Nn(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kn,i=this.index.array,s=this.attributes;for(const l in s){const a=s[l],h=e(a,i);t.setAttribute(l,h)}const r=this.morphAttributes;for(const l in r){const a=[],h=r[l];for(let c=0,u=h.length;c<u;c++){const f=h[c],m=e(f,i);a.push(m)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,a=o.length;l<a;l++){const h=o[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const a=this.parameters;for(const h in a)a[h]!==void 0&&(e[h]=a[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const a in i){const h=i[a];e.data.attributes[a]=h.toJSON(e.data)}const s={};let r=!1;for(const a in this.morphAttributes){const h=this.morphAttributes[a],c=[];for(let u=0,f=h.length;u<f;u++){const m=h[u];c.push(m.toJSON(e.data))}c.length>0&&(s[a]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(t))}const r=e.morphAttributes;for(const h in r){const c=[],u=r[h];for(let f=0,m=u.length;f<m;f++)c.push(u[f].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,c=o.length;h<c;h++){const u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jl=new Lt,Pi=new id,vr=new er,Zl=new X,xr=new X,Mr=new X,yr=new X,Ga=new X,Sr=new X,Kl=new X,br=new X;class ln extends gn{constructor(e=new kn,t=new Lh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){Sr.set(0,0,0);for(let a=0,h=r.length;a<h;a++){const c=l[a],u=r[a];c!==0&&(Ga.fromBufferAttribute(u,e),o?Sr.addScaledVector(Ga,c):Sr.addScaledVector(Ga.sub(t),c))}t.add(Sr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(vr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(vr,Zl)===null||Pi.origin.distanceToSquared(Zl)>(e.far-e.near)**2))&&(jl.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(jl),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=o[p.materialIndex],M=Math.max(p.start,m.start),E=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=M,P=E;v<P;v+=3){const w=l.getX(v),R=l.getX(v+1),D=l.getX(v+2);s=Er(this,d,e,i,h,c,u,w,R,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const M=l.getX(p),E=l.getX(p+1),v=l.getX(p+2);s=Er(this,o,e,i,h,c,u,M,E,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],d=o[p.materialIndex],M=Math.max(p.start,m.start),E=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let v=M,P=E;v<P;v+=3){const w=v,R=v+1,D=v+2;s=Er(this,d,e,i,h,c,u,w,R,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){const M=p,E=p+1,v=p+2;s=Er(this,o,e,i,h,c,u,M,E,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function fd(n,e,t,i,s,r,o,l){let a;if(e.side===cn?a=i.intersectTriangle(o,r,s,!0,l):a=i.intersectTriangle(s,r,o,e.side===wi,l),a===null)return null;br.copy(l),br.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(br);return h<t.near||h>t.far?null:{distance:h,point:br.clone(),object:n}}function Er(n,e,t,i,s,r,o,l,a,h){n.getVertexPosition(l,xr),n.getVertexPosition(a,Mr),n.getVertexPosition(h,yr);const c=fd(n,e,t,i,xr,Mr,yr,Kl);if(c){const u=new X;In.getBarycoord(Kl,xr,Mr,yr,u),s&&(c.uv=In.getInterpolatedAttribute(s,l,a,h,u,new it)),r&&(c.uv1=In.getInterpolatedAttribute(r,l,a,h,u,new it)),o&&(c.normal=In.getInterpolatedAttribute(o,l,a,h,u,new X),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a:l,b:a,c:h,normal:new X,materialIndex:0};In.getNormal(xr,Mr,yr,f.normal),c.face=f,c.barycoord=u}return c}class Cs extends kn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const a=[],h=[],c=[],u=[];let f=0,m=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(u,2));function g(_,p,d,M,E,v,P,w,R,D,T){const S=v/R,L=P/D,G=v/2,Y=P/2,z=w/2,K=R+1,Z=D+1;let Q=0,W=0;const le=new X;for(let de=0;de<Z;de++){const Ee=de*L-Y;for(let ke=0;ke<K;ke++){const We=ke*S-G;le[_]=We*M,le[p]=Ee*E,le[d]=z,h.push(le.x,le.y,le.z),le[_]=0,le[p]=0,le[d]=w>0?1:-1,c.push(le.x,le.y,le.z),u.push(ke/R),u.push(1-de/D),Q+=1}}for(let de=0;de<D;de++)for(let Ee=0;Ee<R;Ee++){const ke=f+Ee+K*de,We=f+Ee+K*(de+1),J=f+(Ee+1)+K*(de+1),re=f+(Ee+1)+K*de;a.push(ke,We,re),a.push(We,J,re),W+=6}l.addGroup(m,W,T),m+=W,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ws(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Jt(n){const e={};for(let t=0;t<n.length;t++){const i=ws(n[t]);for(const s in i)e[s]=i[s]}return e}function dd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Uh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const pd={clone:ws,merge:Jt};var md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends ca{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Nh extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new X,Jl=new it,Ql=new it;class Sn extends Nh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Jl,Ql),t.subVectors(Ql,Jl)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const a=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*i/h,s*=o.width/a,i*=o.height/h}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const as=-90,os=1;class _d extends gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(as,os,e,t);s.layers=this.layers,this.add(s);const r=new Sn(as,os,e,t);r.layers=this.layers,this.add(r);const o=new Sn(as,os,e,t);o.layers=this.layers,this.add(o);const l=new Sn(as,os,e,t);l.layers=this.layers,this.add(l);const a=new Sn(as,os,e,t);a.layers=this.layers,this.add(a);const h=new Sn(as,os,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,a]=t;for(const h of t)this.remove(h);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,l,a,h,c]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,l),e.setRenderTarget(i,3,s),e.render(t,a),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(u,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Fh extends Zt{constructor(e,t,i,s,r,o,l,a,h,c){e=e!==void 0?e:[],t=t!==void 0?t:Ss,super(e,t,i,s,r,o,l,a,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vd extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Cs(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:yi});r.uniforms.tEquirect.value=t;const o=new ln(s,r),l=t.minFilter;return t.minFilter===Gi&&(t.minFilter=zn),new _d(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const Ha=new X,xd=new X,Md=new Ye;class Fi{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ha.subVectors(i,t).cross(xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ha),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Md.getNormalMatrix(e),s=this.coplanarPoint(Ha).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new er,Tr=new X;class kh{constructor(e=new Fi,t=new Fi,i=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti){const i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],a=s[3],h=s[4],c=s[5],u=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],d=s[12],M=s[13],E=s[14],v=s[15];if(i[0].setComponents(a-r,f-h,p-m,v-d).normalize(),i[1].setComponents(a+r,f+h,p+m,v+d).normalize(),i[2].setComponents(a+o,f+c,p+g,v+M).normalize(),i[3].setComponents(a-o,f-c,p-g,v-M).normalize(),i[4].setComponents(a-l,f-u,p-_,v-E).normalize(),t===ti)i[5].setComponents(a+l,f+u,p+_,v+E).normalize();else if(t===Jr)i[5].setComponents(l,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Tr.x=s.normal.x>0?e.max.x:e.min.x,Tr.y=s.normal.y>0?e.max.y:e.min.y,Tr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Oh(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function yd(n){const e=new WeakMap;function t(l,a){const h=l.array,c=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(a,f),n.bufferData(a,h,c),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,a,h){const c=a.array,u=a.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,c);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){const g=u[f],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){const _=u[m];n.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const a=e.get(l);a&&(n.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const c=e.get(l);(!c||c.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,a));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,a),h.version=l.version}}return{get:s,remove:r,update:o}}class xi extends kn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,l=Math.floor(i),a=Math.floor(s),h=l+1,c=a+1,u=e/l,f=t/a,m=[],g=[],_=[],p=[];for(let d=0;d<c;d++){const M=d*f-o;for(let E=0;E<h;E++){const v=E*u-r;g.push(v,-M,0),_.push(0,0,1),p.push(E/l),p.push(1-d/a)}}for(let d=0;d<a;d++)for(let M=0;M<l;M++){const E=M+h*d,v=M+h*(d+1),P=M+1+h*(d+1),w=M+1+h*d;m.push(E,v,w),m.push(v,P,w)}this.setIndex(m),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.width,e.height,e.widthSegments,e.heightSegments)}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Fd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,qd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,np=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,pp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Mp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Lp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,am=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,mm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Pm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Um=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Fm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Om=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,qm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ym=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$m=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Km=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:Sd,alphahash_pars_fragment:bd,alphamap_fragment:Ed,alphamap_pars_fragment:Td,alphatest_fragment:wd,alphatest_pars_fragment:Ad,aomap_fragment:Rd,aomap_pars_fragment:Cd,batching_pars_vertex:Pd,batching_vertex:Ld,begin_vertex:Dd,beginnormal_vertex:Id,bsdfs:Ud,iridescence_fragment:Nd,bumpmap_pars_fragment:Fd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:Od,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:zd,color_fragment:Vd,color_pars_fragment:Gd,color_pars_vertex:Hd,color_vertex:Wd,common:Xd,cube_uv_reflection_fragment:qd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:$d,displacementmap_vertex:jd,emissivemap_fragment:Zd,emissivemap_pars_fragment:Kd,colorspace_fragment:Jd,colorspace_pars_fragment:Qd,envmap_fragment:ep,envmap_common_pars_fragment:tp,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:fp,lights_pars_begin:dp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:_p,lights_phong_pars_fragment:vp,lights_physical_fragment:xp,lights_physical_pars_fragment:Mp,lights_fragment_begin:yp,lights_fragment_maps:Sp,lights_fragment_end:bp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Ap,map_fragment:Rp,map_pars_fragment:Cp,map_particle_fragment:Pp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Up,morphcolor_vertex:Np,morphnormal_vertex:Fp,morphtarget_pars_vertex:kp,morphtarget_vertex:Op,normal_fragment_begin:Bp,normal_fragment_maps:zp,normal_pars_fragment:Vp,normal_pars_vertex:Gp,normal_vertex:Hp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:$p,opaque_fragment:jp,packing:Zp,premultiplied_alpha_fragment:Kp,project_vertex:Jp,dithering_fragment:Qp,dithering_pars_fragment:em,roughnessmap_fragment:tm,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:im,shadowmap_pars_vertex:sm,shadowmap_vertex:rm,shadowmask_pars_fragment:am,skinbase_vertex:om,skinning_pars_vertex:lm,skinning_vertex:cm,skinnormal_vertex:hm,specularmap_fragment:um,specularmap_pars_fragment:fm,tonemapping_fragment:dm,tonemapping_pars_fragment:pm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:_m,uv_pars_vertex:vm,uv_vertex:xm,worldpos_vertex:Mm,background_vert:ym,background_frag:Sm,backgroundCube_vert:bm,backgroundCube_frag:Em,cube_vert:Tm,cube_frag:wm,depth_vert:Am,depth_frag:Rm,distanceRGBA_vert:Cm,distanceRGBA_frag:Pm,equirect_vert:Lm,equirect_frag:Dm,linedashed_vert:Im,linedashed_frag:Um,meshbasic_vert:Nm,meshbasic_frag:Fm,meshlambert_vert:km,meshlambert_frag:Om,meshmatcap_vert:Bm,meshmatcap_frag:zm,meshnormal_vert:Vm,meshnormal_frag:Gm,meshphong_vert:Hm,meshphong_frag:Wm,meshphysical_vert:Xm,meshphysical_frag:qm,meshtoon_vert:Ym,meshtoon_frag:$m,points_vert:jm,points_frag:Zm,shadow_vert:Km,shadow_frag:Jm,sprite_vert:Qm,sprite_frag:e0},_e={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Bn={basic:{uniforms:Jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new St(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Jt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Jt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Jt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new St(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Jt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Jt([_e.points,_e.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Jt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Jt([_e.common,_e.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Jt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Jt([_e.sprite,_e.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Jt([_e.common,_e.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Jt([_e.lights,_e.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Bn.physical={uniforms:Jt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const wr={r:0,b:0,g:0},Di=new Fn,t0=new Lt;function n0(n,e,t,i,s,r,o){const l=new St(0);let a=r===!0?0:1,h,c,u=null,f=0,m=null;function g(M){let E=M.isScene===!0?M.background:null;return E&&E.isTexture&&(E=(M.backgroundBlurriness>0?t:e).get(E)),E}function _(M){let E=!1;const v=g(M);v===null?d(l,a):v&&v.isColor&&(d(v,1),E=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,E){const v=g(E);v&&(v.isCubeTexture||v.mapping===oa)?(c===void 0&&(c=new ln(new Cs(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:ws(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Di.copy(E.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t0.makeRotationFromEuler(Di)),c.material.toneMapped=lt.getTransfer(v.colorSpace)!==yt,(u!==v||f!==v.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,m=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new ln(new xi(2,2),new En({name:"BackgroundMaterial",uniforms:ws(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=lt.getTransfer(v.colorSpace)!==yt,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,m=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function d(M,E){M.getRGB(wr,Uh(n)),i.buffers.color.setClear(wr.r,wr.g,wr.b,E,o)}return{getClearColor:function(){return l},setClearColor:function(M,E=1){l.set(M),a=E,d(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,d(l,a)},render:_,addToRenderList:p}}function i0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function l(S,L,G,Y,z){let K=!1;const Z=u(Y,G,L);r!==Z&&(r=Z,h(r.object)),K=m(S,Y,G,z),K&&g(S,Y,G,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(S,L,G,Y),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function a(){return n.createVertexArray()}function h(S){return n.bindVertexArray(S)}function c(S){return n.deleteVertexArray(S)}function u(S,L,G){const Y=G.wireframe===!0;let z=i[S.id];z===void 0&&(z={},i[S.id]=z);let K=z[L.id];K===void 0&&(K={},z[L.id]=K);let Z=K[Y];return Z===void 0&&(Z=f(a()),K[Y]=Z),Z}function f(S){const L=[],G=[],Y=[];for(let z=0;z<t;z++)L[z]=0,G[z]=0,Y[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:Y,object:S,attributes:{},index:null}}function m(S,L,G,Y){const z=r.attributes,K=L.attributes;let Z=0;const Q=G.getAttributes();for(const W in Q)if(Q[W].location>=0){const de=z[W];let Ee=K[W];if(Ee===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Ee=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Ee=S.instanceColor)),de===void 0||de.attribute!==Ee||Ee&&de.data!==Ee.data)return!0;Z++}return r.attributesNum!==Z||r.index!==Y}function g(S,L,G,Y){const z={},K=L.attributes;let Z=0;const Q=G.getAttributes();for(const W in Q)if(Q[W].location>=0){let de=K[W];de===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(de=S.instanceColor));const Ee={};Ee.attribute=de,de&&de.data&&(Ee.data=de.data),z[W]=Ee,Z++}r.attributes=z,r.attributesNum=Z,r.index=Y}function _(){const S=r.newAttributes;for(let L=0,G=S.length;L<G;L++)S[L]=0}function p(S){d(S,0)}function d(S,L){const G=r.newAttributes,Y=r.enabledAttributes,z=r.attributeDivisors;G[S]=1,Y[S]===0&&(n.enableVertexAttribArray(S),Y[S]=1),z[S]!==L&&(n.vertexAttribDivisor(S,L),z[S]=L)}function M(){const S=r.newAttributes,L=r.enabledAttributes;for(let G=0,Y=L.length;G<Y;G++)L[G]!==S[G]&&(n.disableVertexAttribArray(G),L[G]=0)}function E(S,L,G,Y,z,K,Z){Z===!0?n.vertexAttribIPointer(S,L,G,z,K):n.vertexAttribPointer(S,L,G,Y,z,K)}function v(S,L,G,Y){_();const z=Y.attributes,K=G.getAttributes(),Z=L.defaultAttributeValues;for(const Q in K){const W=K[Q];if(W.location>=0){let le=z[Q];if(le===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),le!==void 0){const de=le.normalized,Ee=le.itemSize,ke=e.get(le);if(ke===void 0)continue;const We=ke.buffer,J=ke.type,re=ke.bytesPerElement,Ae=J===n.INT||J===n.UNSIGNED_INT||le.gpuType===rl;if(le.isInterleavedBufferAttribute){const me=le.data,Ue=me.stride,Le=le.offset;if(me.isInstancedInterleavedBuffer){for(let $e=0;$e<W.locationSize;$e++)d(W.location+$e,me.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let $e=0;$e<W.locationSize;$e++)p(W.location+$e);n.bindBuffer(n.ARRAY_BUFFER,We);for(let $e=0;$e<W.locationSize;$e++)E(W.location+$e,Ee/W.locationSize,J,de,Ue*re,(Le+Ee/W.locationSize*$e)*re,Ae)}else{if(le.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)d(W.location+me,le.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let me=0;me<W.locationSize;me++)p(W.location+me);n.bindBuffer(n.ARRAY_BUFFER,We);for(let me=0;me<W.locationSize;me++)E(W.location+me,Ee/W.locationSize,J,de,Ee*re,Ee/W.locationSize*me*re,Ae)}}else if(Z!==void 0){const de=Z[Q];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(W.location,de);break;case 3:n.vertexAttrib3fv(W.location,de);break;case 4:n.vertexAttrib4fv(W.location,de);break;default:n.vertexAttrib1fv(W.location,de)}}}}M()}function P(){D();for(const S in i){const L=i[S];for(const G in L){const Y=L[G];for(const z in Y)c(Y[z].object),delete Y[z];delete L[G]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const L=i[S.id];for(const G in L){const Y=L[G];for(const z in Y)c(Y[z].object),delete Y[z];delete L[G]}delete i[S.id]}function R(S){for(const L in i){const G=i[L];if(G[S.id]===void 0)continue;const Y=G[S.id];for(const z in Y)c(Y[z].object),delete Y[z];delete G[S.id]}}function D(){T(),o=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function s0(n,e,t){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),t.update(c,i,1)}function o(h,c,u){u!==0&&(n.drawArraysInstanced(i,h,c,u),t.update(c,i,u))}function l(h,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let m=0;for(let g=0;g<u;g++)m+=c[g];t.update(m,i,1)}function a(h,c,u,f){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)o(h[g],c[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,c,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=c[_]*f[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function r0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==bn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(R){const D=R===Js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==si&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Un&&!D)}function a(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=a(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:P,maxSamples:w}}function a0(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Fi,l=new Ye,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=c(u,f,0)},this.setState=function(u,f,m){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?c(null):h();else{const M=r?0:i,E=M*4;let v=d.clippingState||null;a.value=v,v=c(g,f,E,m);for(let P=0;P!==E;++P)v[P]=t[P];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){a.value!==t&&(a.value=t,a.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,f,m,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=a.value,g!==!0||p===null){const d=m+_*4,M=f.matrixWorldInverse;l.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,v=m;E!==_;++E,v+=4)o.copy(u[E]).applyMatrix4(M,l),o.normal.toArray(p,v),p[v+3]=o.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function o0(n){let e=new WeakMap;function t(o,l){return l===mo?o.mapping=Ss:l===go&&(o.mapping=bs),o}function i(o){if(o&&o.isTexture){const l=o.mapping;if(l===mo||l===go)if(e.has(o)){const a=e.get(o).texture;return t(a,o.mapping)}else{const a=o.image;if(a&&a.height>0){const h=new vd(a.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){const l=o.target;l.removeEventListener("dispose",s);const a=e.get(l);a!==void 0&&(e.delete(l),a.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class l0 extends Nh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=c*this.view.offsetY,a=l-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const gs=4,ec=[.125,.215,.35,.446,.526,.582],zi=20,Wa=new l0,tc=new St;let Xa=null,qa=0,Ya=0,$a=!1;const ki=(1+Math.sqrt(5))/2,ls=1/ki,nc=[new X(-ki,ls,0),new X(ki,ls,0),new X(-ls,0,ki),new X(ls,0,ki),new X(0,ki,-ls),new X(0,ki,ls),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class ic{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xa,qa,Ya),this._renderer.xr.enabled=$a,e.scissorTest=!1,Ar(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Js,format:bn,colorSpace:As,depthBuffer:!1},s=sc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sc(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c0(r)),this._blurMaterial=h0(r,e,t)}return s}_compileMaterial(e){const t=new ln(this._lodPlanes[0],e);this._renderer.compile(t,Wa)}_sceneToCubeUV(e,t,i,s){const l=new Sn(90,1,t,i),a=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor(tc),c.toneMapping=Si,c.autoClear=!1;const m=new Lh({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new ln(new Cs,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(tc),_=!0);for(let d=0;d<6;d++){const M=d%3;M===0?(l.up.set(0,a[d],0),l.lookAt(h[d],0,0)):M===1?(l.up.set(0,0,a[d]),l.lookAt(0,h[d],0)):(l.up.set(0,a[d],0),l.lookAt(0,0,h[d]));const E=this._cubeSize;Ar(s,M*E,d>2?E:0,E,E),c.setRenderTarget(s),_&&c.render(g,l),c.render(e,l)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=u,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ss||e.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ln(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=e;const a=this._cubeSize;Ar(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(o,Wa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=nc[(s-r-1)%nc.length];this._blur(e,r-1,r,o,l)}t.autoClear=i}_blur(e,t,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,l){const a=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new ln(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*zi-1),_=r/g,p=isFinite(r)?1+Math.floor(c*_):zi;p>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zi}`);const d=[];let M=0;for(let R=0;R<zi;++R){const D=R/_,T=Math.exp(-D*D/2);d.push(T),R===0?M+=T:R<p&&(M+=2*T)}for(let R=0;R<d.length;R++)d[R]=d[R]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-i;const v=this._sizeLods[s],P=3*v*(s>E-gs?s-E+gs:0),w=4*(this._cubeSize-v);Ar(t,P,w,3*v,2*v),a.setRenderTarget(t),a.render(u,Wa)}}function c0(n){const e=[],t=[],i=[];let s=n;const r=n-gs+1+ec.length;for(let o=0;o<r;o++){const l=Math.pow(2,s);t.push(l);let a=1/l;o>n-gs?a=ec[o-n+gs-1]:o===0&&(a=0),i.push(a);const h=1/(l-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],m=6,g=6,_=3,p=2,d=1,M=new Float32Array(_*g*m),E=new Float32Array(p*g*m),v=new Float32Array(d*g*m);for(let w=0;w<m;w++){const R=w%3*2/3-1,D=w>2?0:-1,T=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];M.set(T,_*g*w),E.set(f,p*g*w);const S=[w,w,w,w,w,w];v.set(S,d*g*w)}const P=new kn;P.setAttribute("position",new Nn(M,_)),P.setAttribute("uv",new Nn(E,p)),P.setAttribute("faceIndex",new Nn(v,d)),e.push(P),s>gs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function sc(n,e,t){const i=new Xi(n,e,t);return i.texture.mapping=oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ar(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function h0(n,e,t){const i=new Float32Array(zi),s=new X(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function rc(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ac(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function fl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function u0(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){const a=l.mapping,h=a===mo||a===go,c=a===Ss||a===bs;if(h||c){let u=e.get(l);const f=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new ic(n)),u=h?t.fromEquirectangular(l,u):t.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),u.texture;if(u!==void 0)return u.texture;{const m=l.image;return h&&m&&m.height>0||c&&m&&s(m)?(t===null&&(t=new ic(n)),u=h?t.fromEquirectangular(l):t.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let a=0;const h=6;for(let c=0;c<h;c++)l[c]!==void 0&&a++;return a===h}function r(l){const a=l.target;a.removeEventListener("dispose",r);const h=e.get(a);h!==void 0&&(e.delete(a),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function f0(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Gs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function d0(n,e,t,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,d=_.length;p<d;p++)e.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function a(u){const f=u.attributes;for(const g in f)e.update(f[g],n.ARRAY_BUFFER);const m=u.morphAttributes;for(const g in m){const _=m[g];for(let p=0,d=_.length;p<d;p++)e.update(_[p],n.ARRAY_BUFFER)}}function h(u){const f=[],m=u.index,g=u.attributes.position;let _=0;if(m!==null){const M=m.array;_=m.version;for(let E=0,v=M.length;E<v;E+=3){const P=M[E+0],w=M[E+1],R=M[E+2];f.push(P,w,w,R,R,P)}}else if(g!==void 0){const M=g.array;_=g.version;for(let E=0,v=M.length/3-1;E<v;E+=3){const P=E+0,w=E+1,R=E+2;f.push(P,w,w,R,R,P)}}else return;const p=new(wh(f)?Ih:Dh)(f,1);p.version=_;const d=r.get(u);d&&e.remove(d),r.set(u,p)}function c(u){const f=r.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&h(u)}else h(u);return r.get(u)}return{get:l,update:a,getWireframeAttribute:c}}function p0(n,e,t){let i;function s(f){i=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function a(f,m){n.drawElements(i,m,r,f*o),t.update(m,i,1)}function h(f,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,f*o,g),t.update(m,i,g))}function c(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,i,1)}function u(f,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)h(f[d]/o,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,_,0,g);let d=0;for(let M=0;M<g;M++)d+=m[M]*_[M];t.update(d,i,1)}}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function m0(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function g0(n,e,t){const i=new WeakMap,s=new It;function r(o,l,a){const h=o.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=c!==void 0?c.length:0;let f=i.get(l);if(f===void 0||f.count!==u){let S=function(){D.dispose(),i.delete(l),l.removeEventListener("dispose",S)};var m=S;f!==void 0&&f.texture.dispose();const g=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,p=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],M=l.morphAttributes.normal||[],E=l.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let P=l.attributes.position.count*v,w=1;P>e.maxTextureSize&&(w=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const R=new Float32Array(P*w*4*u),D=new Rh(R,P,w,u);D.type=Un,D.needsUpdate=!0;const T=v*4;for(let L=0;L<u;L++){const G=d[L],Y=M[L],z=E[L],K=P*w*4*L;for(let Z=0;Z<G.count;Z++){const Q=Z*T;g===!0&&(s.fromBufferAttribute(G,Z),R[K+Q+0]=s.x,R[K+Q+1]=s.y,R[K+Q+2]=s.z,R[K+Q+3]=0),_===!0&&(s.fromBufferAttribute(Y,Z),R[K+Q+4]=s.x,R[K+Q+5]=s.y,R[K+Q+6]=s.z,R[K+Q+7]=0),p===!0&&(s.fromBufferAttribute(z,Z),R[K+Q+8]=s.x,R[K+Q+9]=s.y,R[K+Q+10]=s.z,R[K+Q+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new it(P,w)},i.set(l,f),l.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<h.length;p++)g+=h[p];const _=l.morphTargetsRelative?1:1-g;a.getUniforms().setValue(n,"morphTargetBaseInfluence",_),a.getUniforms().setValue(n,"morphTargetInfluences",h)}a.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function _0(n,e,t,i){let s=new WeakMap;function r(a){const h=i.render.frame,c=a.geometry,u=e.get(a,c);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),s.get(a)!==h&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),s.set(a,h))),a.isSkinnedMesh){const f=a.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(a){const h=a.target;h.removeEventListener("dispose",l),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}class Bh extends Zt{constructor(e,t,i,s,r,o,l,a,h,c=vs){if(c!==vs&&c!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===vs&&(i=Wi),i===void 0&&c===Ts&&(i=Es),super(null,s,r,o,l,a,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:mn,this.minFilter=a!==void 0?a:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const zh=new Zt,oc=new Bh(1,1),Vh=new Rh,Gh=new td,Hh=new Fh,lc=[],cc=[],hc=new Float32Array(16),uc=new Float32Array(9),fc=new Float32Array(4);function Ps(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=lc[s];if(r===void 0&&(r=new Float32Array(s),lc[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ha(n,e){let t=cc[e];t===void 0&&(t=new Int32Array(e),cc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function v0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function x0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function M0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function y0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function S0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;fc.set(i),n.uniformMatrix2fv(this.addr,!1,fc),Bt(t,i)}}function b0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;uc.set(i),n.uniformMatrix3fv(this.addr,!1,uc),Bt(t,i)}}function E0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;hc.set(i),n.uniformMatrix4fv(this.addr,!1,hc),Bt(t,i)}}function T0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function A0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function R0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function C0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function P0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function L0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function D0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function I0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(oc.compareFunction=Th,r=oc):r=zh,t.setTexture2D(e||r,s)}function U0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Gh,s)}function N0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Hh,s)}function F0(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Vh,s)}function k0(n){switch(n){case 5126:return v0;case 35664:return x0;case 35665:return M0;case 35666:return y0;case 35674:return S0;case 35675:return b0;case 35676:return E0;case 5124:case 35670:return T0;case 35667:case 35671:return w0;case 35668:case 35672:return A0;case 35669:case 35673:return R0;case 5125:return C0;case 36294:return P0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return F0}}function O0(n,e){n.uniform1fv(this.addr,e)}function B0(n,e){const t=Ps(e,this.size,2);n.uniform2fv(this.addr,t)}function z0(n,e){const t=Ps(e,this.size,3);n.uniform3fv(this.addr,t)}function V0(n,e){const t=Ps(e,this.size,4);n.uniform4fv(this.addr,t)}function G0(n,e){const t=Ps(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function H0(n,e){const t=Ps(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function W0(n,e){const t=Ps(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function X0(n,e){n.uniform1iv(this.addr,e)}function q0(n,e){n.uniform2iv(this.addr,e)}function Y0(n,e){n.uniform3iv(this.addr,e)}function $0(n,e){n.uniform4iv(this.addr,e)}function j0(n,e){n.uniform1uiv(this.addr,e)}function Z0(n,e){n.uniform2uiv(this.addr,e)}function K0(n,e){n.uniform3uiv(this.addr,e)}function J0(n,e){n.uniform4uiv(this.addr,e)}function Q0(n,e,t){const i=this.cache,s=e.length,r=ha(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||zh,r[o])}function eg(n,e,t){const i=this.cache,s=e.length,r=ha(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gh,r[o])}function tg(n,e,t){const i=this.cache,s=e.length,r=ha(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Hh,r[o])}function ng(n,e,t){const i=this.cache,s=e.length,r=ha(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vh,r[o])}function ig(n){switch(n){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return V0;case 35674:return G0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return $0;case 5125:return j0;case 36294:return Z0;case 36295:return K0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}class sg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=k0(t.type)}}class rg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ig(t.type)}}class ag{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const l=s[r];l.setValue(e,t[l.id],i)}}}const ja=/(\w+)(\])?(\[|\.)?/g;function dc(n,e){n.seq.push(e),n.map[e.id]=e}function og(n,e,t){const i=n.name,s=i.length;for(ja.lastIndex=0;;){const r=ja.exec(i),o=ja.lastIndex;let l=r[1];const a=r[2]==="]",h=r[3];if(a&&(l=l|0),h===void 0||h==="["&&o+2===s){dc(t,h===void 0?new sg(l,n,e):new rg(l,n,e));break}else{let u=t.map[l];u===void 0&&(u=new ag(l),dc(t,u)),t=u}}}class Wr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);og(r,o,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const l=t[r],a=i[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function pc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const lg=37297;let cg=0;function hg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}const mc=new Ye;function ug(n){lt._getMatrix(mc,lt.workingColorSpace,n);const e=`mat3( ${mc.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case la:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+hg(n.getShaderSource(e),o)}else return s}function fg(n,e){const t=ug(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dg(n,e){let t;switch(e){case Af:t="Linear";break;case Rf:t="Reinhard";break;case Cf:t="Cineon";break;case Pf:t="ACESFilmic";break;case Df:t="AgX";break;case If:t="Neutral";break;case Lf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rr=new X;function pg(){lt.getLuminanceCoefficients(Rr);const n=Rr.x.toFixed(4),e=Rr.y.toFixed(4),t=Rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function gg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _g(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function Hs(n){return n!==""}function _c(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qo(n){return n.replace(vg,Mg)}const xg=new Map;function Mg(n,e){let t=Ke[e];if(t===void 0){const i=xg.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return qo(t)}const yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xc(n){return n.replace(yg,Sg)}function Sg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===af?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function Eg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ss:case bs:e="ENVMAP_TYPE_CUBE";break;case oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case bs:e="ENVMAP_MODE_REFRACTION";break}return e}function wg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ph:e="ENVMAP_BLENDING_MULTIPLY";break;case Tf:e="ENVMAP_BLENDING_MIX";break;case wf:e="ENVMAP_BLENDING_ADD";break}return e}function Ag(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Rg(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,l=t.fragmentShader;const a=bg(t),h=Eg(t),c=Tg(t),u=wg(t),f=Ag(t),m=mg(t),g=gg(r),_=s.createProgram();let p,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hs).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hs).join(`
`),d.length>0&&(d+=`
`)):(p=[Mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),d=[Mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Si?dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,fg("linearToOutputTexel",t.outputColorSpace),pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),o=qo(o),o=_c(o,t),o=vc(o,t),l=qo(l),l=_c(l,t),l=vc(l,t),o=xc(o),l=xc(l),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const E=M+p+o,v=M+d+l,P=pc(s,s.VERTEX_SHADER,E),w=pc(s,s.FRAGMENT_SHADER,v);s.attachShader(_,P),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(L){if(n.debug.checkShaderErrors){const G=s.getProgramInfoLog(_).trim(),Y=s.getShaderInfoLog(P).trim(),z=s.getShaderInfoLog(w).trim();let K=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,P,w);else{const Q=gc(s,P,"vertex"),W=gc(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+Q+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(Y===""||z==="")&&(Z=!1);Z&&(L.diagnostics={runnable:K,programLog:G,vertexShader:{log:Y,prefix:p},fragmentShader:{log:z,prefix:d}})}s.deleteShader(P),s.deleteShader(w),D=new Wr(s,_),T=_g(s,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,lg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=w,this}let Cg=0;class Pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Lg(e),t.set(e,i)),i}}class Lg{constructor(e){this.id=Cg++,this.code=e,this.usedTimes=0}}function Dg(n,e,t,i,s,r,o){const l=new Ch,a=new Pg,h=new Set,c=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return h.add(T),T===0?"uv":`uv${T}`}function p(T,S,L,G,Y){const z=G.fog,K=Y.geometry,Z=T.isMeshStandardMaterial?G.environment:null,Q=(T.isMeshStandardMaterial?t:e).get(T.envMap||Z),W=Q&&Q.mapping===oa?Q.image.height:null,le=g[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));const de=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ee=de!==void 0?de.length:0;let ke=0;K.morphAttributes.position!==void 0&&(ke=1),K.morphAttributes.normal!==void 0&&(ke=2),K.morphAttributes.color!==void 0&&(ke=3);let We,J,re,Ae;if(le){const at=Bn[le];We=at.vertexShader,J=at.fragmentShader}else We=T.vertexShader,J=T.fragmentShader,a.update(T),re=a.getVertexShaderID(T),Ae=a.getFragmentShaderID(T);const me=n.getRenderTarget(),Ue=n.state.buffers.depth.getReversed(),Le=Y.isInstancedMesh===!0,$e=Y.isBatchedMesh===!0,Mt=!!T.map,Je=!!T.matcap,Et=!!Q,U=!!T.aoMap,Tt=!!T.lightMap,qe=!!T.bumpMap,nt=!!T.normalMap,Re=!!T.displacementMap,vt=!!T.emissiveMap,Fe=!!T.metalnessMap,A=!!T.roughnessMap,y=T.anisotropy>0,j=T.clearcoat>0,ne=T.dispersion>0,ie=T.iridescence>0,te=T.sheen>0,De=T.transmission>0,xe=y&&!!T.anisotropyMap,be=j&&!!T.clearcoatMap,rt=j&&!!T.clearcoatNormalMap,ue=j&&!!T.clearcoatRoughnessMap,Te=ie&&!!T.iridescenceMap,Oe=ie&&!!T.iridescenceThicknessMap,Ge=te&&!!T.sheenColorMap,we=te&&!!T.sheenRoughnessMap,tt=!!T.specularMap,Xe=!!T.specularColorMap,ut=!!T.specularIntensityMap,B=De&&!!T.transmissionMap,ge=De&&!!T.thicknessMap,ee=!!T.gradientMap,se=!!T.alphaMap,Se=T.alphaTest>0,ye=!!T.alphaHash,He=!!T.extensions;let pt=Si;T.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(pt=n.toneMapping);const Ut={shaderID:le,shaderType:T.type,shaderName:T.name,vertexShader:We,fragmentShader:J,defines:T.defines,customVertexShaderID:re,customFragmentShaderID:Ae,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:$e,batchingColor:$e&&Y._colorsTexture!==null,instancing:Le,instancingColor:Le&&Y.instanceColor!==null,instancingMorph:Le&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:As,alphaToCoverage:!!T.alphaToCoverage,map:Mt,matcap:Je,envMap:Et,envMapMode:Et&&Q.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:Tt,bumpMap:qe,normalMap:nt,displacementMap:f&&Re,emissiveMap:vt,normalMapObjectSpace:nt&&T.normalMapType===Of,normalMapTangentSpace:nt&&T.normalMapType===kf,metalnessMap:Fe,roughnessMap:A,anisotropy:y,anisotropyMap:xe,clearcoat:j,clearcoatMap:be,clearcoatNormalMap:rt,clearcoatRoughnessMap:ue,dispersion:ne,iridescence:ie,iridescenceMap:Te,iridescenceThicknessMap:Oe,sheen:te,sheenColorMap:Ge,sheenRoughnessMap:we,specularMap:tt,specularColorMap:Xe,specularIntensityMap:ut,transmission:De,transmissionMap:B,thicknessMap:ge,gradientMap:ee,opaque:T.transparent===!1&&T.blending===_s&&T.alphaToCoverage===!1,alphaMap:se,alphaTest:Se,alphaHash:ye,combine:T.combine,mapUv:Mt&&_(T.map.channel),aoMapUv:U&&_(T.aoMap.channel),lightMapUv:Tt&&_(T.lightMap.channel),bumpMapUv:qe&&_(T.bumpMap.channel),normalMapUv:nt&&_(T.normalMap.channel),displacementMapUv:Re&&_(T.displacementMap.channel),emissiveMapUv:vt&&_(T.emissiveMap.channel),metalnessMapUv:Fe&&_(T.metalnessMap.channel),roughnessMapUv:A&&_(T.roughnessMap.channel),anisotropyMapUv:xe&&_(T.anisotropyMap.channel),clearcoatMapUv:be&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:rt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(T.sheenRoughnessMap.channel),specularMapUv:tt&&_(T.specularMap.channel),specularColorMapUv:Xe&&_(T.specularColorMap.channel),specularIntensityMapUv:ut&&_(T.specularIntensityMap.channel),transmissionMapUv:B&&_(T.transmissionMap.channel),thicknessMapUv:ge&&_(T.thicknessMap.channel),alphaMapUv:se&&_(T.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(nt||y),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!K.attributes.uv&&(Mt||se),fog:!!z,useFog:T.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ue,skinning:Y.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:ke,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:Mt&&T.map.isVideoTexture===!0&&lt.getTransfer(T.map.colorSpace)===yt,decodeVideoTextureEmissive:vt&&T.emissiveMap.isVideoTexture===!0&&lt.getTransfer(T.emissiveMap.colorSpace)===yt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===pn,flipSided:T.side===cn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:He&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&T.extensions.multiDraw===!0||$e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ut.vertexUv1s=h.has(1),Ut.vertexUv2s=h.has(2),Ut.vertexUv3s=h.has(3),h.clear(),Ut}function d(T){const S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(const L in T.defines)S.push(L),S.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(M(S,T),E(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function M(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function E(T,S){l.disableAll(),S.supportsVertexTextures&&l.enable(0),S.instancing&&l.enable(1),S.instancingColor&&l.enable(2),S.instancingMorph&&l.enable(3),S.matcap&&l.enable(4),S.envMap&&l.enable(5),S.normalMapObjectSpace&&l.enable(6),S.normalMapTangentSpace&&l.enable(7),S.clearcoat&&l.enable(8),S.iridescence&&l.enable(9),S.alphaTest&&l.enable(10),S.vertexColors&&l.enable(11),S.vertexAlphas&&l.enable(12),S.vertexUv1s&&l.enable(13),S.vertexUv2s&&l.enable(14),S.vertexUv3s&&l.enable(15),S.vertexTangents&&l.enable(16),S.anisotropy&&l.enable(17),S.alphaHash&&l.enable(18),S.batching&&l.enable(19),S.dispersion&&l.enable(20),S.batchingColor&&l.enable(21),T.push(l.mask),l.disableAll(),S.fog&&l.enable(0),S.useFog&&l.enable(1),S.flatShading&&l.enable(2),S.logarithmicDepthBuffer&&l.enable(3),S.reverseDepthBuffer&&l.enable(4),S.skinning&&l.enable(5),S.morphTargets&&l.enable(6),S.morphNormals&&l.enable(7),S.morphColors&&l.enable(8),S.premultipliedAlpha&&l.enable(9),S.shadowMapEnabled&&l.enable(10),S.doubleSided&&l.enable(11),S.flipSided&&l.enable(12),S.useDepthPacking&&l.enable(13),S.dithering&&l.enable(14),S.transmission&&l.enable(15),S.sheen&&l.enable(16),S.opaque&&l.enable(17),S.pointsUvs&&l.enable(18),S.decodeVideoTexture&&l.enable(19),S.decodeVideoTextureEmissive&&l.enable(20),S.alphaToCoverage&&l.enable(21),T.push(l.mask)}function v(T){const S=g[T.type];let L;if(S){const G=Bn[S];L=pd.clone(G.uniforms)}else L=T.uniforms;return L}function P(T,S){let L;for(let G=0,Y=c.length;G<Y;G++){const z=c[G];if(z.cacheKey===S){L=z,++L.usedTimes;break}}return L===void 0&&(L=new Rg(n,S,T,r),c.push(L)),L}function w(T){if(--T.usedTimes===0){const S=c.indexOf(T);c[S]=c[c.length-1],c.pop(),T.destroy()}}function R(T){a.remove(T)}function D(){a.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:v,acquireProgram:P,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:D}}function Ig(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,a){n.get(o)[l]=a}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ug(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function yc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,m,g,_,p){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=p),e++,d}function l(u,f,m,g,_,p){const d=o(u,f,m,g,_,p);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):t.push(d)}function a(u,f,m,g,_,p){const d=o(u,f,m,g,_,p);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function h(u,f){t.length>1&&t.sort(u||Ug),i.length>1&&i.sort(f||yc),s.length>1&&s.sort(f||yc)}function c(){for(let u=e,f=n.length;u<f;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:a,finish:c,sort:h}}function Ng(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new Sc,n.set(i,[o])):s>=r.length?(o=new Sc,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new St};break;case"SpotLight":t={position:new X,direction:new X,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function kg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Og=0;function Bg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zg(n){const e=new Fg,t=kg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new X);const s=new X,r=new Lt,o=new Lt;function l(h){let c=0,u=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,M=0,E=0,v=0,P=0,w=0,R=0;h.sort(Bg);for(let T=0,S=h.length;T<S;T++){const L=h[T],G=L.color,Y=L.intensity,z=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=G.r*Y,u+=G.g*Y,f+=G.b*Y;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(L.sh.coefficients[Z],Y);R++}else if(L.isDirectionalLight){const Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,W=t.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=L.shadow.matrix,M++}i.directional[m]=Z,m++}else if(L.isSpotLight){const Z=e.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(G).multiplyScalar(Y),Z.distance=z,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[_]=Z;const Q=L.shadow;if(L.map&&(i.spotLightMap[P]=L.map,P++,Q.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[_]=Q.matrix,L.castShadow){const W=t.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=K,v++}_++}else if(L.isRectAreaLight){const Z=e.get(L);Z.color.copy(G).multiplyScalar(Y),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[p]=Z,p++}else if(L.isPointLight){const Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){const Q=L.shadow,W=t.get(L);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=Z,g++}else if(L.isHemisphereLight){const Z=e.get(L);Z.skyColor.copy(L.color).multiplyScalar(Y),Z.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[d]=Z,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=f;const D=i.hash;(D.directionalLength!==m||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==p||D.hemiLength!==d||D.numDirectionalShadows!==M||D.numPointShadows!==E||D.numSpotShadows!==v||D.numSpotMaps!==P||D.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=v+P-w,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,D.directionalLength=m,D.pointLength=g,D.spotLength=_,D.rectAreaLength=p,D.hemiLength=d,D.numDirectionalShadows=M,D.numPointShadows=E,D.numSpotShadows=v,D.numSpotMaps=P,D.numLightProbes=R,i.version=Og++)}function a(h,c){let u=0,f=0,m=0,g=0,_=0;const p=c.matrixWorldInverse;for(let d=0,M=h.length;d<M;d++){const E=h[d];if(E.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(E.isSpotLight){const v=i.spot[m];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(E.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:l,setupView:a,state:i}}function bc(n){const e=new zg(n),t=[],i=[];function s(c){h.camera=c,t.length=0,i.length=0}function r(c){t.push(c)}function o(c){i.push(c)}function l(){e.setup(t)}function a(c){e.setupView(t,c)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:l,setupLightsView:a,pushLight:r,pushShadow:o}}function Vg(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let l;return o===void 0?(l=new bc(n),e.set(s,[l])):r>=o.length?(l=new bc(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}class Gg extends ca{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hg extends ca{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qg(n,e,t){let i=new kh;const s=new it,r=new it,o=new It,l=new Gg({depthPacking:Ff}),a=new Hg,h={},c=t.maxTextureSize,u={[wi]:cn,[cn]:wi,[pn]:pn},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new kn;g.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ln(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dh;let d=this.type;this.render=function(w,R,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const T=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),G=n.state;G.setBlending(yi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const Y=d!==ei&&this.type===ei,z=d===ei&&this.type!==ei;for(let K=0,Z=w.length;K<Z;K++){const Q=w[K],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const le=W.getFrameExtents();if(s.multiply(le),r.copy(W.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/le.x),s.x=r.x*le.x,W.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/le.y),s.y=r.y*le.y,W.mapSize.y=r.y)),W.map===null||Y===!0||z===!0){const Ee=this.type!==ei?{minFilter:mn,magFilter:mn}:{};W.map!==null&&W.map.dispose(),W.map=new Xi(s.x,s.y,Ee),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const de=W.getViewportCount();for(let Ee=0;Ee<de;Ee++){const ke=W.getViewport(Ee);o.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),G.viewport(o),W.updateMatrices(Q,Ee),i=W.getFrustum(),v(R,D,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===ei&&M(W,D),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(T,S,L)};function M(w,R){const D=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Xi(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,D,f,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,D,m,_,null)}function E(w,R,D,T){let S=null;const L=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)S=L;else if(S=D.isPointLight===!0?a:l,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const G=S.uuid,Y=R.uuid;let z=h[G];z===void 0&&(z={},h[G]=z);let K=z[Y];K===void 0&&(K=S.clone(),z[Y]=K,R.addEventListener("dispose",P)),S=K}if(S.visible=R.visible,S.wireframe=R.wireframe,T===ei?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const G=n.properties.get(S);G.light=D}return S}function v(w,R,D,T,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ei)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const Y=e.update(w),z=w.material;if(Array.isArray(z)){const K=Y.groups;for(let Z=0,Q=K.length;Z<Q;Z++){const W=K[Z],le=z[W.materialIndex];if(le&&le.visible){const de=E(w,le,T,S);w.onBeforeShadow(n,w,R,D,Y,de,W),n.renderBufferDirect(D,null,Y,de,w,W),w.onAfterShadow(n,w,R,D,Y,de,W)}}}else if(z.visible){const K=E(w,z,T,S);w.onBeforeShadow(n,w,R,D,Y,K,null),n.renderBufferDirect(D,null,Y,K,w,null),w.onAfterShadow(n,w,R,D,Y,K,null)}}const G=w.children;for(let Y=0,z=G.length;Y<z;Y++)v(G[Y],R,D,T,S)}function P(w){w.target.removeEventListener("dispose",P);for(const D in h){const T=h[D],S=w.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}const Yg={[oo]:lo,[co]:fo,[ho]:po,[ys]:uo,[lo]:oo,[fo]:co,[po]:ho,[uo]:ys};function $g(n,e){function t(){let B=!1;const ge=new It;let ee=null;const se=new It(0,0,0,0);return{setMask:function(Se){ee!==Se&&!B&&(n.colorMask(Se,Se,Se,Se),ee=Se)},setLocked:function(Se){B=Se},setClear:function(Se,ye,He,pt,Ut){Ut===!0&&(Se*=pt,ye*=pt,He*=pt),ge.set(Se,ye,He,pt),se.equals(ge)===!1&&(n.clearColor(Se,ye,He,pt),se.copy(ge))},reset:function(){B=!1,ee=null,se.set(-1,0,0,0)}}}function i(){let B=!1,ge=!1,ee=null,se=null,Se=null;return{setReversed:function(ye){if(ge!==ye){const He=e.get("EXT_clip_control");ge?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const pt=Se;Se=null,this.setClear(pt)}ge=ye},getReversed:function(){return ge},setTest:function(ye){ye?me(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(ye){ee!==ye&&!B&&(n.depthMask(ye),ee=ye)},setFunc:function(ye){if(ge&&(ye=Yg[ye]),se!==ye){switch(ye){case oo:n.depthFunc(n.NEVER);break;case lo:n.depthFunc(n.ALWAYS);break;case co:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case ho:n.depthFunc(n.EQUAL);break;case uo:n.depthFunc(n.GEQUAL);break;case fo:n.depthFunc(n.GREATER);break;case po:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=ye}},setLocked:function(ye){B=ye},setClear:function(ye){Se!==ye&&(ge&&(ye=1-ye),n.clearDepth(ye),Se=ye)},reset:function(){B=!1,ee=null,se=null,Se=null,ge=!1}}}function s(){let B=!1,ge=null,ee=null,se=null,Se=null,ye=null,He=null,pt=null,Ut=null;return{setTest:function(at){B||(at?me(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(at){ge!==at&&!B&&(n.stencilMask(at),ge=at)},setFunc:function(at,Kt,_n){(ee!==at||se!==Kt||Se!==_n)&&(n.stencilFunc(at,Kt,_n),ee=at,se=Kt,Se=_n)},setOp:function(at,Kt,_n){(ye!==at||He!==Kt||pt!==_n)&&(n.stencilOp(at,Kt,_n),ye=at,He=Kt,pt=_n)},setLocked:function(at){B=at},setClear:function(at){Ut!==at&&(n.clearStencil(at),Ut=at)},reset:function(){B=!1,ge=null,ee=null,se=null,Se=null,ye=null,He=null,pt=null,Ut=null}}}const r=new t,o=new i,l=new s,a=new WeakMap,h=new WeakMap;let c={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,M=null,E=null,v=null,P=null,w=null,R=new St(0,0,0),D=0,T=!1,S=null,L=null,G=null,Y=null,z=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,Q=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),Z=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Z=Q>=2);let le=null,de={};const Ee=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),We=new It().fromArray(Ee),J=new It().fromArray(ke);function re(B,ge,ee,se){const Se=new Uint8Array(4),ye=n.createTexture();n.bindTexture(B,ye),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<ee;He++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(ge+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return ye}const Ae={};Ae[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),me(n.DEPTH_TEST),o.setFunc(ys),qe(!1),nt(Al),me(n.CULL_FACE),U(yi);function me(B){c[B]!==!0&&(n.enable(B),c[B]=!0)}function Ue(B){c[B]!==!1&&(n.disable(B),c[B]=!1)}function Le(B,ge){return u[B]!==ge?(n.bindFramebuffer(B,ge),u[B]=ge,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ge),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function $e(B,ge){let ee=m,se=!1;if(B){ee=f.get(ge),ee===void 0&&(ee=[],f.set(ge,ee));const Se=B.textures;if(ee.length!==Se.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,He=Se.length;ye<He;ye++)ee[ye]=n.COLOR_ATTACHMENT0+ye;ee.length=Se.length,se=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,se=!0);se&&n.drawBuffers(ee)}function Mt(B){return g!==B?(n.useProgram(B),g=B,!0):!1}const Je={[Bi]:n.FUNC_ADD,[lf]:n.FUNC_SUBTRACT,[cf]:n.FUNC_REVERSE_SUBTRACT};Je[hf]=n.MIN,Je[uf]=n.MAX;const Et={[ff]:n.ZERO,[df]:n.ONE,[pf]:n.SRC_COLOR,[ro]:n.SRC_ALPHA,[Mf]:n.SRC_ALPHA_SATURATE,[vf]:n.DST_COLOR,[gf]:n.DST_ALPHA,[mf]:n.ONE_MINUS_SRC_COLOR,[ao]:n.ONE_MINUS_SRC_ALPHA,[xf]:n.ONE_MINUS_DST_COLOR,[_f]:n.ONE_MINUS_DST_ALPHA,[yf]:n.CONSTANT_COLOR,[Sf]:n.ONE_MINUS_CONSTANT_COLOR,[bf]:n.CONSTANT_ALPHA,[Ef]:n.ONE_MINUS_CONSTANT_ALPHA};function U(B,ge,ee,se,Se,ye,He,pt,Ut,at){if(B===yi){_===!0&&(Ue(n.BLEND),_=!1);return}if(_===!1&&(me(n.BLEND),_=!0),B!==of){if(B!==p||at!==T){if((d!==Bi||v!==Bi)&&(n.blendEquation(n.FUNC_ADD),d=Bi,v=Bi),at)switch(B){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rl:n.blendFunc(n.ONE,n.ONE);break;case Cl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Cl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,E=null,P=null,w=null,R.set(0,0,0),D=0,p=B,T=at}return}Se=Se||ge,ye=ye||ee,He=He||se,(ge!==d||Se!==v)&&(n.blendEquationSeparate(Je[ge],Je[Se]),d=ge,v=Se),(ee!==M||se!==E||ye!==P||He!==w)&&(n.blendFuncSeparate(Et[ee],Et[se],Et[ye],Et[He]),M=ee,E=se,P=ye,w=He),(pt.equals(R)===!1||Ut!==D)&&(n.blendColor(pt.r,pt.g,pt.b,Ut),R.copy(pt),D=Ut),p=B,T=!1}function Tt(B,ge){B.side===pn?Ue(n.CULL_FACE):me(n.CULL_FACE);let ee=B.side===cn;ge&&(ee=!ee),qe(ee),B.blending===_s&&B.transparent===!1?U(yi):U(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const se=B.stencilWrite;l.setTest(se),se&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),vt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(B){S!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),S=B)}function nt(B){B!==sf?(me(n.CULL_FACE),B!==L&&(B===Al?n.cullFace(n.BACK):B===rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),L=B}function Re(B){B!==G&&(Z&&n.lineWidth(B),G=B)}function vt(B,ge,ee){B?(me(n.POLYGON_OFFSET_FILL),(Y!==ge||z!==ee)&&(n.polygonOffset(ge,ee),Y=ge,z=ee)):Ue(n.POLYGON_OFFSET_FILL)}function Fe(B){B?me(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function A(B){B===void 0&&(B=n.TEXTURE0+K-1),le!==B&&(n.activeTexture(B),le=B)}function y(B,ge,ee){ee===void 0&&(le===null?ee=n.TEXTURE0+K-1:ee=le);let se=de[ee];se===void 0&&(se={type:void 0,texture:void 0},de[ee]=se),(se.type!==B||se.texture!==ge)&&(le!==ee&&(n.activeTexture(ee),le=ee),n.bindTexture(B,ge||Ae[B]),se.type=B,se.texture=ge)}function j(){const B=de[le];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ne(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ge(B){We.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),We.copy(B))}function we(B){J.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function tt(B,ge){let ee=h.get(ge);ee===void 0&&(ee=new WeakMap,h.set(ge,ee));let se=ee.get(B);se===void 0&&(se=n.getUniformBlockIndex(ge,B.name),ee.set(B,se))}function Xe(B,ge){const se=h.get(ge).get(B);a.get(ge)!==se&&(n.uniformBlockBinding(ge,se,B.__bindingPointIndex),a.set(ge,se))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},le=null,de={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,M=null,E=null,v=null,P=null,w=null,R=new St(0,0,0),D=0,T=!1,S=null,L=null,G=null,Y=null,z=null,We.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:me,disable:Ue,bindFramebuffer:Le,drawBuffers:$e,useProgram:Mt,setBlending:U,setMaterial:Tt,setFlipSided:qe,setCullFace:nt,setLineWidth:Re,setPolygonOffset:vt,setScissorTest:Fe,activeTexture:A,bindTexture:y,unbindTexture:j,compressedTexImage2D:ne,compressedTexImage3D:ie,texImage2D:Te,texImage3D:Oe,updateUBOMapping:tt,uniformBlockBinding:Xe,texStorage2D:rt,texStorage3D:ue,texSubImage2D:te,texSubImage3D:De,compressedTexSubImage2D:xe,compressedTexSubImage3D:be,scissor:Ge,viewport:we,reset:ut}}function Ec(n,e,t,i){const s=jg(i);switch(t){case xh:return n*e;case yh:return n*e;case Sh:return n*e*2;case ll:return n*e/s.components*s.byteLength;case cl:return n*e/s.components*s.byteLength;case bh:return n*e*2/s.components*s.byteLength;case hl:return n*e*2/s.components*s.byteLength;case Mh:return n*e*3/s.components*s.byteLength;case bn:return n*e*4/s.components*s.byteLength;case ul:return n*e*4/s.components*s.byteLength;case Br:case zr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vr:case Gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mo:case So:return Math.max(n,16)*Math.max(e,8)/4;case xo:case yo:return Math.max(n,8)*Math.max(e,8)/2;case bo:case Eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Co:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Po:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Io:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ko:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hr:case zo:case Vo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Eh:case Go:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ho:case Wo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jg(n){switch(n){case si:case gh:return{byteLength:1,components:1};case Ys:case _h:case Js:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case Wi:case rl:case Un:return{byteLength:4,components:1};case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Zg(n,e,t,i,s,r,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new it,c=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return m?new OffscreenCanvas(A,y):Qr("canvas")}function _(A,y,j){let ne=1;const ie=Fe(A);if((ie.width>j||ie.height>j)&&(ne=j/Math.max(ie.width,ie.height)),ne<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const te=Math.floor(ne*ie.width),De=Math.floor(ne*ie.height);u===void 0&&(u=g(te,De));const xe=y?g(te,De):u;return xe.width=te,xe.height=De,xe.getContext("2d").drawImage(A,0,0,te,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+te+"x"+De+")."),xe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function p(A){return A.generateMipmaps}function d(A){n.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,y,j,ne,ie=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let te=y;if(y===n.RED&&(j===n.FLOAT&&(te=n.R32F),j===n.HALF_FLOAT&&(te=n.R16F),j===n.UNSIGNED_BYTE&&(te=n.R8)),y===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.R8UI),j===n.UNSIGNED_SHORT&&(te=n.R16UI),j===n.UNSIGNED_INT&&(te=n.R32UI),j===n.BYTE&&(te=n.R8I),j===n.SHORT&&(te=n.R16I),j===n.INT&&(te=n.R32I)),y===n.RG&&(j===n.FLOAT&&(te=n.RG32F),j===n.HALF_FLOAT&&(te=n.RG16F),j===n.UNSIGNED_BYTE&&(te=n.RG8)),y===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.RG8UI),j===n.UNSIGNED_SHORT&&(te=n.RG16UI),j===n.UNSIGNED_INT&&(te=n.RG32UI),j===n.BYTE&&(te=n.RG8I),j===n.SHORT&&(te=n.RG16I),j===n.INT&&(te=n.RG32I)),y===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.RGB8UI),j===n.UNSIGNED_SHORT&&(te=n.RGB16UI),j===n.UNSIGNED_INT&&(te=n.RGB32UI),j===n.BYTE&&(te=n.RGB8I),j===n.SHORT&&(te=n.RGB16I),j===n.INT&&(te=n.RGB32I)),y===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),j===n.UNSIGNED_INT&&(te=n.RGBA32UI),j===n.BYTE&&(te=n.RGBA8I),j===n.SHORT&&(te=n.RGBA16I),j===n.INT&&(te=n.RGBA32I)),y===n.RGB&&j===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),y===n.RGBA){const De=ie?la:lt.getTransfer(ne);j===n.FLOAT&&(te=n.RGBA32F),j===n.HALF_FLOAT&&(te=n.RGBA16F),j===n.UNSIGNED_BYTE&&(te=De===yt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(A,y){let j;return A?y===null||y===Wi||y===Es?j=n.DEPTH24_STENCIL8:y===Un?j=n.DEPTH32F_STENCIL8:y===Ys&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wi||y===Es?j=n.DEPTH_COMPONENT24:y===Un?j=n.DEPTH_COMPONENT32F:y===Ys&&(j=n.DEPTH_COMPONENT16),j}function P(A,y){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==mn&&A.minFilter!==zn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function w(A){const y=A.target;y.removeEventListener("dispose",w),D(y),y.isVideoTexture&&c.delete(y)}function R(A){const y=A.target;y.removeEventListener("dispose",R),S(y)}function D(A){const y=i.get(A);if(y.__webglInit===void 0)return;const j=A.source,ne=f.get(j);if(ne){const ie=ne[y.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&T(A),Object.keys(ne).length===0&&f.delete(j)}i.remove(A)}function T(A){const y=i.get(A);n.deleteTexture(y.__webglTexture);const j=A.source,ne=f.get(j);delete ne[y.__cacheKey],o.memory.textures--}function S(A){const y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let ie=0;ie<y.__webglFramebuffer[ne].length;ie++)n.deleteFramebuffer(y.__webglFramebuffer[ne][ie]);else n.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)n.deleteFramebuffer(y.__webglFramebuffer[ne]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const j=A.textures;for(let ne=0,ie=j.length;ne<ie;ne++){const te=i.get(j[ne]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(j[ne])}i.remove(A)}let L=0;function G(){L=0}function Y(){const A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function z(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function K(A,y){const j=i.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.version>0&&j.__version!==A.version){const ne=A.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(j,A,y);return}}t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+y)}function Z(A,y){const j=i.get(A);if(A.version>0&&j.__version!==A.version){J(j,A,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+y)}function Q(A,y){const j=i.get(A);if(A.version>0&&j.__version!==A.version){J(j,A,y);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+y)}function W(A,y){const j=i.get(A);if(A.version>0&&j.__version!==A.version){re(j,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+y)}const le={[_o]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[vo]:n.MIRRORED_REPEAT},de={[mn]:n.NEAREST,[Uf]:n.NEAREST_MIPMAP_NEAREST,[lr]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Ma]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},Ee={[Bf]:n.NEVER,[Xf]:n.ALWAYS,[zf]:n.LESS,[Th]:n.LEQUAL,[Vf]:n.EQUAL,[Wf]:n.GEQUAL,[Gf]:n.GREATER,[Hf]:n.NOTEQUAL};function ke(A,y){if(y.type===Un&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===zn||y.magFilter===Ma||y.magFilter===lr||y.magFilter===Gi||y.minFilter===zn||y.minFilter===Ma||y.minFilter===lr||y.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,le[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,le[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,le[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,de[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,de[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ee[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===mn||y.minFilter!==lr&&y.minFilter!==Gi||y.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function We(A,y){let j=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",w));const ne=y.source;let ie=f.get(ne);ie===void 0&&(ie={},f.set(ne,ie));const te=z(y);if(te!==A.__cacheKey){ie[te]===void 0&&(ie[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ie[te].usedTimes++;const De=ie[A.__cacheKey];De!==void 0&&(ie[A.__cacheKey].usedTimes--,De.usedTimes===0&&T(y)),A.__cacheKey=te,A.__webglTexture=ie[te].texture}return j}function J(A,y,j){let ne=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ne=n.TEXTURE_3D);const ie=We(A,y),te=y.source;t.bindTexture(ne,A.__webglTexture,n.TEXTURE0+j);const De=i.get(te);if(te.version!==De.__version||ie===!0){t.activeTexture(n.TEXTURE0+j);const xe=lt.getPrimaries(lt.workingColorSpace),be=y.colorSpace===vi?null:lt.getPrimaries(y.colorSpace),rt=y.colorSpace===vi||xe===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ue=_(y.image,!1,s.maxTextureSize);ue=vt(y,ue);const Te=r.convert(y.format,y.colorSpace),Oe=r.convert(y.type);let Ge=E(y.internalFormat,Te,Oe,y.colorSpace,y.isVideoTexture);ke(ne,y);let we;const tt=y.mipmaps,Xe=y.isVideoTexture!==!0,ut=De.__version===void 0||ie===!0,B=te.dataReady,ge=P(y,ue);if(y.isDepthTexture)Ge=v(y.format===Ts,y.type),ut&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,Ge,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Ge,ue.width,ue.height,0,Te,Oe,null));else if(y.isDataTexture)if(tt.length>0){Xe&&ut&&t.texStorage2D(n.TEXTURE_2D,ge,Ge,tt[0].width,tt[0].height);for(let ee=0,se=tt.length;ee<se;ee++)we=tt[ee],Xe?B&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,we.width,we.height,Te,Oe,we.data):t.texImage2D(n.TEXTURE_2D,ee,Ge,we.width,we.height,0,Te,Oe,we.data);y.generateMipmaps=!1}else Xe?(ut&&t.texStorage2D(n.TEXTURE_2D,ge,Ge,ue.width,ue.height),B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue.width,ue.height,Te,Oe,ue.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,ue.width,ue.height,0,Te,Oe,ue.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Xe&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ge,tt[0].width,tt[0].height,ue.depth);for(let ee=0,se=tt.length;ee<se;ee++)if(we=tt[ee],y.format!==bn)if(Te!==null)if(Xe){if(B)if(y.layerUpdates.size>0){const Se=Ec(we.width,we.height,y.format,y.type);for(const ye of y.layerUpdates){const He=we.data.subarray(ye*Se/we.data.BYTES_PER_ELEMENT,(ye+1)*Se/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,ye,we.width,we.height,1,Te,He)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,ue.depth,Te,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Ge,we.width,we.height,ue.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,ue.depth,Te,Oe,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Ge,we.width,we.height,ue.depth,0,Te,Oe,we.data)}else{Xe&&ut&&t.texStorage2D(n.TEXTURE_2D,ge,Ge,tt[0].width,tt[0].height);for(let ee=0,se=tt.length;ee<se;ee++)we=tt[ee],y.format!==bn?Te!==null?Xe?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,we.width,we.height,Te,we.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Ge,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?B&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,we.width,we.height,Te,Oe,we.data):t.texImage2D(n.TEXTURE_2D,ee,Ge,we.width,we.height,0,Te,Oe,we.data)}else if(y.isDataArrayTexture)if(Xe){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ge,ue.width,ue.height,ue.depth),B)if(y.layerUpdates.size>0){const ee=Ec(ue.width,ue.height,y.format,y.type);for(const se of y.layerUpdates){const Se=ue.data.subarray(se*ee/ue.data.BYTES_PER_ELEMENT,(se+1)*ee/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,ue.width,ue.height,1,Te,Oe,Se)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Te,Oe,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,ue.width,ue.height,ue.depth,0,Te,Oe,ue.data);else if(y.isData3DTexture)Xe?(ut&&t.texStorage3D(n.TEXTURE_3D,ge,Ge,ue.width,ue.height,ue.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Te,Oe,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,ue.width,ue.height,ue.depth,0,Te,Oe,ue.data);else if(y.isFramebufferTexture){if(ut)if(Xe)t.texStorage2D(n.TEXTURE_2D,ge,Ge,ue.width,ue.height);else{let ee=ue.width,se=ue.height;for(let Se=0;Se<ge;Se++)t.texImage2D(n.TEXTURE_2D,Se,Ge,ee,se,0,Te,Oe,null),ee>>=1,se>>=1}}else if(tt.length>0){if(Xe&&ut){const ee=Fe(tt[0]);t.texStorage2D(n.TEXTURE_2D,ge,Ge,ee.width,ee.height)}for(let ee=0,se=tt.length;ee<se;ee++)we=tt[ee],Xe?B&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Te,Oe,we):t.texImage2D(n.TEXTURE_2D,ee,Ge,Te,Oe,we);y.generateMipmaps=!1}else if(Xe){if(ut){const ee=Fe(ue);t.texStorage2D(n.TEXTURE_2D,ge,Ge,ee.width,ee.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Oe,ue)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Te,Oe,ue);p(y)&&d(ne),De.__version=te.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function re(A,y,j){if(y.image.length!==6)return;const ne=We(A,y),ie=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+j);const te=i.get(ie);if(ie.version!==te.__version||ne===!0){t.activeTexture(n.TEXTURE0+j);const De=lt.getPrimaries(lt.workingColorSpace),xe=y.colorSpace===vi?null:lt.getPrimaries(y.colorSpace),be=y.colorSpace===vi||De===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const rt=y.isCompressedTexture||y.image[0].isCompressedTexture,ue=y.image[0]&&y.image[0].isDataTexture,Te=[];for(let se=0;se<6;se++)!rt&&!ue?Te[se]=_(y.image[se],!0,s.maxCubemapSize):Te[se]=ue?y.image[se].image:y.image[se],Te[se]=vt(y,Te[se]);const Oe=Te[0],Ge=r.convert(y.format,y.colorSpace),we=r.convert(y.type),tt=E(y.internalFormat,Ge,we,y.colorSpace),Xe=y.isVideoTexture!==!0,ut=te.__version===void 0||ne===!0,B=ie.dataReady;let ge=P(y,Oe);ke(n.TEXTURE_CUBE_MAP,y);let ee;if(rt){Xe&&ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,tt,Oe.width,Oe.height);for(let se=0;se<6;se++){ee=Te[se].mipmaps;for(let Se=0;Se<ee.length;Se++){const ye=ee[Se];y.format!==bn?Ge!==null?Xe?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se,0,0,ye.width,ye.height,Ge,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se,tt,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se,0,0,ye.width,ye.height,Ge,we,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se,tt,ye.width,ye.height,0,Ge,we,ye.data)}}}else{if(ee=y.mipmaps,Xe&&ut){ee.length>0&&ge++;const se=Fe(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,tt,se.width,se.height)}for(let se=0;se<6;se++)if(ue){Xe?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Te[se].width,Te[se].height,Ge,we,Te[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,tt,Te[se].width,Te[se].height,0,Ge,we,Te[se].data);for(let Se=0;Se<ee.length;Se++){const He=ee[Se].image[se].image;Xe?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se+1,0,0,He.width,He.height,Ge,we,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se+1,tt,He.width,He.height,0,Ge,we,He.data)}}else{Xe?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ge,we,Te[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,tt,Ge,we,Te[se]);for(let Se=0;Se<ee.length;Se++){const ye=ee[Se];Xe?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se+1,0,0,Ge,we,ye.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se+1,tt,Ge,we,ye.image[se])}}}p(y)&&d(n.TEXTURE_CUBE_MAP),te.__version=ie.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Ae(A,y,j,ne,ie,te){const De=r.convert(j.format,j.colorSpace),xe=r.convert(j.type),be=E(j.internalFormat,De,xe,j.colorSpace),rt=i.get(y),ue=i.get(j);if(ue.__renderTarget=y,!rt.__hasExternalTextures){const Te=Math.max(1,y.width>>te),Oe=Math.max(1,y.height>>te);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,te,be,Te,Oe,y.depth,0,De,xe,null):t.texImage2D(ie,te,be,Te,Oe,0,De,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),nt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ie,ue.__webglTexture,0,qe(y)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ie,ue.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(A,y,j){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){const ne=y.depthTexture,ie=ne&&ne.isDepthTexture?ne.type:null,te=v(y.stencilBuffer,ie),De=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=qe(y);nt(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,te,y.width,y.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,te,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,te,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,A)}else{const ne=y.textures;for(let ie=0;ie<ne.length;ie++){const te=ne[ie],De=r.convert(te.format,te.colorSpace),xe=r.convert(te.type),be=E(te.internalFormat,De,xe,te.colorSpace),rt=qe(y);j&&nt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,be,y.width,y.height):nt(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,be,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,be,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=i.get(y.depthTexture);ne.__renderTarget=y,(!ne.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const ie=ne.__webglTexture,te=qe(y);if(y.depthTexture.format===vs)nt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(y.depthTexture.format===Ts)nt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Le(A){const y=i.get(A),j=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const ne=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ne){const ie=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ne.removeEventListener("dispose",ie)};ne.addEventListener("dispose",ie),y.__depthDisposeCallback=ie}y.__boundDepthTexture=ne}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Ue(y.__webglFramebuffer,A)}else if(j){y.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ne]),y.__webglDepthbuffer[ne]===void 0)y.__webglDepthbuffer[ne]=n.createRenderbuffer(),me(y.__webglDepthbuffer[ne],A,!1);else{const ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=y.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,te)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),me(y.__webglDepthbuffer,A,!1);else{const ne=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(A,y,j){const ne=i.get(A);y!==void 0&&Ae(ne.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Le(A)}function Mt(A){const y=A.texture,j=i.get(A),ne=i.get(y);A.addEventListener("dispose",R);const ie=A.textures,te=A.isWebGLCubeRenderTarget===!0,De=ie.length>1;if(De||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=y.version,o.memory.textures++),te){j.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(y.mipmaps&&y.mipmaps.length>0){j.__webglFramebuffer[xe]=[];for(let be=0;be<y.mipmaps.length;be++)j.__webglFramebuffer[xe][be]=n.createFramebuffer()}else j.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){j.__webglFramebuffer=[];for(let xe=0;xe<y.mipmaps.length;xe++)j.__webglFramebuffer[xe]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(De)for(let xe=0,be=ie.length;xe<be;xe++){const rt=i.get(ie[xe]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&nt(A)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let xe=0;xe<ie.length;xe++){const be=ie[xe];j.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[xe]);const rt=r.convert(be.format,be.colorSpace),ue=r.convert(be.type),Te=E(be.internalFormat,rt,ue,be.colorSpace,A.isXRRenderTarget===!0),Oe=qe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Te,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,j.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),me(j.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),ke(n.TEXTURE_CUBE_MAP,y);for(let xe=0;xe<6;xe++)if(y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Ae(j.__webglFramebuffer[xe][be],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,be);else Ae(j.__webglFramebuffer[xe],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);p(y)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let xe=0,be=ie.length;xe<be;xe++){const rt=ie[xe],ue=i.get(rt);t.bindTexture(n.TEXTURE_2D,ue.__webglTexture),ke(n.TEXTURE_2D,rt),Ae(j.__webglFramebuffer,A,rt,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,0),p(rt)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ne.__webglTexture),ke(xe,y),y.mipmaps&&y.mipmaps.length>0)for(let be=0;be<y.mipmaps.length;be++)Ae(j.__webglFramebuffer[be],A,y,n.COLOR_ATTACHMENT0,xe,be);else Ae(j.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,xe,0);p(y)&&d(xe),t.unbindTexture()}A.depthBuffer&&Le(A)}function Je(A){const y=A.textures;for(let j=0,ne=y.length;j<ne;j++){const ie=y[j];if(p(ie)){const te=M(A),De=i.get(ie).__webglTexture;t.bindTexture(te,De),d(te),t.unbindTexture()}}}const Et=[],U=[];function Tt(A){if(A.samples>0){if(nt(A)===!1){const y=A.textures,j=A.width,ne=A.height;let ie=n.COLOR_BUFFER_BIT;const te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(A),xe=y.length>1;if(xe)for(let be=0;be<y.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let be=0;be<y.length;be++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[be]);const rt=i.get(y[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,j,ne,0,0,j,ne,ie,n.NEAREST),a===!0&&(Et.length=0,U.length=0,Et.push(n.COLOR_ATTACHMENT0+be),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Et.push(te),U.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let be=0;be<y.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,De.__webglColorRenderbuffer[be]);const rt=i.get(y[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,rt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&a){const y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function qe(A){return Math.min(s.maxSamples,A.samples)}function nt(A){const y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Re(A){const y=o.render.frame;c.get(A)!==y&&(c.set(A,y),A.update())}function vt(A,y){const j=A.colorSpace,ne=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||j!==As&&j!==vi&&(lt.getTransfer(j)===yt?(ne!==bn||ie!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),y}function Fe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Y,this.resetTextureUnits=G,this.setTexture2D=K,this.setTexture2DArray=Z,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=$e,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=nt}function Kg(n,e){function t(i,s=vi){let r;const o=lt.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gh)return n.BYTE;if(i===_h)return n.SHORT;if(i===Ys)return n.UNSIGNED_SHORT;if(i===rl)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===Js)return n.HALF_FLOAT;if(i===xh)return n.ALPHA;if(i===Mh)return n.RGB;if(i===bn)return n.RGBA;if(i===yh)return n.LUMINANCE;if(i===Sh)return n.LUMINANCE_ALPHA;if(i===vs)return n.DEPTH_COMPONENT;if(i===Ts)return n.DEPTH_STENCIL;if(i===ll)return n.RED;if(i===cl)return n.RED_INTEGER;if(i===bh)return n.RG;if(i===hl)return n.RG_INTEGER;if(i===ul)return n.RGBA_INTEGER;if(i===Br||i===zr||i===Vr||i===Gr)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xo||i===Mo||i===yo||i===So)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bo||i===Eo||i===To)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bo||i===Eo)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===To)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wo||i===Ao||i===Ro||i===Co||i===Po||i===Lo||i===Do||i===Io||i===Uo||i===No||i===Fo||i===ko||i===Oo||i===Bo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wo)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ao)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ro)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Co)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Po)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lo)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Do)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Io)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uo)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===No)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fo)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ko)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oo)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bo)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hr||i===zo||i===Vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Hr)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eh||i===Go||i===Ho||i===Wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Jg extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Cr extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qg={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const l=this._targetRay,a=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),d=this._getHandJoint(h,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),m=.02,g=.005;h.inputState.pinching&&f>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Cr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class n_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new En({vertexShader:e_,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ln(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i_ extends Rs{constructor(e,t){super();const i=this;let s=null,r=1,o=null,l="local-floor",a=1,h=null,c=null,u=null,f=null,m=null,g=null;const _=new n_,p=t.getContextAttributes();let d=null,M=null;const E=[],v=[],P=new it;let w=null;const R=new Sn;R.viewport=new It;const D=new Sn;D.viewport=new It;const T=[R,D],S=new Jg;let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let re=E[J];return re===void 0&&(re=new Za,E[J]=re),re.getTargetRaySpace()},this.getControllerGrip=function(J){let re=E[J];return re===void 0&&(re=new Za,E[J]=re),re.getGripSpace()},this.getHand=function(J){let re=E[J];return re===void 0&&(re=new Za,E[J]=re),re.getHandSpace()};function Y(J){const re=v.indexOf(J.inputSource);if(re===-1)return;const Ae=E[re];Ae!==void 0&&(Ae.update(J.inputSource,J.frame,h||o),Ae.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let J=0;J<E.length;J++){const re=v[J];re!==null&&(v[J]=null,E[J].disconnect(re))}L=null,G=null,_.reset(),e.setRenderTarget(d),m=null,f=null,u=null,s=null,M=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){const re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Xi(m.framebufferWidth,m.framebufferHeight,{format:bn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let re=null,Ae=null,me=null;p.depth&&(me=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?Ts:vs,Ae=p.stencil?Es:Wi);const Ue={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Xi(f.textureWidth,f.textureHeight,{format:bn,type:si,depthTexture:new Bh(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),h=null,o=await s.requestReferenceSpace(l),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(J){for(let re=0;re<J.removed.length;re++){const Ae=J.removed[re],me=v.indexOf(Ae);me>=0&&(v[me]=null,E[me].disconnect(Ae))}for(let re=0;re<J.added.length;re++){const Ae=J.added[re];let me=v.indexOf(Ae);if(me===-1){for(let Le=0;Le<E.length;Le++)if(Le>=v.length){v.push(Ae),me=Le;break}else if(v[Le]===null){v[Le]=Ae,me=Le;break}if(me===-1)break}const Ue=E[me];Ue&&Ue.connect(Ae)}}const Z=new X,Q=new X;function W(J,re,Ae){Z.setFromMatrixPosition(re.matrixWorld),Q.setFromMatrixPosition(Ae.matrixWorld);const me=Z.distanceTo(Q),Ue=re.projectionMatrix.elements,Le=Ae.projectionMatrix.elements,$e=Ue[14]/(Ue[10]-1),Mt=Ue[14]/(Ue[10]+1),Je=(Ue[9]+1)/Ue[5],Et=(Ue[9]-1)/Ue[5],U=(Ue[8]-1)/Ue[0],Tt=(Le[8]+1)/Le[0],qe=$e*U,nt=$e*Tt,Re=me/(-U+Tt),vt=Re*-U;if(re.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(vt),J.translateZ(Re),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ue[10]===-1)J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Fe=$e+Re,A=Mt+Re,y=qe-vt,j=nt+(me-vt),ne=Je*Mt/A*Fe,ie=Et*Mt/A*Fe;J.projectionMatrix.makePerspective(y,j,ne,ie,Fe,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function le(J,re){re===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(re.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let re=J.near,Ae=J.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(Ae=_.depthFar)),S.near=D.near=R.near=re,S.far=D.far=R.far=Ae,(L!==S.near||G!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,G=S.far),R.layers.mask=J.layers.mask|2,D.layers.mask=J.layers.mask|4,S.layers.mask=R.layers.mask|D.layers.mask;const me=J.parent,Ue=S.cameras;le(S,me);for(let Le=0;Le<Ue.length;Le++)le(Ue[Le],me);Ue.length===2?W(S,R,D):S.projectionMatrix.copy(R.projectionMatrix),de(J,S,me)};function de(J,re,Ae){Ae===null?J.matrix.copy(re.matrixWorld):(J.matrix.copy(Ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(re.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Xo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&m===null))return a},this.setFoveation=function(J){a=J,f!==null&&(f.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Ee=null;function ke(J,re){if(c=re.getViewerPose(h||o),g=re,c!==null){const Ae=c.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let me=!1;Ae.length!==S.cameras.length&&(S.cameras.length=0,me=!0);for(let Le=0;Le<Ae.length;Le++){const $e=Ae[Le];let Mt=null;if(m!==null)Mt=m.getViewport($e);else{const Et=u.getViewSubImage(f,$e);Mt=Et.viewport,Le===0&&(e.setRenderTargetTextures(M,Et.colorTexture,f.ignoreDepthValues?void 0:Et.depthStencilTexture),e.setRenderTarget(M))}let Je=T[Le];Je===void 0&&(Je=new Sn,Je.layers.enable(Le),Je.viewport=new It,T[Le]=Je),Je.matrix.fromArray($e.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray($e.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Le===0&&(S.matrix.copy(Je.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),me===!0&&S.cameras.push(Je)}const Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){const Le=u.getDepthInformation(Ae[0]);Le&&Le.isValid&&Le.texture&&_.init(e,Le,s.renderState)}}for(let Ae=0;Ae<E.length;Ae++){const me=v[Ae],Ue=E[Ae];me!==null&&Ue!==void 0&&Ue.update(me,re,h||o)}Ee&&Ee(J,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}const We=new Oh;We.setAnimationLoop(ke),this.setAnimationLoop=function(J){Ee=J},this.dispose=function(){}}}const Ii=new Fn,s_=new Lt;function r_(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Uh(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,M,E,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),c(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,v)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&l(p,d)):d.isPointsMaterial?a(p,d,M,E):d.isSpriteMaterial?h(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===cn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===cn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const M=e.get(d),E=M.envMap,v=M.envMapRotation;E&&(p.envMap.value=E,Ii.copy(v),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),p.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(Ii)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function l(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function a(p,d,M,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=E*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===cn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){const M=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function a_(n,e,t,i){let s={},r={},o=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(M,E){const v=E.program;i.uniformBlockBinding(M,v)}function h(M,E){let v=s[M.id];v===void 0&&(g(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",p));const P=E.program;i.updateUBOMapping(M,P);const w=e.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function c(M){const E=u();M.__bindingPointIndex=E;const v=n.createBuffer(),P=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,P,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,v),v}function u(){for(let M=0;M<l;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const E=s[M.id],v=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let w=0,R=v.length;w<R;w++){const D=Array.isArray(v[w])?v[w]:[v[w]];for(let T=0,S=D.length;T<S;T++){const L=D[T];if(m(L,w,T,P)===!0){const G=L.__offset,Y=Array.isArray(L.value)?L.value:[L.value];let z=0;for(let K=0;K<Y.length;K++){const Z=Y[K],Q=_(Z);typeof Z=="number"||typeof Z=="boolean"?(L.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,G+z,L.__data)):Z.isMatrix3?(L.__data[0]=Z.elements[0],L.__data[1]=Z.elements[1],L.__data[2]=Z.elements[2],L.__data[3]=0,L.__data[4]=Z.elements[3],L.__data[5]=Z.elements[4],L.__data[6]=Z.elements[5],L.__data[7]=0,L.__data[8]=Z.elements[6],L.__data[9]=Z.elements[7],L.__data[10]=Z.elements[8],L.__data[11]=0):(Z.toArray(L.__data,z),z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,E,v,P){const w=M.value,R=E+"_"+v;if(P[R]===void 0)return typeof w=="number"||typeof w=="boolean"?P[R]=w:P[R]=w.clone(),!0;{const D=P[R];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return P[R]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(M){const E=M.uniforms;let v=0;const P=16;for(let R=0,D=E.length;R<D;R++){const T=Array.isArray(E[R])?E[R]:[E[R]];for(let S=0,L=T.length;S<L;S++){const G=T[S],Y=Array.isArray(G.value)?G.value:[G.value];for(let z=0,K=Y.length;z<K;z++){const Z=Y[z],Q=_(Z),W=v%P,le=W%Q.boundary,de=W+le;v+=le,de!==0&&P-de<Q.storage&&(v+=P-de),G.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=Q.storage}}}const w=v%P;return w>0&&(v+=P-w),M.__size=v,M.__cache={},this}function _(M){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function p(M){const E=M.target;E.removeEventListener("dispose",p);const v=o.indexOf(E.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:a,update:h,dispose:d}}class o_{constructor(e={}){const{canvas:t=Yf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,d=null;const M=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yn,this.toneMapping=Si,this.toneMappingExposure=1;const v=this;let P=!1,w=0,R=0,D=null,T=-1,S=null;const L=new It,G=new It;let Y=null;const z=new St(0);let K=0,Z=t.width,Q=t.height,W=1,le=null,de=null;const Ee=new It(0,0,Z,Q),ke=new It(0,0,Z,Q);let We=!1;const J=new kh;let re=!1,Ae=!1;const me=new Lt,Ue=new Lt,Le=new X,$e=new It,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function Et(){return D===null?W:1}let U=i;function Tt(b,F){return t.getContext(b,F)}try{const b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sl}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ye,!1),U===null){const F="webgl2";if(U=Tt(F,b),U===null)throw Tt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let qe,nt,Re,vt,Fe,A,y,j,ne,ie,te,De,xe,be,rt,ue,Te,Oe,Ge,we,tt,Xe,ut,B;function ge(){qe=new f0(U),qe.init(),Xe=new Kg(U,qe),nt=new r0(U,qe,e,Xe),Re=new $g(U,qe),nt.reverseDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),vt=new m0(U),Fe=new Ig,A=new Zg(U,qe,Re,Fe,nt,Xe,vt),y=new o0(v),j=new u0(v),ne=new yd(U),ut=new i0(U,ne),ie=new d0(U,ne,vt,ut),te=new _0(U,ie,ne,vt),Ge=new g0(U,nt,A),ue=new a0(Fe),De=new Dg(v,y,j,qe,nt,ut,ue),xe=new r_(v,Fe),be=new Ng,rt=new Vg(qe),Oe=new n0(v,y,j,Re,te,m,a),Te=new qg(v,te,nt),B=new a_(U,vt,nt,Re),we=new s0(U,qe,vt),tt=new p0(U,qe,vt),vt.programs=De.programs,v.capabilities=nt,v.extensions=qe,v.properties=Fe,v.renderLists=be,v.shadowMap=Te,v.state=Re,v.info=vt}ge();const ee=new i_(v,U);this.xr=ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=qe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=qe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(Z,Q,!1))},this.getSize=function(b){return b.set(Z,Q)},this.setSize=function(b,F,O=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=b,Q=F,t.width=Math.floor(b*W),t.height=Math.floor(F*W),O===!0&&(t.style.width=b+"px",t.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(Z*W,Q*W).floor()},this.setDrawingBufferSize=function(b,F,O){Z=b,Q=F,W=O,t.width=Math.floor(b*O),t.height=Math.floor(F*O),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Ee)},this.setViewport=function(b,F,O,q){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,F,O,q),Re.viewport(L.copy(Ee).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(ke)},this.setScissor=function(b,F,O,q){b.isVector4?ke.set(b.x,b.y,b.z,b.w):ke.set(b,F,O,q),Re.scissor(G.copy(ke).multiplyScalar(W).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(b){Re.setScissorTest(We=b)},this.setOpaqueSort=function(b){le=b},this.setTransparentSort=function(b){de=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(b=!0,F=!0,O=!0){let q=0;if(b){let N=!1;if(D!==null){const ce=D.texture.format;N=ce===ul||ce===hl||ce===cl}if(N){const ce=D.texture.type,Me=ce===si||ce===Wi||ce===Ys||ce===Es||ce===al||ce===ol,Ce=Oe.getClearColor(),Pe=Oe.getClearAlpha(),Be=Ce.r,Ze=Ce.g,Ie=Ce.b;Me?(g[0]=Be,g[1]=Ze,g[2]=Ie,g[3]=Pe,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Be,_[1]=Ze,_[2]=Ie,_[3]=Pe,U.clearBufferiv(U.COLOR,0,_))}else q|=U.COLOR_BUFFER_BIT}F&&(q|=U.DEPTH_BUFFER_BIT),O&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),be.dispose(),rt.dispose(),Fe.dispose(),y.dispose(),j.dispose(),te.dispose(),ut.dispose(),B.dispose(),De.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",x),ee.removeEventListener("sessionend",I),V.stop()};function se(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=vt.autoReset,F=Te.enabled,O=Te.autoUpdate,q=Te.needsUpdate,N=Te.type;ge(),vt.autoReset=b,Te.enabled=F,Te.autoUpdate=O,Te.needsUpdate=q,Te.type=N}function ye(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function He(b){const F=b.target;F.removeEventListener("dispose",He),pt(F)}function pt(b){Ut(b),Fe.remove(b)}function Ut(b){const F=Fe.get(b).programs;F!==void 0&&(F.forEach(function(O){De.releaseProgram(O)}),b.isShaderMaterial&&De.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,O,q,N,ce){F===null&&(F=Mt);const Me=N.isMesh&&N.matrixWorld.determinant()<0,Ce=ot(b,F,O,q,N);Re.setMaterial(q,Me);let Pe=O.index,Be=1;if(q.wireframe===!0){if(Pe=ie.getWireframeAttribute(O),Pe===void 0)return;Be=2}const Ze=O.drawRange,Ie=O.attributes.position;let ct=Ze.start*Be,wt=(Ze.start+Ze.count)*Be;ce!==null&&(ct=Math.max(ct,ce.start*Be),wt=Math.min(wt,(ce.start+ce.count)*Be)),Pe!==null?(ct=Math.max(ct,0),wt=Math.min(wt,Pe.count)):Ie!=null&&(ct=Math.max(ct,0),wt=Math.min(wt,Ie.count));const Rt=wt-ct;if(Rt<0||Rt===1/0)return;ut.setup(N,q,Ce,O,Pe);let en,gt=we;if(Pe!==null&&(en=ne.get(Pe),gt=tt,gt.setIndex(en)),N.isMesh)q.wireframe===!0?(Re.setLineWidth(q.wireframeLinewidth*Et()),gt.setMode(U.LINES)):gt.setMode(U.TRIANGLES);else if(N.isLine){let Ne=q.linewidth;Ne===void 0&&(Ne=1),Re.setLineWidth(Ne*Et()),N.isLineSegments?gt.setMode(U.LINES):N.isLineLoop?gt.setMode(U.LINE_LOOP):gt.setMode(U.LINE_STRIP)}else N.isPoints?gt.setMode(U.POINTS):N.isSprite&&gt.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)gt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))gt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ne=N._multiDrawStarts,Wn=N._multiDrawCounts,_t=N._multiDrawCount,wn=Pe?ne.get(Pe).bytesPerElement:1,$i=Fe.get(q).currentProgram.getUniforms();for(let hn=0;hn<_t;hn++)$i.setValue(U,"_gl_DrawID",hn),gt.render(Ne[hn]/wn,Wn[hn])}else if(N.isInstancedMesh)gt.renderInstances(ct,Rt,N.count);else if(O.isInstancedBufferGeometry){const Ne=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Wn=Math.min(O.instanceCount,Ne);gt.renderInstances(ct,Rt,Wn)}else gt.render(ct,Rt)};function at(b,F,O){b.transparent===!0&&b.side===pn&&b.forceSinglePass===!1?(b.side=cn,b.needsUpdate=!0,Qe(b,F,O),b.side=wi,b.needsUpdate=!0,Qe(b,F,O),b.side=pn):Qe(b,F,O)}this.compile=function(b,F,O=null){O===null&&(O=b),d=rt.get(O),d.init(F),E.push(d),O.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),b!==O&&b.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();const q=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ce=N.material;if(ce)if(Array.isArray(ce))for(let Me=0;Me<ce.length;Me++){const Ce=ce[Me];at(Ce,O,N),q.add(Ce)}else at(ce,O,N),q.add(ce)}),E.pop(),d=null,q},this.compileAsync=function(b,F,O=null){const q=this.compile(b,F,O);return new Promise(N=>{function ce(){if(q.forEach(function(Me){Fe.get(Me).currentProgram.isReady()&&q.delete(Me)}),q.size===0){N(b);return}setTimeout(ce,10)}qe.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Kt=null;function _n(b){Kt&&Kt(b)}function x(){V.stop()}function I(){V.start()}const V=new Oh;V.setAnimationLoop(_n),typeof self<"u"&&V.setContext(self),this.setAnimationLoop=function(b){Kt=b,ee.setAnimationLoop(b),b===null?V.stop():V.start()},ee.addEventListener("sessionstart",x),ee.addEventListener("sessionend",I),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(F),F=ee.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,F,D),d=rt.get(b,E.length),d.init(F),E.push(d),Ue.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(Ue),Ae=this.localClippingEnabled,re=ue.init(this.clippingPlanes,Ae),p=be.get(b,M.length),p.init(),M.push(p),ee.enabled===!0&&ee.isPresenting===!0){const ce=v.xr.getDepthSensingMesh();ce!==null&&k(ce,F,-1/0,v.sortObjects)}k(b,F,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(le,de),Je=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Je&&Oe.addToRenderList(p,b),this.info.render.frame++,re===!0&&ue.beginShadows();const O=d.state.shadowsArray;Te.render(O,b,F),re===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,N=p.transmissive;if(d.setupLights(),F.isArrayCamera){const ce=F.cameras;if(N.length>0)for(let Me=0,Ce=ce.length;Me<Ce;Me++){const Pe=ce[Me];ae(q,N,b,Pe)}Je&&Oe.render(b);for(let Me=0,Ce=ce.length;Me<Ce;Me++){const Pe=ce[Me];$(p,b,Pe,Pe.viewport)}}else N.length>0&&ae(q,N,b,F),Je&&Oe.render(b),$(p,b,F);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(v,b,F),ut.resetDefaultState(),T=-1,S=null,E.pop(),E.length>0?(d=E[E.length-1],re===!0&&ue.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function k(b,F,O,q){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)O=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||J.intersectsSprite(b)){q&&$e.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ue);const Me=te.update(b),Ce=b.material;Ce.visible&&p.push(b,Me,Ce,O,$e.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||J.intersectsObject(b))){const Me=te.update(b),Ce=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),$e.copy(b.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),$e.copy(Me.boundingSphere.center)),$e.applyMatrix4(b.matrixWorld).applyMatrix4(Ue)),Array.isArray(Ce)){const Pe=Me.groups;for(let Be=0,Ze=Pe.length;Be<Ze;Be++){const Ie=Pe[Be],ct=Ce[Ie.materialIndex];ct&&ct.visible&&p.push(b,Me,ct,O,$e.z,Ie)}}else Ce.visible&&p.push(b,Me,Ce,O,$e.z,null)}}const ce=b.children;for(let Me=0,Ce=ce.length;Me<Ce;Me++)k(ce[Me],F,O,q)}function $(b,F,O,q){const N=b.opaque,ce=b.transmissive,Me=b.transparent;d.setupLightsView(O),re===!0&&ue.setGlobalState(v.clippingPlanes,O),q&&Re.viewport(L.copy(q)),N.length>0&&H(N,F,O),ce.length>0&&H(ce,F,O),Me.length>0&&H(Me,F,O),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ae(b,F,O,q){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new Xi(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Js:si,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const ce=d.state.transmissionRenderTarget[q.id],Me=q.viewport||L;ce.setSize(Me.z,Me.w);const Ce=v.getRenderTarget();v.setRenderTarget(ce),v.getClearColor(z),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),Je&&Oe.render(O);const Pe=v.toneMapping;v.toneMapping=Si;const Be=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),re===!0&&ue.setGlobalState(v.clippingPlanes,q),H(b,O,q),A.updateMultisampleRenderTarget(ce),A.updateRenderTargetMipmap(ce),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Ie=0,ct=F.length;Ie<ct;Ie++){const wt=F[Ie],Rt=wt.object,en=wt.geometry,gt=wt.material,Ne=wt.group;if(gt.side===pn&&Rt.layers.test(q.layers)){const Wn=gt.side;gt.side=cn,gt.needsUpdate=!0,ze(Rt,O,q,en,gt,Ne),gt.side=Wn,gt.needsUpdate=!0,Ze=!0}}Ze===!0&&(A.updateMultisampleRenderTarget(ce),A.updateRenderTargetMipmap(ce))}v.setRenderTarget(Ce),v.setClearColor(z,K),Be!==void 0&&(q.viewport=Be),v.toneMapping=Pe}function H(b,F,O){const q=F.isScene===!0?F.overrideMaterial:null;for(let N=0,ce=b.length;N<ce;N++){const Me=b[N],Ce=Me.object,Pe=Me.geometry,Be=q===null?Me.material:q,Ze=Me.group;Ce.layers.test(O.layers)&&ze(Ce,F,O,Pe,Be,Ze)}}function ze(b,F,O,q,N,ce){b.onBeforeRender(v,F,O,q,N,ce),b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(v,F,O,q,b,ce),N.transparent===!0&&N.side===pn&&N.forceSinglePass===!1?(N.side=cn,N.needsUpdate=!0,v.renderBufferDirect(O,F,q,N,b,ce),N.side=wi,N.needsUpdate=!0,v.renderBufferDirect(O,F,q,N,b,ce),N.side=pn):v.renderBufferDirect(O,F,q,N,b,ce),b.onAfterRender(v,F,O,q,N,ce)}function Qe(b,F,O){F.isScene!==!0&&(F=Mt);const q=Fe.get(b),N=d.state.lights,ce=d.state.shadowsArray,Me=N.state.version,Ce=De.getParameters(b,N.state,ce,F,O),Pe=De.getProgramCacheKey(Ce);let Be=q.programs;q.environment=b.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(b.isMeshStandardMaterial?j:y).get(b.envMap||q.environment),q.envMapRotation=q.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Be===void 0&&(b.addEventListener("dispose",He),Be=new Map,q.programs=Be);let Ze=Be.get(Pe);if(Ze!==void 0){if(q.currentProgram===Ze&&q.lightsStateVersion===Me)return Ve(b,Ce),Ze}else Ce.uniforms=De.getUniforms(b),b.onBeforeCompile(Ce,v),Ze=De.acquireProgram(Ce,Pe),Be.set(Pe,Ze),q.uniforms=Ce.uniforms;const Ie=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ie.clippingPlanes=ue.uniform),Ve(b,Ce),q.needsLights=mt(b),q.lightsStateVersion=Me,q.needsLights&&(Ie.ambientLightColor.value=N.state.ambient,Ie.lightProbe.value=N.state.probe,Ie.directionalLights.value=N.state.directional,Ie.directionalLightShadows.value=N.state.directionalShadow,Ie.spotLights.value=N.state.spot,Ie.spotLightShadows.value=N.state.spotShadow,Ie.rectAreaLights.value=N.state.rectArea,Ie.ltc_1.value=N.state.rectAreaLTC1,Ie.ltc_2.value=N.state.rectAreaLTC2,Ie.pointLights.value=N.state.point,Ie.pointLightShadows.value=N.state.pointShadow,Ie.hemisphereLights.value=N.state.hemi,Ie.directionalShadowMap.value=N.state.directionalShadowMap,Ie.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ie.spotShadowMap.value=N.state.spotShadowMap,Ie.spotLightMatrix.value=N.state.spotLightMatrix,Ie.spotLightMap.value=N.state.spotLightMap,Ie.pointShadowMap.value=N.state.pointShadowMap,Ie.pointShadowMatrix.value=N.state.pointShadowMatrix),q.currentProgram=Ze,q.uniformsList=null,Ze}function pe(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=Wr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Ve(b,F){const O=Fe.get(b);O.outputColorSpace=F.outputColorSpace,O.batching=F.batching,O.batchingColor=F.batchingColor,O.instancing=F.instancing,O.instancingColor=F.instancingColor,O.instancingMorph=F.instancingMorph,O.skinning=F.skinning,O.morphTargets=F.morphTargets,O.morphNormals=F.morphNormals,O.morphColors=F.morphColors,O.morphTargetsCount=F.morphTargetsCount,O.numClippingPlanes=F.numClippingPlanes,O.numIntersection=F.numClipIntersection,O.vertexAlphas=F.vertexAlphas,O.vertexTangents=F.vertexTangents,O.toneMapping=F.toneMapping}function ot(b,F,O,q,N){F.isScene!==!0&&(F=Mt),A.resetTextureUnits();const ce=F.fog,Me=q.isMeshStandardMaterial?F.environment:null,Ce=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:As,Pe=(q.isMeshStandardMaterial?j:y).get(q.envMap||Me),Be=q.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ze=!!O.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ie=!!O.morphAttributes.position,ct=!!O.morphAttributes.normal,wt=!!O.morphAttributes.color;let Rt=Si;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Rt=v.toneMapping);const en=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,gt=en!==void 0?en.length:0,Ne=Fe.get(q),Wn=d.state.lights;if(re===!0&&(Ae===!0||b!==S)){const vn=b===S&&q.id===T;ue.setState(q,b,vn)}let _t=!1;q.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Wn.state.version||Ne.outputColorSpace!==Ce||N.isBatchedMesh&&Ne.batching===!1||!N.isBatchedMesh&&Ne.batching===!0||N.isBatchedMesh&&Ne.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ne.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ne.instancing===!1||!N.isInstancedMesh&&Ne.instancing===!0||N.isSkinnedMesh&&Ne.skinning===!1||!N.isSkinnedMesh&&Ne.skinning===!0||N.isInstancedMesh&&Ne.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ne.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ne.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ne.instancingMorph===!1&&N.morphTexture!==null||Ne.envMap!==Pe||q.fog===!0&&Ne.fog!==ce||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ue.numPlanes||Ne.numIntersection!==ue.numIntersection)||Ne.vertexAlphas!==Be||Ne.vertexTangents!==Ze||Ne.morphTargets!==Ie||Ne.morphNormals!==ct||Ne.morphColors!==wt||Ne.toneMapping!==Rt||Ne.morphTargetsCount!==gt)&&(_t=!0):(_t=!0,Ne.__version=q.version);let wn=Ne.currentProgram;_t===!0&&(wn=Qe(q,F,N));let $i=!1,hn=!1,Ls=!1;const Ct=wn.getUniforms(),On=Ne.uniforms;if(Re.useProgram(wn.program)&&($i=!0,hn=!0,Ls=!0),q.id!==T&&(T=q.id,hn=!0),$i||S!==b){Re.buffers.depth.getReversed()?(me.copy(b.projectionMatrix),jf(me),Zf(me),Ct.setValue(U,"projectionMatrix",me)):Ct.setValue(U,"projectionMatrix",b.projectionMatrix),Ct.setValue(U,"viewMatrix",b.matrixWorldInverse);const oi=Ct.map.cameraPosition;oi!==void 0&&oi.setValue(U,Le.setFromMatrixPosition(b.matrixWorld)),nt.logarithmicDepthBuffer&&Ct.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ct.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,hn=!0,Ls=!0)}if(N.isSkinnedMesh){Ct.setOptional(U,N,"bindMatrix"),Ct.setOptional(U,N,"bindMatrixInverse");const vn=N.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Ct.setValue(U,"boneTexture",vn.boneTexture,A))}N.isBatchedMesh&&(Ct.setOptional(U,N,"batchingTexture"),Ct.setValue(U,"batchingTexture",N._matricesTexture,A),Ct.setOptional(U,N,"batchingIdTexture"),Ct.setValue(U,"batchingIdTexture",N._indirectTexture,A),Ct.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&Ct.setValue(U,"batchingColorTexture",N._colorsTexture,A));const Ds=O.morphAttributes;if((Ds.position!==void 0||Ds.normal!==void 0||Ds.color!==void 0)&&Ge.update(N,O,wn),(hn||Ne.receiveShadow!==N.receiveShadow)&&(Ne.receiveShadow=N.receiveShadow,Ct.setValue(U,"receiveShadow",N.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(On.envMap.value=Pe,On.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(On.envMapIntensity.value=F.environmentIntensity),hn&&(Ct.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&je(On,Ls),ce&&q.fog===!0&&xe.refreshFogUniforms(On,ce),xe.refreshMaterialUniforms(On,q,W,Q,d.state.transmissionRenderTarget[b.id]),Wr.upload(U,pe(Ne),On,A)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Wr.upload(U,pe(Ne),On,A),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ct.setValue(U,"center",N.center),Ct.setValue(U,"modelViewMatrix",N.modelViewMatrix),Ct.setValue(U,"normalMatrix",N.normalMatrix),Ct.setValue(U,"modelMatrix",N.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const vn=q.uniformsGroups;for(let oi=0,li=vn.length;oi<li;oi++){const El=vn[oi];B.update(El,wn),B.bind(El,wn)}}return wn}function je(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function mt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,F,O){Fe.get(b.texture).__webglTexture=F,Fe.get(b.depthTexture).__webglTexture=O;const q=Fe.get(b);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=O===void 0,q.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){const O=Fe.get(b);O.__webglFramebuffer=F,O.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,O=0){D=b,w=F,R=O;let q=!0,N=null,ce=!1,Me=!1;if(b){const Pe=Fe.get(b);if(Pe.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Pe.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(Pe.__hasExternalTextures)A.rebindTextures(b,Fe.get(b.texture).__webglTexture,Fe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ie=b.depthTexture;if(Pe.__boundDepthTexture!==Ie){if(Ie!==null&&Fe.has(Ie)&&(b.width!==Ie.image.width||b.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const Be=b.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Me=!0);const Ze=Fe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ze[F])?N=Ze[F][O]:N=Ze[F],ce=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?N=Fe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ze)?N=Ze[O]:N=Ze,L.copy(b.viewport),G.copy(b.scissor),Y=b.scissorTest}else L.copy(Ee).multiplyScalar(W).floor(),G.copy(ke).multiplyScalar(W).floor(),Y=We;if(Re.bindFramebuffer(U.FRAMEBUFFER,N)&&q&&Re.drawBuffers(b,N),Re.viewport(L),Re.scissor(G),Re.setScissorTest(Y),ce){const Pe=Fe.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pe.__webglTexture,O)}else if(Me){const Pe=Fe.get(b.texture),Be=F||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pe.__webglTexture,O||0,Be)}T=-1},this.readRenderTargetPixels=function(b,F,O,q,N,ce,Me){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce){Re.bindFramebuffer(U.FRAMEBUFFER,Ce);try{const Pe=b.texture,Be=Pe.format,Ze=Pe.type;if(!nt.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-q&&O>=0&&O<=b.height-N&&U.readPixels(F,O,q,N,Xe.convert(Be),Xe.convert(Ze),ce)}finally{const Pe=D!==null?Fe.get(D).__webglFramebuffer:null;Re.bindFramebuffer(U.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,F,O,q,N,ce,Me){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce){const Pe=b.texture,Be=Pe.format,Ze=Pe.type;if(!nt.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-q&&O>=0&&O<=b.height-N){Re.bindFramebuffer(U.FRAMEBUFFER,Ce);const Ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.bufferData(U.PIXEL_PACK_BUFFER,ce.byteLength,U.STREAM_READ),U.readPixels(F,O,q,N,Xe.convert(Be),Xe.convert(Ze),0);const ct=D!==null?Fe.get(D).__webglFramebuffer:null;Re.bindFramebuffer(U.FRAMEBUFFER,ct);const wt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $f(U,wt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ce),U.deleteBuffer(Ie),U.deleteSync(wt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,O=0){b.isTexture!==!0&&(Gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);const q=Math.pow(2,-O),N=Math.floor(b.image.width*q),ce=Math.floor(b.image.height*q),Me=F!==null?F.x:0,Ce=F!==null?F.y:0;A.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,O,0,0,Me,Ce,N,ce),Re.unbindTexture()},this.copyTextureToTexture=function(b,F,O=null,q=null,N=0){b.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,b=arguments[1],F=arguments[2],N=arguments[3]||0,O=null);let ce,Me,Ce,Pe,Be,Ze,Ie,ct,wt;const Rt=b.isCompressedTexture?b.mipmaps[N]:b.image;O!==null?(ce=O.max.x-O.min.x,Me=O.max.y-O.min.y,Ce=O.isBox3?O.max.z-O.min.z:1,Pe=O.min.x,Be=O.min.y,Ze=O.isBox3?O.min.z:0):(ce=Rt.width,Me=Rt.height,Ce=Rt.depth||1,Pe=0,Be=0,Ze=0),q!==null?(Ie=q.x,ct=q.y,wt=q.z):(Ie=0,ct=0,wt=0);const en=Xe.convert(F.format),gt=Xe.convert(F.type);let Ne;F.isData3DTexture?(A.setTexture3D(F,0),Ne=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),Ne=U.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),Ne=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);const Wn=U.getParameter(U.UNPACK_ROW_LENGTH),_t=U.getParameter(U.UNPACK_IMAGE_HEIGHT),wn=U.getParameter(U.UNPACK_SKIP_PIXELS),$i=U.getParameter(U.UNPACK_SKIP_ROWS),hn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Rt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Rt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Pe),U.pixelStorei(U.UNPACK_SKIP_ROWS,Be),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ze);const Ls=b.isDataArrayTexture||b.isData3DTexture,Ct=F.isDataArrayTexture||F.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const On=Fe.get(b),Ds=Fe.get(F),vn=Fe.get(On.__renderTarget),oi=Fe.get(Ds.__renderTarget);Re.bindFramebuffer(U.READ_FRAMEBUFFER,vn.__webglFramebuffer),Re.bindFramebuffer(U.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let li=0;li<Ce;li++)Ls&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.get(b).__webglTexture,N,Ze+li),b.isDepthTexture?(Ct&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.get(F).__webglTexture,N,wt+li),U.blitFramebuffer(Pe,Be,ce,Me,Ie,ct,ce,Me,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ct?U.copyTexSubImage3D(Ne,N,Ie,ct,wt+li,Pe,Be,ce,Me):U.copyTexSubImage2D(Ne,N,Ie,ct,wt+li,Pe,Be,ce,Me);Re.bindFramebuffer(U.READ_FRAMEBUFFER,null),Re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ct?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Ne,N,Ie,ct,wt,ce,Me,Ce,en,gt,Rt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,N,Ie,ct,wt,ce,Me,Ce,en,Rt.data):U.texSubImage3D(Ne,N,Ie,ct,wt,ce,Me,Ce,en,gt,Rt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,Ie,ct,ce,Me,en,gt,Rt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,Ie,ct,Rt.width,Rt.height,en,Rt.data):U.texSubImage2D(U.TEXTURE_2D,N,Ie,ct,ce,Me,en,gt,Rt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Wn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t),U.pixelStorei(U.UNPACK_SKIP_PIXELS,wn),U.pixelStorei(U.UNPACK_SKIP_ROWS,$i),U.pixelStorei(U.UNPACK_SKIP_IMAGES,hn),N===0&&F.generateMipmaps&&U.generateMipmap(Ne),Re.unbindTexture()},this.copyTextureToTexture3D=function(b,F,O=null,q=null,N=0){return b.isTexture!==!0&&(Gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,q=arguments[1]||null,b=arguments[2],F=arguments[3],N=arguments[4]||0),Gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,O,q,N)},this.initRenderTarget=function(b){Fe.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){w=0,R=0,D=null,Re.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}class l_ extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Wh extends Zt{constructor(e=null,t=1,i=1,s,r,o,l,a,h=mn,c=mn,u,f){super(null,o,l,a,h,c,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ea extends Nn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cs=new Lt,Tc=new Lt,Pr=[],wc=new Yi,c_=new Lt,Os=new ln,Bs=new er;class h_ extends ln{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,c_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cs),wc.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(wc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cs),Bs.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(i),e.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),Tc.multiplyMatrices(i,cs),Os.matrixWorld=Tc,Os.raycast(e,Pr);for(let o=0,l=Pr.length;o<l;o++){const a=Pr[o];a.instanceId=r,a.object=this,t.push(a)}Pr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wh(new Float32Array(s*this.count),s,this.count,ll,Un));const r=this.morphTexture.source.data.data;let o=0;for(let h=0;h<i.length;h++)o+=i[h];const l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;r[a]=l,r.set(i,a+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Xh extends Zt{constructor(e,t,i,s,r,o,l,a,h){super(e,t,i,s,r,o,l,a,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $s extends kn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],u=[],f=[],m=[];let g=0;const _=[],p=i/2;let d=0;M(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(m,2));function M(){const v=new X,P=new X;let w=0;const R=(t-e)/i;for(let D=0;D<=r;D++){const T=[],S=D/r,L=S*(t-e)+e;for(let G=0;G<=s;G++){const Y=G/s,z=Y*a+l,K=Math.sin(z),Z=Math.cos(z);P.x=L*K,P.y=-S*i+p,P.z=L*Z,u.push(P.x,P.y,P.z),v.set(K,R,Z).normalize(),f.push(v.x,v.y,v.z),m.push(Y,1-S),T.push(g++)}_.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){const S=_[T][D],L=_[T+1][D],G=_[T+1][D+1],Y=_[T][D+1];(e>0||T!==0)&&(c.push(S,L,Y),w+=3),(t>0||T!==r-1)&&(c.push(L,G,Y),w+=3)}h.addGroup(d,w,0),d+=w}function E(v){const P=g,w=new it,R=new X;let D=0;const T=v===!0?e:t,S=v===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,p*S,0),f.push(0,S,0),m.push(.5,.5),g++;const L=g;for(let G=0;G<=s;G++){const z=G/s*a+l,K=Math.cos(z),Z=Math.sin(z);R.x=T*Z,R.y=p*S,R.z=T*K,u.push(R.x,R.y,R.z),f.push(0,S,0),w.x=K*.5+.5,w.y=Z*.5*S+.5,m.push(w.x,w.y),g++}for(let G=0;G<s;G++){const Y=P+G,z=L+G;v===!0?c.push(z,z+1,Y):c.push(z+1,z,Y),D+=3}h.addGroup(d,D,v===!0?1:2),d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ta extends $s{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,i,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new ta(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ua extends kn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];l(s),h(i),c(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){const E=new X,v=new X,P=new X;for(let w=0;w<t.length;w+=3)m(t[w+0],E),m(t[w+1],v),m(t[w+2],P),a(E,v,P,M)}function a(M,E,v,P){const w=P+1,R=[];for(let D=0;D<=w;D++){R[D]=[];const T=M.clone().lerp(v,D/w),S=E.clone().lerp(v,D/w),L=w-D;for(let G=0;G<=L;G++)G===0&&D===w?R[D][G]=T:R[D][G]=T.clone().lerp(S,G/L)}for(let D=0;D<w;D++)for(let T=0;T<2*(w-D)-1;T++){const S=Math.floor(T/2);T%2===0?(f(R[D][S+1]),f(R[D+1][S]),f(R[D][S])):(f(R[D][S+1]),f(R[D+1][S+1]),f(R[D+1][S]))}}function h(M){const E=new X;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(M),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function c(){const M=new X;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];const v=p(M)/2/Math.PI+.5,P=d(M)/Math.PI+.5;o.push(v,1-P)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const E=o[M+0],v=o[M+2],P=o[M+4],w=Math.max(E,v,P),R=Math.min(E,v,P);w>.9&&R<.1&&(E<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function m(M,E){const v=M*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function g(){const M=new X,E=new X,v=new X,P=new X,w=new it,R=new it,D=new it;for(let T=0,S=0;T<r.length;T+=9,S+=6){M.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),w.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),P.copy(M).add(E).add(v).divideScalar(3);const L=p(P);_(w,S+0,M,L),_(R,S+2,E,L),_(D,S+4,v,L)}}function _(M,E,v,P){P<0&&M.x===1&&(o[E]=M.x-1),v.x===0&&v.z===0&&(o[E]=P/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.vertices,e.indices,e.radius,e.details)}}class dl extends ua{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dl(e.radius,e.detail)}}class pl extends ua{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pl(e.radius,e.detail)}}class na extends kn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const a=Math.min(o+l,Math.PI);let h=0;const c=[],u=new X,f=new X,m=[],g=[],_=[],p=[];for(let d=0;d<=i;d++){const M=[],E=d/i;let v=0;d===0&&o===0?v=.5/t:d===i&&a===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){const w=P/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+E*l),u.y=e*Math.cos(o+E*l),u.z=e*Math.sin(s+w*r)*Math.sin(o+E*l),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(w+v,1-E),M.push(h++)}c.push(M)}for(let d=0;d<i;d++)for(let M=0;M<t;M++){const E=c[d][M+1],v=c[d][M],P=c[d+1][M],w=c[d+1][M+1];(d!==0||o>0)&&m.push(E,v,w),(d!==i-1||a<Math.PI)&&m.push(v,P,w)}this.setIndex(m),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new na(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gi extends kn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],l=[],a=[],h=[],c=new X,u=new X,f=new X;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){const _=g/s*r,p=m/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(_),u.y=(e+t*Math.cos(p))*Math.sin(_),u.z=t*Math.sin(p),l.push(u.x,u.y,u.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),f.subVectors(u,c).normalize(),a.push(f.x,f.y,f.z),h.push(g/s),h.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,M=(s+1)*m+g;o.push(_,p,M),o.push(p,d,M)}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);function u_(n,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count;let o=0;const l=Object.keys(n.attributes),a={},h={},c=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let M=0,E=l.length;M<E;M++){const v=l[M],P=n.attributes[v];a[v]=new P.constructor(new P.array.constructor(P.count*P.itemSize),P.itemSize,P.normalized);const w=n.morphAttributes[v];w&&(h[v]||(h[v]=[]),w.forEach((R,D)=>{const T=new R.array.constructor(R.count*R.itemSize);h[v][D]=new R.constructor(T,R.itemSize,R.normalized)}))}const m=e*.5,g=Math.log10(1/e),_=Math.pow(10,g),p=m*_;for(let M=0;M<r;M++){const E=i?i.getX(M):M;let v="";for(let P=0,w=l.length;P<w;P++){const R=l[P],D=n.getAttribute(R),T=D.itemSize;for(let S=0;S<T;S++)v+=`${~~(D[u[S]](E)*_+p)},`}if(v in t)c.push(t[v]);else{for(let P=0,w=l.length;P<w;P++){const R=l[P],D=n.getAttribute(R),T=n.morphAttributes[R],S=D.itemSize,L=a[R],G=h[R];for(let Y=0;Y<S;Y++){const z=u[Y],K=f[Y];if(L[K](o,D[z](E)),T)for(let Z=0,Q=T.length;Z<Q;Z++)G[Z][K](o,T[Z][z](E))}}t[v]=o,c.push(o),o++}}const d=n.clone();for(const M in n.attributes){const E=a[M];if(d.setAttribute(M,new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)),M in h)for(let v=0;v<h[M].length;v++){const P=h[M][v];d.morphAttributes[M][v]=new P.constructor(P.array.slice(0,o*P.itemSize),P.itemSize,P.normalized)}}return d.setIndex(c),d}const xt=8,Ac=128,Xr=-40,mi=4,Ln=104,Zn=Math.PI*2,qh=n=>Math.max(0,Math.min(1,n)),Ka=n=>(n=qh(n),n<.25?n*n/(2*.25*(1-.25)):n>1-.25?1-(1-n)*(1-n)/(2*.25*(1-.25)):(n-.25/2)/(1-.25)),f_=new Fn,d_=new ai,p_=new ai,m_=new X,g_=new X,__=new X,Rc=["cork","loop","snake","ridge","loop","dive","double"];class ml{constructor(e=1,t=!0){this.seed=e%1e3,this.wild=t,this.tex=new Wh(new Float32Array(Ln*4*4),Ln,4,bn,Un),this.frames=Array.from({length:Ln},()=>({p:new X,r:new X,u:new X,w:new X,k:0,a:[0,0],b:[0,0]})),this.world=new ai,this.ground=new it,this.last=null}figure(e){const t=Math.max(0,Math.floor(e/Ac)),i=Math.sin((t+1)*12.9+this.seed)>0?1:-1;return{name:Rc[t%Rc.length],sign:i,u:e-t*Ac}}shape(e,t){const{name:i,sign:s,u:r}=this.figure(e),o=this.seed,l=qh((r-20)/92),a=Math.sin(Math.PI*l)**2,h=this.wild;let c=.5*Math.sin(e*.029+o)+.24*Math.sin(e*.067+o*2),u=.2*Math.sin(e*.041+o*3)+.1*Math.sin(e*.093+o),f=.4*Math.cos(e*.029+o)+.3*Math.cos(e*.067+o*2),m=0,g=1.5+.7*Math.sin(e*.052+o);switch(i){case"cork":f+=h?s*Zn*Ka((r-30)/70):s*.5*Math.sin(Zn*l)*a,g+=a*.9;break;case"double":f+=h?s*2*Zn*Ka(l):0,g+=a*1.2;break;case"loop":h?(u+=Zn*Ka(l),m=s*.2*a):u+=.35*Math.sin(Zn*l)*a;break;case"snake":{const _=Math.sin(Zn*2*l)*a;c+=(h?1.15:.5)*_,f+=(h?.95:.3)*Math.cos(Zn*2*l)*a,g+=a*1.3;break}case"ridge":g=g*(1-a)-1.7*a,c+=.6*s*Math.sin(Zn*l)*a;break;case"dive":u-=(h?.95:.35)*Math.sin(Zn*l)*a,g+=a;break}return t.heading=c,t.pitch=u,t.roll=f,t.drift=m,t.k=g/22.5,t}bake(e){const t=this.frames,i=this._o||(this._o={}),s=f_,r=d_,o=c=>(this.shape(c,i),r.setFromEuler(s.set(i.pitch,i.heading,i.roll,"YXZ")));o(e);const l=p_.copy(r).invert();if(this.world.copy(r),this.k0=i.k,this.last!==null){const c=m_.set(0,0,-1).applyQuaternion(r),u=Math.max(0,Math.min(4,e-this.last))*xt;this.ground.x=(this.ground.x+c.x*u)%36,this.ground.y=(this.ground.y+c.z*u)%36}this.last=e;for(let c=0;c<Ln;c++){const u=e+(Xr+c*mi)/xt,f=t[c];o(u).premultiply(l),f.r.set(1,0,0).applyQuaternion(r),f.u.set(0,1,0).applyQuaternion(r),f.w.set(i.drift,0,-1).applyQuaternion(r),f.k=i.k,f.a[0]=f.a[1]=0,f.b[0]=0,f.b[1]=-400}const a=-Xr/mi;t[a].p.set(0,0,0);for(let c=a+1;c<Ln;c++)t[c].p.copy(t[c-1].p).addScaledVector(t[c-1].w,mi/2).addScaledVector(t[c].w,mi/2);for(let c=a-1;c>=0;c--)t[c].p.copy(t[c+1].p).addScaledVector(t[c+1].w,-mi/2).addScaledVector(t[c].w,-mi/2);const h=this.tex.image.data;for(let c=0;c<Ln;c++){const u=t[c],f=c*4,m=f+Ln*4,g=m+Ln*4,_=g+Ln*4;h[f]=u.p.x,h[f+1]=u.p.y,h[f+2]=u.p.z,h[f+3]=u.k,h[m]=u.r.x,h[m+1]=u.r.y,h[m+2]=u.r.z,h[g]=u.u.x,h[g+1]=u.u.y,h[g+2]=u.u.z,h[_]=u.a[0],h[_+1]=u.a[1],h[_+2]=u.b[0],h[_+3]=u.b[1]}this.tex.needsUpdate=!0}place(e,t,i,s,r){const o=Math.max(0,Math.min(Ln-1.001,(-i-Xr)/mi)),l=Math.floor(o),a=o-l,h=this.frames[l],c=this.frames[l+1],u=(E,v)=>E+(v-E)*a;let f=u(h.k,c.k);Math.abs(f)<.001&&(f=f<0?-.001:.001);const m=e*f,g=1/f-t,_=g*Math.sin(m)+u(h.a[0],c.a[0]),p=1/f-g*Math.cos(m)+u(h.a[1],c.a[1]),d=g_.copy(h.r).lerp(c.r,a).normalize(),M=__.copy(h.u).lerp(c.u,a).normalize();return s.copy(h.p).lerp(c.p,a).addScaledVector(d,_).addScaledVector(M,p),r?.copy(M).multiplyScalar(Math.cos(m)).addScaledVector(d,-Math.sin(m)),s}}const v_=`
uniform sampler2D uRide;
// mode 0: on your road, 1: on the crossing road, 2: beside the road, 3: centred on your road but not curled
vec3 place(vec3 p, float mode, out mat3 M){
  float t = clamp((-p.z - ${Xr.toFixed(1)}) / ${mi.toFixed(1)}, 0.0, ${(Ln-1.001).toFixed(3)});
  int i = int(t); float f = t - float(i);
  #define RD(r) mix(texelFetch(uRide, ivec2(i, r), 0), texelFetch(uRide, ivec2(i + 1, r), 0), f)
  vec4 P = RD(0); vec3 R = normalize(RD(1).xyz), U = normalize(RD(2).xyz); vec4 O = RD(3);
  vec2 q = p.xy; float c = 1.0, s = 0.0;
  if (mode < 1.5) {
    float k = abs(P.w) < 1e-3 ? (P.w < 0.0 ? -1e-3 : 1e-3) : P.w;
    float a = p.x * k; c = cos(a); s = sin(a);
    q = vec2((1.0 / k - p.y) * s, 1.0 / k - (1.0 / k - p.y) * c);
  }
  if (mode < 0.5 || mode > 2.5) q += O.xy; else if (mode < 1.5) q += O.zw;
  M = mat3(R * c + U * s, U * c - R * s, cross(R, U));
  // the part of z beyond the baked range still extends forwards/backwards
  return P.xyz + R * q.x + U * q.y;
}
`,tr=`
uniform float uTime, uWarp, uPix, uLevels;
uniform vec2 uGround; uniform mat3 uWorld;
uniform vec3 uSkyA, uSkyB, uFloorA, uFloorB;
const vec3 INK = vec3(0.07, 0.07, 0.085);
const vec3 PAPER = vec3(0.953, 0.925, 0.855);
const vec3 RED = vec3(0.875, 0.145, 0.11);
const vec3 YEL = vec3(0.965, 0.775, 0.09);
const vec3 BLU = vec3(0.1, 0.22, 0.72);

${v_}
#ifdef FRAG
float b2(vec2 a){ a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float b4(vec2 a){ return b2(0.5 * a) * 0.25 + b2(a); }
float b8(vec2 a){ return b4(0.5 * a) * 0.25 + b2(a); }
vec3 dither(vec3 c){ return floor(clamp(c, 0.0, 1.0) * uLevels + b8(gl_FragCoord.xy / uPix)) / uLevels; }
float hash(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y * 43.17); }
float checker(vec2 p){
  vec2 w = fwidth(p) + 1e-4;
  vec2 i = 2.0 * (abs(fract((p - 0.5 * w) * 0.5) - 0.5) - abs(fract((p + 0.5 * w) * 0.5) - 0.5)) / w;
  return 0.5 - 0.5 * i.x * i.y;
}
#endif
`,nr=`#define FRAG
`+tr,Yh=`
uniform float uMess; uniform vec3 uFacet[15];
vec2 facet(vec3 q){
  float best = 0.0, id = 0.0;
  for (int i = 0; i < 15; i++) { float d = dot(q, uFacet[i]); if (d > best) { best = d; id = float(i); } }
  return vec2(1.0 / best, id);
}`,x_=tr+Yh+`
attribute vec4 iA; attribute vec4 iB;
uniform float uBlob; uniform vec3 uBall;
varying vec3 vP, vN, vW, vO, vT0, vT1, vT2; varying float vD; flat varying vec4 vA; flat varying vec4 vB;
void main(){
  vA = vec4(iA.rgb, mod(iA.w, 20.0)); vO = normal; vB = iB; vP = position;
  vec3 p = position;
  if (mod(iB.w, 10.0) > 2.5) {
    vec3 q = normalize(p);
    float t = uTime;
    float n = sin(q.x * 3.1 + t * 1.1) * sin(q.y * 2.7 - t * 0.9) + 0.6 * sin(q.z * 5.0 + q.x * 4.0 + t * 1.7) * sin(q.y * 5.3 + t);
    p *= mix(1.0 + n * (0.1 + 0.16 * uBlob), facet(q).x * (1.0 + 0.08 * uBlob), smoothstep(0.05, 0.45, uMess));
  }
  mat3 m = mat3(instanceMatrix);
  vec3 n = normal / vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2]));
  vec4 w = instanceMatrix * vec4(p, 1.0);
  vD = -w.z;
  mat3 M;
  // 4 = the ball and what belongs to it: carried along as one piece, never bent by the road
  float on = floor(iA.w / 20.0);
  if (on > 3.5) { vec3 off = w.xyz - uBall; w.xyz = place(uBall, 0.0, M) + M * off; } else w.xyz = place(w.xyz, on, M);
  vN = M * (m * n);
  if (mod(iB.w, 10.0) > 2.5) { // the plane's own normal, so its edges stay razor sharp
    mat3 T = M * mat3(m[0] / dot(m[0], m[0]), m[1] / dot(m[1], m[1]), m[2] / dot(m[2], m[2]));
    vT0 = T[0]; vT1 = T[1]; vT2 = T[2];
  }
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,M_=nr+Yh+`
varying vec3 vP, vN, vW, vO, vT0, vT1, vT2; varying float vD; flat varying vec4 vA; flat varying vec4 vB;
float band(float x){ float w = fwidth(x) + 1e-4; float f = abs(fract(x) - 0.5); return smoothstep(0.25 - w, 0.25 + w, f); }
vec3 env(vec3 r){
  r = uWorld * r;
  if (r.y > 0.0) {
    vec3 c = mix(uSkyB, uSkyA, smoothstep(0.0, 0.7, r.y));
    c = mix(c, PAPER, smoothstep(0.02, 0.0, abs(r.y - 0.5) - 0.06) * step(0.0, r.x));
    return mix(INK, c, smoothstep(0.0, 0.07, r.y));
  }
  vec2 g = r.xz / (-r.y + 0.06) * 1.6; g += uGround / 18.0;
  return mix(mix(uFloorA, uFloorB, checker(g)), INK, smoothstep(-0.2, 0.0, r.y) * 0.8);
}
void main(){
  float mat = mod(vB.w, 10.0);
  vec3 V = normalize(cameraPosition - vW);
  vec3 N = mat > 2.5 ? normalize(cross(dFdx(vW), dFdy(vW))) : normalize(vN);
  if (dot(N, V) < 0.0 && mat < 2.5) N = -N;
  vec3 base = vA.rgb;
  float m = 0.0, matte = 0.0;
  if (mat > 2.5) {                        // the planes of the head get painted one by one
    float id = facet(normalize(vP)).y, h = fract(id * 0.618 + 0.13), k = mod(id, 5.0);
    N = normalize(mix(N, normalize(mat3(vT0, vT1, vT2) * uFacet[int(id)]), smoothstep(0.1, 0.45, uMess)));
    matte = step(h, uMess * 1.15 - 0.12);
    base = mix(base, k < 0.5 ? vec3(0.875, 0.145, 0.11) : k < 1.5 ? PAPER : k < 2.5 ? vec3(0.1, 0.22, 0.72) : k < 3.5 ? YEL : vec3(1.0, 0.31, 0.6), matte);
  }
  if (vA.w > 5.5) {                       // painted grid block
    vec2 u = abs(vO.x) > 0.5 ? vP.zy : abs(vO.y) > 0.5 ? vP.xz : vP.xy;
    u = u * 2.0 + 0.5;
    vec2 l = min(abs(u - vec2(0.15, 0.72)), abs(u - vec2(0.95, 0.2)));
    base = u.x > 0.15 && u.y > 0.72 ? vB.rgb : base;
    base = u.x < 0.15 && u.y < 0.2 ? YEL : base;
    base = mix(INK, base, smoothstep(0.06, 0.075, min(l.x, l.y)));
  } else if (vA.w > 3.5) m = step(0.0, vP.x);
  else if (vA.w > 2.5) m = band(length(vP.xz) * 2.5);
  else if (vA.w > 1.5) m = checker(vec2(atan(vP.z, vP.x) * 2.546, vP.y * 5.0));
  else if (vA.w > 0.5) m = band(vP.y * 3.0);
  base = mix(base, vB.rgb, m);

  vec3 L = normalize(vec3(-0.45, 0.8, 0.5));
  float d = max(0.0, dot(N, L));
  vec3 col = base * (0.62 + 0.1 * N.y + 0.45 * d) + vec3(0.02, 0.0, 0.07) * (1.0 - d);
  vec3 R = reflect(-V, N);
  if (mat > 1.5) {
    vec3 e = env(R);
    col = mix(mix(e, e * base * 1.5, 0.45) + pow(1.0 - max(0.0, dot(N, V)), 3.0) * 0.25, col, matte * 0.92);
  }
  if (mat > 0.5) col += smoothstep(0.955, 0.972, dot(R, L)) * 0.85 * (1.0 - matte);
  if (vB.w > 19.5) col = mix(col, uSkyB, 0.12 + 0.8 * smoothstep(20.0, 270.0, vD));
  else if (vB.w < 9.5) col = mix(col, uSkyB, smoothstep(150.0, 345.0, vD) * 0.92);
  gl_FragColor = vec4(dither(col), 1.0);
}`,y_=tr+`
attribute vec4 iA; attribute vec4 iB; uniform vec2 uCutGrid;
varying vec2 vU; varying float vD; flat varying float vClear;
void main(){
  float col = mod(iA.x, uCutGrid.x), row = floor(iA.x / uCutGrid.x + 0.001);
  vU = (vec2(col, uCutGrid.y - 1.0 - row) + uv) / uCutGrid; vClear = iB.w;
  vec4 w = instanceMatrix * vec4(position, 1.0); vD = -w.z;
  mat3 M; w.xyz = place(w.xyz, floor(iA.w / 20.0), M);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,S_=nr+`
uniform sampler2D uCuts; varying vec2 vU; varying float vD; flat varying float vClear;
void main(){
  vec4 c = texture2D(uCuts, vU);
  if (c.a < 0.5) discard;
  vec3 col = c.rgb / c.a;
  if (vClear > 19.5) col = mix(col, uSkyB, 0.8 * smoothstep(50.0, 290.0, vD));
  else if (vClear < 9.5) col = mix(col, uSkyB, smoothstep(150.0, 345.0, vD) * 0.92);
  gl_FragColor = vec4(dither(col), 1.0);
}`,b_=tr+`
varying vec3 vR; varying float vD; uniform float uMode, uRoadW, uRoadX;
void main(){ vec4 w = vec4(position, 1.0); w.x = w.x * uRoadW + uRoadX; mat3 M; vR = w.xyz; vD = -w.z; w.xyz = place(w.xyz, uMode, M); gl_Position = projectionMatrix * viewMatrix * w; }`,E_=({PATHS:n,SPACING:e})=>nr+`
uniform float uStep, uPulse, uPlayerX; uniform float uFlash[${n}];
uniform vec3 uFlashCol[${n}];
uniform sampler2D uLabels; uniform float uLanes, uLaneW, uCenter, uGrow, uHands; uniform vec2 uGaps[4];
varying vec3 vR; varying float vD;
float ln(float d, float w, float fw){ return 1.0 - smoothstep(w, w + fw, abs(d)); }
void main(){
  float lc = vR.x / uLaneW + uCenter + 0.5;
  float lane = clamp(floor(lc), 0.0, uLanes - 1.0), fx = lc - lane;
  float st = uStep - vR.z / ${e.toFixed(2)};
  float inBar = mod(st, 16.0);
  // the newest path only exists from uGrow on; just before, the road opens up to it
  float edge = 1.0 - smoothstep(uGrow - 5.0, uGrow - 1.0, st);
  if (lc < edge - 0.25 / uLaneW) discard;
  for (int i = 0; i < 4; i++) if (st > uGaps[i].x && st < uGaps[i].y) discard; // holes
  float fwx = fwidth(lc) * 1.3, fws = fwidth(st) * 1.3;

  // The road itself stays plain, so colour only ever means instrument.
  // On the full road the shaded paths are the root note, on a small one every other.
  float every = uLanes > 8.5 ? 5.0 : 2.0;
  float root = step(mod(lane + (uLanes > 8.5 ? 0.0 : 1.0), every), 0.5);
  // two hands: the split between them, or the path in the middle for either
  float mid = (1.0 - step(uGrow, st) + uLanes) * 0.5;
  if (uHands > 0.5) root = step(abs(lane + 0.5 - mid), 0.25);
  vec3 col = PAPER * (1.0 - 0.1 * root);

  // a struck path sends its colour down the road to the singer
  int li = int(lane);
  float f = uFlash[li];
  if (f > 0.0) {
    float head = (1.0 - f) * 360.0;
    float b = step(vD, head) * step(head - 70.0 * f - 8.0, vD);
    col = mix(col, uFlashCol[li], b);
  }

  // black lines: heavy on every tonic, light elsewhere; crossbars on beats
  float e0 = fx, e1 = 1.0 - fx;
  float thin = 0.07 / uLaneW, thick = uLanes > 8.5 ? 0.11 : thin;
  float tl = mod(lane, 5.0) < 0.5 ? thick : thin, tr = mod(lane + 1.0, 5.0) < 0.5 ? thick : thin;
  float line = max(ln(e0, tl, fwx), ln(e1, tr, fwx));
  float dBeat = st - floor(st / 4.0 + 0.5) * 4.0;
  line = max(line, ln(dBeat, 0.022, fws));
  float dBar = st - floor(st / 16.0 + 0.5) * 16.0;
  line = max(line, ln(dBar, 0.07 + uPulse * 0.05, fws));
  if (uHands > 0.5 && abs(fract(mid) - 0.5) > 0.25) line = max(line, ln(lc - mid, 0.16 / uLaneW, fwx));
  if (lc < edge + 0.07 / uLaneW || lc > uLanes) line = 1.0;
  col = mix(col, INK, line * exp(-max(0.0, vD - 170.0) * 0.006));

  // the key of each path: printed at the start of every bar, and right behind the ball
  float near = 1.0 - (vR.z - 1.6) / 3.4;
  float ly = uHands < 0.5 && inBar > 0.45 && inBar < 1.75 ? (inBar - 0.45) / 1.3 : -1.0;
  if (near > 0.0 && near < 1.0) { ly = near; col = mix(PAPER, col, 0.0); }
  float lx = clamp(0.5 + (fx - 0.5) * uLaneW / 2.8, 0.02, 0.98); // letters keep their shape on wide paths
  if (ly > 0.0) col = mix(col, INK, texture2D(uLabels, vec2((lane + lx) / ${n.toFixed(1)}, ly)).r);
  // where the beat is struck
  col = mix(col, INK, ln(vR.z, 0.16, fwidth(vR.z) * 1.3));

  // the ball's shadow
  col = mix(col, INK, (1.0 - smoothstep(0.96, 1.04, length(vec2(vR.x - uPlayerX, vR.z)))) * 0.85);

  col = mix(col, uSkyB, smoothstep(160.0, 345.0, vD) * 0.92);
  gl_FragColor = vec4(dither(col), 1.0);
}`,T_=tr+`
varying vec2 vF;
void main(){
  vF = position.xz;
  vec3 p = position;
  float r = length(p.xz);
  p.y += smoothstep(30.0, 160.0, r) * uWarp * 7.0 * sin(p.x * 0.035 + uTime * 0.5) * sin(p.z * 0.03 - uTime * 0.4);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position.z = gl_Position.w * 0.9995; // always behind the ride
}`,w_=nr+`
varying vec2 vF;
void main(){
  vec3 col = mix(uFloorA, uFloorB, checker((vF + uGround) / 18.0));
  col = mix(col, uSkyB, smoothstep(60.0, 440.0, length(vF)));
  gl_FragColor = vec4(dither(col), 1.0);
}`,A_="varying vec2 vS; void main(){ vS = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }",R_=nr+`
varying vec2 vS;
uniform vec3 uAccA, uAccB; uniform float uPulse, uLow; uniform mat3 uRay; uniform vec2 uTan;
float sdf(float d){ return 1.0 - smoothstep(0.0, 0.003, d); }
mat2 rot(float a){ return mat2(cos(a), -sin(a), sin(a), cos(a)); }
void main(){
  vec3 d = normalize(uRay * vec3(vS * uTan, -1.0)), a = abs(d);
  vec3 c = mix(uSkyB, uSkyA, smoothstep(0.02, 0.55, d.y));
  // one composition hung on each wall of the world, and one on the ceiling
  vec2 p = a.y > a.x && a.y > a.z ? d.xz / a.y : a.x > a.z ? vec2(d.z * sign(d.x), d.y) / a.x : vec2(-d.x * sign(d.z), d.y) / a.z;
  p = p * 0.86 + vec2(0.0, a.y > a.x && a.y > a.z ? 0.3 : -0.08);
  // large eccentric circles, upper left
  vec2 q = p - vec2(-0.56, 0.3);
  float r = 0.17 + uPulse * 0.015;
  c = mix(c, uAccA, sdf(length(q) - r));
  c = mix(c, PAPER, sdf(length(q - vec2(0.03, 0.02)) - r * 0.68));
  c = mix(c, INK, sdf(length(q - vec2(0.05, 0.035)) - r * 0.4));
  c = mix(c, uAccB, sdf(length(q - vec2(0.06, 0.04)) - r * (0.16 + uLow * 0.2)));
  // turning half disc + arcs, upper right
  q = rot(uTime * 0.12) * (p - vec2(0.62, 0.27));
  c = mix(c, uAccB, sdf(max(length(q) - 0.13, q.y)));
  for (float i = 0.0; i < 3.0; i++) c = mix(c, INK, sdf(max(abs(length(q) - 0.15 - i * 0.022) - 0.003, -q.y)));
  // long ruled diagonals
  q = rot(0.5 + sin(uTime * 0.07) * 0.1) * (p - vec2(0.2, 0.3));
  c = mix(c, INK, sdf(max(abs(q.y) - 0.0025, abs(q.x) - 0.55)));
  c = mix(c, INK, sdf(max(abs(q.y + 0.03) - 0.006, abs(q.x - 0.1) - 0.3)));
  q = rot(-0.9) * (p - vec2(-0.25, 0.36));
  c = mix(c, uAccA, sdf(max(abs(q.y) - 0.008, abs(q.x) - 0.16)));
  gl_FragColor = vec4(dither(c), 1.0);
}`;function zs(n,e,t,{waves:i,from:s=4e3,to:r=1200,fall:o=.35,q:l=1,vowel:a=null,attack:h=.01,decay:c=.25,vol:u=.12,hold:f=.6,pan:m=0,rev:g=.25,dly:_=.15,bend:p=0,shake:d=0,release:M=.06}){const E=n.ctx,v=lh(t),P=n.out(n.duck,m,g,_),w=a?E.createGain():E.createBiquadFilter(),R=[],D=[];if(n.env(P,e,h,u,c,u*f),a)for(const[L,G,Y]of a){const z=E.createBiquadFilter(),K=E.createGain();z.type="bandpass",z.frequency.value=L,z.Q.value=Y,K.gain.value=G,w.connect(z).connect(K).connect(P)}else w.type="lowpass",w.Q.value=l,w.frequency.setValueAtTime(s,e),w.frequency.exponentialRampToValueAtTime(r,e+o),w.connect(P);let T=null;if(d){const L=E.createOscillator();L.frequency.value=5.4,T=E.createGain(),T.gain.setValueAtTime(0,e+.2),T.gain.linearRampToValueAtTime(d,e+.7),L.connect(T),L.start(e),R.push(L)}for(const[L,G,Y]of i){const z=E.createOscillator(),K=E.createGain();z.type=L,z.detune.value=G,K.gain.value=Y,z.frequency.setValueAtTime(v*Math.pow(2,p/12),e),p&&z.frequency.exponentialRampToValueAtTime(v,e+.06),T?.connect(z.detune),z.connect(K).connect(w),z.start(e),R.push(z),D.push([z,G])}return{to:(L,G)=>{for(const[Y,z]of D)Y.detune.setTargetAtTime(z+(L-t)*100,Math.max(G,e),.012)},stop:L=>{const G=Math.max(L,e+h+.05,E.currentTime);P.gain.cancelAndHoldAtTime?P.gain.cancelAndHoldAtTime(G):P.gain.cancelScheduledValues(G),P.gain.setTargetAtTime(1e-4,G,M);for(const Y of R)try{Y.stop(G+M*7)}catch{}}}}function Vt(n,e,t,i,s,r,{type:o="sine",decay:l=.3,pan:a=0,rev:h=.05,duck:c=!1}={}){const u=n.ctx.createOscillator(),f=n.out(n.bus,a,h);u.type=o,u.frequency.setValueAtTime(t,e),u.frequency.exponentialRampToValueAtTime(i,e+s),n.env(f,e,.002,r,l),u.connect(f),u.start(e),u.stop(e+l+.06),c&&n.pump(e)}function jt(n,e,t,i,s,r,o,{pan:l=0,rev:a=.1,attack:h=.001,crush:c=!1}={}){const u=n.noiseSrc(e,o+h),f=n.ctx.createBiquadFilter(),m=n.out(c?n.crush:n.bus,l,a);f.type=t,f.frequency.value=i,f.Q.value=s,n.env(m,e,h,r,o),u.connect(f).connect(m)}const C_=[[730,1.6,7],[1090,1.1,9],[2440,.5,11]],P_={glass:{kick:(n,e)=>n.kick(e),snare:(n,e,t)=>n.snare(e,t),hat:(n,e,t,i)=>n.hat(e,t,i)},brass:{kick:(n,e)=>n.kick(e,1.1),snare:(n,e,t)=>{for(const i of[0,.011,.024])jt(n,e+i,"bandpass",1500,1.1,1.3,i?.16:.02,{pan:t,rev:.35})}},choir:{kick:(n,e)=>Vt(n,e,110,46,.08,.85,{decay:.35,duck:!0}),snare:(n,e,t)=>jt(n,e,"bandpass",2300,5,2.6,.07,{pan:t,rev:.7}),hat:(n,e,t)=>jt(n,e,"highpass",6200,1,.11,.09,{pan:t,rev:.4,attack:.02})},chip:{kick:(n,e)=>Vt(n,e,420,45,.09,1.05,{type:"triangle",decay:.16,duck:!0,rev:0}),snare:(n,e,t)=>jt(n,e,"bandpass",3200,.6,1.1,.11,{pan:t,crush:!0}),hat:(n,e,t)=>jt(n,e,"highpass",9e3,1,.16,.022,{pan:t,rev:0})},wood:{kick:(n,e)=>Vt(n,e,125,58,.05,1,{decay:.34,duck:!0,rev:.12}),snare:(n,e,t)=>{Vt(n,e,400,285,.03,.5,{decay:.15,pan:t,rev:.25}),jt(n,e,"bandpass",1800,1.5,.35,.03,{pan:t})},hat:(n,e,t)=>jt(n,e,"bandpass",6800,1.6,.22,.06,{pan:t,attack:.018,rev:.12})}},L_={notes:[0],len:.6,slot:.61,gain:1.775},D_={notes:[0],len:.4,slot:.41000000000000003,gain:1.9625},I_={notes:[0],len:.4,slot:.41000000000000003,gain:1.7233},U_={notes:[0],len:.15,slot:.16,gain:2.2466},N_={notes:[0],len:.7,slot:.71,gain:1.2538},F_={notes:[45,52,57],len:.6,slot:.61,gain:.8777},k_={notes:[33,36,40,45,50],len:2.1,slot:2.11,gain:1.2529},O_={notes:[57,60,64,67,69,72,74],len:1.8,slot:1.81,gain:1.094},B_={notes:[57,60,64,67,69,72,74],len:2.1,slot:2.11,gain:.5536},z_={notes:[57,60,64,67,69,72,74],len:2.1,slot:2.11,gain:.7053},V_={notes:[57,60,64,67,69,72,74],len:2.1,slot:2.11,gain:.8599},G_={notes:[29,33,37,41,45,49],len:1.8,slot:1.81,gain:1.1453},H_={notes:[29,33,37,41,45,49],len:1.8,slot:1.81,gain:1.007},W_={notes:[29,33,37,41,45,49],len:1.8,slot:1.81,gain:1.209},X_={notes:[29,33,37,41,45,49],len:1.8,slot:1.81,gain:1.7773},q_={notes:[53,57,61,65,69,73,77],len:1.8,slot:1.81,gain:1.0209},Y_={notes:[53,57,61,65,69,73,77],len:2.1,slot:2.11,gain:1.572},$_={notes:[53,57,61,65,69,73,77],len:1.8,slot:1.81,gain:.8259},j_={notes:[53,57,61,65,69,73,77],len:1.8,slot:1.81,gain:.8901},Z_={notes:[53,57,61,65,69,73,77],len:1.8,slot:1.81,gain:.6728},K_={notes:[53,57,61,65,69,73,77],len:1.8,slot:1.81,gain:.6379},J_={notes:[53,57,61,65,69,73,77],len:1.2,slot:1.21,gain:.9509},Q_={notes:[53,57,61,65,69,73,77],len:1.8,slot:1.81,gain:.8743},ev={notes:[53,57,61,65,69,73,77],len:2.1,slot:2.11,gain:1.433},tv={notes:[53,57,61,65,69,73,77],len:.8,slot:.81,gain:1.302},nv={notes:[53,57,61,65,69,73,77],len:.9,slot:.91,gain:1.4209},iv={notes:[53,57,61,65,69,73,77],len:1.8,slot:1.81,gain:1.4619},sv={notes:[48,55,60],len:.5,slot:.51,gain:1.6109},rv={notes:[48],len:.5,slot:.51,gain:.7798},av={notes:[0],len:.5,slot:.51,gain:.6872},ov={notes:[0],len:.4,slot:.41,gain:.7943},lv={notes:[0],len:.4,slot:.41,gain:1.4398},cv={notes:[0],len:.12,slot:.13,gain:1.3587},hv={notes:[0],len:.35,slot:.36,gain:.4558},uv={notes:[0],len:.2,slot:.21,gain:1.3049},fv={notes:[0],len:.4,slot:.41,gain:.8563},dv={notes:[0],len:.35,slot:.36,gain:.9028},pv={notes:[0],len:.2,slot:.21,gain:1.6549},mv={notes:[0],len:.12,slot:.13,gain:1.0961},gv={notes:[0],len:.2,slot:.21,gain:1.4562},_v={notes:[0],len:.4,slot:.41,gain:1.0093},vv={notes:[0],len:.4,slot:.41,gain:.887},xv={notes:[0],len:.4,slot:.41,gain:1.1833},Mv={notes:[0],len:.15,slot:.16,gain:1.2284},yv={notes:[0],len:.15,slot:.16,gain:1.9019},Sv={notes:[0],len:.5,slot:.51,gain:.7933},bv={notes:[0],len:.35,slot:.36,gain:1.4053},Ev={notes:[0],len:.35,slot:.36,gain:1.0828},Tv={notes:[0],len:.15,slot:.16,gain:1.1294},wv={notes:[0],len:.35,slot:.36,gain:.6149},Av={notes:[0],len:.4,slot:.41,gain:1.1467},Rv={notes:[0],len:1.4,slot:1.41,gain:.9166},fa={kick:L_,snare:D_,clap:I_,hat:U_,open:N_,tom:F_,bass:k_,clav:O_,brass:B_,epiano:z_,choir:V_,organbass:G_,upright:H_,acid:W_,reese:X_,piano:q_,strings:Y_,houseorgan:$_,tine:j_,flute:Z_,lowrider:K_,lute:J_,shawm:Q_,monks:ev,stab:tv,choirboy:nv,ninetynine:iv,tabla:sv,house_tom:rv,house_kick:av,house_snare:ov,house_clap:lv,house_hat:cv,house_open:hv,house_perc:uv,dust_kick:fv,dust_snare:dv,dust_rim:pv,dust_hat:mv,dust_open:gv,dust_low:_v,sand_kick:vv,sand_clap:xv,sand_shaker:Mv,sand_open:yv,rave_kick:Sv,rave_snare:bv,rave_clap:Ev,rave_hat:Tv,rave_open:wv,rave_tom:Av,crash:Rv},Cc=matchMedia("(hover: none) and (pointer: coarse)").matches||location.search.includes("touch"),Tn={on:Cc,phone:Cc&&Math.min(innerWidth,innerHeight)<600};document.documentElement.classList.toggle("touch",Tn.on);document.documentElement.classList.toggle("phone",Tn.phone);Tn.on&&navigator.audioSession&&(navigator.audioSession.type="playback");const Mn=(n,e)=>Tn.on?e:n,Mi=n=>document.getElementById(n);let qr=0,$h=null;function Cv(n,e=[]){n!==qr&&(qr=n,Mi("pads").replaceChildren(...Array.from({length:qr},()=>document.createElement("i"))),Yr($h)),[...Mi("pads").children].forEach((t,i)=>t.classList.toggle("bad",e.includes(i)))}function Yr(n){$h=n,[...Mi("pads").children].forEach((e,t)=>e.classList.toggle("on",Array.isArray(n)&&n.includes(t))),Mi("dropbar").classList.toggle("asked",n==="jump")}function Pv({down:n,up:e,slide:t,jump:i}){const s=Mi("touch"),r=new Map,o=c=>Math.max(0,Math.min(.9999,c.clientX/innerWidth)),l=c=>{const u=Mi("pads").children[Math.floor(c*qr)];u&&u.animate([{background:"var(--yellow)",transform:"translateY(5px)"},{}],{duration:220})},a=c=>c.target.closest("button");s.addEventListener("pointerdown",c=>{if(a(c))return;c.preventDefault();const u=Mi("dropbar").getBoundingClientRect();if(u.height&&c.clientY>u.top)return Mi("dropbar").animate([{transform:"translateY(5px)"},{}],{duration:160}),i();const f=o(c),m=`KeyTouch${c.pointerId}`;r.set(c.pointerId,{code:m,x:f}),l(f),n(m,f)}),s.addEventListener("pointermove",c=>{const u=r.get(c.pointerId);u&&t(u.code,o(c),u.x)&&(u.x=o(c),l(u.x))});const h=c=>{const u=r.get(c.pointerId);u&&(r.delete(c.pointerId),e(u.code))};s.addEventListener("pointerup",h),s.addEventListener("pointercancel",h);for(const c of["touchstart","touchmove","contextmenu","gesturestart"])s.addEventListener(c,u=>{a(u)||u.preventDefault()},{passive:!1})}const da={},Hi={on:localStorage.getItem("lanesong.sounds")!=="old"};function Lv(){return Hi.on=!Hi.on,localStorage.setItem("lanesong.sounds",Hi.on?"ten":"old"),Hi.on}const pa=n=>Hi.on&&!!da[n],Dv=new OfflineAudioContext(2,1,48e3),jh=n=>[...Object.values(n.kit).map(e=>e.split("@")[0]),...Object.values(n.band).map(e=>e.s)].filter(e=>fa[e]),Iv={},Zh=n=>Iv[n]||=(async()=>{try{da[n]=await Dv.decodeAudioData(await(await fetch(`sounds/${n}.flac`)).arrayBuffer())}catch(e){console.warn(`no ${n}:`,e.message)}})(),Uv=n=>jh(n).every(e=>da[e]),Kh=n=>Promise.all(jh(n).map(Zh)),Nv=(async()=>{for(const n of Object.values(Ei))if(await Kh(n),Tn.on)return;await Promise.all(Object.keys(fa).map(Zh))})();function Fv(n){const e=[["highpass",170,0],["peaking",3200,-3],["highshelf",7e3,-3]].map(([t,i,s])=>{const r=n.ctx.createBiquadFilter();return r.type=t,r.frequency.value=i,r.gain.value=s,r});return e[0].connect(e[1]).connect(e[2]).connect(n.duck),e[0]}const Jh=(n,e)=>fa[n].gain*10**(e/20);function Qh(n){if(fe.song)return n.warm||=Fv(n);if(n.strip)return n.strip;const e=n.strip=n.ctx.createBiquadFilter(),t=n.ctx.createBiquadFilter();return e.type="highpass",e.frequency.value=230,t.type="highshelf",t.frequency.value=1300,t.gain.value=7,e.connect(t).connect(n.duck),e}function ma(n,e,t,i,{vol:s=1,pan:r=0,rev:o=0,dly:l=0,release:a=.05,dest:h=n.duck}={}){const{notes:c,len:u,slot:f}=fa[t],m=n.ctx,g=m.createBufferSource(),_=m.createBiquadFilter(),p=n.out(h,r,o,l);let d=0;c.forEach((P,w)=>{Math.abs(P-i)<Math.abs(c[d]-i)&&(d=w)});const M=P=>(P-c[d])*100;g.buffer=da[t];const E=g.detune||g.playbackRate,v=P=>g.detune?M(P):2**(M(P)/1200);return E.value=v(i),_.type="lowpass",_.Q.value=.3,_.frequency.value=Math.min(2e4,1200+18800*n.force**2.5),p.gain.setValueAtTime(s*n.force*n.level,e),g.connect(_).connect(p),g.start(e,d*f,u),{to:(P,w)=>E.setTargetAtTime(v(P),Math.max(w,e),.012),stop:P=>{const w=Math.max(P,e+.05,m.currentTime);p.gain.setTargetAtTime(1e-4,w,a);try{g.stop(w+a*7)}catch{}}}}const eu={z:[["kick",0],["tom",45],["snare",0],["clap",0],["hat",0],["open",0],["tom",52],["tom",57]],x:{name:"bass",down:24,release:.03},n:{name:"clav",rev:.05,dly:.1,release:.03},v:{name:"brass",rev:.15,dly:.06},c:{name:"epiano",rev:.15,dly:.1,release:.08},b:{name:"choir",rev:.4,release:.14}},tu={kick:1,tom:.4,snare:.62,clap:.37,hat:.23,open:.27,bass:1.1,clav:.2,brass:.14,epiano:.17,choir:.27},{glass:Lr,brass:kv,choir:Pc,chip:Ov,wood:Ja}=P_,nu=[(n,e)=>Lr.kick(n,e),(n,e,t)=>Vt(n,e,150,62,.14,.9,{decay:.4,pan:t}),(n,e,t)=>Lr.snare(n,e,t),(n,e,t)=>kv.snare(n,e,t),(n,e,t)=>Lr.hat(n,e,t,!1),(n,e,t)=>Lr.hat(n,e,t,!0),(n,e,t)=>Vt(n,e,240,105,.12,.75,{decay:.3,pan:t}),(n,e,t)=>Vt(n,e,360,160,.1,.65,{decay:.25,pan:t}),(n,e,t)=>jt(n,e,"highpass",4200,.5,.3,1.1,{pan:t,rev:.3})],Bv=[(n,e)=>Ja.kick(n,e),(n,e,t)=>Vt(n,e,190,88,.05,.8,{decay:.35,pan:t,rev:.15}),(n,e,t)=>Ja.snare(n,e,t),(n,e,t)=>Pc.snare(n,e,t),(n,e,t)=>Ja.hat(n,e,t),(n,e,t)=>Pc.hat(n,e,t),(n,e,t)=>Vt(n,e,520,430,.03,.5,{decay:.12,pan:t,rev:.25}),(n,e,t)=>Vt(n,e,760,640,.03,.45,{decay:.1,pan:t,rev:.25}),(n,e,t)=>Ov.snare(n,e,t)],bt=[{key:"z",name:"drums",color:"#df251c",shape:"kick",drums:nu},{key:"x",name:"bass",color:"#f6c617",shape:"hat",play:(n,e,t,i)=>(jt(n,e,"bandpass",2600,1.2,.22,.018,{pan:i,rev:0}),zs(n,e,t-24,{waves:[["sawtooth",-5,1],["square",5,.9],["sine",-1200,1.3]],from:4200,to:420,fall:.11,q:8,attack:.003,decay:.16,vol:.31,hold:.55,rev:0,dly:0,release:.025}))},{key:"c",name:"e-piano",color:"#1a38b8",shape:"bell",play:(n,e,t,i)=>(n.fm(e,t,{ratio:14,index:.5,decay:.12,vol:.08,pan:i,rev:.15,dly:.1}),n.fm(e,t,{ratio:1,index:1.6,decay:.45,vol:.15,pan:i,rev:.15,dly:.12}),zs(n,e,t,{waves:[["sine",0,1],["triangle",4,.35]],from:3500,to:1600,attack:.01,decay:.5,vol:.1,hold:.6,pan:i,rev:.2,shake:8,release:.07}))},{key:"v",name:"brass",color:"#7a3fd0",shape:"chord",play:(n,e,t,i)=>zs(n,e,t,{waves:[["sawtooth",-9,1],["sawtooth",9,1],["sawtooth",-1200,.5],["sawtooth",702,.35]],from:900,to:4200,fall:.07,q:2,attack:.012,decay:.12,vol:.15,hold:.6,pan:i,rev:.18,dly:.08,bend:-1,shake:10,release:.03})},{key:"b",name:"choir",color:"#ff4f9a",shape:"voice",play:(n,e,t,i)=>zs(n,e,t,{waves:[["sawtooth",-14,1],["sawtooth",0,1],["sawtooth",13,1]],vowel:C_,attack:.045,decay:.5,vol:.48,hold:.75,pan:i,rev:.6,bend:-.3,shake:14,release:.14})},{key:"n",name:"clav",color:"#33c3cf",shape:"zap",play:(n,e,t,i)=>zs(n,e,t,{waves:[["square",0,1],["sawtooth",1200,.5]],from:5600,to:750,fall:.1,q:9,attack:.002,decay:.12,vol:.13,hold:.4,pan:i,rev:.05,dly:.12,release:.02})},{key:"m",name:"wood kit",color:"#2f9e6b",shape:"shaker",drums:Bv}],Ws=n=>fe.song?.band[bt[n].key]?.name??bt[n].name,ht=n=>!!bt[n].drums,gl={stop(){},to(){}},zv={low:[1,.6,.75,.8,.85,.6,.85,.8,.95,.65,.95,.75,.85,.65,.85,.7],back:[.8,.4,.5,.45,1,.4,.5,.5,.65,.45,.5,.5,1,.45,.6,.6],hat:[.65,.4,1,.5,.65,.4,1,.5,.65,.4,1,.5,.65,.4,1,.55],tune:[1,.7,.85,.95,.85,.7,1,.8,.9,.75,1,.85,.85,.7,1,.85]},iu=(n,e)=>zv[n<0?"tune":n<2?"low":n<4?"back":n<6?"hat":"tune"][(e%16+16)%16];function Qt(n,e,t,i,s=0){n.force=iu(ht(e)?uh(t):-1,s);try{return Vv(n,e,t,i,s)}finally{n.force=1}}function Vv(n,e,t,i,s){const r=bt[e],o=(t/(fe.lanes-1)-.5)*.96;if(r.drums)return n.beat=s,Wv(n,r,uh(t),i,o),gl;if(fe.song)return Gv(n,r,t,i,s,o);const l=eu[r.key];if(l&&pa(l.name)){const h=l.down||0,c=ma(n,i,l.name,or(t,r.key)-h,{...l,pan:h?0:o,vol:tu[l.name],dest:h?n.duck:Qh(n)});return{stop:c.stop,to:(u,f)=>c.to(or(u,r.key)-h,f)}}const a=r.play(n,i,or(t,r.key),o);return{stop:a.stop,to:(h,c)=>a.to(or(h,r.key),c)}}function Gv(n,e,t,i,s,r){const o=fe.song.band[e.key],l=e.key==="x",a=[];for(const h of o.stack?[0,2,4]:[0]){const c=ef(e.key,t,s,h),u=l?0:r*.55+(h?h*.18-.54:0);a.push(pa(o.s)?ma(n,i,o.s,c,{vol:Jh(o.s,o.db+(l?-5:o.stack?-2:3)),pan:u,rev:o.rev||0,dly:o.dly||0,release:l?.03:.07,dest:l?n.duck:Qh(n)}):e.play(n,i,l?c+24:c,u))}return{stop:h=>a.forEach(c=>c.stop(h)),to(){}}}const Hv=[-4,-7,-4,-8,-21,-22,-12,-11,-18];function Yo(n,e,t,i=0,s=0){const[r,o=0]=fe.song.kit[e].split("@"),l=n.force;n.force=iu(e,i)*(e>1?.92+Math.random()*.14:1),t+=fe.song.pocket[e]||0,pa(r)?(ma(n,t,r,+o,{vol:Jh(r,Hv[e]),pan:e===0||e===2?0:s*.7,rev:e?.07:0,dest:n.bus}),e||n.pump(t)):nu[e](n,t,s),n.force=l}function Wv(n,e,t,i,s){if(fe.song)return Yo(n,t,i,n.beat,s);const r=e.key==="z"&&eu.z[t];if(!r||!pa(r[0]))return e.drums[t](n,i,s);ma(n,i,r[0],r[1],{vol:tu[r[0]],pan:t?s:0,rev:t?.08:0,dest:n.bus}),t||n.pump(i)}const su=Object.fromEntries(bt.map((n,e)=>[n.key,e]));function Vn(n,e){const t=n.pts;if(!t?.length)return n.lane;const i=p=>p<0?[0,n.lane]:t[p],s=t.length;if(e<=0)return n.lane;if(e>=t[s-1][0])return t[s-1][1];let r=0;for(;t[r][0]<e;)r++;const o=p=>{const d=i(p-1),M=i(p);return(M[1]-d[1])/Math.max(.001,M[0]-d[0])},l=p=>{if(p<0||p>=s-1)return 0;const d=o(p),M=o(p+1);return d*M<=0?0:2*d*M/(d+M)},[a,h]=i(r-1),[c,u]=t[r],f=Math.max(.001,c-a),m=(e-a)/f,g=m*m,_=g*m;return(2*_-3*g+1)*h+(_-2*g+m)*f*l(r-1)+(3*g-2*_)*u+(_-g)*f*l(r)}function $o(n,e=.07){if(n.length<3)return n;const[t,i]=[n[0],n.at(-1)];let s=0,r=0;for(let o=1;o<n.length-1;o++){const l=Math.abs(n[o][1]-t[1]-(i[1]-t[1])*(n[o][0]-t[0])/Math.max(.001,i[0]-t[0]));l>s&&(s=l,r=o)}return s<e?[t,i]:[...$o(n.slice(0,r+1),e).slice(0,-1),...$o(n.slice(r),e)]}function js(n,e,t,i){const s=n.findIndex(o=>o.s===e&&o.ch===i);s>=0&&n.splice(s,1);for(const o of n)o.ch===i&&o.s<e&&o.s+o.len>e&&(o.len=e-o.s);const r={s:e,len:1,lane:t,ch:i};return n.push(r),n.sort((o,l)=>o.s-l.s),r}function _l(n,e,t){if(!ht(e.ch)){e.len=Math.max(1,t);for(let i=n.length-1;i>=0;i--)n[i].ch===e.ch&&n[i].s>e.s&&n[i].s<e.s+e.len&&n.splice(i,1)}}const Lc="zmxvbcn",ru=n=>bt.map((e,t)=>({ch:t,notes:n.notes.filter(i=>i.ch===t).sort((i,s)=>i.s-s.s)})).filter(e=>e.notes.length).sort((e,t)=>Lc.indexOf(bt[e.ch].key)-Lc.indexOf(bt[t.ch].key));function au(n){const e=[];let t=null;return n.forEach((i,s)=>{const r=e.at(-1),o=r&&r.s+r.len===s&&!ht(r.ch);if(i===".")return;if(i==="-"||i==="/"){o&&(r.len++,i==="/"&&(t??=s-r.s));return}const l=/\d/.test(i[0])?i[0]-1:Ti.indexOf(i[0]);t!==null&&o?(r.pts=[...r.pts||[],[t,r.pts?.at(-1)[1]??r.lane],[s-r.s,l]],r.len++):e.push({s,len:1,lane:l,ch:su[i[1]]}),t=null}),e}const Kn=(n,e,t,i,s)=>{const r=Object.entries(s).flatMap(([o,l])=>au([...l.join("")].map(a=>/[-./]/.test(a)?a:a+o)));return{id:n,name:e,bpm:t,swing:22,...i,bars:Object.values(s)[0].length,notes:r}},Dr=(n,e,t,i,s)=>({id:n,name:e,smash:t,bpm:i,swing:s,lanes:3,bars:2,notes:[]}),Vs=n=>({lanes:3,tones:n}),Dc=n=>({lanes:5,tones:n}),Gn=[Kn("steps","smash the head",104,{...Vs({x:[0,2,5],v:[4,5,7],b:[2,3,5],c:[5,6,7],n:[3,5,6]}),smash:"funk"},{z:["1...2..1..1.2...","1.3.2..1..1.2.3."],x:["1-.1-.3-....1.3.","2-.2-.3-....2-1-"],v:["....2.2-......3-","....3.3-..2-...."],b:["2-----------3---","1-----------2---"],c:["..1..2..3---....","..3..2..1-----.."]}),Dr("glitter","glitter ball","house",122,10),Dr("late","late night","soul",88,26),Dr("sand","hot sand","desert",110,16),Dr("strobe","strobe","rave",132,0),Kn("long","long breath",84,Vs({x:[0,2,5],b:[3,5,6]}),{z:["1..1..2...1.2...","1..1..2..1..2.3."],x:["1-----3-..1-....","2-----3-..2---1-"],b:["1-------..2-----","3-----..2-------"]}),Kn("slide","first slide",90,Vs({x:[0,2,5],c:[3,4,5]}),{z:["1.3.2..2..1.2...","1.3.2..2..1.2.3."],x:["1..1.....3.1..3.","2..2.....3.2--1-"],c:["1---//2---..3---","..3-//2-..1-2---"]}),Kn("pulse","heartbeat",92,Vs({x:[0,2,5],v:[3,4,5],c:[5,6,7]}),{z:["1..12.3..1.12.3.","1..12.3..1..2.33"],x:["1..1..3..1..3.2.","2..2..3..2..1---"],v:["....1.1-..1.3---","..1..2..3---...."],c:["3-.2-.1---......","......1-.2-.3---"]}),Kn("duet","two voices",94,Vs({x:[0,2,5],v:[4,5,7],c:[3,5,6]}),{z:["1.3.2.31..1.2.3.","1.3.2.31.31.2.2."],x:["1-1..1.3..3.1.2.","2-2..2.3..2--/1-"],v:["............1.2-","3--.2--.1.1....."],c:["..1..2..3-2.1---","......3-//2..1.."]}),Kn("bones","heart and bones",96,Dc({x:[0,2,3,4,5],v:[3,4,5,6,7],c:[3,4,5,6,7]}),{z:["1.4.2.41.41.2.5.","1.4.2.41..1.2.33"],x:["1..1.5.1..4.3.4.","2..2.5.2..2-//3-"],v:["..1.1-....3.2---","..1..2..4.5---.."],c:["1--.2--.3--.5---","....5.4.3-//1---"]}),Kn("calls","five calls",98,Dc({x:[0,2,3,4,5],b:[2,3,4,5,6],n:[3,4,5,6,7]}),{z:["1.4.2..14.1.2.4.","1.4.2..14.1.2.35"],x:["1.15..1.4.3.4.1.","2.25..2.3---2---"],b:["2-----..3-------","1-----..4---3---"],n:["1..3..4..3..1.2.","....5.5.4.3-//1-"]}),Kn("procession","procession",100,{},{z:["a.g.d.ga.ga.d.g.","a.g.d.ga.ga.djk."],x:["a..a..h..a..g.f.","d..d..h..d-//f--"],v:["....h.h-....k-j-","..h..j..l-//k---"],b:["h-------..g-----","f-------..d---f-"],n:["h.j..h.j..h.k...","....l.k.j..h...."]}),Kn("rapture","rapture",106,{},{z:["a.gadg.a.gaad.g.","a.gadg.a.ga.djkl"],x:["a..ah.a..gg.f.g.","d..dh.d..d-//f--"],v:["......h.h-....j-","k--.j--.h.h....."],c:["..l--k--j-//h---","g--h--k---..j.k."],n:["h.hj.h.g.h.j.k..","h.hj.h.l-//k.j.."]})],ou=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},ia=()=>ou("lanesong.best",{}),lu=(n,e)=>localStorage.setItem("lanesong.best",JSON.stringify({...ia(),[n]:Math.max(e,ia()[n]||0)})),sa=[25,45,62,78,92],ii=n=>sa.filter(e=>n>=e).length,Xv=n=>ii(ia()[n.id]||0)>0,vl=()=>ou("lanesong.routes",[]).map(n=>({...n,notes:n.notes.map(e=>({len:1,...e}))}));function cu(n){const e=vl(),t=e.findIndex(i=>i.id===n.id);t>=0?e[t]=n:e.push(n),localStorage.setItem("lanesong.routes",JSON.stringify(e))}const qv=n=>localStorage.setItem("lanesong.routes",JSON.stringify(vl().filter(e=>e.id!==n))),xl=()=>({id:`mine-${Date.now()}`,name:"my route",bpm:96,swing:18,bars:2,notes:[]});function hu(n){const e=n.notes.map(t=>t.s+Ti[t.lane]+bt[t.ch].key+t.len+(t.pts||[]).map(([i,s])=>`~${Math.round(i*8)}.${Math.round(s*10)}`).join(""));return["lanesong2",encodeURIComponent(n.name),n.bpm,n.bars,n.swing||0,e.join(",")].join(":")}function uu(n){const[e,t,i,s,r,o]=n.trim().split(":");if(![1,2,4,8].includes(+s)||!o)return null;let l=[];if(e==="lanesong1")l=au(o.match(/\.|[asdfghjkl][zxcvbnm]/g)||[]).filter(c=>c.s<s*16);else if(e==="lanesong2")for(const c of o.split(",")){const u=/^(\d{1,3})([asdfghjkl])([zxcvbnm])(\d{1,3})((?:~\d{1,4}\.\d{1,2}){0,200})$/.exec(c);if(!u||+u[1]>=s*16)return null;const f=js(l,+u[1],Ti.indexOf(u[2]),su[u[3]]);if(ht(f.ch))continue;f.len=Math.max(1,Math.min(+u[4],s*16-f.s));const m=[...u[5].matchAll(/~(\d+)\.(\d+)/g)].map(([,g,_])=>[g/8,Math.min(Ti.length-1,_/10)]).sort((g,_)=>g[0]-_[0]);m.length&&(f.pts=m)}if(!l.length)return null;l.forEach((c,u)=>{const f=l.slice(u+1).find(m=>m.ch===c.ch);f&&(c.len=Math.min(c.len,f.s-c.s))});const a=(c,u,f,m)=>Number.isFinite(+c)?Math.max(u,Math.min(f,Math.round(+c))):m;let h="a route";try{h=decodeURIComponent(t).slice(0,40)||h}catch{}return{...xl(),name:h,bpm:a(i,60,160,96),swing:a(r,0,35,0),bars:+s,notes:l}}const nn=512,$r=4,fu=4,ft="#121216",rn="#f7f1e1",Pn="#df251c",Jn="#f6c617",Ir="#1a38b8",Qa="#ff6fa8",eo="#f0c9a4",st=(n,e,t)=>{n.fillStyle=e,n.fill(new Path2D(t))},Yt=(n,e,t,i)=>{n.strokeStyle=e,n.lineWidth=t,n.lineCap=n.lineJoin="round",n.stroke(new Path2D(i))},Dt=(n,e,t,i,s,r,o=0)=>{n.fillStyle=e,n.beginPath(),n.ellipse(t,i,s,r,o,0,7),n.fill()},du={flamingo(n){Yt(n,"#e0427f",2.6,"M51 58 L50 76 L53 93 L60 93"),Yt(n,"#e0427f",2.6,"M59 57 L71 69 L57 76"),st(n,Qa,"M34 47 C38 34 58 32 70 41 C78 46 86 45 92 41 C89 55 74 64 58 63 C44 62 34 57 34 47 Z"),Yt(n,Qa,7.5,"M38 49 C22 44 24 34 33 29 C42 24 41 11 30 11"),Dt(n,Qa,28,13,7.5,5.6,-.3),st(n,rn,"M23 10 C16 10 13 14 13 18 L20 18 Z"),st(n,ft,"M14 16 C11 21 13 25 16 26 C19 24 20 20 20 17 Z"),st(n,"#e0427f","M50 45 C60 40 74 45 88 45 C80 56 62 60 52 54 Z"),Dt(n,rn,29,12,2.2,2.2),Dt(n,ft,29,12,1.1,1.1)},eye(n){st(n,eo,"M4 52 C20 18 78 14 96 50 C82 82 22 84 4 52 Z"),st(n,rn,"M10 53 C28 28 74 28 91 52 C74 72 28 74 10 53 Z"),Dt(n,Ir,51,50,18,18),Dt(n,ft,51,50,9,9),Dt(n,rn,57,43,3.6,3.6),Yt(n,ft,3,"M8 52 C28 24 74 24 93 51");for(let e=0;e<8;e++)Yt(n,ft,2.2,`M${17+e*9.6} ${38-Math.sin((e+.8)/8.4*3.14)*13} L${10+e*11.6} ${24-Math.sin((e+.8)/8.4*3.14)*16}`)},lips(n){st(n,Pn,"M4 48 C20 38 34 24 43 27 C47 28 49 31 51 31 C53 31 56 28 60 27 C70 24 82 38 96 47 C82 68 66 78 50 78 C34 78 18 66 4 48 Z"),st(n,ft,"M12 48 C30 43 42 45 51 47 C60 45 72 43 89 47 C74 58 62 60 50 60 C38 60 26 57 12 48 Z"),st(n,rn,"M22 47.5 C34 44.5 43 46 51 48 C59 46 68 44.5 80 47.5 C70 54 30 54 22 47.5 Z");for(let e=1;e<8;e++)Yt(n,ft,.7,`M${22+e*7.2} 46 L${22+e*7.2} 52`);st(n,"#ff8d80","M32 66 C42 71 56 71 66 66 C58 75 40 75 32 66 Z")},hand(n){st(n,ft,"M62 30 L96 26 L96 78 L62 74 Z"),st(n,rn,"M58 33 L67 32 L67 73 L58 71 Z"),st(n,eo,"M59 35 C46 31 40 33 33 37 L7 38 C2 39 2 47 7 47 L33 48 C30 52 32 56 35 57 C33 61 36 65 39 65 C39 70 44 72 59 70 Z"),Yt(n,ft,1.3,"M33 48 L46 48 M35 57 L47 56 M39 65 L49 64 M40 34 C34 26 42 21 47 27 L52 35"),Dt(n,Pn,74,46,2.6,2.6),Dt(n,Pn,74,60,2.6,2.6)},fish(n){st(n,Jn,"M68 50 L95 28 C91 42 91 58 95 74 Z"),st(n,Pn,"M36 32 C46 14 62 18 66 36 Z M42 68 C48 82 58 82 60 66 Z"),st(n,"#33a3b0","M5 51 C20 26 52 24 74 50 C52 77 20 76 5 51 Z");for(let e=0;e<3;e++)for(let t=0;t<4;t++)Yt(n,ft,1.1,`M${36+t*8} ${38+e*8} q5 4 0 8`);Yt(n,ft,1.6,"M28 34 C34 44 34 58 28 68"),Dt(n,rn,19,46,5.4,5.4),Dt(n,ft,18,46,2.7,2.7),Yt(n,ft,1.6,"M6 53 L14 57")},man(n){st(n,ft,"M14 94 C16 78 34 74 50 74 C66 74 84 78 86 94 Z"),st(n,rn,"M40 73 L50 94 L60 73 Z"),st(n,Pn,"M39 74 L50 79 L61 74 L61 85 L50 80 L39 85 Z"),st(n,eo,"M31 36 L69 36 C70 58 64 74 50 74 C36 74 30 58 31 36 Z"),st(n,ft,"M29 32 C27 4 73 4 71 32 Z"),st(n,ft,"M16 33 C30 27 70 27 84 33 C80 40 20 40 16 33 Z"),st(n,Jn,"M29 25 L71 25 L71 30 L29 30 Z"),st(n,ft,"M50 57 C44 52 36 60 26 55 C31 66 44 65 50 60 C56 65 69 66 74 55 C64 60 56 52 50 57 Z");for(const e of[41,59])Dt(n,rn,e,46,5,4.2),Dt(n,ft,e,46,2,2);Yt(n,ft,1.2,"M59 40 a7 7 0 1 0 .1 0 M66 47 L74 66")},teapot(n){Yt(n,Ir,6,"M74 48 C96 38 96 74 72 72"),st(n,Ir,"M30 60 C16 60 18 42 6 38 L13 32 C28 38 26 48 34 48 Z"),st(n,Ir,"M28 60 C26 34 78 34 77 60 C77 80 66 88 52 88 C38 88 28 80 28 60 Z"),st(n,Jn,"M36 42 C40 28 64 28 69 42 Z"),Dt(n,Pn,52,28,5,5),st(n,ft,"M38 87 L67 87 L70 94 L35 94 Z");for(let e=0;e<5;e++)Dt(n,rn,36+e*8.4,62+e%2*7,2.9,2.9)},legs(n){st(n,Jn,"M20 6 L80 6 L88 34 C66 26 34 26 12 34 Z");for(const[e,t]of[["M32 28 L48 28 L45 82 L36 82 Z",0],["M54 28 L70 28 L76 74 L66 78 Z",1]]){n.save(),n.clip(new Path2D(e)),n.fillStyle=rn,n.fillRect(0,0,100,100),n.fillStyle=t?ft:Pn;for(let i=26;i<90;i+=9)n.fillRect(0,i,100,4.5);n.restore()}st(n,Pn,"M35 80 L46 80 L47 88 L30 94 L18 94 C18 88 30 88 35 80 Z M65 76 L76 72 L82 82 L92 86 L90 92 L74 91 Z")},gramophone(n){st(n,"#b5672c","M20 74 L80 74 L84 94 L16 94 Z"),st(n,ft,"M24 69 L76 69 L78 75 L22 75 Z"),Dt(n,Jn,50,84,6,6),Yt(n,ft,4,"M66 69 C74 56 60 52 54 46"),st(n,Jn,"M57 50 L49 45 C44 38 30 38 12 44 C10 26 26 6 48 6 C52 22 54 36 58 42 Z"),Dt(n,Pn,29,24,25,11.5,-.82),Dt(n,ft,31,26,15,6,-.82)},da(n){n.save(),n.translate(27,50),n.rotate(-.12),n.fillStyle=Pn,n.fillRect(-23,-34,46,66),n.fillStyle=rn,n.font='900 62px Didot, "Bodoni 72", Georgia, serif',n.textAlign="center",n.textBaseline="middle",n.fillText("D",0,2),n.restore(),n.save(),n.translate(73,52),n.rotate(.1),n.fillStyle=Jn,n.fillRect(-22,-28,44,62),n.fillStyle=ft,n.font='900 60px Futura, "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("A",0,6),n.restore()},clock(n){Dt(n,ft,50,50,44,44),Dt(n,Jn,50,50,40,40),Dt(n,rn,50,50,35,35),n.fillStyle=ft,n.font="700 11px Didot, Georgia, serif",n.textAlign="center",n.textBaseline="middle",["V","II","?","IX","I","IV","O","VII","!","X","III","XII"].forEach((e,t)=>n.fillText(e,50+27*Math.sin(t*.5236),50-27*Math.cos(t*.5236))),Yt(n,ft,4,"M50 50 L36 32"),Yt(n,Pn,2.6,"M50 50 L76 42"),Dt(n,ft,50,50,4,4)},apple(n){st(n,"#2f9e6b","M50 28 C22 16 8 40 14 62 C20 88 38 98 50 90 C62 98 80 88 86 62 C92 40 78 16 50 28 Z"),Yt(n,ft,4,"M50 30 C49 20 52 12 58 6"),st(n,Jn,"M56 18 C64 4 80 6 88 12 C80 24 66 26 56 18 Z"),st(n,ft,"M32 50 C24 40 40 36 50 46 C60 36 76 40 68 50 C64 56 56 54 50 50 C44 54 36 56 32 50 Z")}},pu=Object.keys(du),Ur=Object.fromEntries(pu.map((n,e)=>[n,e])),Yv=[$r,fu];function $v(){const n=(s,r=s)=>Object.assign(document.createElement("canvas"),{width:s,height:r}),e=n(nn*$r,nn*fu),t=e.getContext("2d");pu.forEach((s,r)=>{const o=n(nn),l=o.getContext("2d"),a=34,h=(nn-a*2)/100;l.setTransform(h,0,0,h,a,a),du[s](l),l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation="source-atop",l.fillStyle="rgba(18,18,22,.62)";for(let g=0;g<nn;g+=8)for(let _=0;_<nn;_+=6){const p=Math.max(0,(_+g*.8)/nn-.72);p&&l.fillRect(_,g+Math.sin(_*.022+r)*7,6.5,Math.min(5,p*5.5))}l.fillStyle="rgba(255,255,255,.2)";for(let g=0;g<nn*.55;g+=10)for(let _=g/10%2?5:0;_<nn*.6;_+=10)l.beginPath(),l.arc(_,g,Math.max(0,3.4-(_+g)/170),0,7),l.fill();const c=n(nn),u=c.getContext("2d");for(let g=0;g<40;g++){const _=g/40*Math.PI*2,p=12+3.5*Math.sin(g*2.6+r);u.drawImage(o,Math.cos(_)*p,Math.sin(_)*p)}u.globalCompositeOperation="source-in",u.fillStyle=rn,u.fillRect(0,0,nn,nn);const f=r%$r*nn,m=Math.floor(r/$r)*nn;t.drawImage(c,f,m),t.drawImage(o,f,m)});const i=new Xh(e);return i.anisotropy=4,i}const dn=44,_i=n=>[parseInt(n.slice(1,3),16)/255,parseInt(n.slice(3,5),16)/255,parseInt(n.slice(5,7),16)/255],dt=n=>(n-fe.center)*fe.width,to=()=>fe.lanes*fe.width,Ic=()=>Math.min(1.5,fe.width/2.5),Uc=7,no=1.3,C=Object.fromEntries(Object.entries({ink:"#121216",paper:"#f3ecda",red:"#df251c",yellow:"#f6c617",blue:"#1a38b8",acid:"#8cf01e",orange:"#f2933a",teal:"#33c3cf",wood:"#b5672c",green:"#2f9e6b",violet:"#7a3fd0",pink:"#ff4f9a",white:"#ffffff",sky:"#58a6e8"}).map(([n,e])=>[n,_i(e)])),Qn=bt.map(n=>_i(n.color)),jv={paper:{skyA:"#e7dcc2",skyB:"#f2c7a2",floorA:"#efe5cf",floorB:"#26262c",accA:"#df251c",accB:"#1a38b8",warp:.35},cobalt:{skyA:"#14208c",skyB:"#8f7bf0",floorA:"#f3ecda",floorB:"#2437c4",accA:"#f6c617",accB:"#df251c",warp:.7},furnace:{skyA:"#d8231a",skyB:"#ffb62e",floorA:"#f6c617",floorB:"#17171b",accA:"#1a38b8",accB:"#f3ecda",warp:1},lurid:{skyA:"#5a1a9c",skyB:"#7fe0b0",floorA:"#e04bd0",floorB:"#1a1250",accA:"#8cf01e",accB:"#ff4f9a",warp:1.15}},ra=new Lt,mu=new ai,Zv=new Fn,gu=new X,jo=new X,jr=0,Kv=40,Nc=80;let Oi=jr,Xs=0,Zo=0;class Fc{constructor(e,t,i,s){this.max=s,this.n=0,this.a=new ea(new Float32Array(s*4),4).setUsage(ya),this.b=new ea(new Float32Array(s*4),4).setUsage(ya),t.setAttribute("iA",this.a),t.setAttribute("iB",this.b),this.mesh=new h_(t,i,s),this.mesh.instanceMatrix.setUsage(ya),this.mesh.frustumCulled=!1,this.mesh.count=0,e.add(this.mesh)}add(e,t,i,s,r,o,l,a,h,c,u=c,f=0,m=0){if(this.n>=this.max)return;const g=this.n++;ra.compose(gu.set(e,t-Xs,i),mu.setFromEuler(Zv.set(s,r,o)),jo.set(l,a,h)),ra.toArray(this.mesh.instanceMatrix.array,g*16);const _=this.a.array,p=this.b.array,d=g*4;_[d]=c[0],_[d+1]=c[1],_[d+2]=c[2],_[d+3]=f+Oi,p[d]=u[0],p[d+1]=u[1],p[d+2]=u[2],p[d+3]=m+Zo}flush(){if(this.mesh.count=this.n,this.n)for(const[e,t]of[[this.mesh.instanceMatrix,16],[this.a,4],[this.b,4]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*t),e.needsUpdate=!0;this.n=0}}const kc=n=>{const e=new dl(.5,n);return e.deleteAttribute("uv"),u_(e)},ps=n=>n-Math.floor(n),At=(n,e)=>ps(Math.sin(n*127.1+e*311.7)*43758.5453),$t=(n,e,t)=>Math.max(e,Math.min(t,n)),hs=["auto","high","medium","low"],Ko=0,ms=2,Oc="lanesong.picture",_u="lanesong.picture.auto",Jv=6048e5,Qv=n=>{const e=window.devicePixelRatio;return[Math.min(e,1.5),Math.min(e*.7,1),Math.min(e*.5,.6)][n]},ex=()=>{const[n,e]=(localStorage.getItem(_u)||"").split(" ").map(Number);return e>Date.now()-Jv?$t(n,Ko,ms):Ko};class tx{constructor(e){const t=localStorage.getItem(Oc);this.picture=hs.includes(t)?t:"auto",this.level=this.picture==="auto"?ex():hs.indexOf(this.picture)-1;const i=this.renderer=new o_({canvas:e,antialias:this.level<ms,powerPreference:"high-performance",stencil:!1});i.autoClear=!0,this.scene=new l_,this.camera=new Sn(60,1,.1,900),this.camera.position.set(0,5.4,10.5),this.wow=.6,this.base=0,this.ballX=0,this.time=0,this.kick=0,this.shake=0,this.squash=0,this.roll=0,this.hue=0,this.flash=new Float32Array(Dn),this.flashCol=Array.from({length:Dn},()=>new X),this.low=this.mid=this.high=0,this.mouth=0;const s=()=>({value:new X}),r=(o=0)=>({value:o});this.u={uBall:s(),uTime:r(),uWarp:r(.3),uPix:r(1),uLevels:r(14),uBlob:r(),uRide:r(null),uGround:{value:new it},uWorld:{value:new Ye},uRay:{value:new Ye},uTan:{value:new it},uSkyA:s(),uSkyB:s(),uFloorA:s(),uFloorB:s(),uAccA:s(),uAccB:s(),uStep:r(),uPulse:r(),uPlayerX:r(),uLow:r(),uFlash:r(this.flash),uFlashCol:r(this.flashCol),uLabels:r(null),uLanes:r(Dn),uLaneW:r(2.5),uRoadW:r(1),uRoadX:r(),uCenter:r(),uGrow:r(-1e6),uHands:r(),uGaps:r(Array.from({length:4},()=>new it(-1,-2))),uCuts:r($v()),uCutGrid:{value:new it(...Yv)},uMess:r(),uFacet:r(Array.from({length:15},()=>new X)),uRes:{value:new it}},this.label=Object.assign(document.createElement("canvas"),{width:Dn*128,height:128}),this.u.uLabels.value=new Xh(this.label),this.layRoad(),this.u.uLabels.value.anisotropy=8,this.setRide(new ml(5,!1)),this.buildGround(),this.buildBatches(),this.shards=Array.from({length:1e3},()=>({life:0})),this.shardHead=0,this.flying=[],this.tossed=[],this.head={open:0,mood:0,gulp:0,S:2,x:0,z:0,hit:0,grow:1},this.wake=0,this.room=null,this.setRoom("paper",!0),this.resize(),window.addEventListener("resize",()=>this.resize())}layRoad(){this.fitRoad(),this.printKeys(),this.u.uGrow.value=-1e6,this.camX=this.prevX=void 0}fitRoad(){const e=this.u;e.uLanes.value=fe.lanes,e.uLaneW.value=fe.width,e.uCenter.value=fe.center,e.uRoadW.value=to()+.5,e.uRoadX.value=dt((fe.lanes-1)/2)}widen(){for(let e=Dn-1;e;e--)this.flash[e]=this.flash[e-1],this.flashCol[e].copy(this.flashCol[e-1]);this.flash[0]=0}printKeys(e,t=!!e){this.u.uHands.value=t?1:0;const i=this.u,s=this.label.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,this.label.width,128),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle",s.font='700 98px Futura, "Century Gothic", "Avenir Next", sans-serif',(e||[...fe.keys]).forEach((r,o)=>{s.save(),s.translate(o*128+64,62),s.scale(.72,1),s.fillText(r.toUpperCase(),0,0),s.restore()}),i.uLabels.value.needsUpdate=!0}buildGround(){const e=(h,c,u={})=>new En({uniforms:this.u,vertexShader:h,fragmentShader:c,...u}),t=new ln(new xi(2,2),e(A_,R_,{depthWrite:!1})),i=h=>new xi(900,900,h,h).rotateX(-Math.PI/2).translate(0,-17,0),s=this.floor=new ln(i(90),e(T_,w_,{side:pn})),r=dn*xt+38,o=(h,c)=>new xi(1,r,h,c).rotateX(-Math.PI/2).translate(0,0,-r/2+34),l=E_({PATHS:Dn,SPACING:xt}),a=new ln(o(30,220),new En({uniforms:{...this.u,uMode:{value:0}},vertexShader:b_,fragmentShader:l,side:pn}));for(const h of[a,s,t])h.frustumCulled=!1,this.scene.add(h);this.shapes=[[s,s.geometry,i(36)],[a,a.geometry,o(16,110)]],s.renderOrder=9,t.renderOrder=10}buildBatches(){const e=new En({uniforms:this.u,vertexShader:x_,fragmentShader:M_,side:pn}),t=(i,s)=>new Fc(this.scene,i,e,s);this.b={box:t(new Cs(1,1,1),2600),ball:t(new na(.5,28,18),320),dot:t(new na(.5,12,8),260),loopLo:t(new gi(.5,.05,4,20),260),cone:t(new ta(.5,1,28),160),pyramid:t(new ta(.62,1,4),260),disc:t(new $s(.5,.5,1,36),420),prism:t(new $s(.6,.6,1,3),320),ring:t(new gi(.5,.05,8,48),200),frame:t(new gi(.707,.016,4,4).rotateZ(Math.PI/4),40),arch:t(new gi(.5,.09,10,40,Math.PI),120),hoop:t(new gi(.5,.013,8,72),40),span:t(new gi(.5,.022,8,56,Math.PI),40),spike:t(new pl(.5,0),400),blob:t(kc(14),2),gem:t(kc(30),1),card:new Fc(this.scene,new xi(1,1),new En({uniforms:this.u,vertexShader:y_,fragmentShader:S_,side:pn}),80)}}resize(e=this.covered||0){this.covered=e,this.quality=Qv(this.level);for(const[s,r,o]of this.shapes)s.geometry=this.level<ms?r:o;const t=window.innerWidth,i=Math.max(200,window.innerHeight-e);this.renderer.domElement.style.height=`${i}px`,this.renderer.setPixelRatio(this.quality),this.renderer.setSize(t,i,!1),this.renderer.getDrawingBufferSize(this.u.uRes.value),this.u.uPix.value=Math.max(1,Math.round(this.quality)),this.camera.aspect=t/i,this.baseFov=$t(60*Math.max(1,1.45/this.camera.aspect),60,88)}pace(e){const t=this._pace||(this._pace={f:[],t:0,rest:1,bad:0,from:null,off:!1});if(this.picture!=="auto"||t.off||e>1e3||(t.f.push(e),t.t+=e,t.t<2e3))return;const i=t.f.sort((l,a)=>l-a),s=i[i.length>>1],r=Math.max(8.2,i[Math.floor(i.length/10)]),o=i.filter(l=>l>r*1.5).length/i.length;if(t.f=[],t.t=0,!(t.rest-- >0)){if(t.rest=0,s<21&&o<.12){t.bad=0,t.from=null;return}++t.bad<2||(this.level<ms?(t.from??={level:this.level,mid:s,late:o},t.bad=0,t.rest=1,this.setLevel(this.level+1)):(t.off=!0,t.from&&s>t.from.mid*.85&&o>=t.from.late*.8&&this.setLevel(t.from.level)))}}setLevel(e){this.level=e,this.resize(),this.picture==="auto"&&localStorage.setItem(_u,`${e} ${Date.now()}`)}nextPicture(){return this.picture=hs[(hs.indexOf(this.picture)+1)%hs.length],localStorage.setItem(Oc,this.picture),this._pace=null,this.setLevel(this.picture==="auto"?Ko:hs.indexOf(this.picture)-1),this.picture}setWow(e){this.wow=e}setRide(e){this.ride=e,this.u.uRide.value=e.tex}setRoom(e,t=!1){if(e===this.room&&!t)return;this.room=e;const i=jv[e];if(this.target={uSkyA:_i(i.skyA),uSkyB:_i(i.skyB),uFloorA:_i(i.floorA),uFloorB:_i(i.floorB),uAccA:_i(i.accA),uAccB:_i(i.accB)},this.targetWarp=i.warp,t){for(const s in this.target)this.u[s].value.fromArray(this.target[s]);this.u.uWarp.value=i.warp}}clear(){this.bloom=0,this.flash.fill(0);for(const e of this.shards)e.life=0;this.flying.length=0,this.tossed.length=0,Object.assign(this.head,{mood:0,gulp:0,hit:0,grow:1})}strike(e,t,i=1){const s=dt(e),r=Qn[t],o=6+i*12;this.flash[e]=.5+i*.5,this.flashCol[e].fromArray(r),this.squash=1;for(let l=0;l<o;l++){const a=l/o*Math.PI*2+Math.random()*.4,h=8+Math.random()*8*(1+i);this.shard(s,1+this.base,-.4,Math.cos(a)*h,Math.abs(Math.sin(a))*h+2,2+Math.random()*8,.25+Math.random()*.4,.35+Math.random()*.3,[C.paper,C.ink,r,r][l%4],["box","disc","prism"][l%3])}this.shard(s,.12+this.base,0,0,0,0,1.2+i*.6,.28,r,"ring"),i>.9&&this.shard(s,.16+this.base,0,0,0,0,2.4,.34,C.ink,"ring"),bt[t].drums?(this.kick=1,e<2&&(this.shake=Math.max(this.shake,.35))):this.kick=Math.max(this.kick,.5)}drop(e,t){this.flying.push({ch:t,x:dt(e),y:1,z:1,vx:(e<fe.lanes/2?-1:1)*(8+Math.random()*8),vy:9,vz:4,a:0,w:12,p:1,life:1.1})}fed(e){this.head.gulp=1;for(let t=0;t<8;t++){const i=Math.random()*6.28,s=12+Math.random()*22;this.shard(this.head.x,8,-174,Math.cos(i)*s,Math.sin(i)*s+6,30,1.2+Math.random()*1.2,.7,t%3?Qn[e]:C.white,["box","disc","prism"][t%3])}}smash(e,t,i,s){const r=dt(e),o=-t*xt,l=i===null?C.yellow:Qn[i];this.kick=Math.max(this.kick,.4+s*.6),this.shake=Math.max(this.shake,s*.4);for(let a=0;a<10+s*16;a++){const h=Math.random()*6.28,c=6+Math.random()*20*(.5+s);this.shard(r,1.4,o,Math.cos(h)*c,Math.abs(Math.sin(h))*c*.8+3,-10-Math.random()*50*s,.4+Math.random()*.9*(.5+s),.5+Math.random()*.4,[l,l,C.ink,C.paper][a%4],["box","prism","spike","disc"][a%4])}s>.9&&this.shard(r,.2,o,0,0,0,3.4,.36,C.white,"ring")}leap(e){const t=dt(e);this.squash=.6,this.shard(t,.15,0,0,0,0,2,.35,C.white,"ring");for(let i=0;i<16;i++){const s=i/16*6.28;this.shard(t,.4,0,Math.cos(s)*11,4+Math.random()*7,Math.sin(s)*8+6,.35+Math.random()*.3,.45,i%2?C.yellow:C.paper,"box")}}crash(e,t,i,s=fe.lanes){this.shake=Math.max(this.shake,.9),this.squash=1;for(let r=i;r<s;r+=.5)for(let o=0;o<6;o++)this.shard(dt(r),.4+Math.random()*1.6,-t*xt,(r-e)*5+(Math.random()-.5)*14,5+Math.random()*16,-8-Math.random()*26,.6+Math.random()*.9,.6+Math.random()*.5,[C.red,C.ink,C.yellow][o%3],"box")}knock(e,t,i){this.tossed.push({cut:e,x:t,y:3,z:-2,vx:-i*9,vy:34,vz:-105,a:0,w:i*9,life:1.5}),this.shake=Math.max(this.shake,.35);for(let s=0;s<26;s++){const r=Math.random()*6.28,o=8+Math.random()*16;this.shard(t,3,-1,Math.cos(r)*o,Math.abs(Math.sin(r))*o+4,-20*Math.random(),.5+Math.random()*.9,.7,[C.pink,C.paper,C.yellow,C.ink][s%4],["disc","box","prism"][s%3])}}pick(e){for(let t=0;t<3;t++)this.shard(dt(e),1+this.base,0,(Math.random()-.5)*12,8+Math.random()*8,-6,.35,.3,C.yellow,"spike")}hitHead(e,t){const i=this.head;i.hit=Math.max(i.hit,e),i.side=Math.random()<.5?-1:1;for(let s=0;s<5+e*14;s++){const r=Math.random()*6.28,o=14+Math.random()*40*e;this.shard(i.x+(Math.random()-.5)*30,22+Math.random()*24,i.z+40,Math.cos(r)*o,Math.sin(r)*o+8,40*e,1.5+Math.random()*3*e,.8,s%3?Qn[t]:C.white,["box","spike","prism"][s%3])}}burst(){const e=this.head;this.shake=1.5,this.kick=1,e.grow=0;for(let t=0;t<240;t++){const i=Math.random()*6.28,s=Math.random()*3.14,r=20+Math.random()*90;this.shard(e.x,32,e.z+10,Math.cos(i)*Math.sin(s)*r,Math.sin(i)*Math.sin(s)*r+14,Math.cos(s)*r+50,2+Math.random()*7,1.2+Math.random()*1.2,[C.red,C.yellow,C.white,C.blue,C.ink,C.pink][t%6],["box","spike","prism","disc"][t%4])}}boom(){this.kick=1,this.shake=1.4;for(let e=0;e<fe.lanes;e++)this.flash[e]=1,this.flashCol[e].fromArray(C.yellow),this.shard(dt(e),.2,0,0,0,0,6+e,.6,C.white,"ring");for(let e=0;e<130;e++){const t=Math.random()<.5?-1:1;this.shard(t*(4+Math.random()*12),.5,-Math.random()*110,t*Math.random()*14,16+Math.random()*30,20,.8+Math.random()*1.8,1+Math.random()*.8,[C.red,C.yellow,C.blue,C.pink,C.paper][e%5],["box","disc","prism","spike"][e%4])}}wrath(){this.shake=1.2}shard(e,t,i,s,r,o,l,a,h,c,u=h,f=0){if(c!=="ring"&&c!=="tape"&&Math.random()>(.3+this.wow*.8)*[1,.75,.45][this.level])return;const m=this.shards[this.shardHead];this.shardHead=(this.shardHead+1)%this.shards.length,Object.assign(m,{x:e,y:t,z:i,vx:s,vy:r,vz:o,size:l,life:a,max:a,color:h,colorB:u,pat:f,shape:c,a:Math.random()*6,b:Math.random()*6,w:4+Math.random()*9})}finale(){const e=this.head;this.shake=1.8,this.kick=1,this.bloom=0;for(let t=0;t<420;t++){const i=Math.random()*6.28,s=Math.random()*3.14,r=30+Math.random()*130;this.shard(e.x,32,e.z+20,Math.cos(i)*Math.sin(s)*r,Math.sin(i)*Math.sin(s)*r+20,Math.abs(Math.cos(s))*r+60,3+Math.random()*9,1.6+Math.random()*1.8,[C.red,C.yellow,C.white,C.blue,C.ink,C.pink,C.teal][t%7],["box","spike","prism","disc"][t%4])}["flamingo","man","teapot","fish","gramophone","legs","lips","eye"].forEach((t,i)=>this.tossed.push({cut:t,x:e.x,y:34,z:e.z+24,vx:(i-3.5)*16,vy:30+Math.random()*22,vz:40+Math.random()*30,a:0,w:(Math.random()-.5)*9,life:2.6}))}beat(e){this.bloom=1;const t=[-46,44,-20,28][e%4],i=[40,48,62,34][e%4],s=-95-e%3*18,r=[C.red,C.yellow,C.blue,C.pink,C.teal,C.white][e%6];for(let o=0;o<44;o++){const l=o/44*6.28,a=o%2?40:24;this.shard(t,i,s,Math.cos(l)*a,Math.sin(l)*a+6,26,2+o%3,1.15,o%4?r:C.paper,["box","disc","prism","spike"][o%4])}}drawParty(e,t,i){const s=this.b,r=ps(e/4),o=Math.floor(e/4),l=4*r*(1-r),a=38,h=-175;this.bloom=(this.bloom||0)*Math.exp(-i*5);const c=26+this.bloom*7;for(let f=0;f<16;f++){const m=f/16*6.283+t*.35,g=62+f%2*26+this.bloom*16,_=c+g/2;s.box.add(Math.cos(m)*_,a+Math.sin(m)*_,h-8,0,0,m,g,7,1.5,[C.yellow,C.red,C.paper,C.blue][f%4],C.ink,0,11)}s.disc.add(0,a,h-4,Math.PI/2,0,-t*.6,c*1.15,2,c*1.15,C.red,C.yellow,3,11),[["flamingo",0,84],["man",-54,62],["teapot",54,58],["gramophone",-104,60],["legs",104,60],["fish",-36,34],["lips",36,32]].forEach(([f,m,g],_)=>{const p=(o+_)%2?1:-1,d=_>4;s.card.add(m+p*3,(d?78:g*.4)+l*(p>0?17:6),h+26+_,0,0,p*.2*(1-Math.abs(2*r-1)*.6),g*p,g*(1-Math.max(0,.16-r)*1.2),1,[Ur[f],0,0])})}drawLives(e,t,i,s){const r=e===1,o=3.7,l=r?1.15+Math.sin(s*14)*.3:.85;for(let a=0;a<e;a++){const h=s*(r?6:2.4)+a/e*6.283;this.b.ball.add(t+Math.cos(h)*o,i+.7+Math.sin(h*2)*.25,Math.sin(h)*o,0,0,0,l,l,l,r?C.red:C.yellow,C.ink,0,1)}}shatter(e){const t=this.wow;this.wow=1,this.shake=1.6,this.kick=1;for(let i=0;i<150;i++){const s=Math.random()*6.28,r=5+Math.random()*22;this.shard(dt(e),1.5+this.base,0,Math.cos(s)*r,Math.abs(Math.sin(s))*r,(Math.random()-.6)*26,.25+Math.random()*.7,1+Math.random()*.8,[C.white,C.ink,C.red,C.paper][i%4],["box","disc","prism","spike"][i%4])}this.wow=t}celebrate(){this.kick=1;for(let e=0;e<70;e++){const t=e/70*Math.PI;this.shard(Math.cos(t)*13,Math.sin(t)*13,-14-Math.random()*40,Math.cos(t)*6,Math.sin(t)*9+6,16,1+Math.random(),1.5,[C.red,C.yellow,C.blue,C.pink,C.paper][e%5],["box","disc","prism"][e%3])}}update(e,t){const{vStep:i,x:s,spectrum:r,energy:o,stepDur:l,ch:a=2,hop:h=0,hold:c=!1,notes:u=[],strokes:f=[],gifts:m=[],mood:g=0,ball:_=!0,coins:p=[],crowd:d=[],triple:M=!1,hurt:E=0,heads:v=0,rush:P=0,grow:w=-1e6,first:R=0,air:D=0,deck:T=0,zones:S=[],blocks:L=[],star:G=!1,walls:Y=[],guests:z=[],lives:K=0,party:Z=0}=t,Q=this.time+=e,W=this.u,le=U=>1-Math.exp(-e*U);let de=0,Ee=0,ke=0;for(let U=1;U<6;U++)de+=r[U];for(let U=6;U<40;U++)Ee+=r[U];for(let U=60;U<160;U++)ke+=r[U];this.low=de/1275,this.mid=Ee/8670,this.high=ke/25500,this.mouth+=(this.mid-this.mouth)*le(22),this.kick*=Math.exp(-e*7),this.shake=Math.max(0,this.shake-e*2.5),this.squash*=Math.exp(-e*11),this.base=T;for(let U=0;U<Dn;U++)this.flash[U]=Math.max(0,this.flash[U]-e*1.7);for(const U in this.target){const Tt=W[U].value,qe=this.target[U];Tt.x+=(qe[0]-Tt.x)*le(5),Tt.y+=(qe[1]-Tt.y)*le(5),Tt.z+=(qe[2]-Tt.z)*le(5)}W.uWarp.value+=(this.targetWarp*(.7+o*.5)-W.uWarp.value)*le(.8);const We=this.ride;We.bake(i),W.uGround.value.copy(We.ground),W.uWorld.value.setFromMatrix4(ra.makeRotationFromQuaternion(We.world)),this.floor.quaternion.copy(We.world).invert(),this.fitRoad(),W.uGrow.value=w;const J=Y.filter(U=>U.gap);W.uGaps.value.forEach((U,Tt)=>J[Tt]?U.set(J[Tt].step-no,J[Tt].step+no):U.set(-1,-2));const re=dt(s),Ae=1+h+D,me=xt/l,Ue=this.prevX===void 0?0:(re-this.prevX)/Math.max(e,1e-4);this.prevX=re,W.uTime.value=Q%2e3,W.uStep.value=i,W.uPulse.value=this.kick,W.uLow.value=this.low,W.uBlob.value=this.low+this.kick*.5,W.uPlayerX.value=_?re:999;const Le=this.camera,$e=()=>(Math.random()-.5)*this.shake*(.25+.45*Math.min(1,this.wow));this.camX??=re*.25,this.camX+=(re*.25-this.camX)*le(9);const Mt=this._look||(this._look=new X),Je=this._up||(this._up=new X);We.place(this.camX+$e(),10.5+Math.max(-4,D)*.35+T*.62+$e(),21,Le.position),We.place(this.camX*.9,.5+Math.max(-14,D)*.2+T*.65,-20,Mt,Je),We.place(this.camX*.7,1,0,gu,jo),Le.up.copy(Je).lerp(jo,.7).normalize(),Le.lookAt(Mt),this.roll+=($t(-Ue*.0035,-.09,.09)-this.roll)*le(7),Le.rotateZ(this.roll),Le.fov=Math.min(112+Math.max(0,this.wow-1)*30,this.baseFov+4+this.kick*(1.5+this.wow*1.5+P*3)+o*10+P*14),Le.updateProjectionMatrix(),Le.updateMatrixWorld();const Et=Math.tan(Le.fov*Math.PI/360);if(W.uTan.value.set(Et*Le.aspect,Et),W.uRay.value.setFromMatrix4(ra.makeRotationFromQuaternion(mu.copy(We.world).multiply(Le.quaternion))),Oi=jr,D>.3){const U=2.3/(1+(D-T)*.09);this.b.disc.add(re,.42+T,0,0,0,0,U,.06,U,C.ink)}if(this.ballX=_?re:999,this.drawZones(S,L,i,Q),_&&this.drawBall(re,Ae,Ue,me,a,c,i,Q,e,G),M)for(let U=R;U<fe.lanes;U++)Math.abs(dt(U)-re)>1&&this.b.ball.add(dt(U),1+Math.abs(Math.sin(Q*9+U))*.8,0,-i*2.6,0,0,2,2,2,C.white,Qn[(a+U)%7],1,2);_&&(Oi=Nc,this.drawLives(K,re,Ae,Q),Oi=jr),this.zones=S,this.drawLoose(p,d,i,Q),this.drawWalls(Y,i,Q),this.drawGuests(z,i,e),this.drawBars(u,i,Q),this.drawStrokes(f,i),this.drawGifts(m,i,Q),this.drawShards(e,me),Oi=Kv,this.drawScenery(i,r,Q),Xs=0,this.level<ms&&(Zo=20,this.drawCity(i,r,Q),Zo=0,Xs=0),this.drawStreaks(i),Z?this.drawParty(i,Q,e):this.drawHead(re,g,m,i,Q,e,E,v,P);for(const U in this.b)this.b[U].flush();this.renderer.render(this.scene,Le)}drawWalls(e,t,i){const s=this.b,r=fe.width/2;for(const o of e){const l=o.step-t,a=-l*xt;if(l>dn||a>14)continue;const h=Math.max(0,(l-28)/16)**2*46,c=dt(o.low-.5),u=Math.max(1,Math.round((dt(fe.lanes-.5)-c)/r)),f=(dt(fe.lanes-.5)-c)/u;if(o.gap){for(let m=0;m<u;m++){const g=c+(m+.5)*f;for(const _ of[-1,1])s.box.add(g,-.9,a+_*no*xt,0,0,0,f,1.9,1,(m+(_>0))%2?C.ink:C.yellow,C.ink,0,1);o.ahead&&s.box.add(g,.12,a+2*xt,0,0,0,f+.02,.1,1.8,C.yellow)}continue}for(let m=0;m<u;m++){const g=c+(m+.5)*f;s.box.add(g,h+1.3,a,h*.1,0,0,f,2.6,1.8,m%2?C.red:C.ink,C.ink,0,1),s.box.add(g,h+2.75,a,h*.1,0,0,f,.34,2.3,C.yellow),o.ahead&&h<1&&s.box.add(g,.12,a+2*xt,0,0,0,f+.02,.1,1.8,C.yellow)}}}drawGuests(e,t,i){const s=this.b,r=to()/2+1.5,o=this.u.uRoadX.value;for(const l of e){const a=l.step-t;if(a>dn||a<-1)continue;const h=Math.max(0,36-a)/4,c=ps(t/4),u=$t((Math.floor(h)+c*c*(3-2*c))/8,0,1),f=Math.max(0,1-Math.min(c,1-c)*9)*.2,m=10,g=l.x=o+l.side*r*(1-2*u),_=4*c*(1-c)*4.5;s.card.add(g,m*.38*(1-f)+_,-a*xt,0,0,l.side*Math.sin(c*6.28)*.22,m*(1+f)*l.side,m*(1-f),1,[Ur[l.cut],0,0])}for(const l of this.tossed)l.life-=i,l.vy-=30*i,l.a+=l.w*i,l.x+=l.vx*i,l.y+=l.vy*i,l.z+=l.vz*i,s.card.add(l.x,l.y,l.z,0,0,l.a,8,8,1,[Ur[l.cut],0,0]);this.tossed=this.tossed.filter(l=>l.life>0)}deckAt(e){return this.zones?.some(t=>t.high&&e>=t.on&&e<t.to)?Uc:0}drawZones(e,t,i,s){const r=this.b,o=fe.width,l=(1-ps(i/4))**2,a=(h,c,u)=>{for(let f=Math.max(h.on,Math.floor((i-3-h.on)/c)*c+h.on);f<h.to&&f<i+dn;f+=c)u(f,(i-f-c/2)*xt,i-f-c/2>-26?1:1-(f+c/2-i-26)/(dn-26))};for(const h of e){const c=Qn[h.ch],u=c.map((g,_)=>g*.3+C.paper[_]*.7),f=h.high?Uc:0;a(h,1,(g,_)=>h.lanes.forEach(p=>{const d=g-h.on+p&1,M=h.high?.5:.12;r.box.add(dt(p),f+(h.high?-M/2+.05:.08)+(d?l*.08:0),_,0,0,0,o-.12,M,xt-.12,d?c:u,C.ink)})),a(h,2,(g,_)=>{for(const p of[h.lanes[0]-.5,h.lanes.at(-1)+.5])r.box.add(dt(p),f+.3,_,0,0,0,.35,h.high?.8:.5,2*xt,C.ink),h.high&&(g-h.on)%4===0&&r.box.add(dt(p),f/2-.2,_,0,0,0,.7,f,.7,C.red,C.paper,1,1)});const m=(i-h.on)*xt;if(m>-dn*xt&&m<4){const g=dt((h.lanes[0]+h.lanes.at(-1))/2),_=h.lanes.length*o+3;r.arch.add(g,f,m,0,0,0,_,_*.95+l,7,c,C.paper,4,1)}}for(const h of t)a(h,.5,(c,u,f)=>h.lanes.forEach(m=>{const g=Math.round((c-h.on)*2)&1;g&&r.box.add(dt(m),.1,u-xt/4,0,0,0,o-.1,.14,xt,C.red,C.ink,0,1);for(const _ of[-.25,.25])r.pyramid.add(dt(m+_+(g?.1:-.1)),.95,u,0,Math.PI/4,0,1.25,1.9*Math.min(1,f+.2),1.25,g?C.ink:C.red,C.ink,0,1)}))}drawBall(e,t,i,s,r,o,l,a,h,c=!1){const u=this.b,f=this.squash,m=Qn[r],g=this.base,_=this.big=(this.big||3.3)+((c?2.5:3.3)-(this.big||3.3))*(1-Math.exp(-h*9)),p=_*1.5+f*.5,d=Math.PI/2-.42;if(t+=(_-2)/2,this.u.uBall.value.set(e,t,0),Oi=Nc,u.disc.add(e,t,-1.35,d,0,0,p*1.16,.1,p*1.16,C.ink,C.ink,0,10),u.disc.add(e,t,-1.15,d,0,0,p,.1,p,c?C.yellow:C.white,C.white,0,10),u.ball.add(e,t,0,-l*2.6,0,0,_,_,_,C.white,m,1,2),Oi=jr,this.wake+=h,o){const M=3.4+f+Math.sin(a*40)*.14;for(u.ring.add(e,.5+g,0,Math.PI/2,0,0,M,M,6,m,m,0,1);this.wake>.03;){this.wake-=.03;const E=Math.random()<.5?-1:1;this.shard(e+E*.9,.4+g,.3,E*(3+Math.random()*7),4+Math.random()*8,s*.35,.2+Math.random()*.35,.4,Math.random()<.3?C.ink:m,"box")}}else for(;this.wake>.012;)this.wake-=.012,this.shard(e,.08+g,.6,0,0,s,.2,.4,C.ink,"tape")}strip(e,t,i,s,r,o,l){if(t=Math.max(t,s-3.6),i=Math.min(i,s+dn),i<=t)return;const a=typeof e=="function",h=(f,m,g,_)=>{const p=_-g,d=(m-f)*xt;this.b.box.add((g+_)/2,o,(s-(f+m)/2)*xt,0,Math.atan2(-p,d),0,r*Ic(),.08,Math.hypot(p,d)+.06+Math.min(.5,Math.abs(p)*.3),l)};if(!a){const f=Math.ceil((i-t)*xt/9),m=(i-t)/f;for(let g=0;g<f;g++)h(t+g*m,t+(g+1)*m,dt(e),dt(e));return}let c=t,u=dt(e(c));for(;c<i-.001;){const f=Math.min(i,c+(c<s+14?.16:.4)),m=dt(e(f));h(c,f,u,m),c=f,u=m}}drawBars(e,t,i){const s=this.b,r=(1-ps(t/4))**2*.15;let o=!0;for(const l of e){const a=(t-l.step)*xt,h=l.gold?C.yellow:Qn[l.ch],c=l.step+l.len;if(c<t-4||l.step>t+dn)continue;const u=l.state==="missed",f=l.gold&&!u,m=l.pts?_=>Vn(l,_-l.step):l.lane;if(this.strip(m,l.step,c-.1,t,2.3,.05,u?h.map(_=>_*.2+.5):C.ink),this.strip(m,l.step+.035,c-.135,t,1.8,.21,u?C.paper:h.map((_,p)=>_*.45+C.paper[p]*.55)),l.state!=="ahead"||a>7)continue;if(o&&a>-50){o=!1;const _=$t(1+a/50,0,1),p=2.6-a*.06;s.ring.add(dt(l.lane),.3,0,Math.PI/2,0,0,p,p,2*_,h,h,0,1)}const g=1.3*Ic()+r+$t(-a/170,0,1);this.drawVoice(bt[l.ch].shape,dt(l.lane),.9+g*.2,a-.6,g,i*1.5+l.step*.6),f&&s.spike.add(dt(l.lane),3.6+r*4,a,0,i*4,0,1.3,1.9,1.3,C.yellow,C.yellow,0,1)}}drawStrokes(e,t){for(const i of e)this.strip(i.at,i.s0,Math.min(i.s1??t,t),t,i.stray?.7:1.8,.36+this.deckAt((i.s0+(i.s1??t))/2),Qn[i.ch])}drawLoose(e,t,i,s){const r=this.b;for(const o of e){const l=(i-o.step)*xt;!o.got&&l>-200&&l<8&&r.disc.add(dt(o.lane),.9+this.deckAt(o.step),l,Math.PI/2,0,s*5+o.step,o.jam?1.5:.95,.25,o.jam?1.5:.95,o.jam?C.ink:C.yellow,C.ink,0,1)}for(const o of t){const l=i-o.step,a=l*xt;l<-dn||a>12||this.drawVoice(bt[o.ch].shape,dt(o.lane),1.7+Math.abs(Math.sin(i*.785+o.lane))*.9,a,2.1,s*3+o.step)}}drawGifts(e,t,i){for(const s of e){const r=(t-s.from)/s.life;if(r<0||r>1)continue;const o=r*r,l=dt(s.lane)*(1-o)+this.head.x*o;this.drawVoice(bt[s.ch].shape,l,1.5+Math.sin(r*Math.PI)*16+o*5,(this.head.z+14)*r,1.6+r*4,i*16)}}drawHead(e,t,i,s,r,o,l=0,a=0,h=0){const c=this.head,u=10,f=z=>1-Math.exp(-o*z);c.mood+=(t-c.mood)*f(3.5),c.gulp*=Math.exp(-o*6);const m=Math.max(0,c.mood),g=Math.max(0,-c.mood),_=i.some(z=>{const K=(s-z.from)/z.life;return K>.6&&K<1});c.open+=(Math.max(_?1.3:0,g*(.4+.5*Math.abs(Math.sin(r*9))),$t(this.mouth*2,.04,.8))-c.open)*f(16),c.hit*=Math.exp(-o*9),c.grow=Math.min(1,c.grow+o*1.1);const p=c.grow<1?1+2.2*(c.grow-1)**3+1.2*(c.grow-1)**2:1;c.mess=p<1&&c.grow<.3?0:(c.mess||0)+($t(Math.max(l*1.05,g*.85),0,1)-(c.mess||0))*f(5),c.S=Math.max(.01,(2+g*.5-c.mess*.75+c.gulp*.06+Math.min(4,a)*.12-c.hit*.25)*p),c.x=Math.sin(r*.6)*(3+m*7)+g*Math.sin(r*41)*1.6+(c.side||1)*c.hit*7,c.z=-192+g*34+h*26-c.hit*14;const d=c.mess,M=3+d*7;this.u.uMess.value=d,this.u.uFacet.value.forEach((z,K)=>{const Z=1-(2*K+1)/15,Q=Math.sqrt(1-Z*Z),W=K*2.4+.35*Math.sin(K*5.1)+a*1.7+.4;z.set(Q*Math.cos(W),Z,Q*Math.sin(W)).divideScalar(.86+.13*Math.sin(K*2.4+a*5+r*.9))});const E=this._far||(this._far=Object.fromEntries(Object.entries(this.b).map(([z,K])=>[z,{add:(Z,Q,W,le,de,Ee,ke,We,J,...re)=>K.add(Z*c.S+c.x,Q*c.S,W*c.S+c.z,le,de,Ee,ke*c.S,We*c.S,J*c.S,...re)}]))),v=15+Math.sin(r*.5)*.6+m*Math.abs(Math.sin(r*4))*2.5,P=c.open,w=34+this.kick*2,D=[C.white,C.acid,C.teal,C.pink,C.orange][a%5].map((z,K)=>{const Z=z+((g>0?C.red[K]:C.yellow[K])-z)*Math.max(g,m)*.85;return Z+(1-Z)*Math.min(1,c.hit)});E[d>.12&&this.level<ms?"gem":"blob"].add(0,v,0,0,Math.sin(r*.3)*.3,m*Math.sin(r*2)*.12+(c.side||1)*c.hit*.3,w,w*1.15,w,D,C.white,0,3+u);const T=ps(r*.21)<.03?.12:1-g*.35;for(const z of[-1,1]){const K=z>0?$t((l-.45)*5,0,1):$t((l-.75)*5,0,1),Z=z*(7.5+d*3+K*5)+Math.sin(r*1.7+z)*3*K,Q=v+5.5+z*d*-4-K*5+Math.sin(r*1.3+z*2)*d*1.5,W=(z<0?10+d*3.5:8-d)*(1+m*.25),le=W*.4*(1-g*.3),de=17+M+(z<0?0:d*3);E.ball.add(Z,Q,de,0,0,0,W,W*T,6,C.paper,C.paper,0,1+u),E.ball.add(Z+$t((e-c.x)*.13,-1.8,1.8),Q-.8,de+2.6,0,0,0,le,le*T,3,z<0&&g<.4?C.ink:C.red,C.ink,0,1+u),z<0&&E.ring.add(Z,Q,de+1,0,0,0,W*1.3,W*1.3,6,d>.3?C.yellow:C.ink,C.ink,0,1+u),E.box.add(Z+z*d*2,Q+W*.62+m*3-g*1.2+this.high*8,de+2,0,0,z*(g*.75-m*.35),10+d*3,1.5+g*1.8,1,z<0?C.red:d>.3?C.blue:C.ink,C.ink,0,u)}const S=Math.sin(r*.9)*d*2,L=d*-5,G=v-11-d*3,Y=d*-.35+Math.sin(r*1.1)*d*.15;E.pyramid.add(S,v,19+M,-.25,Math.PI/4,d*.6,4.2+d*2,11+d*3,4.2,C.yellow,C.yellow,0,1+u),E.ball.add(L,G,17.5+M,0,0,Y,11+P*2+d*4,1+P*8,3,C.ink,C.ink,0,u),E.ring.add(L,G,18.5+M,0,0,Y,12+P*2+d*4,1.6+P*9,12,C.red,C.red,0,1+u),m>.15&&E.arch.add(0,v-9.5,19.5+M,0,0,Math.PI,19,16*m,10,C.red,C.red,0,1+u);for(let z=0;z<12;z++){const K=$t(d*13-z,0,1);if(!K)break;const Z=z*2.4+r*(.16+d*.2),Q=23+At(z,51)*9+d*5+c.hit*8,W=(4+At(z,52)*6)*K,le=Math.cos(Z)*Q,de=v+2+Math.sin(Z)*Q*.75,Ee=-6-At(z,53)*8,ke=[C.red,C.yellow,C.paper,C.blue,C.pink,C.teal][z%6],We=[C.paper,C.red,C.blue][z%3],J=r*.4+z;z%4===0?E.disc.add(le,de,Ee,Math.PI/2,0,J*.3,W*1.3,1,W*1.3,ke,We,3,1+u):z%4===1?E.box.add(le,de,Ee,.2,J*.5,J*.4,W,W*1.3,1,ke,ke,0,1+u):z%4===2?E.arch.add(le,de,Ee,0,0,J,W*1.6,W*1.6,9,ke,We,4,1+u):E.prism.add(le,de,Ee,Math.PI/2,J*.6,0,W*1.2,1,W*1.2,ke,ke,0,1+u)}for(let z=0;z<5;z++){const K=r*.35+z*1.257+(c.spin=(c.spin||0)+o*(m+g)*.25),Z=[C.red,C.yellow,C.blue,C.paper,C.ink][z],Q=Math.cos(K)*34,W=v+4+Math.sin(K*2)*6,le=Math.sin(K)*30-10;z%2?E.box.add(Q,W,le,r,r*.7,0,4,4,4,Z,C.paper,4,1+u):E.cone.add(Q,W,le,r,0,r*.6,4,6,4,Z,Z,0,1+u)}}drawVoice(e,t,i,s,r,o){const l=this.b,a=s>-90,h=Math.sin(o)*.3;switch(e){case"kick":l.box.add(t,i,s,0,h,0,1.15*r,1.15*r,1.9*r,C.red,C.red,0,1);break;case"tom":l.disc.add(t,i,s,0,0,0,1.3*r,.8*r,2*r,C.blue,C.blue,0,1),l.disc.add(t,i+.45*r,s,0,0,0,1.1*r,.12,1.7*r,C.paper,C.ink,3,1);break;case"snare":l.disc.add(t,i,s,Math.PI/2,0,0,1.5*r,.5,1.5*r,C.paper,C.ink,3,1);break;case"clap":for(const c of[-1,1])l.disc.add(t+c*(.35+Math.abs(h)),i,s,0,0,Math.PI/2+c*.3,1.3*r,.25,1.9*r,c<0?C.orange:C.ink,C.ink,0,1);break;case"snap":for(const c of[-1,1])l.prism.add(t+c*.35,i,s+c*.5,0,0,c*(.5+h),.5,1.6*r,1,c<0?C.pink:C.paper,C.ink,0,1);break;case"crunch":l.box.add(t,i,s,o*.6,o,0,1.2*r,1.2*r,1.2*r,C.paper,C.red,6,1);break;case"hat":l.pyramid.add(t,i,s,0,o*1.6,0,1.1*r,1.25*r,1.1*r,C.yellow,C.yellow,0,1);break;case"shaker":(a?l.ball:l.dot).add(t,i,s,0,o*2,0,1.2*r,1.2*r,1.2*r,C.green,C.paper,2,1);break;case"bass":l.disc.add(t,i,s,0,0,Math.PI/2+h*.5,1.05*r,1.6*r,1.6*r,C.ink,C.paper,1,1);break;case"bell":(a?l.ball:l.dot).add(t,i,s,0,0,0,1.15*r,1.15*r,1.7*r,C.blue,C.blue,0,1),(a?l.ring:l.loopLo).add(t,i,s,1.2,h,0,1.8*r,1.8*r,1.7,C.ink,C.ink,0,1);break;case"horn":l.cone.add(t,i,s,-Math.PI/2,0,0,1.5*r,2.4*r,1.5*r,C.orange,C.red,1,1);break;case"voice":(a?l.ring:l.loopLo).add(t,i,s,0,h,0,1.6*r,(1.1+Math.abs(h)*2)*r,5,C.pink,C.pink,0,1),l.dot.add(t,i,s,0,0,0,.6*r,.6*r,.6*r,C.paper,C.paper,0,1);break;case"zap":for(let c=-1;c<2;c++)l.box.add(t+(c%2?c*.28:0),i+c*.42*r,s,0,0,c?.7:-.7,.9*r,.28,1.2,C.teal,C.teal,0,1);break;case"marimba":for(let c=-1;c<2;c++)l.box.add(t+c*.48*r,i-.1,s,0,0,0,.36*r,(.9+(c+1)*.35)*r,1.6,C.wood,C.wood,0,1);break;case"wall":l.box.add(t,i,s,o,o*.7,0,1.5*r,1.9*r,1.5*r,C.red,C.paper,1,1);break;case"rings":[C.red,C.yellow,C.blue,C.pink].forEach((c,u)=>l.ring.add(t,i+1,s,o*.3+u*.8,o*.2+u,0,(1.5+u*.5)*r,(1.5+u*.5)*r,5,c,c,0,1));break;case"chord":l.arch.add(t,i-.6,s,0,0,0,1.9*r,2.1*r,4,C.violet,C.paper,4,1),l.arch.add(t,i-.6,s,0,0,0,1.1*r,1.2*r,4,C.yellow,C.yellow,0,1);break}}drawStreaks(e){const t=this.b,i=.8,s=Math.floor((e-5)/i);for(let r=s;r<s+44;r++){if(At(r,17)>.25+this.wow*.9)continue;const o=At(r,11)<.5?-1:1,l=(e-r*i)*xt,a=o*(14+At(r,12)*30),h=-5+At(r,13)*30,c=12+At(r,14)*34,u=.12+At(r,15)*.3,f=[C.paper,C.ink,C.red,C.yellow,C.blue][At(r,16)*5|0];for(let m=0;m<3;m++)t.box.add(a,h,l-m*c/3,0,0,0,u,u,c/3+.1,f)}}drawScenery(e,t,i){const s=this.b,r=8,o=Math.floor((e-2)/r);for(let l=o;l<o+7;l++)for(const a of[-1,1]){const h=l*2+(a>0?1:0),c=(e-l*r)*xt,u=$t((.3+this.wow*1.1-At(h,98))*6,0,1);if(c>26||c<-dn*xt||!u)continue;Xs=(1-u)*34;const f=a*(17+At(h,1)*9),m=(t[3+Math.floor(At(h,2)*70)]/255)**2,g=[C.red,C.yellow,C.blue,C.ink][At(h,3)*4|0],_=[C.paper,C.ink,C.red,C.yellow][At(h,4)*4|0];switch(At(h,5)*7|0){case 0:{const p=3+m*7;s.disc.add(f,-5+p/2,c,0,0,0,2,p,2,C.paper,C.ink,1,1),s.ball.add(f,-5+p+1.5,c,0,i,0,3,3,3,g,C.paper,2,1),s.cone.add(f,-5+p+4,c,0,0,0,2.2,2.6,2.2,_,_,0,1);break}case 1:s.arch.add(f,-4,c,0,a*.7,0,10,10+m*7,12,g,C.paper,4,1),s.arch.add(f,-4,c,0,a*.7,0,6.5,6.5+m*5,12,C.paper,C.paper,0,1);break;case 2:s.disc.add(f,4+m*2,c,Math.PI/2+.2,0,a*(.5+Math.sin(i*.7+h)*.2),6+m*3,.4,6+m*3,g,C.paper,3,1),s.box.add(f,0,c-.6,0,0,a*.5,.25,19,.25,C.ink);break;case 3:for(let p=0;p<6;p++){const d=1+p*1.1+(t[4+p*9]/255)**2*5;s.box.add(f+a*p*1.2,-5+d/2,c,0,0,0,1.2,d,3,p%2?C.paper:g,g)}break;case 4:s.box.add(f,-3.5,c,0,.5,0,4,4,4,C.paper,g,6,0),s.ball.add(f,1+m*3,c,0,0,0,4.4,4.4,4.4,g,g,0,2);break;case 5:for(let p=0;p<3;p++){const d=3.2-p*.8+m;s.box.add(f+Math.sin(i*.4+p*2)*1.5,1+p*4,c-p*2,i*.3+p,i*.4+h,0,d,d,d,C.paper,[g,C.red,C.blue][p],6,0)}break;default:for(let p=0;p<5;p++){const d=(p-2)*.42+Math.sin(i*.5+h)*.2;s.prism.add(f+Math.sin(d)*4,-1+Math.cos(d)*4,c-p*.1,0,0,-d,.9,5+m*5,.9,[C.red,C.yellow,C.ink,C.blue,C.paper][p],C.paper,0,1)}}}}drawCity(e,t,i){const s=h=>{const c=$t((this.wow*1.25-At(h,99))*5,0,1);return Xs=(1-c)**2*170,c>0},r=this.b,o=4,l=Math.floor((e-3)/o),a=[C.red,C.yellow,C.blue,C.paper,C.ink,C.teal,C.pink];for(let h=l;h<l+13;h++){const c=h*o-e,u=-c*xt,f=1-$t((c-34)/10,0,1)**2,m=((h*o>>6)%5+5)%5;if(!(c>dn||c<-5)){if(m===1&&h%2===0&&s(h+7e3)){const g=a[At(h,70)*3|0],_=Math.sin(i*.4+h)*.05;[[158,g],[138,C.paper],[120,C.yellow]].forEach(([p,d],M)=>r.arch.add(0,-16,u-M*3,0,0,_,p,p*1.4*f,60,d,M?d:C.blue,M?0:4,0))}m===2&&h%3===0&&s(h+9e3)&&r.box.add(0,92,u,0,0,(At(h,71)-.5)*1.2,260,1.6,1.6,C.ink);for(const g of[-1,1]){const _=h*2+(g>0?1:0);if(!s(_))continue;const p=v=>At(_,v),d=a[p(80)*7|0],M=a[p(81)*5+1|0],E=(t[3+(p(82)*50|0)]/255)**2;if(m===0)for(let v=0;v<2;v++){const P=g*(56+v*48+At(_,83+v)*16),w=15+At(_,85+v)*12,R=(46+At(_,87+v)*62+v*30)*f,D=16+At(_,89+v)*8,T=-40,S=a[At(_,91+v)*5|0];r.box.add(P,T+R*.3,u,0,0,0,w,R*.6,D,C.paper,S,[6,1,6,0][At(_,93+v)*4|0]),r.box.add(P,T+R*.75,u,0,0,0,w*.72,R*.3,D*.72,S,C.paper,v?1:0),r.box.add(P-g*w*.36,T+R*.45,u+D*.4,0,0,0,w*.3,R*.9,D*.3,d,d);const L=T+R*.9+1,G=w*.7;_%3===0?r.ball.add(P,L+G/2+E*8,u,0,0,0,G,G,G,M,M,0,2):_%3===1?r.pyramid.add(P,L+G*.6,u,0,Math.PI/4,0,G,G*1.4,G,M,M,0,1):r.disc.add(P,L+G*.6,u,Math.PI/2,0,i*.3+_,G*1.5,2,G*1.5,M,C.ink,3,1)}else if(m===1){const v=34+p(94)*30;r.arch.add(g*(104+p(95)*20),-22,u,0,g*.5,0,v*1.3,v*2*f,50,d,C.paper,4,0),r.disc.add(g*(92+p(96)*30),34*f+p(97)*24-10,u-10,Math.PI/2,0,i*.2*g+_,v*.55,2,v*.55,M,C.ink,4,0)}else if(m===2){const v=(22+p(94)*34)*f,P=g*(64+p(95)*44),w=4+p(96)*56+Math.sin(i*.5+_)*4;_%3?(r.disc.add(P,w,u,Math.PI/2,0,g*.35+i*.1,v,2,v,d,M,3,0),r.disc.add(P+v*.3,w+v*.34,u+3,Math.PI/2,0,0,v*.42,2,v*.42,C.ink,M,0,0)):(r.ball.add(P,w,u,0,i*.2,0,v,v,v,d,C.paper,0,2),r.ring.add(P,w,u,1.2,g*.4,0,v*1.7,v*1.7,v*.7,C.ink,C.ink,0,1)),r.box.add(g*(56+p(97)*24),20,u-8,0,0,g*(.3+p(98)*.7),1.4,90*f,1.4,_%2?C.ink:M)}else if(m===3){const v=42+p(94)*22,P=g*(54+p(95)*20),w=["eye","lips","hand","da","man","legs","clock","apple","gramophone","fish"],R=w[_*7%w.length],D=Math.sin(i*1.3+_)*.07;r.box.add(P,-46+20*f,u-2,0,0,0,v*.7,40,10,d,C.paper,_%2?1:0),r.card.add(P,(-6+v*.42)*f-30*(1-f),u,0,0,D,v*(R==="hand"?g:1),v,1,[Ur[R],0,0]),r.box.add(g*(96+p(96)*20),0,u,0,0,0,22,100*f,18,M,C.paper,1)}else{const v=g*(52+p(94)*12),P=(62+p(95)*40)*f,w=9+p(96)*5;if(_%4<3&&(r.disc.add(v,-36+P/2,u,0,0,0,w,P,w,C.paper,_%2?C.ink:d,_%2?2:1,0),r.box.add(v,-36+P+1.5,u,0,0,0,w*1.5,3,w*1.5,d),r.ball.add(v,-36+P+3+w*.6+E*10,u,0,0,0,w*1.2,w*1.2,w*1.2,M,M,0,2)),_%3===0)for(let R=0;R<7;R++){const D=(26+R*13)*f;r.box.add(g*(68+R*9),-40+D/2,u,0,0,0,9,D,22,R%2?C.paper:M,M)}}}}}}drawShards(e,t){const i=this.b;for(const s of this.flying)s.life-=e,s.vy-=34*e,s.a+=s.w*e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,s.y<.6&&s.vy<0&&Math.abs(s.x)<to()/2&&(s.y=.6,s.vy*=-.55,s.vx*=1.2),this.drawVoice(bt[s.ch].shape,s.x,s.y,s.z,s.p*Math.min(1,s.life*3),s.a);this.flying=this.flying.filter(s=>s.life>0);for(const s of this.shards){if(s.life<=0)continue;s.life-=e,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;const r=$t(s.life/s.max,0,1);if(s.shape==="ring"){const h=s.size*(1+(1-r)*1.9);i.ring.add(s.x,s.y,s.z,Math.PI/2,0,0,h,h,1.5*r,s.color);continue}if(s.shape==="tape"){i.box.add(s.x,s.y,s.z,0,0,0,s.size*r+.1,.1,.5,s.color,s.colorB);continue}s.vy&&(s.vy-=16*e),s.a+=s.w*e,s.b+=s.w*.6*e;const o=s.z>-14&&s.z<12&&Math.abs(s.x-this.ballX)<4.5?.45:1,l=s.size*Math.min(1,r*2)*o,a=s.shape==="disc"||s.shape==="prism";i[s.shape].add(s.x,s.y,s.z,s.a,s.b,0,l,a?l*.16:l,l,s.color,s.colorB,s.pat,1)}}}const Ft=32,Nr=2,sn=64,Zr=[[.12,100,"perfect"],[.2,70,"good"],[.28,40,"ok"]],Bc=Zr.at(-1)[0],Ui=[[0,1,0],[4,2,2],[10,4,4],[20,8,7]],io=["paper","furnace","cobalt","lurid"],zc=[7500,14e3,18e3],us=[2200,6e3,12e3,21e3,34e3,52e3],nx=["","warming up","on fire","unstoppable"],ix=4.2,sx=6.5,rx=4.6,Vc=.1,ax=4,ox=7,lx=10,Gc=[0,.13,.24,.36,.5],Hc=["flamingo","teapot","flamingo","fish","man","flamingo","gramophone","legs"],Fr=3,so=1,kr=5,fs=2,Or=5,Wc=.08,cx=8,Xc=64,qc=(n,e)=>[...n.join("")].flatMap((t,i,s)=>{if(!/[1-9]/.test(t))return[];let r=1;for(;s[i+r]==="-";)r++;return[{s:i,lane:t-1,len:r,gold:e}]}),hx=n=>n.parts.map(e=>({ch:bt.findIndex(t=>t.key===e.key),lanes:e.lanes,notes:[...qc(e.bars,!1),...qc(e.gold,!0)].sort((t,i)=>t.s-i.s)})),Yc=["qwertyuiop","asdfghjkl","zxcvbnm","1234567890"],$c=/ShiftRight|Semicolon|Quote|Comma|Period|Slash|Bracket|Minus|Equal|Backslash/,ux=[0,4,2],jc={eaten:"he ate you",wall:"you hit the wall",hole:"you fell in",edge:"you fell off",spikes:"you landed on the spikes"};function fx({audio:n,world:e,$:t,toast:i,later:s,chips:r,showStars:o,finish:l}){let a=null;const h=()=>a.still??(n.heardTime()-n.t0)/n.stepDur,c=()=>Math.max(Ui[a.tier][1],u(a.v)?4:1),u=x=>a.drop&&x>=a.drop.from-.6&&x<a.drop.to-.4,f=x=>a.drop&&x<a.drop.from&&x>=a.drop.from-4,m=x=>tf(x,Math.floor(a?.v??0)),g=(x,I,V={})=>n.fm(x,m(I),{rev:.3,dly:.2,dest:n.fx,...V}),_=x=>!!a.fin&&x>=a.fin.hit-.4&&x<a.fin.to,p=x=>a.grow&&x<a.grow.from-3?1:0,d=x=>a.parts.find(I=>x<I.to-.6)||a.parts.at(-1),M=new Set((localStorage.getItem("lanesong.learned")||"").split(" ")),E=x=>{M.has(x)||(M.add(x),localStorage.setItem("lanesong.learned",[...M].join(" ").trim()))},v=()=>{M.clear(),localStorage.removeItem("lanesong.learned")};function P(){if(a.lesson||a.drop||a.fin||a.jump)return;const x=a.v,I=G(),V=H=>H===I[0]?"left":H===I.at(-1)?"right":"",k=x<a.parts[0].to&&a.notes.find(H=>H.state==="ahead"&&!H.gold&&H.step-.5<=x&&V(H.lane)&&!M.has(V(H.lane)));if(k)return w(V(k.lane),Mn("your <b>letter keys</b> are the road, left to right","the <b>pads</b> are the road, left to right"),Mn(`press one on the ${V(k.lane)}`,`tap the ${V(k.lane)} one`),[k.lane]);const $=!M.has("jump")&&a.walls.find(H=>H.state==="ahead"&&x>=H.step-2);if($)return w("jump",`<b>${$.gap?"a hole":"a wall"}</b>! touch it and you are dead`,Mn("press space to jump","tap the jump pad"),[]);const ae=!M.has("spikes")&&a.blocks.find(H=>x>=H.on-1.6&&x<H.on-.5);if(ae)return w("spikes","the red paths have <b>spikes</b>",Mn("press a key away from them","tap a pad away from them"),I.filter(H=>!ae.lanes.includes(H)));a.ready&&!M.has("star")&&!a.walls.some(H=>H.state==="ahead"&&H.step-x<9)&&w("star","the bar is full: you can be the <b>star</b>",Mn("press space","tap the jump pad"),[])}function w(x,I,V,k){J(),Tn.on&&(t("toast").className=t("verdict").className=""),a.lesson={id:x,lanes:k},a.still=a.v,n.ctx.suspend();const $=ae=>k.includes(W("",ae));Yr(k.length?k.map(ae=>G().indexOf(ae)):"jump"),t("lesson").innerHTML=`<div><p>${I}</p><h3>${V}</h3></div><div class="keys">${Yc.slice(0,3).map(ae=>`<div>${[...ae].map(H=>`<i class="${$(H)?"on":""}">${H}</i>`).join("")}</div>`).join("")}<div><i class="space ${k.length?"":"on"}">space</i></div></div>`,t("lesson").className="show"}async function R(x,I){const V=a.lesson,k=a;if(V.code)return;const $=W(x.code,I,x.at);if(!(V.lanes.length?V.lanes.includes($):x.code==="Space"||x.code==="Enter"))return t("lesson").animate([{transform:"translateX(-50%)"},{transform:"translateX(-53%)"},{transform:"translateX(-47%)"},{transform:"translateX(-50%)"}],{duration:160});V.code=x.code,Yr(null),t("lesson").className="",await n.ctx.resume(),!(a!==k||a.lesson!==V)&&(E(V.id),a.lesson=null,ke(x,I),a.still=void 0,V.up&&We(V.code))}const D=x=>new Map([...x].map(([I,V])=>[I,new Map([...V].map(([k,$])=>[k,{...$}]))]));function T(x){const I=a.parts.indexOf(x);I&&(a.save={i:I,lanes:fe.lanes,takes:D(a.takes),score:a.score,stats:{...a.stats},heads:a.heads,hurt:a.hurt,charge:a.charge,paint:a.paint.slice()})}function S(x){const I=a.parts[x.i],V=a.base=I.from;for(const k of a.parts.slice(0,x.i+1))k.lanes>fe.lanes&&Ee(k);Object.assign(a,{save:x,takes:D(x.takes),score:x.score,shown:x.score,stats:{...x.stats},heads:x.heads,hurt:x.hurt,charge:Math.min(.9,x.charge)});for(const k of a.takes.values())for(const $ of k.values())$.lane+=fe.lanes-x.lanes;for(const k of["notes","coins","walls","zones","blocks"])a[k]=a[k].filter($=>$.on>=V);a.guests=a.guests.filter(k=>k.step>V+4),n.t0-=V*n.stepDur,a.v=a.show=V-16,a.sched=V-17,a.ch=I.ch,a.lane=a.x=Math.floor(fe.lanes/2),le()}function L(x,I){a=x;const V=fe.song=Ei[a.route.smash],k=hx(V);Object.assign(a,{song:V,PARTS:k,life:Or,run:0,dead:null,fin:null,party:0,L:Ft,show:a.v,freeze:0,notes:[],coins:[],crowd:[],takes:new Map,parts:[],walls:[],guests:[],jump:null,lean:{n:0,dir:0,at:0},base:0,save:null,drop:null,charge:0,ready:!1,streak:0,tier:0,walk:0,spare:1,low:0,score:0,shown:0,heads:0,hurt:0,tease:0,rush:0,flowing:!0,riff:0,own:-99,ownLane:-1,riffs:0,zones:[],blocks:[],jams:0,taps:new Set,bpm:a.route.bpm,last:0,stats:{perfect:0,hits:0,riffs:0,best:0,drops:0,top:1,coins:0,walls:0},ch:k[0].ch,grow:null,x:1,lane:1}),V.sections.length=0,fe.drums=[...ux],le();let $=0;for(const pe of k){a.parts.push({ch:pe.ch,lanes:pe.lanes,from:$,to:$+Ft*Nr});const Ve=[];for(let je=0;je<Nr;je++)for(const mt of pe.notes)Ve.push({...mt,lane:mt.lane-(pe.lanes-fe.lanes),ch:pe.ch,on:$+je*Ft+mt.s,state:mt.gold?"hidden":"ahead"});a.notes.push(...Ve);const ot=Ve.filter(je=>!je.gold);ot.forEach((je,mt)=>{const b=ot[mt+1]?.on??$+Ft*Nr;for(let F=je.on+1;F<Math.min(b,je.on+Math.max(4,je.len));F++)a.coins.push({on:F,lane:je.lane})}),$+=Ft*Nr}const ae=a.level=Math.max(0,Object.keys(Ei).indexOf(V.id));a.wow=Gc[ae],a.parts.forEach((pe,Ve)=>{const ot=N=>Ve>0&&(Ve+N)%2===1,je=pe.lanes-fe.lanes,mt=pe.lanes;if(!Ve){a.walls.push({on:pe.from+Ft+30,gap:!1,state:"ahead"});return}a.walls.push({on:pe.from+30,gap:ot(1),state:"ahead"},{on:pe.from+Ft+14,gap:ot(0),state:"ahead"});const b=ae>1||Ve%2===0,F=b?mt:mt-1,O=b||Ve%4===1?0:1,q={on:pe.from+Ft+16,to:pe.from+Ft*2,ch:pe.ch,high:b,lanes:[...Array(F).keys()].map(N=>N+O-je),mine:new Map};a.zones.push(q);for(let N=q.on;N<q.to-1;N++)if(N%4!==3){const ce=[0,1,2,1,0,2][(N+Ve)%6]*(F-1)/2;a.coins.push({on:N,lane:q.lanes[Math.round(ce)],jam:!0})}if(Ve>(ae?0:1)){const N=mt>4?2:1;a.blocks.push({left:Ve%2===1,on:pe.from+Ft+2,to:pe.from+Ft+11,lanes:[...Array(N).keys()].map(ce=>(Ve%2?ce:mt-1-ce)-je)})}});for(let pe=24+(4-ae)*40,Ve=0;pe<$+5*sn;pe+=32-ae*3,Ve++)a.guests.push({step:pe,side:Ve%2?1:-1,cut:Hc[Ve%Hc.length]});const H=pe=>a.zones.some(Ve=>pe>=Ve.on&&pe<Ve.to),ze=pe=>a.blocks.find(Ve=>pe.on>=Ve.on&&pe.on<Ve.to&&Ve.lanes.includes(pe.lane));a.notes=a.notes.filter(pe=>!H(pe.on)),a.coins=a.coins.filter(pe=>pe.jam||!H(pe.on));for(const pe of[...a.notes,...a.coins]){const Ve=ze(pe);if(Ve)for(;Ve.lanes.includes(pe.lane);)pe.lane+=Ve.left?1:-1}const Qe=pe=>a.walls.some(Ve=>pe>=Ve.on-2&&pe<Ve.on+2);a.notes=a.notes.filter(pe=>!Qe(pe.on)),a.coins=a.coins.filter(pe=>!Qe(pe.on));for(const pe of a.notes)for(const Ve of a.walls)pe.on<Ve.on&&pe.on+pe.len>Ve.on-2&&(pe.len=Ve.on-2-pe.on);a.end=$;for(const pe of[...a.notes,...a.coins,...a.walls])pe.step=n.swung(pe.on);r(k.map(pe=>pe.ch)),I&&S(I),t("lesson").className="",Yr(null),t("dropbar").className="",t("encore").className="",t("hud").classList.remove("party"),i(V.says,1500),e.setRide(new ml(ae*7+3,ae>1)),e.setRoom("paper",!0),e.setWow(a.wow),at(!0)}const G=()=>[...Array(fe.lanes).keys()].slice(p(a.v)),Y=(x,I)=>x.reduce((V,k)=>Math.abs(k-I)<Math.abs(V-I)?k:V),z=x=>a.blocks.find(I=>x>I.on-.5&&x<I.to-.5)?.lanes||[],K=(x,I)=>{const V=z(x);return Y(G().filter(k=>!V.includes(k)),I)},Z=x=>a.zones.find(I=>x>I.on-.6&&x<I.to-.4),Q=x=>Yc.find(I=>x&&I.includes(x));function W(x,I,V){const k=G(),$=Q(I);return V!==void 0?k[Math.floor(V*k.length)]:$?k[Math.floor(($.indexOf(I)+.5)/$.length*k.length)]:x==="ArrowLeft"||x==="ArrowRight"?Y(k,a.lane+(x==="ArrowLeft"?-1:1)):x==="ArrowUp"||x==="ArrowDown"?Y(k,a.lane):$c.test(x)?k.at(-1):x==="ShiftLeft"||x==="Backquote"||x==="IntlBackslash"?k[0]:null}const le=()=>e.printKeys(Array(fe.lanes).fill(""),!1);function de(x,I){const V=h(),k=a.lean;return a.dead||a.over||a.fin||u(V)||V<a.base?!1:((k.dir!==x||V-k.at>8)&&(k.n=0),Object.assign(k,{dir:x,at:V,n:k.n+I}),k.n>=ax?(ne("edge"),!0):(k.n>=2&&i("careful, the edge!",900,"lose"),!1))}function Ee(x){Ju({drum:a.song.low[fe.grown],tones:{}}),a.grow=x,a.x++,a.lane++;for(const I of[...a.notes,...a.coins,...a.crowd,...a.gifts])I.lane++;for(const I of[...a.zones,...a.blocks])I.lanes=I.lanes.map(V=>V+1);for(const I of a.zones)for(const V of I.mine.values())V.lane++;for(const I of a.takes.values())for(const V of I.values())V.lane++;for(const I of new Set([...a.strokes,...a.paint.map(V=>V.stroke)])){I.at++;for(const V of I.trail)V[1]++}e.widen()}function ke(x,I){if(a.lesson)return R(x,I);if(x.code==="Space"||x.code==="Enter")return me();const V=W(x.code,I||(x.code.startsWith("Digit")?x.code[5]:""),x.at);if(V==null)return;if(x.at!==void 0)return re(x.code,V);const k=G(),$=x.code==="ArrowLeft"?-1:x.code==="ArrowRight"?1:Q(I)?0:$c.test(x.code)?1:-1;$&&!/Up|Down/.test(x.code)&&a.lane===($<0?k[0]:k.at(-1))&&de($,2)||re(x.code,V)}function We(x){a?.lesson?.code===x&&(a.lesson.up=!0),a?.held?.code===x&&J()}function J(){const x=a?.held;x&&(a.held=null,x.voice.stop(Math.max(n.now,x.t+n.stepDur*.7)),x.stroke.s1??=a.v,x.take&&(x.take.len=Math.max(1,Math.min(8,Math.round(a.v-x.S)))))}function re(x,I){const V=h();if(a.over||a.dead||a.fin&&V<a.fin.hit-.4&&V>=a.fin.from-.4)return;if(J(),a.hop=1,_(V))return Oe(x,I,V);if(u(V))return Et(x,I,V);const k=O=>Math.abs(O.step-V)*n.stepDur+Math.abs(O.lane-I)*.05,$=a.notes.filter(O=>O.state==="ahead"&&Math.abs(O.step-V)*n.stepDur<Bc).sort((O,q)=>k(O)-k(q))[0];if(!$)return Ae(x,I,V);a.lean.n=0;const ae=Math.abs($.lane-I)<=1,H=a.lane=ae?$.lane:K(V,I),ze=$.on,Qe=Math.max(n.now+.003,n.stepTime(ze)),pe=ht($.ch);a.ch=$.ch;const Ve=$.rung&&ae?gl:Qt(n,a.ch,H,Qe,ze);a.held={code:x,voice:Ve,stroke:qe(H,a.ch,V,!1,pe),t:Qe,S:ze,note:$,take:nt(ze,H)};const ot=Math.abs(V-$.step)*n.stepDur,je=Zr.findIndex(([O])=>ot<O),[,mt,b]=Zr[je];$.state="hit",a.flowing=!0,a.run=0,ae&&!$.gold&&E($.lane===G()[0]?"left":$.lane===G().at(-1)?"right":"middle"),a.stats.hits++,je||a.stats.perfect++,je<2&&(Fe(),a.life=Math.min(Or,a.life+Wc));const F=Re(mt+(ae?50:0)+($.gold?100:0),je?.6:1);e.strike(H,a.ch,[1,.7,.3][je]),e.smash($.lane,$.step-a.v,$.gold?null:a.ch,je?.5:1),je||(tt(Qe),a.freeze=.03),ie($.lane,a.ch,ze,F),pt(`${$.gold?"gold":ae?b:"your way"}  +${F}`,je?"":"good",1+a.tier*.12)}function Ae(x,I,V){if(z(V).includes(I)&&Ue(V)<1.5)return a.lane=I,ne("spikes");const k=G(),$=I===k[0]?-1:I===k.at(-1)?1:0;if(!x.startsWith("Key")||a.lane!==I)a.lane!==I&&(a.lean.n=0);else if($&&!Z(V)&&!ht(d(V).ch)&&de($,1))return;const ae=a.lane=I,H=Z(V),ze=n.nearest(V),Qe=Math.max(n.now+.003,n.stepTime(ze));a.ch=H?H.ch:d(V).ch;const pe=ht(a.ch),Ve=ze>a.own,ot=ae!==a.ownLane,je=!!H&&H.lanes.includes(ae);n.level=H?1:.8;const mt=Qt(n,a.ch,ae,Qe,ze);if(n.level=1,a.held={code:x,voice:mt,stroke:qe(ae,a.ch,V,!je,pe),t:Qe,S:ze,note:null,take:null,home:je},e.strike(ae,a.ch,je?.8:.25),V<a.base-.5||!Ve)return;H?H.mine.set(ze%Ft,a.held.take={lane:ae,len:1}):a.jams<lx&&(a.jams++,a.held.take=nt(ze,ae)),a.riff=ze-a.own>6?1:ot?a.riff+1:a.riff,a.own=ze,a.ownLane=ae,a.riffs++;const b=Re((je?45:20)+5*Math.min(8,a.riff),je?.5:.3);(je||a.riff%4===0)&&ie(ae,a.ch,ze,b),ot&&a.riff%4===0&&(Fe(),a.stats.riffs++,a.life=Math.min(Or,a.life+Wc*2),tt(Qe),pt(`riff ${a.riff}  +${b}`,"good",1.1+Math.min(.7,a.riff*.04)),e.smash(ae,1,null,.6))}function me(){const x=h(),I=a.jump;if(a.fin&&x>=a.fin.from-1.5&&x<a.fin.hit-.8)return ue(!0);if(a.over||a.dead||x<a.base-14||I&&(I.drop||I.wall||x-I.at<1.2))return;J();const V=Ue(a.show),k=a.ready&&!a.drop?xe():0,$=a.walls.find(H=>H.state==="ahead"&&H.step>x-Vc/n.stepDur&&H.step-x<rx),ae=k||($?$.on+2:Math.ceil((x+2.6)/2)*2);$&&E("jump"),k&&E("star"),a.jump={at:x,h:V,to:ae,wall:$,drop:!!k,top:k?sx:ix};for(const H of a.walls)H.state==="ahead"&&(H===$||k&&H.on<k)&&(H.state="over",a.stats.walls++);jt(n,n.now+.003,"bandpass",900,1.4,.3,.22,{attack:.05,rev:.2}),[3,5,7].forEach((H,ze)=>g(n.now+.003+ze*.035,H,{ratio:2,index:1.5,decay:.12,vol:.06,dly:.2})),e.leap(a.lane)}function Ue(x){const I=a.jump,V=Le(x);if(a.dead){const $=n.now-a.dead.t;return a.dead.falls?a.dead.h-55*$*$:a.dead.h}if(!I)return V;const k=Math.max(0,Math.min(1,(x-I.at)/(I.to-I.at)));return I.h*(1-k)**2+Le(I.to)*k*k+I.top*4*k*(1-k)}function Le(x){const I=a.zones.find(k=>k.high&&x>k.on-1&&x<k.to+1.5),V=k=>(k=Math.max(0,Math.min(1,k)),k*k*(3-2*k));return I?ox*V(x-I.on+1)*(1-V((x-I.to)/1.5)):0}function $e(){const x=a.jump;if(a.jump=null,a.fin){e.shake=Math.max(e.shake,.5);return}if(!x.drop&&z(a.v).includes(a.lane))return ne("spikes");if(e.strike(a.lane,a.ch,1),x.drop)return;if(e.shake=Math.max(e.shake,.6),u(a.v)){const k=a.crowd.filter($=>!$.hit&&$.step>a.v-1.5&&$.step<a.v+4);for(const $ of k)$.hit=!0,e.smash($.lane,$.step-a.v,$.ch,.7),ie($.lane,$.ch,x.to,0);if(k.length){const $=Re(k.length*45);ie(a.lane,a.ch,x.to,$),pt(`+${$}`,"good",1.6)}}if(!x.wall)return;const I=Math.abs(x.at-(x.wall.on-2))*n.stepDur<Zr[1][0];Fe();const V=Re(I?200:140);I&&tt(n.now+.003),ie(a.lane,a.ch,x.to,V),pt(`${I?"perfect jump":"over it"}  +${V}`,I?"":"good",1.25)}function Mt(x){x.state=x.gap?"over":"broken",x.gap||e.crash(a.lane,x.step-a.v,Je(x.on)),ne(x.gap?"hole":"wall")}const Je=x=>a.grow?1-Math.max(0,Math.min(1,(x-a.grow.from+5)/4)):0;function Et(x,I,V){const k=Math.ceil(V-.35),$=Math.max(n.now+.003,n.stepTime(k));a.ch=a.drop.ch,a.held={code:x,t:$,S:k,note:null,voice:Qt(n,a.ch,I,$,k),stroke:qe(I,a.ch,V,!1,!1),wild:!0},U(I,k,V)}function U(x,I,V){const k=I*10+x;if(a.lane=x,a.taps.has(k))return;a.taps.add(k);const $=a.crowd.filter(H=>!H.hit&&H.step>V-1.5&&H.step<V+3&&Math.abs(H.lane-x)<=1);for(const H of $)H.hit=!0,e.smash(H.lane,H.step-a.v,H.ch,1),ie(H.lane,H.ch,I,0);e.strike(x,a.ch,1);const ae=Re(15+$.length*45);ie(x,a.ch,I,ae),$.length&&(a.freeze=Math.max(a.freeze,.012),pt(`+${ae}`,"good",1.3+$.length*.15))}function Tt(x,I,V){const k=a.held;if(!k||x<k.S+3||!(k.wild||k.solo))return;k.run||(k.run=!0,k.voice.stop(V));const $=G(),ae=$.length,H=(x-k.S)%(2*ae-2),ze=$[H<ae?H:2*ae-2-H];Qt(n,a.ch,ze,V,x).stop(I+.85*n.stepDur),s(I,()=>{a.held===k&&(k.wild&&u(a.v)?U(ze,x,a.v):(a.lane=ze,e.strike(ze,a.ch,.8)))})}function qe(x,I,V,k,$){const ae=[[a.v,x]],H={s0:a.v,s1:$?a.v+.8:null,ch:I,stray:k,at:x,trail:ae};return a.strokes.push(H),u(V)||a.paint.push({ch:I,trail:ae,stroke:H,base:Math.floor((V+1)/Ft)*Ft}),H}function nt(x,I){const V=(x%Ft+Ft)%Ft,k={lane:I,len:1};return a.takes.has(a.ch)||a.takes.set(a.ch,new Map),a.takes.get(a.ch).set(V,k),k}function Re(x,I=1){if(a.dead||a.fin&&a.v>=a.fin.hit-.4)return 0;const V=Math.round(x*c());return a.score+=V,!a.drop&&!a.over&&!a.fin&&(a.charge=Math.min(1,a.charge+I*x/zc[Math.min(a.stats.drops,zc.length-1)]),a.charge>=1&&!a.ready&&(a.ready=!0,i(Mn("space: be the star","jump: be the star"),2600,"good"),Xe())),V}const vt=()=>io[Math.min(a.tier,Math.floor((a.wow+.05)*3.3))];function Fe(){a.streak++,a.streak%6===0&&(a.spare=1),a.stats.best=Math.max(a.stats.best,a.streak),Ui[a.tier+1]&&a.streak>=Ui[a.tier+1][0]&&(a.tier++,a.stats.top=Math.max(a.stats.top,Ui[a.tier][1]),i(`${nx[a.tier]}  x${Ui[a.tier][1]}`,1100,"good"),Xe(),e.celebrate(),e.shake=Math.max(e.shake,.5),a.drop||e.setRoom(vt()),He(t("mult")))}function A(x){x.state="missed",a.flowing=!1,e.drop(x.lane,x.ch),!(x.on-a.own<4)&&(y()||j(a.song.bite*(1+.25*Math.min(4,a.run++))))}function y(){if(a.tease=1,a.spare)return a.spare=0,!0;a.tier&&(a.tier--,a.drop||e.setRoom(vt())),a.streak=Ui[a.tier][0]}function j(x){if(a.dead||a.fin||a.over||u(a.v))return;const I=a.life;if(a.v<a.parts[0].to&&(x/=2),a.life-=x,e.shake=Math.max(e.shake,.5),a.life<=0)return ne();Math.ceil(a.life)<Math.ceil(I)&&(He(t("lives")),Vt(n,n.now+.003,90,40,.18,.5,{decay:.3}),a.life<=1&&i("last life!",1500,"lose"))}function ne(x="eaten"){J();const I=Ue(a.show),V=x==="hole"||x==="edge";if(a.events=[],a.jump=null,a.drop=null,a.crowd=[],a.dead={t:n.now,v:a.v,how:x,h:I,falls:V,dir:x==="edge"?a.lean.dir:0},n.setVeil(0),n.tapeStop(1.2),V)for(let k=0;k<9;k++)g(n.now+.003+k*.07,Math.max(0,11-k),{ratio:1,index:.8,decay:.14,vol:.09,dly:.2});else x!=="eaten"&&(e.shatter(a.x),Vt(n,n.now+.003,130,34,.25,1,{decay:.5}),jt(n,n.now+.003,"lowpass",2600,.8,.8,.35,{rev:.4}),jt(n,n.now+.003,"highpass",3200,.5,.25,.5,{rev:.4}));[.4,.6,.8,1].forEach((k,$)=>Vt(n,n.now+k,230-$*30,120-$*18,.12,.7,{type:"triangle",decay:.17,rev:.4})),x==="eaten"&&(a.life=0,a.gifts.push({lane:a.lane,ch:a.ch,from:a.show,life:2.4})),e.shake=1.4,e.setRoom("furnace"),i(jc[x],2600,"lose")}function ie(x,I,V,k){a.gifts.push({lane:x,ch:I,from:a.show,life:Math.max(1,V+4-a.show)}),s(n.stepTime(V+4),()=>te(k,I))}function te(x,I){if(!x||a.fin)return e.hitHead(.3,I);a.hurt+=x,e.hitHead(Math.min(1,.35+x/900),I),a.hurt>=us[Math.min(a.heads,us.length-1)]&&De()}function De(){a.hurt=0,a.heads++,e.burst(a.heads),a.freeze=.1,ut(n.now+.003,.7),i(a.heads===1?"you burst him! he is back":`${a.heads} heads burst`,1900,"good"),He(t("meter")),a.drop?a.score+=1e3:Re(150)}function xe(){const x=Math.ceil((h()+5)/8)*8;if(x>=a.end-8)return 0;for(const I of a.notes)I.on>=x-4&&I.on<x&&I.state==="ahead"&&(I.state="gone");a.coins=a.coins.filter(I=>I.on<x-4||I.on>=x);for(const I of[...a.notes,...a.coins,...a.walls])I.on>=x&&(I.on+=sn,I.step+=sn);for(const I of[...a.zones,...a.blocks])I.on>=x?(I.on+=sn,I.to+=sn):I.to>x-4&&(I.to=x-4);for(const I of a.parts)I.from>=x&&(I.from+=sn),I.to>x&&(I.to+=sn);return a.end+=sn,be(x,!1),x}function be(x,I){const V=d(x).ch;if(a.drop={from:x,to:x+sn,last:I,ch:I||ht(V)?kr:V},a.song.sections.push({from:x,to:x+sn,chords:a.song.drop.chords}),a.ready=!1,a.charge=0,a.taps.clear(),a.stats.drops++,a.life=Math.min(Or,a.life+1),I){const H=x+sn+cx;a.fin={from:x+sn,hit:H,to:H+Xc,stars:0},fe.lift={from:H,by:a.song.lift},a.song.sections.push({from:H,to:H+Xc+32,chords:[...a.song.chords,a.song.chords[0]],whole:!0})}for(let H=x;H<x+sn-1;H+=2){const ze=[...Array(fe.lanes).keys()].slice(p(H)),Qe=ze.filter(()=>Math.random()<1.8/ze.length);Qe.length||Qe.push(ze[H/2%ze.length]);for(const pe of Qe)a.crowd.push({step:H,lane:pe,ch:a.PARTS[Math.floor(Math.random()*a.PARTS.length)].ch})}const k=n.now,$=n.stepTime(x),ae=n.filter.frequency;ae.cancelScheduledValues(k),ae.setValueAtTime(2e4,k),ae.exponentialRampToValueAtTime(260,$-.02),ae.setValueAtTime(2e4,$),B(k,$),ut($,1),i(I?"last drop":"here it comes",900),s($,()=>{e.boom(),a.freeze=.07,i("you are the star! smash everything",1700,"good")})}function rt(){const{last:x}=a.drop;if(a.drop=null,a.crowd=[],x)return i(Mn("space: finish him!","jump: finish him!"),1300,"lose");e.setRoom(vt()),i("and go on",800)}function ue(x){a.fin.own===void 0&&(a.fin.own=x,J(),a.jump={at:h(),h:Ue(a.show),to:a.fin.hit,drop:!0,top:11},x&&(a.score+=3e3,pt("finish him  +3,000","good",1.6)),e.leap(a.lane))}function Te(){a.heads++,a.party=1,a.freeze=.12;const x=a.fin.stars=Math.max(1,ii(Kt()));e.finale(),e.setRoom("lurid"),i("solo! play over it",1800,"good"),t("encore").innerHTML=`<b>you smashed him</b><div>${"<i>★</i>".repeat(5)}</div>`,t("encore").className="show",t("hud").classList.add("party");for(let I=0;I<x;I++)s(n.stepTime(a.fin.hit+16+I*8),()=>{t("encore").querySelectorAll("i")[I].className="on",e.celebrate(),e.shake=Math.max(e.shake,.7)})}function Oe(x,I,V){const k=a.lane=I,$=Math.ceil(V-.35),ae=Math.max(n.now+.003,n.stepTime($));a.ch=fs,a.held={code:x,t:ae,S:$,note:null,voice:Qt(n,fs,k,ae,$),stroke:qe(k,fs,V,!1,!1),solo:!0},e.strike(k,[fs,Fr,kr][a.walk++%3],1),e.smash(k,2,null,.8)}const Ge=()=>a.PARTS.map((x,I)=>{const V=new Map(a.takes.get(x.ch)||[]);if(V.size<.75*x.notes.filter(k=>!k.gold).length)for(const k of x.notes)!k.gold&&!V.has(k.s)&&V.set(k.s,{lane:k.lane+fe.lanes-x.lanes,len:k.len});return{ch:x.ch,take:V}});function we(x,I,V){const k=a.fin,$=x-k.from,ae=x-k.hit,H=ae%16,ze=(ot,je,mt,b)=>{n.level=mt,Qt(n,ot,je,V,x).stop(I+b*n.stepDur),n.level=1},Qe=(ot,je,mt=0)=>{n.level=je,Yo(n,ot,V,x,mt),n.level=1};if(ae<0){$===0&&(B(V,n.stepTime(k.hit)),Qe(0,1)),$>=2&&Qe(2,.25+$*.09),$>=4&&Vt(n,n.stepTime(x+.5)-0,190,150,.04,.05+$*.02,{decay:.08});return}if(x>k.to)return;if(x===k.to){ut(V,1),Qe(8,1),ze(so,fe.grown,1,14),ze(Fr,1,1.1,14),ze(fs,2,.9,14),ze(kr,2,.9,14),s(I,()=>{e.finale(),e.boom()});return}ae===0&&(k.band=Ge(),ut(V,1.1),s(I,Te));const pe=ae>=32;for(const{ch:ot,take:je}of k.band){const mt=je.get(ae%Ft);mt&&!(ht(ot)&&(pe||H%8===0))&&ze(ot,mt.lane,ht(ot)||pe||ot!==fs?.9:.6,mt.len-.1)}pe&&ee(ae,Qe),ae%4===0&&(!pe&&H%8===0&&Qe(0,1),s(I,()=>{e.kick=1,e.beat(ae/4)})),!pe&&ae%8===4&&(Qe(2,1),Qe(3,.9));const Ve=pe?"":a.song.groove[2][H];if(/\d/.test(Ve)&&Qe(+Ve,.8,x%2?.4:-.4),H===0&&(Qe(8,.9),ze(Fr,1,.75,14),s(I,()=>e.setRoom(io[1+ae/16%3]))),ae===28||ae===60)for(let ot=0;ot<4;ot++)Vt(n,n.stepTime(x+ot),300-ot*45,150-ot*25,.1,.55,{decay:.25,pan:.5-ot*.33});ae>=16&&ae<16+k.stars*8&&ae%8===0&&[0,2,4].forEach((ot,je)=>g(V+je*.045,5+(ae-16)/8+ot,{ratio:2,index:2.2,decay:.7,vol:.13}))}function tt(x){g(x,5+a.streak%10,{ratio:3,index:1.2,decay:.16,vol:.045,dly:.25})}function Xe(){const x=n.now;[5,7,8,10].forEach((I,V)=>g(x+V*.05,I,{ratio:2,index:2,decay:.3,vol:.09,rev:.4,dly:.3}))}function ut(x,I){Vt(n,x,160,38,.3,.95*I,{decay:.8,duck:!0}),jt(n,x,"highpass",3800,.5,.25*I,1.2,{rev:.4}),jt(n,x,"lowpass",700,.7,.8*I,.35,{rev:.3})}function B(x,I){const V=n.ctx,k=V.createBufferSource(),$=V.createBiquadFilter(),ae=V.createGain();k.buffer=n.noise,k.loop=!0,$.type="bandpass",$.Q.value=2.5,$.frequency.setValueAtTime(300,x),$.frequency.exponentialRampToValueAtTime(7e3,I),ae.gain.setValueAtTime(.001,x),ae.gain.exponentialRampToValueAtTime(.35,I-.03),ae.gain.linearRampToValueAtTime(0,I),k.connect($).connect(ae).connect(n.master),k.start(x),k.stop(I+.02)}function ge(x,I){const V=I%x.length,k=x[V];if(k==="."||k==="-")return[];let $=1;for(;x[V+$]==="-";)$++;return[k,$]}const ee=(x,I)=>{for(const[V,k]of Object.entries(a.song.drop.drums))ge(k,x)[0]&&I(+V,V==="0"?1:.9,x%2?.4:-.4)};function se(x){const I=n.stepTime(x),V=x%16,k=Math.max(n.now+.002,I),$=x-a.base;if($<0){x%4===0&&(n.tick(I,$===-16),s(I,()=>i($===-4?"go":$<-8?Mn("play any keys, left to right","tap the pads, left to right"):String(-$/4),480)));return}if(a.over||a.dead)return;if(a.fin&&x>a.fin.hit&&Tt(x,I,k),a.fin&&x>=a.fin.from)return we(x,I,k);const ae=a.zones.find(O=>O.to===x);if(ae&&ae.mine.size>2){a.takes.has(ae.ch)||a.takes.set(ae.ch,new Map);const O=a.takes.get(ae.ch);for(const q of[...O.keys()])q>=16&&O.delete(q);for(const[q,N]of ae.mine)O.set(q,N);s(I,()=>i("your riff is in the song",1300,"good"))}if(a.jump?.to===x&&!a.jump.drop&&(Vt(n,k,150,34,.25,.8,{decay:.5,duck:!0}),jt(n,k,"highpass",4200,.5,.22,.7,{rev:.4}),a.jump.wall&&Qt(n,a.v>a.end*.5?Fr:kr,1,k,x).stop(I+1.6*n.stepDur)),f(x))return;a.drop&&x>=a.drop.from&&Tt(x,I,k),a.blocks.some(O=>O.on-8===x)&&s(I,()=>i("stay off the spikes",1500,"lose")),a.zones.some(O=>O.on-2===x)&&s(I,()=>i("jam! anything goes",1200,"good"));const H=a.drop&&x>=a.drop.from&&x<a.drop.to,ze=(O,q,N,ce=.9)=>{n.level=N,Qt(n,O,q,k,x).stop(I+ce*n.stepDur),n.level=1};for(const O of a.parts){const q=x>=O.to&&a.takes.get(O.ch)?.get(x%Ft);!q||H&&(ht(O.ch)||O.ch===so)||(ze(O.ch,q.lane,H?.7:.85,q.len-.1),ht(O.ch)&&s(I,()=>{e.kick=Math.max(e.kick,.5)}))}const Qe=H?0:a.tier,pe=(O,q,N=0)=>{n.level=q,Yo(n,O,k,x,N),n.level=1},Ve=a.song.groove[Qe][V];/\d/.test(Ve||"")&&pe(+Ve,.8,x%2?.4:-.4),Qe>=2&&(V===4||V===12)&&pe(3,.8),a.life<=1&&!H&&(x%8===0||x%8===2)&&Vt(n,k,62,38,.09,x%8?.4:.6,{decay:.2});const ot=!H&&Qe&&a.flowing&&a.parts.find(O=>x>=O.to-8&&x<O.to),je=ot&&a.song.fill[x-ot.to+8];if(/\d/.test(je||"")&&pe(+je,.6+.05*(x-ot.to+8),(x%8-3.5)/5),Qe&&x&&a.parts.some(O=>O.from===x)&&pe(8,.8),(Qe>=3||H)&&g(k,(x%Ft<16?[5,7,8,9]:[5,7,10,7])[x%4],{ratio:2,index:1.4,decay:.12,vol:.03,pan:x%2?.5:-.5,dly:.3}),H){const{bass:O,comp:q}=a.song.drop;ee(x,pe),x%4===0&&s(I,()=>{e.kick=1}),x===a.drop.from&&pe(8,1);const[N,ce]=ge(O,x);N&&ze(so,+N-1-5+fe.lanes,.95,ce-.1);const Me=bt.findIndex(Be=>Be.key===q[0]),[Ce,Pe]=ge(q[1],x);Ce&&!a.parts.some(Be=>Be.ch===Me&&x>=Be.to)&&ze(Me,fe.lanes>>1,.65,Pe-.1),V===0&&x>a.drop.from&&s(I,()=>e.setRoom(io[1+x/16%3]))}const mt=a.flowing&&a.notes.find(O=>O.on===x&&O.state==="ahead"&&ht(O.ch));mt&&!H&&(Qt(n,mt.ch,mt.lane,k,x),mt.rung=!0);const b=a.coins.find(O=>O.on===x);b&&b.lane===Math.round(a.lane)&&(jt(n,k,"bandpass",5200,3,.07,.03),s(I,()=>{b.got=!0,a.stats.coins++,Re(10),e.pick(b.lane)}));const F=a.parts.find(O=>O.from===x);F&&s(I,()=>{a.jams=0,T(F);for(const O of t("chips").children)O.classList.toggle("done",a.parts.some(q=>q.to<=x&&q.ch===+O.dataset.ch));x&&(i(`now ${Ws(F.ch)}${F===a.grow?", and a new path":""}`,F===a.grow?1900:1100,F===a.grow?"good":""),e.celebrate(),F===a.grow&&Xe()),a.ch=F.ch})}function Se(x){if(a.lesson)return;if(a.dead){const H=n.now-a.dead.t;a.show+=x/n.stepDur*Math.exp(-(a.dead.how==="eaten"?2:9)*H),a.x+=a.dead.dir*x*5,at(),H>(a.dead.how==="eaten"?2.5:1.7)&&_n();return}const I=a.route.bpm+(a.drop||a.fin?12:Ui[a.tier][2]);!(a.drop&&a.v<a.drop.from)&&Math.abs(I-a.bpm)>.05&&(a.bpm+=(I-a.bpm)*(1-Math.exp(-x*1.5)),n.setBpm(a.bpm));const V=a.parts.find(H=>H.lanes>fe.lanes);if(V&&a.v>V.from-dn-6&&Ee(V),P(),a.lesson)return;const k=Gc[a.level]+.38*Math.min(1,Math.max(0,a.v)/a.end)+a.tier*.045+(a.fin&&a.v>a.fin.hit?.5:a.drop&&a.v>a.drop.from?.35:0);a.wow+=(k-a.wow)*(1-Math.exp(-x*1.3)),e.setWow(a.wow),!a.jump&&!u(a.v)&&!a.fin&&z(a.v).includes(a.lane)&&(a.lane=K(a.v,a.lane)),p(a.v)!==a.low&&(a.low=p(a.v),le()),p(a.v)||(fe.center+=((fe.lanes-1)/2-fe.center)*(1-Math.exp(-x*3)),fe.width+=(ch[fe.lanes]-fe.width)*(1-Math.exp(-x*3)));for(const H of a.notes)H.state==="hidden"&&H.step<a.v+18&&(H.state=a.tier>=2&&H.step>a.v+12?"ahead":"gone"),H.state==="ahead"&&(a.v-H.step)*n.stepDur>Bc&&(H.gold||a.jump?.drop?H.state="gone":A(H));for(const H of a.walls)H.state==="ahead"&&(!H.said&&a.v>H.step-9&&a.stats.walls<2&&(H.said=!0,i(Mn("space: jump","jump!"),1300,"good")),a.v>H.step+Vc/n.stepDur&&Mt(H));if(a.dead)return;a.walls=a.walls.filter(H=>H.step>a.v-5);const $=u(a.v)||a.fin?0:Math.max(0,Math.min(1,(1.6-a.life)/1.6))*.75;for(Math.abs($-(a.veil||0))>.02&&n.setVeil(a.veil=$),a.fin&&a.v>a.fin.hit-3&&a.v<a.fin.hit&&ue(!1),a.jump&&a.v>=a.jump.to&&$e();a.guests[0]&&a.guests[0].step<a.v+.4;){const H=a.guests.shift();if(a.over||a.fin)continue;e.knock(H.cut,H.x??0,H.side),[9,7,10].forEach((Qe,pe)=>g(n.now+.003+pe*.05,Qe,{ratio:1.5,index:3,decay:.1,vol:.08,dly:.2}));const ze=Re(100);ie(a.lane,a.ch,Math.round(a.v),ze),pt(`${H.cut}!  +${ze}`,"good",1.3)}if(a.notes=a.notes.filter(H=>H.step+H.len>a.v-5),a.coins=a.coins.filter(H=>!H.got&&H.step>a.v-4),a.crowd=a.crowd.filter(H=>!H.hit&&H.step>a.v-4),!a.drop&&!a.over&&!a.fin&&a.v>a.end-12){for(const H of a.notes)H.on>=a.end-4&&H.state==="ahead"&&(H.state="gone");be(a.end,!0)}if(a.drop&&a.v>=a.drop.to-.4&&rt(),a.held&&!a.over){const H=a.held;H.stroke.s1===null&&H.stroke.trail.push([a.v,a.lane]),H.note?.len>1&&a.v<H.note.step+H.note.len&&a.v-(H.paid??H.S)>=1&&(H.paid=(H.paid??H.S)+1,ie(a.lane,a.ch,Math.round(a.v),Re(25))),H.home&&a.v-H.S>1.5&&a.v-(H.paid??H.S+1)>=1&&(H.paid=(H.paid??H.S+1)+1,Re(12,.5)),a.v>H.S+(H.run?64:12)&&J()}a.lean.n&&a.v-a.lean.at>6&&(a.lean.n=0);const ae=a.lean.n?a.lean.dir*(.12+.13*a.lean.n):0;if(a.x+=(a.lane+ae-a.x)*(1-Math.exp(-x*45)),a.hop*=Math.exp(-x*16),a.tease=Math.max(0,a.tease-x*.9),a.rush+=((a.drop&&a.v>a.drop.from?1:a.tier*.13)-a.rush)*(1-Math.exp(-x*5)),(a.freeze-=x)>0)return at();a.show+=x/n.stepDur,a.show+=(a.v-a.show)*(1-Math.exp(-x*22)),at(),a.fin&&a.v>a.fin.to+17&&_n()}function ye(){const x=us[Math.min(a.heads,us.length-1)],I=Math.min(1,a.hurt/x);return{vStep:a.show,x:a.x,ch:a.ch,hop:Math.sin(a.hop*Math.PI)*1.6,air:Ue(a.show),deck:Le(a.show),zones:a.zones,blocks:a.blocks,star:u(a.v)||_(a.v),walls:a.walls.filter(V=>V.state!=="broken").map(V=>({step:V.step,gap:V.gap,low:Je(V.on),ahead:V.state==="ahead"})),hold:!!a.held,strokes:a.strokes,gifts:a.gifts,guests:a.guests,notes:a.notes.filter(V=>V.state==="ahead"||V.state==="missed"),coins:a.coins,crowd:a.crowd,triple:!!u(a.v)||_(a.v),grow:a.grow?a.grow.from:void 0,first:p(a.show),lives:a.dead?0:Math.ceil(a.life),ball:!a.dead||a.dead.falls,party:a.party,mood:a.dead?1:a.tease>.1?.8:-I*.75,hurt:I,heads:a.heads,rush:a.rush,energy:.35+a.tier*.12+a.rush*.3}}const He=x=>x.animate([{transform:"scale(1.6)"},{transform:"scale(1)"}],{duration:260,easing:"cubic-bezier(.2,1.6,.4,1)"});function pt(x,I,V){const k=t("verdict");k.textContent=x,k.className="show "+I,k.style.fontSize=`${Math.round((Tn.phone?15:22)*V)}px`,k.animate([{transform:"scale(1.5)"},{transform:"scale(1)"}],{duration:130}),clearTimeout(a.popTimer),a.popTimer=setTimeout(()=>{k.className=""},360)}let Ut={};function at(x){x&&(Ut={});const I=($,ae,H)=>{Ut[$]!==ae&&(Ut[$]=ae,H(ae))};a.shown+=(a.score-a.shown)*.2,a.score-a.shown<1&&(a.shown=a.score),I("score",Math.round(a.shown),$=>{t("round").textContent=$.toLocaleString("en-US")}),I("mult",c(),$=>{t("mult").textContent=`x${$}`,t("mult").dataset.tier=a.drop?3:a.tier}),I("hp",Math.round(200*(1-a.hurt/us[Math.min(a.heads,us.length-1)])),$=>{t("fill").style.transform=`scaleX(${Math.max(0,$/200)})`}),I("lives",Math.ceil(Math.max(0,a.life)),$=>{t("lives").innerHTML=[1,2,3,4,5].map(ae=>`<i class="${ae<=$?"on":""}"></i>`).join("")}),I("danger",a.fin?0:Math.round(Math.max(0,Math.min(1,(2-a.life)/1.5))*20)/20,$=>t("hud").style.setProperty("--danger",$)),I("stars",ii(Kt()),$=>o(t("stars"),$));const V=a.drop&&a.v>=a.drop.from?1-(a.v-a.drop.from)/sn:a.drop?1:a.charge;I("bar",Math.round(V*400),$=>{t("dropfill").style.transform=`scaleX(${Math.max(0,Math.min(1,$/400))})`});const k=a.fin&&!a.drop&&!a.party;I("state",k?"ready last":a.fin&&!a.drop?"":a.drop?a.v<a.drop.from?"on wait":"on":a.ready?"ready":"",$=>{t("dropbar").className=$,t("droplabel").textContent=$==="ready last"?Mn("space: finish him","finish him"):$==="on wait"?"hold on":$==="on"?"smash everything":$?Mn("space: star power","be the star"):Mn("star power","jump")})}const Kt=()=>Math.min(100,Math.floor(100*a.score/a.song.top));function _n(){const x=!a.dead,I=x?Math.max(sa[0],Kt()):0,V=x?ii(I):0,k=a.stats,$=a.song.id==="funk"?"lanesong.smash":`lanesong.smash.${a.song.id}`,ae=+localStorage.getItem($)||0;x&&(a.score>ae&&localStorage.setItem($,a.score),lu(a.route.id,I)),a.over={won:x,pct:I,stars:V},t("verdict").style.fontSize="",t("encore").className="",t("hud").classList.remove("party"),t("hud").style.setProperty("--danger",0);const H=Qe=>Qe.toLocaleString("en-US"),ze=Math.max(1,Math.min(99,Math.round(100*a.dead?.v/a.end)));l(a,{title:x?["","you got through","you smashed him","he is seeing stars","he is in pieces","nothing left of him"][V]:jc[a.dead.how],sub:x?`${H(a.score)} points${a.score>ae?ae?`, new best! it was ${H(ae)}`:"":`, your best is ${H(ae)}`}${V<5?`. ${H(Math.ceil(sa[V]/100*a.song.top)-a.score)} more for the next star`:""}`:`you made it ${ze}% of the way, to the ${Ws(d(a.dead.v).ch)}${Tn.on?"":a.save?`. enter: go on from the ${Ws(a.parts[a.save.i].ch)}`:". enter to go again"}`,save:x?null:a.save,name:a.save&&Ws(a.parts[a.save.i].ch),stats:[[a.heads,"heads burst"],[k.perfect,"perfect hits"],[k.best,"longest streak"],[`x${k.top}`,"best multiplier"],[k.riffs,"riffs of your own"],[k.walls,"jumps"],[k.drops,"star solos"]]})}return{forget:v,pads:()=>({n:G().length,bad:(a.blocks.find(x=>a.v>x.on-6&&a.v<x.to-.5)?.lanes||[]).map(x=>G().indexOf(x))}),start:L,key:ke,lift:We,release:J,schedule:se,tick:Se,scene:ye}}const oe=n=>document.getElementById(n),ve=new nf,et=new tx(oe("scene")),Kr=16,dx=.05,Jo=[[.06,1,"perfect"],[.11,.8,"good"],[.17,.5,"ok"]],vu=Jo.at(-1)[0],px=.1,Ml=1.2,Qo={1:4,2:4,4:2,8:1},Zc=64,mx=2,Kc=["paper","cobalt","furnace","lurid"];let Gt="menu",he=null,Jc=performance.now();function aa(n,e){document.activeElement?.blur(),ve.init(),ve.ctx.resume(),ve.panic(),ve.startClock(n.bpm,(n.swing||0)/100),ve.t0+=ve.stepDur*Kr;const t=n.bars*16,i=Math.max(0,Gn.indexOf(n));hh(n),et.layRoad(),et.setRide(new ml(i*7+3,!1)),et.setWow(.6),et.setRoom(e==="create"?"paper":Kc[i%Kc.length]),et.clear(),he={mode:e,route:n,L:t,v:-Kr,t:ve.heardTime(),sched:-Kr-1,x:(fe.lanes-1)/2,vx:0,ch:0,hop:0,keys:[],held:null,auto:null,strokes:[],steered:-99,arrow:0,events:[],gifts:[],mood:0,paint:[],done:[],loops:[]},Gt="playing",ar(null),oe("hud").classList.remove("hidden"),oe("hud").dataset.mode=e,xu(),oe("name").textContent=n.name,oe("bpm").textContent=`${n.bpm} bpm`}function xu(){he&&et.resize(oe(he.mode==="create"?"editor":"canvas").offsetHeight+(he.mode==="smash"?oe("dropbar").offsetHeight:0))}window.addEventListener("resize",()=>setTimeout(xu,60));const on=fx({audio:ve,world:et,$:oe,toast:Ht,later:(n,e)=>he.events.push({t:n,fn:e}),chips:bl,showStars:rr,finish:Fx});let ds=null;function ri(n,e=null,t=null){if(n.smash&&Hi.on&&!Uv(Ei[n.smash])&&ds!=="over"){if(ds)return;ds="on",ve.init(),ve.ctx.resume(),Ht("the band is tuning up",6e4);const r=()=>{ds==="on"&&(ds="over",oe("toast").className="",ri(n,e,t),ds=null)};return setTimeout(r,2e4),void Kh(Ei[n.smash]).then(r)}if(n.smash)return aa(n,"smash"),on.start(he,t);if(!n.notes.length)return Ht("this route is empty",1500,"bad");aa(n,"play");const i=he;i.from=e,i.layers=ru(n),i.notes=[],i.rounds=[],i.stats={perfect:0,full:0,long:0,strays:0,best:0},i.combo=0;let s=0;for(const r of i.layers)for(let o=1;o<=Qo[n.bars];o++,s+=i.L){const l=r.notes.map(a=>({...a,on:s+a.s,step:ve.swung(s+a.s),state:"ahead",good:0,got:0}));i.rounds.push({w:s,k:o,last:o===Qo[n.bars],layer:r,notes:l,strays:0,played:[]}),i.notes.push(...l)}i.scores=[],bl(i.layers.map(r=>r.ch)),i.ch=i.layers[0].ch,i.x=i.layers[0].notes[0].lane}function Mu(n,e){const t=e.notes.filter(s=>s.state!=="ahead");let i=0;for(const s of t)i+=s.len>1?s.got*.5+(s.cover??gx(s,n.v))*.5:s.got;return t.length?Math.max(0,Math.round(100*(i-e.strays*px)/t.length)):0}const gx=(n,e)=>n.state==="hit"?Math.min(1,n.good/Math.max(.3,Math.min(n.len,Math.max(.5,e-n.step))-Ml)):0,ga=n=>n.length?n.reduce((e,t)=>e+t,0)/n.length:0,yu=n=>Math.round(ga(n.map(e=>e.pct).sort((e,t)=>t-e).slice(0,mx)));function _x(n){const e=n.rounds.shift(),t=n.stats;e.pct=Mu(n,e),n.scores.push(e),t.strays+=e.strays,t.long+=e.notes.filter(i=>i.len>1).length,e.last&&vx(n,e.layer,e.w+n.L)}function vx(n,{ch:e},t){const i=n.scores.reduce((s,r)=>r.pct>=s.pct?r:s);if(n.done.push({ch:e,from:t,notes:i.played,pct:yu(n.scores)}),n.scores=[],n.silent=!1,!n.rounds.length){const s=ii(ga(n.done.map(l=>l.pct)))>0,r=n.done.some(l=>ht(l.ch)),o=n.done.some(l=>!ht(l.ch));n.finale={from:t,to:t+(s?Zc:16),back:s&&r&&o?t+Zc/2:t}}for(let s=t;s<=n.sched;s++)Su(s);for(const s of oe("chips").children)s.classList.toggle("done",n.done.some(r=>r.ch===+s.dataset.ch));if(et.celebrate(),!n.rounds.length)return Ax(n);n.ch=n.rounds[0].layer.ch,Ht(`your ${bt[e].name} on repeat. now ${bt[n.ch].name}`,2e3,"good")}function Su(n){const e=he,t=e.finale,i=ve.stepTime(n);if(t&&n>=t.to){if(n===t.to)for(const s of e.done)s.notes.length&&el({...s.notes[0],len:7,pts:void 0},n,i);return}t&&n===t.back&&n>t.from&&Ms(i,()=>{et.celebrate(),et.kick=1});for(const s of e.done)if(!(n<s.from||t&&ht(s.ch)&&n>t.from&&n<t.back))for(const r of s.notes)r.s===n%e.L&&el(r,n,i)}function el(n,e,t){const i=Qt(ve,n.ch,n.lane,Math.max(ve.now+.002,t),e);i.stop(t+(n.len-.1)*ve.stepDur),n.pts&&he.loops.push({n,s:e,voice:i}),ht(n.ch)&&Ms(t,()=>{et.kick=Math.max(et.kick,n.lane?.35:.8)})}function ir(n){aa(n,"create"),bl(bt.map((e,t)=>t)),oe("r-name").value=n.name,oe("r-bpm").value=n.bpm,oe("r-swing").value=n.swing||0,Ou(),Ht("play or draw your loop",2400)}const bu=()=>(ve.heardTime()-ve.t0)/ve.stepDur,Ms=(n,e)=>he.events.push({t:n,fn:e});function Eu(n){he?.mode!=="create"||n===he.ch||(he.keys=[],Ai(),he.ch=n,he.auto=null,et.squash=Math.max(et.squash,.6))}function tl(n,e){const t=he,i=t.held;e??=Math.round(Hn(t.x));const s=!i||ht(i.ch)||i.ch!==t.ch||t.mode==="play"&&wu().some(r=>r.lane===e);if(t.keys.push({code:n,lane:e}),s)return xx(e);_a(i),i.target=e}function Tu(n){const e=he;if(!e)return;const t=e.keys.findIndex(s=>s.code===n);if(t<0)return;const i=t===e.keys.length-1;e.keys.splice(t,1),e.keys.length?i&&e.held&&!ht(e.held.ch)&&(_a(e.held),e.held.target=e.keys.at(-1).lane):Ai()}function _a(n){n.bent=!0,n.pts.push([Math.max(0,he.v-n.S),Hn(he.x)])}const wu=()=>{const n=he,e=bu();return n.notes.filter(t=>t.state==="ahead"&&Math.abs(t.step-e)*ve.stepDur<vu)};function xx(n){const e=he,t=bu();Ai();const i=e.mode==="create",s=i?[]:wu(),r=s.filter(d=>d.lane===n).sort((d,M)=>Math.abs(d.step-t)-Math.abs(M.step-t))[0],o=r?r.on:ve.nearest(t),l=Math.max(ve.now+.003,ve.stepTime(o));r&&(e.ch=r.ch),e.auto&&(e.auto.voice.stop(l),e.auto.stroke.s1=e.v,e.auto=null);const a=r?.rung?gl:Qt(ve,e.ch,n,l,o),h=[[e.v,n]],c={s0:e.v,s1:ht(e.ch)?e.v+.8:null,ch:e.ch,stray:!1,at:d=>{let M=h.length-1;for(;M>0&&h[M][0]>d;)M--;const E=h[M],v=h[M+1];return v?E[1]+(v[1]-E[1])*(d-E[0])/Math.max(1e-4,v[0]-E[0]):E[1]}},u=e.held={S:o,ch:e.ch,target:n,start:n,bent:!1,pts:[],voice:a,stroke:c,trail:h,note:null};if(e.strokes.push(c),e.hop=1,i||!r&&t<(e.rounds[0]?.w??1/0)-1){et.strike(n,e.ch,1),i&&t>-.5&&(u.note=Cx(o,n,e.ch));return}e.paint.push({ch:e.ch,trail:h,stroke:c,base:Math.floor((t+1)/e.L)*e.L});const f=r&&e.rounds.find(d=>d.notes.includes(r))||e.rounds[0];if(u.take={notes:f.played,note:js(f.played,((o-f.w)%e.L+e.L)%e.L,n,e.ch)},r&&ht(r.ch)&&(e.silent=!1),!r){f.strays++,e.combo=0,c.stray=!0,et.strike(n,e.ch,0),Zs(-.12),Ks(s.length?"wrong note":"too much","bad");return}const m=(t-r.step)*ve.stepDur,g=Jo.findIndex(([d])=>Math.abs(m)<d),[,_,p]=Jo[g];r.state="hit",r.got=_,r.len>1&&(u.note=r),e.stats.best=Math.max(e.stats.best,++e.combo),_===1&&e.stats.perfect++,et.strike(n,e.ch,_),Zs([.12,.07,.02][g]),Cu(n,e.ch,t),Ks(_===1?"perfect":`${p}, ${m<0?"early":"late"}`,_===1?"good":"")}function Ai(){if(he.mode==="smash")return on.release();const n=he,e=n.held;e&&(n.held=null,e.voice.stop(ve.now),e.stroke.s1??=n.v,e.take&&Au(n,e),e.note&&n.mode==="create"?Px(e):e.note&&Ru(e.note),n.vx=0)}function Au(n,e){const{notes:t,note:i}=e.take;ht(e.ch)||(_l(t,i,Math.max(1,Math.min(n.L-i.s,Math.round(n.v-e.S)))),e.bent&&(i.pts=yl(e.pts,i.len)))}function Ru(n,e=!1){const t=he;if(n.cover!==void 0)return;const i=n.cover=Math.min(1,n.good/Math.max(.3,n.len-Ml))*(e?.7:1);i>.95?(t.stats.full++,Zs(.08),Cu(Math.round(Hn(t.x)),n.ch,t.v),Ks("held","good"),et.squash=1):(i<.6&&(t.combo=0,Zs(-.08)),Ks(e?"too long":"lost the line",i<.6?"bad":""))}function Cu(n,e,t){he.gifts.push({lane:n,ch:e,from:t,life:8}),Ms(ve.stepTime(t+8),()=>et.fed(e))}const Mx=[[-.85,"he is furious","bad"],[-.4,"he is displeased","bad"],[.45,"he is pleased","good"],[.9,"he is in bliss","good"]];function Zs(n){const e=he,t=e.mood;e.mood=Math.max(-1,Math.min(1,e.mood+n));for(const[i,s,r]of Mx)(i<0?t>i&&e.mood<=i:t<i&&e.mood>=i)&&(Ht(s,1400,r),i<0?et.wrath():et.celebrate())}window.addEventListener("keyup",n=>{if(he?.mode==="smash")return on.lift(n.code);he?.arrow&&n.code===(he.arrow<0?"ArrowLeft":"ArrowRight")&&(he.arrow=0,he.held&&(he.held.target=Math.round(Hn(he.held.target)))),Tu(n.code)});if(Tn.on){const n=()=>Gt==="playing",e=()=>{n()&&ve.ctx.state!=="running"&&!(he.lesson&&!he.lesson.code)&&ve.ctx.resume()};Pv({down(t,i){n()&&(e(),he.mode==="smash"?on.key({code:t,at:i},""):tl(t,Math.floor(i*fe.lanes)))},up(t){he?.mode==="smash"?on.lift(t):Tu(t)},slide(t,i,s){if(!n()||he.lesson)return!1;const r=he.mode==="smash"?on.pads().n:fe.lanes,o=Math.floor(s*r),l=i*r-(o+.5);return Math.abs(l)<.7?!1:(he.mode==="smash"?on.key({code:t,at:i},""):he.held&&(_a(he.held),he.held.target=Math.floor(i*r)),!0)},jump(){n()&&(e(),on.key({code:"Space"},""))}}),oe("touch").addEventListener("touchend",e),document.addEventListener("visibilitychange",()=>{document.hidden&&n()&&il()}),oe("btn-pause").onclick=()=>{n()&&il()}}window.addEventListener("blur",()=>{he&&(he.keys=[],he.arrow=0,Ai())});window.addEventListener("keydown",n=>{if(n.target.matches?.("input:not([type=range]):not([type=checkbox])")||n.metaKey||n.ctrlKey||n.altKey)return;if(n.code==="Escape")return Gt==="playing"?il():Gt==="paused"?Vu():void 0;if(Gt==="results"&&n.code==="Enter"&&!n.repeat)return n.preventDefault(),document.querySelector(".ends .go:not(.hidden)").click();if(Gt!=="playing")return;if(n.code==="Tab")return n.preventDefault(),n.repeat?void 0:Ht(Lv()?"ten sounds":"old sounds",1200);const e=he,t=n.code.startsWith("Key")?n.code[3].toLowerCase():"";if(/^(Arrow|Space|Backspace|Slash|Quote|Key|Digit)/.test(n.code)&&n.preventDefault(),n.repeat)return;if(e.mode==="smash")return on.key(n,t);if(n.code==="ArrowLeft"||n.code==="ArrowRight"){const r=n.code==="ArrowLeft"?-1:1,o=e.held;e.arrow=r,e.arrowAt=e.t,e.steered=e.t,o&&!ht(o.ch)?(_a(o),o.target=Hn(Math.round(o.target)+r)):o||(e.vx=r*9);return}if(t==="q"&&e.mode==="play")return qs=!qs,localStorage.setItem("lanesong.drums",qs?"tight":"free"),Ht(qs?"tight drums":"free drums",1100);if(n.code==="ArrowDown")return tl(n.code);if(n.code==="Backspace"&&e.mode==="create")return Du();const i=Qu(t),s=bt.findIndex(r=>r.key===t);i>=0?tl(n.code,i):s>=0&&Eu(s)});function yx(n){const e=he;if(e.lesson)return;e.t+=n;const t=ve.heardTime()-e.t;e.t+=Math.abs(t)>.05?t:t*(1-Math.exp(-n*6)),e.v=(e.t-ve.t0)/ve.stepDur;const i=Math.floor((ve.now+dx-ve.t0)/ve.stepDur);for(;e.sched<i;)e.mode==="smash"?on.schedule(++e.sched):Tx(++e.sched);const s=e.events.filter(r=>r.t<=e.t);if(s.length&&(e.events=e.events.filter(r=>r.t>e.t),s.forEach(r=>r.fn())),e.gifts=e.gifts.filter(r=>e.v<r.from+r.life),e.mode==="smash"){on.tick(n),e.strokes=e.strokes.filter(r=>r.s1===null||r.s1>e.v-5);return}e.loops=e.loops.filter(({n:r,s:o,voice:l})=>{const a=(ve.now-ve.t0)/ve.stepDur-o;return a>0&&l.to(Vn(r,a),ve.now),a<r.len}),e.mode==="play"&&Ex(e),Sx(e,n),e.strokes=e.strokes.filter(r=>r.s1===null||r.s1>e.v-5)}function Sx(n,e){const t=n.held,i=n.arrow&&n.t-n.arrowAt>.2,s=n.x;if(n.hop*=Math.exp(-e*16),n.auto&&n.v>n.auto.s+n.auto.n.len&&(n.auto=null),t){if(ht(t.ch)){n.x+=(t.start-n.x)*(1-Math.exp(-e*45));return}i&&(t.target=Hn(t.target+n.arrow*7*e)),n.x+=(t.target-n.x)*(1-Math.exp(-e*(t.bent?15:45))),t.bent&&(t.voice.to(n.x,ve.now),Math.abs(n.x-s)>1e-4&&t.pts.push([Math.max(0,n.v-t.S),n.x])),t.trail.push([n.v,t.bent?n.x:t.start]),t.take&&n.rounds[0]&&n.v>n.rounds[0].w+n.L-1.2&&Au(n,t),bx(n,t)}else if(n.auto){const r=n.v-n.auto.s;n.x+=(Vn(n.auto.n,r)-n.x)*(1-Math.exp(-e*60)),n.auto.n.pts&&n.auto.voice.to(Vn(n.auto.n,(ve.now-ve.t0)/ve.stepDur-n.auto.s),ve.now)}else{const r=n.t-n.steered>1.2,o=et.ride.shape(n.v,{});i&&(n.vx+=(n.arrow*10-n.vx)*(1-Math.exp(-e*10)),n.steered=n.t),r&&(n.vx+=(-Math.sin(o.roll)*9-o.k*55*(n.x-(fe.lanes-1)/2))*e),n.vx*=Math.exp(-e*(r?.8:i?0:9)),n.x+=n.vx*e,(n.x<0||n.x>fe.lanes-1)&&(n.x=Hn(n.x),n.vx*=-.6)}}function bx(n,e){const t=e.note,i=n.v-e.S;if(!t)return;if(n.mode==="create"){if(i>=n.L-t.s)return Ai();_l(n.route.notes,t,Math.max(1,Math.round(i))),e.bent&&(t.pts=e.pts);return}const s=n.v-t.step,r=n.v-(e.seen??n.v);if(e.seen=n.v,s>t.len+Ml){Ru(t,!0);return}if(s<0||s>t.len)return;const o=[-.7,-.35,0,.35,.7].map(a=>Vn(t,Math.max(0,s+a))),l=n.x>Math.min(...o)-.45&&n.x<Math.max(...o)+.45;l&&(t.good+=r),e.stroke.stray=!l}function Ex(n){for(const e of n.notes){if(e.step>n.v||n.over)break;e.state!=="ahead"||(n.v-e.step)*ve.stepDur<vu||(e.state="missed",n.combo=0,ht(e.ch)&&(n.silent=!0),et.drop(e.lane,e.ch),Zs(-.16),Ks("missed","bad"))}if(n.over||n.rounds[0]&&n.v>=n.rounds[0].w+n.L-1&&_x(n),n.notes=n.notes.filter(e=>e.step+e.len>n.v-5),n.over)n.v>n.finale.to+9&&Nx(n);else{const e=n.rounds[0],t=Mu(n,e);oe("fill").style.transform=`scaleX(${Math.min(1,t/100)})`,oe("round").textContent=`${bt[e.layer.ch].name} ${"●".repeat(e.k)}${"○".repeat(Qo[n.route.bars]-e.k)}`;const i=n.scores.length?[yu(n.scores)]:e.notes.some(s=>s.state!=="ahead")?[t]:[];rr(oe("stars"),ii(ga([...n.done.map(s=>s.pct),...i])))}}let qs=localStorage.getItem("lanesong.drums")!=="free";function Tx(n){const e=he,t=ve.stepTime(n);if(n<0){n%4===0&&(ve.tick(t,n===-Kr),e.mode==="play"&&Ms(t,()=>Ht(String(-n/4),380)));return}const i=r=>{const o=Qt(ve,r.ch,r.lane,Math.max(ve.now+.002,t),n),l={n:r,s:n,voice:o,stroke:{s0:n,s1:n+(ht(r.ch)?.8:r.len-.1),ch:r.ch,at:a=>Vn(r,a-n)}};o.stop(t+(r.len-.1)*ve.stepDur),Ms(t-.04,()=>{he.held||(he.auto=l,he.hop=1)}),Ms(t,()=>{r.state="hit",he.auto===l&&he.strokes.push(l.stroke),et.strike(r.lane,r.ch,.7)})};if(e.mode==="play"){Su(n);const r=qs&&!e.silent&&e.notes.find(o=>o.on===n);r&&ht(r.ch)&&r.state==="ahead"&&(Qt(ve,r.ch,r.lane,Math.max(ve.now+.002,t),n),r.rung=!0);return}const s=e.held&&!ht(e.held.ch);for(const r of e.route.notes)r.s!==n%e.L||r.born===n||(r.ch!==e.ch?el(r,n,t):s||i(r));oe("tick").checked&&n%4===0&&ve.tick(t,n%16===0)}function wx(n){const e=[],t=n.route.notes.filter(i=>i.ch===n.ch);for(let i=Math.max(0,Math.floor(n.v/n.L)-1);i*n.L<n.v+dn;i++)for(const s of t){const r=i*n.L+s.s,o=ve.swung(r);e.push({step:o,len:s.len,lane:s.lane,ch:s.ch,pts:s.pts,state:o<n.v||r===s.born?"hit":"ahead"})}return e}function Ax(n){const e=Math.round(ga(n.done.map(s=>s.pct))),t=ii(e),i=t>0;n.over={won:i,pct:e,stars:t},oe("round").textContent="all together",rr(oe("stars"),t),n.mood=i?t/5:-1,i?(et.celebrate(),et.kick=1,Ht(t===5?"he is in bliss":"he lets you pass",2600,"good")):(et.wrath(),Ht("he is not pleased",2600,"lose"))}let Qc=0;function Pu(){requestAnimationFrame(Pu);const n=performance.now(),e=(n-Jc)/1e3,t=Math.min(.05,e);Jc=n,Gt==="playing"&&(yx(t),et.pace(e*1e3));const i=he,s=n/1e3;if(i){if(i.mode==="smash"?et.update(Gt==="paused"?0:t,{...on.scene(),spectrum:ve.getSpectrum(),stepDur:ve.stepDur}):et.update(Gt==="paused"?0:t,{vStep:i.v,x:i.x,ch:i.held?.ch??i.auto?.n.ch??i.ch,hop:Math.sin(i.hop*Math.PI)*1.6,hold:!!(i.held||i.auto),strokes:i.strokes,notes:i.mode==="play"?i.notes:wx(i),gifts:i.gifts,mood:i.mood,spectrum:ve.getSpectrum(),energy:.4+Math.abs(i.mood)*.4,stepDur:ve.stepDur}),i.mode==="create"?Dx(i):Gt==="playing"&&!Tn.on&&n-Qc>(et.level<2?45:120)&&(Qc=n,ku(i,oe("canvas"))),Ix(i.ch),Tn.on&&Gt==="playing"&&i.mode!=="create"){const r=i.mode==="smash"?on.pads():{n:fe.lanes};Cv(r.n,r.bad)}}else et.update(t,{vStep:s*3,x:4+Math.sin(s*.5)*3,ch:Math.floor(s/3)%7,spectrum:ve.ctx?ve.getSpectrum():Rx,energy:.2,stepDur:.2})}const Rx=new Uint8Array(256),bi=[];function Lu(n){const e=he.route;bi.push(JSON.stringify(e.notes)),bi.length>200&&bi.shift(),n(e.notes),e.notes.sort((t,i)=>t.s-i.s)}function Du(){if(he.keys=[],Ai(),!bi.length)return Ht("nothing to undo",700);he.route.notes=JSON.parse(bi.pop())}function Cx(n,e,t){const i=(n%he.L+he.L)%he.L;let s;return Lu(r=>{s=js(r,i,e,t),s.born=n}),s}const yl=(n,e)=>$o(n.filter(([t])=>t<=e+.5)).map(([t,i])=>[Math.round(t*100)/100,Math.round(i*100)/100]);function Px(n){!n.bent||ht(n.ch)||(n.note.pts=yl(n.pts,n.note.len),n.note.pts.every(([,e])=>Math.abs(e-n.start)<.3)&&delete n.note.pts)}const qi=oe("grid");let Wt=null;const Iu=n=>{const e=qi.getBoundingClientRect();return{u:Math.max(0,Math.min(he.L-.01,(n.clientX-e.left)/e.width*he.L)),l:Hn(fe.lanes-.5-(n.clientY-e.top)/e.height*fe.lanes)}},Uu=({u:n,l:e})=>he.route.notes.find(t=>t.ch===he.ch&&n>=t.s&&n<t.s+t.len&&Math.abs(Vn(t,n-t.s)-e)<.6);function Nu(n){const e=Iu(n),t=he.route.notes,i=Math.floor(e.u);if(Wt.erase){const l=Uu(e);l&&t.splice(t.indexOf(l),1);return}const s=Wt.note;if(ht(he.ch)){const l=Math.round(e.l);(!s||s.s!==i||s.lane!==l)&&(Wt.note=js(t,i,l,he.ch),eh(l));return}if(!s){Wt.note=js(t,i,Math.round(e.l),he.ch),Wt.raw=[],Wt.voice=eh(Math.round(e.l),!0);return}const r=e.u-s.s;if(r<0)return;for(;Wt.raw.length&&Wt.raw.at(-1)[0]>=r;)Wt.raw.pop();Wt.raw.push([r,e.l]),_l(t,s,Math.ceil(r));const o=yl([[0,s.lane],...Wt.raw],s.len);Wt.raw.some(([,l])=>Math.abs(l-s.lane)>.6)?s.pts=o:delete s.pts,Wt.voice.to(s.pts?e.l:s.lane,ve.now)}function eh(n,e){const t=Qt(ve,he.ch,n,ve.now+.003);return e||t.stop(ve.now+.2),t}qi.onpointerdown=n=>{Ai(),bi.push(JSON.stringify(he.route.notes)),Wt={erase:!!Uu(Iu(n))},qi.setPointerCapture(n.pointerId),Nu(n)};qi.onpointermove=n=>{if(Wt)for(const e of n.getCoalescedEvents?.().length?n.getCoalescedEvents():[n])Nu(e)};qi.onpointerup=qi.onpointercancel=()=>{Wt?.voice?.stop(ve.now+.05),Wt=null};const Ni=document.createElement("canvas");function Lx(n,e,t){const i=[n,e,t,fe.lanes].join();if(Ni.key===i)return Ni;Ni.key=i,Ni.width=n,Ni.height=e;const s=Ni.getContext("2d"),r=n/t,o=e/fe.lanes;s.fillStyle="#f3ecda",s.fillRect(0,0,n,e),s.fillStyle="rgba(18,18,22,0.09)";for(let l=0;l<fe.lanes;l++)(fe.lanes>8?l%5===0:l%2)&&s.fillRect(0,e-(l+1)*o,n,o),s.fillRect(0,l*o,n,2);s.fillStyle="#121216";for(let l=1;l<t;l++){s.globalAlpha=l%16===0?1:l%4===0?.45:.1;const a=l%16===0?4:2;s.fillRect(l*r-a/2,0,a,e)}return Ni}function Fu(n,e){const t=n.getContext("2d"),i=Math.round(n.clientWidth*devicePixelRatio),s=Math.round(n.clientHeight*devicePixelRatio),r=i/e.L,o=s/fe.lanes;return(n.width!==i||n.height!==s)&&(n.width=i,n.height=s),t.globalAlpha=1,i&&s&&t.drawImage(Lx(i,s,e.L),0,0),t.globalAlpha=1,t.lineCap=t.lineJoin="round",{c:t,w:r,h:o,r:Math.min(o*.4,r*.9),X:l=>l*r,Y:l=>s-(l+.5)*o,head:()=>{e.v<0||(t.fillStyle="#121216",t.fillRect(e.v%e.L*r-3,0,6,s))}}}function nl({c:n,w:e,r:t,X:i,Y:s},r){for(const o of r){if(n.fillStyle=n.strokeStyle=bt[o.ch].color,ht(o.ch)){n.beginPath(),n.arc(i(o.s+.5),s(o.lane),t,0,7),n.fill();continue}const l=Math.min(t/e,.4),a=o.len-l;if(n.lineWidth=t*1.5,n.beginPath(),n.moveTo(i(o.s+l),s(Vn(o,l))),o.pts)for(let h=l;h<a;h+=.12)n.lineTo(i(o.s+h),s(Vn(o,h)));n.lineTo(i(o.s+a),s(Vn(o,a))),n.stroke()}}function Dx(n){const e=Fu(qi,n);e.c.globalAlpha=.25,nl(e,n.route.notes.filter(t=>t.ch!==n.ch)),e.c.globalAlpha=1,nl(e,n.route.notes.filter(t=>t.ch===n.ch)),e.head()}function ku(n,e,t=!1){const i=Fu(e,n),{c:s,r,X:o,Y:l}=i,a=Math.floor(n.v/n.L)*n.L;s.globalAlpha=.22,!t&&!n.over&&n.rounds&&nl(i,n.rounds[0].layer.notes);for(const h of n.paint){const c=f=>o(Math.max(0,f-h.base)),u=h.trail;if(s.globalAlpha=t?.6:h.base>=a?1:.3,s.fillStyle=s.strokeStyle=bt[h.ch].color,ht(h.ch)){s.beginPath(),s.arc(c(h.stroke.s0+.5),l(u[0][1]),h.stroke.stray?r*.4:r*.8,0,7),s.fill();continue}s.lineWidth=h.stroke.stray&&u.length<3?r*.4:r,s.beginPath(),s.moveTo(c(u[0][0]+.15),l(u[0][1]));for(let f=1;f<u.length;f+=3)s.lineTo(c(u[f][0]),l(u[f][1]));s.lineTo(c(u.at(-1)[0]),l(u.at(-1)[1])),s.stroke()}s.globalAlpha=1,t||i.head()}function Ou(){const n=he.route;oe("r-bpm-val").textContent=n.bpm,oe("r-swing-val").textContent=n.swing||0,document.querySelectorAll("[data-bars]").forEach(e=>e.classList.toggle("active",+e.dataset.bars===n.bars))}function Sl(n){const e=he.route;n(e);const t=he.ch;aa(e,"create"),he.ch=t,Ou()}document.querySelectorAll("[data-bars]").forEach(n=>n.onclick=()=>Sl(e=>{const t=+n.dataset.bars,i=e.bars;if(bi.length=0,t>i)for(let s=i;s<t;s+=i)e.notes.push(...e.notes.filter(r=>r.s<i*16).map(r=>({...r,s:r.s+s*16})));e.notes=e.notes.filter(s=>s.s<t*16).map(({born:s,...r})=>({...r,len:Math.min(r.len,t*16-r.s)})).sort((s,r)=>s.s-r.s),e.bars=t}));oe("r-bpm").oninput=n=>oe("r-bpm-val").textContent=n.target.value;oe("r-swing").oninput=n=>oe("r-swing-val").textContent=n.target.value;oe("r-swing").onchange=n=>Sl(e=>e.swing=+n.target.value);oe("r-bpm").onchange=n=>Sl(e=>e.bpm=+n.target.value);oe("r-name").oninput=n=>{he.route.name=n.target.value.slice(0,40)||"my route",oe("name").textContent=he.route.name};oe("r-name").onkeydown=n=>{(n.key==="Enter"||n.key==="Escape")&&n.target.blur()};const Bu=n=>({...n,notes:n.notes.map(({born:e,...t})=>t)}),sr=()=>{const n=Bu(he.route);return cu(n),n};oe("tick").onchange=n=>n.target.blur();oe("r-undo").onclick=n=>{n.target.blur(),Du()};oe("r-clear").onclick=n=>{n.target.blur(),Lu(e=>e.length=0)};oe("r-save").onclick=n=>{n.target.blur(),sr(),Ht("saved",900,"good")};oe("r-test").onclick=()=>{const n=Bu(he.route);n.notes.length&&sr(),ri(n,n)};oe("r-share").onclick=n=>{n.target.blur(),zu(sr())};oe("r-menu").onclick=()=>{he.route.notes.length&&sr(),Wu()};async function zu(n){const e=hu(n);try{await navigator.clipboard.writeText(e),Ht("code copied, send it to someone",2200,"good")}catch{if(he)return Ht("could not copy, try share in the menu",2600,"bad");oe("code").value=e,oe("code").select(),Ht("copy the code from the box",2600)}}function bl(n){oe("chips").replaceChildren(...n.map(e=>{const t=document.createElement("button");return t.dataset.ch=e,t.style.setProperty("--c",bt[e].color),t.innerHTML=`<b>${he.mode==="create"?bt[e].key:n.indexOf(e)+1}</b>${Ws(e)}`,t.onclick=()=>{t.blur(),Eu(e)},t}))}let th=-1;function Ix(n){if(!(th===n&&oe("chips").querySelector(".on"))){th=n;for(const e of oe("chips").children)e.classList.toggle("on",+e.dataset.ch===n)}}function rr(n,e){n.dataset.n!==String(e)&&(n.dataset.n=e,n.innerHTML=[1,2,3,4,5].map(t=>`<i class="${t<=e?"on":""}">★</i>`).join(""))}let nh=0,ih=0;function Ht(n,e=1200,t=""){oe("toast").textContent=n,oe("toast").className="show "+t,clearTimeout(nh),nh=setTimeout(()=>oe("toast").className="",e)}function Ks(n,e){oe("verdict").textContent=n,oe("verdict").className="show "+e,clearTimeout(ih),ih=setTimeout(()=>oe("verdict").className="",420)}function ar(n){for(const e of document.querySelectorAll(".overlay"))e.classList.toggle("hidden",e.id!==n)}function il(){he.keys=[],he.arrow=0,Ai(),Gt="paused",ve.ctx.suspend(),ar("pause")}async function Vu(){Gt==="paused"&&(he.lesson||await ve.ctx.resume(),he.t=ve.heardTime(),Gt="playing",ar(null))}function Ux(){if(ve.ctx.resume(),he.mode==="create"){const n=he.route;ir(n)}else ri(he.route,he.from)}function Nx(n){const{won:e,pct:t,stars:i}=n.over,s=Gn.indexOf(n.route);Gt="results",ve.panic(),s>=0&&lu(n.route.id,t);const r=e&&s>=0&&Gn[s+1];oe("results").dataset.end=e?"won":"lost",oe("res-title").textContent=["he wants more","he lets you pass","he is listening","he is pleased","he is moved","he is in bliss"][i],oe("res-sub").textContent=i<5?`${n.route.name}, ${t}%. ${i?"next":"first"} star at ${sa[i]}%`:`${n.route.name}, ${t}%`,rr(oe("res-stars"),i);const o=n.stats;oe("res-stats").innerHTML=Gu([...n.done.map(l=>[`${l.pct}%`,bt[l.ch].name]),null,[o.perfect,"perfect hits"],...o.long?[[`${o.full}/${o.long}`,"lines held"]]:[],[o.strays,"stray hits"],[o.best,"longest run"]]),Hu(n,r)}const Gu=n=>n.map(e=>e?`<div><b>${e[0]}</b><span>${e[1]}</span></div>`:"<i></i>").join("");function Fx(n,{title:e,sub:t,stats:i,save:s,name:r}){Gt="results",ve.panic(),oe("results").dataset.end=n.over.won?"won":"lost",oe("res-title").textContent=e,oe("res-sub").textContent=t,rr(oe("res-stars"),n.over.stars),oe("res-stats").innerHTML=Gu(i);const o=Gn[Gn.indexOf(n.route)+1];Hu(n,n.over.won&&o?.smash&&o),oe("btn-next").textContent="next record",oe("btn-again").textContent=s?"from the start":"play again",s&&(oe("btn-next").textContent=`go on from the ${r}`,oe("btn-next").classList.remove("hidden"),oe("btn-next").onclick=()=>ri(n.route,null,s),oe("btn-again").classList.remove("go"))}function Hu(n,e){oe("btn-next").textContent="next route",oe("btn-again").textContent="play again",oe("btn-next").classList.toggle("hidden",!e),oe("btn-next").onclick=()=>ri(e),oe("btn-next").classList.add("go"),oe("btn-edit").classList.toggle("hidden",!n.from),oe("btn-edit").onclick=()=>ir(n.from),oe("btn-again").classList.toggle("go",!e),ar("results"),ku(n,oe("res-art"),!0)}function Wu(){ve.ctx&&(ve.ctx.resume(),ve.panic()),oe("toast").className=oe("verdict").className=oe("lesson").className="",Gt="menu",he=null,bi.length=0,et.setRoom("paper"),et.clear(),et.resize(0),hh(),et.layRoad(),oe("hud").classList.add("hidden"),oe("hud").classList.remove("party"),oe("encore").className="",ar("menu"),va()}function sh(n,e,t,i=[]){const s=document.createElement("div"),r=document.createElement("button");s.className="row",r.className="level",r.disabled=!t;const o=document.createElement("b"),l=document.createElement("small");return o.textContent=n,l.textContent=e,r.append(o,l),r.onclick=t,s.append(r,...i.map(([a,h])=>{const c=document.createElement("button");return c.textContent=a,c.onclick=h,c})),s}const rh=n=>n.smash?`${Ei[n.smash].says} · ${n.bpm} bpm`:`${n.bars} bar${n.bars>1?"s":""} · ${n.bpm} bpm · ${ru(n).map(e=>bt[e.ch].name).join(", ")||"empty"}`;function va(){const n=ia(),e=vl();oe("levels").replaceChildren(...Gn.filter(t=>t.smash||!Tn.phone).map((t,i)=>{const s=Gn.findIndex(o=>!o.smash),r=t.smash||Xv(Gn[i===s?0:i-1])||n[t.id]!==void 0;return sh(`${i+1}  ${t.name}`,r?`${rh(t)}${n[t.id]!==void 0?`  ${"★".repeat(ii(n[t.id]))}${"☆".repeat(5-ii(n[t.id]))}`:""}`:"finish the one before",r?()=>ri(t):null)})),oe("mine").replaceChildren(...e.map(t=>sh(t.name,rh(t),()=>ri(t),[["edit",()=>ir(t)],["share",()=>zu(t)],["delete",i=>{if(i.target.textContent!=="sure?"){i.target.textContent="sure?";return}qv(t.id),va()}]])))}oe("btn-new").onclick=()=>ir(xl());oe("code").onkeydown=n=>{n.key==="Enter"&&oe("btn-code").click()};oe("btn-learn").onclick=oe("btn-learn2").onclick=()=>{on.forget(),ri(Gn[0])};oe("btn-code").onclick=()=>{const n=uu(oe("code").value);if(!n)return Ht("that is not a route code",1600,"bad");cu(n),oe("code").value="",va(),Ht(`${n.name} added`,1400,"good")};const Xu=document.querySelectorAll(".picture"),qu=()=>Xu.forEach(n=>{n.textContent=`picture: ${et.picture}`});Xu.forEach(n=>{n.onclick=()=>{et.nextPicture(),qu()}});qu();oe("btn-resume").onclick=Vu;oe("btn-restart").onclick=oe("btn-again").onclick=Ux;oe("btn-menu").onclick=oe("btn-res-menu").onclick=()=>{he?.mode==="create"&&he.route.notes.length&&sr(),Wu()};window.lanesong={road:fe,playNote:Qt,ten:Hi,loaded:Nv,audio:ve,world:et,LEVELS:Gn,play:ri,create:ir,toCode:hu,fromCode:uu,newRoute:xl,get game(){return he},get state(){return Gt}};va();Pu();
