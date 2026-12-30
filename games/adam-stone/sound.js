// Everything you hear. Nothing is recorded: instruments, weather and rooms are all made here.
// SCORE has one entry for each scene (music, background, the size of the room); cueNow() picks the entry.
// Themes: the Name is D A Eb (first, middle, last), and without its D only a harsh A Eb is left. Father’s theme (D F A G F E) never comes to rest.
// Natan’s theme is G major, D G A B. The only full, settled ending in the music is the march’s.
function rainBuffer(c) {
  const sr = c.sampleRate, n = sr * 11, b = c.createBuffer(2, n, sr), L = b.getChannelData(0), Rr = b.getChannelData(1), r = rng(77);
  const drop = (at, f, len, v, bend) => { const pan = r(), m = len * sr | 0, gl = v * Math.sqrt(1 - pan), gr = v * Math.sqrt(pan); let ph = 0; for (let i = 0; i < m; i++) { const k = i / m, e = Math.min(1, i / (sr * .0012)) * Math.exp(-k * 5.5) * (1 - k); ph += 2 * Math.PI * f * (1 + bend * k) / sr; const y = Math.sin(ph) * e, j = (at + i) % n; L[j] += y * gl; Rr[j] += y * gr; } };
  for (let i = 0; i < 11 * 260; i++) drop(r() * n | 0, 900 + r() * r() * 4200, .004 + r() * .008, .012 + r() ** 5 * .11, -.25);
  for (let i = 0; i < 11 * 7; i++) drop(r() * n | 0, 420 + r() * 700, .03 + r() * .04, .03 + r() * .06, .5 + r() * .5);
  for (const d of [L, Rr]) { let a = 0, q = 0; const w = new Float32Array(n + sr); for (let i = 0; i < w.length; i++) { a += ((r() * 2 - 1) - a) * .09; q += (a - q) * .004; w[i] = (a - q) * .05; } for (let i = 0; i < n; i++) { const k = Math.min(1, i / sr); d[i] += w[i] * Math.sqrt(k) + (i < sr ? w[n + i] * Math.sqrt(1 - k) : 0); } } // the wash loops without a seam
  return b;
}

