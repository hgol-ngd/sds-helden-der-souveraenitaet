// Musik: Klangerzeugung und Abspielen. Die Stücke stehen in js/stuecke.js, alles entsteht live im Browser.
// Zupf-, Schlag- und Tasteninstrumente werden einmal berechnet und als Klang gemerkt, Bläser, Streicher und Orgeln laufen über Oszillatoren.
(() => { // eigener Bereich, damit sich keine Namen mit den übrigen Dateien beißen
const AKKORD = { '': [0, 4, 7], m: [0, 3, 7], 5: [0, 7, 12], 6: [0, 4, 7, 9], m6: [0, 3, 7, 9], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], 9: [0, 4, 10, 14], m9: [0, 3, 10, 14], maj9: [0, 4, 11, 14], add9: [0, 4, 7, 14], sus4: [0, 5, 7], sus2: [0, 2, 7], '7sus4': [0, 5, 7, 10], dim: [0, 3, 6], dim7: [0, 3, 6, 9], m7b5: [0, 3, 6, 10], '7b9': [0, 4, 10, 13], aug: [0, 4, 8] };
const TONNAME = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

// Notenschrift: angelehnt an ABC. C D E = eingestrichene Oktave, c d e = zweigestrichen, ' höher, , tiefer, ^ _ = Vorzeichen (gelten nur für die eine Note),
// Zahl = Länge in Achteln, / halbiert, z = Pause, - bindet an die nächste gleiche Note, | trennt Takte. k = Tonart als Zahl der Kreuze (+) oder B (-).
function lesNoten(txt, k = 0) {
  const vz = {}; for (let i = 0; i < Math.abs(k); i++) vz[(k > 0 ? 'FCGDAEB' : 'BEADGCF')[i]] = Math.sign(k);
  return txt.split('|').map(t => {
    const aus = []; let pos = 0, bind = null;
    for (const m of t.matchAll(/([_^=]?)([A-Ga-gz])([',]*)(\d*)(\/?)(-?)/g)) {
      const d = (m[4] ? +m[4] : 1) * (m[5] ? 1 : 2), B = m[2].toUpperCase();
      if (B !== 'Z') {
        let n = 60 + TONNAME[B] + (m[2] !== B ? 12 : 0) + (m[1] ? { _: -1, '^': 1, '=': 0 }[m[1]] : vz[B] || 0);
        for (const c of m[3]) n += c === ',' ? -12 : 12;
        if (bind && bind.n === n) bind.d += d; else aus.push({ i: pos, n, d });
        bind = m[6] ? aus[aus.length - 1] : null;
      }
      pos += d;
    }
    aus.lang = pos; return aus;
  });
}
function lesAkkord(s) {
  const m = s.match(/^([A-G])([b#]?)([^/]*)(?:\/([A-G])([b#]?))?$/), h = (a, b) => (TONNAME[a] + (b === '#' ? 1 : b === 'b' ? -1 : 0) + 12) % 12, w = h(m[1], m[2]);
  return { w, iv: AKKORD[m[3]], b: m[4] ? h(m[4], m[5]) : w, name: s };
}

// ---- berechnete Klänge: f Frequenz, r Abtastrate, gibt Float32Array zurück ----
const saite = (f, r, sek, o) => { // gezupfte Saite (Karplus-Strong)
  const N = sek * r | 0, y = new Float32Array(N), b = o.b ?? .5, P = r / f, L = Math.floor(P - b - .15), d = P - b - L, C = (1 - d) / (1 + d), z = new Float32Array(L), g = Math.pow(.001, 1 / (f * o.t));
  let lp = 0, m = 0; for (let i = 0; i < L; i++) { lp += (Math.random() * 2 - 1 - lp) * o.hell; z[i] = lp; }
  const p = Math.max(1, L * (o.zupf || .22) | 0), q = z.slice(); for (let i = 0; i < L; i++) { z[i] = q[i] - q[(i + p) % L]; m += z[i] / L; } for (let i = 0; i < L; i++) z[i] -= m;
  let k = 0, x1 = 0, a1 = 0, y1 = 0; for (let i = 0; i < N; i++) { const x = z[k], v = g * ((1 - b) * x + b * x1); x1 = x; const a = C * v + a1 - C * y1; a1 = v; y1 = a; z[k] = a; k = (k + 1) % L; y[i] = x; }
  return y;
};
const teil = (f, r, sek, liste, o = {}) => { // Teiltöne [Verhältnis, Stärke, Abklingzeit]
  const N = sek * r | 0, y = new Float32Array(N);
  for (const [v, a, t] of liste) { const w = 2 * Math.PI * f * v / r; if (w > 2.6) continue; const c = 2 * Math.cos(w), g = Math.exp(-6.9 / (t * r)); let s1 = -Math.sin(w), s2 = -Math.sin(2 * w), e = a; for (let i = 0; i < N; i++) { const s = c * s1 - s2; s2 = s1; s1 = s; y[i] += s * e; e *= g; } }
  if (o.klopf) { let lp = 0; for (let i = 0; i < r * .03; i++) { lp += (Math.random() * 2 - 1 - lp) * (o.kf || .2); y[i] += lp * o.klopf * Math.exp(-i / (r * .006)); } }
  return y;
};
const fm = (f, r, sek, o) => { const N = sek * r | 0, y = new Float32Array(N), w = 2 * Math.PI * f / r; for (let i = 0; i < N; i++) { const t = i / r, e = Math.exp(-6.9 * t / o.t); let m = 0; for (const [v, x, z] of o.m) m += x * Math.exp(-t / z) * Math.sin(w * v * i); y[i] = e * Math.sin(w * i + m); } return y; };
const RECHNE = {
  nylon: (f, r) => saite(f, r, 1.7, { t: 2.2, hell: .28, b: .5 }), stahl: (f, r) => saite(f, r, 1.7, { t: 2.2, hell: .4, b: .46, zupf: .16 }),
  ukulele: (f, r) => saite(f, r, .9, { t: .9, hell: .4, b: .5, zupf: .3 }), banjo: (f, r) => saite(f, r, .8, { t: .7, hell: .5, b: .42, zupf: .12 }),
  harfe: (f, r) => saite(f, r, 2.2, { t: 3, hell: .22, b: .5, zupf: .4 }), pizz: (f, r) => saite(f, r, .5, { t: .42, hell: .25, b: .5, zupf: .3 }),
  daempf: (f, r) => saite(f, r, .3, { t: .22, hell: .4, b: .5 }), cembalo: (f, r) => saite(f, r, 1.1, { t: 1.3, hell: .8, b: .3, zupf: .08 }),
  klavier: (f, r) => teil(f, r, 1.8, [1, 2, 3, 4, 5, 6, 7].map(n => [n * Math.sqrt(1 + .0006 * n * n), [1, .55, .32, .2, .12, .07, .04][n - 1], 2.4 / (.6 + n * .5) * Math.min(1.4, (330 / f) ** .4)]), { klopf: .25 }),
  honky: (f, r) => { const a = teil(f * .9975, r, 1.1, [1, 2, 3, 4, 5, 6].map(n => [n, 1 / n, 1.3 / (.7 + n * .3)]), { klopf: .4 }), b = teil(f * 1.0035, r, 1.1, [1, 2, 3, 4, 5].map(n => [n, .8 / n, 1.2 / (.7 + n * .3)])); return a.map((x, i) => x + b[i]); },
  epiano: (f, r) => fm(f, r, 1.9, { t: 2.2, m: [[1, 1.1, .5], [14, .16, .05]] }), glocke: (f, r) => teil(f, r, 1.8, [[1, 1, 2], [2.76, .35, .9], [5.4, .15, .4]]),
  spieluhr: (f, r) => teil(f, r, 1.3, [[1, 1, 1.4], [3.0, .25, .5], [6.2, .12, .2]], { klopf: .15 }), vibes: (f, r) => { const y = teil(f, r, 2, [[1, 1, 2.4], [4, .16, .7], [10, .04, .15]]); for (let i = 0; i < y.length; i++) y[i] *= 1 - .22 * Math.sin(34 * i / r); return y; },
  marimba: (f, r) => teil(f, r, .7, [[1, 1, .75], [3.93, .22, .2], [9.2, .06, .06]], { klopf: .3 }), xylo: (f, r) => teil(f, r, .5, [[1, 1, .4], [3, .4, .18], [6.1, .15, .08]], { klopf: .4, kf: .4 }),
  kalimba: (f, r) => teil(f, r, 1.1, [[1, 1, 1.1], [2, .12, .5], [5.8, .14, .12]], { klopf: .35 }), steel: (f, r) => teil(f, r, .9, [[1, 1, .9], [2.005, .5, .6], [3.01, .22, .35], [4.1, .1, .2]], { klopf: .2 }),
  clav: (f, r) => saite(f, r, .5, { t: .45, hell: .5, b: .4, zupf: .08 }), pauke: (f, r) => teil(f, r, 1.3, [[1, 1, 1.3], [1.5, .5, .8], [1.99, .3, .5], [2.44, .18, .35]], { klopf: .8, kf: .12 }),
  kbass: (f, r) => { const a = saite(f, r, 1.1, { t: 1.2, hell: .16, b: .5, zupf: .35 }), b = teil(f, r, 1.1, [[1, .3, .9], [2, .2, .6], [3, .08, .3]], { klopf: .15 }); return a.map((x, i) => x * .9 + b[i]); },
  ebass: (f, r) => { const a = saite(f, r, 1.4, { t: 2, hell: .3, b: .5, zupf: .25 }), b = teil(f, r, 1.4, [[1, .3, 1.6], [2, .14, 1]]); return a.map((x, i) => x + b[i]); },
  slap: (f, r) => { const a = saite(f, r, .8, { t: 1, hell: .5, b: .45, zupf: .12 }), b = teil(f, r, .8, [[1, .3, .8], [2, .18, .4]], { klopf: .3, kf: .5 }); return a.map((x, i) => x + b[i]); }
};
const rausch = (r, sek, t, fn) => { const N = sek * r | 0, y = new Float32Array(N); let a = 0, b = 0; for (let i = 0; i < N; i++) { const w = Math.random() * 2 - 1; a += (w - a) * fn[0]; b += (a - b) * fn[1]; y[i] = (a - b) * Math.exp(-6.9 * i / (t * r)); } return y; }; // Bandpass aus zwei Tiefpässen
const plus = (a, b, g = 1) => { for (let i = 0; i < Math.min(a.length, b.length); i++) a[i] += b[i] * g; return a; };
const fell = (r, sek, f0, f1, k, t) => { const N = sek * r | 0, y = new Float32Array(N); let p = 0; for (let i = 0; i < N; i++) { const s = i / r; p += 2 * Math.PI * (f1 + (f0 - f1) * Math.exp(-s / k)) / r; y[i] = Math.sin(p) * Math.exp(-6.9 * s / t) * Math.min(1, i / 20); } return y; };
const TROMMEL = { // [Lautstärke, Seite, Berechnung]
  k: [.5, 0, r => plus(fell(r, .32, 170, 50, .025, .34), rausch(r, .32, .02, [.5, .1]), .25)], K: [.5, 0, r => fell(r, .5, 90, 44, .04, .6)],
  s: [.34, .05, r => plus(rausch(r, .26, .2, [.75, .08]), fell(r, .26, 260, 185, .02, .13), .55)], b: [.2, .1, r => { const y = rausch(r, .3, .32, [.45, .08]); for (let i = 0; i < r * .03; i++) y[i] *= i / (r * .03); return y; }],
  r: [.26, .15, r => plus(teil(1700, r, .06, [[1, 1, .03], [.48, .7, .05]]), rausch(r, .06, .01, [.8, .1]), .4)], c: [.3, -.1, r => { const y = rausch(r, .25, .16, [.5, .14]); for (const q of [0, .011, .022]) for (let i = 0; i < r * .009; i++) y[(q * r | 0) + i] *= 1.8 * (1 - i / (r * .009)); return y; }],
  h: [.11, .25, r => rausch(r, .07, .05, [1, .65])], o: [.1, .25, r => rausch(r, .35, .3, [1, .62])], y: [.12, .3, r => plus(teil(3300, r, .7, [[1, .4, .7], [1.47, .3, .6], [1.83, .25, .5]]), rausch(r, .7, .25, [1, .6]), .8)],
  m: [.1, -.3, r => { const y = rausch(r, .1, .11, [.9, .5]); for (let i = 0; i < r * .02; i++) y[i] *= i / (r * .02); return y; }], t: [.12, -.25, r => plus(teil(5200, r, .2, [[1, .5, .15], [1.23, .5, .12], [.81, .3, .1]]), rausch(r, .2, .1, [1, .6]), .6)],
  w: [.24, -.35, r => teil(820, r, .1, [[1, 1, .07], [2.6, .3, .03]], { klopf: .2 })], W: [.24, -.25, r => teil(610, r, .1, [[1, 1, .08], [2.6, .3, .03]], { klopf: .2 })],
  g: [.3, .3, r => plus(fell(r, .22, 370, 320, .01, .2), rausch(r, .22, .02, [.5, .1]), .3)], G: [.36, .2, r => plus(fell(r, .32, 240, 205, .012, .32), rausch(r, .32, .02, [.4, .08]), .25)],
  T: [.42, -.2, r => fell(r, .35, 220, 140, .04, .34)], U: [.48, .2, r => fell(r, .45, 150, 88, .05, .45)], C: [.17, -.15, r => rausch(r, 1.5, 1.5, [.95, .35])], B: [.15, .3, r => teil(560, r, .2, [[1, 1, .16], [1.5, .8, .12], [2.9, .2, .05]])],
  x: [.2, .35, r => plus(teil(1900, r, .05, [[1, 1, .03], [1.34, .6, .02]]), rausch(r, .05, .015, [1, .3]), .8)], j: [.17, -.3, r => plus(teil(1200, r, .06, [[1, .5, .03], [2.3, .4, .02]]), rausch(r, .06, .02, [.9, .2]), 1)]
};

// ---- gehaltene Klänge: w Oszillatoren [Form, Vielfaches, Stärke, Verstimmung], q Filter [Vielfaches am Anfang, danach], a Einschwingen, r Ausklingen ----
const HALTE = {
  floete: { v: .3, a: .045, r: .09, w: [['sine', 1], ['triangle', 2, .1], ['sine', 3, .04]], vib: [5.2, 7], hauch: .05 }, pfeif: { v: .24, a: .03, r: .07, w: [['sine', 1]], vib: [5.8, 12], gl: -60, hauch: .03 },
  okarina: { v: .28, a: .04, r: .1, w: [['sine', 1], ['sine', 2, .12], ['triangle', 1, .3]], vib: [4.8, 8] }, klarinette: { v: .19, a: .03, r: .06, w: [['square', 1, .55], ['sine', 1, .6]], q: [3.2, 4.5], vib: [5, 5] },
  geige: { v: .15, a: .05, r: .08, w: [['sawtooth', 1, 1], ['sawtooth', 1, .5, 5]], q: [3, 5], max: 3600, vib: [5.6, 11], gl: -25 }, streicher: { v: .13, a: .16, r: .3, w: [['sawtooth', 1, 1, -8], ['sawtooth', 1, 1, 7]], q: [2.5, 3.5], max: 2400 },
  streichkurz: { v: .17, a: .012, r: .07, w: [['sawtooth', 1, 1, -7], ['sawtooth', 1, 1, 8]], q: [5, 2.5], max: 2800, kurz: 1 }, cello: { v: .2, a: .06, r: .12, w: [['sawtooth', 1, 1], ['triangle', 1, .6, 4]], q: [3.5, 5], max: 2000, vib: [5, 9] },
  trompete: { v: .15, a: .03, r: .06, w: [['sawtooth', 1, 1, -3], ['sawtooth', 1, .7, 4]], q: [1.8, 4.2], max: 3200, vib: [5.2, 6] }, blech: { v: .12, a: .03, r: .08, w: [['sawtooth', 1, 1, -7], ['sawtooth', 1, 1, 6]], q: [1.6, 3.4], max: 2600 },
  horn: { v: .2, a: .06, r: .12, w: [['sawtooth', 1, .8], ['sine', 1, .8]], q: [1.5, 2.6], max: 1500 }, posaune: { v: .19, a: .035, r: .07, w: [['sawtooth', 1, 1]], q: [2, 5], max: 1900, gl: -40 }, tuba: { v: .34, a: .025, r: .06, w: [['sawtooth', 1, .5], ['triangle', 1, .9]], q: [3, 5], max: 900 },
  sax: { v: .16, a: .03, r: .07, w: [['sawtooth', 1, .7], ['square', 1, .4, 3]], q: [2.6, 4], max: 2300, res: 2, vib: [5, 9], gl: -40 }, akkordeon: { v: .12, a: .035, r: .06, w: [['square', 1, .7, -8], ['sawtooth', 1, .6, 7], ['triangle', 2, .4]], q: [4, 5], max: 2900 },
  orgel: { v: .16, a: .01, r: .05, w: [['sine', 1], ['sine', 2, .5], ['sine', 3, .3]], vib: [6, 4] }, kirche: { v: .13, a: .05, r: .3, w: [['sine', 1], ['sine', 2, .7], ['sine', 4, .35], ['sine', .5, .5]] },
  warm: { v: .19, a: .02, r: .1, w: [['triangle', 1], ['sawtooth', 1, .35, 6]], q: [6, 3.5], max: 2400, vib: [5, 7] }, synth: { v: .13, a: .015, r: .12, w: [['sawtooth', 1, 1, -7], ['sawtooth', 1, 1, 7]], q: [7, 3], qt: .35, max: 3200, vib: [5, 6] },
  chip: { v: .13, a: .004, r: .03, w: [['square', 1, .8], ['triangle', 1, .6]], q: [6, 4], max: 3400, vib: [6, 8] }, theremin: { v: .24, a: .09, r: .18, w: [['sine', 1], ['triangle', 1, .3]], vib: [5.4, 24], gl: -180 },
  flaeche: { v: .11, a: .5, r: .8, w: [['sawtooth', 1, 1, -11], ['sawtooth', 1, 1, 10]], q: [1.5, 3], qt: 1.2, max: 1500 }, chor: { v: .15, a: .25, r: .4, w: [['triangle', 1, 1, -9], ['sawtooth', 1, .35, 9], ['triangle', 2, .15]], q: [2.5, 3], max: 1300, vib: [4.6, 10] },
  zerr: { v: .13, a: .006, r: .05, w: [['sawtooth', 1, 1, -5], ['square', 1, .6, 6]], q: [5, 3.5], max: 2300, res: 1.5, vib: [5.5, 9] }, surf: { v: .17, a: .004, r: .08, w: [['sawtooth', 1, .8], ['triangle', 1, .8]], q: [8, 2.5], qt: .22, max: 3400, vib: [6.5, 13] },
  sbass: { v: .25, a: .006, r: .05, w: [['sawtooth', 1, .6], ['triangle', 1, 1]], q: [9, 3], qt: .16, max: 1100 }, acid: { v: .2, a: .004, r: .04, w: [['sawtooth', 1]], q: [16, 3], qt: .14, max: 1700, res: 6 }, sub: { v: .24, a: .015, r: .08, w: [['sine', 1], ['triangle', 1, .35], ['sine', 2, .3], ['sine', 3, .1]] }
};
// Hall und Seite je Klang; was fehlt, liegt nah an der Mitte
const RAUM = { floete: [.3, -.12], pfeif: [.3, .1], okarina: [.4, 0], geige: [.3, -.2], streicher: [.45, .15], streichkurz: [.3, .15], cello: [.35, .25], trompete: [.25, .12], blech: [.25, -.18], horn: [.4, -.25], posaune: [.2, .2], klarinette: [.25, .15], sax: [.25, .1], akkordeon: [.2, -.1], warm: [.35, 0], synth: [.35, 0], theremin: [.5, 0], flaeche: [.45, 0], chor: [.6, 0], surf: [.45, -.1], zerr: [.15, -.15], kirche: [.6, 0], nylon: [.2, -.25], stahl: [.18, .28], ukulele: [.15, -.25], banjo: [.12, .28], harfe: [.4, .3], pizz: [.3, .25], daempf: [.12, .32], klavier: [.2, -.15], honky: [.15, -.12], epiano: [.25, -.18], glocke: [.45, .3], spieluhr: [.4, .28], vibes: [.35, .2], marimba: [.2, .28], xylo: [.2, .3], kalimba: [.35, -.25], steel: [.3, .12], cembalo: [.25, .25], clav: [.08, .28], pauke: [.35, .1] };
// Abgleich in Dezibel, damit alle Instrumente gleich laut wirken (gemessen)
const EICH = { floete: -4.5, pfeif: -2.5, okarina: -6, klarinette: -2.5, geige: 3, streicher: 3, streichkurz: 3, cello: -1, trompete: 3, blech: 3.5, horn: -3.5, posaune: 2, tuba: -5, sax: 3, akkordeon: 3, warm: .7, synth: 2.5, theremin: -4.5, flaeche: 3, chor: 2.5, zerr: 3, surf: -1, sbass: -3, sub: -4, nylon: 1.5, stahl: 3.5, ukulele: 3.5, banjo: 4.5, pizz: 5, daempf: 6, cembalo: 5, honky: 1.5, epiano: -1.5, vibes: -1.5, marimba: 1.5, xylo: 3, kalimba: 1, steel: 1.5, clav: 4, kbass: 2, ebass: .5, slap: 3.5 };
const WIRBEL = { snare: ['s', '..o.X.xX'], tom: ['TTUU', 'x.xxX.xx'], besen: ['b', '..x...xx'], conga: ['gGgG', 'x.xxx.x.'], klatsch: ['c', '....x.x.'], holz: ['wWwW', 'x.x.xxx.'] };

Object.assign(Snd, {
  druck: 0, klang: {}, wo: {}, warte: [], ab: 0,
  // ---- Stück vorbereiten ----
  baue(s) { // Text in Takte übersetzen, einmal pro Stück
    if (s.plan) return s; const T = s.takt || 16; s.takt = T; s.plan = [];
    for (const e of s.form.trim().split(/\s+/)) {
      const [tn, an] = e.split('.'), t = s.teile[tn], arr = s.satz[an];
      t.A ||= t.ch.split('|').map(x => { const l = x.trim().split(/\s+/).map(lesAkkord); return l.map((a, i) => ({ ...a, i: Math.round(T * i / l.length) })); }); t.M ||= t.m ? lesNoten(t.m, s.k) : []; t.N ||= t.n ? lesNoten(t.n, s.k) : [];
      t.A.forEach((a, i) => s.plan.push({ a, m: t.M[i], n: t.N[i], arr, i, von: t.A.length, teil: e }));
    }
    s.plan.forEach((p, i) => { p.folgt = s.plan[(i + 1) % s.plan.length].a[0]; }); s.start = s.plan.map((p, i) => p.i ? -1 : i).filter(i => i >= 0); return s;
  },
  lage(a, vor, mitte) { // Umkehrung wählen, die am nächsten am vorigen Akkord liegt
    let best, bw = 1e9; const iv = a.iv.length > 4 ? a.iv.slice(0, 4) : a.iv, ziel = vor ? vor.reduce((x, y) => x + y) / vor.length : mitte;
    for (let u = 0; u < iv.length; u++) for (let o = 3; o < 7; o++) { const v = iv.map((x, j) => a.w + x % 12 + (j < u ? 12 : 0) + o * 12).sort((x, y) => x - y), m = v.reduce((x, y) => x + y) / v.length, w = Math.abs(m - ziel) + Math.abs(m - mitte) * .6 + (v[v.length - 1] - v[0] > 13 ? 3 : 0); if (w < bw) { bw = w; best = v; } }
    return best;
  },
  takt(s, n) { // alle Töne eines Taktes: { i Schritt, art, k Klang, n Tonhöhe, d Länge, v Stärke }
    const p = s.plan[n % s.plan.length], T = s.takt, R = p.arr, ev = [], runde = Math.floor(n / s.plan.length), tr = runde % 2 ? s.dreh || 0 : 0, letzt = p.i === p.von - 1, A = i => { let a = p.a[0]; for (const x of p.a) if (x.i <= i) a = x; return a; };
    const auf = i => (i ? i % 4 ? .86 : .95 : 1), muster = x => { const l = x.split('|'); return l[p.i % l.length].replace(/ /g, ''); };
    const stimme = (noten, wer, v) => { if (noten && wer) for (const w of wer.split('&')) { const h = w.includes('~'), o = (w.split('+').length - 1 - (w.split('_').length - 1)) * 12, k = w.replace(/[~+_]/g, ''); for (const e of noten) { let q = e.n; if (h) { const a = A(e.i); let b = 99; for (const x of a.iv) for (let z = 24; z < 108; z += 12) { const y = a.w + x + z, u = e.n - y; if (u >= 3 && u < b) { b = u; q = y; } } } ev.push({ i: e.i, k, n: q + o + tr, d: e.d, v: v * auf(e.i) * (h ? .5 : 1) }); } } };
    stimme(p.m, R.l, 1.05); stimme(p.n, R.n, .55);
    if (R.b) { // Bass
      const k = R.b[0].replace(/_/g, ''), mu = R.b[1], lauf = mu === 'lauf', x = lauf ? '1...'.repeat(T / 4) : muster(mu), tief = q => { let y = q % 12 + 24; while (y < 31) y += 12; return y; };
      for (let i = 0; i < T; i++) { const c = x[i]; if (!c || c === '.' || c === '-') continue; let d = 1; while (x[i + d] === '-') d++; const a = A(i), g = tief(a.b), next = p.a.find(z => z.i > i) || p.folgt; let q = g;
        if (lauf) { const st = i / 4, bis = (p.a.find(z => z.i > i)?.i ?? T) - i, zi = tief(next.b); d = 3.6; if (i === a.i) q = g; else if (bis <= 4) q = zi + (zi > (this.lb || g) ? -1 : (n + st) % 3 ? 1 : -5); else q = g + [a.iv[2], a.iv[1], 12, a.iv[1]][(st + p.i) % 4]; this.lb = q; }
        else if (c === '3') q = g + a.iv[1]; else if (c === '5') q = g + (a.iv[2] % 12 || 7); else if (c === '4') q = g - 5; else if (c === '7') q = g + 10; else if (c === '6') q = g + 9; else if (c === '8') q = g + 12; else if (c === 'a') { const z = tief(next.b); q = z + (z > g ? -1 : 1); } else if (c === 'A') q = tief(next.b) - 2;
        ev.push({ i, k, n: q + tr, d: d * .94, v: .82 * auf(i), bass: 1 }); } }
    let ly = 0; for (const [kk, mu, v = .5] of R.c || []) { // Begleitung: x Akkord, X betont, 0 bis 7 einzelne Akkordtöne
      const o = (kk.split('+').length - 1 - (kk.split('_').length - 1)) * 12, k = kk.replace(/[+_]/g, ''), x = muster(mu), sl = '_v' + ly++;
      for (let i = 0; i < T; i++) { const c = x[i]; if (!c || c === '.' || c === '-') continue; let d = 1; while (x[i + d] === '-') d++; const a = A(i), vor = this.vor[sl], L = vor?.a === a ? vor.L : this.lage(a, vor?.L, 63); this.vor[sl] = { a, L };
        const zupf = !!RECHNE[k] && !HALTE[k], len = d === 1 && zupf ? 6 : d;
        if (c === 'x' || c === 'X' || c === 'u') { const rev = c === 'u' ? [...L].reverse() : L; rev.forEach((q, j) => ev.push({ i, off: /nylon|stahl|ukulele|banjo|harfe|cembalo/.test(k) ? j * .011 : 0, k, n: q + o + tr, d: len, v: v * (c === 'X' ? 1.2 : c === 'u' ? .7 : 1) * .6 * auf(i) })); }
        else { const j = +c; ev.push({ i, k, n: L[j % L.length] + 12 * (j / L.length | 0) + o + tr, d: zupf ? Math.max(len, 5) : d, v: v * 1.2 * auf(i) }); } } }
    if (R.d) { const F = letzt && R.f && WIRBEL[R.f], ab = T - 8; // Schlagwerk, am Teilende ein Wirbel
      for (const g of R.d.trim().split(/\s+/)) { const [t, mu] = g.split(':'), x = muster(mu); for (let i = 0; i < T; i++) { const c = x[i % x.length]; if (c === '.' || F && i >= ab && 'srcbgGwW'.includes(t)) continue; ev.push({ i, t, v: { x: .75, X: 1, o: .38 }[c] }); } }
      if (F) for (let i = 0; i < 8; i++) { const c = F[1][i]; if (c !== '.') ev.push({ i: ab + i, t: F[0][(i >> 1) % F[0].length], v: { x: .7, X: 1, o: .4 }[c] }); }
      if (!p.i && R.cr) ev.push({ i: 0, t: 'C', v: .8 }); }
    return ev;
  },
  // ---- Klänge berechnen ----
  probe(k, n) { // gemerkter Klang; Tonhöhen im Abstand von drei Halbtönen
    const id = k + n; if (this.klang[id]) return this.klang[id]; const r = 32000, T = TROMMEL[k], y = T && n === '' ? T[2](r) : RECHNE[k](440 * 2 ** ((n - 69) / 12), r); let m = 0, e = 0; const N = Math.min(y.length, r * .15 | 0);
    for (let i = 0; i < y.length; i++) m = Math.max(m, Math.abs(y[i])); for (let i = 0; i < N; i++) e += y[i] * y[i]; const g = T && n === '' ? 1 / m : Math.min(1 / m, .22 / Math.sqrt(e / N)); // gleich laut machen
    const aus = Math.min(y.length, 900); for (let i = 0; i < y.length; i++) y[i] *= g; for (let i = 0; i < aus; i++) y[y.length - 1 - i] *= i / aus;
    const b = this.ac.createBuffer(1, y.length, r); b.copyToChannel(y, 0); return this.klang[id] = b;
  },
  raster: n => Math.round(n / 3) * 3,
  sammle(s) { // welche Klänge braucht das Stück?
    const w = new Map(), v = this.vor, lb = this.lb; this.vor = {}; for (let n = 0; n < s.plan.length * (s.dreh ? 2 : 1); n++) for (const e of this.takt(s, n)) { if (e.t) w.set(e.t, [e.t, '']); else if (!HALTE[e.k]) { const q = this.raster(e.n); w.set(e.k + q, [e.k, q]); } }
    this.vor = v; this.lb = lb; return w;
  },
  // ---- Abspielen ----
  play(n) { // weicher Wechsel; wer ein Stück wieder hört, steigt an einer anderen Stelle ein
    this.track = n; const s = this.songs[n]; if (!s) return; this.baue(s); const w = this.wo[n]; this.wo[n] = w === undefined ? 0 : (w + 1) % s.start.length; this.n = s.start[this.wo[n]]; this.vor = {}; this.lb = 0; this.liste = null; this.next = 0;
    if (this.ac) this.laden(s); this.neuerBus();
  },
  laden(s) { const w = this.sammle(s); if (Object.keys(this.klang).length > 170) for (const k in this.klang) if (!w.has(k)) delete this.klang[k]; this.warte = [...w.values()].filter(([k, n]) => !this.klang[k + n]); this.fuer = this.track; },
  neuerBus() {
    const A = this.ac; if (!A) return; const t = A.currentTime, s = this.songs[this.track];
    if (this.bus) { const alt = this.bus; alt.g.gain.cancelScheduledValues(t); alt.g.gain.setTargetAtTime(0, t, .25); setTimeout(() => { for (const x of alt.all) x.disconnect(); }, 2600); }
    if (!this.hall) { // Raum: abklingendes, dumpfer werdendes Rauschen
      const L = A.sampleRate * 1.7 | 0, b = A.createBuffer(2, L, A.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let lp = 0; for (let i = 0; i < L; i++) { const x = i / L; lp += (Math.random() * 2 - 1 - lp) * (.5 - .42 * x); d[i] = lp * Math.exp(-5.5 * x) * Math.min(1, i / 500); } }
      this.hall = b;
    }
    const g = A.createGain(), dry = A.createGain(), hs = A.createGain(), cv = A.createConvolver(), hoch = A.createBiquadFilter(), k = A.createDynamicsCompressor(); cv.buffer = this.hall; hs.gain.value = s?.hall ?? 1;
    hoch.type = 'highshelf'; hoch.frequency.value = 4200; hoch.gain.value = -4.5; k.threshold.value = -15; k.ratio.value = 2.5; k.attack.value = .01; k.release.value = .2;
    dry.connect(hoch); hs.connect(cv); cv.connect(hoch); hoch.connect(g); g.connect(k); k.connect(this.out); g.gain.value = s?.laut || 1; this.bus = { g, dry, hs, all: [g, dry, hs, cv, hoch, k], n: this.track, kan: {} };
  },
  kanal(k, hall, seite) { const B = this.bus; if (B.kan[k]) return B.kan[k]; const A = this.ac, g = A.createGain(), h = A.createGain(); h.gain.value = hall; let z = g; if (A.createStereoPanner) { z = A.createStereoPanner(); z.pan.value = seite; g.connect(z); } z.connect(B.dry); z.connect(h); h.connect(B.hs); B.all.push(g, h, z); return B.kan[k] = g; },
  trommel(t, at, v) { const [l, s] = TROMMEL[t], A = this.ac, q = A.createBufferSource(), g = A.createGain(); q.buffer = this.probe(t, ''); q.playbackRate.value = .985 + Math.random() * .03; g.gain.value = l * v * 1.45; q.connect(g); g.connect(this.kanal('*' + t, 'kK'.includes(t) ? .02 : .12, s)); q.start(at); },
  ton(k, n, at, d, v, bass) {
    v *= 10 ** ((EICH[k] || 0) / 20);
    const A = this.ac, R = RAUM[k] || [bass ? .04 : .2, 0], z = this.kanal(k + (bass ? 'b' : ''), R[0], bass ? 0 : R[1]), o = HALTE[k];
    if (!o) { const q = this.raster(n), s = A.createBufferSource(), g = A.createGain(), l = v * (bass ? .55 : .72); s.buffer = this.probe(k, q); s.playbackRate.value = 2 ** ((n - q) / 12); const e = at + d + (bass ? .02 : .1); g.gain.setValueAtTime(l, at); g.gain.setValueAtTime(l, e); g.gain.setTargetAtTime(0, e, bass ? .03 : .09); s.connect(g); g.connect(z); s.start(at); s.stop(e + .5); return; }
    if (o.kurz) d = Math.min(d, .16); const f = 440 * 2 ** ((n - 69) / 12), g = A.createGain(), a = Math.min(o.a, d * .6), e = at + Math.max(d, a + .01), l = v * o.v * Math.min(1.25, Math.max(.7, (520 / f) ** .25)), stop = e + o.r * 1.6 + .05; let ein = g;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(l, at + a); g.gain.setTargetAtTime(l * .78, at + a, .25); g.gain.setTargetAtTime(0, e, o.r / 3);
    if (o.q) { const q = A.createBiquadFilter(), M = o.max || 4000; q.type = 'lowpass'; q.Q.value = o.res || .7; q.frequency.setValueAtTime(Math.min(M, f * o.q[0]), at); q.frequency.linearRampToValueAtTime(Math.min(M, f * o.q[1]), at + (o.qt || .12)); q.connect(g); ein = q; }
    let lg; if (o.vib && d > .28) { const lfo = A.createOscillator(); lg = A.createGain(); lfo.frequency.value = o.vib[0] * (.96 + Math.random() * .08); lg.gain.setValueAtTime(0, at + .16); lg.gain.linearRampToValueAtTime(o.vib[1], at + .5); lfo.connect(lg); lfo.start(at); lfo.stop(stop); }
    for (const [typ, m, st = 1, c = 0] of o.w) { const s = A.createOscillator(); s.type = typ; s.frequency.value = f * m; if (o.gl) { s.detune.setValueAtTime(c + o.gl, at); s.detune.linearRampToValueAtTime(c, at + .06); } else s.detune.value = c; if (lg) lg.connect(s.detune); let y = ein; if (st !== 1) { y = A.createGain(); y.gain.value = st; y.connect(ein); } s.connect(y); s.start(at); s.stop(stop); }
    if (o.hauch) { const s = A.createBufferSource(), y = A.createGain(), q = A.createBiquadFilter(); s.buffer = this.noiseBuf; s.loop = true; q.type = 'bandpass'; q.frequency.value = Math.min(6000, f * 2); y.gain.value = o.hauch; s.connect(q); q.connect(y); y.connect(g); s.start(at); s.stop(stop); }
    g.connect(z);
  },
  zeit(s, i) { // Swing: s.sw verzögert die Zwischenachtel, s.sw16 die Zwischensechzehntel
    if (s.sw) { const b = Math.floor(i / 4) * 4, r = i - b, m = 2 + s.sw * 2; return b + (r < 2 ? r * m / 2 : m + (r - 2) * (4 - m) / 2); } if (s.sw16) { const b = Math.floor(i / 2) * 2; return b + (i - b) * (1 + (i - b === 1 ? s.sw16 : 0)); } return i;
  },
  spiele(s, n, at, d) { // einen Takt einplanen
    for (const e of this.takt(s, n)) { const t = at + this.zeit(s, e.i) * d + (e.off || 0) + (e.i ? Math.random() * .007 : 0), v = e.v * (.92 + Math.random() * .16); if (e.t) this.trommel(e.t, t, v); else this.ton(e.k, e.n, t, (this.zeit(s, e.i + e.d) - this.zeit(s, e.i)) * d * .96, v, e.bass); }
  },
  tick() {
    const s = this.songs[this.track]; if (!s || !this.on || document.hidden || !this.ac) { this.next = 0; return; } const A = this.ac; if (!s.plan || this.n === undefined) return this.play(this.track); if (!this.bus || this.bus.n !== this.track) this.neuerBus(); if (this.fuer !== this.track) this.laden(s);
    if (this.warte.length) { const t = performance.now(); while (this.warte.length && performance.now() - t < 9) { const [k, n] = this.warte.shift(); this.probe(k, n); } if (this.warte.length) return; }
    const now = A.currentTime, d = 15 / s.bpm / (1 + .1 * this.druck); if (!this.next || this.next < now - .1) { this.next = now + .08; this.liste = null; }
    // Taktweise planen, Töne erst kurz vorher anlegen
    for (;;) {
      if (!this.liste?.length) { if (this.next > now + .25) break; this.liste = this.takt(s, this.n).map(e => ({ ...e, z: this.zeit(s, e.i) })).sort((a, b) => a.z - b.z); this.t0 = this.next; this.next += s.takt * d; const p = s.start.filter(x => x <= this.n % s.plan.length).length - 1; this.wo[this.track] = p; this.n++; if (!this.liste.length) continue; }
      const e = this.liste[0], t = this.t0 + e.z * d; if (t > now + .25) break; this.liste.shift(); const u = Math.max(now, t + (e.off || 0) + (e.i ? Math.random() * .007 : 0)), v = e.v * (.92 + Math.random() * .16);
      if (e.t) this.trommel(e.t, u, v); else this.ton(e.k, e.n, u, (this.zeit(s, e.i + e.d) - e.z) * d * .96, v, e.bass);
    }
  }
});
Snd.baukasten = { HALTE, RECHNE, TROMMEL, AKKORD, lesNoten };
})();
