// Daten-Rallye: Rennen im Buggy, gesehen von hinten. Eigene Fahrphysik und eigene Strecke mit Kurven, Hügeln, Rampen und Tunnel.
// Die Strecke besteht aus Abschnitten (je LEN lang). Quer gilt: -1 und 1 sind die Straßenränder. Alles Eigene liegt in G.w.bg.
{
const LEN = 200, SICHT = 150, BREIT = 1700, VORN = 1000, VMAX = 11600, VTURBO = 16200, FALL = 13500, HUPF = 4300, TAKT = 80;
const FN = '"Lilita One",Impact,sans-serif', WORT = 'DATEN', WCOL = ['#ff4d6a', '#ffcb2e', '#8be04e', '#4ab8ff', '#c79af0'];
const txt = (c, s, x, y, px, col = '#fff', rand = INK, a = 'center', dick = px * .2) => { c.font = px + 'px ' + FN; c.textAlign = a; c.lineJoin = 'round'; if (rand) { c.strokeStyle = rand; c.lineWidth = dick; c.strokeText(s, x, y); } c.fillStyle = col; c.fillText(s, x, y); };
const mische = (a, b, t) => a + (b - a) * t, mal = n => n.toLocaleString('de-DE');

Object.assign(THEMES, { buggy: { sky: ['#2aa5e8', '#9fe3f7', '#fff0c2'], sun: '#fffbe0', top: '#e9c57a', hi: '#fff0c8', topD: '#b98a4a', body: ['#b98a4a', '#5a3a22'], trace: '#ffcb2e', goo: ['#2aa5e8', '#14609c'], l: ['#9fd4e8', '#6fb4cf', '#3f8f9c'], fg: '#1d3f56', leaf: ['#45c98c', '#1f8f7c', '#ff6fa4', '#ffcb3a'] } });
SCENES.buggy = () => [];

// ---------- Etappen ----------
// weg: [Länge, Kurve, Höhe]. plan: ein Zeichen je Takt (80 Abschnitte):
// f Flaggenpaar, c Bits, k Kekse, z Schranke, r Rampe, b Baumstamm, l Laster, t Kippstein, p Klebefalle, w Wahltor (die 3 Takte davor bleiben frei), P Pinguin, S und D Buchstaben, u Zeittor, . frei
const ETAPPEN = [
  { n: 'Küstenpiste', zeit: 36, sky: ['#1f97e6', '#8fdcf7', '#fff3cf'], dunst: '#d9f1ee', gras: ['#f3d797', '#ecca83'], rand: ['#ffffff', '#ff5a5f'], weg_: ['#a08f86', '#978579'], strich: '#fff6df', deko: ['palme', 'palme', 'schirm', 'huette', 'busch', 'palme'],
    plan: '.cfcfkcrfSftfPcccwcfbfcf', weg: [[120, 0, 0], [150, 2, 400], [130, -3, -300], [90, 0, 1100], [140, 3, -900], [160, -2, 500], [110, 0, -700], [150, 4, 0], [120, 0, 1300], [150, -4, -1100], [130, 2, 0], [150, 0, 300], [120, 3, -500], [100, 0, 0]] },
  { n: 'Cookie-Canyon', zeit: 35, sky: ['#e8743b', '#ffb15e', '#ffe6a8'], dunst: '#ffd9a0', gras: ['#d8743a', '#cc6831'], rand: ['#fff0d0', '#8a2f1c'], weg_: ['#b98a6a', '#ae7e5f'], strich: '#ffeccb', deko: ['fels', 'kaktus', 'fels', 'turm', 'kaktus', 'schaedel'],
    plan: '.kfkckfrcfzftfcccwckfDfkc', weg: [[80, 0, 600], [130, 4, 900], [120, -5, -400], [100, 0, 1500], [150, 3, -1700], [140, -4, 700], [90, 0, 1500], [130, 0, -1400], [160, 5, 300], [130, -3, 900], [140, 0, -1200], [150, -5, 0], [130, 4, 800], [140, 0, -1100], [120, -2, 0]] },
  { n: 'Serverstadt', zeit: 35, nacht: 1, sky: ['#120a38', '#43207a', '#e0559a'], dunst: '#5a2c86', gras: ['#2a1c5c', '#251853'], rand: ['#4af0e0', '#ff4d94'], weg_: ['#3b3466', '#352f5e'], strich: '#8ff0ff', deko: ['server', 'neon', 'laterne', 'server', 'haus', 'laterne'], tunnel: [[560, 860]],
    plan: '.lfclfzcucflPflccwccflfrc', weg: [[140, 0, 0], [150, -4, 0], [120, 3, 0], [100, 0, 700], [230, 3, -700], [200, -3, 0], [110, 0, 900], [150, 5, -500], [120, -4, 0], [140, 0, 800], [130, 3, -1200], [150, -3, 400], [120, 0, 0], [140, 2, 0]] },
  { n: 'Schneepass', zeit: 38, glatt: 1, sky: ['#4a8fd8', '#a9d8f4', '#eef6ff'], dunst: '#e6f2fb', gras: ['#ffffff', '#e9f3fc'], rand: ['#e5322d', '#ffffff'], weg_: ['#a9bccf', '#9eb2c6'], strich: '#ffffff', deko: ['tanne', 'tanne', 'schneemann', 'tanne', 'eis', 'tanne'],
    plan: '.fbckfrcfpfzclfcccwctfSfkc', weg: [[100, 0, 900], [130, 3, 1500], [150, -4, 1300], [90, 0, 900], [150, 3, -1500], [130, -5, -1300], [120, 0, 1600], [150, 4, -1700], [140, -3, 1100], [120, 0, 1300], [160, 5, -1900], [140, -5, -900], [130, 0, 1000], [150, 2, -1500], [120, 0, 0]] },
  { n: 'Heimathafen', zeit: 38, sky: ['#2f8fe8', '#a4e4f2', '#fff2b8'], dunst: '#dff3d8', gras: ['#6ecb5a', '#62bf50'], rand: ['#ffcb2e', '#1457b8'], weg_: ['#8d8a97', '#84818e'], strich: '#ffffff', deko: ['baum', 'wind', 'fans', 'baum', 'haeuschen', 'fans'],
    plan: '.klfzurcfbPflkfcccwcfrfcc', weg: [[110, 0, 500], [130, -4, 700], [130, 4, -900], [90, 0, 1500], [150, -3, -1300], [120, 5, 400], [140, 0, 1000], [130, -5, -1200], [150, 3, 700], [120, 0, 900], [160, -4, -1300], [130, 4, 0], [150, 0, 600], [150, 0, -600], [120, 0, 0]] }
];
const WAHL = [ // l und r stehen auf dem Tor, ok: -1 links, 1 rechts
  { q: 'Wie sollen Programme Daten austauschen?', l: 'Offene Schnittstelle', r: 'Geheimes Format', ok: -1, ja: 'Offene Schnittstellen halten dir den Weg frei.', nein: 'Aus einem geheimen Format kommst du nur schwer wieder heraus.' },
  { q: 'Wohin mit der Datensicherung?', l: 'Auf denselben Server', r: 'Getrennt aufbewahren', ok: 1, ja: 'Getrennte Kopien überstehen auch einen Angriff auf den Server.', nein: 'Fällt der Server aus, ist die Sicherung gleich mit weg.' },
  { q: 'Wer sollte den Schlüssel zu euren Daten haben?', l: 'Nur der Anbieter', r: 'Wir selbst', ok: 1, ja: 'Wer den Schlüssel hat, bestimmt über die Daten.', nein: 'Dann entscheidet der Anbieter, wer an eure Daten kommt.' },
  { q: 'Was tust du vor der Unterschrift?', l: 'Datenexport testen', r: 'Wird schon passen', ok: -1, ja: 'Ein getesteter Export macht den Ausstieg planbar.', nein: 'Ohne Test merkst du erst beim Wechsel, dass Daten fehlen.' },
  { q: 'Wann spielst du Updates ein?', l: 'Irgendwann mal', r: 'Regelmäßig', ok: 1, ja: 'Regelmäßige Updates schließen bekannte Lücken.', nein: 'Bekannte Lücken bleiben offen, solange das Update fehlt.' }
];
const TIPP = ['Ersatzrad dabei: Halte für jeden wichtigen Dienst einen zweiten Weg bereit.', 'Tacho im Blick: Prüfe regelmäßig, was deine Cloud kostet und wer sie nutzt.', 'Selbst am Steuer: Wer die Einstellungen kennt, bestimmt die Richtung.'];

// ---------- Strecke bauen ----------
let bahn = null;
function strecke() {
  if (bahn) return bahn; const S = [], obj = [], grenzen = [], R = rng(4711); let y = 0;
  const weich = t => .5 - Math.cos(t * Math.PI) / 2, add = (n, k, h, e) => { const y0 = y, n3 = n / 3; for (let i = 0; i < n; i++) { const a = i < n3 ? (i / n3) ** 2 : i < 2 * n3 ? 1 : weich((n - i) / n3); y = y0 + h * weich((i + 1) / n); S.push({ k: k * a, y0: S.length ? S[S.length - 1].y1 : 0, y1: y, e, o: [] }); } };
  let wahl = 0, tipp = 0; const O = (z, k, x, m) => obj.push({ k, z: z * LEN, x, h: 0, ...m });
  ETAPPEN.forEach((E, e) => {
    const s0 = S.length, n = E.plan.length * TAKT + 40; grenzen.push(s0); for (let i = 0; S.length < s0 + n; i++) { const [l, k, h] = E.weg[i % E.weg.length]; add(Math.min(l, s0 + n - S.length), k, h, e); }
    for (const [a, b] of E.tunnel || []) for (let i = a; i < b; i++) S[s0 + i].t = i === a ? 2 : 1;
    let lx = 0; const bits = (z, m, x0, x1, h = 0, bogen = 0, d = 6) => { m = Math.ceil(m / 2); d *= 2; for (let i = 0; i < m; i++) { const u = m > 1 ? i / (m - 1) : 0; O(z + i * d, 'bit', mische(x0, x1, weich(u)), { h: h + Math.sin(u * Math.PI) * bogen, b: i % 2 }); } lx = x1; }, neu = () => { let x; do x = -.65 + R() * 1.3; while (Math.abs(x - lx) < .35 || Math.abs(x - lx) > .95); return x; };
    [...E.plan].forEach((p, i) => {
      const z = s0 + 30 + i * TAKT, x = neu();
      if (p === 'f') { O(z + 40, 'flagge', -.48, { paar: z, s: 0 }); O(z + 40, 'flagge', .48, { paar: z, s: 1 }); lx = 0; }
      if (p === 'c') bits(z + 8, 10, lx, x);
      if (p === 'k') { const q = R() < .5 ? -1 : 1; O(z + 12, 'keks', q * .42); O(z + 68, 'keks', -q * .3); if (e > 0) O(z + 68, 'keks', -q * .82); bits(z + 4, 4, -q * .45, -q * .45); bits(z + 58, 4, q * .45, q * .45); }
      if (p === 'z') { const q = R() < .5 ? -1 : 1; O(z + 44, 'schranke', q * .32); bits(z + 32, 5, q * .3, q * .3, 90, 620, 6); O(z + 70, 'kegel', -q * .5); }
      if (p === 'r') { O(z + 14, 'rampe', x * .6); for (let i = 0; i < 5; i++) { const u = (5 + i * 12) / 60; O(z + 19 + i * 12, 'bit', x * .6, { h: 130 + 7600 * u * (1 - u), b: i % 2 }); } lx = x * .6; O(z + 66, 'keks', x * .6 + (x < 0 ? .75 : -.75)); }
      if (p === 'b') { O(z + 26, 'stamm', 0); bits(z + 28, 6, x, x, 90, 560, 5); }
      if (p === 'l') { O(z + 60, 'laster', x < 0 ? -.45 : .45, { v: 4300 + R() * 900, x0: x < 0 ? -.4 : .4, ph: R() * 6 }); bits(z + 8, 6, lx, x < 0 ? .5 : -.5); }
      if (p === 't') { const q = R() < .5 ? -1 : 1; O(z + 10, 'kipp', q * .5, { q }); bits(z + 20, 9, q * .5, q * .5); O(z + 46, 'kegel', q * .5 - .42); O(z + 46, 'kegel', q * .5 + .42); }
      if (p === 'p') { O(z + 24, 'kleber', -.4); O(z + 58, 'kleber', .4); bits(z + 16, 4, .45, .45); bits(z + 50, 4, -.45, -.45); }
      if (p === 'w') { O(z + 70, 'tor', 0, { w: WAHL[wahl++] }); lx = 0; }
      if (p === 'u') { O(z + 40, 'zeit', x * .8); lx = x * .8; }
      if (p === 'P') { O(z + 46, 'pinguin', x, { i: tipp++ }); bits(z + 10, 5, lx, x); }
      if (p === 'S' || p === 'D') { O(z + 46, 'buchstabe', x, { ch: p, h: 120 }); bits(z + 8, 6, lx, x); }
    });
    // Streckenrand
    for (let i = 14; i < n - 6; i += 5) { if (E.tunnel?.some(([a, b]) => i > a - 14 && i < b + 2)) continue; for (const q of [-1, 1]) if (R() < .62) { const k = E.deko[R() * E.deko.length | 0]; O(s0 + i + R() * 4, k, q * (1.42 + (k === 'fans' ? 0 : R() * (R() < .4 ? 3.4 : 1.1))), { deko: 1, dreh: q }); } }
    const L = Object.keys(PARTNER).concat('finsoz'); for (let i = 0; i < 3; i++) { const z = s0 + 150 + i * 640 + e * 20; if (z < s0 + n - 40 && !S[z].t) O(z, 'tafel', (i + e) % 2 ? 1.75 : -1.75, { deko: 1, logo: L[(e * 3 + i) % L.length] }); }
    for (let i = 0; i < n; i++) if (Math.abs(S[s0 + i].k) > 3 && i % 14 === 0 && !S[s0 + i].t) O(s0 + i, 'pfeil', S[s0 + i].k > 0 ? -1.2 : 1.2, { deko: 1, q: Math.sign(S[s0 + i].k) });
    if (e) O(s0, 'bogen', 0, { t: E.n, nr: e + 1 });
  });
  const ziel = S.length; for (let i = 0; i < 330; i++) add(1, 0, 0, 4); O(19, 'bogen', 0, { t: 'START', nr: 0 }); O(ziel, 'bogen', 0, { t: 'ZIEL', nr: 9 }); for (let i = 6; i < 190; i += 4) for (const q of [-1, 1]) O(ziel - 50 + i, 'fans', q * 1.45, { deko: 1 });
  obj.sort((a, b) => a.z - b.z); return bahn = { S, obj, grenzen, ziel };
}
neueWelt({
  id: 'buggy', kind: 'Im Rennbuggy', name: 'Daten-Rallye', song: 'buggy', theme: 'buggy', par: 165,
  intro: 'Fünf Etappen, ein Buggy! Er gibt von allein Gas, du lenkst. Spring über Schranken und zünde den Turbo.',
  won: 'Heimathafen erreicht! Dave sitzt selbst am Steuer und bestimmt die Route.',
  quest: () => '',
  star: ['Dreimal DATEN gesammelt', st => (st.daten || 0) >= 3],
  make: () => { const b = new Build({}); for (const q of 'SDS') b.letter(50000, 0, q); for (const q of TIPP) b.cage(50000, 0, q); for (let i = 1; i < 5; i++) b.check(50000 + i); b.flat(400).gap(60000); return b.done(100); },
  mod: {
    noGround: 1, noGoo: 1, noFront: 1, unten: 1, rennen: 1, start: { x: 0, y: 500 }, label: G => ['Turbo', 'Sprung'],
    init(G) {
      const B = strecke(), w = G.w, T = w.bg = { S: B.S.map(s => ({ ...s, o: [] })), grenzen: B.grenzen, ziel: B.ziel, obj: B.obj.map(o => ({ ...o })), last: [], wort: 0, turbo: 1, tank: 0, e: 0, alt: 0, um: 1, z: 0, x: 0, v: 0, hof: 0, hund: 0, funk: [] };
      for (const o of T.obj) { if (o.k === 'laster') { o.z0 = o.z; T.last.push(o); } else T.S[Math.max(0, Math.min(T.S.length - 1, o.z / LEN | 0))].o.push(o); }
      T.zahl = T.obj.filter(o => o.k === 'bit').length; G.st.max = T.zahl; let i = 0; for (const o of T.obj) if (o.k === 'buchstabe') o.i = i++;
      for (let e = 0; e < 5; e++) kulisse(e); for (const k in MALE) if (!MALE[k].frei) bild3(k);
    },
    spawn(G, i) {
      const T = G.w.bg, P = G.P; T.e = i + 1; T.alt = T.e; T.um = 1; T.z = i < 0 ? VORN + 200 : T.grenzen[i + 1] * LEN + 300; T.x = 0; T.v = i < 0 ? 0 : 3000; T.lenk = 0; T.py = hoehe(T, T.z); T.vy = 0; T.luft = 0; T.camY = T.py; T.zeit = frist(G, T.e) + (i < 0 ? 4 : 2); T.feuer = 0; T.kleb = 0; T.kipp = 0; T.kippA = 0; T.crash = 0; T.stand = 0; T.nick = 0; T.lr = 0; T.hoer = 0; T.uhr = 99; T.turbo = Math.max(1, T.turbo); T.frage = null;
      for (const o of T.obj) if (o.z > T.z - 400 && o.weg && !['bit', 'buchstabe', 'pinguin'].includes(o.k)) o.weg = 0; for (const o of T.last) { o.z = o.z0; o.weg = 0; } P.inv = 1; lage(G);
    },
    cam(G) { G.cam.x = G.cam.y = 0; },
    check: (G, k) => G.w.bg.e > G.w.checks.indexOf(k),
    step, after, sky, back, figur, front, hud
  }
});

// ---------- Fahren ----------
const hoehe = (T, z) => { const i = Math.max(0, Math.min(T.S.length - 1, z / LEN | 0)), s = T.S[i]; return mische(s.y0, s.y1, z / LEN - i); };
function lage(G) { // Blick und Maßstab: u = Bildpunkte je Längeneinheit auf Höhe des Buggys
  const { VW, VH, P } = G, T = G.w.bg, hoch = VH > VW; T.u = Math.min(VH * .43 / 1000, VW * (hoch ? .44 : .5) / BREIT); T.hor = VH * (hoch ? .36 : .4); T.camH = Math.min(VH * (hoch ? .34 : .43) / T.u, 2100); T.F = T.u * VORN;
  T.camX = T.x * BREIT * .8; T.bx = VW / 2 + (T.x * BREIT - T.camX) * T.u; T.by = T.hor + (T.camY + T.camH - T.py) * T.u; P.x = T.bx; P.y = T.by; P.vx = P.vy = 0; P.ground = true;
}
const frist = (G, e) => ETAPPEN[e].zeit + (G.P.max > 3 ? 8 : 0); // leichter Modus: mehr Zeit
const hart = { keks: 330, kegel: 130, schranke: 620, laster: 520 };
function treffer(G, o, was) { // Zusammenstoß
  const T = G.w.bg, P = G.P; if (P.inv > 0) return; T.v = Math.min(T.v, 2600); T.crash = .001; T.dreh = o.x > T.x ? -1 : 1; T.x += T.dreh * .12; T.feuer = 0; T.kipp = 0; if (!T.luft) { T.vy = 2600; T.luft = .001; } G.word(T.bx, T.by - 190, was, '#ff8a1f'); G.burst(T.bx, T.by - 60, 18, ['#fff', '#ffcb2e', '#ff8a1f'], 420); G.fx('boom'); G.hurt(T.bx);
}
function zuende(G, was) { const T = G.w.bg; if (G.P.dead) return; G.P.inv = 0; T.feuer = 0; G.toast(was, 3000); G.die(); }
function step(G, dt) {
  const { P, w, inp, press, st } = G, T = w.bg, calm = G.calm; if (P.won) { T.v = G.appr(T.v, 0, 7000 * dt); T.z += T.v * dt; T.x = G.appr(T.x, 0, dt * .6); T.lenk = G.appr(T.lenk, 0, dt * 4); T.py = hoehe(T, T.z); T.camY += (T.py - T.camY) * Math.min(1, dt * 9); T.luft = 0; lage(G); return; }
  const s = T.S[T.z / LEN | 0], E = ETAPPEN[s.e], sp = T.v / VMAX, neben = Math.abs(T.x) > 1.06 && !T.luft, t = st.t;
  // Uhr
  T.zeit -= dt; const u = Math.ceil(T.zeit); if (u !== T.uhr) { T.uhr = u; if (u <= 5 && u > 0) G.tone(u > 2 ? 700 : 950, .07, 'square', .07); } if (T.zeit <= 0) { T.zeit = 0; return zuende(G, 'Die Zeit ist um! Mit Turbo, Flaggen und richtigen Toren gewinnst du Sekunden.'); }
  if (!T.tipp && t > 4) { T.tipp = 1; G.toast(G.touch ? 'Joystick: lenken, runter bremst. Rechts: Sprung und Turbo.' : 'Pfeiltasten: lenken und bremsen. Leertaste: springen. X: Turbo.', 3400); } else if (T.tipp === 1 && t > 7.8) { T.tipp = 2; G.toast('Fahr durch die Flaggen in der richtigen Reihenfolge: D, A, T, E, N!', 3400); }
  // Turbo und Sprung
  if (press.hit && T.turbo > 0 && T.feuer <= .2) { T.turbo--; T.feuer = 2.4; G.word(T.bx, T.by - 200, 'TURBO!', '#ffcb2e'); G.fx('spring'); G.tone(90, .8, 'sawtooth', .14, 420); G.quake(5); }
  T.feuer = Math.max(0, T.feuer - dt); T.kleb = Math.max(0, T.kleb - dt); if (T.crash) { T.crash += dt; if (T.crash > .7) T.crash = 0; }
  T.puffer = press.jump ? .16 : Math.max(0, (T.puffer || 0) - dt); if (T.puffer > 0 && !T.luft) { T.puffer = 0; T.vy = HUPF + Math.max(0, (s.y1 - s.y0) / LEN * T.v * .5); T.luft = .001; T.kipp = 0; G.fx('jump'); G.dust(T.bx - 60, T.by, 5); G.dust(T.bx + 60, T.by, 5); }
  // Tempo
  let ziel = T.feuer > 0 ? VTURBO : VMAX; if (neben) ziel *= T.feuer > 0 ? .62 : .46; if (T.kleb > 0) ziel = Math.min(ziel, 4600); if (inp.down) ziel = Math.min(ziel, 3800);
  T.v = T.v < ziel ? Math.min(ziel, T.v + (T.feuer > 0 ? 13000 : 5200 * (1.25 - sp * .75)) * dt) : Math.max(ziel, T.v - (inp.down || T.kleb > 0 ? 15000 : neben ? 11000 : 5500) * dt);
  // Lenken: auf Schnee rutscht der Buggy nach
  T.lenk = G.appr(T.lenk, inp.x, dt * (inp.x * T.lenk < 0 ? 11 : inp.x ? 6.5 : 7.5)); const griff = E.glatt && !T.luft ? 3.4 : 13; T.quer = (T.quer || 0) + (T.lenk * 1.95 * Math.min(1, sp * 1.7) * (T.luft ? .75 : 1) - (T.quer || 0)) * Math.min(1, dt * griff); T.x += T.quer * dt - s.k * sp * sp * .125 * dt * (T.luft ? .5 : 1); T.x = G.clamp(T.x, s.t ? -.93 : -2.1, s.t ? .93 : 2.1);
  // Vorwärts und Höhe
  const z0 = T.z; T.z += T.v * dt; const g = hoehe(T, T.z), dg = (g - hoehe(T, z0)) / dt; T.vy -= FALL * dt; T.py += T.vy * dt;
  if (T.py <= g) { if (T.luft > .25) { const hart2 = Math.min(1, T.luft); T.nick = -hart2; G.dust(T.bx - 70, T.by, 6); G.dust(T.bx + 70, T.by, 6); G.quake(4 * hart2); G.tone(90, .12, 'sine', .25, 45); if (T.luft > .85) { const p = Math.round(T.luft * 4) * 5; G.plus(T.bx, T.by - 230, p); G.word(T.bx, T.by - 180, T.luft > 1.3 ? 'RIESENSATZ!' : 'ABFLUG!', '#8be04e'); } } T.py = g; T.vy = dg; T.luft = 0; } else if (T.luft || T.py > g + 40) T.luft = (T.luft || 0) + dt;
  T.nick += (0 - T.nick) * Math.min(1, dt * 7);
  // Kippen auf zwei Räder
  if (T.kipp > 0) { T.kipp -= dt; T.kp = (T.kp || 0) + dt; if (T.kp > .4) { T.kp = 0; G.plus(T.bx + T.kq * 60, T.by - 190, 5); } } T.kippA += ((T.kipp > 0 ? T.kq * .5 : 0) - T.kippA) * Math.min(1, dt * 8);
  // Laster fahren mit
  for (const o of T.last) if (!o.weg && o.z < T.z + SICHT * LEN && o.z > T.z - 3000) { o.z += o.v * dt; o.x = o.x0 + Math.sin(t * .9 + o.ph) * .28; }
  lage(G); sammeln(G, z0); if (P.dead) return;
  // Neue Etappe oder Ziel
  if (T.e < 4 && T.z > T.grenzen[T.e + 1] * LEN) { T.e++; const rest = Math.round(T.zeit); T.zeit = Math.min(T.zeit, 12) + frist(G, T.e); T.uhr = 99; G.fx('free'); if (rest > 0) G.plus(T.bx, T.by - 250, rest); T.schild = 2.6; if (T.turbo < 3) T.turbo++; G.hud(); }
  if (T.schild > 0) T.schild -= dt; if (T.z > T.ziel * LEN) { G.plus(T.bx, T.by - 250, Math.round(T.zeit) * 5); T.feuer = 0; G.win(); }
  // Motor: leise, tiefer Puls statt Dauerton
  T.hoer -= dt; if (T.hoer <= 0 && !T.luft) { T.hoer = .085; G.tone(46 + sp * 44 + (T.feuer > 0 ? 22 : 0), .08, 'triangle', .07, 40 + sp * 38); } if (neben && T.v > 3000) { if (Math.random() < .25) G.dust(T.bx + (Math.random() - .5) * 170, T.by, 1); if (!calm) T.rumpel = Math.random(); } else T.rumpel = 0;
  if (Math.abs(T.quer) > 1.3 && sp > .8 && !T.luft && Math.random() < .12) G.dust(T.bx - Math.sign(T.quer) * 90, T.by, 1);
}
function sammeln(G, z0) {
  const { w, st, P } = G, T = w.bg, z1 = T.z, h = T.py - hoehe(T, T.z), wo = (o, x) => [T.bx + (o.x - T.x) * BREIT * T.u, T.by - 110];
  for (let i = Math.max(0, (z0 / LEN | 0) - 1), n = Math.min(T.S.length - 1, (z1 / LEN | 0) + 1); i <= n; i++) for (const o of T.S[i].o) {
    if (o.weg || o.deko || o.z <= z0 || o.z > z1) continue; const dx = Math.abs(o.x - T.x) * BREIT, [ox, oy] = wo(o);
    if (o.k === 'bit') { if (dx < 430 && Math.abs(h - o.h) < (o.h ? 620 : 320)) { o.weg = 1; st.bits++; st.own = (st.own || 0) + 1; G.fx('coin'); T.tank++; if (T.tank >= 14) { T.tank = 0; if (T.turbo < 3) { T.turbo++; G.word(T.bx, T.by - 210, 'TURBO VOLL!', '#ffcb2e'); G.fx('check'); } } document.getElementById('bits').textContent = st.bits; } }
    else if (o.k === 'flagge') { if (dx < 470 && h < 900) { o.weg = 1; if (o.ch === WORT[T.wort]) { T.wort++; G.fx('letter'); G.word(ox, oy - 40, o.ch + '!', WCOL[T.wort - 1]); G.plus(ox, oy - 100, 10); G.burst(ox, oy, 12, [WCOL[T.wort - 1], '#fff'], 320); if (T.wort === 5) { T.wort = 0; st.daten = (st.daten || 0) + 1; T.zeit += 5; if (T.turbo < 3) T.turbo++; T.jubel = 1.8; G.fx('free'); G.plus(T.bx, T.by - 270, 100); G.word(T.bx, T.by - 210, '+5 SEKUNDEN!', '#8be04e'); G.burst(T.bx, T.by - 120, 30, WCOL, 520); } } else { G.tone(200, .2, 'sawtooth', .1, 120); G.word(ox, oy - 40, 'FALSCH!', '#ff4d94'); } } }
    else if (o.k === 'keks' || o.k === 'schranke' || o.k === 'kegel') {
      if (dx > hart[o.k] + 210 * (T.kipp > 0 ? .5 : 1) || h > (o.k === 'keks' ? 520 : 330)) { if (o.k === 'schranke' && dx < 900 && h > 330) { G.plus(T.bx, T.by - 220, 10); G.word(T.bx, T.by - 170, 'DRÜBER!', '#8be04e'); } continue; }
      if (o.k === 'kegel' || T.feuer > 0) { o.weg = 1; T.funk.push({ o, t: 0, x: ox, y: oy + 60, vx: (o.x - T.x) * 900 + (Math.random() - .5) * 300 }); G.fx('hit'); G.quake(o.k === 'kegel' ? 2 : 7); if (o.k === 'kegel') T.v *= .93; else { G.word(ox, oy - 60, 'ZERBRÖSELT!', '#8be04e'); G.plus(ox, oy - 120, 20); G.burst(ox, oy, 22, ['#d9964a', '#5a2c14', '#ffe6b0'], 520); } } else { o.weg = 1; G.burst(ox, oy, 16, o.k === 'keks' ? ['#d9964a', '#5a2c14', '#ffe6b0'] : ['#e5322d', '#fff'], 420); treffer(G, o, o.k === 'keks' ? 'KRÜMEL!' : 'RUMMS!'); }
    }
    else if (o.k === 'rampe') { if (dx < 620 && h < 200) { T.vy = 7300; T.luft = .001; T.py += 60; T.kipp = 0; G.fx('spring'); G.word(T.bx, T.by - 190, 'ABFLUG!', '#ffcb2e'); } }
    else if (o.k === 'stamm') { if (h < 130 && Math.abs(T.x) < 1.15) { T.vy = Math.max(T.vy, 4700); T.luft = .001; T.py += 40; G.fx('jump'); G.word(T.bx, T.by - 190, 'HOPPLA!', '#ffcb2e'); } }
    else if (o.k === 'kipp') { if (dx < 520 && h < 150) { T.kipp = 1.7; T.kq = o.q; T.kp = 0; G.fx('glide'); G.word(T.bx, T.by - 220, 'ZWEI RÄDER!', '#8be04e'); } }
    else if (o.k === 'kleber') { if (dx < 560 && h < 120 && T.feuer <= 0) { T.kleb = .75; G.tone(180, .3, 'sine', .2, 70); G.word(T.bx, T.by - 190, 'KLEBRIG!', '#ff4d94'); G.burst(T.bx, T.by, 10, ['#c79af0', '#7a3fc0'], 260); } }
    else if (o.k === 'zeit') { if (dx < 700 && h < 1300) { T.zeit += 5; T.uhr = 99; G.fx('check'); G.word(T.bx, T.by - 200, '+5 SEKUNDEN!', '#8be04e'); } }
    else if (o.k === 'tor') { const s = T.x < 0 ? -1 : 1, gut = s === o.w.ok; T.antwort = { t: 0, gut, s }; if (gut) { T.zeit += 5; T.uhr = 99; T.feuer = Math.max(T.feuer, 2); st.tore = (st.tore || 0) + 1; G.fx('free'); G.plus(T.bx, T.by - 260, 50); G.word(T.bx, T.by - 200, 'FREIE FAHRT!', '#8be04e'); G.toast('Richtig! ' + o.w.ja + ' +5 Sekunden', 4200); } else { T.kleb = 1; G.fx('hurt'); G.word(T.bx, T.by - 200, 'SACKGASSE!', '#ff4d94'); G.toast(o.w.nein, 4200); } }
    else if (o.k === 'pinguin') { if (dx < 560 && h < 900) { o.weg = 1; const g = w.cages[o.i], y = P.y; if (g && g.open === undefined) { g.x = ox; g.y = oy + 60; G.openCage(g); g.x = 50000; } } }
    else if (o.k === 'buchstabe') { if (dx < 520 && h < 900) { o.weg = 1; w.letters[o.i].got = 1; st.sds[o.i] = o.ch; G.fx('letter'); G.word(ox, oy - 30, o.ch + '!'); G.burst(ox, oy, 20, ['#ff4d94', '#ffcb2e', '#fff'], 340); G.hud(); } }
  }
  for (const o of T.last) if (!o.weg && Math.abs(o.z - T.z) < 260 && Math.abs(o.x - T.x) * BREIT < hart.laster + (T.kipp > 0 ? 100 : 200) && h < 900) { if (P.inv <= 0) { o.z += 900; treffer(G, o, 'BUMMS!'); } }
  // Flaggen beschriften, sobald sie in Sicht kommen: eine Seite passt, die andere nicht
  for (let i = z1 / LEN + 40 | 0, n = Math.min(T.S.length - 1, i + SICHT - 20); i <= n; i++) for (const o of T.S[i].o) if (o.k === 'flagge' && !o.weg && o.fuer !== T.wort) { const gut = (Math.sin(o.paar * 12.9) > 0 ? 1 : 0) === o.s; o.fuer = T.wort; o.ch = gut ? WORT[T.wort] : WORT[(T.wort + 2 + (o.paar % 3)) % 5]; if (!gut && o.ch === WORT[T.wort]) o.ch = WORT[(T.wort + 1) % 5]; }
  // Frage zum nächsten Tor ankündigen
  T.frage = null; for (const o of T.tore ||= T.obj.filter(q => q.k === 'tor')) if (o.z > T.z && o.z < T.z + 290 * LEN) { T.frage = o; break; }
}
function after(G, dt) {
  const T = G.w.bg; if (!T || !T.F) return; const s = T.S[Math.min(T.S.length - 1, T.z / LEN | 0)]; if (!G.P.dead) T.camY += (T.py - (T.luft ? (T.py - hoehe(T, T.z)) * .45 : 0) - T.camY) * Math.min(1, dt * 11);
  T.weit = (T.weit || 0) + s.k * T.v * dt * .000034 * 60; if (s.e !== T.alt && T.um >= 1) { T.vor = T.alt; T.alt = s.e; T.um = 0; } T.um = Math.min(1, T.um + dt * .9); if (T.jubel > 0) T.jubel -= dt; if (T.antwort) { T.antwort.t += dt; if (T.antwort.t > 1) T.antwort = null; }
  for (const f of T.funk) { f.t += dt; f.x += f.vx * dt; f.y -= (900 - f.t * 2600) * dt; } T.funk = T.funk.filter(f => f.t < .9); if (!G.P.dead) lage(G);
}

// ---------- Bilder: einmal malen, dann nur noch skalieren ----------
const BILD = {}, vorrat = (k, W, H, f) => { if (BILD[k]) return BILD[k]; const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'); c.lineJoin = c.lineCap = 'round'; f(c, W, H); return BILD[k] = cv; };
const form = (c, fill, lw, ...p) => { c.beginPath(); p.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.closePath(); inkPath(c, fill, lw); }, kiste = (c, x, y, w, h, r, fill, lw = 5) => { c.beginPath(); c.roundRect(x, y, w, h, r); inkPath(c, fill, lw); }, rund = (c, x, y, a, b, fill, lw = 5) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); if (lw) inkPath(c, fill, lw); else { c.fillStyle = fill; c.fill(); } };
const pinguin = (c, x, y, s, arm = 0) => { c.save(); c.translate(x, y); c.scale(s, s); for (const q of [-1, 1]) { c.save(); c.translate(q * 25, -52); c.rotate(q * (arm ? -2.4 : -.35)); rund(c, 0, 16, 9, 24, '#26262e', 4); c.restore(); } rund(c, 0, -42, 30, 42, '#26262e'); rund(c, 0, -34, 20, 31, '#fff', 0); rund(c, -13, -2, 13, 6, '#ff9d2e', 4); rund(c, 13, -2, 13, 6, '#ff9d2e', 4); for (const q of [-9, 9]) { rund(c, q, -66, 7, 8, '#fff', 0); rund(c, q + 1, -65, 3, 4, INK, 0); } form(c, '#ff9d2e', 3, [-8, -56], [8, -56], [0, -46]); c.restore(); };
const zweige = (c, f, schnee) => { kiste(c, 112, 330, 32, 66, 4, '#7a4a2a'); [[250, 120, 340], [180, 98, 262], [108, 74, 186], [44, 48, 112]].forEach(([y0, b, y1]) => { form(c, f, 6, [128, y0 - 40], [128 + b, y1], [128, y1 + 14], [128 - b, y1]); if (schnee) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(128, y0 - 36); c.lineTo(128 + b * .62, y0 + (y1 - y0) * .5); c.quadraticCurveTo(128 + b * .3, y0 + (y1 - y0) * .28, 132, y0 + (y1 - y0) * .58); c.quadraticCurveTo(128 - b * .3, y0 + (y1 - y0) * .3, 128 - b * .56, y0 + (y1 - y0) * .46); c.closePath(); c.fill(); } }); };
const MALE = { // Breite in der Welt, Bildgröße, Malerei
  keks: [820, 256, 240, c => { rund(c, 128, 132, 112, 98, '#d9964a', 8); c.save(); c.beginPath(); c.ellipse(128, 132, 108, 94, 0, 0, 7); c.clip(); c.fillStyle = 'rgba(90,40,10,.28)'; c.beginPath(); c.ellipse(90, 200, 150, 70, .2, 0, 7); c.fill(); c.fillStyle = 'rgba(255,240,190,.4)'; c.beginPath(); c.ellipse(160, 66, 66, 26, .3, 0, 7); c.fill(); c.restore(); for (const [x, y, r] of [[66, 100, 13], [186, 176, 14], [128, 60, 11], [204, 108, 11], [84, 184, 12], [138, 206, 10]]) rund(c, x, y, r, r * .85, '#5a2c14', 4); for (const x of [98, 158]) { rund(c, x, 122, 19, 23, '#fff', 5); rund(c, x + 1, 127, 8, 11, INK, 0); } c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(72, 88); c.lineTo(114, 104); c.moveTo(184, 88); c.lineTo(142, 104); c.moveTo(98, 168); c.quadraticCurveTo(128, 150, 158, 168); c.stroke(); }],
  kegel: [330, 96, 112, c => { kiste(c, 8, 92, 80, 15, 5, '#d24600', 5); form(c, '#ff7a1f', 5, [40, 8], [56, 8], [76, 92], [20, 92]); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(34, 36); c.lineTo(62, 36); c.lineTo(68, 60); c.lineTo(28, 60); c.fill(); }],
  schranke: [1420, 400, 150, c => { for (const x of [40, 330]) kiste(c, x, 40, 28, 106, 4, '#5b5563'); kiste(c, 8, 18, 384, 66, 10, '#fff', 7); c.save(); c.beginPath(); c.roundRect(12, 22, 376, 58, 8); c.clip(); c.fillStyle = '#e5322d'; for (let x = -40; x < 400; x += 82) { c.beginPath(); c.moveTo(x, 84); c.lineTo(x + 40, 84); c.lineTo(x + 84, 18); c.lineTo(x + 44, 18); c.fill(); } c.restore(); kiste(c, 110, 28, 180, 46, 8, '#26262e', 4); txt(c, 'BEZAHL MICH', 200, 60, 27, '#ffcb2e', null); for (const x of [54, 344]) rund(c, x, 14, 11, 11, '#ffcb2e', 5); }],
  rampe: [1300, 400, 130, c => { form(c, '#8a5426', 7, [10, 124], [40, 26], [360, 26], [390, 124]); form(c, '#e0a052', 6, [40, 26], [360, 26], [376, 80], [24, 80]); c.fillStyle = '#ffcb2e'; for (const x of [110, 200, 290]) { c.beginPath(); c.moveTo(x - 30, 72); c.lineTo(x, 36); c.lineTo(x + 30, 72); c.lineTo(x + 14, 72); c.lineTo(x, 54); c.lineTo(x - 14, 72); c.fill(); } c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); for (const x of [90, 170, 250, 330]) { c.moveTo(x, 84); c.lineTo(x, 122); } c.stroke(); }],
  stamm: [3500, 640, 78, c => { kiste(c, 8, 12, 624, 58, 28, '#a0632f', 7); c.fillStyle = 'rgba(255,220,160,.35)'; c.fillRect(40, 20, 560, 10); c.strokeStyle = '#6e3f1a'; c.lineWidth = 4; c.beginPath(); for (const [x, l] of [[70, 90], [230, 130], [420, 70], [510, 60]]) { c.moveTo(x, 44); c.lineTo(x + l, 44); c.moveTo(x + 30, 56); c.lineTo(x + l + 24, 56); } c.stroke(); for (const x of [30, 610]) rund(c, x, 41, 17, 25, '#f0c58a', 5); }],
  kipp: [560, 160, 80, c => { form(c, '#8d8a97', 6, [8, 74], [34, 34], [70, 12], [120, 22], [152, 74]); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(40, 40); c.lineTo(72, 20); c.lineTo(104, 26); c.lineTo(66, 44); c.fill(); }],
  kleber: [1200, 320, 84, c => { rund(c, 160, 44, 150, 34, '#a45bd8', 6); rund(c, 48, 60, 30, 13, '#a45bd8', 5); rund(c, 160, 42, 138, 26, '#b979ea', 0); rund(c, 110, 32, 54, 8, 'rgba(255,255,255,.5)', 0); txt(c, 'AGB', 178, 58, 34, '#fff', '#5a2a8a'); }],
  laster: [1250, 300, 330, c => { for (const x of [38, 206]) kiste(c, x, 272, 56, 54, 10, '#26262e', 6); kiste(c, 14, 14, 272, 262, 14, '#3b4a9e', 8); kiste(c, 32, 32, 236, 176, 8, '#5b6fd0', 5); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(150, 32); c.lineTo(150, 208); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); for (const [x, y, r] of [[106, 104, 30], [148, 84, 40], [194, 104, 30], [150, 112, 32]]) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } c.fill(); rund(c, 134, 98, 7, 9, INK, 0); rund(c, 166, 98, 7, 9, INK, 0); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(118, 82); c.lineTo(140, 90); c.moveTo(182, 82); c.lineTo(160, 90); c.moveTo(136, 122); c.quadraticCurveTo(150, 112, 164, 122); c.stroke(); txt(c, 'MEGA-CLOUD', 150, 186, 33, '#ffcb2e'); for (const x of [36, 228]) kiste(c, x, 226, 36, 22, 5, '#ff4d6a', 4); kiste(c, 96, 220, 108, 34, 5, '#fff', 4); txt(c, 'ABO 24/7', 150, 244, 21, INK, null); }],
  zeit: [820, 200, 200, c => { const g = c.createRadialGradient(100, 100, 50, 100, 100, 98); g.addColorStop(0, 'rgba(139,224,78,.9)'); g.addColorStop(1, 'rgba(139,224,78,0)'); c.fillStyle = g; c.fillRect(0, 0, 200, 200); rund(c, 100, 104, 66, 66, '#fff', 9); kiste(c, 86, 16, 28, 24, 5, '#ffcb2e', 6); c.strokeStyle = '#8be04e'; c.lineWidth = 7; c.beginPath(); c.arc(100, 104, 55, 0, 7); c.stroke(); txt(c, '+5', 98, 122, 54, '#2f8f2a', null); }],
  pinguin: [700, 220, 260, c => { kiste(c, 140, 40, 10, 214, 3, '#a5672f', 4); kiste(c, 96, 14, 112, 62, 8, '#fff', 6); txt(c, 'TIPP', 152, 56, 34, '#d24600', null); c.save(); pinguin(c, 78, 252, 1.75, 1); c.restore(); }],
  palme: [1900, 300, 420, c => { c.strokeStyle = INK; c.lineWidth = 34; c.beginPath(); c.moveTo(140, 414); c.quadraticCurveTo(120, 240, 166, 120); c.stroke(); c.strokeStyle = '#b57a3e'; c.lineWidth = 24; c.stroke(); c.strokeStyle = '#8a5426'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(122 + i * 1.5, 390 - i * 30); c.lineTo(146 + i * 1.5, 384 - i * 30); c.stroke(); } for (const [x, y, k] of [[20, 150, '#1f8f5c'], [280, 160, '#1f8f5c'], [60, 220, '#2aa866'], [262, 226, '#2aa866'], [66, 46, '#35bd70'], [258, 40, '#35bd70'], [170, 8, '#45cf80']]) { c.beginPath(); c.moveTo(166, 116); c.quadraticCurveTo((166 + x) / 2, y - 66, x, y); c.quadraticCurveTo((166 + x) / 2 + 8, y - 14, 166, 116); inkPath(c, k, 5); } for (const [x, y] of [[152, 128], [180, 130], [166, 142]]) rund(c, x, y, 12, 12, '#8a5426', 4); }],
  schirm: [1100, 260, 250, c => { kiste(c, 124, 80, 10, 166, 3, '#fff', 4); for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(130, 14); c.quadraticCurveTo(130 + (i - 3) * 34, 24, 10 + i * 40, 106); c.lineTo(50 + i * 40, 106); c.quadraticCurveTo(130 + (i - 2) * 34, 24, 130, 14); inkPath(c, i % 2 ? '#fff' : '#ff5a5f', 4); } kiste(c, 150, 214, 96, 20, 6, '#4ab8ff', 5); }],
  huette: [1700, 340, 330, c => { kiste(c, 50, 130, 240, 194, 6, '#ffd27a', 7); c.fillStyle = 'rgba(160,90,30,.35)'; for (let y = 156; y < 320; y += 28) c.fillRect(54, y, 232, 4); form(c, '#12a59c', 7, [20, 138], [170, 20], [320, 138]); kiste(c, 76, 178, 188, 68, 6, '#26405e', 6); for (let i = 0; i < 6; i++) kiste(c, 64 + i * 36, 160, 36, 30, 5, i % 2 ? '#fff' : '#ff5a5f', 4); txt(c, 'WLAN-EIS', 170, 290, 40, '#d24600', '#fff'); }],
  busch: [900, 220, 130, c => { c.beginPath(); for (const [x, y, r] of [[56, 84, 42], [110, 60, 52], [166, 84, 42]]) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } c.rect(30, 84, 160, 40); c.strokeStyle = INK; c.lineWidth = 10; c.stroke(); c.fillStyle = '#5fae4c'; c.fill(); rund(c, 92, 48, 24, 12, 'rgba(255,255,255,.28)', 0); }],
  fels: [1500, 280, 240, c => { form(c, '#b8502a', 8, [14, 234], [36, 128], [84, 60], [150, 26], [210, 70], [246, 150], [268, 234]); c.fillStyle = '#e07a44'; c.beginPath(); c.moveTo(42, 130); c.lineTo(88, 66); c.lineTo(148, 34); c.lineTo(128, 118); c.lineTo(70, 150); c.fill(); c.strokeStyle = '#7e3218'; c.lineWidth = 6; c.beginPath(); c.moveTo(150, 40); c.lineTo(136, 122); c.lineTo(168, 176); c.moveTo(200, 90); c.lineTo(206, 160); c.stroke(); }],
  turm: [1700, 280, 460, c => { form(c, '#c25a30', 8, [40, 454], [62, 300], [48, 180], [72, 40], [208, 28], [232, 170], [214, 300], [244, 454]); for (const [y, k] of [[90, '#e88a52'], [180, '#a8461f'], [250, '#e88a52'], [340, '#a8461f']]) { c.fillStyle = k; c.beginPath(); c.moveTo(66, y); c.lineTo(214, y - 8); c.lineTo(212, y + 22); c.lineTo(66, y + 30); c.fill(); } }],
  kaktus: [900, 200, 300, c => { const f = '#3f9c56'; for (const [w, k] of [[62, INK], [50, f]]) { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(100, w > 60 ? 296 : 300); c.lineTo(100, 44); c.stroke(); c.lineWidth = w * .72; c.beginPath(); c.moveTo(100, 190); c.lineTo(38, 184); c.lineTo(36, 120); c.moveTo(100, 160); c.lineTo(162, 154); c.lineTo(164, 90); c.stroke(); } c.strokeStyle = '#8fdc8a'; c.lineWidth = 4; c.beginPath(); for (const x of [90, 110]) { c.moveTo(x, 40); c.lineTo(x, 290); } c.stroke(); rund(c, 100, 16, 13, 11, '#ff4d94', 4); }],
  schaedel: [760, 220, 130, c => { form(c, '#fdf0d8', 6, [60, 50], [10, 14], [70, 28], [150, 28], [210, 14], [160, 50], [142, 118], [78, 118]); rund(c, 90, 64, 12, 14, INK, 0); rund(c, 130, 64, 12, 14, INK, 0); }],
  server: [1700, 300, 480, c => { kiste(c, 24, 14, 252, 460, 12, '#30287a', 8); const R = rng(5); for (let y = 36; y < 450; y += 42) { kiste(c, 44, y, 212, 32, 5, '#1b1450', 3); for (let i = 0; i < 7; i++) if (R() > .3) { c.fillStyle = ['#4af0e0', '#ff4d94', '#8be04e', '#ffcb2e'][R() * 4 | 0]; c.fillRect(56 + i * 27, y + 11, 16, 10); } } }],
  haus: [2000, 320, 540, c => { kiste(c, 20, 60, 280, 476, 6, '#231a5e', 8); kiste(c, 90, 16, 140, 46, 6, '#3b2f8a', 6); const R = rng(9); for (let y = 88; y < 510; y += 46) for (let x = 44; x < 270; x += 50) { c.fillStyle = R() > .45 ? ['#ffe28a', '#ffb3d2', '#9ff2ff'][R() * 3 | 0] : '#35297c'; c.fillRect(x, y, 32, 28); } }],
  neon: [1300, 260, 340, c => { for (const x of [60, 190]) kiste(c, x, 170, 12, 164, 2, '#5b5563', 4); kiste(c, 14, 20, 232, 160, 14, '#150d3a', 8); c.strokeStyle = '#ff4d94'; c.lineWidth = 6; c.shadowColor = '#ff4d94'; c.shadowBlur = 16; c.beginPath(); c.roundRect(28, 34, 204, 132, 8); c.stroke(); c.shadowColor = '#4af0e0'; txt(c, 'OPEN', 130, 92, 52, '#4af0e0', null); txt(c, 'SOURCE', 130, 144, 46, '#ffcb2e', null); }],
  laterne: [900, 180, 420, c => { kiste(c, 40, 60, 14, 354, 3, '#7a72b8', 5); c.strokeStyle = INK; c.lineWidth = 16; c.beginPath(); c.moveTo(46, 62); c.quadraticCurveTo(50, 26, 118, 30); c.stroke(); c.strokeStyle = '#7a72b8'; c.lineWidth = 8; c.stroke(); const g = c.createRadialGradient(130, 44, 6, 130, 44, 48); g.addColorStop(0, '#fffbd0'); g.addColorStop(1, 'rgba(255,240,150,0)'); c.fillStyle = g; c.fillRect(80, 0, 100, 96); rund(c, 130, 40, 20, 11, '#fff6b8', 4); }],
  tanne: [1500, 256, 400, c => zweige(c, '#2f7d5e', 1)],
  schneemann: [900, 200, 270, c => { rund(c, 100, 206, 62, 56, '#fff', 7); rund(c, 100, 122, 46, 42, '#fff', 7); rund(c, 100, 62, 34, 32, '#fff', 7); kiste(c, 70, 6, 60, 34, 4, '#1457b8', 5); kiste(c, 56, 34, 88, 10, 4, '#1457b8', 4); rund(c, 88, 58, 5, 6, INK, 0); rund(c, 112, 58, 5, 6, INK, 0); form(c, '#ff8a1f', 4, [98, 66], [142, 74], [98, 78]); for (const y of [112, 134]) rund(c, 100, y, 5, 5, INK, 0); }],
  eis: [1100, 240, 230, c => { form(c, '#a9dcf5', 7, [16, 224], [44, 96], [80, 140], [122, 16], [160, 120], [196, 70], [226, 224]); c.fillStyle = 'rgba(255,255,255,.65)'; c.beginPath(); c.moveTo(120, 34); c.lineTo(104, 150); c.lineTo(126, 210); c.fill(); }],
  baum: [1600, 300, 400, c => { kiste(c, 130, 230, 40, 166, 6, '#8a5426', 7); c.beginPath(); for (const [x, y, r] of [[84, 170, 66], [216, 170, 66], [150, 96, 84], [150, 190, 70]]) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } c.strokeStyle = INK; c.lineWidth = 14; c.stroke(); c.fillStyle = '#3fae55'; c.fill(); rund(c, 122, 66, 44, 22, 'rgba(255,255,255,.28)', 0); for (const [x, y] of [[80, 180], [210, 150], [150, 130], [180, 220]]) rund(c, x, y, 11, 11, '#ff4d6a', 4); }],
  wind: [1900, 340, 560, c => { form(c, '#fff', 7, [158, 552], [164, 170], [178, 170], [186, 552]); for (const a of [.3, 2.4, 4.5]) { c.save(); c.translate(171, 164); c.rotate(a); c.beginPath(); c.moveTo(-8, 0); c.quadraticCurveTo(-20, -60, 0, -156); c.quadraticCurveTo(14, -60, 8, 0); inkPath(c, '#fff', 6); c.restore(); } rund(c, 171, 164, 15, 15, '#d24600', 5); }],
  haeuschen: [1700, 340, 300, c => { kiste(c, 50, 120, 240, 174, 6, '#fff3d8', 7); form(c, '#e5522d', 7, [20, 130], [170, 20], [320, 130]); kiste(c, 146, 200, 52, 94, 6, '#1457b8', 6); for (const x of [72, 218]) { kiste(c, x, 160, 50, 46, 4, '#9fdcff', 5); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 25, 160); c.lineTo(x + 25, 206); c.stroke(); } }],
  fans: [1250, 340, 210, c => { [[60, '#ff4d94'], [170, '#ffcb2e'], [280, '#4ab8ff']].forEach(([x, k], i) => { pinguin(c, x, 204, 1.5, i % 2 ? 1 : 0); kiste(c, x - 34, 108, 68, 18, 7, k, 4); if (i % 2 === 0) { kiste(c, x + 36, 20, 6, 120, 2, '#fff', 3); form(c, k, 4, [x + 42, 22], [x + 42, 62], [x - 8, 42]); } }); }]
};
const klein = (im, w) => { while (im.width > w * 2.2 && im.width > 24) { if (!im.halb) { const q = document.createElement('canvas'); q.width = im.width >> 1; q.height = im.height >> 1; q.getContext('2d').drawImage(im, 0, 0, q.width, q.height); im.halb = q; } im = im.halb; } return im; }; // verkleinerte Fassungen gegen Flimmern in der Ferne
const bild3 = k => { const [, W, H, f] = MALE[k]; return vorrat(k, W, H, f); };
const FEST = { // Bilder mit wechselndem Inhalt: Weltbreite und fertiges Bild
  flagge: o => [620, vorrat('fl' + o.ch, 160, 250, c => { const i = WORT.indexOf(o.ch); kiste(c, 14, 14, 13, 232, 4, '#fff', 5); c.beginPath(); c.moveTo(27, 22); c.quadraticCurveTo(80, 4, 148, 30); c.lineTo(142, 128); c.quadraticCurveTo(80, 108, 27, 128); c.closePath(); inkPath(c, WCOL[i], 6); txt(c, o.ch, 86, 104, 86, '#fff', INK, 'center', 13); })],
  buchstabe: o => [560, vorrat('bu' + o.ch, 150, 160, c => { const g = c.createRadialGradient(75, 80, 30, 75, 80, 76); g.addColorStop(0, 'rgba(255,230,130,.95)'); g.addColorStop(1, 'rgba(255,230,130,0)'); c.fillStyle = g; c.fillRect(0, 0, 150, 160); kiste(c, 32, 30, 86, 98, 18, '#ff4d94', 7); txt(c, o.ch, 75, 108, 78, '#fff'); })],
  tafel: o => { const im = o.logo === 'finsoz' ? LOGO : PARTNER[o.logo].img, m = c => { for (const x of [70, 270]) kiste(c, x, 150, 18, 146, 3, '#7a6a5a', 5); kiste(c, 10, 12, 340, 150, 14, '#fff', 8); if (im.naturalWidth) logoIn(c, im, 180, 87, 290, 112); }; if (!im.naturalWidth) return [2000, vorrat('ta0', 360, 300, m)]; return [2000, vorrat('ta' + o.logo, 360, 300, m)]; },
  pfeil: o => [760, vorrat('pf' + o.q, 180, 190, c => { for (const x of [36, 132]) kiste(c, x, 100, 12, 86, 2, '#7a6a5a', 4); kiste(c, 8, 10, 164, 104, 10, '#ffcb2e', 7); c.strokeStyle = INK; c.lineWidth = 17; c.lineCap = 'butt'; c.lineJoin = 'miter'; for (const x of [58, 112]) { c.beginPath(); c.moveTo(x - o.q * 16, 30); c.lineTo(x + o.q * 16, 62); c.lineTo(x - o.q * 16, 94); c.stroke(); } })],
  bogen: o => [4300, vorrat('bo' + o.nr, 900, 470, c => { for (const x of [18, 830]) { kiste(c, x, 90, 52, 376, 6, '#fff', 8); for (let y = 130; y < 460; y += 68) { c.fillStyle = o.nr === 9 ? '#1d1026' : '#e5522d'; c.fillRect(x + 4, y, 44, 34); } } kiste(c, 6, 16, 888, 124, 18, o.nr === 9 ? '#fff' : '#002d60', 9); if (o.nr === 9 || !o.nr) for (let i = 0; i < 44; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) { c.fillStyle = o.nr ? '#1d1026' : '#fff'; c.fillRect(12 + i * 20, 104 + j * 15, 20, 15); } if (o.nr && o.nr < 9) { txt(c, 'ETAPPE ' + o.nr, 450, 58, 34, '#ffcb2e', null); txt(c, o.t.toUpperCase(), 450, 118, 62, '#fff', null); } else txt(c, o.t, 450, 92, 78, o.nr ? '#d24600' : '#ffcb2e', o.nr ? '#fff' : INK); })],
  tor: o => [4300, vorrat('to' + WAHL.indexOf(o.w), 1000, 560, c => { for (const x of [14, 474, 934]) kiste(c, x, 120, 52, 436, 6, '#5b5563', 8); [[o.w.l, 20, '#0a63b0'], [o.w.r, 510, '#8a3fc0']].forEach(([s, x, k]) => { kiste(c, x, 14, 470, 186, 18, k, 9); c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.roundRect(x + 14, 28, 442, 158, 10); c.stroke(); const w = s.split(' '), z = ['', '']; let i = 0; c.font = '58px ' + FN; for (const q of w) { if (i === 0 && z[0] && c.measureText(z[0] + q).width > (w.length > 2 ? 230 : 180)) i = 1; z[i] += q + ' '; } if (z[1]) { const px = z.map(q => Math.min(66, 66 * 410 / Math.max(1, (c.font = '66px ' + FN, c.measureText(q).width)))); txt(c, z[0].trim(), x + 235, 96, Math.min(...px), '#fff', null); txt(c, z[1].trim(), x + 235, 164, Math.min(...px), '#fff', null); } else txt(c, z[0].trim(), x + 235, 128, 66, '#fff', null); }); })]
};

