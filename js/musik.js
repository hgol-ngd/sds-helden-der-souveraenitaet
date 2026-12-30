// Musik: alles live erzeugt, alle Stücke eigens für dieses Spiel geschrieben.
// Noten sind Tonleiterstufen (0 bis e), '-' hält den Ton, '.' ist Pause. a und b: je vier Takte Melodie, 16 Schritte pro Takt.
// ch: Akkorde als Stufen, pro Takt einer. bass: r Grundton, 3 Terz, 5 Quinte, o Oktave. arp: Akkordtöne 0 bis 5. k s h p: Bassdrum, Snare, Becken, Schlagwerk.
// form: A und B voll, a und b ruhig ohne Schlagzeug, C nur Begleitung, D nur Bass und Schlagzeug.
const LEITER = { dur: [0, 2, 4, 5, 7, 9, 11], moll: [0, 2, 3, 5, 7, 8, 10], dor: [0, 2, 3, 5, 7, 9, 10], mixo: [0, 2, 4, 5, 7, 9, 10], lyd: [0, 2, 4, 6, 7, 9, 11], phryg: [0, 1, 3, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11] };
const MUSIK = {
  titel: { bpm: 120, laut: 0.92, root: 98, l: 'dur', lead: 'blech', bs: 'rund', akk: 'flaeche', arpI: 'pluck', form: 'aABACB',
    a: '4---7---9-8-7-4-5---4---2-------4---7---9-b-9-7-8---9-7-8-------', b: 'a---9-8-7---5---7---7-5-4---2---5---5-7-9---b---a-9-8-9-6-------', ch: [0, 5, 3, 4], ch2: [3, 0, 5, 4],
    bass: 'r..r..r.5..5.o5.', arp: '0.1.2.3.2.1.0.1.', k: 'x...x...x...x...', s: '....x.......x..x', h: 'x.x.x.x.x.x.x.xx', akkP: 'x...............' },
  karte: { bpm: 96, laut: 0.96, root: 116, l: 'dur', sw: .16, lead: 'pfeif', bs: 'pizz', akk: 'schrumm', arpI: 'marimba', form: 'CABC',
    a: '2---4-2-0...2---4---5-4-3-------1---2-1-0...1---4---2-1-1-------', b: '7---5-4-5---2---4-5-4-2-1-------5---4-2-4---7---5-4-2-1-1-------', ch: [0, 3, 1, 4], ch2: [5, 3, 1, 4],
    bass: 'r...5...r...5.3.', arp: '..0...1...2...1.', k: 'x.......x.......', s: '....x.......x...', h: '..x...x...x...x.', p: 'w..w......w.....', akkP: '..x...x...x...x.' },
  klick: { bpm: 118, laut: 0.85, root: 110, l: 'dur', sw: .1, lead: 'floete', bs: 'pizz', akk: 'schrumm', arpI: 'marimba', form: 'aABCAB',
    a: '4.5.7---5.4.2...4.5.7---a---7---4.5.7---5.4.2.1.0...2...1-------', b: '9---7.9.b---9.7.8---7.5.4-------8---7.9.b---c.b.9-7-5-4-2-------', ch: [0, 3, 0, 4], ch2: [5, 3, 1, 4],
    bass: 'r..r..5.r..5..3.', arp: '0.2.1.2.3.2.1.2.', k: 'x..x..x.x..x..x.', s: '....x.......x...', h: '..x...x...x...xx', p: '......w...w.....', akkP: '..x...x...x...x.' },
  camp: { bpm: 144, laut: 1.35, root: 98, l: 'mixo', lead: 'banjo', bs: 'pizz', akk: 'schrumm', arpI: 'banjo', form: 'CABABC',
    a: '0.2.4.7.4.2.0.2.4.4.5.4.2...1...0.2.4.7.4.2.0.2.6.5.4.2.0-------', b: '7.7.9.7.4.2.4...6.6.7.6.4.2.1...7.7.9.b.9.7.4.2.6.5.4.1.0-------', ch: [0, 0, 6, 0], ch2: [3, 0, 6, 4],
    bass: 'r...5...r...5...', arp: '0212021202120212', k: 'x.......x.......', s: '..x...x...x...x.', h: 'x.x.x.x.x.x.x.x.', p: '........w..w....', akkP: '..x...x...x...x.' },
  wolke: { bpm: 126, laut: 1.22, root: 98, l: 'moll', lead: 'chip', bs: 'saeg', akk: 'flaeche', arpI: 'glocke', form: 'aAbBCA',
    a: '7---9---7-4-4---4-5-7-4-2-------7---9---b-9-7---8-7-5-4-5-------', b: 'a---9-7-9---5---9---7-5-7---5---7---5-4-4---2---4-5-7-8-8-------', ch: [0, 5, 2, 6], ch2: [3, 5, 0, 4],
    bass: 'r.r.r.o.r.r.5.o.', arp: '0.2.4.2.1.3.5.3.', k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x.x.x.', akkP: 'x...............' },
  haus: { bpm: 100, laut: 1.15, root: 131, l: 'dur', sw: .2, lead: 'akkordeon', bs: 'rund', akk: 'stab', arpI: 'pluck', form: 'CABAB',
    a: '4---2.4.5---4---3---1.2.4-------4---2.4.7---5---4-2-1-4-1-------', b: '9---8.9.7---5---6---5.7.4-------5---4.5.7---4---2-4-2-1-1-------', ch: [0, 3, 1, 4], ch2: [5, 2, 3, 4],
    bass: 'r...5...r...5.3.', arp: '..2...1...2...3.', k: 'x.......x..x....', s: '....x.......x...', h: 'x..xx..xx..xx..x', akkP: '....x.......x...' },
  trampolin: { bpm: 134, laut: 1.22, root: 110, l: 'lyd', lead: 'marimba', bs: 'slap', akk: 'stab', arpI: 'glocke', form: 'CABACB',
    a: '0...4...7...b...9.7.4...5.4.2...0...4...7...c...b.9.7.8.9-------', b: 'b...7...b...c...b.9.7...4...7...9...5...9...b...9.8.7.8.6-------', ch: [0, 1, 0, 4], ch2: [5, 1, 3, 4],
    bass: 'r..o..r.r..o.5..', arp: '0.4.1.4.2.4.1.4.', k: 'x..x..x.x..x....', s: '....x.......x.x.', h: 'x.xxx.xxx.xxx.xx', p: '..w...w...w..w..', akkP: '..x..x....x..x..' },
  suche: { bpm: 88, laut: 1.15, root: 104, l: 'dor', sw: .22, lead: 'pfeif', bs: 'pizz', akk: 'stab', arpI: 'pizz', form: 'DCABAC',
    a: '0.4.3...2.3.4...0.4.6...4-------7.6.4...3.4.2...3.2.1...0-------', b: '7---6.4.5---4...3---2.3.4-------7---6.4.6---8...7.6.4.3.4-------', ch: [0, 3, 0, 6], ch2: [3, 0, 6, 4],
    bass: 'r...3...5...3...', arp: '..0...2.....1...', k: 'x.........x.....', s: '....c.......c...', h: '..x...x...x...x.', p: 'w.....w...w.....', akkP: '......x.......x.' },
  tauch: { bpm: 92, laut: 0.72, root: 98, l: 'lyd', lead: 'glocke', bs: 'sub', akk: 'flaeche', arpI: 'harfe', form: 'abABaB',
    a: '4-------7---8---9-------7-------4-------5---4---2---------------', b: 'a-------9---7---8-------5-------7-------5---3---5---4---2-------', ch: [0, 1, 5, 4], ch2: [3, 0, 1, 4],
    bass: 'r-------5---....', arp: '0.1.2.3.4.3.2.1.', k: 'x.........x.....', s: '............c...', h: '......x.......x.', akkP: 'x...............' },
  fluss: { bpm: 138, laut: 0.96, root: 92, l: 'dor', lead: 'geige', bs: 'pizz', akk: 'schrumm', arpI: 'banjo', form: 'CAABAB',
    a: '0.2.4.4.5.4.2.4.7---4.5.4.2.1.0.0.2.4.4.5.4.2.4.6.5.4.2.0-------', b: '7.7.9.7.6.4.6.7.b---9.7.6---4---7.7.9.7.6.4.2.4.3.4.6.8.7-------', ch: [0, 6, 0, 4], ch2: [2, 6, 0, 4],
    bass: 'r..5r..5r..5r.5.', arp: '0121012101210121', k: 'x..x..x.x..x..x.', s: '....x.......x..x', h: 'xxxxxxxxxxxxxxxx', p: 't.......t..t....', akkP: '..x..x....x..x..' },
  box: { bpm: 104, laut: 0.79, root: 92, l: 'phryg', lead: 'theremin', bs: 'acid', akk: 'flaeche', arpI: 'glocke', form: 'DaCAbB',
    a: '4-------5---4---3-------1-------4-------7---5---4---------------', b: '8---7---5-------7---5---4-------5---4---3---1---0---------------', ch: [0, 1, 0, 6], ch2: [5, 1, 3, 0],
    bass: 'r..r.3..r...o.r.', arp: '0...4...2...5...', k: 'x.....x...x.....', s: '....c.......c...', h: '....x..x....x.x.', p: '..............w.', akkP: 'x...............' },
  skate: { bpm: 164, laut: 1.17, root: 110, l: 'moll', lead: 'zerre', bs: 'saeg', akk: 'zerrakk', arpI: 'chip', form: 'CABAB',
    a: '4.4.4-6-7---6-4-5.5.5-4-2-------4.4.4-6-7---9-7-8-7-6-5-4-------', b: '9---9-7-c---9-7-8---8-7-6---4---9---9-7-b---d-b-9-8-7-6-7-------', ch: [0, 5, 2, 6], ch2: [5, 6, 0, 4],
    bass: 'r.r.r.r.r.r.r.r.', arp: '0.2.1.2.3.2.1.2.', k: 'x.....x.x.....x.', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', akkP: 'x..x..x...x..x..' },
  fall: { bpm: 112, laut: 0.72, root: 104, l: 'dur', lead: 'saege', bs: 'sub', akk: 'flaeche', arpI: 'pluck', form: 'aAbBAB',
    a: '7-------4---5---7---a---8-------7-------4---5---4-------2-------', b: 'a-------b---c---b---9---8-------9---8---7---5---4---5---7-------', ch: [5, 3, 0, 4], ch2: [3, 4, 5, 0],
    bass: 'r..r..r..r..r.r.', arp: '0213021302130213', k: 'x...x...x...x...', s: '....c.......c...', h: '..x...x...x...x.', akkP: 'x...............' },
  fallhatz: { bpm: 152, laut: 1.00, root: 104, l: 'harm', lead: 'geige', bs: 'saeg', akk: 'stab', arpI: 'pizz', form: 'DABAB',
    a: '7.7.8.7.4---7.8.9.9.b.9.7---7---7.7.8.7.4---2.4.5.4.2.1.1-------', b: '9---b.9.6---9.b.c---b.9.8---7---9---b.9.7---5.7.8.7.6.8.8-------', ch: [0, 5, 0, 4], ch2: [2, 3, 0, 4],
    bass: 'r.r5r.r.r.r5r.o.', arp: '0121012101210121', k: 'x...x...x...x.x.', s: '....x.......x...', h: 'x.xxx.xxx.xxx.xx', p: '..w...w...w..tt.', akkP: 'x.....x...x.....' },
  loesch: { bpm: 110, laut: 1.25, root: 104, l: 'harm', sw: .18, lead: 'pizz', bs: 'rund', akk: 'stab', arpI: 'harfe', form: 'DABACB',
    a: '0.2.4.2.5.4.2.4.3.2.1...4...1...0.2.4.2.5.4.7.5.4.3.2.1.0-------', b: '7...6.7.9.7.5...8...7.5.3-------7...6.7.9.b.9.7.5.4.3.1.1-------', ch: [0, 3, 4, 0], ch2: [5, 3, 4, 4],
    bass: 'r...5...3...5...', arp: '..0..1..2..1..0.', k: 'x.....x.x.......', s: '....x.......x...', h: 'w.w.w.w.w.w.w.w.'.replace(/w/g, 'x'), p: 'w..w..w..w..w.w.', akkP: '....x.......x...' },
  flut: { bpm: 142, laut: 1.20, root: 87, l: 'moll', lead: 'blech', bs: 'saeg', akk: 'stab', arpI: 'pluck', form: 'CABCAB',
    a: '0---2---4---5-4-7-------5---5---0---2---3---7-5-8---7---6-------', b: '9---7---9-b-9---8---7-5-7-------9---7---9-b-c---b-9-8-7-8-------', ch: [0, 5, 3, 4], ch2: [5, 6, 3, 4],
    bass: 'r.o.r.o.r.o.r.5.', arp: '0123432101234321', k: 'x...x...x...x...', s: '....x.......x.xx', h: 'x.x.x.x.x.x.x.x.', p: '............t.t.', akkP: 'x.....x.....x...' },
  heim: { bpm: 84, laut: 1.17, root: 116, l: 'dur', sw: .24, lead: 'tuba', bs: 'tubab', akk: 'schrumm', arpI: 'marimba', form: 'CABABC',
    a: '0...2...4...2...5.4.2.1.0...4...0...2...4...7...6.5.4.6.6-------', b: '9...7...8...5...7.5.4.2.4-------5...4...2...4...3.2.1.4.1-------', ch: [0, 4, 0, 4], ch2: [3, 0, 1, 4],
    bass: 'r...5...r...5...', arp: '....2.4.....2.4.', k: 'x.......x.......', s: '....x.......x.x.', h: '....x.......x...', p: 'w.......w.w.....', akkP: '....x.......x...' },
  flucht: { bpm: 156, laut: 0.90, root: 82, l: 'harm', lead: 'chip', bs: 'acid', akk: 'zerrakk', arpI: 'chip', form: 'DABACB',
    a: '7.7.9.7.b.9.7.6.7.7.9.7.5.4.2.1.7.7.9.7.b.9.c.b.9.8.7.6.6-------', b: 'e---d-b-c---9---b---9-7-7---7---7.8.9.b.c.b.9.8.7.6.5.4.6-------', ch: [0, 0, 5, 4], ch2: [3, 0, 5, 4],
    bass: 'rrror.rrrrror.5.', arp: '0212021202120212', k: 'x.x.x.x.x.x.x.xx', s: '....x.......x..x', h: 'x.xxx.xxx.xxx.xx', p: '..........t.t.t.', akkP: 'x.......x.......' },
  cloud: { bpm: 122, laut: 1.17, root: 117, l: 'dur', lead: 'orgel', bs: 'slap', akk: 'stab', arpI: 'glocke', form: 'CABACB', sw: .08,
    a: '2.4.7---4...7---6.4.2---1...2---2.4.6---7...8---8.7.5---6-------', b: 'a---8.7.6...4---5---6.7.4-------8---8.7.b...8---8---6.5.4-------', ch: [0, 5, 1, 4], ch2: [3, 2, 1, 4],
    bass: 'r..r.o..5..r..3.', arp: '4.3.2.1.4.3.2.1.', k: 'x..x....x..x..x.', s: '....c.......c...', h: 'x.xxx.x.x.xxx.x.', akkP: '..x....x..x....x' },
  post: { bpm: 114, laut: 1.10, root: 117, l: 'dur', lead: 'chip', bs: 'pizz', akk: 'stab', arpI: 'marimba', form: 'DABABC',
    a: 'b.b.9...b.b.9...7.8.9.7.5...4...b.b.9...b.c.b...9.8.7.8.6-------', b: '5.5.7...5.5.4...6.6.8...6.6.5...7.7.9...7.9.b...c.b.9.8.6-------', ch: [0, 5, 3, 4], ch2: [3, 4, 0, 4],
    bass: 'r.5.r.5.r.5.r.3.', arp: '..2...3...2...4.', k: 'x...x...x...x...', s: '..x...x...x...xx', h: '..xx..x...xx..x.', p: 'w...w...w...w.w.', akkP: '..x...x...x...x.' },
  luft: { bpm: 128, laut: 1.06, root: 98, l: 'lyd', lead: 'blech', bs: 'rund', akk: 'flaeche', arpI: 'harfe', form: 'aABABA',
    a: '4---7---b-----9-8---7---5-------4---7---b-----c-b---9---8-------', b: 'c---b-9-b---7---9---8-7-8---5---7---8-9-a---c---c---b---9-------', ch: [0, 1, 5, 4], ch2: [5, 2, 3, 4],
    bass: 'r.....r.5.....5.', arp: '0.1.2.3.4.3.2.1.', k: 'x...x...x...x.x.', s: '....x.......x...', h: '..x...x...x...x.', akkP: 'x...............' },
  raum: { bpm: 108, laut: 0.76, root: 87, l: 'dor', lead: 'theremin', bs: 'acid', akk: 'flaeche', arpI: 'glocke', form: 'aCAbBA',
    a: '4-------7---7---9-------7---5---4-------6---6---4---------------', b: 'b-------9---7---8-------6---4---7-------9---8---7---------------', ch: [0, 3, 6, 0], ch2: [2, 6, 3, 4],
    bass: 'r.r.o.r.r.r.5.o.', arp: '0.3.1.4.2.5.1.4.', k: 'x...x...x...x...', s: '....c.......c..c', h: '..x...x...x...x.', p: '..........w..w..', akkP: 'x...............' },
  basar: { bpm: 126, laut: 1.20, root: 98, l: 'mixo', sw: .14, lead: 'klarinette', bs: 'slap', akk: 'stab', arpI: 'pizz', form: 'DABACB',
    a: '4.5.4.2.0---2.4.6---4.2.1-------4.5.4.2.4---7.9.8.7.5.4.4-------', b: '7---9.7.8.7.5...6---7.5.4-------7---9.b.9.7.5...4.2.1.6.0-------', ch: [0, 6, 0, 4], ch2: [3, 0, 6, 4],
    bass: 'r..5..r.r..5.r3.', arp: '..2..3....2..4..', k: 'x..x....x..x....', s: '....x.......x..x', h: 'x.xxx.xxx.xxx.xx', p: 'w..w..w...w.w...', akkP: '..x...x...x...x.' },
  tresor: { bpm: 118, laut: 1.12, root: 82, l: 'moll', sw: .12, lead: 'vibes', bs: 'pizz', akk: 'stab', arpI: 'pizz', form: 'DCABAB',
    a: '0...4...5.4.3...2...4...0-------0...4...7.6.5...4.3.2.1.0-------', b: '7...8...7.5.4...5...6...5-------7...8...9.7.5...4.5.6.4.7-------', ch: [0, 5, 3, 4], ch2: [3, 5, 1, 4],
    bass: 'r..3..5..3..r.5.', arp: '0.....2.....1...', k: 'x..x....x..x....', s: '....c.......c...', h: '..x.x.x...x.x.x.', p: '......w.......w.', akkP: '......x......x..' },
  fax: { bpm: 148, laut: 1.10, root: 78, l: 'phryg', lead: 'zerre', bs: 'acid', akk: 'zerrakk', arpI: 'chip', form: 'DABADB',
    a: '7.7.....8.8.....7.7.7.8.7.5.4...7.7.....8.8.....b.9.8.7.7-------', b: 'a---9---8---8---8.7.5.4.4-------a---9---c---a---9.8.7.8.6-------', ch: [0, 0, 1, 0], ch2: [1, 0, 1, 6],
    bass: 'r.rrr.r.r.rrr.5.', arp: "04040404", k: 'x.x...x.x.x...x.', s: '....x.......x.xx', h: 'xx.xxx.xxx.xxx.x', p: 'w.w.....w.w.....', akkP: 'x.......x..x....' },
  krake: { bpm: 140, laut: 0.92, root: 73, l: 'harm', lead: 'blech', bs: 'saeg', akk: 'orgelakk', arpI: 'pluck', form: 'DABCAB',
    a: '7-----8-9---8-7-5---7---5-------7-----8-9---b-9-b---b---8-------', b: 'e---c---c---9---c---b-9-8-------b---9---7---7---6---7-8-6-------', ch: [0, 5, 3, 4], ch2: [5, 3, 0, 4],
    bass: 'r.rro.rrr.rro.5.', arp: '0123012301230123', k: 'x..xx..xx..xx.xx', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', p: 't.......t...t.t.', akkP: 'x.......x.......' }
};
Object.assign(Snd, {
  songs: MUSIK, druck: 0, stimme: 0,
  play(n) { // weicher Wechsel: altes Stück ausblenden, neues beginnt vorn
    this.track = n; this.step = 0; this.next = 0; this.neuerBus();
  },
  neuerBus() {
    const A = this.ac; if (!A) return; const t = A.currentTime;
    if (this.bus) { const g = this.bus.g; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .12); const alt = this.bus; setTimeout(() => { for (const n of alt.all) n.disconnect(); }, 1500); }
    const g = A.createGain(), dry = A.createGain(), d = A.createDelay(1), fb = A.createGain(), wet = A.createGain(), lp = A.createBiquadFilter(), k = A.createDynamicsCompressor(), s = this.songs[this.track];
    d.delayTime.value = s ? Math.min(.9, 60 / s.bpm * .75) : .3; fb.gain.value = .3; wet.gain.value = 1; lp.type = 'lowpass'; lp.frequency.value = 2600; k.threshold.value = -16; k.ratio.value = 3; k.attack.value = .005; k.release.value = .18;
    dry.connect(g); wet.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(g); g.connect(k); k.connect(this.out); g.gain.value = (s?.laut || 1) * .9; this.bus = { g, dry, wet, all: [g, dry, d, fb, wet, lp, k], n: this.track };
  },
  ton(f, at, d, v, o) { // Oszillatoren mit Hüllkurve, Filter, Vibrato und Echo
    if (!this.bus) return; const A = this.ac, g = A.createGain(), e = at + d, a = o.a || .005, r = o.r || .06; let aus = g;
    if (o.q) { const q = A.createBiquadFilter(); q.type = 'lowpass'; q.Q.value = o.res || 1; q.frequency.setValueAtTime(Math.min(9000, f * o.q[0]), at); q.frequency.exponentialRampToValueAtTime(Math.max(90, Math.min(9000, f * o.q[1])), at + (o.qt || d)); g.connect(q); aus = q; }
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + a); if (o.perk) g.gain.exponentialRampToValueAtTime(v * .001 + 1e-5, at + a + o.perk); else { g.gain.setValueAtTime(v, Math.max(at + a, e - .01)); g.gain.linearRampToValueAtTime(0, e + r); }
    const ende = o.perk ? at + a + o.perk + .02 : e + r + .02;
    for (const [typ, m, l = 1, cent = 0] of o.w) { const s = A.createOscillator(); s.type = typ; s.frequency.setValueAtTime(f * m * (o.von || 1), at); if (o.von) s.frequency.exponentialRampToValueAtTime(f * m, at + (o.gl || .06)); s.detune.value = cent; let z = g; if (l !== 1) { z = A.createGain(); z.gain.value = l; z.connect(g); } s.connect(z);
      if (o.fm) { const m2 = A.createOscillator(), mg = A.createGain(); m2.frequency.value = f * o.fm[0]; mg.gain.setValueAtTime(f * o.fm[1], at); mg.gain.exponentialRampToValueAtTime(1, at + (o.fm[2] || .4)); m2.connect(mg); mg.connect(s.frequency); m2.start(at); m2.stop(ende); }
      if (o.vib && d > .2) { const lfo = A.createOscillator(), lg = A.createGain(); lfo.frequency.value = o.vib[0]; lg.gain.setValueAtTime(0, at); lg.gain.linearRampToValueAtTime(f * o.vib[1], at + .25); lfo.connect(lg); lg.connect(s.frequency); lfo.start(at); lfo.stop(ende); }
      s.start(at); s.stop(ende); }
    aus.connect(this.bus.dry); if (o.echo) { const x = A.createGain(); x.gain.value = o.echo; aus.connect(x); x.connect(this.bus.wet); }
  },
  INS: {
    floete: { v: .15, a: .03, r: .08, w: [['sine', 1], ['triangle', 2, .16]], vib: [5.5, .008], echo: .35 },
    pfeif: { v: .13, a: .03, r: .08, w: [['sine', 2], ['sine', 4, .06]], vib: [6, .012], echo: .4, von: .94 },
    chip: { v: .05, w: [['square', 1]], q: [9, 5], r: .03, echo: .3, vib: [6, .006] },
    saege: { v: .06, a: .02, r: .15, w: [['sawtooth', 1, 1, -7], ['sawtooth', 1, 1, 7]], q: [7, 3], echo: .5 },
    zerre: { v: .05, a: .008, r: .05, w: [['sawtooth', 1], ['square', 1, .6, 9], ['sawtooth', 1.5, .35]], q: [6, 4], res: 3, echo: .25, vib: [5.5, .01] },
    blech: { v: .065, a: .025, r: .07, w: [['sawtooth', 1, 1, -5], ['sawtooth', 1, .8, 6]], q: [2.2, 5], qt: .09, echo: .3, vib: [5, .006] },
    geige: { v: .055, a: .02, r: .06, w: [['sawtooth', 1], ['triangle', 2, .3]], q: [6, 4], vib: [6, .01], echo: .25, von: .97 },
    akkordeon: { v: .05, a: .03, r: .06, w: [['square', 1, .7, -8], ['sawtooth', 1, .6, 8], ['square', 2, .25]], q: [6, 5], echo: .2 },
    klarinette: { v: .075, a: .02, r: .05, w: [['square', 1]], q: [4, 3], echo: .25, vib: [5, .006], von: .96 },
    orgel: { v: .07, a: .008, r: .04, w: [['sine', 1], ['sine', 2, .6], ['sine', 3, .35], ['sine', 4, .2]], echo: .25, vib: [6.5, .005] },
    theremin: { v: .13, a: .08, r: .2, w: [['sine', 1], ['triangle', 1, .3]], vib: [5.5, .014], echo: .55, von: .84, gl: .16 },
    tuba: { v: .11, a: .02, r: .06, w: [['sawtooth', .5], ['triangle', .5, .8]], q: [3, 5], qt: .08, echo: .15 },
    glocke: { v: .1, perk: 1.1, w: [['sine', 1]], fm: [3.5, 1.4, .5], echo: .45 },
    vibes: { v: .13, perk: .9, w: [['sine', 1], ['sine', 4, .15]], echo: .4 },
    marimba: { v: .17, perk: .32, w: [['sine', 1], ['sine', 4, .25]], echo: .2 },
    harfe: { v: .1, perk: .6, w: [['triangle', 1], ['sine', 2, .3]], echo: .45 },
    pluck: { v: .06, perk: .28, w: [['sawtooth', 1], ['triangle', 1, .7]], q: [9, 1.5], qt: .18, echo: .35 },
    pizz: { v: .14, perk: .2, w: [['triangle', 1], ['sawtooth', 1, .2]], q: [6, 1.5], qt: .12, echo: .2 },
    banjo: { v: .07, perk: .24, w: [['sawtooth', 1], ['square', 2, .3]], q: [11, 2], qt: .1, res: 2, echo: .12 }
  },
  BAS: {
    rund: { v: .24, r: .05, w: [['triangle', 1], ['sine', .5, .4]] }, pizz: { v: .27, perk: .32, w: [['triangle', 1], ['sine', 1, .6]] }, sub: { v: .26, a: .02, r: .12, w: [['sine', 1], ['triangle', 1, .3]] },
    saeg: { v: .11, r: .03, w: [['sawtooth', 1], ['square', .5, .5]], q: [7, 2.5] }, acid: { v: .1, r: .03, w: [['sawtooth', 1]], q: [14, 2], qt: .13, res: 9 }, slap: { v: .17, perk: .26, w: [['sawtooth', 1], ['triangle', 1]], q: [12, 2], qt: .09, res: 3 }, tubab: { v: .17, a: .015, r: .05, w: [['sawtooth', 1, .5], ['triangle', 1]], q: [2.5, 4], qt: .06 }
  },
  AKK: {
    flaeche: { v: .02, a: .25, r: .5, lang: 1, w: [['sawtooth', 1, 1, -9], ['sawtooth', 1, 1, 9]], q: [2.5, 4], echo: .3 }, stab: { v: .04, perk: .16, w: [['square', 1, .5], ['triangle', 1]], q: [6, 3], echo: .25 }, schrumm: { v: .045, perk: .22, versatz: .012, w: [['sawtooth', 1, .5], ['triangle', 1]], q: [8, 2], qt: .12 },
    zerrakk: { v: .028, r: .04, kurz: 2, quint: 1, w: [['sawtooth', 1, 1, -6], ['square', 1, .6, 6]], q: [6, 4], res: 2 }, orgelakk: { v: .022, a: .02, r: .15, lang: .45, w: [['sine', 1], ['sine', 2, .7], ['sine', 3, .5], ['square', 1, .25]], echo: .2 }
  },
  rausch(at, d, v, typ, f) { if (!this.bus) return; const A = this.ac, s = A.createBufferSource(), g = A.createGain(), q = A.createBiquadFilter(); s.buffer = this.noiseBuf; q.type = typ; q.frequency.value = f; g.gain.setValueAtTime(v, at); g.gain.exponentialRampToValueAtTime(.0008, at + d); s.connect(q); q.connect(g); g.connect(this.bus.dry); s.start(at, (at * 7.3) % .2, d + .02); },
  schlagzeug(s, i, at, fuell) {
    const x = (p, c) => p && p[i % p.length] === c;
    if (x(s.k, 'x')) this.ton(48, at, .1, .5, { perk: .2, w: [['sine', 1]], von: 3.4, gl: .07 });
    if (x(s.s, 'x') || fuell && i >= 12) { this.rausch(at, .15, .17, 'highpass', 1400); this.ton(190, at, .05, .13, { perk: .09, w: [['triangle', 1]], von: 1.4 }); }
    if (x(s.s, 'c')) for (const o of [0, .012, .026]) this.rausch(at + o, .1, .1, 'bandpass', 1700);
    if (x(s.h, 'x')) this.rausch(at, i % 4 === 2 ? .08 : .035, i % 4 ? .045 : .06, 'highpass', 7500);
    if (x(s.p, 'w')) this.ton(i % 4 ? 820 : 640, at, .03, .1, { perk: .06, w: [['sine', 1]] });
    if (x(s.p, 't') || fuell && i >= 8 && i % 2 === 0) this.ton(150 - i * 4, at, .1, .26, { perk: .22, w: [['sine', 1]], von: 1.8 });
  },
  schritt(s, n, at) { // einen Sechzehntelschritt einplanen
    const L = LEITER[s.l], hz = (st, okt) => s.root * 2 ** (okt + (L[((st % 7) + 7) % 7] + 12 * Math.floor(st / 7)) / 12), d = 60 / s.bpm / 4, takt = n >> 4, i = n % 16, teil = takt >> 2, F = s.form[teil % s.form.length], voll = F === 'A' || F === 'B' || F === 'C' || F === 'D', B = F === 'B' || F === 'b', ak = (B ? s.ch2 : s.ch)[takt % 4];
    if (s.sw && i % 2) at += d * s.sw;
    if (i === 0 && takt % 4 === 0 && teil && voll) this.rausch(at, .9, .07, 'highpass', 5000);
    if (voll) this.schlagzeug(s, i, at, takt % 8 === 7);
    const b = s.bass[i]; if (b !== '.' && b !== '-') { let l = 1; while (s.bass[i + l] === '-') l++; this.ton(hz(ak + ({ r: 0, 3: 2, 5: 4, o: 7 })[b], s.root > 90 ? -1 : 0), at, d * l * .9, 1 * this.BAS[s.bs].v * (voll ? 1 : .7), this.BAS[s.bs]); }
    const K = this.AKK[s.akk]; if (F !== 'D' && s.akkP[i] === 'x') (K.quint ? [0, 4, 7] : [0, 2, 4]).forEach((q, j) => this.ton(hz(ak > 4 ? ak + q - 7 : ak + q, 1), at + j * (K.versatz || 0), K.lang ? d * 15.5 * K.lang : d * (K.kurz || 1), K.v, K));
    const a = s.arp[i % s.arp.length]; if (F !== 'D' && a !== '.' && (F !== 'A' || teil % 2)) { const j = +a, I = this.INS[s.arpI]; this.ton(hz(ak + [0, 2, 4, 7, 9, 11][j], 1), at, d, I.v * (F === 'C' ? .75 : .45), I); }
    if ('ABab'.includes(F)) { const m = B ? s.b : s.a, z = n % 64, c = m[z]; if (c !== '.' && c !== '-') { let l = 1; while (m[z + l] === '-') l++; const I = this.INS[s.lead], o = s.lead === 'pfeif' ? 1 : 2; this.ton(hz(parseInt(c, 16), o), at, d * l * .92, I.v, I); if (F === 'B' && teil >= s.form.length / 2 && l > 1) this.ton(hz(parseInt(c, 16) - 2, o), at, d * l * .9, I.v * .45, I); } }
  },
  tick() {
    const s = this.songs[this.track]; if (!s || !this.on || document.hidden || !this.ac) { this.next = 0; return; } if (!this.bus || this.bus.n !== this.track) this.neuerBus();
    const now = this.ac.currentTime, d = 60 / s.bpm / 4 / (1 + .1 * this.druck); if (!this.next || this.next < now - .2) this.next = now + .06;
    while (this.next < now + .2) { this.schritt(s, this.step++, this.next); this.next += d; }
  }
});
for (const L of LEVELS) if (MUSIK[L.id]) L.song = L.id;
