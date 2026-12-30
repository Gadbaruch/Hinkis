/* THE FINISH: one processor at the very end of TEN, tried here before it goes near the app.
   Works in Node (lab/finishrun.js) and as an AudioWorklet, from the same class.
   In order: split into five, hold each bright band down to its place UNDER the body (slow), take
   the points off it (fast), thicken the low end, breathe with the kick, squeeze it all together
   a little, round off, and never pass the ceiling. */
class Finish {
  constructor(sr, o = {}) {
    this.sr = sr; this.o = Object.assign({ amt: 1, pump: 1, drive: 1, beat: 0.5 }, o);
    const X = this.X = [130, 600, 2300, 6500];
    /* fourth order crossovers: a pair adds back to an allpass, so nothing is lost by splitting */
    const bq = (f, k) => { const w = Math.tan(Math.PI * f / sr), q = Math.SQRT2, n = 1 / (1 + q * w + w * w); const a1 = 2 * (w * w - 1) * n, a2 = (1 - q * w + w * w) * n;
      return k === 'l' ? [w * w * n, 2 * w * w * n, w * w * n, a1, a2] : k === 'h' ? [n, -2 * n, n, a1, a2] : [a2, a1, 1, a1, a2]; };
    this.bq = bq; const st = () => new Float64Array(4);
    this.S = X.map((f, i) => ({ l: bq(f, 'l'), h: bq(f, 'h'), s: [0, 1].map(() => [st(), st(), st(), st()]), ap: X.slice(i + 1).map(g => ({ c: bq(g, 'a'), s: [st(), st()] })) }));
    this.sub = bq(26, 'h'); this.subS = [st(), st()];
    this.hp = bq(110, 'h'); this.hpS = [st(), st()];
    const N = 5; this.slow = new Float64Array(N); this.long = new Float64Array(N); this.pk = new Float64Array(N); this.g = new Float64Array(N).fill(1); this.sg = new Float64Array(N).fill(0);
    this.after = new Float64Array(N); this.seen = [0, 0, 0, 0, 0, 0]; this.glue = 0; this.kicks = []; this.t = 0; this.pg = 0; this.pT = 1e9;
    this.LA = Math.round(0.0015 * sr); this.d = Array.from({ length: 10 }, () => new Float64Array(this.LA + 1)); this.di = 0;     // the bands wait 1.5 ms so a point is met, not chased
    const M = this.M = Math.round(0.004 * sr); this.L = [new Float64Array(M), new Float64Array(M)]; this.li = 0; this.lg = 1; this.need = new Float64Array(M).fill(1); this.red = 0;
    this.meter = { tone: [0, 0, 0, 0, 0], spike: [0, 0, 0, 0, 0], glue: 0, limit: 0 };
  }
  kick(t) { this.kicks.push(t); }                       // seconds, this processor's own clock
  static run(c, s, x) { const y = c[0] * x + s[0]; s[0] = c[1] * x - c[3] * y + s[1]; s[1] = c[2] * x - c[4] * y; return y; }
  process(inL, inR, outL, outR, n) {
    const { sr, S, d, LA } = this, R = Finish.run, o = this.o, A = o.amt, ms = v => 1 - Math.exp(-1 / (v * 0.001 * sr));
    const kSlow = ms(350), kLongU = ms(1500), kLongD = ms(9000), kUp = ms(0.25), kDn = [0, ms(90), ms(70), ms(55), ms(45)], kG = ms(0.4), kTone = ms(220), kGa = ms(18), kGr = ms(140);
    /* where each band sits under the body when it is IN a mix and not on top of it, dB */
    const AIM = o.aim || [2, 0, -9.5, -16, -19.5], MOST = [4, 3, 5, 9, 9], LIFT = [0, 0, 3, 4, 3.5], CREST = o.crest || [0, 11, 8.5, 7, 8], PUMP = o.pumps || [0, 0.45, 0.55, 0.55, 0.5];
    const b = [new Float64Array(2), new Float64Array(2), new Float64Array(2), new Float64Array(2), new Float64Array(2)], x = [0, 0];
    const dB = v => 4.342944819 * Math.log(v + 1e-12), lin = v => Math.exp(v * 0.1151292546), beat = o.beat;
    for (let i = 0; i < n; i++, this.t++) {
      x[0] = R(this.sub, this.subS[0], inL[i]) * 1; x[1] = R(this.sub, this.subS[1], inR ? inR[i] : inL[i]);
      for (let c = 0; c < 2; c++) { let r = x[c];
        for (let k = 0; k < 4; k++) { const Q = S[k], s = Q.s[c]; let lo = R(Q.l, s[1], R(Q.l, s[0], r)); r = R(Q.h, s[3], R(Q.h, s[2], r)); for (const a of Q.ap) lo = R(a.c, a.s[c], lo); b[k][c] = lo; }
        b[4][c] = r; }
      /* slow: how loud each band usually is. The body is what everything else is measured from, and it is remembered through a gap */
      for (let k = 0; k < 5; k++) { const p = (b[k][0] * b[k][0] + b[k][1] * b[k][1]) * 0.5; this.slow[k] += (p - this.slow[k]) * kSlow; const e = this.slow[k]; this.long[k] += (e - this.long[k]) * (e > this.long[k] ? kLongU : kLongD); const a = Math.sqrt(p); this.pk[k] += (a - this.pk[k]) * (a > this.pk[k] ? kUp : kDn[k]); }
      const body = dB(this.long[0] * 0.5 + this.long[1]);
      if (!(this.t & 15)) for (let k = 1; k < 5; k++) { const lv = dB(this.after[k]); let w = 0;
        /* judged after the points are off, or a few loud hits would make a dull band look bright. Down as far as it takes, up only a little,
           and only what is there: hiss is not lifted */
        if (k > 1 && lv > -65) { const over = lv - (body + AIM[k]); w = over > 0 ? Math.min(MOST[k], over * 0.8) : Math.max(-LIFT[k], over * 0.6); if (over < -14) w = 0; if (body < lv - 12) w = Math.min(w, 5); } this.sg[k] += (w * A - this.sg[k]) * (1 - Math.pow(1 - kTone, 16)); }
      /* the deepest octave takes the most room and is heard the least: past its share it gives some to the body, slowly */
      if (!(this.t & 15)) { const over = dB(this.long[0]) - dB(this.long[1]) - AIM[0]; this.sg[0] += ((over > 0 ? Math.min(MOST[0], over * 0.6) * A : 0) - this.sg[0]) * 0.0004; }
      /* the kick: everything above the low end steps back for it and swells in again before the next */
      if (this.kicks.length && this.t >= this.kicks[0] * sr) { this.kicks.shift(); this.pT = 0; }
      const T = Math.min(0.42, beat * 0.8) * sr; let pu = 0; if (this.pT < T * 1.05) { const q = this.pT / T, a = Math.min(1, this.pT / (0.006 * sr)); pu = q < 1 ? a * (1 - q * q * (3 - 2 * q)) : 0; this.pT++; }
      const di = this.di, dn = (di + 1) % (LA + 1); let l = 0, r = 0;
      for (let k = 0; k < 5; k++) { const D0 = d[k * 2], D1 = d[k * 2 + 1]; D0[di] = b[k][0]; D1[di] = b[k][1]; let u = D0[dn], v = D1[dn];
        if (k) { /* fast: only what stands far above that band's own usual level, and only most of the way */
          const over = dB(this.pk[k] * this.pk[k]) - Math.max(-60, dB(Math.max(this.slow[k], this.long[k] * 0.5))) - CREST[k], sp = over > 0 ? over * 0.7 * A : 0, tg = lin(-(this.sg[k] + sp)); this.g[k] += (tg - this.g[k]) * (tg < this.g[k] ? kG : kDn[k]);
          { const f = lin(-sp), q = (u * u + v * v) * 0.5 * f * f; this.after[k] += (q - this.after[k]) * (q > this.after[k] ? kSlow : ms(1200)); this.seen[k] += q; if (k === 1) this.seen[5] += Math.exp(body * 0.2302585); }
          const g = this.g[k] * (1 - PUMP[k] * pu * o.pump); u *= g; v *= g; if (!(this.t & 1023)) { this.meter.tone[k] = -this.sg[k]; this.meter.spike[k] = -sp; } }
        else { /* the low end: one, in the middle, with a little of its own octave so a small speaker hears it too */
          const m = (u + v) * 0.5 * lin(-this.sg[0]), z = m * 1.6 * o.drive, w = Math.tanh(z + 0.12) - 0.1194273; u = v = m * (1 - 0.35 * A) + (w / (1.6 * o.drive)) * 0.42 * A * 1.06; }
        l += u; r += v; }
      this.di = dn;
      /* one squeeze for all of it, deaf to the deep low end so the bass does not push the rest about */
      const h0 = R(this.hp, this.hpS[0], l), h1 = R(this.hp, this.hpS[1], r), hd = Math.sqrt((h0 * h0 + h1 * h1) * 0.5), gt = Math.max(0, dB(hd * hd) + (o.thr ?? 26)) * 0.5 * A; this.glue += (gt - this.glue) * (gt > this.glue ? kGa : kGr);
      const G = lin(-this.glue + (o.gain ?? 11.5)); l *= G; r *= G;
      /* round, then stop. Under about -5 dB this does nothing at all */
      const sh = v => { const a = Math.abs(v); return a < 0.56 ? v : Math.sign(v) * (0.56 + 0.44 * Math.tanh((a - 0.56) / 0.44)); };
      if (A > 0) { l = l * (1 - A) + sh(l) * A; r = r * (1 - A) + sh(r) * A; }
      const C = 0.89, M = this.M, li = this.li, a = Math.max(Math.abs(l), Math.abs(r)); this.need[li] = a > C ? C / a : 1; let mn = 1; if (!(this.t & 7) || a > C) { for (let q = 0; q < M; q++) if (this.need[q] < mn) mn = this.need[q]; this.mn = mn; } mn = this.mn;
      this.lg += (mn - this.lg) * (mn < this.lg ? 0.03 : ms(80)); const ln = (li + 1) % M, ol = this.L[0][ln], or = this.L[1][ln]; this.L[0][li] = l; this.L[1][li] = r; this.li = ln;
      const y0 = ol * this.lg, y1 = or * this.lg; outL[i] = y0 > C ? C : y0 < -C ? -C : y0; outR[i] = y1 > C ? C : y1 < -C ? -C : y1;
    }
    this.meter.glue = -this.glue; this.meter.limit = dB(this.lg * this.lg);
  }
}
if (typeof module !== 'undefined') module.exports = Finish;