// ---------- Kulissen am Horizont ----------
const KW = 1600, KH = 380, KUL = [];
function kulisse(e) {
  if (KUL[e]) return KUL[e]; const E = ETAPPEN[e], mk = (saat, f) => { const cv = document.createElement('canvas'); cv.width = KW; cv.height = KH; const c = cv.getContext('2d'); for (const o of [-KW, 0, KW]) { c.save(); c.translate(o, 0); f(c, rng(saat)); c.restore(); } return cv; };
  const berg = (c, R, n, h0, h1, col, spitz, schnee) => { for (let i = 0; i < n; i++) { const x = (i + R() * .6) * KW / n, h = h0 + R() * (h1 - h0), b = h * (spitz || 1.3); c.fillStyle = G2(c, KH - h, KH, col, mixc(col, E.dunst, .75)); c.beginPath(); c.moveTo(x - b, KH); c.lineTo(x - b * .45, KH - h * .55); c.lineTo(x, KH - h); c.lineTo(x + b * .4, KH - h * .6); c.lineTo(x + b, KH); c.fill(); if (schnee) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, KH - h); c.lineTo(x + b * .26, KH - h * .74); c.lineTo(x + b * .1, KH - h * .78); c.lineTo(x - b * .02, KH - h * .66); c.lineTo(x - b * .14, KH - h * .78); c.lineTo(x - b * .28, KH - h * .72); c.fill(); } } };
  const huegel = (c, R, n, h, col) => { c.fillStyle = col; for (let i = 0; i < n; i++) { const x = (i + R() * .5) * KW / n, r = KW / n * (.7 + R() * .4); c.beginPath(); c.ellipse(x, KH, r, h * (.7 + R() * .5), 0, Math.PI, 0); c.fill(); } };
  const M = [
    [[21, (c, R) => { c.fillStyle = G2(c, KH - 74, KH, '#2b9fd6', '#7fd6ea'); c.fillRect(0, KH - 74, KW + 1, 74); c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 40; i++) c.fillRect(R() * KW, KH - 66 + R() * 60, 20 + R() * 50, 3); for (let i = 0; i < 3; i++) { const x = 200 + i * 520 + R() * 120; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, KH - 150); c.lineTo(x + 46, KH - 78); c.lineTo(x, KH - 78); c.fill(); c.fillStyle = ['#ff5a5f', '#ffcb2e', '#ff8a1f'][i]; c.beginPath(); c.moveTo(x - 6, KH - 134); c.lineTo(x - 36, KH - 78); c.lineTo(x - 6, KH - 78); c.fill(); c.fillStyle = '#7a4a2a'; c.beginPath(); c.moveTo(x - 46, KH - 74); c.lineTo(x + 56, KH - 74); c.lineTo(x + 36, KH - 56); c.lineTo(x - 30, KH - 56); c.fill(); } }], [22, (c, R) => { huegel(c, R, 5, 64, '#7cc48a'); const x = 1180; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - 20, KH - 20); c.lineTo(x - 13, KH - 210); c.lineTo(x + 13, KH - 210); c.lineTo(x + 20, KH - 20); c.fill(); c.fillStyle = '#e5322d'; for (const y of [50, 110, 170]) c.fillRect(x - 18, KH - y - 26, 36, 26); c.fillStyle = '#ffe28a'; c.fillRect(x - 11, KH - 236, 22, 26); c.fillStyle = '#e5322d'; c.beginPath(); c.moveTo(x - 18, KH - 236); c.lineTo(x, KH - 262); c.lineTo(x + 18, KH - 236); c.fill(); }]],
    [[31, (c, R) => berg(c, R, 9, 90, 210, '#d9794a', 1.1)], [32, (c, R) => { for (let i = 0; i < 7; i++) { const x = i * 230 + R() * 80, w = 90 + R() * 110, h = 80 + R() * 130; c.fillStyle = G2(c, KH - h, KH, '#a8421f', '#d8743a'); c.beginPath(); c.moveTo(x - 26, KH); c.lineTo(x, KH - h); c.lineTo(x + w, KH - h + 8); c.lineTo(x + w + 30, KH); c.fill(); c.fillStyle = 'rgba(255,190,120,.35)'; for (let y = 24; y < h; y += 34) c.fillRect(x - 4, KH - h + y, w + 8, 9); } }]],
    [[41, (c, R) => { for (let i = 0; i < 26; i++) { const x = i * 62, w = 46 + R() * 30, h = 90 + R() * 190; c.fillStyle = '#4b2a8c'; c.fillRect(x, KH - h, w, h); c.fillStyle = 'rgba(255,190,240,.5)'; for (let y = KH - h + 12; y < KH - 6; y += 18) for (let q = 6; q < w - 8; q += 13) if (R() > .55) c.fillRect(x + q, y, 6, 8); } }], [42, (c, R) => { for (let i = 0; i < 14; i++) { const x = i * 115 + R() * 30, w = 60 + R() * 40, h = 60 + R() * 150; c.fillStyle = '#20124f'; c.fillRect(x, KH - h, w, h); c.fillStyle = ['#4af0e0', '#ff4d94', '#ffcb2e'][i % 3]; c.fillRect(x, KH - h, w, 5); for (let y = KH - h + 18; y < KH - 8; y += 22) if (R() > .3) c.fillRect(x + 10, y, w * R() * .7 + 6, 5); } }]],
    [[51, (c, R) => berg(c, R, 8, 170, 330, '#7fa6d6', 1.05, 1)], [52, (c, R) => { berg(c, R, 7, 80, 160, '#a8c6e6', 1.5, 1); c.fillStyle = '#5b8f9c'; for (let i = 0; i < 60; i++) { const x = R() * KW, h = 30 + R() * 34; c.beginPath(); c.moveTo(x - 12, KH); c.lineTo(x, KH - h); c.lineTo(x + 12, KH); c.fill(); } }]],
    [[61, (c, R) => { huegel(c, R, 6, 150, '#a9dcb4'); c.fillStyle = '#fff'; }], [62, (c, R) => { huegel(c, R, 7, 84, '#6fc27a'); for (let i = 0; i < 9; i++) { const x = 60 + i * 176 + R() * 50, y = KH - 58 - R() * 24; c.fillStyle = '#fff6e0'; c.fillRect(x, y, 44, 40); c.fillStyle = ['#e5522d', '#d24600', '#1457b8'][i % 3]; c.beginPath(); c.moveTo(x - 8, y + 2); c.lineTo(x + 22, y - 26); c.lineTo(x + 52, y + 2); c.fill(); } c.strokeStyle = '#fff'; c.lineWidth = 5; for (const x of [330, 980]) { c.beginPath(); c.moveTo(x, KH - 60); c.lineTo(x, KH - 200); for (const a of [0, 2.1, 4.2]) { c.moveTo(x, KH - 200); c.lineTo(x + Math.sin(a) * 56, KH - 200 - Math.cos(a) * 56); } c.stroke(); } }]]
  ][e]; return KUL[e] = M.map(([s, f]) => mk(s + 7, f));
}
function sky(G) {
  const { c, VW, VH } = G, T = G.w.bg; lage(G); const H = T.hor, s = VH / 720 * (VH > VW ? .75 : 1);
  const mal1 = (e, a) => { const E = ETAPPEN[e]; c.globalAlpha = a; const g = c.createLinearGradient(0, 0, 0, H + 40); E.sky.forEach((q, i) => g.addColorStop(i * .5, q)); c.fillStyle = g; c.fillRect(0, 0, VW, VH);
    if (E.nacht) { c.fillStyle = '#fff'; for (let i = 0; i < 50; i++) { c.globalAlpha = a * (.4 + .6 * Math.abs(Math.sin(i * 7 + G.t * (G.calm ? 0 : 1.5)))); c.fillRect((i * 197.3) % VW, (i * 83.7) % (H * .8), 3, 3); } c.globalAlpha = a; rund(c, VW * .8, H * .32, 44, 44, '#fff1c4', 0); rund(c, VW * .8 + 18, H * .32 - 10, 38, 38, E.sky[0], 0); } else { const x = VW * [.76, .3, 0, .7, .24][e], y = H * (e === 1 ? .7 : .4), r = e === 1 ? 74 : 50, q = c.createRadialGradient(x, y, r * .6, x, y, r * 3.4); q.addColorStop(0, 'rgba(255,250,210,.75)'); q.addColorStop(1, 'rgba(255,250,210,0)'); c.fillStyle = q; c.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); rund(c, x, y, r, r, '#fffbe0', 0); c.fillStyle = 'rgba(255,255,255,.82)'; for (let i = 0; i < 6; i++) { const X = ((i * 331 - T.weit * .12 + i * i * 40) % (VW + 360) + VW + 360) % (VW + 360) - 180, Y = H * (.12 + (i * .37 % 1) * .45), z = .7 + (i % 3) * .3; c.beginPath(); for (const [p, o, w] of [[-46, 6, 26], [0, -8, 38], [46, 6, 28], [12, 10, 30]]) { c.moveTo(X + (p + w) * z, Y + o * z); c.ellipse(X + p * z, Y + o * z, w * z, w * .66 * z, 0, 0, 7); } c.fill(); } }
    kulisse(e).forEach((im, i) => { const w = KW * s, x = -(((T.weit * (i ? 1 : .55)) % w) + w) % w, y = H + (T.neig || 0) + 6 - KH * s; for (let X = x - 20; X < VW + 20; X += w) c.drawImage(im, X, y, w + 1, KH * s); }); c.globalAlpha = 1; };
  if (T.um < 1 && T.vor !== undefined) mal1(T.vor, 1); mal1(T.alt, T.um);
}

