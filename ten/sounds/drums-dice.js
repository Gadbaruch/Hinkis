/* WHAT THE DRUM DICE ROLL. Written by tools/pack_drums.js from lab/drums-dice.js: edit that. */
/* Every roll starts from one of the drums on the shelf, clipped where he chose clipped, and moves what is safe. The two stars of a kind count twice.
     tuning    the whole drum by one interval. A kick stays between 43 and 66Hz: under that it is a hum, over it a tom
     length    every layer by the same amount, so they keep their order
     layers    level, how far the drop falls, colour
     hits      a real hit is swapped for another of its instrument, near it in brightness, loudness and length (more often when it is wild)
   Never a drive, never its place in the chain, never a new effect: each distortion makes a drum 4ms late. */
window.TENDRUMS = (() => {
  const C3 = 130.81, seen = new Map();
  /* what a hit is like: loudness and brightness of its first 80ms, and ms until it is 30dB down */
  const like = e => { let q = seen.get(e.buf); if (q) return q;
    const x = e.buf.getChannelData(0), sr = e.buf.sampleRate, n = Math.min(x.length, Math.round(sr * 0.08)); let s = 0, z = 0;
    for (let i = 1; i < n; i++) { s += x[i] * x[i]; if (x[i] * x[i - 1] < 0) z++; }
    const w = Math.round(sr * 0.01), b = []; for (let i = 0; i + w <= x.length && b.length < 200; i += w) { let t = 0; for (let j = i; j < i + w; j++) t += x[j] * x[j]; b.push(t); }
    const m = Math.max(1e-12, ...b); let end = b.length - 1; while (end > 0 && b[end] < m * 0.001) end--;
    q = { db: 10 * Math.log10(s / Math.max(1, n) + 1e-10), hz: Math.log2(Math.max(20, z / 2 / (n / sr))), ms: Math.log2(10 * (end + 1)) }; seen.set(e.buf, q); return q; };
  const kind = f => f.startsWith('oneshots/') ? (f.includes('/acoustic/') ? f.split('/').pop().replace('.flac', '') : f.split('/')[1]) : null;
  const other = (f, rnd) => { const k = kind(f), e = k && POOLBYF.get(smpPath(f)); if (!e || !e.buf) return null; const a = like(e);
    const all = POOL.filter(q => q !== e && q.buf && q.src && q.src.k === 'f' && kind(q.src.f || '') === k).map(q => { const b = like(q); return { q, b, d: Math.abs(a.db - b.db) / 6 + Math.abs(a.hz - b.hz) * 1.5 + Math.abs(a.ms - b.ms) }; })
      .filter(o => o.d < 2.2).sort((x, y) => x.d - y.d).slice(0, 10);
    if (!all.length) return null; const o = all[Math.floor(rnd() * all.length)]; return { f: o.q.src.f, gain: Math.pow(10, clamp(a.db - o.b.db, -6, 6) / 20) }; };
  const vary = (p, rnd, wild) => {
    const w = 0.5 + wild * 0.8, by = o => Math.pow(2, (rnd() * 2 - 1) * o * w), to = (v, a, b, d = 3) => +clamp(v, a, b).toFixed(d), kik = p.cat === 'kik', on = p.osc.filter(o => o.amt > 0);
    let tune = by(kik ? 0.14 : p.cat === 'snr' ? 0.22 : 0.35);
    if (kik) { const r = Math.min(...on.filter(o => !o.mode && o.wav === 0 && o.amt > 0.2).map(o => o.rat * C3)); if (isFinite(r)) tune = clamp(tune, Math.min(1, 43 / r), Math.max(1, 66 / r)); }
    on.forEach((o, i) => {
      if (o.wav === 9 && o.smp && rnd() < 0.2 + 0.7 * wild) { const q = other(o.smp.f, rnd); if (q) { o.smp = { f: q.f }; o.amt = to(o.amt * q.gain, 0.02, 1); } }
      if (!o.mode && !(kik && o.wav === 9)) o.rat = to(o.rat * tune, 0.05, 64, 4);          // an FM layer is a ratio of the others already
      if (i && !o.mode) o.amt = to(o.amt * by(0.35), 0.02, 1); });
    const ring = by(kik ? 0.3 : 0.4);
    p.mod.forEach(m => { if (m.src !== 1) return; const drop = (m.routes || []).some(r => r.addr && (r.addr.key === 'pitch' || r.addr.key === 'rat'));
      if (drop) m.routes.forEach(r => { if (r.addr && (r.addr.key === 'pitch' || r.addr.key === 'rat')) r.amt = to(r.amt * by(0.1), -100, 100, 1); });
      else if (m.d >= 0.04) { m.d = to(m.d * ring, 0.02, 3); if (m.r >= 0.04) m.r = to(m.r * ring, 0.02, 3); } });
    p.flt.forEach(f => { if (f.typ && f.q < 6) f.frq = Math.round(clamp(f.frq * by(0.25), 40, 16000)); });
    return p; };
  const roll = (cat, rnd, wild, only) => {
    const T = (window.TENSHELF || []).filter(e => e.cat === cat && e.data.vox && e.data.vox.hk).flatMap(e => e.star ? [e, e] : [e]), e = only ? T.find(x => x.name === only) : T[Math.floor(rnd() * T.length)];
    if (!e) return null;
    const p = { ...basePreset(e.name), ...JSON.parse(JSON.stringify(unpackRacks(e.data))) }; p.cat = cat;
    return { p: vary(p, rnd, wild), id: e.name }; };
  return { roll, like, other };
})();
