// Souveränitäts-Flipper: Dave steht unten am Tisch, die Datenkugel wird immer wieder hochgeschossen.
// Vier Aufgaben (OFFEN, 3-2-1, Lock-in, Exit) öffnen den eigenen Server in der Mitte. Alles Eigene liegt in G.w.fp.
// Der Tisch rechnet in eigenen Maßen (560 mal 830), lage() legt ihn passend in den Bildschirm.
{
const TB = 560, TH = 830, R = 11, MITTE = 264, GRAV = 900, VMAX = 1450, FN = '"Lilita One",Impact,sans-serif';
const txt = (c, s, x, y, px, col = '#fff', rand = INK, a = 'center', dick = px * .2) => { c.font = px + 'px ' + FN; c.textAlign = a; c.lineJoin = 'round'; if (rand) { c.strokeStyle = rand; c.lineWidth = dick; c.strokeText(s, x, y); } c.fillStyle = col; c.fillText(s, x, y); };
const kiste = (c, x, y, w, h, r, col, lw = 4) => { c.beginPath(); c.roundRect(x, y, w, h, r); inkPath(c, col, lw); };
const de = n => Math.round(n).toLocaleString('de-DE'), sp = x => 2 * MITTE - x; // sp: Spiegelbild

Object.assign(THEMES, { flipper: { sky: ['#1a1046', '#5a2a8c', '#e0508f'], sun: '#ffd27a', top: '#8ccb3f', hi: '#e4f98a', topD: '#4a8a33', body: ['#5b3a7c', '#2a1848'], trace: '#ffcb2e', goo: ['#2aa5e8', '#14609c'], l: ['#6a4aa8', '#4a3088', '#2f1f60'], fg: '#1a1046', leaf: ['#45c98c', '#1f8f7c', '#ff6fa4', '#ffcb3a'] } });
SCENES.flipper = () => [];

const TIPP = [
  'Firewall und Backup: Die eine hält Angriffe ab, das andere rettet dich, wenn doch einer durchkommt.',
  'Kostenlos hat einen Preis: Frag bei Gratisdiensten, womit der Anbieter sein Geld verdient.',
  'Eigener Server: Du musst nicht alles selbst betreiben. Wichtig ist, dass du jederzeit umziehen kannst.'
];
const ZIELE = [
  { n: 'Offene Standards', t: 'Triff O, F, F, E und N am Rand', max: 5, col: '#2fb8f0', z: 'O', ok: 'Offene Standards! Deine Daten passen jetzt überall.' },
  { n: '3-2-1-Backup', t: 'Roll oben durch 3, 2 und 1', max: 3, col: '#5fc93a', z: '3', ok: 'Backup steht! Dave rettet dir die nächste Kugel.' },
  { n: 'Lock-in knacken', t: 'Triff die drei Monster', max: 12, col: '#ff5a4a', z: '!', ok: 'Lock-in geknackt! Kein Anbieter hält dich mehr fest.' },
  { n: 'Exit-Strategie', t: 'Schieß zweimal durch EXIT', max: 2, col: '#ffb01f', z: '➜', ok: 'Exit-Strategie steht! Der Umzug kann kommen.' }
];

// ---------- Tisch ----------
const WAND = [], linie = (d, ...p) => { for (let i = 1; i < p.length; i++) WAND.push({ x: p[i - 1][0], y: p[i - 1][1], a: p[i][0], b: p[i][1], h: 0, e: .45, ...d }); };
const BOGEN = Array.from({ length: 33 }, (_, i) => { const w = Math.PI + i / 32 * Math.PI; return [280 + Math.cos(w) * 260, 200 + Math.sin(w) * 180]; });
linie({ e: .3 }, [20, TH + 40], ...BOGEN, [540, TH + 40]);
linie({ e: .4, h: 3 }, [510, 176], [510, TH + 40]);
const TOR = { x: 510, y: 176, a: 541, b: 142, h: 2, e: .3 }; // lässt die Kugel aus der Abschussbahn, aber nicht zurück
const SCHLEUDER = [], FUEHR = [], TEILER = [170, 233, 295, 358];
for (const m of [x => x, sp]) {
  FUEHR.push([[m(56), 556], [m(56), 640], [m(168), 692]]); linie({ h: 4, e: .3 }, ...FUEHR.at(-1)); FUEHR.push([[m(76), 280], [m(76), 192]]); linie({ h: 4 }, ...FUEHR.at(-1));
  const S = [[m(98), 548], [m(98), 606], [m(150), 640]]; SCHLEUDER.push(S); linie({ h: 3 }, S[0], S[1], S[2]); WAND.push({ x: S[0][0], y: S[0][1], a: S[2][0], b: S[2][1], h: 3, e: .5, k: 'schleuder', i: SCHLEUDER.length - 1 });
}
for (const x of TEILER) linie({ h: 5 }, [x, 98], [x, 142]);
const BUCHST = [['O', 30, 326], ['F', 30, 368], ['F', 30, 410], ['E', 498, 346], ['N', 498, 390]]; BUCHST.forEach(([, x, y], i) => WAND.push({ x, y, a: x, b: y + 34, h: 2, e: .55, k: 'ziel', i }));
const MONSTER = [{ x: 200, y: 238, n: 'ABO', col: '#e8439a' }, { x: 328, y: 238, n: 'SPION', col: '#8a4be0' }, { x: 264, y: 320, n: 'LOCK-IN', col: '#e5433d' }], MR = 28;
const KAEFIG = [[128, 190], [400, 190], [264, 408]], KR = 20, SERVER = [264, 408], BUCHSTABEN = [[46, 215], [264, 66], [482, 215]];
const SPUR = [201, 264, 327], FL = 80, RUHE = .5, HOCH = -.54;
const PUNKTE_B = [[132, 330], [120, 372], [122, 414], [140, 452], [166, 486], [204, 556], [46, 270], [46, 160], [100, 116], [201, 60]]; // Datenbits, rechts gespiegelt
const BITS = [...PUNKTE_B, ...PUNKTE_B.map(([x, y]) => [sp(x), y])];

// ---------- Level ----------
neueWelt({
  id: 'flipper', kind: 'Kugel hochschießen', name: 'Souveränitäts-Flipper', song: 'flipper', theme: 'flipper', par: 210,
  intro: 'Halt die Datenkugel im Spiel! Vier Aufgaben öffnen deinen eigenen Server.',
  won: 'Volltreffer! Offene Standards, Backup und Exit-Strategie: So bleiben deine Daten bei dir.',
  quest: () => '',
  make: () => { const b = new Build({}); for (const q of 'SDS') b.letter(50000, 0, q); for (const q of TIPP) b.cage(50000, 0, q); for (let i = 1; i < 4; i++) b.check(50000 + i); b.flat(400).gap(60000); return b.done(100); },
  mod: {
    noGround: 1, noGoo: 1, noFront: 1, flipper: 1, start: { x: 0, y: 500 },
    tasten: { KeyF: 'l', KeyZ: 'l', KeyJ: 'r', KeyL: 'r', Enter: 'j', KeyX: 'h', KeyK: 'h' },
    hilfe: t => t ? 'Linke Bildhälfte: linker Flipper. Rechte Bildhälfte: rechter Flipper. Abschuss: irgendwo halten und loslassen.' : 'Linker Flipper: Pfeil links, A oder F. Rechter Flipper: Pfeil rechts, D oder J. Leertaste: Abschuss (halten und loslassen), danach beide Flipper. X: am Tisch rütteln. Ton: M.',
    label: G => G.w.fp?.k?.bahn ? ['Abschuss', 'Abschuss'] : ['Links', 'Rechts'],
    init(G) { G.w.fp = { p: 0, n: [0, 0, 0, 0], ziel: [0, 0, 0, 0, 0], spur: [0, 0, 0], bits: BITS.map(() => 0), fw: [1, 1], fl: [{ x: 172, y: 694, s: 1, w: RUHE, v: 0 }, { x: sp(172), y: 694, s: -1, w: RUHE, v: 0 }], mo: [0, 0, 0], sch: [0, 0], blitz: [0, 0, 0, 0], backup: 0, schutz: 0, dreh: [0, 0], fertig: 0, spurNeu: [], freude: 0, tritt: 9, traurig: 0, ruettel: 0, tipp: 0 }; G.st.max = 40; },
    spawn(G) { const T = G.w.fp; T.traurig = 0; lage(G); neueKugel(G); stell(G); G.P.inv = 1; },
    cam(G) { G.cam.x = G.cam.y = 0; },
    check: (G, k) => G.w.fp.fertig > G.w.checks.indexOf(k),
    step, after, sky, back, figur, front, hud
  }
});
function lage(G) { // Tisch so groß wie möglich, Platz für Anzeige und Handyknöpfe
  const { VW, VH } = G, T = G.w.fp, z = VH / innerHeight; T.hoch = VH > VW; T.leiste = Math.max(60, 58 * z); T.lh = Math.max(44, 36 * z); const oben = T.hoch ? T.leiste + T.lh + 12 : 8, unten = T.hoch ? (G.touch ? 74 * z : 20) : 8;
  T.s = Math.min((VW - 16) / TB, (VH - oben - unten) / TH); T.y = oben;
  if (!T.hoch && innerHeight <= 480 && !G.calm) { // Handy quer: Tisch größer als der Bildschirm, das Bild folgt der Kugel. Bei den Flippern ist der untere Teil immer ganz zu sehen
    T.s *= 1.25; const sicht = (VH - oben - unten) / T.s, ziel = G.clamp((T.k?.y ?? TH) - sicht * .5, 0, TH - sicht), dt = G.t - (T.ct ?? -9); T.cy = dt > 1 || dt < 0 ? ziel : T.cy + (ziel - T.cy) * Math.min(1, dt * 9); T.ct = G.t; T.y = oben - T.cy * T.s;
  }
  T.x = (VW - TB * T.s) / 2;
}
const aufgabenText = T => ZIELE.map((Z, i) => `${T.n[i] >= Z.max ? '✓' : i + 1 + '.'} ${Z.n}: ${T.n[i] >= Z.max ? 'geschafft!' : `${Z.t} (${T.n[i]}\u00a0von\u00a0${Z.max})`}`).join('\n') + (T.fertig === 4 ? '\nDein Server ist offen: Schieß die Kugel in die Mitte!' : '\nSind alle vier geschafft, öffnet sich dein Server in der Mitte.');
const ort = (T, x, y) => [T.x + x * T.s, T.y + y * T.s];
function stell(G) { const T = G.w.fp, [x, y] = ort(T, MITTE, TH - 4); G.P.x = x; G.P.y = y; }
function neueKugel(G) { const T = G.w.fp; T.k = { x: 525, y: 770, vx: 0, vy: 0, bahn: 1, rot: 0 }; T.zug = 0; T.frei = G.st.t < .5 ? 1 : 0; T.fw = [1, 1]; T.lang = 0; T.schweif = []; T.schutz = 0; }
function punkte(G, n, x, y, s, col = '#ffcb2e') { const T = G.w.fp; T.p += n; G.st.extra = Math.min(1500, Math.round(T.p / 50)); if (s) G.word(...ort(T, x, y), s, col); }

// ---------- Aufgaben ----------
function fortschritt(G, i, n = 1) {
  const T = G.w.fp, Z = ZIELE[i]; T.blitz[i] = 1; if (T.n[i] >= Z.max) return; T.n[i] = Math.min(Z.max, T.n[i] + n); if (T.n[i] < Z.max) return;
  T.fertig++; T.fw = [1, 1]; T.freude = 1.8; punkte(G, 5000, MITTE, 470, Z.n.toUpperCase() + '!', '#8be04e'); G.fx('free'); G.quake(6); const [x, y] = ort(T, MITTE, 500); G.burst(x, y, 30, [Z.col, '#ffcb2e', '#fff'], 460); bitsNeu(G);
  if (T.fertig === 4) { G.toast('Dein Server ist offen! Schieß die Kugel in die Mitte.', 5200); G.fx('letter'); } else G.toast(Z.ok, 4200);
}
function bitsNeu(G) { const T = G.w.fp; T.bits = T.bits.map((b, i) => b && (G.st.own || 0) < G.st.max ? 0 : b); }
function trifft(G, W, wucht) { // Wand mit Aufgabe
  const T = G.w.fp, k = T.k;
  if (W.k === 'schleuder' && wucht > 70) { T.sch[W.i] = 1; punkte(G, 10); G.tone(300, .08, 'square', .1, 620); return 330; }
  if (W.k === 'ziel') { const i = W.i; if (T.ziel[i] <= 0 && T.n[0] < 5) { T.ziel[i] = 1; punkte(G, 500, k.x + (i < 3 ? 50 : -50), k.y, BUCHST[i][0] + '!', '#7fdcff'); G.fx('letter'); fortschritt(G, 0); } else { punkte(G, 100); G.tone(700, .06, 'triangle', .12); } }
  return 0;
}
function sammel(G, x0, y0) { // was die Kugel überrollt, x0/y0 = Ort davor
  const T = G.w.fp, k = T.k, { st, w } = G;
  BITS.forEach(([x, y], i) => { if (!T.bits[i] && Math.hypot(k.x - x, k.y - y) < R + 13) { T.bits[i] = 1; st.bits++; st.own = Math.min(st.max, (st.own || 0) + 1); punkte(G, 50); G.fx('coin'); G.burst(...ort(T, x, y), 4, ['#fff3a8', '#ffcb2e'], 150); G.hud(); } }); if (T.bits.every(Boolean)) bitsNeu(G);
  w.letters.forEach((l, i) => { const [x, y] = BUCHSTABEN[i]; if (!l.got && Math.hypot(k.x - x, k.y - y) < R + 20) { l.got = 1; st.sds[i] = l.ch; G.fx('letter'); punkte(G, 1000, x, y - 14, l.ch + '!'); G.burst(...ort(T, x, y), 18, ['#ff4d94', '#ffcb2e', '#fff'], 320); G.hud(); } });
  if ((y0 - 122) * (k.y - 122) <= 0 && y0 !== k.y) SPUR.forEach((x, i) => { if (Math.abs(k.x - x) < 28 && !T.spur[i]) { T.spur[i] = 1; punkte(G, 300, x, 160, '321'[i] + '!', '#8be04e'); G.fx('check'); T.n[1] < 3 ? fortschritt(G, 1) : T.blitz[1] = 1; if (T.spur.every(Boolean)) { T.spurAus = 1; T.backup = 1; if (T.fertig && T.n[1] >= 3 && T.zweit) G.toast('Neues Backup! Dave rettet dir die nächste Kugel.', 3000); T.zweit = 1; } } });
  if (y0 >= 240 && k.y < 240 && k.vy < -120) { const i = k.x < 76 ? 0 : k.x > sp(76) && k.x < 508 ? 1 : -1; if (i >= 0) { T.dreh[i] = 1; punkte(G, 1000, i ? 440 : 90, 250, 'EXIT!', '#ffcb2e'); G.tone(400, .35, 'triangle', .2, 1300); fortschritt(G, 3); } }
}

// ---------- Kugel ----------
function prall(G, W, r) { // Strecke mit Rundung
  const k = G.w.fp.k, dx = W.a - W.x, dy = W.b - W.y, q = Math.max(0, Math.min(1, ((k.x - W.x) * dx + (k.y - W.y) * dy) / (dx * dx + dy * dy))), nx = k.x - W.x - dx * q, ny = k.y - W.y - dy * q, d = Math.hypot(nx, ny), m = R + W.h; if (d >= m || !d) return;
  const a = nx / d, b = ny / d, v = k.vx * a + k.vy * b; k.x = W.x + dx * q + a * m; k.y = W.y + dy * q + b * m; if (v >= 0) return;
  const f = W.k ? trifft(G, W, -v) : 0, j = -v * (1 + (-v < 60 ? 0 : W.e)) + f; k.vx += a * j; k.vy += b * j; if (!W.k && -v > 260) G.tone(170, .04, 'triangle', Math.min(.1, -v / 9000), 110);
}
function rund(k, x, y, r, e, schub = 0) { const dx = k.x - x, dy = k.y - y, d = Math.hypot(dx, dy) || .01; if (d >= r + R) return 0; const a = dx / d, b = dy / d, v = k.vx * a + k.vy * b; k.x = x + a * (r + R); k.y = y + b * (r + R); if (v >= 0) return .01; const j = -v * (1 + e) + schub; k.vx += a * j; k.vy += b * j; return -v; }
function schlagArm(G, F, dt) { // Flipperarm: dreht sich und nimmt die Kugel mit
  const T = G.w.fp, k = T.k, z = F.an ? HOCH : RUHE, alt = F.w; F.w = F.an ? Math.max(z, F.w - 21 * dt) : Math.min(z, F.w + 11 * dt); F.v = (F.w - alt) / dt;
  const ex = Math.cos(F.w) * F.s, ey = Math.sin(F.w), dx = k.x - F.x, dy = k.y - F.y, q = Math.max(0, Math.min(FL, dx * ex + dy * ey)), nx = dx - ex * q, ny = dy - ey * q, d = Math.hypot(nx, ny), m = R + 10 - 4 * q / FL; if (d >= m || !d) return;
  let a = nx / d, b = ny / d; if (F.v < 0 && b > 0 && q > 4) { a = ey * F.s; b = -Math.abs(ex); a = Math.sign(F.s) * Math.sin(F.w); } // schneller Arm schiebt immer nach oben
  const wv = F.v * F.s, vx = -wv * ey * q, vy = wv * ex * q, v = (k.vx - vx) * a + (k.vy - vy) * b; k.x = F.x + ex * q + a * m; k.y = F.y + ey * q + b * m; if (v >= 0) return; const e = -v < 90 ? 0 : F.v ? .32 : .3; k.vx -= a * v * (1 + e); k.vy -= b * v * (1 + e);
}
function rette(G, wer) { // Dave kickt die Kugel zurück
  const T = G.w.fp, k = T.k; k.x = MITTE; k.y = 764; k.vx = (Math.random() - .5) * 260; k.vy = -1180; T.tritt = 0; G.fx('spring'); G.word(...ort(T, MITTE, 670), wer, '#8be04e'); G.burst(...ort(T, MITTE, 770), 16, ['#8be04e', '#fff', '#ffcb2e'], 340);
}
function verloren(G) {
  const T = G.w.fp, P = G.P; if (T.schutz > 0) { T.schutz = Math.max(T.schutz, 1.5); return rette(G, 'NOCHMAL!'); } if (T.backup) { T.backup = 0; T.spur = [0, 0, 0]; return rette(G, 'BACKUP!'); }
  P.inv = 0; T.traurig = 1.2; T.k.weg = 1; T.pause = .9; G.toast(P.hp > 1 ? 'Datenverlust! Roll oben durch 3, 2 und 1, dann fängt Dave die Kugel.' : 'Kugel weg! Deine Aufgaben bleiben erledigt, weiter geht’s.', 3600); G.hurt(P.x + 1);
}
function kugel(G, dt) { // ein Teilschritt
  const T = G.w.fp, k = T.k, x0 = k.x, y0 = k.y; for (const F of T.fl) schlagArm(G, F, dt); k.vy += GRAV * dt; const v = Math.hypot(k.vx, k.vy); if (v > VMAX && !k.bahn) { k.vx *= VMAX / v; k.vy *= VMAX / v; } k.x += k.vx * dt; k.y += k.vy * dt; k.rot += k.vx * dt / R;
  for (const W of WAND) prall(G, W); if (!k.bahn) prall(G, TOR); else if (k.x < 496 || (k.y < 120 && k.x < 515)) { k.bahn = 0; T.schutz = G.P.max > 3 ? 20 : 13; }
  if (k.bahn && k.y > 770) { k.y = 770; k.vy = 0; k.vx = 0; }
  MONSTER.forEach((M, i) => { const q = rund(k, M.x, M.y, MR, .5, 0); if (q > 0) { const dx = k.x - M.x, dy = k.y - M.y, d = Math.hypot(dx, dy), a = Math.max(430, Math.hypot(k.vx, k.vy)), z = (Math.random() - .5) * .3; k.vx = (dx / d * Math.cos(z) - dy / d * Math.sin(z)) * Math.min(a, 640); k.vy = (dy / d * Math.cos(z) + dx / d * Math.sin(z)) * Math.min(a, 640); T.mo[i] = 1; punkte(G, 100); G.tone([523, 659, 784][i], .1, 'square', .12, [262, 330, 392][i]); if (T.n[2] < 12) fortschritt(G, 2); else T.blitz[2] = 1; G.burst(...ort(T, k.x, k.y), 4, [M.col, '#fff'], 200); } });
  G.w.cages.forEach((g, i) => { if (g.open !== undefined) return; const [x, y] = KAEFIG[i], q = rund(k, x, y, KR, .6, 60); if (q > 60) { [g.x, g.y] = ort(T, x, y + 24); G.openCage(g); g.x = 50000; punkte(G, 1000); T.freude = 1.2; T.flieg = [...(T.flieg || []), { x, y, t: 0 }]; } });
  sammel(G, x0, y0);
  if (T.fertig === 4 && !k.bahn && G.w.cages[2].open !== undefined && Math.hypot(k.x - SERVER[0], k.y - SERVER[1]) < 24) { k.drin = .001; punkte(G, 10000, MITTE, 370, 'GESICHERT!', '#8be04e'); G.fx('boom'); G.quake(12); G.burst(...ort(T, ...SERVER), 40, ['#8be04e', '#ffcb2e', '#fff', '#2fb8f0'], 520); G.win(); return; }
  if (!k.bahn && k.y > 660) for (const i of [0, 1]) if ((i ? k.x > sp(56) && k.x < 508 : k.x < 56) && T.fw[i] && k.y > 740) { T.fw[i] = 0; k.vx = 0; k.x = i ? sp(38) : 38; k.vy = -1130; G.fx('spring'); G.word(...ort(T, i ? 430 : 98, 720), 'FIREWALL!', '#ff8a1f'); G.burst(...ort(T, k.x, 770), 12, ['#ff8a1f', '#ffcb2e'], 300); }
  if (k.y > TH - 14 && !k.bahn) verloren(G);
}
function step(G, dt) {
  const { P, press, st } = G, T = G.w.fp, k = T.k; lage(G); stell(G); P.vx = P.vy = 0; P.ground = true; if (P.won) return;
  const l = G.halt('l'), r = G.halt('r'), j = G.inp.jump || G.halt('j'), an = l || r || j || G.inp.down;
  if (l && !T.l0) spurSchub(T, 1); if (r && !T.r0) spurSchub(T, -1); T.l0 = l; T.r0 = r;
  T.fl.forEach((F, i) => { const alt = F.an; F.an = (i ? r : l) || (j && !k.bahn); if (F.an && !alt) G.tone(150, .05, 'square', .13, 90); });
  if (T.pause > 0) { T.pause -= dt; for (const F of T.fl) schlagArm({ w: { fp: { k: { x: 0, y: 0 } } } }, F, dt); if (T.pause <= 0) neueKugel(G); return; }
  if (T.spurAus && (T.spurAus -= dt * 1.2) <= 0) { T.spurAus = 0; if (!T.backup) T.spur = [0, 0, 0]; }
  if (k.bahn && k.y > 762 && Math.abs(k.vy) < 30) { // Abschuss: halten zieht die Feder, loslassen schießt
    if (!T.tipp && st.t > .3) { T.tipp = 1; G.toast(G.touch ? 'Halten und loslassen: Abschuss!' : 'Leertaste halten und loslassen: Abschuss!', 4000); }
    if (!an) { if (T.zug > 0) { k.vy = -(1290 + 330 * T.zug); T.zug = 0; T.frei = 0; G.tone(140, .25, 'sawtooth', .16, 700); if (T.tipp < 2) { T.tipp = 2; G.toast(G.touch ? 'Links und rechts tippen: Flipper. Schieß alles ab, was leuchtet!' : 'Pfeil links und Pfeil rechts: Flipper. Schieß alles ab, was leuchtet!', 5000); } } T.frei = 1; } else if (T.frei) T.zug = Math.min(1, T.zug + dt * 1.25 + (T.zug ? 0 : .02));
  }
  T.ruettel -= dt; if (press.hit && !k.bahn && T.ruettel <= 0) { T.ruettel = 2.5; k.vx += (k.x < MITTE ? 1 : -1) * (90 + Math.random() * 90); k.vy -= 190; G.quake(9); G.fx('hit'); G.word(...ort(T, MITTE, 560), 'RÜTTEL!', '#fff'); }
  if (!k.bahn) { T.schutz -= dt; T.lang = Math.hypot(k.vx, k.vy) < 26 && !an ? T.lang + dt : 0; if (T.lang > 1.6) { T.lang = 0; k.vx = (Math.random() - .5) * 420; k.vy = -340; G.fx('hit'); } }
  for (let i = 0; i < 4 && !k.weg && !k.drin && !G.P.dead && T.k === k; i++) kugel(G, dt / 4);
  T.schweif.push([k.x, k.y]); if (T.schweif.length > 14) T.schweif.shift(); if (T.k === k && !k.bahn && Math.abs(k.x - MITTE) > 12) P.dir = k.x < MITTE ? -1 : 1;
}
function spurSchub(T, d) { if (!T.spurAus && T.n[1] < 3 || !T.backup && !T.spurAus) T.spur = T.spur.map((_, i, a) => a[(i + d + 3) % 3]); }
function after(G, dt) {
  const T = G.w.fp; if (!T.s) return; for (const f of ['mo', 'sch', 'blitz', 'dreh']) T[f] = T[f].map(v => Math.max(0, v - dt * (f === 'dreh' ? .9 : f === 'blitz' ? 1.5 : 5))); T.freude -= dt; T.tritt += dt; T.traurig -= dt; if (T.k.drin) T.k.drin += dt; T.flieg = (T.flieg || []).filter(f => (f.t += dt) < 1.6);
}

// ---------- Bilder ----------
const lager = {}, bild = (n, w, h, fn) => { if (!lager[n]) { const q = document.createElement('canvas'); q.width = w; q.height = h; fn(q.getContext('2d')); lager[n] = q; } return lager[n]; };
const zug = (c, p) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); };
const rohr = (c, p, h, col, hell = '#fff') => { c.lineCap = c.lineJoin = 'round'; for (const [d, f] of [[h * 2 + 6, INK], [h * 2, col], [Math.max(1.5, h * .6), hell]]) { zug(c, p); c.lineWidth = d; c.strokeStyle = f; c.stroke(); } };
const umriss = c => { c.beginPath(); c.moveTo(20, TH); BOGEN.forEach(([x, y]) => c.lineTo(x, y)); c.lineTo(540, TH); c.closePath(); };
const tisch = () => bild('tisch', TB * 2, TH * 2 + 40, c => {
  c.scale(2, 2); kiste(c, 3, 3, TB - 6, TH + 10, 46, G2(c, 0, TH, '#e5433d', '#8a1f5a'), 5); c.strokeStyle = '#ffcb2e'; c.lineWidth = 3; c.beginPath(); c.roundRect(9, 9, TB - 18, TH - 2, 40); c.stroke();
  umriss(c); c.fillStyle = G2(c, 0, TH, '#143a8c', '#0a1c52'); c.fill(); c.save(); c.clip();
  c.save(); c.translate(MITTE, 408); for (let i = 0; i < 24; i += 2) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 700, i * Math.PI / 12, (i + 1) * Math.PI / 12); c.closePath(); c.fillStyle = 'rgba(64,140,255,.2)'; c.fill(); } c.restore();
  const R0 = rng(7); c.fillStyle = 'rgba(255,255,255,.4)'; for (let i = 0; i < 70; i++) { c.beginPath(); c.arc(R0() * TB, R0() * TH, .7 + R0() * 1.3, 0, 7); c.fill(); }
  c.beginPath(); c.arc(MITTE, 270, 124, 0, 7); c.fillStyle = 'rgba(255,77,148,.2)'; c.fill(); c.strokeStyle = 'rgba(255,140,190,.6)'; c.lineWidth = 3; c.stroke();
  for (const s of [0, 1]) { const x = s ? 482 : 46; c.fillStyle = 'rgba(255,176,31,.22)'; c.fillRect(x - 26, 190, 52, 110); }
  c.fillStyle = 'rgba(8,14,44,.55)'; c.fillRect(510, 176, 30, TH);
  c.beginPath(); c.moveTo(168, 700); c.lineTo(sp(168), 700); c.lineTo(sp(150), TH); c.lineTo(150, TH); c.closePath(); c.fillStyle = 'rgba(6,8,30,.55)'; c.fill();
  c.restore(); umriss(c); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); umriss(c); c.lineWidth = 2.4; c.strokeStyle = '#bfe4ff'; c.stroke();
  for (const S of SCHLEUDER) { zug(c, S); c.closePath(); inkPath(c, G2(c, 540, 640, '#ff8ab8', '#d02a78'), 4); }
  for (const f of FUEHR) rohr(c, f, 4, '#8fb4e8'); for (const x of TEILER) rohr(c, [[x, 98], [x, 142]], 5, '#5fc93a', '#e4ffd0'); rohr(c, [[510, 176], [510, TH]], 3, '#8fb4e8');
  txt(c, 'BACKUP', MITTE, 167, 16, '#d8ffc0');
});
function monster(c, M, i, k, t, blick) {
  const s = 1 + k * .22; c.save(); c.translate(M.x, M.y); c.scale(s, s); c.fillStyle = 'rgba(0,0,20,.35)'; c.beginPath(); c.arc(2, 6, MR + 2, 0, 7); c.fill();
  c.beginPath(); for (let q = 0; q <= 24; q++) { const a = q / 24 * Math.PI * 2, r = MR + (q % 2 ? 2.5 : -1.5); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); inkPath(c, k > .3 ? '#fff' : shade(M.col, -.25), 3); c.beginPath(); c.arc(0, -1, MR - 5, 0, 7); inkPath(c, k > .3 ? '#fff3a8' : M.col, 2.4); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-7, -14, 8, 4, -.5, 0, 7); c.fill();
  for (const q of i === 1 ? [0] : [-1, 1]) { const x = q * 8, r = i === 1 ? 9 : 6.5; c.beginPath(); c.arc(x, -4, r, 0, 7); inkPath(c, '#fff', 2); c.fillStyle = INK; c.beginPath(); c.arc(x + blick[0] * r * .4, -4 + blick[1] * r * .4, r * .45, 0, 7); c.fill(); if (i !== 1) { c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x - q * 7, -9); c.lineTo(x + q * 6, -14); c.stroke(); } }
  c.beginPath(); if (k > .1) c.ellipse(0, 11, 6, 7, 0, 0, 7); else { c.moveTo(-10, 8); c.quadraticCurveTo(0, 14, 10, 8); c.quadraticCurveTo(0, 21, -10, 8); } inkPath(c, '#5a1030', 2); c.restore(); txt(c, M.n, M.x, M.y + MR + 13, 12.5, '#fff');
}
function lampe(c, x, y, r, col, an, z, t) { if (an) { c.fillStyle = col; c.globalAlpha = .3; c.beginPath(); c.arc(x, y, r * 1.5, 0, 7); c.fill(); c.globalAlpha = 1; } c.beginPath(); c.arc(x, y, r, 0, 7); inkPath(c, an ? col : 'rgba(10,18,56,.9)', 2.4); if (!an) { c.strokeStyle = col; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, r - 3, 0, 7); c.stroke(); } txt(c, z, x, y + r * .42, r * 1.15, an ? '#fff' : col, an ? INK : null); }
function sky(G) {
  const { c, VW, VH, t, calm } = G; lage(G); c.fillStyle = G2(c, 0, VH, '#170d3e', '#7a2f86'); c.fillRect(0, 0, VW, VH); // Spielhalle im Vorzelt: Lichterketten und Neonflecken
  for (let i = 0; i < 7; i++) { const x = VW * (i * .37 % 1), y = VH * (.2 + i * .29 % .7), r = 150 + i % 3 * 60, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, ['rgba(255,77,148,.3)', 'rgba(47,184,240,.28)', 'rgba(255,203,46,.2)'][i % 3]); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  for (let q = 0; q < 3; q++) { const y0 = VH * (.1 + q * .27), n = Math.ceil(VW / 62), yy = x => y0 + Math.sin(x / VW * Math.PI * 3 + q) * 34; c.strokeStyle = 'rgba(10,4,30,.8)'; c.lineWidth = 3; c.beginPath(); for (let x = 0; x <= VW; x += 20) c.lineTo(x, yy(x)); c.stroke(); for (let i = 0; i <= n; i++) { const x = i * 62 + 14, an = calm || Math.sin(t * 3 + i * 1.7 + q) > -.3, col = ['#ffcb2e', '#ff4d94', '#2fb8f0', '#8be04e'][(i + q) % 4]; c.fillStyle = col; if (an) { c.globalAlpha = .22; c.beginPath(); c.arc(x, yy(x) + 10, 17, 0, 7); c.fill(); } c.globalAlpha = an ? 1 : .4; c.beginPath(); c.arc(x, yy(x) + 10, 7, 0, 7); c.fill(); c.globalAlpha = 1; } }
  c.fillStyle = 'rgba(10,4,30,.5)'; c.fillRect(0, VH - 34, VW, 34);
}
function back(G) {
  const { c, t, w, P } = G, T = w.fp, k = T.k; c.translate(T.x, T.y); c.scale(T.s, T.s); c.drawImage(tisch(), 0, 0, TB, TH + 20);
  for (let i = 0; i < 40; i++) { const u = i / 40, x = u < .5 ? 11 : TB - 11, y = 60 + (u < .5 ? u * 2 : (1 - u) * 2) * (TH - 90), an = (i + (t * (T.freude > 0 ? 12 : 4) | 0)) % 4 === 0; c.fillStyle = an ? '#fff3a8' : '#8a4a1f'; c.beginPath(); c.arc(x, y, 3.4, 0, 7); c.fill(); }
  const blink = Math.sin(t * 7) > 0, offen = T.fertig === 4;
  // Aufgabenlampen und Server
  ZIELE.forEach((Z, i) => { const x = MITTE + (i - 1.5) * 50, y = 508 + (i % 3 ? 14 : 0); lampe(c, x, y, 17, Z.col, T.n[i] >= Z.max || (T.blitz[i] > 0 && blink), Z.z); });
  const [sx, sy] = SERVER; if (offen) { const g = c.createRadialGradient(sx, sy, 4, sx, sy, 60 + Math.sin(t * 6) * 8); g.addColorStop(0, 'rgba(139,224,78,.9)'); g.addColorStop(1, 'rgba(139,224,78,0)'); c.fillStyle = g; c.fillRect(sx - 70, sy - 70, 140, 140); } c.beginPath(); c.arc(sx, sy, 25, 0, 7); inkPath(c, offen ? '#0a2a1a' : '#24407c', 4); c.strokeStyle = offen ? '#8be04e' : '#5f86d0'; c.lineWidth = 3; c.beginPath(); c.arc(sx, sy, 21, 0, 7); c.stroke();
  for (let i = 0; i < 3; i++) { c.beginPath(); c.roundRect(sx - 11, sy - 13 + i * 9, 22, 7, 2); inkPath(c, offen ? '#dff5cf' : '#8fa8d8', 1.6); c.fillStyle = offen ? '#2fa82a' : '#33508c'; c.beginPath(); c.arc(sx + 6, sy - 9.5 + i * 9, 1.8, 0, 7); c.fill(); } txt(c, offen ? 'HIER REIN!' : 'EIGENER SERVER', sx, sy + 42, offen ? 17 : 11.5, offen && blink ? '#8be04e' : '#fff');
  if (offen) { c.fillStyle = '#8be04e'; for (let i = 0; i < 3; i++) { c.globalAlpha = .3 + .7 * ((t * 2 - i / 3 + 9) % 1); c.beginPath(); c.moveTo(sx - 60 - i * 13, sy - 10); c.lineTo(sx - 48 - i * 13, sy); c.lineTo(sx - 60 - i * 13, sy + 10); c.fill(); c.beginPath(); c.moveTo(sx + 60 + i * 13, sy - 10); c.lineTo(sx + 48 + i * 13, sy); c.lineTo(sx + 60 + i * 13, sy + 10); c.fill(); } c.globalAlpha = 1; }
  SPUR.forEach((x, i) => lampe(c, x, 121, 14, '#5fc93a', T.spur[i] && !(T.spurAus && !blink), '321'[i]));
  for (const i of [0, 1]) { const x = i ? 482 : 46, an = T.n[3] < 2; for (let q = 0; q < 3; q++) { c.globalAlpha = an ? .35 + .65 * ((t * 1.6 + q / 3) % 1) : .35; c.beginPath(); c.moveTo(x - 13, 312 - q * 17 + 9); c.lineTo(x, 312 - q * 17); c.lineTo(x + 13, 312 - q * 17 + 9); c.strokeStyle = '#ffb01f'; c.lineWidth = 5; c.lineCap = 'round'; c.stroke(); } c.globalAlpha = 1; const d = T.dreh[i], h = Math.abs(Math.cos(d * 26)); c.save(); c.translate(x, 244); c.scale(1, d ? Math.max(.12, h) : 1); kiste(c, -23, -11, 46, 22, 4, d ? '#fff3a8' : '#ffb01f', 2.6); txt(c, 'EXIT', 0, 6.5, 17, INK, null); c.restore(); }
  // Firewall in den Außenbahnen
  for (const i of [0, 1]) { const x = i ? sp(38) : 38; kiste(c, x - 14, 742, 28, 16, 3, T.fw[i] ? '#ff7a1f' : '#3a3560', 2.4); if (T.fw[i]) { c.strokeStyle = 'rgba(90,20,10,.8)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x - 13, 750); c.lineTo(x + 13, 750); c.moveTo(x, 743); c.lineTo(x, 750); c.moveTo(x - 7, 750); c.lineTo(x - 7, 757); c.moveTo(x + 7, 750); c.lineTo(x + 7, 757); c.stroke(); for (let q = 0; q < 3; q++) { const h = 9 + Math.sin(t * 9 + q * 2) * 3; c.beginPath(); c.moveTo(x - 12 + q * 8, 742); c.quadraticCurveTo(x - 10 + q * 8, 742 - h, x - 7 + q * 8, 742 - h * 1.3); c.quadraticCurveTo(x - 4 + q * 8, 742 - h * .5, x - 4 + q * 8, 742); c.fillStyle = q % 2 ? '#ffcb2e' : '#ff8a1f'; c.fill(); } } }
  // Buchstaben O F F E N
  BUCHST.forEach(([s, x, y], i) => { const an = T.ziel[i], X = i < 3 ? 20 : 496; kiste(c, X, y, 12, 34, 3, an ? '#2fb8f0' : blink ? '#fff' : '#cfe6ff', 2.4); lampe(c, x + (i < 3 ? 26 : -26), y + 17, 12.5, '#2fb8f0', an, s); });
  BITS.forEach(([x, y], i) => { if (!T.bits[i]) c.drawImage(G.coins[i % 2], x - 17, y - 17 + Math.sin(t * 4 + i) * 1.5, 34, 34); });
  w.letters.forEach((l, i) => { if (l.got) return; const [x, y] = BUCHSTABEN[i]; c.save(); c.translate(x, y + Math.sin(t * 3 + i) * 2); c.rotate(Math.sin(t * 2 + i) * .12); kiste(c, -14, -16, 28, 32, 7, '#ff4d94', 2.6); txt(c, l.ch, 0, 9, 25); c.restore(); });
  SCHLEUDER.forEach((S, i) => { if (T.sch[i] > 0) { zug(c, S); c.closePath(); inkPath(c, '#fff', 4); } rohr(c, [S[0], S[2]], 2.5, T.sch[i] > 0 ? '#ffcb2e' : '#fff'); });
  const vx = k.x, vy = k.y; MONSTER.forEach((M, i) => { const d = Math.hypot(vx - M.x, vy - M.y) || 1; monster(c, M, i, T.mo[i], t, [(vx - M.x) / d, (vy - M.y) / d]); });
  w.cages.forEach((g, i) => { if (g.open !== undefined) return; const [x, y] = KAEFIG[i]; c.beginPath(); c.arc(x, y, KR, 0, 7); inkPath(c, '#dff1ff', 3); c.save(); c.beginPath(); c.arc(x, y, KR - 1, 0, 7); c.clip(); drawPenguin(c, x, y + 17, .46, t * .5); c.restore(); c.strokeStyle = '#ffcb2e'; c.lineWidth = 2.6; for (const q of [-10, 0, 10]) { const h = Math.sqrt(KR * KR - q * q) - 1; c.beginPath(); c.moveTo(x + q, y - h); c.lineTo(x + q, y + h); c.stroke(); } c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.arc(x, y, KR + 1, 0, 7); c.stroke(); });
  if (!k.bahn) rohr(c, [[TOR.x, TOR.y], [TOR.a, TOR.b]], 1.6, '#ffcb2e'); const fy = 784 + T.zug * 26; c.strokeStyle = '#cfd8ea'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 12; i++) c.lineTo(525 + (i % 2 ? 8 : -8), fy + (TH - fy) * i / 12); c.stroke(); kiste(c, 514, fy - 3, 22, 7, 3, '#ff4d94', 2);
}
function figur(G) {
  const { P, t } = G, T = G.w.fp, s = T.s; if (T.schutz > 0 || T.backup) { const { c } = G, [x, y] = ort(T, MITTE, 762); if (T.schutz > 2.5 || T.backup || Math.sin(t * 12) > 0) { c.strokeStyle = '#8be04e'; c.lineWidth = 5 * s; c.globalAlpha = .75; c.beginPath(); c.arc(x, y + 26 * s, 58 * s, -2.6, -.54); c.stroke(); c.globalAlpha = 1; } }
  const kick = T.tritt < .35; G.figur(P.x, P.y - (kick ? Math.sin(T.tritt / .35 * Math.PI) * 26 * s : 0), .68 * s, { st: P.dead || T.traurig > 0 ? 'hurt' : P.won || T.freude > 0 ? 'dance' : kick ? 'punch' : 'idle', k: Math.min(1, T.tritt / .35), t, dir: P.dir });
}
function front(G) { // Flipperarme und Kugel vor Dave
  const { c, t } = G, T = G.w.fp, k = T.k; c.translate(T.x, T.y); c.scale(T.s, T.s);
  for (const F of T.fl) { c.save(); c.translate(F.x, F.y); c.scale(F.s, 1); c.rotate(F.w); c.beginPath(); c.arc(0, 0, 10, Math.PI / 2, -Math.PI / 2); c.lineTo(FL, -6); c.arc(FL, 0, 6, -Math.PI / 2, Math.PI / 2); c.closePath(); inkPath(c, F.an ? '#fff3a8' : '#ffcb2e', 3.4); c.strokeStyle = '#e5433d'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(12, 0); c.lineTo(FL - 6, 0); c.stroke(); c.beginPath(); c.arc(0, 0, 4.5, 0, 7); inkPath(c, '#fff', 2); c.restore(); }
  for (const f of T.flieg || []) { c.globalAlpha = Math.min(1, (1.6 - f.t) * 2); drawPenguin(c, f.x, f.y + 16 - f.t * 90, .6, t); c.globalAlpha = 1; }
  if (k.bahn && k.y > 762 && !G.P.dead) { // Steuerung steht direkt am Tisch, bis die Kugel fliegt
    kiste(c, MITTE - 98, 572, 196, 58, 12, '#fff', 3.4); txt(c, G.touch ? 'Halten und' : 'Leertaste halten', MITTE, 597, 20, INK, null); txt(c, G.touch ? 'loslassen: Schuss!' : 'und loslassen!', MITTE, 620, 20, '#c2185b', null);
    if (!G.touch) for (const [x, q] of [[104, ['←', 'A', 'F']], [sp(104), ['→', 'D', 'J']]]) q.forEach((s, i) => { kiste(c, x + (i - 1) * 29 - 13, 716, 26, 26, 6, '#fff3a8', 2.6); txt(c, s, x + (i - 1) * 29, 735, 17, INK, null); });
  }
  if (k.weg) return; const z = k.drin ? Math.max(0, 1 - k.drin * 2.4) : 1, x = k.drin ? k.x + (SERVER[0] - k.x) * (1 - z) : k.x, y = k.drin ? k.y + (SERVER[1] - k.y) * (1 - z) : k.y; if (!z) return;
  if (!k.bahn && !G.calm) T.schweif.forEach(([a, b], i) => { c.globalAlpha = i / 50; c.fillStyle = '#9ff0ff'; c.beginPath(); c.arc(a, b, R * i / 14, 0, 7); c.fill(); }); c.globalAlpha = 1;
  const r = R * z; c.fillStyle = 'rgba(0,0,20,.4)'; c.beginPath(); c.arc(x + 2, y + 4, r, 0, 7); c.fill(); const g = c.createRadialGradient(x - r * .4, y - r * .5, 1, x, y, r); g.addColorStop(0, '#fff'); g.addColorStop(.45, '#7fe8ff'); g.addColorStop(1, '#1478c8'); c.beginPath(); c.arc(x, y, r, 0, 7); inkPath(c, g, 2.6); c.save(); c.translate(x, y); c.rotate(k.rot); txt(c, '01', 0, 4, 10.5 * z, '#073a78', null); c.restore();
}
function hud(G) {
  const { c, VW, VH, t } = G, T = G.w.fp, hoch = T.hoch, blink = Math.sin(t * 8) > 0;
  const zeile = (Z, i, x, y, b, h) => {
    const n = T.n[i], ok = n >= Z.max; kiste(c, x, y, b, h, 12, ok ? '#2c8a2a' : T.blitz[i] > 0 && blink ? '#24559c' : 'rgba(0,45,96,.94)', 3.4); lampe(c, x + 25, y + h / 2, 15, Z.col, ok || T.blitz[i] > 0, ok ? '✓' : Z.z); let px = 19; c.font = px + 'px ' + FN; while (c.measureText(Z.n).width > b - 58 && px > 13) c.font = --px + 'px ' + FN; txt(c, Z.n, x + 48, y + 23, px, '#fff', null, 'left');
    if (ok) { c.font = '700 15px Nunito,sans-serif'; c.fillStyle = '#d8ffc0'; c.fillText('Geschafft!', x + 48, y + 43); return; } let q = 15; c.font = `700 ${q}px Nunito,sans-serif`; while (c.measureText(Z.t).width > b - 56 && q > 11) c.font = `700 ${--q}px Nunito,sans-serif`; c.fillStyle = '#bfe0ff'; c.fillText(Z.t, x + 48, y + 41);
    const bb = (b - 60) / Z.max; for (let j = 0; j < Z.max; j++) { c.beginPath(); c.roundRect(x + 48 + j * bb, y + 48, bb - 3, 7, 3); c.fillStyle = j < n ? Z.col : 'rgba(255,255,255,.2)'; c.fill(); }
  };
  const tafel = (x, y, b, h) => { kiste(c, x, y, b, h, 12, '#1d0f2e', 4); txt(c, 'SOUVERÄNITÄT', x + b / 2, y + 21, 15, '#ff8ab8', null); txt(c, de(T.p), x + b / 2, y + h - 11, Math.min(36, b / 5.4), '#ffcb2e', null); };
  if (hoch) { // eine schmale Leiste: Punkte und vier Aufgaben, antippen erklärt sie
    const y = T.leiste, h = T.lh, m = y + h / 2, f = Math.min(26, h * .42), pb = 138, x0 = 14 + pb + 8, bb = VW - x0 - 14, b = bb / 4; kiste(c, 14, y, pb, h, 12, '#1d0f2e', 4); txt(c, de(T.p), 14 + pb / 2, m + f * .38, Math.min(f * 1.1, 26), '#ffcb2e', null);
    if (T.fertig === 4) { kiste(c, x0, y, bb, h, 12, blink ? '#2c8a2a' : '#3fa83a', 4); txt(c, 'Server offen! Kugel in die Mitte!', x0 + bb / 2, m + f * .38, Math.min(f * 1.1, bb / 17), '#fff'); }
    else ZIELE.forEach((Z, i) => { const n = T.n[i], ok = n >= Z.max, x = x0 + i * b, r = Math.min(19, h * .32); kiste(c, x, y, b - 6, h, 12, ok ? '#2c8a2a' : T.blitz[i] > 0 && blink ? '#24559c' : 'rgba(0,45,96,.94)', 3.4); lampe(c, x + r + 9, m, r, Z.col, ok || T.blitz[i] > 0, ok ? '✓' : Z.z); txt(c, `${n}/${Z.max}`, x + r * 2 + 9 + (b - r * 2 - 15) / 2, m + f * .38, f, '#fff', null); });
    lesbar(c, x0, y, bb, h, 'Deine vier Aufgaben', aufgabenText(T));
  } else { const x = T.x + TB * T.s + 14, eng = innerHeight <= 480 && VW - 194 - x < 240, b = Math.min(300, innerHeight <= 480 && !eng ? VW - 194 - x : VW - x - 12), y = eng ? 118 : 76; tafel(x, y, b, 66); if (T.fertig === 4) finale(x, y + 76, b, 150); else ZIELE.forEach((Z, i) => zeile(Z, i, x, y + 76 + i * 70, b, 62)); lesbar(c, x, y + 76, b, 272, 'Deine vier Aufgaben', aufgabenText(T)); }
  function finale(x, y, b, h) { kiste(c, x, y, b, h, 14, blink ? '#2c8a2a' : '#3fa83a', 4); const px = Math.min(28, b / 9.5); txt(c, 'Server offen!', x + b / 2, y + h * .42, px, '#fff'); txt(c, 'Kugel in die Mitte!', x + b / 2, y + h * .72, px * .8, '#fff3a8'); }
}
}
