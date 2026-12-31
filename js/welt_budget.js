// Budget-Puzzle: Steine aus dem IT-Alltag fallen vom Himmel, Dave reitet darauf und puzzelt sie in sein Budget.
// Jede volle Reihe bezahlt einen Monat, zwölf Monate sind das Ziel. Alles Eigene liegt in G.w.bu.
{
const SP = 8, ZE = 12, FN = '"Lilita One",Impact,sans-serif';
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const txt = (c, s, x, y, px, col = '#fff', rand = INK, a = 'center', dick = px * .2) => { c.font = px + 'px ' + FN; c.textAlign = a; c.lineJoin = 'round'; if (rand) { c.strokeStyle = rand; c.lineWidth = dick; c.strokeText(s, x, y); } c.fillStyle = col; c.fillText(s, x, y); };
const kiste = (c, x, y, w, h, r, col, lw = 4) => { c.beginPath(); c.roundRect(x, y, w, h, r); inkPath(c, col, lw); };
const wahl = a => a[Math.random() * a.length | 0];

Object.assign(THEMES, { budget: { sky: ['#2c7fd0', '#9ed8f4', '#fff1c8'], sun: '#fffbe0', top: '#8ccb3f', hi: '#e4f98a', topD: '#4a8a33', body: ['#93613c', '#4a2c28'], trace: '#ffcb2e', goo: ['#2aa5e8', '#14609c'], l: ['#9fd4e8', '#6fb4cf', '#3f8f9c'], fg: '#1d3f56', leaf: ['#45c98c', '#1f8f7c', '#ff6fa4', '#ffcb3a'] } });
SCENES.budget = () => [];

// ---------- Steine ----------
const F = { // Formen als Bild, x = gefüllt
  zwei: ['xx'], drei: ['xxx'], ecke: ['x.', 'xx'], block: ['xx', 'xx'], lang: ['xxxx'], l: ['x..', 'xxx'], j: ['..x', 'xxx'], t: ['.x.', 'xxx'], s: ['.xx', 'xx.'], z: ['xx.', '.xx'], u: ['x.x', 'xxx'], eins: ['x']
};
const zellen = f => F[f].flatMap((r, y) => [...r].flatMap((q, x) => q === 'x' ? [[x, y]] : []));
const STEINE = { // f: mögliche Formen, w: Häufigkeit
  update: { n: 'Update', t: 'Klein, aber das nächste kommt bestimmt.', col: '#3fa9f5', f: ['zwei', 'drei'], w: 4 },
  preis: { n: 'Preiserhöhung', t: 'Wächst, wenn du zu lange wartest!', col: '#e5433d', f: ['ecke'], w: 3 },
  funktion: { n: 'Funktionsänderung', t: 'Ändert unterwegs ihre Form.', col: '#a05be0', f: ['l', 'j', 't', 's', 'z'], w: 2 },
  ressourcen: { n: 'Fehlende Ressourcen', t: 'In der Mitte fehlt etwas. Füll die Lücke!', col: '#8a94a8', f: ['u'], w: 2 },
  daten: { n: 'Datenschutzproblem', t: 'Sperrig. Halte früh Platz dafür frei.', col: '#12a59c', f: ['s', 'z'], w: 2 },
  schulung: { n: 'Schulungsbedarf', t: 'Gehört in jedes Budget.', col: '#ff8a1f', f: ['l', 'j'], w: 3 },
  support: { n: 'Support-Ende', t: 'Ein dicker Brocken, lange angekündigt.', col: '#c98a2e', f: ['block'], w: 3 },
  ausfall: { n: 'Serverausfall', t: 'Lang und teuer. Wohl dem, der Platz hat.', col: '#e6c21a', f: ['lang'], w: 3 },
  anschluss: { n: 'Neue Schnittstelle', t: 'Verbindet, was noch nicht zusammenpasst.', col: '#e8559a', f: ['t'], w: 2 },
  exit: { n: 'Exitstrategie', t: 'Schlüpft durch alles und füllt die tiefste Lücke.', col: '#5fb83a', f: ['eins'], w: 0 }
};
const TIPP = [
  'Folgekosten: Plane für jedes Programm auch Updates, Schulung und Hilfe bei Fragen ein.',
  'Preisklausel: Lies im Vertrag nach, wann und wie stark der Anbieter den Preis erhöhen darf.',
  'Ausstieg im Budget: Leg jedes Jahr etwas Geld für einen möglichen Wechsel zurück.'
];
let nummer = 1;
function neuerStein(T) { // immer aus einem gemischten Beutel, damit nichts zu lange fehlt
  T.zaehl++; let k; if (T.zaehl % T.exitAlle === 0) k = 'exit'; else { if (!T.beutel.length) { for (const q in STEINE) for (let i = 0; i < STEINE[q].w; i++) T.beutel.push(q); for (let i = T.beutel.length; i-- > 1;) { const j = Math.random() * (i + 1) | 0;[T.beutel[i], T.beutel[j]] = [T.beutel[j], T.beutel[i]]; } } k = T.beutel.pop(); }
  const f = wahl(STEINE[k].f), s = { k, f, z: zellen(f), s: nummer++, peng: -1, p: 0 }; for (let i = Math.random() * 4 | 0; i--;) s.z = dreh(s.z); return s;
}
const masse = z => [Math.max(...z.map(q => q[0])) + 1, Math.max(...z.map(q => q[1])) + 1];
const dreh = z => { const h = masse(z)[1]; return z.map(([x, y]) => [h - 1 - y, x]); };
const frei = (T, z, x, y) => z.every(([a, b]) => x + a >= 0 && x + a < SP && y + b < ZE && (y + b < 0 || !T.g[y + b][x + a]));
const tiefste = (T, x) => { for (let y = ZE - 1; y >= 0; y--) if (!T.g[y][x]) return y; return -1; }; // tiefste Lücke einer Spalte
const oben = (T, x) => { for (let y = 0; y < ZE; y++) if (T.g[y][x]) return y; return ZE; };
const landung = (T, s) => { if (s.k === 'exit') return Math.max(s.y, tiefste(T, s.x)); let y = s.y; while (frei(T, s.z, s.x, y + 1)) y++; return y; };

// ---------- Level ----------
neueWelt({
  id: 'budget', kind: 'Ein Jahr puzzeln', name: 'Budget-Puzzle', song: 'budget', theme: 'budget', par: 180,
  intro: 'Vom Himmel fällt, was Geld kostet! Jede volle Reihe bezahlt einen Monat.',
  won: 'Zwölf Monate bezahlt! Wer Updates, Preise und den Ausstieg einplant, behält sein Budget im Griff.',
  quest: () => '',
  make: () => { const b = new Build({}); for (const q of 'SDS') b.letter(50000, 0, q); for (const q of TIPP) b.cage(50000, 0, q); for (let i = 1; i < 4; i++) b.check(50000 + i); b.flat(400).gap(60000); return b.done(100); },
  mod: {
    noGround: 1, noGoo: 1, noFront: 1, puzzle: 1, hilfe: t => t ? 'Joystick zur Seite: Stein schieben. Joystick runter: schneller fallen. Drehen: Stein drehen. Ablegen: sofort fallen lassen.' : 'Pfeile oder A/D: Stein schieben. Pfeil runter: schneller fallen. Leertaste: drehen. X oder J: sofort ablegen. Ton: M.', start: { x: 0, y: 500 }, label: () => ['Ablegen', 'Drehen'],
    init(G) { G.w.bu = { mon: 0, bezahlt: 0, zaehl: 0, beutel: [], bits: [], exitAlle: G.P?.max > 3 ? 5 : 7, tipp: 0, jz: 0, fl: [] }; G.st.max = 48; for (const k in STEINE) for (let m = 0; m < 16; m += 15) kachel(k, m); },
    spawn(G, i) {
      const T = G.w.bu, P = G.P; T.exitAlle = P.max > 3 ? 5 : 7; T.mon = (i + 1) * 3; T.g = Array.from({ length: ZE }, () => Array(SP).fill(null)); T.weg = null; T.cur = null; T.bits = []; T.beutel = []; T.pause = .25; T.next = [neuerStein(T), neuerStein(T)]; T.das = 0; T.jz = T.mon / 3 | 0;
      lage(G); P.x = T.x + SP * T.c / 2; P.y = T.y - 6; P.inv = 1; legBits(G);
    },
    cam(G) { G.cam.x = G.cam.y = 0; },
    check: (G, k) => G.w.bu.mon >= 3 * (G.w.checks.indexOf(k) + 1),
    step, after, sky, back, figur, hud
  }
});

// ---------- Regeln ----------
function lage(G) { // Kasten so groß wie möglich, Platz für Anzeige und Handyknöpfe
  const { VW, VH } = G, T = G.w.bu, hoch = VH > VW; T.hoch = hoch;
  if (hoch) { T.ky = Math.max(186, 100 * VH / innerHeight); T.y = T.ky + 166; T.c = Math.min((VW - 64) / SP, (VH - T.y - 62 - (G.touch ? 235 : 30)) / ZE); } else { T.c = (VH - 84 - 58) / ZE; T.y = 84; } T.x = (VW - SP * T.c) / 2;
}
const tempo = (G, T) => [.78, .66, .56, .47][Math.min(3, T.mon / 3 | 0)] * (G.P.max > 3 ? 1.35 : 1);
const platz = (T, x, y) => [T.x + (x + .5) * T.c, T.y + (y + .5) * T.c];
function legBits(G) { // Datenbits, Buchstaben: schweben kurz über den Steinen
  const T = G.w.bu, ort = () => { const x = Math.random() * SP | 0, y = oben(T, x) - 1 - (Math.random() * 3 | 0); return y >= 1 && !T.bits.some(b => b.x === x && b.y === y) ? [x, y] : null; };
  const setz = o => { for (let i = 0; i < 30; i++) { const p = ort(); if (p) { T.bits.push({ x: p[0], y: p[1], t: 0, ...o }); return true; } } return false; };
  while (T.bezahlt <= T.mon && T.bezahlt < 12) { for (let i = 0; i < 4; i++) setz({ b: i % 2 }); T.bezahlt++; }
  G.w.letters.forEach((l, i) => { if (!l.got && T.mon >= [2, 5, 8][i] && !T.bits.some(b => b.l === i)) setz({ l: i }); });
}
function nimmBits(G, z, x, y) {
  const T = G.w.bu, { st, w } = G; for (const b of T.bits) if (z.some(([a, q]) => x + a === b.x && y + q === b.y)) {
    b.weg = 1; const [X, Y] = platz(T, b.x, b.y); if (b.l !== undefined) { const l = w.letters[b.l]; l.got = 1; st.sds[b.l] = l.ch; G.fx('letter'); G.word(X, Y - 20, l.ch + '!'); G.burst(X, Y, 18, ['#ff4d94', '#ffcb2e', '#fff'], 320); } else { st.bits++; st.own = (st.own || 0) + 1; G.fx('coin'); G.burst(X, Y, 5, ['#fff3a8', '#ffcb2e'], 160); } G.hud();
  }
  T.bits = T.bits.filter(b => !b.weg);
}
function holStein(G) {
  const T = G.w.bu, s = T.next.shift(); T.next.push(neuerStein(T));
  const hoehe = ZE - Math.min(...Array.from({ length: SP }, (_, x) => oben(T, x))); if (hoehe >= 9 && T.zaehl - (T.hilf || -9) > 5 && !T.next.some(q => q.k === 'exit')) { T.hilf = T.zaehl; T.next[0] = { k: 'exit', f: 'eins', z: [[0, 0]], s: nummer++, peng: -1, p: 0 }; } // Rettung, wenn es eng wird
  const i = G.w.cages.findIndex((g, i) => g.open === undefined && T.mon >= [1, 4, 7][i] && ![s, ...T.next].some(q => q.peng === i) && !T.g.some(r => r.some(q => q?.peng === i))); if (i >= 0) { const q = T.next.find(q => q.k !== 'exit' && q.peng < 0); if (q) { q.peng = i; q.p = Math.random() * q.z.length | 0; } }
  const [b, h] = masse(s.z); s.x = (SP - b) / 2 | 0; s.y = -h; s.t = 0; s.fall = 0; s.lock = 0; s.nach = 0; s.vy = s.y; s.vx = s.x; T.cur = s; T.karte = 0;
}
function ablegen(G) {
  const T = G.w.bu, s = T.cur; nimmBits(G, s.z, s.x, s.y); let raus = false; s.z.forEach(([a, b], i) => { const y = s.y + b; if (y < 0) { raus = true; return; } T.g[y][s.x + a] = { k: s.k, s: s.s, peng: s.peng >= 0 && s.p === i ? s.peng : -1 }; });
  T.cur = null; T.pause = .1; G.tone(150, .09, 'triangle', .2, 70); T.ruck = 1; for (const [a, b] of s.z) { const [x, y] = platz(T, s.x + a, s.y + b); if (!T.hoch || Math.random() < .5) G.dust(x, y + T.c * .5, 1); }
  const voll = T.g.flatMap((r, y) => r.every(Boolean) ? [y] : []); if (voll.length) return bezahlt(G, voll); if (raus) gesprengt(G);
}
function bezahlt(G, voll) {
  const T = G.w.bu, n = voll.length, X = T.x + SP * T.c / 2, Y = T.y + voll[0] * T.c; T.weg = { voll, t: 0 }; G.fx(n > 1 ? 'free' : 'check'); if (n > 1) G.quake(4 + n * 2);
  G.plus(X, Y - 50, [0, 50, 150, 300, 500][n]); G.word(X, Y, n > 1 ? `${n} MONATE!` : MONATE[Math.min(11, T.mon)].toUpperCase() + ' BEZAHLT!', '#ffcb2e');
  for (const y of voll) for (let x = 0; x < SP; x++) { const [a, b] = platz(T, x, y), q = T.g[y][x]; if (x % 2) G.burst(a, b, 3, [STEINE[q.k].col, '#ffcb2e', '#fff'], 300); if (q.peng >= 0) { const g = G.w.cages[q.peng]; if (g.open === undefined) { g.x = a; g.y = b + 40; G.openCage(g); g.x = 50000; T.fl.push({ x: a, y: b, t: 0 }); } } }
}
function gesprengt(G) { // zu hoch gestapelt: kostet ein Herz, danach ist oben wieder Platz
  const T = G.w.bu, P = G.P; for (let y = 0; y < ZE - 4; y++) for (let x = 0; x < SP; x++) if (T.g[y][x]) { const [a, b] = platz(T, x, y); if ((x + y) % 2) G.burst(a, b, 3, [STEINE[T.g[y][x].k].col, '#fff'], 420); T.g[y][x] = null; }
  T.pause = .9; P.inv = 0; G.word(T.x + SP * T.c / 2, T.y + T.c * 3, 'BUDGET GESPRENGT!', '#ff4d94'); G.fx('boom'); G.toast(P.hp > 1 ? 'Nachtragshaushalt! Er kostet ein Herz, dafür ist wieder Platz.' : 'Budget gesprengt! Lass weniger Lücken, dann passt mehr hinein.', 3400); G.hurt(P.x + 1);
}
function wandel(G, s) { // Preiserhöhung wächst, Funktionsänderung wechselt die Form
  const T = G.w.bu; if (s.neu) return; const ab = s.k === 'preis' ? 2.6 : s.k === 'funktion' ? 1.3 : 0; if (!ab || s.t < ab) return;
  const z = s.k === 'preis' ? zellen('block') : zellen(s.ziel ||= wahl(STEINE.funktion.f.filter(q => q !== s.f))); for (const dx of [0, -1, 1]) for (const dy of [0, -1]) if (frei(T, z, s.x + dx, s.y + dy)) { s.z = z; s.x += dx; s.y += dy; s.neu = .001; s.p = Math.min(s.p, z.length - 1); s.lock = 0; const [x, y] = platz(T, s.x + .5, s.y); G.word(x, y - 30, s.k === 'preis' ? 'TEURER!' : 'GEÄNDERT!', s.k === 'preis' ? '#ff6a5a' : '#d9a6ff'); G.tone(s.k === 'preis' ? 300 : 500, .22, 'square', .1, s.k === 'preis' ? 620 : 260); return; }
}
function step(G, dt) {
  const { P, w, inp, press, st } = G, T = w.bu; lage(G); P.vx = P.vy = 0; P.ground = true;
  if (P.won) { const X = T.x + SP * T.c / 2; P.x = G.appr(P.x, X, 500 * dt); P.y = G.appr(P.y, T.y + ZE * T.c, 900 * dt); return; }
  if (!T.tipp && st.t > 3.8) { T.tipp = 1; G.toast(G.touch ? 'Joystick: schieben, runter schneller. Rechts: drehen und ablegen.' : 'Pfeile: schieben und schneller fallen. Leertaste: drehen. X: sofort ablegen.', 5000); }
  for (const b of T.bits) b.t += dt; const alt = T.bits.length; T.bits = T.bits.filter(b => b.t < (b.l === undefined ? 14 : 22)); if (alt !== T.bits.length) legBits(G);
  if (T.weg) { T.weg.t += dt; if (T.weg.t < .38) return; for (const y of T.weg.voll) { T.g.splice(y, 1); T.g.unshift(Array(SP).fill(null)); } T.mon = Math.min(12, T.mon + T.weg.voll.length); T.weg = null; T.pause = .12; if (T.mon >= 12) { G.st.own = Math.min(G.st.own || 0, G.st.max); G.win(); return; } legBits(G); }
  if ((T.pause -= dt) > 0) return; if (!T.cur) holStein(G);
  const s = T.cur, exit = s.k === 'exit', passt = (z, x, y) => exit ? x >= 0 && x < SP && y < ZE : frei(T, z, x, y); s.t += dt; if (s.neu) s.neu += dt;
  if (press.jump && !exit) { const z = dreh(s.z), [b0] = masse(s.z), [b1] = masse(z), m = Math.trunc((b0 - b1) / 2); for (const [dx, dy] of [[0, 0], [-1, 0], [1, 0], [-2, 0], [2, 0], [0, -1], [-1, -1], [1, -1]]) if (frei(T, z, s.x + m + dx, s.y + dy)) { s.z = z; s.x += m + dx; s.y += dy; if (s.nach++ < 10) s.lock = 0; G.tone(520, .05, 'triangle', .14, 700); P.sx = .85; P.sy = 1.15; break; } }
  const zug = () => { if (passt(s.z, s.x + inp.x, s.y)) { s.x += inp.x; if (s.nach++ < 10) s.lock = 0; G.tone(330, .025, 'triangle', .08); P.dir = inp.x; } };
  if (inp.x !== T.alt) { T.alt = inp.x; T.das = G.touch ? .24 : .19; if (inp.x) zug(); } else if (inp.x && (T.das -= dt) <= 0) { T.das += G.touch ? .085 : .06; zug(); }
  wandel(G, s); nimmBits(G, s.z, s.x, s.y);
  if (press.hit) { const y = landung(T, s); for (let q = s.y; q < y; q++) nimmBits(G, s.z, s.x, q); s.y = s.vy = y; G.quake(3); G.fx('punch'); reite(G, s, 1); return ablegen(G); }
  const unten = exit ? s.y >= tiefste(T, s.x) : !frei(T, s.z, s.x, s.y + 1);
  if (unten) { s.fall = 0; s.lock += dt * (inp.down ? 3 : 1); if (s.lock > .5) return ablegen(G); }
  else { s.fall += dt; const iv = s.y < 0 ? .16 : inp.down ? .05 : tempo(G, T); if (s.fall >= iv) { s.fall = 0; s.y++; } }
  s.vy += (s.y - s.vy) * Math.min(1, dt * 22); s.vx += (s.x - s.vx) * Math.min(1, dt * 30); reite(G, s, dt * 14);
}
function reite(G, s, k) { const T = G.w.bu, P = G.P, z = s.z.filter(q => q[1] === 0), m = z.reduce((a, q) => a + q[0], 0) / z.length, r = z.reduce((a, q) => Math.abs(q[0] - m) < Math.abs(a - m) ? q[0] : a, z[0][0]), X = T.x + (s.vx + r + .5) * T.c, Y = T.y + s.vy * T.c; k = s.t > .22 ? 1 : Math.min(1, k); P.x += (X - P.x) * k; P.y += (Y - P.y) * k; }
function after(G, dt) {
  const T = G.w.bu; if (!T.c) return; T.ruck = Math.max(0, (T.ruck || 0) - dt * 7); for (const f of T.fl) f.t += dt; T.fl = T.fl.filter(f => f.t < 1.6); const q = Math.min(3, T.mon / 3 | 0); if (q !== T.jz) { T.jzAlt = T.jz; T.jz = q; T.um = 0; } T.um = Math.min(1, (T.um ?? 1) + dt * .8);
}

// ---------- Bilder ----------
const lager = {}, bild = (n, w, h, fn) => { if (!lager[n]) { const q = document.createElement('canvas'); q.width = w; q.height = h; fn(q.getContext('2d')); lager[n] = q; } return lager[n]; };
function zeichen(c, k) { // Zeichen je Stein, Mitte 0,0, etwa 50 breit
  c.lineCap = c.lineJoin = 'round'; c.strokeStyle = c.fillStyle = '#fff'; c.lineWidth = 7; const l = (...p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }, v = (...p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); };
  if (k === 'update') { c.beginPath(); c.arc(0, 0, 17, .5, 5.2); c.stroke(); v([4, -26], [24, -14], [4, -3]); }
  if (k === 'preis') { txt(c, '€', -7, 17, 46, '#fff', null); l([18, 18], [18, -16]); l([10, -8], [18, -18], [26, -8]); }
  if (k === 'funktion') { for (let i = 0; i < 8; i++) { c.save(); c.rotate(i * Math.PI / 4); c.fillRect(-5, -26, 10, 12); c.restore(); } c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 14, 0, 7); c.stroke(); }
  if (k === 'ressourcen') { c.lineWidth = 6; c.beginPath(); c.arc(-6, -12, 9, 0, 7); c.stroke(); c.beginPath(); c.arc(-6, 24, 17, Math.PI, 0); c.closePath(); c.stroke(); l([12, -15], [27, -15]); }
  if (k === 'daten') { c.beginPath(); c.roundRect(-18, -4, 36, 28, 6); c.fill(); c.beginPath(); c.arc(0, -6, 12, Math.PI, 0); c.stroke(); c.fillStyle = shade(STEINE.daten.col, -.3); c.beginPath(); c.arc(0, 8, 5, 0, 7); c.fill(); }
  if (k === 'schulung') { v([0, -20], [28, -6], [0, 8], [-28, -6]); v([-15, 5], [0, 13], [15, 5], [15, 17], [0, 24], [-15, 17]); c.lineWidth = 4; l([25, -5], [25, 14]); }
  if (k === 'support') { c.lineWidth = 6; l([-15, -22], [15, -22]); l([-15, 22], [15, 22]); v([-12, -20], [12, -20], [2, 0], [12, 20], [-12, 20], [-2, 0]); }
  if (k === 'ausfall') v([6, -27], [-17, 5], [-2, 5], [-7, 27], [17, -7], [2, -7]);
  if (k === 'anschluss') { c.beginPath(); c.moveTo(-15, -8); c.lineTo(15, -8); c.lineTo(15, 2); c.arc(0, 2, 15, 0, Math.PI); c.closePath(); c.fill(); l([-7, -10], [-7, -22]); l([7, -10], [7, -22]); l([0, 16], [0, 26]); }
  if (k === 'exit') { l([4, -20], [-18, -20], [-18, 20], [4, 20]); l([-6, 0], [22, 0]); l([12, -11], [23, 0], [12, 11]); }
}
const RA = 96; // Kachelmaß im Vorrat. m: 1 oben, 2 rechts, 4 unten, 8 links gehört zum selben Stein
const kachel = (k, m) => bild(k + m, RA, RA, c => {
  const col = STEINE[k].col, o = m & 1, r = m & 2, u = m & 4, l = m & 8, e = 16, R = [o || l ? 0 : e, o || r ? 0 : e, u || r ? 0 : e, u || l ? 0 : e], x0 = l ? 0 : 3, y0 = o ? 0 : 3, x1 = r ? RA : RA - 3, y1 = u ? RA : RA - 3;
  c.beginPath(); c.roundRect(x0, y0, x1 - x0, y1 - y0, R); c.fillStyle = INK; c.fill(); const a = l ? 0 : 8, b = o ? 0 : 8, d = r ? RA : RA - 8, f = u ? RA : RA - 8; c.beginPath(); c.roundRect(a, b, d - a, f - b, R.map(q => q * .7)); c.fillStyle = G2(c, 0, RA, shade(col, .16), shade(col, -.08)); c.fill(); c.save(); c.clip();
  c.fillStyle = 'rgba(255,255,255,.42)'; if (!o) c.fillRect(0, b, RA, 9); if (!l) c.fillRect(a, 0, 7, RA); c.fillStyle = 'rgba(29,16,38,.24)'; if (!u) c.fillRect(0, f - 11, RA, 11); if (!r) c.fillRect(d - 7, 0, 7, RA); c.fillStyle = 'rgba(29,16,38,.2)'; if (r) c.fillRect(RA - 2, 12, 2, RA - 24); if (l) c.fillRect(0, 12, 2, RA - 24); if (o) c.fillRect(12, 0, RA - 24, 2); if (u) c.fillRect(12, RA - 2, RA - 24, 2); c.restore();
  c.save(); c.translate(RA / 2, RA / 2 + 3); c.scale(1.02, 1.02); c.globalAlpha = .3; c.save(); c.translate(0, 4); c.filter = 'brightness(0)'; zeichen(c, k); c.restore(); c.globalAlpha = 1; zeichen(c, k); c.restore();
});
function malStein(G, s, X, Y, C, a = 1) { // X, Y = Ecke oben links
  const { c, t } = G, hat = (x, y) => s.z.some(q => q[0] === x && q[1] === y); s.z.forEach(([x, y], i) => { const m = (hat(x, y - 1) && 1) | (hat(x + 1, y) && 2) | (hat(x, y + 1) && 4) | (hat(x - 1, y) && 8); c.globalAlpha = a; c.drawImage(kachel(s.k, m), X + x * C, Y + y * C, C + .5, C + .5); if (s.peng >= 0 && s.p === i) pingu(c, X + (x + .5) * C, Y + (y + .5) * C, C, t); }); c.globalAlpha = 1;
}
function pingu(c, x, y, C, t) { c.fillStyle = '#eaf6ff'; c.strokeStyle = INK; c.lineWidth = C * .05; c.beginPath(); c.arc(x, y, C * .41, 0, 7); c.fill(); c.stroke(); c.save(); c.beginPath(); c.arc(x, y, C * .39, 0, 7); c.clip(); drawPenguin(c, x, y + C * .36, C / 78, t); c.restore(); }
const JAHR = [ // Winter, Frühling, Sommer, Herbst
  { sky: ['#5b8fd0', '#b9dcf4', '#f3f8ff'], h: ['#d5e6f5', '#eef6fd'], b: ['#f4faff', '#cfe2f2'], f: ['#fff'] },
  { sky: ['#3aa0e8', '#a8e2f6', '#fdf3dc'], h: ['#a4d98a', '#7fc865'], b: ['#ffb3d1', '#ff8dba'], f: ['#ffc4dc', '#ff9cc4'] },
  { sky: ['#1b86e0', '#7fd3f7', '#fff2b8'], h: ['#7cc860', '#54ad48'], b: ['#4fae4a', '#35893d'], f: ['rgba(255,255,220,.9)'] },
  { sky: ['#7a6fc0', '#f2a98a', '#ffe0a4'], h: ['#d9b25a', '#bd8a3a'], b: ['#f08a2e', '#c9502a'], f: ['#ff9d2e', '#d8502a', '#ffcb3a'] }
];
const landschaft = i => bild('land' + i, 1600, 500, c => {
  const J = JAHR[i], R = rng(90), huegel = (y, h, f, col) => { c.beginPath(); c.moveTo(0, 500); for (let x = 0; x <= 1600; x += 20) c.lineTo(x, y - Math.sin(x * Math.PI * 2 / 1600 * f + f) * h); c.lineTo(1600, 500); c.fillStyle = col; c.fill(); }; huegel(230, 46, 2, J.h[0]);
  for (let k = 0; k < 9; k++) { const x = 60 + k * 176 + R() * 40, h = 90 + R() * 90, y = 300 - h; c.beginPath(); c.rect(x, y, 84, h + 60); inkPath(c, ['#fff0d4', '#ffd9b8', '#dfeaf4', '#f8c8b8'][k % 4], 3.5); c.beginPath(); c.moveTo(x - 10, y + 2); c.lineTo(x + 42, y - 44); c.lineTo(x + 94, y + 2); c.closePath(); inkPath(c, i ? ['#d8644a', '#5f7fa8', '#b8503f'][k % 3] : '#f7fbff', 3.5); for (let j = y + 16; j < 290; j += 38) for (const q of [14, 48]) { c.beginPath(); c.roundRect(x + q, j, 22, 24, 4); inkPath(c, R() > .4 ? '#8fd0ea' : '#ffe49a', 2.4); } }
  huegel(330, 26, 3, J.h[1]); for (let k = 0; k < 13; k++) { const x = 40 + k * 124 + R() * 50, y = 350 + R() * 60, s = .8 + R() * .5; c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.roundRect(-8, -50, 16, 56, 4); inkPath(c, '#8a5a3a', 3); const K = [[-26, -70, 28], [24, -72, 30], [0, -104, 32]]; c.fillStyle = INK; for (const [a, b, r] of K) { c.beginPath(); c.arc(a, b, r + 3, 0, 7); c.fill(); } for (const [a, b, r] of K) { c.beginPath(); c.arc(a, b, r, 0, 7); c.fillStyle = J.b[1]; c.fill(); } for (const [a, b, r] of K) { c.beginPath(); c.arc(a + 5, b - 7, r * .62, 0, 7); c.fillStyle = J.b[0]; c.fill(); } c.restore(); }
  c.fillStyle = J.h[1]; c.fillRect(0, 440, 1600, 60);
});
function sky(G) {
  const { c, VW, VH, t, calm } = G, T = G.w.bu; lage(G); const mal = (i, a) => {
    const J = JAHR[i]; c.globalAlpha = a; const g = c.createLinearGradient(0, 0, 0, VH); J.sky.forEach((q, k) => g.addColorStop(k * .42, q)); c.fillStyle = g; c.fillRect(0, 0, VW, VH); c.fillStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < 6; k++) { const x = (k * 337 + t * (calm ? 0 : 9 + k * 2)) % (VW + 320) - 160, y = VH * (.07 + (k * .37 % 1) * .3); c.beginPath(); for (const [a, b, r] of [[-44, 6, 26], [0, -8, 36], [42, 6, 28], [0, 12, 30]]) { c.moveTo(x + a + r, y + b); c.arc(x + a, y + b, r, 0, 7); } c.fill(); }
    const z = Math.max(1, VW / 1600), h = 500 * z; c.drawImage(landschaft(i), (VW - 1600 * z) / 2, VH - h + (T.hoch ? 0 : 60), 1600 * z, h);
    for (let k = 0; k < 34; k++) { const v = 30 + k % 5 * 14, y = (k * 97 + t * (calm ? 0 : v)) % (VH + 40) - 20, x = (k * 211 + Math.sin(t * .8 + k) * 30 + VW) % VW; c.fillStyle = J.f[k % J.f.length]; c.beginPath(); c.ellipse(x, y, i === 2 ? 2.4 : 5, i === 2 ? 2.4 : i ? 3 : 5, t + k, 0, 7); c.fill(); }
  }; const um = T.um ?? 1; if (um < 1) mal(T.jzAlt || 0, 1); mal(T.jz, um); c.globalAlpha = 1;
}
function back(G) {
  const { c, t, w } = G, T = w.bu, C = T.c, X = T.x, Y = T.y + (G.calm ? 0 : (T.ruck || 0) * 3), B = SP * C, H = ZE * C, r = 16;
  // Kasten: offen nach oben, wie eine große Geldkassette
  c.fillStyle = 'rgba(20,5,30,.3)'; c.beginPath(); c.ellipse(X + B / 2, Y + H + 50, B * .62, 13, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(X - r - 8, Y - 14); c.lineTo(X, Y - 14); c.lineTo(X, Y + H); c.lineTo(X + B, Y + H); c.lineTo(X + B, Y - 14); c.lineTo(X + B + r + 8, Y - 14); c.lineTo(X + B + r, Y + H + 46); c.quadraticCurveTo(X + B + r, Y + H + 52, X + B + r - 8, Y + H + 52); c.lineTo(X - r + 8, Y + H + 52); c.quadraticCurveTo(X - r, Y + H + 52, X - r, Y + H + 46); c.closePath(); inkPath(c, G2(c, Y, Y + H + 50, '#2f66b8', '#123a7a'), 5);
  c.fillStyle = 'rgba(9,14,44,.9)'; c.fillRect(X, Y, B, H); txt(c, 'BUDGET', X + B / 2, Y + C * 3.4, C * 1.7, 'rgba(255,255,255,.07)', null); c.fillStyle = 'rgba(9,14,44,.45)'; c.fillRect(X, Y - 14, B, 14); c.strokeStyle = 'rgba(255,255,255,.075)'; c.lineWidth = 2; c.beginPath(); for (let i = 1; i < SP; i++) { c.moveTo(X + i * C, Y); c.lineTo(X + i * C, Y + H); } for (let i = 1; i < ZE; i++) { c.moveTo(X, Y + i * C); c.lineTo(X + B, Y + i * C); } c.stroke();
  const hoch = Math.min(...Array.from({ length: SP }, (_, x) => oben(T, x))); if (hoch < 3) { c.fillStyle = `rgba(229,50,45,${.16 + Math.sin(t * 7) * .08})`; c.fillRect(X, Y, B, C * 3); }
  c.setLineDash([10, 8]); c.strokeStyle = '#ff6a5a'; c.lineWidth = 3; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + B, Y); c.stroke(); c.setLineDash([]);
  // Monate am unteren Rand
  const mb = B / 12; for (let i = 0; i < 12; i++) { const da = i < T.mon, dran = i === T.mon; kiste(c, X + i * mb + 2, Y + H + 10, mb - 4, 33, 7, da ? '#5fb83a' : dran ? '#ffcb2e' : '#0b2552', 2.6); txt(c, MONATE[i][0], X + (i + .5) * mb, Y + H + 34, 21, da ? '#fff' : dran ? INK : '#7f9bd0', null); }
  // Steine
  for (let y = 0; y < ZE; y++) for (let x = 0; x < SP; x++) { const q = T.g[y][x]; if (!q) continue; const eq = (a, b) => T.g[b]?.[a]?.s === q.s, m = (eq(x, y - 1) && 1) | (eq(x + 1, y) && 2) | (eq(x, y + 1) && 4) | (eq(x - 1, y) && 8); c.drawImage(kachel(q.k, m), X + x * C, Y + y * C, C + .5, C + .5); if (q.peng >= 0) pingu(c, X + (x + .5) * C, Y + (y + .5) * C, C, t); }
  if (T.weg) for (const y of T.weg.voll) { const k = Math.min(1, T.weg.t / .3); c.fillStyle = `rgba(255,240,150,${.35 + k * .6})`; c.fillRect(X + B / 2 * (1 - Math.min(1, k * 2)), Y + y * C, B * Math.min(1, k * 2), C); }
  for (const b of T.bits) { const [x, y0] = platz(T, b.x, b.y), y = y0 + Math.sin(t * 4 + b.x) * 3, rest = (b.l === undefined ? 14 : 22) - b.t; if (rest < 4 && Math.sin(t * 14) > .3) continue; const s = Math.min(1, b.t * 4) * C; if (b.l === undefined) c.drawImage(G.coins[b.b], x - s * .55, y - s * .55, s * 1.1, s * 1.1); else { c.save(); c.translate(x, y); c.scale(s / 62, s / 62); kiste(c, -23, -26, 46, 52, 11, '#ff4d94', 3.4); txt(c, w.letters[b.l].ch, 0, 15, 40); c.restore(); } }
  const s = T.cur; if (s && !G.P.dead && !G.P.won) {
    const y = landung(T, s); if (y > s.y) { c.strokeStyle = STEINE[s.k].col; c.lineWidth = 3.5; c.fillStyle = 'rgba(255,255,255,.13)'; for (const [a, b] of s.z) if (y + b >= 0) { c.beginPath(); c.roundRect(X + (s.x + a) * C + 4, Y + (y + b) * C + 4, C - 8, C - 8, 8); c.fill(); c.stroke(); } }
    const vor = !s.neu && (s.k === 'preis' ? s.t > 1.7 : s.k === 'funktion' ? s.t > .6 : 0), dx = vor && !G.calm ? Math.sin(t * 50) * 2.5 : 0; malStein(G, s, X + s.vx * C + dx, Y + s.vy * C, C); if (vor || (s.neu && s.neu < .25)) { c.globalAlpha = s.neu ? .8 : .22 + Math.sin(t * 24) * .2; c.fillStyle = '#fff'; for (const [a, b] of s.z) c.fillRect(X + (s.vx + a) * C + dx + 3, Y + (s.vy + b) * C + 3, C - 6, C - 6); c.globalAlpha = 1; }
  }
  for (const f of T.fl) { c.globalAlpha = Math.min(1, (1.6 - f.t) * 2); drawPenguin(c, f.x, f.y - f.t * 130 + 30, 1.1 * C / 60, t); c.globalAlpha = 1; }
}
function figur(G) { const { P, t } = G, T = G.w.bu, s = T.cur, gr = T.c / 60; G.figur(P.x, P.y + 2, Math.max(.72, gr * .86), { st: P.dead ? 'hurt' : P.won ? 'dance' : P.hurtT ? 'hurt' : s && s.y < 0 ? 'glide' : G.inp.down && s ? 'duck' : 'idle', t, dir: P.dir }); }
function umbruch(c, s, b) { const o = ['']; for (const w of s.split(' ')) { const q = o.at(-1) ? o.at(-1) + ' ' + w : w; if (c.measureText(q).width > b && o.at(-1)) o.push(w); else o[o.length - 1] = q; } return o; }
function hud(G) {
  const { c, VW, VH, P } = G, T = G.w.bu, s = T.cur || T.next[0], S = STEINE[s.k], hoch = T.hoch;
  const vorschau = (x, y, b, h) => { kiste(c, x, y, b, h, 14, 'rgba(0,45,96,.93)', 4); txt(c, 'Als Nächstes', x + b / 2, y + 25, 19, '#9fdcff', null); T.next.forEach((q, i) => { const [w0, h0] = masse(q.z), C = Math.min(i ? 24 : 32, (b / 2 - 18) / w0, (h - 44) / h0); malStein(G, q, x + b * (i ? .77 : .29) - w0 * C / 2, y + 34 + (h - 42) / 2 - h0 * C / 2, C, i ? .75 : 1); }); };
  const karte = (x, y, b, h) => { kiste(c, x, y, b, h, 14, '#fff', 4); c.save(); c.beginPath(); c.roundRect(x + 2, y + 2, b - 4, h - 4, 12); c.clip(); c.fillStyle = S.col; c.fillRect(x, y, 14, h); c.restore(); c.drawImage(kachel(s.k, 0), x + 24, y + 12, 46, 46); let px = 25; c.font = px + 'px ' + FN; while (c.measureText(S.n).width > b - 90 && px > 14) c.font = --px + 'px ' + FN; txt(c, S.n, x + 80, y + 43, px, INK, null, 'left'); c.font = '700 19px Nunito,sans-serif'; c.fillStyle = '#3b2c47'; umbruch(c, S.t, b - 42).slice(0, hoch ? 2 : 3).forEach((z, i) => c.fillText(z, x + 26, y + (hoch ? 77 : 84) + i * (hoch ? 21 : 23))); lesbar(c, x, y, b, h, S.n, S.t); };
  if (hoch) { karte(24, T.ky, VW - 48 - 236, 112); vorschau(VW - 24 - 222, T.ky, 222, 112); } else { const x = T.x + SP * T.c + 44, b = Math.min(330, VW - x - 14); vorschau(x, 76, b, 142); karte(x, 234, b, b < 230 ? 158 : 138); }
}
}
