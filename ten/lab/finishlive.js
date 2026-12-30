/* The finish on whatever TEN is playing, to try it on your own set: add ?finish=1 (or ?finish=more) to the address.
   Loaded by index.html only then. The stock compressor keeps running, unheard: healNaN reads it. */
(async () => {
  const how = new URLSearchParams(location.search).get('finish'), code = (await (await fetch('lab/finish.js', { cache: 'no-store' })).text()).replace(/^if \(typeof module.*$/m, '');
  const wrap = `${code}
registerProcessor('ten-finish', class extends AudioWorkletProcessor {
  constructor(a) { super(); this.f = new Finish(sampleRate, a.processorOptions); this.at = currentTime;
    this.port.onmessage = e => { const m = e.data; if (m.beat) this.f.o.beat = m.beat; if (m.kick != null) { const K = this.f.kicks, t = m.kick - this.at; if (K.length < 64) { K.push(t); K.sort((x, y) => x - y); } } }; }
  process(i, o) { const I = i[0], O = o[0]; if (!I.length) { if (!this.z) this.z = new Float32Array(128); this.f.process(this.z, this.z, O[0], O[1], O[0].length); } else this.f.process(I[0], I[1] || I[0], O[0], O[1], O[0].length); return true; }
});`;
  await AC.audioWorklet.addModule(URL.createObjectURL(new Blob([wrap], { type: 'text/javascript' })));
  const more = how === 'more' ? { pumps: [0, 0.62, 0.72, 0.72, 0.66], thr: 30, gain: 14.5, drive: 1.7 } : {};
  const n = new AudioWorkletNode(AC, 'ten-finish', { outputChannelCount: [2], processorOptions: more }); let known = null, bpm = 0;
  /* the compressor is built again after a bad number: then it has to be unplugged again */
  const hold = () => { if (engine.comp !== known) { known = engine.comp; try { known.disconnect(AC.destination); } catch (_) {} } if (T.bpm !== bpm) { bpm = T.bpm; n.port.postMessage({ beat: 60 / bpm }); } };
  hold(); engine.master.connect(n); n.connect(AC.destination); setInterval(hold, 200);
  /* every pad of a kit is filed under kick until it is told otherwise, so there it is the C pad, or one named for it */
  const kick = (p, kit, pc) => p && (kit ? pc === 0 || /kick|^bd|^k\d/i.test(p.name || '') : p.cat === 'kik'), on = engine.noteOn;
  engine.noteOn = function (at, pi, midi, vel, pad) { try { const p = S.presets[pi], m = pad == null ? midi : pad, k = isKit(p), q = k ? kitSlot(p, m) : p; if (kick(q, k, pcOf(m)) && !(S.patterns[S.editPat].lanes[pi] || {}).mute) n.port.postMessage({ kick: at }); } catch (_) {} return on.apply(this, arguments); };
  window.FINISH = n; flash('the new finish is on');
})().catch(e => { console.error('finish', e); flash('the finish could not start'); });