// ---------- Straße ----------
const FARB = {}, farbe = (a, e, f) => { const k = a + e * 32 + f; return FARB[k] ||= mixc(a, ETAPPEN[e].dunst, f / 16); }, PX = new Float64Array(SICHT + 2), PY = new Float64Array(SICHT + 2), PS = new Float64Array(SICHT + 2), KL = new Float64Array(SICHT + 2);
const viereck = (c, x1, y1, w1, x2, y2, w2, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(x1 - w1, y1); c.lineTo(x1 + w1, y1); c.lineTo(x2 + w2, y2); c.lineTo(x2 - w2, y2); c.fill(); };
function back(G) {
  const { c, VW, VH } = G, T = G.w.bg, S = T.S, cz = T.z - VORN, b = Math.max(0, cz / LEN | 0), cy = T.camY + T.camH, mitte = VW / 2, rand = VW + 60; T.b = b;
  // Punkte der Straßenkanten. Die Kurve wird so verschoben, dass die Straße am Buggy gerade steht
  let x = 0, dx = -S[b].k * (cz / LEN - b); const xo = []; for (let n = 0; n <= SICHT + 1; n++) { xo.push(x); x += dx; dx += S[Math.min(S.length - 1, b + n)].k; } const v = (T.z - b * LEN) / LEN, vi = v | 0, x0 = mische(xo[vi], xo[vi + 1], v - vi), st = (xo[vi + 1] - xo[vi]);
  const px = c.getTransform().a || 1; let max = VH + 30; for (let n = 0; n <= SICHT + 1; n++) { const i = Math.min(S.length - 1, b + n), z = Math.max(90, (b + n) * LEN - cz), s = T.F / z; PS[n] = s; PX[n] = mitte + ((xo[n] - x0 - st * (n - v)) - T.camX) * s; PY[n] = Math.round((T.hor + (cy - S[i].y0) * s) * px) / px; }
  T.neig = Math.max(-60, Math.min(60, (PY[SICHT] - T.hor))); const boden = ETAPPEN[S[Math.min(S.length - 1, b + SICHT)].e];
  c.fillStyle = boden.dunst; c.fillRect(-40, T.hor + T.neig, VW + 80, VH);
  for (let n = 0; n < SICHT; n++) {
    KL[n] = max; const s = S[Math.min(S.length - 1, b + n)]; let y1 = PY[n], y2 = PY[n + 1], x1 = PX[n], x2 = PX[n + 1], s1 = PS[n], s2 = PS[n + 1]; if (y2 >= max || y2 >= y1) continue; if (y1 > max) { const t = (y1 - max) / (y1 - y2); y1 = max; x1 = mische(x1, x2, t); s1 = mische(s1, s2, t); }
    const E = ETAPPEN[s.e], i = b + n, f = Math.min(15, (n / SICHT) ** 1.7 * 16 | 0), g = (i >> 3) & 1, k = (i >> 2) & 1, w1 = BREIT * s1, w2 = BREIT * s2;
    c.fillStyle = farbe(E.gras[g], s.e, f); c.fillRect(-40, y2, VW + 80, y1 - y2);
    viereck(c, x1, y1, w1 * 1.1, x2, y2, w2 * 1.1, farbe(E.rand[k], s.e, f)); viereck(c, x1, y1, w1, x2, y2, w2, farbe(E.weg_[g], s.e, f));
    if (n < 110) { if ((i >> 2) % 3 === 0) for (const q of [-.34, .34]) viereck(c, x1 + q * w1, y1, w1 * .014, x2 + q * w2, y2, w2 * .014, farbe(E.strich, s.e, f)); if (n < 70) for (const q of [-.96, .96]) viereck(c, x1 + q * w1, y1, w1 * .011, x2 + q * w2, y2, w2 * .011, farbe(E.strich, s.e, f)); }
    if (i >= T.ziel && i < T.ziel + 6) for (let q = 0; q < 12; q++) if ((q + (i - T.ziel >> 1)) % 2) viereck(c, x1 + (q - 5.5) / 6 * w1, y1, w1 / 12, x2 + (q - 5.5) / 6 * w2, y2, w2 / 12, INK); else viereck(c, x1 + (q - 5.5) / 6 * w1, y1, w1 / 12, x2 + (q - 5.5) / 6 * w2, y2, w2 / 12, '#fff');
    max = y2;
  }
  KL[SICHT] = KL[SICHT + 1] = max; dinge(G, SICHT - 1, T.z);
}
function dinge(G, von, bis, vorn) { // von hinten nach vorn
  const { c, VW, t } = G, T = G.w.bg, S = T.S, b = T.b, last = T.last.filter(o => !o.weg && o.z > b * LEN && o.z < (b + SICHT) * LEN), cz = T.z - VORN;
  for (let n = von; n >= 0; n--) {
    const s = S[b + n]; if (!s) continue; if ((b + n + 1) * LEN <= bis && !vorn) break; if (vorn && (b + n) * LEN > T.z) continue;
    if (s.t && !vorn && n < SICHT - 1) tunnel(G, n, s); if (vorn && s.t) tunnel(G, n, s);
    const L = last.length ? s.o.concat(last.filter(o => (o.z / LEN | 0) === b + n)) : s.o;
    for (let j = L.length - 1; j >= 0; j--) { const o = L[j]; if (o.weg || (vorn ? o.z > T.z : o.z <= T.z)) continue; const z = o.z - cz; if (z < 190) continue; const u = o.z / LEN - b - n, m = T.F / z, x = mische(PX[n] / PS[n], PX[n + 1] / PS[n + 1], u), X = (x - VW / 2 / PS[n] * (1 - u) - VW / 2 / PS[n + 1] * u) * m + VW / 2 + o.x * BREIT * m, Y = T.hor + (T.camY + T.camH - mische(s.y0, s.y1, u)) * m; ding(c, G, o, X, Y, m, KL[n], n); }
  }
}
function ding(c, G, o, X, Y, m, kl, n) {
  const { VW, t } = G; let W, im; if (o.k === 'bit') { im = G.coins[o.b]; W = 560; } else if (FEST[o.k]) { if (o.k === 'flagge' && !o.ch) return; [W, im] = FEST[o.k](o); } else { im = bild3(o.k); W = MALE[o.k][0]; }
  if (!im) return; const w = W * m; im = klein(im, w * (c.getTransform().a || 1)); const h = w * im.height / im.width; if (X + w / 2 < -30 || X - w / 2 > VW + 30 || w < 1.5) return; let y = Y - o.h * m; if (o.k === 'bit') y += w * .2 - Math.abs(Math.sin(t * 3 + o.z * .001)) * 40 * m; if (o.k === 'zeit' || o.k === 'buchstabe') y -= (110 + Math.sin(t * 4) * 50) * m;
  if (o.k === 'laster') y += Math.sin(t * 22) * 8 * m; if (o.k === 'pinguin' || o.k === 'fans') y -= Math.abs(Math.sin(t * 6 + o.z)) * 60 * m * (G.calm ? 0 : 1);
  if (o.h > 60 && o.k === 'bit' && Y < kl) { c.fillStyle = 'rgba(20,5,30,.22)'; c.beginPath(); c.ellipse(X, Y, w * .22, w * .06, 0, 0, 7); c.fill(); } else if (!o.deko && !['kleber', 'bogen', 'tor'].includes(o.k) && Y < kl + 2) { c.fillStyle = 'rgba(20,5,30,.25)'; c.beginPath(); c.ellipse(X, Y, w * .42, w * .07, 0, 0, 7); c.fill(); }
  const a = Math.min(1, (SICHT - n) / 14); if (a < 1) c.globalAlpha = a; const top = y - h; if (y <= kl) c.drawImage(im, X - w / 2, top, w, h); else if (top < kl) { const q = (kl - top) / h; c.drawImage(im, 0, 0, im.width, im.height * q, X - w / 2, top, w, h * q); } if (a < 1) c.globalAlpha = 1;
}
function tunnel(G, n, s) {
  const { c, VW, VH } = G, T = G.w.bg, i = T.b + n, x1 = PX[n], x2 = PX[n + 1], a = PS[n], b = PS[n + 1], y1 = PY[n], y2 = PY[n + 1], w = BREIT * 1.13, H = 2300, k = (i >> 2) & 1, f = Math.min(1, n / 70), hell = (i % 12) < 2, col = mixc(k ? '#2c2168' : '#241a58', '#5a2c86', f * .7), dach = mixc(k ? '#1c1448' : '#180f3e', '#5a2c86', f * .7), q4 = (p, F) => { c.fillStyle = F; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.lineTo(p[4], p[5]); c.lineTo(p[6], p[7]); c.fill(); };
  for (const q of [-1, 1]) { const X1 = x1 + q * w * a, X2 = x2 + q * w * b, r1 = X1 + q * 9000 * a, r2 = X2 + q * 9000 * b; q4([X1, y1 + 1, X2, y2, X2, y2 - H * b, X1, y1 - H * a], col); if (X1 > -40 && X1 < VW + 40 || X2 > -40 && X2 < VW + 40) for (const [h, d, F] of [[620, 70, q < 0 ? '#4af0e0' : '#ff4d94'], [1500, 34, '#ffcb2e']]) q4([X1, y1 - h * a, X2, y2 - h * b, X2, y2 - (h + d) * b, X1, y1 - (h + d) * a], F); }
  q4([x1 - w * a, y1 - H * a, x1 + w * a, y1 - H * a, x2 + w * b, y2 - H * b, x2 - w * b, y2 - H * b], hell ? '#fff6b8' : dach);
  if (s.t === 2) { const X = x1, Y = y1, l = w * a, h = H * a; c.beginPath(); c.rect(X - l - 5200 * a, Y - h - 1500 * a, 2 * l + 10400 * a, h + 1500 * a); c.roundRect(X - l, Y - h, 2 * l, h + 4, [500 * a, 500 * a, 0, 0]); c.fillStyle = '#1b1246'; c.fill('evenodd'); c.strokeStyle = '#4af0e0'; c.lineWidth = Math.max(1.5, 70 * a); c.beginPath(); c.moveTo(X - l, Y); c.lineTo(X - l, Y - h); c.lineTo(X + l, Y - h); c.lineTo(X + l, Y); c.stroke(); if (900 * a > 24) { txt(c, 'GLASFASER-TUNNEL', X, Y - h - 420 * a, 560 * a, '#ffcb2e', INK, 'center', 60 * a); } }
}

