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
  // Musik: 16tel-Sequencer, vier Akkorde pro Runde
  songs: {
    wald: { bpm: 116, root: 110, ch: [0, 5, 3, 7], bass: '0..0..7.0..0.7a.', lead: '7.9.c...9.7.4...4.7.9.7.4.2.0...', kick: 'x..x..x.x..x..x.', hat: '..x...x...x...xx', wave: 'triangle' },
    wolke: { bpm: 126, root: 98, ch: [0, -4, 3, -2], bass: '0.0.7.0.c.0.7.5.', lead: 'c...a.7.5.7.a...7...5.3.5.7.....', kick: 'x...x...x...x...', hat: '..x...x...x.x.x.', wave: 'square' },
    box: { bpm: 104, root: 92, ch: [0, 3, -2, 0], bass: '0...0.3...5.3...', lead: '0..3..7...6...3.0..3..a...7.....', kick: 'x.....x...x.....', hat: '....x.......x.x.', wave: 'triangle' },
    flucht: { bpm: 152, root: 82, ch: [0, 0, 3, -2], bass: '0000c.0070003.5.', lead: '7.7.a.7.c.a.7.5.3.3.5.3.7.5.3.0.', kick: 'x.x.x.x.x.x.x.xx', hat: 'x.xxx.xxx.xxx.xx', wave: 'square' },
    haus: { bpm: 100, root: 131, ch: [0, -3, -7, -5], bass: '0...7...0...7.5.', lead: '4...7.9.7...4...2...4.5.4.......', kick: 'x.......x.......', hat: '....x.x.....x.xx', wave: 'triangle' },
    camp: { bpm: 142, root: 98, ch: [0, 0, 5, -2], bass: '0...7...0...7...', lead: '0.4.7.9.a.9.7.4.0.4.7.c.a.7.4.2.', kick: 'x.......x.......', hat: '....x..x....x.x.', wave: 'square' },
    flut: { bpm: 136, root: 87, ch: [0, 3, 5, -2], bass: '0.c.0.c.0.c.7.a.', lead: '0..3..7..a..c...a..7..5..3..0...', kick: 'x...x...x...x...', hat: '..x...x...x...x.', wave: 'square' },
    skate: { bpm: 164, root: 110, ch: [0, -4, 3, -2], bass: '0.0.0.0.0.0.7.5.', lead: '7.7...7.a...7.5.3.3...3.5...2...', kick: 'x.....x.x.....x.', hat: 'x.x.x.x.x.x.x.x.', wave: 'sawtooth' },
    post: { bpm: 112, root: 117, ch: [0, 5, 7, 0], bass: '0..4..7...4.2...', lead: 'c.b.c...7...4...5.4.5...9...7...', kick: 'x...x...x...x...', hat: '..xx..x...xx..x.', wave: 'triangle' },
    luft: { bpm: 128, root: 131, ch: [0, 7, -3, 5], bass: '0...0.7.c...7...', lead: '4..7..c..b..7...4..5..9..7..4...', kick: 'x...x...x...x.x.', hat: '..x...x...x...x.', wave: 'triangle' },
    tresor: { bpm: 118, root: 82, ch: [0, 1, 0, 6], bass: '0..0..6.0..0.5..', lead: '0...6...5...3...0...6...7.6.3...', kick: 'x..x....x..x....', hat: '..x.x.x...x.x.x.', wave: 'square' },
    fax: { bpm: 146, root: 78, ch: [0, 0, -1, 1], bass: '0.0c0.0.0.0c6.5.', lead: 'c.c.....b.b.....c.c.c.b.a.6.....', kick: 'x.x...x.x.x...x.', hat: 'xx.xxx.xxx.xxx.x', wave: 'square' },
    boss: { bpm: 138, root: 73, ch: [0, 1, 0, -2], bass: '0.00c.000.00d.c.', lead: '0...7...6.5.3...0...c...b.a.7...', kick: 'x..xx..xx..xx.xx', hat: 'x.x.x.x.x.x.x.x.', wave: 'sawtooth' }
  },
  play(n) { this.track = n; this.step = 0; this.next = 0; },
  tick() {
    const s = this.songs[this.track]; if (!s || !this.on || document.hidden || !this.ac) { this.next = 0; return; }
    const now = this.ac.currentTime, d = 60 / s.bpm / 4; if (!this.next || this.next < now - .2) this.next = now + .05;
    while (this.next < now + .16) {
      const i = this.step % 16, bar = (this.step >> 4) % 4, base = s.root * 2 ** (s.ch[bar] / 12), at = this.next, N = ch => 2 ** (parseInt(ch, 16) / 12);
      const b = s.bass[i], l = s.lead[(this.step) % 32], sec = (this.step >> 6) % 3;
      if (b !== '.') this.tone(base * N(b), .15, 'sawtooth', .085, 0, at);
      if (l !== '.' && sec) this.tone(base * 4 * N(l), .2, s.wave, s.wave === 'triangle' ? .1 : .035, 0, at);
      if (i % 8 === 4 || (i % 8 === 2 && sec !== 1)) for (const k of [0, 7, 12]) this.tone(base * 2 * 2 ** (k / 12), .1, 'triangle', .05, 0, at);
      if (s.kick[i] === 'x') this.tone(130, .12, 'sine', .3, 42, at);
      if (i % 8 === 4) this.noise(.1, .1, 1500, at);
      if (s.hat[i] === 'x') this.noise(.03, .05, 7000, at);
      this.step++; this.next += d;
    }
  }
};
