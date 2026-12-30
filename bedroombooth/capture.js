// Streams every input channel to the page in blocks stamped with the audio clock's frame number.
registerProcessor('capture', class extends AudioWorkletProcessor {
  constructor() { super(); this.n = 0; this.buf = null; }
  process([inp]) {
    if (!this.buf) { this.f = currentFrame; this.buf = [new Float32Array(1024), new Float32Array(1024)]; this.miss = 0; }
    if (!inp.length) this.miss++;
    else for (let c = 0; c < 2; c++) this.buf[c].set(inp[Math.min(c, inp.length - 1)], this.n);
    this.n += 128;
    if (this.n === 1024) { this.port.postMessage({ f: this.f, d: this.buf, miss: this.miss }, this.buf.map(b => b.buffer)); this.buf = null; this.n = 0; }
    return true;
  }
});