// ---- instruments: struck and plucked ones are worked out once per note ---------------------------
const hz = n => { const m = /^([A-G])([b#]?)(\d)$/.exec(n); return 440 * 2 ** ((({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 })[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12 - 69) / 12); };
const BUF = {}, buf = (key, sr, secs, ch, fill) => BUF[key + sr] ||= (() => { const b = new AudioBuffer({ length: secs * sr | 0, numberOfChannels: ch, sampleRate: sr }); fill(...Array.from({ length: ch }, (_, i) => b.getChannelData(i)), sr); return b; })();
function partials(d, sr, f, list) { for (const [ratio, amp, dec] of list) { const w = 2 * Math.PI * f * ratio / sr; if (w > 2.6) continue; const c = 2 * Math.cos(w); let a = 0, b = Math.sin(w), e = amp; const k = Math.exp(-1 / (dec * sr)); for (let i = 0; i < d.length; i++) { d[i] += a * e; e *= k; const n = c * b - a; a = b; b = n; } } const at = sr * .003 | 0, end = sr * .08 | 0; for (let i = 0; i < at; i++) d[i] *= i / at; for (let i = 0; i < end; i++) d[d.length - 1 - i] *= i / end; }
function string(d, sr, f, bright, sustain, r, det = 1) { const N = sr / (f * det) - .5, n = N | 0, fr = N - n, q = new Float32Array(n + 2); let l = 0; for (let i = 0; i < q.length; i++) { l += ((r() * 2 - 1) - l) * bright; q[i] = l; } let p = 0, last = 0; const k = Math.exp(-1 / (f * sustain)); for (let i = 0; i < d.length; i++) { const a = q[p], b = q[(p + 1) % (n + 1)], y = a + (b - a) * (1 - fr); d[i] += y; q[p] = (y * .5 + last * .5) * k; last = y; p = (p + 1) % (n + 1); } const end = sr * .1 | 0; for (let i = 0; i < end; i++) d[d.length - 1 - i] *= i / end; }
const STRUCK = {
  cimb: [2.6, (d, sr, f, r) => { string(d, sr, f, .75, 1.1, r); string(d, sr, f, .75, 1, r, 1.0025); }, .5], harp: [2.8, (d, sr, f, r) => string(d, sr, f, .28, 1.3, r), 1.1], pizz: [1, (d, sr, f, r) => string(d, sr, f, .2, .28, r), 1.7],
  piano: [3.6, (d, sr, f) => partials(d, sr, f, [1, 2, 3, 4, 5, 6, 7, 8].map(n => [n * Math.sqrt(1 + n * n * .0004), .5 / n ** 1.7, Math.min(2.2, 260 / f + .5) / (1 + n * .45)])), .7],
  cafe: [1.8, (d, sr, f) => { const p = [1, 2, 3, 4, 5, 6, 7].map(n => [n * Math.sqrt(1 + n * n * .0009), .34 / n ** 1.1, .8 / (1 + n * .4)]); partials(d, sr, f, [...p, ...p.map(([a, b, c]) => [a * 1.004, b * .6, c])]); }, .5], // a tired upright
  box: [2.2, (d, sr, f) => partials(d, sr, f, [[1, .5, .8], [3.01, .16, .3], [6.3, .06, .1]]), .6], vibe: [3.6, (d, sr, f) => { partials(d, sr, f, [[1, .5, 1.4], [4, .1, .35], [10, .03, .06]]); for (let i = 0; i < d.length; i++) d[i] *= 1 + .18 * Math.sin(i / sr * 2 * Math.PI * 4.6); }, .6],
  toll: [6, (d, sr, f) => partials(d, sr, f, [[.5, .3, 3], [1, .4, 2.2], [1.19, .25, 1.6], [1.5, .15, 1.2], [2, .3, 1], [2.51, .1, .6], [3.01, .1, .4]]), .6],
  drum: [.9, (d, sr) => { let ph = 0, l = 0; for (let i = 0; i < d.length; i++) { const t = i / sr; ph += 2 * Math.PI * (52 + 46 * Math.exp(-t * 26)) / sr; l += ((Math.random() * 2 - 1) - l) * .06; d[i] = Math.sin(ph) * Math.exp(-t * 6) * .8 + l * Math.exp(-t * 34) * 1.2; } }, 1]
};
const BOWED = { // wave, copies out of tune, filter, attack, release, vibrato
  cello: [[1, .8, .6, .5, .34, .3, .2, .16, .12, .1, .07, .05], [-3, 3], f => Math.min(1500, 380 + f * 2.6), .28, .5, 5, .3], pad: [[1, .7, .5, .35, .28, .2, .15, .1, .07], [-7, 0, 7], f => 420 + f * 1.1, 1.5, 1.9, 3, .22],
  clar: [[1, .03, .62, .05, .34, .05, .16, .04, .08], [0], f => 700 + f * 2.2, .07, .16, 4, .34], reed: [[1, .75, .5, .55, .3, .32, .18, .16, .1], [-5, 6], f => 600 + f * 1.8, .13, .22, 0, .2], choir: [[1, .8, .55, .3, .16, .1, .06], [-9, -2, 5, 10], f => 640 + f * .7, .7, 1.1, 5, .16]
};
const WAVES = new WeakMap(); function wave(c, name) { let m = WAVES.get(c); if (!m) WAVES.set(c, m = {}); return m[name] ||= (() => { const h = [0, ...BOWED[name][0]]; return c.createPeriodicWave(new Float32Array(h.length), new Float32Array(h)); })(); }
function struck(c, to, t, name, f, v) { const [len, make, g0] = STRUCK[name], s = c.createBufferSource(), g = c.createGain(); s.buffer = buf(name + f.toFixed(1), c.sampleRate, len, 1, (d, sr) => make(d, sr, f, rng(f * 10 | 0))); g.gain.value = v * g0; s.connect(g).connect(to); s.start(t); }
function bowed(c, to, t, name, f, len, v) {
  const [, det, cut, at, rel, vib, g0] = BOWED[name], g = c.createGain(), lp = c.createBiquadFilter(), a = Math.min(at, len * .45), end = t + len + rel; lp.type = 'lowpass'; lp.frequency.value = cut(f); lp.Q.value = .4; lp.connect(g).connect(to); const V = v * g0 / Math.sqrt(det.length);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(V, t + a); g.gain.linearRampToValueAtTime(V * .8, t + Math.max(a + .02, len * .8)); g.gain.setTargetAtTime(0, t + len, rel / 4);
  let lfo; if (vib && len > .7) { lfo = c.createOscillator(); lfo.frequency.value = 4.7 + (f % 1) * .7; const d = c.createGain(); d.gain.setValueAtTime(0, t); d.gain.linearRampToValueAtTime(vib, t + Math.min(1.4, len * .7)); lfo.connect(d); lfo.start(t); lfo.stop(end); lfo = d; }
  for (const x of det) { const o = c.createOscillator(); o.setPeriodicWave(wave(c, name)); o.frequency.value = f; if (name === 'clar') { o.detune.setValueAtTime(-45, t); o.detune.linearRampToValueAtTime(x, t + .09); } else o.detune.value = x; if (lfo) lfo.connect(o.detune); o.connect(lp); o.start(t); o.stop(end); }
}
// ---- single sounds: a tone, a puff of air -----------------------------------------------------------
function ping(c, to, t, f, d, type, v, slide) { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.008, d / 4)); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(to); o.start(t); o.stop(t + d + .05); }
const hush = sr => buf('noise', sr, 3, 1, d => { let l = 0; for (let i = 0; i < d.length; i++) d[i] = l = l * .6 + (Math.random() * 2 - 1) * .4; });
function puff(c, to, t, d, f, v, q = 1, slide, at = .003) { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = hush(c.sampleRate); s.loop = true; b.type = 'bandpass'; b.frequency.setValueAtTime(f, t); if (slide) b.frequency.exponentialRampToValueAtTime(slide, t + d); b.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(.0008, t + Math.max(d, at + .01)); s.connect(b).connect(g).connect(to); s.start(t, Math.random() * 2); s.stop(t + d + .05); }

// ---- background that runs all the time ----------------------------------------------------------------
const seam = (d, w, k) => { const n = d.length, x = w.length - n; for (let i = 0; i < n; i++) { const q = Math.min(1, i / x); d[i] = (w[i] * Math.sqrt(q) + (i < x ? w[n + i] * Math.sqrt(1 - q) : 0)) * k; } };
const LOOPS = {
  rain: c => BUF['rain' + c.sampleRate] ||= rainBuffer(c),
  air: c => buf('air', c.sampleRate, 7, 2, (L, Q, sr) => { for (const d of [L, Q]) { const w = new Float32Array(d.length + sr); let a = 0, b = 0, e = 0; for (let i = 0; i < w.length; i++) { const n = Math.random() * 2 - 1; a = a * .99 + n * .05; b = b * .93 + n * .09; e = e * .6 + n * .1; w[i] = a + b + e; } seam(d, w, .5); } }),
  fire: c => buf('fire', c.sampleRate, 9, 2, (L, Q, sr) => { const r = rng(5), n = L.length; for (let k = 0; k < 9 * 13; k++) { const at = r() * n | 0, len = (.002 + r() * .012) * sr | 0, v = r() ** 4 * .5 + .02, p = r(); let l = 0; for (let i = 0; i < len; i++) { l = l * .45 + (r() * 2 - 1) * .55; const y = l * v * (1 - i / len) ** 2; L[(at + i) % n] += y * (1 - p); Q[(at + i) % n] += y * p; } } }),
  murmur: c => buf('murmur', 12000, 9, 2, (L, Q, sr) => { const r = rng(31), n = L.length; for (let k = 0; k < 15; k++) { const base = 88 + r() * 125, p = r(); let i = 0; while (i < n) { if (r() < .16) { i += r() * sr * 1.6 | 0; continue; } const len = (.09 + r() * .17) * sr | 0, f = base * (.88 + r() * .3), fm = 330 + r() * 700, v = .012 + r() * .02; for (let h = 1; h < 9; h++) { const a = v * Math.exp(-(((f * h - fm) / 260) ** 2)) + v * .12 / h; if (a < .0008) continue; const w = 2 * Math.PI * f * h / sr; for (let j = 0; j < len && i + j < n; j++) { const y = Math.sin(w * j) * a * Math.sin(Math.PI * j / len); L[i + j] += y * (1 - p); Q[i + j] += y * p; } } i += len + r() * .05 * sr | 0; } } })
};
function bed(c, to, kind, v, x) { // returns the parts that have to be stopped later
  const run = [], g = c.createGain(); g.gain.value = v; g.connect(to); const osc = (f, type, dest, amt) => { const o = c.createOscillator(), k = c.createGain(); o.type = type; o.frequency.value = f; k.gain.value = amt; o.connect(k).connect(dest); o.start(); run.push(o); };
  const loop = (name, rate = 1) => { const s = c.createBufferSource(); s.buffer = LOOPS[name](c); s.loop = true; s.playbackRate.value = rate; s.start(0, Math.random() * 5); run.push(s); return s; }, filt = (type, f, q = .5) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
  if (kind === 'rain') loop('rain').connect(filt('lowpass', x, .2)).connect(g);
  if (kind === 'wind') { const b = filt('bandpass', x || 320, 1.6), k = c.createGain(); k.gain.value = .55; loop('air', .8).connect(b).connect(k).connect(g); osc(.071, 'sine', b.frequency, 150); osc(.113, 'sine', k.gain, .3); osc(.047, 'sine', k.gain, .22); }
  if (kind === 'water') { const b = filt('bandpass', 420, .5), k = c.createGain(); k.gain.value = .6; loop('air', 1.1).connect(b).connect(k).connect(g); osc(.19, 'sine', k.gain, .25); osc(.31, 'sine', b.frequency, 90); }
  if (kind === 'room') loop('air', .5).connect(filt('lowpass', x || 170)).connect(g);
  if (kind === 'fire') { loop('fire').connect(g); const k = c.createGain(); k.gain.value = .1; loop('air', .7).connect(filt('lowpass', 260)).connect(k).connect(g); osc(.9, 'sine', k.gain, .05); }
  if (kind === 'murmur') loop('murmur', x || 1).connect(filt('lowpass', 1500)).connect(g);
  if (kind === 'light') { const b = filt('bandpass', 400, .6); b.connect(g); osc(100, 'sawtooth', b, .5); osc(100.4, 'square', b, .15); } // a strip light
  if (kind === 'line') { osc(133, 'sine', g, .5); loop('air', 1.6).connect(filt('bandpass', 1500, 1.4)).connect(g); }
  if (kind === 'engine') { const b = filt('lowpass', 150), k = c.createGain(); k.gain.value = .7; b.connect(k).connect(g); osc(41, 'sawtooth', b, .6); osc(61.7, 'sawtooth', b, .3); osc(10.2, 'sine', k.gain, .28); }
  if (kind === 'steam') { const k = c.createGain(); k.gain.value = .5; loop('air', 1.9).connect(filt('highpass', 1600)).connect(k).connect(g); osc(.13, 'sine', k.gain, .4); }
  if (kind === 'pulse') { const k = c.createGain(); k.gain.value = .5; k.connect(g); osc(55, 'sine', k, .8); osc(.55, 'sine', k.gain, .5); }
  return run;
}
// ---- background that happens now and then ---------------------------------------------------------------
const EVENTS = {
  tick: (c, o, t, n) => { ping(c, o, t, n % 2 ? 1750 : 2150, .018, 'triangle', .5); puff(c, o, t, .012, 3200, .5, 3); ping(c, o, t, n % 2 ? 300 : 340, .05, 'sine', .3); },
  drip: (c, o, t) => { const f = 700 + Math.random() * 700; ping(c, o, t, f, .07, 'sine', .8, f * 1.7); ping(c, o, t + .09, f * .8, .05, 'sine', .25, f * 1.5); },
  chime: (c, o, t) => { for (let i = 0; i < 2 + Math.random() * 2; i++) struck(c, o, t + i * 2.3, 'toll', 220, .8); },
  tram: (c, o, t) => { puff(c, o, t, 5, 180, 1, .7, 120, 2); for (const x of [1.4, 1.75]) { ping(c, o, t + x, 1180, .5, 'sine', .12); ping(c, o, t + x, 2710, .25, 'sine', .05); } },
  type: (c, o, t) => { let x = t; for (let i = 0; i < 7 + Math.random() * 12; i++) { puff(c, o, x, .022, 1500 + Math.random() * 500, .8, 2.5); ping(c, o, x, 240, .025, 'triangle', .3); x += .09 + Math.random() * .13 + (Math.random() < .12 ? .35 : 0); } if (Math.random() < .5) ping(c, o, x + .1, 2350, .5, 'sine', .15); },
  pipe: (c, o, t) => { for (let i = 0; i < 1 + Math.random() * 3; i++) { ping(c, o, t + i * .21, 392, .4, 'triangle', .4); ping(c, o, t + i * .21, 1046, .16, 'sine', .2); } },
  boots: (c, o, t) => { for (let i = 0; i < 9; i++) { const v = Math.sin(Math.PI * (i + .5) / 9); ping(c, o, t + i * .62, 92, .09, 'sine', .7 * v, 58); puff(c, o, t + i * .62, .04, 700, .5 * v); } },
  owl: (c, o, t) => { for (const [x, d] of [[0, .3], [.55, .14], [.75, .14], [.95, .5]]) { const g = c.createGain(); g.connect(o); bowed(c, g, t + x, 'clar', 380, d, .7); } },
  dog: (c, o, t) => { for (let i = 0; i < 2 + Math.random() * 3; i++) { const x = t + i * (.42 + Math.random() * .1); ping(c, o, x, 430, .1, 'sawtooth', .3, 270); puff(c, o, x, .1, 850, .6, 1.5); } },
  crow: (c, o, t) => { for (let i = 0; i < 3; i++) { ping(c, o, t + i * .42, 620, .2, 'sawtooth', .22, 470); puff(c, o, t + i * .42, .2, 1500, .6, 2); } },
  creak: (c, o, t) => { let x = t; for (let i = 0; i < 24; i++) { ping(c, o, x, 190 + i * 5, .02, 'triangle', .5); puff(c, o, x, .012, 900 + i * 25, .5, 5); x += .035 - i * .0007 + Math.random() * .008; } },
  cup: (c, o, t) => { const f = 2300 + Math.random() * 1400; for (const x of [0, .07 + Math.random() * .1]) { ping(c, o, t + x, f, .14, 'sine', .4); ping(c, o, t + x, f * 2.31, .07, 'sine', .2); } },
  pop: (c, o, t) => { puff(c, o, t, .05, 900, 1, 1.5); puff(c, o, t + .03, .3, 500, .2); }, gust: (c, o, t) => puff(c, o, t, 4.5, 260, 1, 1.3, 520, 2),
  leaves: (c, o, t) => { for (let i = 0; i < 9; i++) puff(c, o, t + i * .13 + Math.random() * .1, .1, 3000 + Math.random() * 1500, .3 * Math.sin((i + 1) / 10 * Math.PI), 1.5, 0, .03); },
  far: (c, o, t) => { bowed(c, o, t, 'reed', 311, 1.1, .5); bowed(c, o, t, 'reed', 392, 1.1, .4); puff(c, o, t + 1, 6, 140, .8, .8, 110, 2.5); }, // a train a long way off
  shuffle: (c, o, t) => { for (let i = 0; i < 14; i++) puff(c, o, t + i * .16 + Math.random() * .12, .07, 900 + Math.random() * 900, .3 + Math.random() * .3, 1, 0, .015); }, clack: (c, o, t) => { for (const x of [0, .13, .62, .75]) { puff(c, o, t + x, .06, 300, 1, 1.2); ping(c, o, t + x, 74, .08, 'sine', .5, 50); } }
};
// ---- rooms: how long a sound hangs in the air ------------------------------------------------------------
const SPACE = { room: [.5, .35], hall: [1.7, .5], stone: [3, .4], out: [1.1, .25], dead: [.16, .5] }; // seconds, brightness
const space = (c, k) => buf('ir' + k, c.sampleRate, SPACE[k][0] * 1.4, 2, (L, Q, sr) => { const [len, br] = SPACE[k]; for (const d of [L, Q]) { let l = 0, e = 0; for (let i = 0; i < d.length; i++) { const t = i / sr; l += ((Math.random() * 2 - 1) - l) * Math.max(.03, br * Math.exp(-t / len * 1.8)); d[i] = l * Math.exp(-t * 5.5 / len) * (k === 'out' && t < .07 ? 0 : Math.min(1, t / .008)); e += d[i] * d[i]; } const n = .75 / Math.sqrt(e); for (let i = 0; i < d.length; i++) d[i] *= n; } });

// ---- the score ---------------------------------------------------------------------------------------------
// music: [instrument, loudness, notes (name:beats, + joins a chord, - is a rest), pan]; bed: { kind: [loudness, tone] }; now: [event, loudness, seconds between, steady?]
const CHORD = { F: 'F2 A3+C4', Bb: 'Bb2 Bb3+D4', C: 'C3 Bb3+E4', Dm: 'D3 A3+F4' }, oom = s => s.split(' ').map(k => { const [b, c] = CHORD[k].split(' '); return `${b}:1 ${c}:1 ${c}:1`; }).join(' ');
const FATHER = 'D4:2 F4:1 A4:3 G4:1 F4:1 E4:4 -:4 D4:2 F4:1 Bb4:3 A4:1 G4:1 E4:4 -:4', down = (s, n) => s.replace(/([A-G][b#]?)(\d)/g, (_, a, o) => a + (+o + n));
const SCORE = {
  title: { bpm: 63, in: 'hall', wet: .4, bed: { rain: [.8, 2600], water: [.05] }, now: [['chime', .025, 50]], music: [
    ['cimb', .8, 'D4:1 F#4:1 G4:1 A4:2 -:1 Bb4:1 A4:1 G4:1 F#4:2 -:1 G4:1 F#4:1 Eb4:1 D4:3 -:3 A4:1 Bb4:.5 A4:.5 G4:1 F#4:2 -:1 G4:1 A4:.5 G4:.5 F#4:1 Eb4:2 -:1 D4:1 Eb4:1 F#4:1 D4:3 -:6', -.2], ['cello', .5, 'D2+A2:12 D2+A2:9 D2+A2:6 C2+G2:6 D2+A2:12', .15], ['vibe', .3, '-:18 D5:1 A5:1 Eb6:3 -:22', .4]] },
  studio: { bpm: 56, in: 'room', wet: .3, bed: { rain: [.85, 1100], room: [.05] }, now: [['tick', .018, 1, 1]], music: [
    ['piano', .8, 'D4:1 F4:1 E4:1 A3:3 -:2 D4:1 F4:1 G4:1 E4:3 -:2 F4:1 E4:1 D4:1 C4:2 Bb3:3 A3:4 -:12', .1], ['piano', .5, 'D3:4 A2:4 Bb2:4 A2:4 G2:4 Bb2:4 A2:4 D3:12', -.15]] },
  bubble: { bpm: 50, in: 'hall', wet: .5, bed: { rain: [.22, 420], pulse: [.028] }, music: [['piano', .55, 'A4:6 -:6 D5:2 E5:6 -:8 F4:8 -:4 A4:2 G4:6 -:10', 0], ['pad', .18, 'D3+A3:16 -:6 F3+C4:14 -:8', 0]] }, // he works, and the world goes away
  call: { bpm: 60, in: 'dead', wet: .1, bed: { rain: [.5, 700], line: [.014] }, music: [['cello', .28, '-:4 D2:12 -:8 Bb1:10 -:6', 0]] },
  grief: { bpm: 52, in: 'room', wet: .35, bed: { rain: [.7, 900], room: [.05] }, now: [['tick', .018, 1, 1]], music: [['piano', .7, FATHER + ' -:8', .1], ['pad', .3, 'D2+A2:8 A2+E3:8 Bb2+F3:8 C3+G3:8 D3+A3:8', 0]] },
  hall: { bpm: 60, in: 'hall', wet: .35, bed: { rain: [.6, 650], room: [.08] }, now: [['creak', .03, 24]], music: [['pizz', .6, 'D2:1 -:5 D2:.5 D2:.5 -:6 Eb2:1 -:8', -.1], ['pad', .25, 'D3+A3:10 -:6 Eb3+A3:8 -:6', 0]] },
  street: { bpm: 60, in: 'out', wet: .3, bed: { rain: [1.35, 3000], wind: [.12] }, music: [['pad', .3, 'D2+Eb3:9 -:5', 0], ['pizz', .6, 'D2:1 -:5 D2:.5 D2:.5 -:6', 0]] },
  study: { bpm: 52, in: 'room', wet: .4, bed: { rain: [.7, 900], room: [.06] }, now: [['tick', .035, 1.2, 1], ['chime', .02, 70], ['creak', .02, 40]], music: [
    ['cello', .6, 'D3:2 F3:1 A3:3 G3:1 F3:1 E3:4 -:4 D3:2 F3:1 Bb3:3 A3:1 G3:1 E3:4 -:4 A3:2 G3:1 F3:3 E3:1 D3:1 C#3:4 -:12', .1], ['pad', .24, 'D2+A2:8 A2+E3:8 Bb2+F3:8 C3+G3:8 F2+C3:6 A2+E3:6 D2+A2:12', -.1]] },
  office: { bpm: 72, in: 'hall', wet: .4, bed: { rain: [.35, 600], room: [.07, 220], light: [.004] }, now: [['tick', .014, 1, 1]], music: [
    ['vibe', .6, 'A4:1 C5:1 E5:1 D#5:3 -:2 A4:1 C5:1 E5:1 F5:2 E5:3 D5:1 B4:1 G#4:4 -:2 A4:4 -:4', .2], ['pizz', .6, 'A2:2 E3:2 -:4 A2:2 C3:2 -:4 B2:2 E2:2 -:4 A2:2 -:6', -.2]] },
  border: { bpm: 92, in: 'hall', wet: .35, bed: { light: [.012], room: [.1] }, now: [['boots', .06, 15]], music: [['drum', .35, 'D2:1 -:3 D2:.5 D2:.5 -:3', 0], ['pad', .3, 'D3+Eb3:12 -:4', 0]] },
  square: { bpm: 96, in: 'out', wet: .35, bed: { rain: [1.35, 3400] }, now: [['tram', .06, 38], ['chime', .03, 60]], music: [
    ['cimb', .42, 'D3:1 A3:1 F#4:1 D3:1 A3:1 F#4:1 C3:1 G3:1 Eb4:1 D3:1 A3:1 F#4:1', -.25], ['clar', .55, '-:24 A4:3 Bb4:1 A4:1 F#4:1 G4:2 Eb4:1 D4:3 F#4:2 G4:1 A4:3 C5:1 Bb4:1 G4:1 A4:3 D5:3 C5:1 Bb4:1 A4:1 G4:1 F#4:1 Eb4:1 D4:3 -:24', .2]] },
  lane: { bpm: 50, in: 'stone', wet: .4, bed: { rain: [1.35, 3000] }, now: [['drip', .05, 5], ['dog', .012, 45]], music: [['cimb', .5, 'A4:1 Eb5:5 -:10 D4:1 A4:1 Eb5:4 -:12 A4:1 Eb5:6 -:14', .2], ['cello', .38, 'D2+A2:14 -:3', -.1]] }, // the Name, mostly without its first letter
  door: { bpm: 60, in: 'stone', wet: .4, bed: { rain: [1.2, 2600] }, now: [['drip', .05, 4]], music: [['drum', .3, '-:3 D2:.4 D2:1.6 -:4', 0], ['cello', .35, 'D2+A2:10 -:2', 0]] },
  cemetery: { bpm: 50, in: 'out', wet: .5, bed: { rain: [1.2, 2600], wind: [.14] }, now: [['leaves', .06, 9], ['owl', .03, 32], ['chime', .02, 75]], music: [['choir', .5, 'D3+A3:8 -:4 D3+Bb3:6 C3+G3:6 D3+A3:8 -:8', 0], ['vibe', .25, '-:14 D4:2 A4:2 Eb5:6 -:18', .35]] },
  captain: { bpm: 80, in: 'out', wet: .3, bed: { rain: [1.25, 2800] }, now: [['drip', .04, 6]], music: [['clar', .5, 'D3:1 -:.5 Eb3:.5 D3:1 -:1 A2:2 -:2 F3:1 E3:1 Eb3:1 D3:3 -:6', .15], ['pizz', .65, 'D2:1 -:3 D2:1 -:2 A1:1', -.15]] },
  cellar: { bpm: 50, in: 'stone', wet: .55, bed: { room: [.12, 140], fire: [.1] }, now: [['drip', .08, 6]], music: [['reed', .42, 'D3+A3:6 Eb3+Bb3:3 D3+A3:7 C3+G3:4 D3+A3:8 -:6', -.1], ['harp', .4, '-:12 D4:2 A4:2 Eb5:6 -:20', .25]] },
  relic: { bpm: 50, in: 'stone', wet: .6, bed: { room: [.1, 140], fire: [.08] }, music: [['choir', .5, 'D3:3 A3:3 Eb4:6 -:6', 0], ['vibe', .4, '-:4 D5:1 A5:1 Eb6:4 -:8', .3]] },
  rabbi: { bpm: 54, in: 'stone', wet: .45, bed: { fire: [.34], wind: [.08, 240] }, now: [['dog', .012, 30]], music: [['cello', .6, 'D4:3 Eb4:1 F#4:2 Eb4:1 D4:3 -:4 F#4:2 G4:1 A4:3 G4:1 F#4:1 Eb4:3 -:5 D4:2 C4:1 Bb3:1 A3:5 -:8', .1], ['pad', .28, 'D2+A2:14 -:2', -.1]] },
  making: { bpm: 60, in: 'out', wet: .5, bed: { fire: [.3], wind: [.2, 260] }, now: [['dog', .02, 14], ['chime', .02, 40]], music: [['drum', .5, 'D2:1 -:3 D2:.5 D2:.5 -:2', 0], ['choir', .5, 'D3+A3:7 -:1 Eb3+A3:7 -:1 F#3+A3:7 -:1 G3+Bb3:7 -:1', 0]] },
  mob: { bpm: 126, in: 'out', wet: .4, bed: { fire: [.4], murmur: [.5, 1.35], wind: [.12] }, music: [['drum', .8, 'D2:1 D2:.5 D2:.5 D2:1 -:1', 0], ['cello', .7, 'A2+Eb3:7 -:1 Bb2+E3:7 -:1', 0], ['choir', .5, '-:4 A3+Eb4:10 -:2', 0]] }, // the Name with its first letter gone
  archive: { bpm: 92, in: 'dead', wet: .35, bed: { light: [.011], room: [.09, 200] }, now: [['type', .035, 11], ['pipe', .02, 26], ['boots', .025, 34]], music: [['pizz', .7, 'D2:1 F2:1 A2:1 -:1 Bb2:1 A2:1 F2:1 -:1 G2:1 A2:1 Bb2:1 -:1 A2:1 E2:1 C#2:1 -:5', -.15], ['clar', .36, '-:40 A3:3 G#3:1 A3:3 -:3 F3:2 E3:1 D3:4 -:3', .2]] },
  boy: { bpm: 58, in: 'hall', wet: .5, bed: { steam: [.05], murmur: [.045], room: [.08] }, now: [['far', .03, 26]], music: [['box', .7, down(FATHER, 1) + ' -:6', .1], ['pad', .2, 'D3+A3:8 A2+E3:8 Bb2+F3:8 C3+G3:8 D3+A3:6', 0]] },
  forger: { bpm: 66, in: 'room', wet: .35, bed: { light: [.007], room: [.08] }, music: [['clar', .5, down(FATHER, -1), -.25], ['piano', .5, '-:12 ' + FATHER.replace(/ -:4$/, ' -:24'), .3], ['pad', .18, 'D2+A2:16 Bb2+F3:8 C3+G3:8', 0]] }, // the same tune twice, and the second is a copy
  hills: { bpm: 48, in: 'out', wet: .5, bed: { wind: [.32, 360] }, now: [['crow', .03, 24], ['gust', .1, 17], ['dog', .008, 50]], music: [['harp', .6, 'D4:2 A4:2 E5:4 -:6 C4:2 G4:2 D5:4 -:8', .2], ['pad', .26, 'D3+A3:10 C3+G3:10 -:4', 0]] },
  village: { bpm: 76, in: 'out', wet: .35, bed: { wind: [.2, 280], fire: [.1] }, now: [['owl', .025, 30], ['dog', .012, 38], ['creak', .015, 33]], music: [['reed', .5, 'B4:2 A4:1 G4:2 D4:1 E4:2 G4:1 A4:3 B4:2 C5:1 B4:2 G4:1 A4:2 F#4:1 G4:3 -:36', .15], ['harp', .5, 'G2:1 D3:1 B3:1 G2:1 D3:1 B3:1 C3:1 G3:1 E4:1 D3:1 A3:1 F#4:1 G2:1 D3:1 B3:1 G2:1 D3:1 B3:1 D3:1 A3:1 F#4:1 G2:1 D3:1 B3:1 G2:1 D3:1 B3:1 G2:1 D3:1 B3:1', -.15]] },
  natan: { bpm: 96, in: 'room', wet: .35, bed: { fire: [.3], room: [.05] }, music: [['clar', .55, 'D4:.5 G4:.5 A4:.5 B4:1 -:.5 A4:.5 B4:.5 D5:2 -:2 E5:.5 D5:.5 B4:.5 G4:1 -:.5 A4:3 -:2 B4:.5 C5:.5 B4:.5 A4:1 -:.5 E4:1 F#4:1 G4:3 -:8', .15], ['harp', .5, 'G3:2 D4:2 B3:2 D4:2 C3:2 G3:2 D3:2 A3:2 G3:3 D3:2 G2:3 G2:4 D3:4', -.15]] },
  house: { bpm: 60, in: 'room', wet: .4, bed: { fire: [.5], room: [.05], wind: [.04, 240] }, now: [['pop', .06, 7], ['creak', .015, 28]], music: [['cello', .5, 'G3:3 B3:1 A3:2 G3:3 E3:1 D3:2 E3:3 G3:1 A3:2 D3:6 -:6', .1], ['harp', .4, 'G2:2 D3:2 B3:2 C3:2 G3:2 E4:2 A2:2 E3:2 C4:2 D3:2 A3:2 F#4:2 G2:2 D3:2 B3:2', -.15]] },
  loft: { bpm: 46, in: 'room', wet: .4, bed: { fire: [.07], wind: [.12, 260] }, now: [['creak', .02, 22], ['owl', .015, 40]], music: [['harp', .5, 'G4:2 D4:4 -:6 E4:2 B3:4 -:8', .1], ['pad', .18, 'G2+D3:12 -:4 C3+G3:10 -:4', 0]] },
  dawn: { bpm: 52, in: 'out', wet: .5, bed: { wind: [.18, 300] }, now: [['crow', .02, 22], ['far', .012, 45]], music: [['cello', .55, 'D3:1 G3:1 A3:1 B3:3 A3:1 B3:1 D4:4 -:4 E4:1 D4:1 B3:1 G3:3 A3:6 -:6', .1], ['pad', .26, 'G2+D3:8 E2+B2:8 C3+G3:6 D3+A3:12', -.1]] },
  crossing: { bpm: 52, in: 'out', wet: .5, bed: { wind: [.26, 340] }, now: [['crow', .025, 20]], music: [['harp', .5, 'D4:1 G4:1 A4:1 B4:5 -:12', .15], ['pad', .24, 'G2+D3:14 -:2 E2+B2:12 -:4', 0]] },
  caught: { bpm: 60, in: 'out', wet: .3, bed: { engine: [.06], wind: [.16] }, now: [['dog', .02, 16]], music: [['cello', .4, 'D2+Eb3:10 -:4', 0], ['drum', .28, 'D2:1 -:6', 0]] },
  colonel: { bpm: 60, in: 'room', wet: .3, bed: { light: [.006], room: [.08] }, now: [['tick', .05, 1, 1]], music: [['pizz', .7, 'D2:1 -:1 D2:1 -:1 Eb2:1 -:3', -.1], ['vibe', .35, 'A4:1 G#4:5 -:10 F4:1 E4:5 -:8', .2]] },
  cell: { bpm: 50, in: 'stone', wet: .5, bed: { room: [.13, 130], light: [.004], pulse: [.02] }, now: [['drip', .07, 4.5], ['pipe', .012, 30], ['boots', .03, 24]], music: [['harp', .22, '-:10 D4:1 G4:1 A4:1 B4:5 -:18', .3]] }, // Natan’s four notes, through a wall
  cold: { bpm: 52, in: 'stone', wet: .4, bed: { wind: [.2, 280] }, now: [['drip', .04, 9], ['tram', .035, 34], ['chime', .02, 55]], music: [['piano', .55, 'D4:2 F4:1 A4:5 -:8 G4:1 F4:1 E4:6 -:12', .1], ['pad', .22, 'D2+A2:14 -:4', 0]] },
  slavia: { bpm: 132, in: 'room', wet: .5, bed: { murmur: [.2], room: [.06] }, now: [['cup', .05, 3.5], ['tram', .03, 40]], music: [['cafe', .5, 'A4:2 C5:1 F5:2 E5:1 D5:2 C5:1 A4:3 Bb4:2 D5:1 C5:2 A4:1 G4:2 Bb4:1 A4:3 D5:2 F5:1 A5:2 G5:1 F5:2 E5:1 D5:3 Bb4:1 C5:1 D5:1 E5:2 C5:1 F5:3 -:3', .35], ['cafe', .26, oom('F F Bb F Bb F C F Dm Dm Bb Dm Bb C F F'), .3]] },
  truth: { bpm: 52, in: 'room', wet: .4, bed: { murmur: [.05], room: [.06] }, music: [['piano', .5, 'A4:6 -:4 F4:6 -:2 E4:8 -:8', .1], ['pad', .24, 'D3+A3:10 Bb2+F3:8 A2+E3:12 -:4', 0]] },
  march: { bpm: 54, in: 'out', wet: .55, bed: { murmur: [.24, .9], wind: [.1] }, now: [['shuffle', .06, 2.4]], music: [['choir', .6, 'D3+A3+F#4:4 G3+B3+D4:4 A3+C#4+E4:4 D3+A3+F#4:6 -:2 B2+F#3+D4:4 G2+D3+B3:4 A2+E3+C#4:4 D3+A3+D4:6 -:6', 0], ['cello', .35, 'D2:4 G2:4 A2:4 D2:6 -:2 B1:4 G1:4 A1:4 D2:6 -:6', 0]] }
};
const LOUD = { title: 1.04, studio: .59, bubble: .87, call: 1.62, grief: .72, hall: 1.11, street: 1.17, study: 1.07, office: .68, border: .87, square: .83, lane: .99, door: 1.11, cemetery: .87, captain: .85, cellar: 1.36, relic: 1.20, rabbi: 1.19, making: .79, mob: .92, archive: .72, boy: .89, forger: .77, hills: 1.19, village: 1.15, natan: .80, house: .99, loft: 1.33, dawn: .94, crossing: 1.04, caught: 1.02, colonel: .94, cell: 2.00, cold: .85, slavia: 1.07, truth: 1.24, march: 1.12 }; // measured, so that no scene’s music jumps out

function cueNow() { // which scene are we hearing?
  const r = S.room, f = S.f, s = G.still && G.still.name, d = f.dir; if (G.cue) return G.cue;
  if (r !== 'title' && body.classList.contains('past')) return s === 'mob' ? 'mob' : s === 'yard' ? 'making' : 'rabbi';
  const by = { call: 'call', knock: 'door', recognise: 'door', opens: 'door', captain: 'captain', toe: 'relic', mouth: 'relic', mouthback: 'relic', boy: 'boy', men: 'forger', earback: 'forger', page40: 'forger', natan: 'natan', natandawn: r === 'crossing' ? 'crossing' : 'dawn', copy: 'caught', car: 'caught', colonel: 'colonel', colface: 'colonel', lilasad: 'truth', march: 'march' }[s]; if (by) return by;
  return { title: 'title', studio: G.view ? 'bubble' : f.called ? 'grief' : 'studio', hall: f.opened ? 'street' : f.called ? 'grief' : 'hall', study: 'study', office: 'office', square: 'square', lane: f.f10 ? 'cold' : f.out ? 'captain' : 'lane', cemetery: 'cemetery', cellar: 'cellar', archive: 'archive', strip: 'hills', village: f.dawn ? 'dawn' : 'village', house: d === 'loft' ? 'loft' : 'house', crossing: f.caught9 ? 'caught' : 'crossing', cell: d === 'bunk' || f.bag9 ? 'cell' : 'colonel', slavia: f.march ? f.knowsJ && d !== 'quay' ? 'truth' : 'march' : 'slavia' }[r] || 'cellar';
}
const parse = s => s.trim().split(/\s+/).map(x => { const [n, b] = x.split(':'); return [n === '-' ? null : n.split('+').map(hz), +b]; });
class Scene { // one scene’s sound, started and faded as a whole
  constructor(c, out, name, t, only) {
    const q = SCORE[name]; Object.assign(this, { c, name, q, run: [], beat: 60 / q.bpm }); const gain = v => { const g = c.createGain(); g.gain.value = v; return g; };
    this.out = gain(1); this.out.connect(out); this.verb = c.createConvolver(); this.verb.normalize = false; this.verb.buffer = space(c, q.in); this.wet = gain(q.wet); this.verb.connect(this.wet).connect(this.out);
    this.mus = gain(only === 'bed' ? 0 : .42 * (LOUD[name] || 1)); this.duck = gain(1); this.mus.connect(this.duck).connect(this.out); this.duck.connect(this.verb); this.air = gain(only === 'music' ? 0 : 1); this.air.connect(this.out); this.far = gain(only === 'music' ? 0 : 1); this.far.connect(this.out); this.far.connect(this.verb);
    for (const [k, [v, x]] of Object.entries(q.bed || {})) this.run.push(...bed(c, this.air, k, v, x));
    this.parts = (q.music || []).map(([inst, v, s, pan]) => { const p = c.createStereoPanner(); p.pan.value = pan || 0; p.connect(this.mus); return { inst, v, notes: parse(s), i: 0, at: t + 1.2, to: p }; });
    this.evs = (q.now || []).map(([k, v, gap, steady]) => { const p = c.createStereoPanner(), g = gain(v * 1.6); p.pan.value = steady ? -.35 : 0; g.connect(p).connect(this.far); return { k, gap, steady, n: 0, at: t + (steady ? .5 : gap * (.25 + Math.random() * .6)), to: g, p }; });
  }
  pump(until) {
    for (const p of this.parts) while (p.at < until) { const [f, b] = p.notes[p.i], len = b * this.beat, t = Math.max(this.c.currentTime, p.at + Math.random() * .018), v = p.v * (.86 + Math.random() * .22); if (f) f.forEach((x, k) => STRUCK[p.inst] ? struck(this.c, p.to, t + k * .012, p.inst, x, v) : bowed(this.c, p.to, t, p.inst, x, len * .96, v)); p.at += len; p.i = (p.i + 1) % p.notes.length; }
    for (const e of this.evs) while (e.at < until) { if (!e.steady) e.p.pan.setValueAtTime(Math.random() * 1.4 - .7, Math.max(this.c.currentTime, e.at)); EVENTS[e.k](this.c, e.to, Math.max(this.c.currentTime, e.at), e.n++); e.at += e.steady ? e.gap : e.gap * (.5 + Math.random()); }
  }
  end(t, len) { this.out.gain.cancelScheduledValues(t); this.out.gain.setValueAtTime(this.out.gain.value, t); this.out.gain.linearRampToValueAtTime(0, t + len); setTimeout(() => { for (const s of this.run) try { s.stop(); } catch { } this.out.disconnect(); this.verb.disconnect(); }, len * 1000 + 300); }
}
const A = {
  ctx: null, muted: false, scene: null,
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended' && !document.hidden) this.ctx.resume(); return; } const X = window.AudioContext || window.webkitAudioContext; if (!X) return;
    const c = this.ctx = new X(); this.out = c.createGain(); this.out.gain.value = this.muted ? 0 : .8; const lim = c.createDynamicsCompressor(); lim.threshold.value = -12; lim.knee.value = 10; lim.ratio.value = 5; lim.attack.value = .004; lim.release.value = .25; this.out.connect(lim).connect(c.destination);
    this.fx = c.createGain(); this.fx.connect(this.out); this.send = c.createGain(); this.send.gain.value = .55; this.fx.connect(this.send);
    this.echo = c.createDelay(1); this.echo.delayTime.value = .42; const fb = c.createGain(); fb.gain.value = .3; this.echo.connect(fb).connect(this.echo); const eg = c.createGain(); eg.gain.value = .3; this.echo.connect(eg).connect(this.out);
    document.addEventListener('visibilitychange', () => document.hidden ? c.suspend() : c.resume()); // quiet when the tab is out of sight
    this.mood(); setInterval(() => this.pump(), 100);
  },
  mood() { if (this.ctx) this.play(cueNow()); },
  play(name) { if (this.scene?.name === name) return; const c = this.ctx, t = c.currentTime, old = this.scene, s = this.scene = new Scene(c, this.out, name, t); s.out.gain.setValueAtTime(0, t); s.out.gain.linearRampToValueAtTime(1, t + (old ? 1.8 : 1)); old?.end(t, 2.2); try { this.send.disconnect(); } catch { } this.send.connect(s.verb); },
  pump() { const c = this.ctx; if (c.state !== 'running') return; const n = cueNow(); if (n === this.want) { if (n !== this.scene.name) this.play(n); } else this.want = n; this.scene.pump(c.currentTime + .5); const d = speaking ? .62 : 1; if (d !== this.scene.d) { this.scene.d = d; this.scene.duck.gain.setTargetAtTime(d, c.currentTime, .25); } }, // the music steps back while somebody speaks
  tone(f, d = .3, type = 'triangle', v = .15, at = 0, slide, echo) { if (!this.ctx) return; const t = this.ctx.currentTime + at; ping(this.ctx, this.fx, t, f, d, type, v, slide); if (echo) ping(this.ctx, this.echo, t, f, d, type, v * .6, slide); },
  hiss(d, f, v, at = 0, q = 1, slide, soft) { if (this.ctx) puff(this.ctx, this.fx, this.ctx.currentTime + at, d, f, v, q, slide, soft); },
  note(inst, n, v = .4, at = 0, len = 1) { if (!this.ctx) return; const t = this.ctx.currentTime + at, f = typeof n === 'number' ? n : hz(n); STRUCK[inst] ? struck(this.ctx, this.fx, t, inst, f, v) : bowed(this.ctx, this.fx, t, inst, f, len, v); },
  once(k, v = 1, at = 0) { if (!this.ctx) return; const g = this.ctx.createGain(); g.gain.value = v; g.connect(this.fx); EVENTS[k](this.ctx, g, this.ctx.currentTime + at, 0); }
};
const VOICE = { rabbi: 92, scribe: 205, adam: 150, lila: 215, judith: 190, captain: 98, sweeper: 235, keeper: 112, officer: 125, golem: 46, guard: 105, radio: 180 };
const vary = x => x * (.92 + Math.random() * .16); // no two footsteps the same
const sfx = {
  bell() { for (let i = 0; i < 26; i++) { const t = i * .042 + (i > 12 ? .5 : 0); A.tone(vary(1480), .09, 'triangle', .05, t); A.tone(2960, .05, 'sine', .03, t); } for (const t of [0, 1.05]) A.tone(1484, 1.1, 'sine', .07, t); },
  dial() { for (let i = 0; i < 6; i++) { A.hiss(.12, 1700, .1, i * .28, 2, 2600); for (let k = 0; k < 5; k++) { A.hiss(.012, 2600, .3, i * .28 + .1 + k * .03, 5); A.tone(420, .012, 'square', .03, i * .28 + .1 + k * .03); } } },
  tear() { for (let i = 0; i < 16; i++) A.hiss(.035, vary(3000 + i * 90), .5, i * .017, 1.5); A.hiss(.2, 1800, .4, .08); }, brush() { A.hiss(vary(.13), vary(3900), .1, 0, .8, 5200, .04); },
  knock() { for (const t of [0, .32, .64]) { A.tone(94, .22, 'sine', .8, t, 58); A.tone(187, .1, 'triangle', .22, t, 140); A.tone(1240, .16, 'sine', .035, t); A.tone(2090, .1, 'sine', .02, t); A.hiss(.045, 620, .8, t); } }, // wood, and the brass ring on it
  door() { let t = 0; for (let i = 0; i < 38; i++) { const f = 120 + i * 3 + Math.sin(i / 4) * 22; A.tone(f, .03, 'sawtooth', .05, t); A.hiss(.014, f * 6, .22, t, 6); t += .034 - i * .0004 + Math.random() * .007; } A.hiss(.7, 240, .35, .2, .8, 150, .2); },
  latch() { A.hiss(.016, 2600, .5, 0, 3); A.tone(980, .05, 'triangle', .05); A.hiss(.04, 1300, .5, .06, 2); A.tone(210, .09, 'triangle', .16, .06, 150); },
  stone() { for (let i = 0; i < 26; i++) A.hiss(.11, vary(150 + (i % 5) * 22), 1.1 * Math.sin((i + 1) / 27 * Math.PI) ** .5, i * .058, .9); A.tone(43, 1.7, 'triangle', .3, 0, 36); A.tone(56, .4, 'sine', .7, 1.55, 34); A.hiss(.25, 200, 1, 1.55); },
  turn() { for (let i = 0; i < 6; i++) A.hiss(.05, vary(330), .55, i * .036, 1.2); A.tone(82, .16, 'sine', .34, .2, 50); A.hiss(.03, 1400, .25, .21, 2); },
  snap() { A.hiss(.03, 1500, .5, 0, 1.5); A.tone(330, .05, 'triangle', .14, 0, 230); A.note('harp', 'A4', .22, .04); },
  get() { ['D4', 'F#4', 'A4', 'D5'].forEach((n, i) => A.note('harp', n, .26 + i * .03, i * .075)); }, stamp() { A.tone(84, .24, 'sine', .9, 0, 40); A.hiss(.07, 700, 1); A.hiss(.03, 1900, .4, .16, 2); },
  glass() { A.hiss(.08, 3800, .8); for (let i = 0; i < 16; i++) { const t = _h(i, 5) ** 1.6 * .8, f = 1700 + _h(i, 3) * 3600; A.tone(f, .1 + _h(i, 8) * .16, 'sine', .07, t); A.tone(f * 1.73, .06, 'sine', .03, t); } A.hiss(.35, 5400, .3, .03); },
  torches() { for (let i = 0; i < 14; i++) for (const k of [0, .06]) { const v = .12 + i * .028; A.tone(66, .1, 'sine', v, i * .21 + k * Math.random(), 44); A.hiss(.05, 380, v, i * .21 + k); } A.hiss(3, 420, .22, 0, .7, 700, 1.6); A.note('drum', 'D2', .8, 3); A.tone(170, .3, 'sawtooth', .12, 3, 90); },
  match() { A.hiss(.09, 3400, .4, 0, 1, 4600); A.hiss(.42, 2500, .5, .08, .6, 1200, .03); A.hiss(1.1, 600, .14, .25, .7, 380, .1); },
  chant() { [['D3', 0, 1.1], ['Eb3', 1.1, .8], ['F#3', 1.9, 1.1], ['Eb3', 3, .8], ['D3', 3.8, 1.8]].forEach(([n, t, d]) => { A.note('choir', n, .45, t, d); A.note('choir', hz(n) * 1.5, .16, t, d); }); },
  car() { for (const [f, v] of [[47, .16], [70.5, .1], [94.6, .07]]) A.tone(f, 2.8, 'sawtooth', v, 0, f * 1.75); A.hiss(2.6, 260, .3, 0, .7, 620, .5); A.hiss(1.5, 1900, .1, .7, .6, 1200, .5); },
  roar() { if (!A.ctx) return; const c = A.ctx, t = c.currentTime; for (const [r, d] of [[1.5, 0], [1.9, .1], [2.3, .16]]) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = LOOPS.murmur(c); s.playbackRate.value = r; s.playbackRate.linearRampToValueAtTime(r * .8, t + 3.4); g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(1.5, t + d + .12); g.gain.exponentialRampToValueAtTime(.01, t + 3.4); s.connect(g).connect(A.fx); s.start(t + d, r * 2); s.stop(t + 3.6); } A.tone(38, 3, 'sawtooth', .16, 0, 30); for (let i = 0; i < 22; i++) A.hiss(.05, vary(420), .5 - i * .018, .5 + i * .1 + Math.random() * .06); },
  step(k) { if (k === 'leaf') { A.hiss(.07, vary(2500), .16, 0, .8, 0, .015); A.hiss(.05, vary(4800), .08, .045); A.tone(vary(74), .05, 'sine', .07); } else if (k === 'wood') { A.tone(vary(118), .07, 'sine', .15, 0, 74); A.hiss(.02, vary(800), .16); if (Math.random() < .06) A.tone(vary(300), .09, 'triangle', .02, .03, 340); } else { A.hiss(.03, vary(1500), .16, 0, 1.4); A.tone(vary(160), .035, 'triangle', .06); } }
};