// ---------- Buggy ----------
function figur(G) {
  const { c, P, t, dave: d, st } = G, T = G.w.bg, k = T.u / .36, sp = T.v / VMAX; lage3(G, T); const boden = T.hor + (T.camY + T.camH - hoehe(T, T.z)) * T.u, hh = Math.max(0, boden - T.by);
  c.fillStyle = `rgba(20,5,30,${.36 * Math.max(.25, 1 - hh / 400)})`; c.beginPath(); c.ellipse(T.bx, boden + 2, 118 * k * (1 - Math.min(.45, hh / 700)), 15 * k, 0, 0, 7); c.fill();
  c.save(); c.translate(T.bx, T.by + (G.calm ? 0 : Math.sin(t * 38) * sp * 1.1 + (T.rumpel ? (T.rumpel - .5) * 9 : 0)) * k); c.scale(k, k);
  const L = T.lenk || 0, dreh = T.crash ? Math.sin(T.crash / .7 * Math.PI) * .7 * (T.dreh || 1) : 0; if (P.dead) { c.translate(0, -70); c.rotate(P.dead * 7); c.translate(0, 70); } if (T.kippA) { const q = Math.sign(T.kippA); c.translate(-q * 92, 0); c.rotate(-T.kippA); c.translate(q * 92, 0); }
  c.rotate(L * .035 + dreh * .35); const kn = 1 + (T.nick || 0) * .1, nase = T.luft ? -Math.max(-1, Math.min(1, T.vy / 6000)) * 14 : 0; c.transform(1, 0, -L * .05, 1, 0, 0);
  // Vorderräder
  for (const q of [-1, 1]) { c.save(); c.translate(q * 70 + L * 15, -30 + nase * 1.2); c.rotate(L * .12); kiste(c, -14, -28, 28, 50, 9, '#2b2733', 4); c.restore(); }
  c.strokeStyle = INK; c.lineWidth = 12; c.beginPath(); c.moveTo(-90, -34); c.lineTo(90, -34); c.stroke(); c.strokeStyle = '#8d8a97'; c.lineWidth = 6; c.stroke();
  c.save(); c.translate(L * 5, 0); c.scale(1, kn);
  // Front und Lampen, dann Karosserie
  form(c, '#d99a00', 4, [-58, -62 + nase], [58, -62 + nase], [66, -92 + nase * .4], [-66, -92 + nase * .4]);
  // Fahrer von hinten
  const kopf = d.head || 1, da = P.won > .7, arm = d.top === 'jacke' ? d.jacket2 : d.jacket; c.save(); c.translate(L * 7, -104 + Math.sin(t * 19) * sp * 1.2 - (T.luft ? 5 : 0)); c.rotate(L * .09);
  if (!da) { limb(c, -28, 0, -40 + L * 12, -12 - (T.jubel > 0 ? 54 : 0), 6, 14, arm); limb(c, 28, 0, 40 + L * 12, -12, -6, 14, arm); for (const q of [-1, 1]) rund(c, q * 40 + L * 12, -14 - (q < 0 && T.jubel > 0 ? 58 : 0), 8, 8, d.skin, 3);
  c.beginPath(); c.moveTo(-34, 24); c.quadraticCurveTo(-36, -18, -14, -20); c.lineTo(14, -20); c.quadraticCurveTo(36, -18, 34, 24); c.closePath(); inkPath(c, d.jacket, 4); if (d.pattern !== 'uni') { c.fillStyle = d.jacket2; c.fillRect(-32, -4, 64, 8); }
  kiste(c, -9, -32, 18, 16, 4, shade(d.skin, -.12), 3); c.translate(0, -28); c.scale(kopf, kopf); hinterkopf(c, d, L, t, sp); } c.restore();
  // Motorraum
  form(c, '#ffc21f', 5, [-72, -88], [72, -88], [84, -44], [-84, -44]); form(c, '#ffe07a', 0.01, [-68, -84], [68, -84], [71, -76], [-71, -76]);
  kiste(c, -40, -80, 80, 40, 8, '#4a4654', 4); for (let i = 0; i < 4; i++) kiste(c, -33 + i * 17, -75, 11, 22, 3, '#8d8a97', 2.5); for (const q of [-1, 1]) { rund(c, q * 62, -66, 12, 10, inpBremse(G) ? '#ff2b3f' : '#c1272d', 4); rund(c, q * 62 - 3, -69, 4, 3, 'rgba(255,255,255,.7)', 0); }
  // Auspuff und Flamme
  for (const q of [-24, 24]) { if (T.feuer > 0) { const l = 34 + Math.random() * 22; for (const [w, f, F] of [[15, 1, '#ff5a1f'], [10, .72, '#ffcb2e'], [5, .42, '#fff']]) { c.beginPath(); c.moveTo(q - w, -36); c.quadraticCurveTo(q - w, -36 + l * f * .6, q, -36 + l * f); c.quadraticCurveTo(q + w, -36 + l * f * .6, q + w, -36); c.closePath(); c.fillStyle = F; c.fill(); } } rund(c, q, -38, 10, 10, '#b9b4c4', 4); rund(c, q, -38, 5, 5, INK, 0); }
  // Kennzeichen mit Namen
  const nm = (d.name || 'Dave').toUpperCase(); kiste(c, -46, -28, 92, 23, 5, '#fff', 3.5); c.fillStyle = '#1457b8'; c.beginPath(); c.roundRect(-44, -26, 13, 19, 3); c.fill(); c.font = '18px ' + FN; txt(c, nm, 7, -10, Math.min(18, 18 * 66 / Math.max(1, c.measureText(nm).width)), INK, null);
  // Überrollbügel und Heckflügel
  c.lineCap = 'round'; for (const [w, F] of [[13, INK], [7, '#e5522d']]) { c.strokeStyle = F; c.lineWidth = w; c.beginPath(); c.moveTo(-62, -86); c.lineTo(-52, -196); c.quadraticCurveTo(-50, -206, -40, -206); c.lineTo(40, -206); c.quadraticCurveTo(50, -206, 52, -196); c.lineTo(62, -86); c.stroke(); }
  for (const x of [-30, -10, 10, 30]) { rund(c, x, -211, 9, 8, ETAPPEN[T.e].nacht ? '#fffbd0' : '#fff', 3.5); }
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(56, -190); c.lineTo(70, -258); c.stroke(); const wv = Math.sin(t * 14) * 5; c.beginPath(); c.moveTo(70, -258); c.quadraticCurveTo(92, -266 + wv, 114, -254 - wv); c.lineTo(111, -232 - wv); c.quadraticCurveTo(90, -242 + wv, 66, -234); c.closePath(); inkPath(c, '#d24600', 3); txt(c, 'SDS', 89, -241, 16, '#fff', null);
  c.restore();
  // Hinterräder
  for (const q of [-1, 1]) { c.save(); c.translate(q * 98, -40 - (T.luft ? -6 : 0)); kiste(c, -25, -42, 50, 82, 15, '#2b2733', 5); c.save(); c.beginPath(); c.roundRect(-22, -39, 44, 76, 13); c.clip(); c.strokeStyle = '#5b5563'; c.lineWidth = 5; const o = (T.z * .06) % 19; for (let y = -70; y < 50; y += 19) { c.beginPath(); c.moveTo(-24, y + o + 9); c.lineTo(0, y + o); c.lineTo(24, y + o + 9); c.stroke(); } c.restore(); c.restore(); }
  c.restore();
  if (P.won > .7) { const h = Math.min(1, (P.won - .7) * 3); G.figur(T.bx, T.by - 206 * k * h, .95 * k, { st: 'dance' }); }
  for (const f of T.funk) { const [W, im] = [MALE[f.o.k][0], bild3(f.o.k)], w = W * T.u; c.save(); c.translate(f.x, f.y); c.rotate(f.t * 12); c.drawImage(im, -w / 2, -w * im.height / im.width / 2, w, w * im.height / im.width); c.restore(); }
}
const inpBremse = G => G.inp.down || G.w.bg.kleb > 0;
function lage3(G, T) { if (!G.P.dead) lage(G); }
function hinterkopf(c, d, L, t, sp) { // Kopf von hinten, Ursprung am Hals
  const lang = d.hair === 'bob' || d.hair === 'vokuhila' || d.hair === 'vorhang', wv = Math.sin(t * 13) * 2.5 * sp; for (const q of [-1, 1]) rund(c, q * 27, -22, 6, 8, d.skin, 3);
  if (d.hair === 'glatze') { rund(c, 0, -26, 26, 28, d.skin, 4); rund(c, -8, -40, 8, 5, 'rgba(255,255,255,.4)', 0); }
  else {
    c.beginPath(); if (lang) { c.moveTo(-30, 4 + wv); c.quadraticCurveTo(-36, -54, 0, -58); c.quadraticCurveTo(36, -54, 30, 4 - wv); c.quadraticCurveTo(16, 10, 0, 5); c.quadraticCurveTo(-16, 10, -30, 4 + wv); }
    else if (d.hair === 'stachel') { c.moveTo(-26, -8); c.lineTo(-34, -30); c.lineTo(-24, -34); c.lineTo(-28, -56); c.lineTo(-12, -48); c.lineTo(-2, -68); c.lineTo(10, -48); c.lineTo(26, -58); c.lineTo(24, -36); c.lineTo(34, -30); c.lineTo(26, -8); c.quadraticCurveTo(0, 2, -26, -8); }
    else if (d.hair === 'flattop') { c.moveTo(-24, -6); c.lineTo(-30, -62); c.lineTo(30, -62); c.lineTo(24, -6); c.quadraticCurveTo(0, 0, -24, -6); }
    else { const n = d.hair === 'locken' ? 13 : 9; for (let i = 0; i <= n; i++) { const a = Math.PI * (.86 + i / n * 1.28), r = d.hair === 'locken' ? 37 : 34, x = Math.cos(a) * r, y = -27 + Math.sin(a) * r; if (!i) c.moveTo(x, y); else { const m = Math.PI * (.86 + (i - .5) / n * 1.28), R = r + 9; c.quadraticCurveTo(Math.cos(m) * R + wv, -27 + Math.sin(m) * R, x, y); } } c.quadraticCurveTo(0, 4, Math.cos(Math.PI * .86) * 34, -27 + Math.sin(Math.PI * .86) * 34); }
    c.closePath(); inkPath(c, d.hairC, 4); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-12, -44); c.quadraticCurveTo(-16, -26, -12, -8); c.moveTo(4, -48); c.quadraticCurveTo(4, -28, 6, -8); c.moveTo(17, -40); c.quadraticCurveTo(20, -26, 16, -10); c.stroke();
  }
  if (d.hat && d.hat !== 'none') { if (d.hat === 'band') { kiste(c, -31, -40, 62, 11, 4, d.hatC, 3.5); return; } c.beginPath(); c.moveTo(-32, -30); c.quadraticCurveTo(-32, -66, 0, -66); c.quadraticCurveTo(32, -66, 32, -30); c.closePath(); inkPath(c, d.hatC, 4); if (d.hat === 'capback') { c.beginPath(); c.ellipse(0, -28, 27, 9, 0, 0, 7); inkPath(c, d.hatC, 4); } if (d.hat === 'bucket') { c.beginPath(); c.ellipse(0, -30, 42, 10, 0, 0, 7); inkPath(c, d.hatC, 4); } if (d.hat === 'beanie') rund(c, 0, -68, 9, 9, '#fff', 3.5); if (d.hat === 'propeller') { c.beginPath(); c.ellipse(0, -72, 24 * Math.abs(Math.cos(t * 20)) + 3, 5, 0, 0, 7); inkPath(c, '#ffcb2e', 3); } }
}
function front(G) { // alles zwischen Kamera und Buggy, dazu Wetter und Fahrtwind
  const { c, VW, VH, t, P } = G, T = G.w.bg, E = ETAPPEN[T.S[Math.min(T.S.length - 1, T.z / LEN | 0)].e]; dinge(G, 6, 0, true);
  if (E.glatt) { c.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 46; i++) { const q = (t * (.35 + (i % 5) * .09) * (G.calm ? .3 : 1) + i * .137) % 1, a = i * 2.399, r = q * q * VW * .75 + 20, X = VW / 2 + Math.cos(a) * r - T.lenk * 60 * q, Y = T.hor + Math.sin(a) * r * .7; c.beginPath(); c.arc(X, Y, 1.5 + q * 5, 0, 7); c.fill(); } }
  if (T.feuer > 0 && !G.calm && !P.dead) { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineCap = 'round'; for (let i = 0; i < 16; i++) { const a = i * 2.399 + (t * 9 | 0), r = VW * (.32 + Math.random() * .16), X = VW / 2, Y = T.hor; c.lineWidth = 2 + Math.random() * 4; c.beginPath(); c.moveTo(X + Math.cos(a) * r, Y + Math.sin(a) * r * .8); c.lineTo(X + Math.cos(a) * r * 1.5, Y + Math.sin(a) * r * 1.2); c.stroke(); } }
}

