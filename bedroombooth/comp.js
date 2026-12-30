// Gentle vocal compressor with no look-ahead, so it adds no delay when singing through it.
registerProcessor('comp', class extends AudioWorkletProcessor {
  static get parameterDescriptors() { return [{ name: 'amount', defaultValue: 0, minValue: 0, maxValue: 1, automationRate: 'k-rate' }]; }
  constructor() { super(); this.env = 0; }
  process([i], [o], { amount }) {
    if (!i.length) return true;
    const am = amount[0], thr = -14 - 14 * am, slope = 1 - 1 / (1 + 3 * am), make = 10 ** (6 * am / 20), at = Math.exp(-1 / (sampleRate * .004)), re = Math.exp(-1 / (sampleRate * .12));
    for (let k = 0; k < 128; k++) {
      let p = 0; for (const c of i) p = Math.max(p, Math.abs(c[k]));
      this.env = p > this.env ? at * this.env + (1 - at) * p : re * this.env + (1 - re) * p;
      const over = 20 * Math.log10(this.env + 1e-9) - thr, g = (over > 0 ? 10 ** (-over * slope / 20) : 1) * make;
      for (let c = 0; c < o.length; c++) o[c][k] = i[Math.min(c, i.length - 1)][k] * g;
    }
    return true;
  }
});

// Safety limiter on what you hear. Below the ceiling it changes nothing. It has no look-ahead, so it adds no delay.
registerProcessor('limit', class extends AudioWorkletProcessor {
  constructor() { super(); this.g = 1; }
  process([i], [o]) {
    if (!i.length) return true; const re = 1 - Math.exp(-1 / (sampleRate * .15));
    for (let k = 0; k < o[0].length; k++) {
      let p = 0; for (const c of i) p = Math.max(p, Math.abs(c[k]));
      this.g += (1 - this.g) * re; if (p * this.g > .95) this.g = .95 / p; if (this.g > .99999) this.g = 1;
      for (let c = 0; c < o.length; c++) o[c][k] = i[Math.min(c, i.length - 1)][k] * this.g;
    }
    return true;
  }
});
