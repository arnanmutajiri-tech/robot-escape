// Hands the sound of the microphone to src/tape.js in small pieces.
registerProcessor('ear', class extends AudioWorkletProcessor {
  constructor() { super(); this.b = new Float32Array(2048); this.n = 0; this.on = true; this.port.onmessage = () => { this.on = false; }; }
  process([input]) {
    const c = input[0]; if (c) { this.b.set(c, this.n); this.n += c.length; if (this.n >= 2048) { this.port.postMessage(this.b.slice()); this.n = 0; } }
    return this.on;
  }
});
