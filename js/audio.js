// Ton: alles live erzeugt, keine Dateien.
const Snd = {
  ac: null, on: true, track: null, step: 0, next: 0,
  init() {
    if (this.ac) { this.ac.resume?.().catch?.(() => {}); return; }
    try {
      const A = window.AudioContext || window.webkitAudioContext; this.ac = new A();
      this.out = this.ac.createGain(); this.out.gain.value = this.on ? .5 : 0; this.out.connect(this.ac.destination);
      const n = this.ac.createBuffer(1, this.ac.sampleRate * .4, this.ac.sampleRate), b = n.getChannelData(0);
      for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1; this.noiseBuf = n;
      setInterval(() => this.tick(), 50);
    } catch { this.ac = null; }
  },
  toggle() { this.on = !this.on; if (this.out) this.out.gain.value = this.on ? .5 : 0; return this.on; },
  tone(f, d, type = 'square', v = .15, f2 = 0, at = 0) {
    if (!this.ac || !this.on) return; const t = (at || this.ac.currentTime), o = this.ac.createOscillator(), g = this.ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(this.out); o.start(t); o.stop(t + d + .02);
  },
  noise(d, v = .2, hp = 800, at = 0) {
    if (!this.ac || !this.on) return; const t = at || this.ac.currentTime, s = this.ac.createBufferSource(), g = this.ac.createGain(), f = this.ac.createBiquadFilter();
    s.buffer = this.noiseBuf; f.type = 'highpass'; f.frequency.value = hp; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    s.connect(f); f.connect(g); g.connect(this.out); s.start(t); s.stop(t + d);
  },
  chain: 0, chainT: 0,
  fx(n) {
    const T = (...a) => this.tone(...a);
    if (n === 'jump') T(260, .16, 'square', .09, 560);
    if (n === 'glide') this.noise(.18, .08, 500);
    if (n === 'coin') { const now = performance.now(); this.chain = now - this.chainT < 450 ? Math.min(this.chain + 1, 12) : 0; this.chainT = now; const s = [0, 2, 4, 7, 9]; T(660 * 2 ** ((s[this.chain % 5] + 12 * (this.chain / 5 | 0)) / 12), .14, 'triangle', .2); }
    if (n === 'punch') this.noise(.09, .16, 1200);
    if (n === 'hit') { this.noise(.14, .3, 300); T(190, .16, 'sawtooth', .16, 60); }
    if (n === 'hurt') T(420, .3, 'sawtooth', .16, 90);
    if (n === 'spring') T(180, .3, 'sine', .3, 900);
    if (n === 'boom') { this.noise(.35, .35, 80); T(110, .35, 'sine', .4, 35); }
    const at = this.ac?.currentTime || 0;
    if (n === 'free') [523, 659, 784, 1047].forEach((f, i) => T(f, .16, 'square', .1, 0, at + i * .07));
    if (n === 'letter') [784, 1175].forEach((f, i) => T(f, .22, 'triangle', .22, 0, at + i * .08));
    if (n === 'win') [523, 523, 523, 698, 880, 784, 880, 1047].forEach((f, i) => T(f, .24, 'square', .1, 0, at + i * .12));
    if (n === 'check') [392, 587].forEach((f, i) => T(f, .15, 'triangle', .2, 0, at + i * .09));
  },
  songs: {}, play() {}, tick() {} // Stücke und Abspielen: js/musik.js
};