// ---------- Anzeige ----------
function hud(G) {
  const { c, VW, VH, w, P, t, st } = G, T = w.bg, hoch = VH > VW, y0 = hoch ? 182 : 14, m = VW / 2, z = Math.max(0, Math.ceil(T.zeit)), knapp = z <= 6 && !P.won, s = hoch ? .86 : 1;
  c.save(); c.translate(m, y0); c.scale(s, s);
  // Zeit
  kiste(c, -66, 0, 132, 78, 14, knapp && Math.sin(t * 12) > 0 ? '#c1272d' : '#002d60', 4); txt(c, 'ZEIT', 0, 22, 16, '#9fdcff', null); txt(c, String(z), 0, 69, 50, knapp ? '#fff' : '#ffcb2e', null);
  // Wort DATEN
  for (let i = 0; i < 5; i++) { const an = i < T.wort || T.jubel > 0, dran = i === T.wort && !(T.jubel > 0), x = -98 + i * 49, y = 88 + (dran ? Math.sin(t * 7) * 2 : 0) - (T.jubel > 0 ? Math.abs(Math.sin(t * 12 + i)) * 9 : 0); kiste(c, x - 20, y, 40, 40, 9, an ? WCOL[i] : dran ? '#fff' : 'rgba(29,16,38,.5)', dran ? 5 : 3.5); txt(c, WORT[i], x, y + 31, 28, an ? '#fff' : dran ? INK : 'rgba(255,255,255,.7)', an ? INK : null, 'center', 5); }
  c.restore();
  // Tempo, Turbo und Streckenbalken
  const sch = hoch ? .8 : 1, X = hoch ? 14 : 18, Y = hoch ? y0 : G.touch ? 178 : VH - 100; c.save(); c.translate(X, Y); c.scale(sch, sch); kiste(c, 0, 0, 176, 82, 14, '#002d60', 4); txt(c, String(Math.round(T.v / VMAX * 160)), 96, 45, 42, '#fff', null, 'right'); txt(c, 'km/h', 104, 45, 19, '#9fdcff', null, 'left'); for (let i = 0; i < 3; i++) { const x = 14 + i * 36, an = i < T.turbo; c.beginPath(); [[16, 0], [2, 14], [12, 14], [6, 27], [24, 10], [14, 10], [20, 0]].forEach(([a, b], j) => c[j ? 'lineTo' : 'moveTo'](x + a, 51 + b)); c.closePath(); c.fillStyle = an ? '#ffcb2e' : 'rgba(255,255,255,.18)'; c.fill(); } kiste(c, 122, 58, 42, 12, 5, '#1d1026', 1); c.fillStyle = '#8be04e'; c.fillRect(124, 60, 38 * T.tank / 14, 8); c.restore();
  const bw = Math.min(VW * .24, 300), by = hoch ? y0 + 124 : G.touch ? 152 : VH - 28, bx = VW - bw - 24, u = Math.min(1, T.z / LEN / T.ziel); if (!hoch) { kiste(c, bx, by, bw, 12, 6, 'rgba(29,16,38,.6)', 3); for (let e = 0; e < 5; e++) { const a = T.grenzen[e] / T.ziel, b2 = (T.grenzen[e + 1] ?? T.ziel) / T.ziel; c.fillStyle = ['#ffd27a', '#e8743b', '#a45bd8', '#e9f3fc', '#6ecb5a'][e]; c.globalAlpha = e <= T.e ? 1 : .45; c.fillRect(bx + 3 + a * (bw - 6), by + 2, (b2 - a) * (bw - 6) - 2, 8); } c.globalAlpha = 1; rund(c, bx + u * bw, by + 6, 11, 11, '#ffcb2e', 4); txt(c, `Etappe ${T.e + 1} von 5: ${ETAPPEN[T.e].n}`, bx + bw / 2, by - 9, 19, '#fff', INK, 'center', 5); } else txt(c, `Etappe ${T.e + 1} von 5: ${ETAPPEN[T.e].n}`, m, by + 6, 20, '#fff', INK, 'center', 5);
  // Frage zum nächsten Tor
  const o = T.frage; if (o && !P.dead && (hoch || o.z - T.z > 62 * LEN)) {
    const W = Math.min(VW - 24, 700), xx = m - W / 2, yy = hoch ? y0 + 148 : y0 + 142, li = T.x < 0, px = hoch ? 25 : 27; kiste(c, xx, yy, W, 104, 16, '#fff', 4.5); c.font = '24px ' + FN; txt(c, o.w.q, m, yy + 31, Math.min(24, 24 * (W - 30) / c.measureText(o.w.q).width), INK, null);
    [[o.w.l, 0, '#0a63b0', li], [o.w.r, 1, '#8a3fc0', !li]].forEach(([q, i, k, an]) => { const b = W / 2 - 16, x = xx + 11 + i * (b + 10); c.beginPath(); c.roundRect(x, yy + 44, b, 48, 11); c.fillStyle = k; c.globalAlpha = an ? 1 : .55; c.fill(); c.globalAlpha = 1; if (an) { c.strokeStyle = '#ffcb2e'; c.lineWidth = 5; c.stroke(); } const s2 = i ? q + ' ▶' : '◀ ' + q; c.font = px + 'px ' + FN; txt(c, s2, x + b / 2, yy + 77, Math.min(px, px * (b - 20) / c.measureText(s2).width), '#fff', null); }); lesbar(c, xx, yy, W, 104, o.w.q, `Links: ${o.w.l}\nRechts: ${o.w.r}`);
  }
  if (T.schild > 0) { const a = Math.min(1, T.schild * 2, (2.6 - T.schild) * 4); c.globalAlpha = a; const y = VH * (hoch ? .3 : .36); txt(c, 'ETAPPE ' + (T.e + 1), m, y, 34, '#ffcb2e'); txt(c, ETAPPEN[T.e].n, m, y + 56, hoch ? 54 : 64, '#fff'); c.globalAlpha = 1; }
}
}
