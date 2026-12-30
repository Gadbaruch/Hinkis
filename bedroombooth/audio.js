import { SR, render } from './edit.js';
// Moves a setting smoothly, so sliders and mute never click. Exports get the exact value at once.
function glide(ctx, p, v) { if (p._v === v) return; const first = p._v == null; p._v = v; if (first || ctx instanceof OfflineAudioContext) p.value = v; else p.setTargetAtTime(v, ctx.currentTime, .012); }
// Builds the vocal effects. Used live and for the reference mix, never for the dry files.
export async function makeRack(ctx, dest) {
  await ctx.audioWorklet.addModule('comp.js');
  const polish = () => {
    const hp = new BiquadFilterNode(ctx, { type: 'highpass', frequency: 20 }), pr = new BiquadFilterNode(ctx, { type: 'peaking', frequency: 4200, Q: .7, gain: 0 }), mud = new BiquadFilterNode(ctx, { type: 'peaking', frequency: 300, Q: .9, gain: 0 }), c = new AudioWorkletNode(ctx, 'comp', { outputChannelCount: [2] });
    hp.connect(mud).connect(pr).connect(c);
    return { in: hp, out: c, set(x) { hp.frequency.value = 20 + 70 * Math.min(1, x * 4); glide(ctx, mud.gain, -3 * x); glide(ctx, pr.gain, 4 * x); c.parameters.get('amount').value = x; } };
  };
  const n = SR * 1.8 | 0, ir = ctx.createBuffer(2, n, SR); let seed = 1; const rnd = () => (seed = seed * 16807 % 2147483647) / 1073741823.5 - 1;
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 480; i < n; i++) { const t = i / n; lp += (rnd() - lp) * (.75 - .55 * t); d[i] = lp * (1 - t) ** 3.2 * Math.min(1, (i - 480) / 960); } }
  const g = v => new GainNode(ctx, { gain: v }), rv = new ConvolverNode(ctx, { buffer: ir }), rvS = g(0), dl = new DelayNode(ctx, { maxDelayTime: 2, delayTime: .4 }), dlS = g(0), fb = g(.32), lp = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 3800 });
  // The reverb leaves out the low end, so it does not get boomy.
  rvS.connect(new BiquadFilterNode(ctx, { type: 'highpass', frequency: 220 })).connect(rv).connect(dest); dlS.connect(dl).connect(lp).connect(dest); lp.connect(fb).connect(dl);
  const vox = polish(), mic = polish(), micFull = g(0), micSend = g(0);
  for (const p of [vox, mic]) p.set(0);
  vox.out.connect(dest); vox.out.connect(rvS); vox.out.connect(dlS);
  mic.out.connect(micFull).connect(dest); mic.out.connect(micSend); micSend.connect(rvS); micSend.connect(dlS);
  return { vox: vox.in, mic: mic.in, monitor(on) { for (const x of [micFull, micSend]) x.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, .006); },
    set({ polish, reverb, delay }, bpm) { vox.set(polish); mic.set(polish); glide(ctx, rvS.gain, reverb ** 1.5 * .9); glide(ctx, dlS.gain, delay ** 1.5 * .8); dl.delayTime.value = Math.min(2, 60 / bpm); } };
}
export function strip(ctx, out) { const pan = new StereoPannerNode(ctx), vol = new GainNode(ctx); pan.connect(vol).connect(out); return { in: pan, set(p, v) { glide(ctx, pan.pan, p); glide(ctx, vol.gain, v); } }; }
// Renders only the stretch of a channel that has audio in it.
export function vocalBuffer(ctx, arr, len) {
  const lo = Math.max(0, arr[0].start - 480), hi = Math.min(len, arr[arr.length - 1].end + 480), b = ctx.createBuffer(1, Math.max(1, hi - lo), SR);
  render(arr, hi - lo, lo, b.getChannelData(0)); return { buf: b, at: lo };
}
export { glide };
// For drawing the beat: overall loudness, the low end on its own, and how loud the song gets.
export function beatPeaks(d) {
  const n = Math.ceil(d.length / 64), a = new Float32Array(n), lo = new Float32Array(n); let l = 0, m = 0;
  for (let i = 0; i < d.length; i++) { const k = i >> 6; l += (d[i] - l) * .018; m += (l - m) * .018; const x = Math.abs(d[i]), y = Math.abs(m) * 1.6; if (x > a[k]) a[k] = x; if (y > lo[k]) lo[k] = y; }
  const q = []; for (let i = 0; i < n; i += 16) { let s = 0, c = 0; for (let k = i; k < i + 16 && k < n; k++) { s += a[k]; c++; } q.push(s / c); }
  q.sort((x, y) => x - y); return { a, lo, max: Math.max(.02, q[q.length * .985 | 0] || 0) };
}
export function peaks(d) {
  const mk = (src, n) => { const o = new Float32Array(Math.ceil(src.length / n)); for (let i = 0; i < src.length; i++) { const a = Math.abs(src[i]), k = i / n | 0; if (a > o[k]) o[k] = a; } return o; };
  const a = mk(d, 64); return { a, b: mk(a, 16) };
}
