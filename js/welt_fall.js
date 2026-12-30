// Welt "fall": Absprung aus der Wolke. Freier Fall mit Fallschirm, der Ausstieg aus dem Cloud-Vertrag.
// Alles steht in Tiefe d unter der Wolke (0 = Absprungkante). TOP + d ist die Weltkoordinate y, der Boden liegt bei y 560.
{
const TOP = -21600, FB = 960, BODEN = 560, KISSEN = 474, ZX = 480, V = { frei: 258, schirm: 108, sturz: 540 };
const S_ = Math.sin, C_ = Math.cos, PI2 = Math.PI * 2, hz = (i, k) => { const v = S_(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }, wx = (t, a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

Object.assign(Snd.songs, {
  fall: { bpm: 122, root: 104, ch: [0, 5, 9, 7], bass: '0..7..c...7.0.4.', lead: 'e...b.7...9.b...7...4.7.6.4.....', kick: 'x.....x.x.....x.', hat: '..x...x...x..xx.', wave: 'triangle' },
  fallhatz: { bpm: 158, root: 92, ch: [0, 1, 3, -2], bass: '00.00.c.00.00.7.', lead: 'c.7.8.7.c.7.a.8.7.3.5.3.7.8.a.b.', kick: 'x..x..x.x..x..x.', hat: 'x.x.xxx.x.x.xxx.', wave: 'square' }
});
Object.assign(THEMES, { fall: { sky: ['#0a1040', '#ef6f8c', '#ffd9a0'], sun: '#fff3c9', top: '#8ccb3f', hi: '#e4f98a', topD: '#4a8a33', body: ['#93613c', '#4a2c28'], trace: '#c99355', goo: ['#ffffff', '#b8e0f5'], l: ['#d8f0fc', '#a9d8f2', '#7dbde4'], fg: '#4f98c8', leaf: ['#6ab83f', '#3c8a45', '#ff8a3a', '#ffd24a'] } });
SCENES.fall = () => [];
Object.assign(SIGNS, { fall_ab: ['Lauf nach rechts und spring mit der Leertaste ab', 'Lauf nach rechts und spring mit Sprung ab'] });

// ---------- Aufbau ----------
const TEILE = [
  { k: 'frist', n: 'Kündigungsfrist', col: '#ff8a3a', x: 480, d: 3080, t: 'Kündigungsfrist: Schreib sie in den Kalender. Sonst verlängert sich der Vertrag oft von allein.' },
  { k: 'export', n: 'Datenexport', col: '#4ab8ff', x: 300, d: 7300, t: 'Datenexport: Lass dir alle Daten in einem offenen Format geben, zum Beispiel als CSV oder XML.' },
  { k: 'stecker', n: 'Schnittstellen', col: '#b58cf0', x: 640, d: 12620, t: 'Schnittstellen: Schreib auf, welche Programme verbunden sind. Jedes braucht einen neuen Anschluss.' },
  { k: 'backup', n: 'Backup', col: '#8be04e', x: 480, d: 16080, t: 'Backup: Sichere alles vor dem Umzug. Und probiere aus, ob du es zurückspielen kannst.' },
  { k: 'schule', n: 'Schulung', col: '#ff7ab0', x: 700, d: 19880, t: 'Schulung: Neue Programme brauchen Übung. Plane Zeit für dein Team ein.' }
];
const KLAUSELN = [ // d, von, bis, Text
  [5950, -300, 1260, 'AUTOMATISCHE VERLÄNGERUNG'], [6560, -300, 1260, 'EXTRA-GEBÜHR'], [6760, -300, 1260, 'KÜNDIGUNG NUR PER FAX'], [6960, -300, 1260, 'LAUFZEIT: 5 JAHRE'], [7170, 90, 510, 'KEIN DATENEXPORT'],
  [17480, -300, 1260, 'BLEIB DOCH!'], [18060, -300, 1260, 'LETZTES ANGEBOT'], [18420, -300, 1260, 'KLEINGEDRUCKTES']
];
const RIEGEL = [[3780, -300, 290], [3780, 690, 1260], [4230, -300, 500], [13230, 650, 1260], [21060, -300, 170], [21060, 790, 1260]]; // Kabelstränge von der Seite
const KNAEUEL = [[7720, 200, 62, 60, 5], [7840, 700, 66, 0, 5], [8130, 380, 62, 100, 4.6], [8370, 800, 58, 0, 5], [8420, 160, 58, 0, 5], [9120, 850, 64, 0, 5], [14020, 330, 60, 70, 4.4], [20420, 670, 58, 90, 5]]; // d, x, r, Pendel, Dauer
const WOLKEN = [[10180, 250, 0], [10480, 710, 1.7], [10900, 480, .6], [12780, 760, 1.1], [13520, 240, 2.2]]; // Gewitter: d, x, Versatz
const SCHRANKEN = [[11620, 0], [12180, 1.6]]; // Blitz quer über den Himmel
const WIND = [[8560, 9420, 185], [20060, 20720, -165]];
const STAFFELN = [[15220, 1, 5], [15660, -1, 5], [16760, 1, 4], [20860, -1, 3]]; // Papierflieger: d, Richtung, Anzahl
const RINGE = [[[1500, 480], [1800, 640], [2100, 500], [2400, 320], [2700, 480]], [[17000, 480], [17220, 480], [17680, 380], [17880, 380], [18240, 560]], [[21260, 610], [21480, 380], [21700, 480]]];
const AUFWIND = { x: 610, b: 320, d0: 13400, d1: 14420 };
const PARTNERFLUG = [ // Ballons und Luftschiffe in der Ferne: d, Seite, Art, Logo, Farben. Nie neben Gewitter oder Klauseln.
  [950, 1, 'z', 'dcv', 0], [1700, 0, 'b', 'wgkd', 1], [2450, 1, 'b', 'v3d', 2], [3200, 0, 'z', 'etes', 3], [3950, 1, 'b', 'avepoint', 4],
  [15050, 1, 'b', 'cancom', 4], [15750, 0, 'z', 'scopevisio', 1], [16500, 1, 'b', 'curacon', 0],
  [19150, 1, 'z', 'connext', 2], [19850, 0, 'b', 'dvelop', 3], [20600, 1, 'b', 'cnit', 1], [21250, 1, 'z', 'schwarz', 4], [21640, 0, 'b', 'althammer', 0]
];
const TIPPS = [ // d, Tastatur, Touch
  [60, 'Links und rechts: steuern. Fang die fünf Teile vom Ausstiegsplan!', 'Joystick zur Seite: steuern. Fang die fünf Teile vom Ausstiegsplan!'],
  [1050, 'Flieg durch die Ringe! Jeder Ring in Folge zählt mehr.', 'Flieg durch die Ringe! Jeder Ring in Folge zählt mehr.'],
  [3290, 'Leertaste halten: Fallschirm auf. So schwebst du langsam und genau.', 'Schirm halten: Fallschirm auf. So schwebst du langsam und genau.'],
  [4330, 'Ein Käfig am Ballon! Schirm auf, nah ran und mit X öffnen.', 'Ein Käfig am Ballon! Schirm auf, nah ran und Schlag drücken.'],
  [5270, 'Pfeil runter halten: Sturzflug! Nur so reißt du die Klauseln durch.', 'Joystick runter halten: Sturzflug! Nur so reißt du die Klauseln durch.'],
  [8390, 'Achtung, Wind! Mit offenem Schirm treibt er dich stark ab.', 'Achtung, Wind! Mit offenem Schirm treibt er dich stark ab.'],
  [9760, 'Gewitter! Erst flackert es, dann schlägt der Blitz nach unten ein.', 'Gewitter! Erst flackert es, dann schlägt der Blitz nach unten ein.'],
  [11080, 'Blitzschranke! Warte mit dem Schirm, bis sie aus ist. Dann durch!', 'Blitzschranke! Warte mit dem Schirm, bis sie aus ist. Dann durch!'],
  [13260, 'Aufwind rechts! Mit offenem Schirm steigst du nach oben.', 'Aufwind rechts! Mit offenem Schirm steigst du nach oben.'],
  [14780, 'Papierflieger mit Werbung! Weich aus oder schlag sie mit X weg.', 'Papierflieger mit Werbung! Weich aus oder schlag sie weg.'],
  [21200, 'Leertaste halten: Schirm auf! Lande genau auf der Zielscheibe.', 'Schirm halten! Lande genau auf der Zielscheibe.']
];
const RUFE = ['Bleib doch!', 'Nur heute: 50 %!', 'Noch ein Jahr?', 'Ohne mich geht es nicht!', 'Unterschreib hier!'];

function bauen() {
  const b = new Build({}), o = b.o, setz = (l, x, d, m) => o[l].push({ x, h: 0, y0: TOP + d, ...m }); let n = 0;
  const bits = (d, x, k, dx = 0, dd = 64, w = 0, f = .5) => { for (let i = 0; i < k; i++) setz('coins', x + dx * i + S_(i * f) * w, d + dd * i, { b: n++ % 2 }); };
  bits(-56, 250, 4, 52, 0); setz('signs', 330, 0, { id: 'fall_ab' });
  bits(330, 690, 7, -28, 62); bits(860, 480, 8, 0, 66, 190, .8); // Stratosphäre
  bits(3500, 480, 4, 4, 62); bits(3990, 640, 4, 26, 62); bits(4480, 620, 3, -40, 60);
  bits(5450, 480, 6, 0, 70); bits(6090, 480, 6, 0, 66); bits(6630, 480, 2, 0, 60); bits(6830, 480, 2, 0, 60); bits(7480, 430, 3, 36, 60); bits(8000, 700, 3, -36, 70); // Klauseln
  bits(8640, 330, 9, 44, 74); // mit dem Wind
  bits(10100, 480, 5, 0, 70); bits(10640, 300, 4, -10, 70); bits(11300, 480, 4, 0, 60); bits(11780, 480, 4, 40, 70); bits(12330, 560, 3, 30, 70); // Gewitter
  bits(13560, 770, 8, 0, 92); // im Aufwind
  bits(14900, 480, 4, 0, 62); bits(15360, 300, 4, 30, 60); bits(15800, 700, 3, -60, 70); // Ballons
  bits(17060, 480, 2, 0, 80); bits(17330, 480, 2, -10, 70); bits(17560, 420, 2, -20, 64); bits(17960, 380, 1); bits(18160, 520, 1); bits(18520, 480, 5, 0, 74); // Verfolgung
  bits(19060, 380, 4, -50, 60); bits(19440, 330, 5, 72, 72); bits(20160, 640, 6, -56, 66); bits(21330, 540, 2, -80, 70); bits(21560, 410, 2, 40, 70); bits(21800, 480, 3, 0, 60); // Landung
  setz('letters', 760, 4130, { ch: 'S' }); setz('letters', 770, 13440, { ch: 'D' }); setz('letters', 180, 19330, { ch: 'S' });
  setz('cages', 470, 4860, { txt: 'Probelauf: Zieh erst mit wenigen Daten um. So findest du Fehler, bevor sie wehtun.' });
  setz('cages', 300, 13010, { txt: 'Daten löschen: Nach dem Umzug muss der alte Anbieter deine Daten löschen. Lass dir das bestätigen.' });
  setz('cages', 330, 16480, { txt: 'Data Act: Dieses EU-Gesetz soll den Wechsel der Cloud leichter machen. Es gilt seit September 2025.' });
  for (const d of [5200, 9700, 14720]) setz('checks', 480, d);
  b.x = FB; return b.done(-9999);
}

// ---------- Bilder auf Vorrat ----------
const vorrat = {}, bildchen = (n, w, h, fn) => { if (vorrat[n]) return vorrat[n]; const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); fn(c, w, h); return vorrat[n] = cv; };
const TON = { nacht: ['#aab6f4', '#6d74cc', '#434a9c'], lila: ['#ffd9ea', '#d794c8', '#8f5fae'], sturm: ['#9aa0bd', '#5d6285', '#363a58'], gold: ['#fff0d0', '#ffb9a0', '#e07f93'], tag: ['#ffffff', '#e2f3fd', '#b2dbf3'] };
const tonBei = d => d < 4300 ? 'nacht' : d < 9400 ? 'lila' : d < 14300 ? 'sturm' : d < 18700 ? 'gold' : 'tag';
function haufen(c, R, x, y, b, h, T, rand) { // Comicwolke: Umriss, Körper, Schatten, Glanz
  const K = []; for (let i = 0; i < 9; i++) { const q = i / 8, m = S_(q * Math.PI); K.push([x + (q - .5) * b * .82, y - m * h * .3 + (R() - .5) * h * .1, h * (.2 + m * .2 + R() * .06)]); } for (let i = 0; i < 4; i++) K.push([x + (i / 3 - .5) * b * .5, y + h * .12, h * .24]);
  const alle = r => { c.beginPath(); for (const [a, e, q] of K) { c.moveTo(a + q + r, e); c.arc(a, e, q + r, 0, 7); } c.fill(); };
  if (rand) { c.fillStyle = INK; alle(rand); } const g = c.createLinearGradient(0, y - h * .6, 0, y + h * .4); g.addColorStop(0, T[0]); g.addColorStop(.55, T[1]); g.addColorStop(1, T[2]); c.fillStyle = g; alle(0);
  c.save(); c.beginPath(); for (const [a, e, q] of K) { c.moveTo(a + q, e); c.arc(a, e, q, 0, 7); } c.clip(); c.globalAlpha = .55; c.fillStyle = T[0]; for (const [a, e, q] of K.slice(1, 8)) { c.beginPath(); c.arc(a - q * .16, e - q * .22, q * .68, 0, 7); c.fill(); } c.globalAlpha = .5; c.fillStyle = '#fff'; for (const [a, e, q] of [K[3], K[5]]) { c.beginPath(); c.ellipse(a - q * .3, e - q * .62, q * .34, q * .13, -.5, 0, 7); c.fill(); } c.restore();
}
const wolke = (ton, i, rand) => bildchen('w' + ton + i + (rand || ''), 440, 240, c => haufen(c, rng(31 + i * 17), 220, 158, 394 - i * 26, 190 - i * 12, TON[ton], rand));
const sterne = () => bildchen('sterne', 900, 900, c => { const R = rng(5); for (let i = 0; i < 210; i++) { const r = R() < .1 ? 2.6 : .7 + R() * 1.1; c.fillStyle = ['#fff', '#cfe0ff', '#fff0c8'][R() * 3 | 0]; c.globalAlpha = .4 + R() * .6; c.beginPath(); c.arc(R() * 900, R() * 900, r, 0, 7); c.fill(); if (r > 2) { c.globalAlpha = .35; const x = R() * 900, y = R() * 900; c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x, y - 1.4); c.lineTo(x + 9, y); c.lineTo(x, y + 1.4); c.moveTo(x, y - 9); c.lineTo(x + 1.4, y); c.lineTo(x, y + 9); c.lineTo(x - 1.4, y); c.fill(); } } });
const FARBEN = [['#e5533d', '#ffe9c4'], ['#1f8f93', '#fff0b0'], ['#6a4fc0', '#ffd0e4'], ['#e0932a', '#fff6e2'], ['#2f7fc4', '#eaf6ff']];
const huelle = i => bildchen('ballon' + i, 320, 440, c => { // Heißluftballon ohne Logo
  const [a, b] = FARBEN[i], p = new Path2D('M160 12 C250 12 306 78 306 156 C306 228 232 276 204 330 L116 330 C88 276 14 228 14 156 C14 78 70 12 160 12 Z'); c.fillStyle = a; c.fill(p); c.save(); c.clip(p); c.fillStyle = b; for (const [x, w] of [[160, 34], [262, 26], [58, 26]]) { c.beginPath(); c.moveTo(160, 0); c.bezierCurveTo(x - w, 40, x - w * 1.3, 230, 160 + (x - 160) * .36 - w * .3, 336); c.lineTo(160 + (x - 160) * .36 + w * .3, 336); c.bezierCurveTo(x + w * 1.3, 230, x + w, 40, 160, 0); c.fill(); }
  c.fillStyle = 'rgba(30,10,50,.2)'; c.beginPath(); c.ellipse(20, 210, 92, 210, .12, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.38)'; c.beginPath(); c.ellipse(236, 74, 22, 44, -.6, 0, 7); c.fill(); c.fillStyle = shade(a, -.25); c.fillRect(100, 312, 120, 20); c.restore(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(p);
  c.lineWidth = 3; c.beginPath(); for (const x of [120, 146, 174, 200]) { c.moveTo(x, 332); c.lineTo(160 + (x - 160) * .72, 386); } c.stroke(); c.beginPath(); c.roundRect(126, 384, 68, 46, 9); inkPath(c, '#b9783c', 4); c.strokeStyle = '#8a5226'; c.lineWidth = 3; c.beginPath(); for (const y of [398, 412]) { c.moveTo(131, y); c.lineTo(189, y); } c.stroke(); c.beginPath(); c.roundRect(120, 378, 80, 12, 6); inkPath(c, '#e0a052', 3.5);
});
const schiff = i => bildchen('schiff' + i, 560, 270, c => { // Luftschiff ohne Logo
  const [a, b] = FARBEN[i]; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(74, 118 + s * 26); c.lineTo(8, 118 + s * 88); c.lineTo(20, 118 + s * 18); c.closePath(); inkPath(c, a, 4.5); } const p = new Path2D('M18 118 C80 24 210 14 330 18 C460 22 548 74 548 118 C548 162 460 214 330 218 C210 222 80 212 18 118 Z');
  c.beginPath(); c.roundRect(236, 206, 150, 48, 18); inkPath(c, '#4b5a78', 4.5); c.fillStyle = '#ffe9a0'; for (let k = 0; k < 4; k++) { c.beginPath(); c.roundRect(250 + k * 32, 218, 22, 18, 5); c.fill(); } c.fillStyle = b; c.fill(p); c.save(); c.clip(p); c.fillStyle = a; c.fillRect(0, 0, 560, 44); c.fillRect(0, 192, 560, 60); c.beginPath(); c.ellipse(552, 118, 44, 70, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(22, 118, 66, 90, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(30,10,50,.16)'; c.fillRect(0, 170, 560, 90); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(330, 40, 150, 11, 0, 0, 7); c.fill(); c.restore(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(p);
});
const knaeuel = i => bildchen('knaeuel' + i, 200, 200, c => { // Kabelsalat
  const R = rng(71 + i * 9), F = ['#e5322d', '#3f57bd', '#ffb52e', '#2fa86a', '#8d5bd0']; c.lineCap = 'round'; c.translate(100, 100);
  for (let k = 0; k < 11; k++) { const a = R() * 6.28, q = 24 + R() * 26, r = 24 + R() * 20, x = C_(a) * q, y = S_(a) * q, e = R() * 3; for (const [col, w] of [[INK, 14], [F[k % 5], 8], ['rgba(255,255,255,.35)', 2]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, r, r * .66, e, 0, 7); c.stroke(); } }
  for (let k = 0; k < 4; k++) { const a = k * 1.57 + R(); c.save(); c.rotate(a); for (const [col, w] of [[INK, 13], [F[k], 7]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(44, 0); c.quadraticCurveTo(60, 12, 70, 0); c.stroke(); } c.beginPath(); c.roundRect(66, -9, 18, 18, 4); inkPath(c, '#3a3550', 3); c.strokeStyle = '#dfe4f2'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(86, -5); c.lineTo(94, -5); c.moveTo(86, 5); c.lineTo(94, 5); c.stroke(); c.restore(); }
});
const insel = () => bildchen('insel', 1080, 760, c => { // die fremde Wolke, oben am Rand die Absprungkante (Bild-y 300)
  const R = rng(12), T = ['#dfe4ff', '#9aa0e4', '#4c4fa6'];
  for (let i = 0; i < 5; i++) { const x = 60 + i * 132, h = 150 + R() * 120; c.beginPath(); c.roundRect(x, 316 - h, 104, h + 40, 10); inkPath(c, G2(c, 316 - h, 330, '#5a5fb4', '#2c2f6e'), 5); for (let y = 330 - h; y < 300; y += 26) { c.fillStyle = '#1b1d4c'; c.beginPath(); c.roundRect(x + 11, y, 82, 17, 4); c.fill(); for (let k = 0; k < 4; k++) { c.fillStyle = R() > .4 ? '#ff7a8a' : '#ffd27a'; c.beginPath(); c.arc(x + 22 + k * 13, y + 8.5, 3, 0, 7); c.fill(); } } padlock(c, x + 52, 316 - h * .5, .95, '#ffcb2e', INK); }
  haufen(c, R, 420, 520, 960, 470, T, 5); haufen(c, R, 200, 470, 560, 300, T, 0); haufen(c, R, 640, 420, 460, 240, T, 0);
  c.beginPath(); c.moveTo(0, 304); c.lineTo(850, 304); c.quadraticCurveTo(890, 306, 880, 330); c.quadraticCurveTo(850, 372, 800, 350); c.quadraticCurveTo(740, 392, 670, 356); c.quadraticCurveTo(600, 396, 530, 356); c.quadraticCurveTo(450, 392, 380, 354); c.quadraticCurveTo(300, 394, 220, 354); c.quadraticCurveTo(120, 392, 0, 350); c.closePath(); inkPath(c, '#eef0ff', 5); c.fillStyle = '#fff'; c.fillRect(0, 305, 850, 10);
  c.beginPath(); c.roundRect(800, 292, 230, 15, 6); inkPath(c, '#ffb52e', 4.5); c.fillStyle = '#e5533d'; for (let i = 0; i < 4; i++) c.fillRect(880 + i * 38, 295, 17, 9); c.beginPath(); c.moveTo(812, 308); c.lineTo(850, 344); c.lineTo(890, 308); c.closePath(); inkPath(c, '#5a5fb4', 4);
});
const FERN = [ // Landschaft in der Ferne: Parallaxe, Bild
  [.1, () => bildchen('berge', 1600, 420, c => { const R = rng(3); for (let i = 0; i < 9; i++) { const x = i * 200 + R() * 60 - 60, h = 180 + R() * 190; c.fillStyle = G2(c, 420 - h, 420, '#8fb8dc', '#bfe0ea'); c.beginPath(); c.moveTo(x - 190, 420); c.lineTo(x, 420 - h); c.lineTo(x + 200, 420); c.fill(); c.fillStyle = '#f4fbff'; c.beginPath(); c.moveTo(x, 420 - h); c.lineTo(x - 48, 420 - h * .76); c.lineTo(x - 14, 420 - h * .82); c.lineTo(x + 12, 420 - h * .72); c.lineTo(x + 52, 420 - h * .76); c.fill(); } }), 150],
  [.22, () => bildchen('huegel', 1600, 420, c => { const R = rng(8); for (let i = 0; i < 9; i++) { const x = i * 200 + R() * 60, h = 170 + R() * 110; c.fillStyle = ['#8fcf7a', '#7cc06c', '#a6d880'][i % 3]; c.beginPath(); c.ellipse(x, 430, 240, h, 0, 0, 7); c.fill(); c.save(); c.clip(); c.strokeStyle = 'rgba(60,120,50,.22)'; c.lineWidth = 7; for (let k = -6; k < 7; k++) { c.beginPath(); c.moveTo(x + k * 30, 430 - h); c.lineTo(x + k * 70, 430); c.stroke(); } c.restore(); } for (let i = 0; i < 40; i++) { c.fillStyle = i % 2 ? '#4f9a50' : '#62ad56'; const x = R() * 1600; c.beginPath(); c.arc(x, 340 + R() * 70, 13 + R() * 10, 0, 7); c.fill(); } for (const x of [330, 960, 1420]) { c.fillStyle = '#fff'; c.fillRect(x - 4, 120, 8, 190); c.lineCap = 'round'; c.strokeStyle = '#fff'; c.lineWidth = 7; for (const a of [.3, 2.4, 4.5]) { c.beginPath(); c.moveTo(x, 120); c.lineTo(x + C_(a) * 74, 120 + S_(a) * 74); c.stroke(); } } }), 60],
  [.46, () => bildchen('stadt', 1600, 420, c => { const R = rng(17); for (let i = 0; i < 15; i++) { const x = i * 108 + R() * 20, w = 82 + R() * 20, h = 110 + R() * 130, y = 400 - h, W_ = ['#fff0d0', '#ffd9b8', '#e8f0e0', '#f8c8b8'][R() * 4 | 0]; c.beginPath(); c.rect(x, y, w, h + 30); c.fillStyle = W_; c.fill(); c.strokeStyle = 'rgba(80,50,80,.5)'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.moveTo(x - 10, y + 2); c.lineTo(x + w / 2, y - 52); c.lineTo(x + w + 10, y + 2); c.closePath(); c.fillStyle = ['#d8644a', '#b8503f', '#5f7fa8'][R() * 3 | 0]; c.fill(); c.stroke(); for (let j = y + 18; j < 380; j += 42) for (const k of [.18, .58]) { c.fillStyle = R() > .3 ? '#7fb8d8' : '#ffe49a'; c.beginPath(); c.roundRect(x + w * k, j, w * .24, 25, 4); c.fill(); } } const x = 760; c.fillStyle = '#f8ecd8'; c.strokeStyle = 'rgba(80,50,80,.5)'; c.beginPath(); c.rect(x, 130, 66, 300); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - 8, 132); c.lineTo(x + 33, 14); c.lineTo(x + 74, 132); c.closePath(); c.fillStyle = '#5f8f8a'; c.fill(); c.stroke(); c.beginPath(); c.arc(x + 33, 176, 20, 0, 7); c.fillStyle = '#fff'; c.fill(); c.stroke(); c.fillStyle = '#5aa24c'; for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(i * 64 + R() * 20, 404 + R() * 10, 34 + R() * 14, 0, 7); c.fill(); } }), 0]
];
const wiese = () => bildchen('wiese', 1760, 760, c => { // Landeplatz, Bild-x = Welt-x + 400, Boden bei Bild-y 400
  const R = rng(44), baum = (x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-13, 4); c.quadraticCurveTo(-6, -40, -9, -84); c.lineTo(9, -84); c.quadraticCurveTo(7, -40, 14, 4); c.closePath(); inkPath(c, '#8a5a3a', 4); for (const [r, col, dx, dy] of [[0, null, 0, 0], [0, '#4f9f45', 0, 0]]) { const K = [[-34, -100, 34], [30, -104, 36], [0, -146, 40], [-4, -96, 38]]; c.beginPath(); for (const [a, b, q] of K) { c.moveTo(a + q + 4, b); c.arc(a, b, q + (col ? 0 : 4), 0, 7); } c.fillStyle = col || INK; c.fill(); if (col) { c.fillStyle = '#7cc45a'; for (const [a, b, q] of K) { c.beginPath(); c.arc(a + 8, b - 10, q * .55, 0, 7); c.fill(); } } } c.restore(); };
  for (const [x, s] of [[40, 1.2], [150, .9], [330, 1.1], [1500, 1.1], [1640, 1.3], [1730, 1]]) baum(x, 402, s);
  // Beratungsstelle links
  c.beginPath(); c.rect(400, 226, 176, 178); inkPath(c, '#fff0d4', 5); c.beginPath(); c.moveTo(380, 230); c.lineTo(488, 148); c.lineTo(596, 230); c.closePath(); inkPath(c, '#d8644a', 5); for (const x of [418, 520]) { c.beginPath(); c.roundRect(x, 262, 40, 44, 5); inkPath(c, '#8fd0ea', 4); c.beginPath(); c.moveTo(x + 20, 262); c.lineTo(x + 20, 306); c.stroke(); } c.beginPath(); c.roundRect(466, 318, 46, 86, [22, 22, 0, 0]); inkPath(c, '#1f8f93', 4); herz(c, 489, 214, .8);
  // eigenes Rechenzentrum rechts
  c.beginPath(); c.roundRect(1096, 158, 330, 246, 12); inkPath(c, G2(c, 158, 404, '#f4f7fb', '#c9d6e6'), 5); c.beginPath(); c.roundRect(1080, 140, 362, 30, 8); inkPath(c, '#0f6f78', 5); for (let i = 0; i < 4; i++) { c.save(); c.translate(1112 + i * 82, 138); c.beginPath(); c.moveTo(0, 0); c.lineTo(16, -34); c.lineTo(76, -34); c.lineTo(60, 0); c.closePath(); inkPath(c, '#2f5fa8', 3.5); c.strokeStyle = '#9fc4f0'; c.lineWidth = 2; c.beginPath(); c.moveTo(20, 0); c.lineTo(36, -34); c.moveTo(40, 0); c.lineTo(56, -34); c.moveTo(8, -17); c.lineTo(68, -17); c.stroke(); c.restore(); }
  for (let i = 0; i < 4; i++) { const x = 1116 + i * 76; c.beginPath(); c.roundRect(x, 262, 58, 142, 7); inkPath(c, '#26365a', 4); for (let k = 0; k < 6; k++) { c.fillStyle = '#121c36'; c.fillRect(x + 7, 272 + k * 21, 44, 14); } }
  c.beginPath(); c.roundRect(1122, 184, 278, 62, 10); inkPath(c, '#12a59c', 4); schrift(c, 'UNSER', 1261, 210, 22); schrift(c, 'RECHENZENTRUM', 1261, 236, 26);
  // Wiese und Erde
  c.beginPath(); c.moveTo(0, 402); for (let x = 0; x <= 1760; x += 40) c.lineTo(x, 400 + S_(x * .021) * 3); c.lineTo(1760, 760); c.lineTo(0, 760); c.closePath(); c.fillStyle = G2(c, 400, 760, '#8f5f3c', '#4a2c28'); c.fill(); c.fillStyle = 'rgba(255,235,190,.13)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.ellipse(R() * 1760, 500 + R() * 240, 12 + R() * 22, 7 + R() * 8, 0, 0, 7); c.fill(); }
  c.beginPath(); c.moveTo(0, 398); c.lineTo(1760, 398); c.lineTo(1760, 440); for (let x = 1760; x > 0; x -= 40) c.quadraticCurveTo(x - 20, 462 + (x * 7) % 22, x - 40, 440); c.closePath(); c.fillStyle = '#8ccb3f'; c.fill(); c.strokeStyle = '#4a8a33'; c.lineWidth = 4; c.stroke(); c.fillStyle = '#e4f98a'; c.fillRect(0, 398, 1760, 6); for (let i = 0; i < 70; i++) { const x = R() * 1760, y = 410 + R() * 26; c.fillStyle = ['#fff', '#ffd24a', '#ff7ab0', '#6fb040'][i % 4]; c.beginPath(); c.arc(x, y, 3.4, 0, 7); c.fill(); }
});

// ---------- Himmel ----------
const FARBWEG = [[0, '#050a2a', '#131f5c', '#3a62c4'], [4300, '#141a58', '#4a3f9e', '#c77fc0'], [8600, '#2c2468', '#7a4a9a', '#e08a9c'], [10300, '#171a36', '#30365c', '#5f6a92'], [13700, '#20244a', '#4a4a78', '#a58aa0'], [15300, '#4a3aa0', '#e8708f', '#ffd08a'], [17800, '#4f62c0', '#f29a9a', '#ffe2a8'], [19500, '#1f86dc', '#7cc8f4', '#e6f7ff'], [22200, '#1f86dc', '#8fd2f6', '#f4fbe4']];
let farbD = -1, farben = []; const streif = Object.assign(document.createElement('canvas'), { width: 1, height: 256 }), streifC = streif.getContext('2d'); // Himmel als schmaler Streifen, gestreckt viel schneller als ein Verlauf
function himmelsfarben(d) { const q = Math.round(d / 40); if (q === farbD) return farben; farbD = q; let i = 0; while (i < FARBWEG.length - 2 && d > FARBWEG[i + 1][0]) i++; const a = FARBWEG[i], b = FARBWEG[i + 1], k = Math.max(0, Math.min(1, (d - a[0]) / (b[0] - a[0]))); farben = [1, 2, 3].map(j => mixc(a[j], b[j], k)); const g = streifC.createLinearGradient(0, 0, 0, 256); farben.forEach((s, i) => g.addColorStop(i / 2, s)); streifC.fillStyle = g; streifC.fillRect(0, 0, 1, 256); return farben; }
const endCam = G => BODEN + (G.VH > G.VW ? 420 : 200) - G.VH;
function himmel(G) {
  const { c, VW, VH, t, w } = G, cy = G.cam.y, d = cy + VH * .4 - TOP; himmelsfarben(d); c.drawImage(streif, -20, 0, VW + 40, VH);
  const nacht = 1 - wx(d, 3200, 7600); if (nacht > 0) { c.globalAlpha = nacht; const im = sterne(), oy = -((cy - TOP + 4000) * .05 % 900); for (let y = oy; y < VH; y += 900) for (let x = 0; x < VW; x += 900) c.drawImage(im, x, y); for (let i = 0; i < 9; i++) { const a = .5 + S_(t * (1.4 + i * .23) + i) * .5; c.globalAlpha = nacht * a; c.fillStyle = '#fff'; const x = hz(i, 3) * VW, y = hz(i, 5) * VH * .7; c.beginPath(); c.moveTo(x - 11, y); c.lineTo(x, y - 2); c.lineTo(x + 11, y); c.lineTo(x, y + 2); c.moveTo(x, y - 11); c.lineTo(x + 2, y); c.lineTo(x, y + 11); c.lineTo(x - 2, y); c.fill(); }
    // Mond und gekrümmte Erde
    c.globalAlpha = nacht; const mx = VW * .82, my = VH * (VH > VW ? .24 : .3) - (d - 300) * .03; c.fillStyle = 'rgba(210,225,255,.14)'; c.beginPath(); c.arc(mx, my, 88, 0, 7); c.fill(); c.beginPath(); c.arc(mx, my, 52, 0, 7); inkPath(c, '#f4f1dc', 4); c.fillStyle = '#d8d3bc'; for (const [a, b, r] of [[-18, -12, 11], [16, 8, 14], [-8, 24, 8], [20, -24, 6]]) { c.beginPath(); c.arc(mx + a, my + b, r, 0, 7); c.fill(); }
    const R = 1700, ey = VH * .84 + R + (d - 300) * .055, q = c.createRadialGradient(VW / 2, ey, R - 30, VW / 2, ey, R + 130); q.addColorStop(0, 'rgba(120,200,255,.95)'); q.addColorStop(.25, 'rgba(120,190,255,.45)'); q.addColorStop(1, 'rgba(120,190,255,0)'); const oben = ey - R - 130, unten = ey - Math.sqrt(Math.max(0, (R - 30) ** 2 - VW * VW / 4)); if (oben < VH) { c.fillStyle = q; c.fillRect(0, Math.max(0, oben), VW, Math.min(VH, unten + 4) - Math.max(0, oben)); } c.beginPath(); c.arc(VW / 2, ey, R, 0, 7); c.fillStyle = '#3f86d8'; c.fill(); c.save(); c.clip(); c.fillStyle = '#69b46a'; for (const [a, b, r] of [[-520, 90, 190], [-160, 150, 130], [330, 80, 210], [620, 200, 160]]) { c.beginPath(); c.ellipse(VW / 2 + a, ey - R + b, r, r * .3, a * .0006, 0, 7); c.fill(); } c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(VW / 2 - 700 + i * 200 + S_(t * .05 + i) * 20, ey - R + 60 + hz(i, 2) * 130, 90, 9, (i - 4) * .06, 0, 7); c.fill(); } c.restore(); c.globalAlpha = 1; }
  const sonne = wx(d, 13900, 15600) * (1 - .45 * wx(d, 18600, 20000)); if (sonne > 0) { const x = VW * .7, y = VH * .32 + (17000 - d) * .03, r = c.createRadialGradient(x, y, 20, x, y, 420); r.addColorStop(0, `rgba(255,246,206,${sonne})`); r.addColorStop(.16, `rgba(255,240,190,${sonne * .75})`); r.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = r; c.fillRect(x - 420, y - 420, 840, 840); }
  const land = Math.max(0, endCam(G) - cy); for (const [p, bild, dy] of FERN) { const y = BODEN - endCam(G) + 26 - dy + land * p; if (y - 420 > VH) continue; const im = bild(), z = Math.max(1, VW / 1600), bx = -((G.cam.x + 400) * p * .6) * z; c.drawImage(im, bx, y - 420 * z, 1600 * z, 420 * z); if (bx + 1600 * z < VW) c.drawImage(im, bx + 1600 * z, y - 420 * z, 1600 * z, 420 * z); c.fillStyle = p < .2 ? '#bfe0ea' : p < .3 ? '#7cc06c' : '#5aa24c'; if (y < VH) c.fillRect(0, y - 2, VW, VH - y + 4); }
  // Wolkenschichten
  const dicht = d < 2600 ? .35 : d > 19300 ? .55 : 1; for (const [p, z, a, n] of [[.16, .75, .5, 1], [.34, 1.15, .72, 2]]) { const vy = (cy - TOP) * p, H = 190 * z; for (let i = Math.floor((vy - 240 * z) / H); i * H < vy + VH + 60; i++) for (let k = 0; k < 2; k++) { if (hz(i, k + n * 7) > dicht * .8) continue; const y = i * H - vy + hz(i, k + n) * 90, dz = (y - VH * .4) / p * .25 + d; c.globalAlpha = a; const im = wolke(tonBei(dz + (hz(i, 9) - .5) * 700), (i * 3 + k + 90) % 3), b = 440 * z, x = ((hz(i, k + n * 3 + 20) * (VW + b) + t * (6 + n * 5)) % (VW + b)) - b; c.drawImage(im, x, y, b, 240 * z); } } c.globalAlpha = 1;
  // Partner fliegen in der Ferne vorbei
  for (const [pd, s, art, logo, f] of PARTNERFLUG) { const y = VH * .5 + (pd - d) * .5 - (pd > 21500 && VH > VW ? 260 : 0); if (y < -330 || y > VH + 330) continue; const weg = pd < 5000 ? wx(d, 4900, 5500) : pd < 17000 ? 1 - wx(d, 14150, 14700) + wx(d, 16650, 16950) : 1 - wx(d, 18600, 19100); if (weg > .98) continue; const eng = VW < 860, x = VW / 2 + (s ? 1 : -1) * Math.min(270, VW * .255) + S_(t * .35 + pd) * (G.calm ? 0 : 16) + (s ? 1 : -1) * weg * VW * .9; if (art === 'b') { const z = .82; c.drawImage(huelle(f), x - 160 * z, y - 190 * z, 320 * z, 440 * z); schild(c, logo, x, y - 34, 196); } else { const z = eng ? .62 : .72; c.drawImage(schiff(f), x - 280 * z, y - 118 * z, 560 * z, 270 * z); schild(c, logo, x + 8, y, 200, 74); } }
}

// ---------- Zeichnen der Gegenstände ----------
function symbol(c, k, s = 1) { // die fünf Teile des Ausstiegsplans, Mitte 0,0
  c.save(); c.scale(s, s); c.lineCap = 'round';
  if (k === 'frist') { c.beginPath(); c.roundRect(-22, -18, 44, 40, 6); inkPath(c, '#fff', 3.4); c.beginPath(); c.roundRect(-22, -20, 44, 14, [6, 6, 0, 0]); inkPath(c, '#e5533d', 3.4); c.lineWidth = 4; c.beginPath(); for (const x of [-11, 11]) { c.moveTo(x, -26); c.lineTo(x, -16); } c.stroke(); c.strokeStyle = '#e5533d'; c.lineWidth = 5; c.beginPath(); c.moveTo(-9, 7); c.lineTo(-2, 14); c.lineTo(11, 0); c.stroke(); }
  if (k === 'export') { c.beginPath(); c.moveTo(-18, -24); c.lineTo(8, -24); c.lineTo(20, -12); c.lineTo(20, 22); c.lineTo(-18, 22); c.closePath(); inkPath(c, '#fff', 3.4); c.beginPath(); c.moveTo(8, -24); c.lineTo(8, -12); c.lineTo(20, -12); c.stroke(); c.beginPath(); c.moveTo(-5, -9); c.lineTo(5, -9); c.lineTo(5, 3); c.lineTo(13, 3); c.lineTo(0, 17); c.lineTo(-13, 3); c.lineTo(-5, 3); c.closePath(); inkPath(c, '#2f8fe0', 3); }
  if (k === 'stecker') { for (const q of [-1, 1]) { c.save(); c.scale(q, 1); c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.moveTo(20, 0); c.lineTo(29, 0); c.stroke(); c.beginPath(); c.roundRect(4, -14, 18, 28, 6); inkPath(c, q > 0 ? '#8d5bd0' : '#ffb52e', 3.4); c.restore(); } c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-4, -6); c.lineTo(4, -6); c.moveTo(-4, 6); c.lineTo(4, 6); c.stroke(); }
  if (k === 'backup') { for (const y of [14, 0, -14]) { c.beginPath(); c.moveTo(-21, y - 5); c.lineTo(-21, y + 5); c.ellipse(0, y + 5, 21, 8, 0, Math.PI, 0, true); c.lineTo(21, y - 5); c.closePath(); inkPath(c, '#5fb83a', 3.2); } c.beginPath(); c.ellipse(0, -19, 21, 8, 0, 0, 7); inkPath(c, '#c4f29a', 3.2); }
  if (k === 'schule') { c.beginPath(); c.moveTo(-14, -4); c.lineTo(-14, 11); c.quadraticCurveTo(0, 21, 14, 11); c.lineTo(14, -4); c.closePath(); inkPath(c, '#c94a86', 3.2); c.beginPath(); c.moveTo(0, -20); c.lineTo(28, -7); c.lineTo(0, 6); c.lineTo(-28, -7); c.closePath(); inkPath(c, '#ff7ab0', 3.4); c.lineWidth = 3; c.beginPath(); c.moveTo(0, -7); c.lineTo(22, -2); c.lineTo(22, 13); c.stroke(); c.beginPath(); c.arc(22, 15, 4, 0, 7); inkPath(c, '#ffcb2e', 2.4); }
  c.restore();
}
function fallTeil(G, q, x, y, t) { const { c } = G; c.save(); c.translate(x, y + S_(t * 3 + q.d) * 6); c.drawImage(G.coins[0], -92, -92, 184, 184); c.save(); c.rotate(t * .5); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 4; c.setLineDash([12, 13]); c.beginPath(); c.arc(0, 0, 53, 0, 7); c.stroke(); c.restore(); c.setLineDash([]); c.beginPath(); c.arc(0, 0, 41, 0, 7); inkPath(c, q.col, 4.5); c.beginPath(); c.arc(0, 0, 34, 0, 7); c.fillStyle = 'rgba(255,255,255,.4)'; c.fill(); symbol(c, q.k, 1.02); schrift(c, q.n, 0, 72, 23); c.restore(); }
function klausel(G, k) { // Vertragsblatt, quer gespannt
  const { c, t } = G, a = Math.max(k.a, G.cam.x - 60), b = Math.min(k.b, G.cam.x + G.VW + 60); if (b < a) return; const o = k.weg || 0; if (o > .9) return;
  const mx = k.hx ?? 480, sag = x => { const q = Math.max(0, 1 - Math.abs(x - mx) / 170); return S_(x * .018 + t * 1.6) * 3 + q * q * (k.beule || 0); };
  const stueck = (p, q, s) => { c.save(); if (o) { c.globalAlpha = 1 - o / .9; c.translate(s < 0 ? p : q, k.y); c.rotate(s * o * -.5); c.translate(-(s < 0 ? p : q), -k.y + o * 60); }
    c.beginPath(); c.moveTo(p, k.y - 30 + sag(p)); for (let x = p; x < q; x += 30) c.lineTo(x, k.y - 30 + sag(x)); c.lineTo(q, k.y - 30 + sag(q)); if (o && s < 0) for (let i = 0; i < 6; i++) c.lineTo(q + (i % 2 ? 16 : -8), k.y - 18 + i * 12); c.lineTo(q, k.y + 40 + sag(q)); for (let x = q; x > p; x -= 30) c.lineTo(x, k.y + 40 + sag(x)); c.lineTo(p, k.y + 40 + sag(p)); if (o && s > 0) for (let i = 5; i >= 0; i--) c.lineTo(p + (i % 2 ? 8 : -16), k.y - 18 + i * 12); c.closePath(); inkPath(c, '#fff8e4', 4.5); c.clip();
    c.fillStyle = 'rgba(190,150,110,.25)'; c.fillRect(p, k.y + 24, q - p, 40); c.strokeStyle = '#b9ada0'; c.lineWidth = 3; c.setLineDash([46, 9, 28, 9, 70, 12]); c.beginPath(); for (const y of [-18, 27]) { c.moveTo(Math.max(p, k.a) - 20, k.y + y); c.lineTo(q + 10, k.y + y); } c.stroke(); c.setLineDash([]);
    if (!o) { const h = Math.max(150, 11 * k.t.length), x = G.clamp((k.a + k.b) / 2, G.cam.x + h, Math.max(G.cam.x + h, G.cam.x + G.VW - h)); c.fillStyle = '#fff8e4'; c.fillRect(x - h, k.y - 26, h * 2, 60); c.fillStyle = '#c1272d'; c.textAlign = 'center'; c.font = '34px "Lilita One",Impact,sans-serif'; c.fillText(k.t, x, k.y + 17); for (const e of [-1, 1]) c.fillText('§', x + e * (h - 14), k.y + 17); } c.restore(); };
  if (o) { if (mx > a) stueck(a, mx, -1); if (mx < b) stueck(mx, b, 1); } else stueck(a, b, 0);
}
function riegel(G, r) { // Kabelstrang von der Seite
  const { c, t } = G, li = r.a < 0, e = li ? r.b : r.a, a = li ? Math.max(r.a, G.cam.x - 40) : e, b = li ? e : Math.min(r.b, G.cam.x + G.VW + 40); if (b <= a) return; c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  [['#3f57bd', 0], ['#e5322d', 2.1], ['#ffb52e', 4.2]].forEach(([col, ph]) => { c.beginPath(); for (let x = a; ; x = Math.min(b, x + 14)) { const y = r.y + S_(x * .045 + ph) * 13 + S_(t * 1.5 + x * .01) * 3; x === a ? c.moveTo(x, y) : c.lineTo(x, y); if (x >= b) break; } c.strokeStyle = INK; c.lineWidth = 17; c.stroke(); c.strokeStyle = col; c.lineWidth = 11; c.stroke(); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2.6; c.stroke(); });
  c.translate(e, r.y); c.scale(li ? 1 : -1, 1); c.beginPath(); c.roundRect(-20, -25, 42, 50, 10); inkPath(c, '#3a3550', 4.5); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(-12, -18, 26, 7); for (const y of [-11, 11]) { c.beginPath(); c.roundRect(22, y - 4, 20, 8, 3); inkPath(c, '#dfe4f2', 3); } if (S_(t * 7) > .2) { c.strokeStyle = '#fff3a0'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(46, -10); c.lineTo(54, -3); c.lineTo(47, 2); c.lineTo(56, 10); c.stroke(); } c.restore();
}
const BLITZ = { per: 3.5, warn: 1.1, an: .42 }, SPERRE = { per: 3.4, warn: .8, an: 1.05 }; // Ablauf: Pause, Warnung, Blitz
const lage = (B, z) => { const q = z % B.per, w0 = B.per - B.an - B.warn; return q > B.per - B.an ? 2 : q > w0 ? 1 + (q - w0) / B.warn * .99 : 0; };
function zacken(c, x0, y0, x1, y1, i, dick) { const n = 9, dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy); c.beginPath(); for (let k = 0; k <= n; k++) { const q = k / n, e = k && k < n ? (hz(k, i) - .5) * 62 : 0; c[k ? 'lineTo' : 'moveTo'](x0 + dx * q - dy / l * e, y0 + dy * q + dx / l * e); } c.lineJoin = 'miter'; for (const [col, w] of [['rgba(255,214,90,.45)', dick * 2.6], [INK, dick * 1.5], ['#ffd23e', dick], ['#fffbe0', dick * .45]]) { c.strokeStyle = col; c.lineWidth = w; c.stroke(); } }
function boese(c, x, y, s, wach, dir) { c.save(); c.translate(x, y); c.scale(s, s); eyes(c, 0, 0, 13, dir, wach ? '#fff3a0' : '#e9ecfa'); c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-31, -20); c.lineTo(-6, -11); c.moveTo(31, -20); c.lineTo(6, -11); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(-14, 29); c.quadraticCurveTo(0, wach ? 18 : 22, 14, 29); c.stroke(); c.restore(); }
function gewitter(G, k) {
  const { c, t } = G, z = lage(BLITZ, G.w.f.t + k.off), b = 270, zit = z ? S_(t * 50) * 3 : 0; if (z >= 1 && z < 2) { const q = z - 1; c.strokeStyle = `rgba(255,226,110,${.35 + q * .6})`; c.lineWidth = 5; c.setLineDash([15, 13]); c.lineDashOffset = -t * 90; for (const s of [-46, 46]) { c.beginPath(); c.moveTo(k.x + s, k.y + 56); c.lineTo(k.x + s, k.y + 440); c.stroke(); } c.setLineDash([]); c.fillStyle = `rgba(255,226,110,${.05 + q * .17})`; c.fillRect(k.x - 46, k.y + 50, 92, 390); }
  if (z === 2) { zacken(c, k.x, k.y + 40, k.x, k.y + 440, G.calm ? 1 : t * 16 | 0, 17); }
  c.drawImage(wolke('sturm', 1, 5), k.x - b / 2 + zit, k.y - 78, b, 147); if (z >= 1 && (z === 2 || !G.calm && S_(t * 34) > 0)) { c.globalAlpha = .4; c.drawImage(wolke('tag', 1, 5), k.x - b / 2 + zit, k.y - 78, b, 147); c.globalAlpha = 1; } boese(c, k.x + zit, k.y - 2, 1, z >= 1, G.clamp((G.P.x - k.x) / 200, -1, 1));
}
function schranke(G, s) {
  const { c, t } = G, z = lage(SPERRE, G.w.f.t + s.off), y = s.y; if (z >= 1 && z < 2) { c.strokeStyle = `rgba(255,226,110,${.4 + (z - 1) * .6})`; c.lineWidth = 5; c.setLineDash([16, 14]); c.lineDashOffset = -t * 100; c.beginPath(); for (const e of [-20, 20]) { c.moveTo(70, y + e); c.lineTo(890, y + e); } c.stroke(); c.setLineDash([]); } if (z === 2) { zacken(c, 60, y, 480, y, G.calm ? 2 : t * 15 | 0, 15); zacken(c, 480, y, 900, y, G.calm ? 5 : (t * 15 | 0) + 7, 15); }
  for (const x of [52, 908]) { const q = z ? S_(t * 50 + x) * 3 : 0; c.drawImage(wolke('sturm', 0, 5), x - 120 + q, y - 76, 240, 131); boese(c, x + (x < 480 ? 26 : -26) + q, y - 4, .86, z >= 1, x < 480 ? 1 : -1); }
  if (z < 1) { const k = z ? 0 : 1; c.globalAlpha = .75 * k; schrift(c, 'FREI', 480, y + 10, 30, '#8be04e'); c.globalAlpha = 1; }
}
function flieger(c, f, t) { c.save(); c.translate(f.x, f.y); c.scale(f.v < 0 ? -1 : 1, 1); if (f.weg) { c.globalAlpha = Math.max(0, 1 - f.weg * 1.6); c.rotate(f.weg * 9); } else c.rotate(S_(t * 4 + f.nr) * .1); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, -8); c.lineTo(-72, -9); c.moveTo(-38, 8); c.lineTo(-62, 8); c.stroke(); c.beginPath(); c.moveTo(42, 0); c.lineTo(-36, -28); c.lineTo(-22, 2); c.closePath(); inkPath(c, '#fff', 3.6); c.beginPath(); c.moveTo(42, 0); c.lineTo(-22, 2); c.lineTo(-30, 23); c.closePath(); inkPath(c, '#ffd4c4', 3.6); c.beginPath(); c.moveTo(42, 0); c.lineTo(-22, 2); c.lineTo(-13, 14); c.closePath(); inkPath(c, '#ffb09a', 3); c.save(); c.transform(1, .33, 0, 1, 0, 0); c.fillStyle = '#c1272d'; c.font = '14px "Lilita One",Impact,sans-serif'; c.textAlign = 'center'; c.translate(-5, -4); c.scale(f.v < 0 ? -1 : 1, 1); c.fillText('%', 0, 0); c.restore(); c.restore(); }
function ring(c, r, vorn, t) { const k = r.ok ? r.ok : 0; if (k > .5) return; c.save(); c.translate(r.x, r.y); c.scale(1 + k * 1.1, 1 + k * 1.1); c.globalAlpha = 1 - k * 2; for (const [col, l] of [[INK, 21], [r.ok ? '#8be04e' : '#ffcb2e', 14], ['#fff3b0', 4]]) { c.strokeStyle = col; c.lineWidth = l; c.beginPath(); c.ellipse(0, l === 4 ? -3 : 0, 98, 27, 0, vorn ? 0 : Math.PI, vorn ? Math.PI : PI2); c.stroke(); } if (vorn) for (let i = 0; i < 4; i++) { const a = (t * .7 + i / 4) % 1 * Math.PI; c.fillStyle = '#fff'; c.beginPath(); c.arc(C_(a) * 98, S_(a) * 27 - 2, 4.4, 0, 7); c.fill(); } c.restore(); }
function taube(G, b) { const { c, t } = G, s = b.x > G.P.x ? -1 : 1; if (b.q) fallTeil(G, b.q, b.x, b.y + 58, t); c.save(); c.translate(b.x, b.y - 10); c.scale(s, 1); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-6, 14); c.lineTo(-6, 34); c.moveTo(6, 14); c.lineTo(6, 34); c.stroke(); const f = S_(t * 13); c.beginPath(); c.moveTo(-30, 2); c.lineTo(-58, -6); c.lineTo(-54, 12); c.closePath(); inkPath(c, '#cfd8ea', 3.4); c.beginPath(); c.ellipse(0, 0, 36, 20, -.12, 0, 7); inkPath(c, '#f4f7fd', 3.6); c.beginPath(); c.arc(31, -18, 15, 0, 7); inkPath(c, '#f4f7fd', 3.6); c.fillStyle = '#f4f7fd'; c.fillRect(16, -14, 16, 12); c.beginPath(); c.moveTo(44, -20); c.lineTo(60, -14); c.lineTo(44, -11); c.closePath(); inkPath(c, '#ff9a2e', 3); c.fillStyle = INK; c.beginPath(); c.arc(35, -21, 3.4, 0, 7); c.fill(); c.beginPath(); c.moveTo(17, -30); c.quadraticCurveTo(31, -42, 45, -29); c.closePath(); inkPath(c, '#0f6f78', 3); c.beginPath(); c.moveTo(-16, -6); c.quadraticCurveTo(-24, -20 - f * 34, -2, -20 - f * 42); c.quadraticCurveTo(16, -16 - f * 14, 14, -4); c.closePath(); inkPath(c, '#dfe6f4', 3.6); c.restore(); }
function verkaeufer(G, h) { // die fremde Wolke will Dave zurück
  const { c, t, P } = G, x = h.x, y = h.y - 150; c.save(); if (h.aus) c.globalAlpha = Math.max(0, 1 - h.aus / 2.6);
  for (const s of [-1, 1]) { const gx = x + s * 200, gr = h.aus ? S_(t * 9) * 26 : 0, hx = h.aus ? gx + s * 60 : P.x + s * (74 + S_(t * 5 + s) * 14), hy = h.aus ? y - 130 + gr * s : Math.min(h.y + 40, P.y - 96) + S_(t * 6 + s) * 12; tentacle(c, gx - s * 30, y + 40, gx + s * 60, y + 70, hx + s * 70, hy - 90, hx, hy, 30, 17, '#c9a6e8', '#e9d8ff', t + s); c.beginPath(); c.arc(hx, hy, 27, 0, 7); inkPath(c, '#fff', 4); c.lineCap = 'round'; for (const a of [-.7, 0, .7]) { const u = hx - s * S_(a) * 22, v = hy + 20 + C_(a) * 13; c.strokeStyle = INK; c.lineWidth = 17; c.beginPath(); c.moveTo(hx, hy + 6); c.lineTo(u, v); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 9.5; c.stroke(); } }
  c.drawImage(wolke('lila', 0, 5), x - 330, y - 200, 660, 360); eyes(c, x, y - 34, 31, G.clamp((P.x - x) / 200, -1, 1)); c.strokeStyle = INK; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 66, y - 88 + (h.aus ? -10 : 8)); c.lineTo(x - 18, y - 84 - (h.aus ? -4 : 6)); c.moveTo(x + 66, y - 88 + (h.aus ? -10 : 8)); c.lineTo(x + 18, y - 84 - (h.aus ? -4 : 6)); c.stroke();
  c.beginPath(); if (h.aus) { c.moveTo(x - 34, y + 42); c.quadraticCurveTo(x, y + 22, x + 34, y + 42); c.lineWidth = 7; c.stroke(); } else { c.moveTo(x - 66, y + 16); c.quadraticCurveTo(x, y + 34, x + 66, y + 16); c.quadraticCurveTo(x + 50, y + 76, x, y + 78); c.quadraticCurveTo(x - 50, y + 76, x - 66, y + 16); c.closePath(); inkPath(c, '#fff', 5); c.lineWidth = 3; c.beginPath(); for (const e of [-40, -20, 0, 20, 40]) { c.moveTo(x + e, y + 24); c.lineTo(x + e * .9, y + 74 - Math.abs(e) * .3); } c.stroke(); }
  c.beginPath(); c.moveTo(x, y + 104); c.lineTo(x - 52, y + 82); c.lineTo(x - 52, y + 128); c.closePath(); inkPath(c, '#e5533d', 4.5); c.beginPath(); c.moveTo(x, y + 104); c.lineTo(x + 52, y + 82); c.lineTo(x + 52, y + 128); c.closePath(); inkPath(c, '#e5533d', 4.5); c.beginPath(); c.arc(x, y + 105, 12, 0, 7); inkPath(c, '#ffcb2e', 4); c.restore();
  const s = h.aus ? 'Na gut. Mach es gut!' : RUFE[(h.t / 2.1 | 0) % RUFE.length], q = h.aus ? 1 : Math.min(1, h.t % 2.1 * 6); if (!h.aus || h.aus < 2) { const rechts = P.x < 480, bx = G.clamp(P.x + (rechts ? 230 : -230), G.cam.x + 130, G.cam.x + G.VW - 190), by = Math.max(P.y - 60, G.cam.y + 150); c.save(); c.translate(bx, by); c.scale(q, q); F(c, 24); const l = c.measureText(s).width / 2 + 18; c.beginPath(); c.roundRect(-l, -24, l * 2, 48, 18); c.moveTo(-10, -23); c.lineTo(rechts ? -26 : 26, -46); c.lineTo(10, -23); inkPath(c, '#fff', 3.6); c.fillStyle = '#fff'; c.fillRect(-9, -22, 18, 6); c.fillStyle = '#7a2f9a'; c.textAlign = 'center'; c.fillText(s, 0, 8); c.restore(); }
}
function schirmBild(c, o, t) { // Fallschirm mit neutralen Streifen, Ursprung = Körpermitte
  const s = Math.min(1, o) * (1 + S_(Math.min(1, o) * Math.PI) * .16), y0 = -142 * (.45 + .55 * s), b = 122 * (.16 + .84 * s), h = 82 * (.5 + .5 * s); c.save(); c.strokeStyle = INK; c.lineWidth = 2.2; c.beginPath(); for (const q of [-.98, -.58, -.2, .2, .58, .98]) { c.moveTo(q * b, y0 + 2); c.lineTo(q < 0 ? -22 : 22, -62); } c.stroke();
  const p = new Path2D(), z = 7; p.moveTo(-b, y0); p.bezierCurveTo(-b * .98, y0 - h * 1.32, b * .98, y0 - h * 1.32, b, y0); for (let i = z; i > 0; i--) { const x1 = -b + 2 * b * (i - 1) / z, x0 = -b + 2 * b * i / z; p.quadraticCurveTo((x0 + x1) / 2, y0 - 15 + S_(t * 9 + i) * 2, x1, y0); } p.closePath();
  c.fillStyle = '#fff6e0'; c.fill(p); c.save(); c.clip(p); const F_ = ['#ff7a45', '#fff6e0', '#2f9fa8', '#fff6e0', '#2f9fa8', '#fff6e0', '#ff7a45']; for (let i = 0; i < z; i++) { const u = -b + 2 * b * i / z, v = u + 2 * b / z; c.fillStyle = F_[i]; c.beginPath(); c.moveTo(0, y0 - h * 1.02); c.quadraticCurveTo(u * 1.06, y0 - h * .8, u, y0 + 6); c.lineTo(v, y0 + 6); c.quadraticCurveTo(v * 1.06, y0 - h * .8, 0, y0 - h * 1.02); c.fill(); }
  c.fillStyle = 'rgba(40,10,50,.16)'; c.beginPath(); c.ellipse(-b * .8, y0, b * .6, h, .2, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(b * .34, y0 - h * .76, b * .24, h * .1, .28, 0, 7); c.fill(); c.restore(); c.strokeStyle = INK; c.lineWidth = 4; c.lineJoin = 'round'; c.stroke(p); c.restore();
}
function landeplatz(G) {
  const { c, t, P, w } = G; c.drawImage(wiese(), -400, BODEN - 400); if (G.cam.x < -400 || G.cam.x + G.VW > 1360) { for (const [x, b] of [[G.cam.x - 40, -400 - G.cam.x + 40], [1360, G.cam.x + G.VW - 1320]]) if (b > 0) { c.fillStyle = '#8ccb3f'; c.fillRect(x, BODEN, b, 44); c.fillStyle = '#6e4632'; c.fillRect(x, BODEN + 44, b, 700); } } if (G.VH > G.VW || G.cam.y + G.VH > BODEN + 356) { c.fillStyle = '#4a2c28'; c.fillRect(G.cam.x - 40, BODEN + 356, G.VW + 80, 500); }
  for (let i = 0; i < 4; i++) for (let k = 0; k < 6; k++) { c.fillStyle = S_(t * 5 + i * 2 + k * 1.3) > 0 ? '#8be04e' : '#ffcb2e'; for (const e of [0, 10]) c.fillRect(728 + i * 76 + e, BODEN - 124 + k * 21, 5, 5); }
  // Windsack
  const wv = windBei(w, P.y, w.f.t) || 40; c.beginPath(); c.roundRect(668, BODEN - 200, 8, 204, 3); inkPath(c, '#cfd3e2', 3); c.save(); c.translate(672, BODEN - 192); c.scale(wv < 0 ? -1 : 1, 1); c.rotate(.5 - Math.min(.45, Math.abs(wv) / 220) + S_(t * 6) * .05); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(i * 19, -13 + i * 2); c.lineTo(i * 19 + 19, -11 + i * 2); c.lineTo(i * 19 + 19, 11 - i * 2); c.lineTo(i * 19, 13 - i * 2); c.closePath(); inkPath(c, i % 2 ? '#fff' : '#ff7a45', 3); } c.restore();
  // Punktrichter
  const W_ = w.f.note; [[186, 0], [230, 1], [274, 2]].forEach(([x, i]) => { drawPenguin(c, x, BODEN - (W_ ? Math.abs(S_(t * 8 + i)) * 14 : 0), 1.15, W_ ? t : t * .3 + i); if (W_) { const y = BODEN - 92 - Math.abs(S_(t * 8 + i)) * 14; c.beginPath(); c.roundRect(x - 23, y - 24, 46, 46, 7); inkPath(c, '#fff', 3.6); c.fillStyle = '#d24600'; F(c, 29); c.textAlign = 'center'; c.fillText(W_[i], x, y + 10); } });
  // Landekissen mit Zielscheibe
  const s = w.f.druck || 0; c.save(); c.translate(ZX, BODEN); c.scale(1 + s * .05, 1 - s * .16); const h = BODEN - KISSEN; c.fillStyle = 'rgba(30,50,10,.3)'; c.beginPath(); c.ellipse(0, 4, 208, 12, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-184, -h + 8); c.quadraticCurveTo(-216, -h / 2, -186, 0); c.lineTo(186, 0); c.quadraticCurveTo(216, -h / 2, 184, -h + 8); c.closePath(); inkPath(c, G2(c, -h, 0, '#ff9a5c', '#d8542c'), 5); c.beginPath(); c.ellipse(0, -h + 4, 188, 21, 0, 0, 7); inkPath(c, '#fff', 5); for (const [r, col] of [[134, '#e5322d'], [84, '#fff'], [36, '#e5322d']]) { c.beginPath(); c.ellipse(0, -h + 4, r, r * .112, 0, 0, 7); c.fillStyle = col; c.fill(); } c.restore(); schild(c, 'finsoz', ZX, BODEN - 34 + s * 6, 214, 56);
}
const rechts = [['erna', 800, -1], ['jonas', 720, -1], ['demir', 30, 1]];

// ---------- Spielregeln ----------
const windBei = (w, y, t) => { const d = y - TOP; for (const [a, b, v] of WIND) if (d > a && d < b) return v * Math.min(1, (d - a) / 90, (b - d) / 90); if (d > 21150) return S_(t * .55) * 74; return 0; };
const fehlt = w => w.f.teile.filter(q => !q.got).length;
function hol(G, q, x, y) { const { w, st } = G; q.got = 1; q.miss = 0; st.plan = (st.plan || 0) + 1; G.fx('letter'); G.quake(4); G.word(x, y - 70, q.n.toUpperCase() + '!'); G.burst(x, y, 24, [q.col, '#fff', '#ffcb2e'], 380); G.plus(x, y + 20, 100); G.toast(q.t + (st.plan === 5 ? ' Der Plan ist komplett!' : ''), 6200); if (st.plan === 5) G.fx('free'); G.hudQ(); }
function init(G) {
  const y = d => TOP + d, w = G.w; w.f = {
    t: 0, off: .5, teile: TEILE.map(q => ({ ...q, y: y(q.d), got: 0, miss: 0 })), klauseln: KLAUSELN.map(([d, a, b, t]) => ({ y: y(d), a, b, t, beule: 0 })), riegel: RIEGEL.map(([d, a, b]) => ({ y: y(d), a, b })),
    knaeuel: KNAEUEL.map(([d, x, r, p, per], i) => ({ y: y(d), x, x0: x, r, p, per, i })), wolken: WOLKEN.map(([d, x, off]) => ({ y: y(d), x, off })), schranken: SCHRANKEN.map(([d, off]) => ({ y: y(d), off })), staffeln: STAFFELN.map(([d, v, n]) => ({ y: y(d), v, n, L: null })),
    ringe: RINGE.flatMap((R, g) => R.map(([d, x], i) => ({ y: y(d), x, g, i, n: R.length }))), kette: 0, tipps: TIPPS.map(([d, a, b]) => ({ y: y(d), a, b })), taube: null, pause: 1, hatz: null, note: null, druck: 0
  }; for (const g of w.cages) { g.x0 = g.x; g.y0 = g.y; }
}
function spawn(G, i) {
  const { P, w } = G, f = w.f; Object.assign(P, { deck: i < 0, offen: 0, ang: i < 0 ? 0 : 1.1, dir: 1, ground: i < 0, hoch: 0, sturz: 0, mitte: P.y - 42 }); f.hatz = null; f.taube = null; f.pause = 1; f.kette = 0; if (Snd.track === 'fallhatz') Snd.play('fall');
  for (const k of f.klauseln) if (k.y > P.y) { k.weg = 0; k.beule = 0; } for (const s of f.staffeln) if (s.y > P.y) s.L = null; for (const r of f.ringe) if (r.y > P.y && !r.ok) r.vorbei = 0; for (const t of f.tipps) if (t.y > P.y) t.da = 0;
}
function step(G, dt) {
  const { P, w, inp, press, st } = G, f = w.f, d = P.y - TOP; P.on = null; P.h = 62; P.vor = P.y; f.druck = Math.max(0, f.druck - dt * 3);
  if (P.won) { P.offen = Math.max(0, P.offen - dt * 2.4); P.ang = 0; P.ground = true; P.st = 'dance'; P.vx = P.vy = 0; return; }
  if (press.hit && P.hitT > .32) { P.hitT = 0; P.hits = new Set(); G.fx('punch'); }
  if (inp.x && P.lock <= 0 && P.hitT > .2) P.dir = Math.sign(inp.x);
  if (P.deck) { // auf der fremden Wolke: laufen und abspringen
    if (P.lock <= 0) P.vx = G.appr(P.vx, inp.x * 330, 2600 * dt); P.x = G.clamp(P.x + P.vx * dt, 40, 900); if (press.jump) P.buf = .14; if (P.ground && P.buf > 0) { P.buf = 0; P.vy = P.x > 560 ? -860 : -620; P.ground = false; P.sx = .75; P.sy = 1.25; G.fx(P.x > 560 ? 'spring' : 'jump'); if (P.x > 560) { G.word(P.x, P.y - 110, 'ABSPRUNG!', '#8be04e'); P.vx = 330; } }
    P.vy += 1900 * dt; const oy = P.y; P.y += P.vy * dt; const auf = P.x < 636; P.ground = false; if (auf && oy <= TOP + 4 && P.y >= TOP) { if (P.vy > 300) G.dust(P.x, TOP, 6); P.y = TOP; P.vy = 0; P.ground = true; }
    P.ph += Math.abs(P.vx) * dt / 23; P.k = P.hitT / .3; P.st = P.hitT < .3 ? 'punch' : !P.ground ? (P.vy < 60 ? 'jump' : 'fall') : Math.abs(P.vx) > 50 ? 'run' : 'idle'; P.ang = 0; if (P.y > TOP + 36) { P.deck = 0; P.vy = Math.min(P.vy, 420); } return;
  }
  // ---- Flug
  const auf = !!inp.jump && !inp.down, stu = !!inp.down && !P.hoch; if (auf && !P.auf && P.offen < .3) { G.fx('glide'); P.sy = 1.2; P.sx = .84; } P.auf = auf; P.offen = G.appr(P.offen, auf || P.hoch ? 1 : 0, dt * 5.5); P.sturz = G.appr(P.sturz, stu ? 1 : 0, dt * 6);
  if (d < 420 && P.x < 660) P.x = Math.min(660, P.x + 500 * dt); // nicht hinter die Wolke fallen
  let ziel = stu ? V.sturz : auf ? V.schirm : V.frei; const A = AUFWIND, imA = P.x > A.x - 20 && P.x < A.x + A.b + 20 && d > A.d0 && d < A.d1; P.steigt = 0;
  if (imA && !stu) { if (auf) { ziel = G.clamp((A.d0 + 95 - d) * 4, -245, 108); P.steigt = 1; } else ziel = V.frei * .72; }
  if (P.hoch) { ziel = -640; P.inv = Math.max(P.inv, .3); if (d < 19300) { P.hoch = 0; f.pause = .2; } }
  P.vy = G.appr(P.vy, ziel, (P.vy > ziel ? (P.hoch ? 1900 : auf ? 1500 : 760) : P.vy < 0 ? 1250 : stu ? 1150 : 700) * dt); if (P.lock <= 0) P.vx = G.appr(P.vx, inp.x * (stu ? 200 : auf ? 250 : 335), (inp.x ? 1900 : 1500) * dt);
  const wv = windBei(w, P.y, f.t); P.x += (P.vx + wv * (stu ? .12 : auf ? 1 : .4)) * dt; P.y += P.vy * dt; if (P.x < 46 || P.x > FB - 46) { P.x = G.clamp(P.x, 46, FB - 46); if (P.vx * (P.x - 480) > 0) P.vx = 0; }
  const za = P.offen > .4 ? 0 : 1.12 + P.sturz * 1.42 - (P.hitT < .3 ? .7 : 0); P.ang += (za - P.ang) * Math.min(1, dt * 9); P.k = P.hitT / .3; P.st = P.hurtT ? 'hurt' : P.hitT < .3 ? 'punch' : P.offen > .4 ? 'glide' : 'fall';
  const kx = P.x, ky = P.y - 42;
  // Tipps zur rechten Zeit
  for (const t of f.tipps) if (!t.da && P.y > t.y) { t.da = 1; if (P.y < t.y + 700) G.toast(G.touch ? t.b : t.a, 4600); }
  // Klauseln: nur im Sturzflug
  for (const k of f.klauseln) if (!k.weg && P.vy > 0 && P.vor <= k.y - 26 && P.y > k.y - 26 && kx > k.a - 14 && kx < k.b + 14) { k.hx = kx; if (stu) { k.weg = .001; st.risse = (st.risse || 0) + 1; f.riss = (f.rissT > 0 ? f.riss : 0) + 1; f.rissT = 1.1; G.fx('hit'); Snd.noise(.22, .25, 1800); G.quake(7); G.stop(.03); G.word(kx, k.y - 60, ['RATSCH!', 'UND WEG!', 'DREIFACH!', 'ALLE!'][Math.min(3, f.riss - 1)], '#8be04e'); G.plus(kx + 90, k.y, 25 * f.riss); G.burst(kx, k.y, 16, ['#fff8e4', '#fff', '#c1272d'], 420, 500, 8); } else { P.y = k.y - 27; P.vy = -470; if (f.hatz) f.hatz.y = Math.min(f.hatz.y, P.y - 330); k.beule = 56; k.n = (k.n || 0) + 1; P.sy = .74; P.sx = 1.26; G.fx('spring'); G.word(kx, k.y - 70, 'BOING!', '#ff4d94'); G.toast(G.touch ? 'Zu langsam! Joystick runter halten, dann reißt die Klausel.' : 'Zu langsam! Pfeil runter halten, dann reißt die Klausel.', 2600); } }
  // Kabel
  for (const r of f.riegel) if (Math.abs(ky - r.y) < 42 && kx > r.a - 20 - (r.a > 0 ? 18 : 0) && kx < r.b + 20 + (r.b < 900 ? 18 : 0)) { if (G.hurt(kx < 480 && r.a < 0 ? r.b - 300 : r.a < 0 ? r.b - 300 : r.a + 300, 'Kabelsalat! Such die Lücke und schweb mit dem Schirm hindurch.')) P.vy = ky < r.y ? -400 : 240; }
  for (const k of f.knaeuel) if (Math.hypot(k.x - kx, k.y - ky) < k.r * .84 + 22) G.hurt(k.x);
  // Blitze
  for (const k of f.wolken) if (Math.abs(kx - k.x) < 44 && ky > k.y + 24 && ky < k.y + 452 && lage(BLITZ, f.t + k.off) === 2) G.hurt(k.x, 'Autsch! Gelbe Linien heißen: Hier schlägt gleich der Blitz ein.');
  for (const s of f.schranken) if (Math.abs(ky - s.y) < 40 && lage(SPERRE, f.t + s.off) === 2) G.hurt(kx + 1, 'Halt den Schirm offen, bis der Blitz aus ist. Dann flieg durch.');
  // Papierflieger
  for (const s of f.staffeln) if (s.L) for (const q of s.L) if (!q.weg) { const a = q.x - kx, b = q.y - ky; if (P.hitT < .26 && Math.abs(a) < 125 && Math.abs(b) < 115) { q.weg = .001; st.papier = (st.papier || 0) + 1; G.fx('hit'); G.word(q.x, q.y - 30, 'ZERKNÜLLT!', '#8be04e'); G.plus(q.x, q.y + 20, 30); G.burst(q.x, q.y, 10, ['#fff', '#ffd4c4'], 300); } else if (Math.abs(a) < 42 && Math.abs(b) < 40) G.hurt(q.x); }
  // Käfige am Ballon
  if (P.hitT < .26) for (const g of w.cages) if (g.open === undefined && Math.hypot(g.x - kx, g.y - 36 - ky) < 132) G.openCage(g);
  // Teile des Plans
  for (const q of f.teile) { if (q.got) continue; if (Math.abs(q.x - kx) < 66 && Math.abs(q.y - ky) < 74 && !q.miss) hol(G, q, q.x, q.y); else if (!q.miss && P.y > q.y + 330) q.miss = 1; }
  if (f.taube?.q && Math.hypot(f.taube.x - kx, f.taube.y + 50 - ky) < 92) { const b = f.taube; hol(G, b.q, b.x, b.y + 50); b.q = null; b.zeit = 0; }
  // Ringe
  for (const r of f.ringe) if (!r.ok && !r.vorbei && P.vor - 42 <= r.y && ky > r.y) { if (Math.abs(kx - r.x) < 96) { r.ok = .001; f.kette = r.i ? f.kette + 1 : 1; Snd.tone(520 * 2 ** (f.kette / 6), .22, 'triangle', .2); st.ringe = (st.ringe || 0) + 1; G.plus(r.x + 70, r.y - 20, f.kette * 20); G.burst(r.x, r.y, 12, ['#ffcb2e', '#fff'], 300); if (f.kette === r.n) { G.word(r.x, r.y - 80, 'ALLE RINGE!', '#ffcb2e'); G.plus(r.x, r.y + 40, 150); G.fx('free'); } else if (f.kette > 1) G.word(r.x - 60, r.y - 60, f.kette + ' IN FOLGE!'); } else { r.vorbei = 1; f.kette = -9; } if (r.i === 0 && !r.ok) f.kette = 0; }
  // Verfolgung
  const h = f.hatz; if (!h && d > 16880 && d < 18300) { f.hatz = { x: P.x, y: P.y - 760, t: 0 }; G.fx('boom'); G.quake(12); Snd.play('fallhatz'); G.toast(G.touch ? 'Die Wolke will dich zurück! Runter halten und weg hier!' : 'Die Wolke will dich zurück! Pfeil runter halten und weg hier!', 3600); }
  if (h && !h.aus) { if (d > 18860) { h.aus = .001; Snd.play('fall'); G.fx('win'); G.word(P.x, P.y - 120, 'ABGEHÄNGT!', '#8be04e'); G.plus(P.x, P.y, 200); } else if (P.y - h.y < 104 && P.inv <= 0) { h.y -= 460; G.hurt(P.x + 1, 'Nicht einwickeln lassen! Im Sturzflug bist du schneller.'); P.vy = 200; } }
  // Ohne vollständigen Plan geht es noch einmal nach oben
  if (d > 20960 && d < 21100 && !P.hoch && fehlt(w)) { P.hoch = 1; G.fx('spring'); G.word(P.x, P.y - 100, 'NOCH NICHT!', '#ffcb2e'); G.toast('Dein Plan hat noch Lücken. Der Aufwind trägt dich hoch, die Brieftaube bringt den Rest!', 5000); }
  // Landung
  const by = Math.abs(P.x - ZX) < 196 ? KISSEN : BODEN; if (P.y >= by && P.vy > 0) {
    P.y = by; if (P.vy > 190) { if (by === KISSEN) f.druck = 1; P.vy = -640; P.sy = .7; P.sx = 1.3; G.fx('spring'); G.dust(P.x, by, 10); G.word(P.x, by - 110, 'ZU SCHNELL!', '#ff4d94'); G.toast(G.touch ? 'Schirm gedrückt halten! Nur sanft gilt die Landung.' : 'Leertaste gedrückt halten! Nur sanft gilt die Landung.', 3000); }
    else { const a = Math.abs(P.x - ZX), [n, p, J] = a < 38 ? ['PUNKTLANDUNG!', 500, [10, 10, 10]] : a < 90 ? ['SUPER LANDUNG!', 300, [9, 10, 9]] : a < 196 ? ['GUTE LANDUNG!', 150, [8, 7, 8]] : ['GELANDET!', 50, [6, 7, 6]]; f.note = J; f.druck = .6; st.landung = p; P.ground = true; P.vx = P.vy = 0; G.dust(P.x, by, 14); G.win(); G.word(P.x, by - 190, n, '#ffcb2e'); G.plus(P.x + 110, by - 90, p); G.burst(ZX, by - 60, 40, ['#ff7a45', '#2f9fa8', '#ffcb2e', '#fff'], 620, 420, 8); }
  }
}
function after(G, dt) { // bewegt die Welt, auch nach einem Absturz
  const { w, P } = G, f = w.f, d = P.y - TOP; f.t += dt; f.rissT -= dt; for (const g of w.cages) if (g.open === undefined) { g.x = g.x0 + S_(f.t * .7 + g.y0) * 26; g.y = g.y0 + S_(f.t * 1.1 + g.x0) * 10; }
  for (const k of f.klauseln) { if (k.weg) k.weg += dt; if (k.beule) k.beule *= Math.max(0, 1 - dt * 7); } for (const r of f.ringe) if (r.ok) r.ok += dt; for (const k of f.knaeuel) if (k.p) k.x = k.x0 + S_(f.t / k.per * PI2) * k.p;
  for (const s of f.staffeln) { if (!s.L && !P.dead && P.y > s.y - 700 && P.y < s.y) { s.L = Array.from({ length: s.n }, (_, i) => ({ x: s.v > 0 ? -90 - i * 74 : 1050 + i * 74, y0: s.y + (i % 2 ? 1 : -1) * ((i + 1) >> 1) * 46, y: s.y, v: s.v * 265, nr: i })); G.fx('glide'); } if (s.L) for (const q of s.L) { q.x += q.v * dt; q.y = q.y0 + S_(f.t * 2.4 + q.nr) * 8; if (q.weg) { q.weg += dt; q.y0 += 240 * dt; } } }
  if (P.dead) { P.ang += dt * 5; return; }
  // Brieftaube bringt Verpasstes
  const ruhig = d > 5230 && d < 5700 || d > 9720 && d < 10050 || d > 14740 && d < 15100 || d > 18900 && d < 20950; let b = f.taube; if (!b) { f.pause -= dt; const q = ruhig && f.pause < 0 && !P.won ? f.teile.find(q => q.miss && !q.got) : null; if (q) { const s = P.x > 480 ? -1 : 1; f.taube = { q, x: P.x + s * 620, y: P.y + 320, zeit: 7, s }; G.fx('free'); G.toast('Die Brieftaube bringt dir: ' + q.n + '. Flieg hin!', 3200); } }
  else { b.zeit -= dt; if (d > 21100) b.zeit = Math.min(b.zeit, 0); if (b.q && b.zeit > 0) { const zx = G.clamp(P.x + b.s * 150 * Math.min(1, b.zeit / 5), 90, 870); b.x += (zx - b.x) * dt * 2.2; b.y += P.vy * dt + (P.y - 60 - b.y) * dt * 2.4; } else { b.x += b.s * 420 * dt; b.y += (P.vy * .6 - 160) * dt; if (b.zeit < -2) { f.taube = null; f.pause = .5; } } }
  const h = f.hatz; if (h) { h.t += dt; if (h.aus) { h.aus += dt; h.y += (V.frei * .6 - h.aus * 160) * dt; if (h.aus > 2.8) f.hatz = null; } else { const l = P.y - h.y; h.y += (l > 240 ? 760 : 284) * dt; h.x += (P.x - h.x) * dt * 1.6; } }
}
function cam(G, dt) {
  const { P, cam: k, VW, VH, w } = G, f = w.f, hoch = VH > VW; if (P.dead) return; const jagd = f.hatz && !f.hatz.aus, z = P.deck ? .6 : jagd ? (hoch ? .5 : .6) : P.hoch ? .6 : P.sturz > .5 ? (hoch ? .37 : .25) : P.offen > .5 ? .46 : hoch ? .4 : .31; f.off = dt ? f.off + (z - f.off) * Math.min(1, dt * 2.6) : z;
  const zx = VW >= FB ? (FB - VW) / 2 : G.clamp(P.x - VW / 2 + P.vx * .16, -30, FB - VW + 76); k.x = dt ? k.x + (zx - k.x) * Math.min(1, dt * 5) : zx; k.y = Math.min(P.y - VH * f.off, endCam(G)); if (P.deck) { const y = Math.min(P.y, TOP + 300) * .35 + TOP * .65 - VH * .6; k.y = P.y > TOP ? P.y - VH * f.off : y; }
}

// ---------- Bild ----------
const drin = (G, y, m = 160) => y > G.cam.y - m && y < G.cam.y + G.VH + m;
function back(G, vis) {
  const { c, t, w, P } = G, f = w.f, cx = G.cam.x, cy = G.cam.y;
  if (drin(G, TOP + 200, 700)) c.drawImage(insel(), -420, TOP - 300);
  if (cy + G.VH > BODEN - 700) { landeplatz(G); for (const [who, x, dir] of rechts) if (vis(x)) drawPerson(c, { who, x, y: BODEN, dir, done: P.won ? 1 : 0, want: 'akte' }, t); }
  // Aufwind
  const A = AUFWIND; if (cy + G.VH > TOP + A.d0 - 100 && cy < TOP + A.d1 + 100) { const y0 = TOP + A.d0, y1 = TOP + A.d1; c.fillStyle = G2(c, y0, y1, 'rgba(255,240,190,0)', 'rgba(255,226,150,.42)'); c.fillRect(A.x, y0, A.b, y1 - y0); c.strokeStyle = 'rgba(255,250,225,.8)'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 15; i++) { const y = y1 - ((t * 270 + i * 137) % (y1 - y0)), x = A.x + 24 + (i * 83) % (A.b - 48); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 11, y - 26, x, y - 52); c.quadraticCurveTo(x - 9, y - 72, x, y - 90); c.stroke(); } c.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 3; i++) { const y = y1 - ((t * 200 + i * 340) % (y1 - y0)); c.beginPath(); c.moveTo(A.x + 160, y - 34); c.lineTo(A.x + 194, y); c.lineTo(A.x + 160, y - 13); c.lineTo(A.x + 126, y); c.closePath(); c.fill(); } }
  for (const g of w.checks) if (drin(G, g.y)) { c.drawImage(wolke('tag', 2, 5), g.x - 130, g.y - 60, 260, 142); }
  for (const g of w.cages) if (drin(G, g.y, 420)) { const x = g.open === undefined ? g.x : g.x, y = g.y - (g.open ? g.open * 150 : 0); c.strokeStyle = INK; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x - 16, y - 116); c.lineTo(x, y - 72); c.lineTo(x + 16, y - 116); c.stroke(); c.save(); c.beginPath(); c.rect(x - 90, y - 330, 180, 214); c.clip(); c.drawImage(huelle(w.cages.indexOf(g) * 2 % 5), x - 98, y - 324, 196, 270); c.restore(); }
  for (const r of f.ringe) if (drin(G, r.y)) ring(c, r, false, t);
  for (const k of f.knaeuel) if (drin(G, k.y)) { if (k.p) { c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; c.setLineDash([4, 12]); c.lineCap = 'round'; c.beginPath(); c.moveTo(k.x0 - k.p, k.y); c.lineTo(k.x0 + k.p, k.y); c.stroke(); c.setLineDash([]); } c.save(); c.translate(k.x, k.y); c.rotate(S_(t * .8 + k.i) * .5); const z = k.r / 78 * 200; c.drawImage(knaeuel(k.i % 3), -z / 2, -z / 2, z, z); c.restore(); eyes(c, k.x, k.y - 4, k.r * .15, G.clamp((P.x - k.x) / 160, -1, 1)); }
  for (const k of f.wolken) if (drin(G, k.y + 200, 380)) gewitter(G, k); for (const s of f.schranken) if (drin(G, s.y)) schranke(G, s);
  for (const r of f.riegel) if (drin(G, r.y)) riegel(G, r); for (const q of f.teile) if (!q.got && !q.miss && drin(G, q.y)) fallTeil(G, q, q.x, q.y, t);
  if (f.hatz) verkaeufer(G, f.hatz); for (const k of f.klauseln) if (drin(G, k.y)) klausel(G, k);
}
function figur(G) {
  const { c, P, t, w } = G; if (P.won && P.offen > 0) { c.save(); c.globalAlpha = P.offen; c.translate(P.x - (1 - P.offen) * 130, P.y - 42 + (1 - P.offen) * 90); c.rotate(-(1 - P.offen) * 1.2); schirmBild(c, 1, t); c.restore(); }
  const nei = P.offen > .4 ? G.clamp(P.vx / 1100 + windBei(w, P.y, w.f.t) / 1300, -.34, .34) + S_(t * 2.6) * (G.calm ? 0 : .05) : 0; c.save(); c.translate(P.x, P.y - 42);
  if (!P.won) { c.rotate(nei); if (P.offen > .02) schirmBild(c, P.offen, t); if (P.offen <= .4 && !P.deck) c.translate(0, S_(t * 7) * 2.5); c.rotate(P.ang * P.dir); }
  if (!P.deck && !P.won) { c.save(); c.scale(P.dir, 1); c.beginPath(); c.roundRect(-29, -20, 17, 34, 7); inkPath(c, '#ff7a45', 3); c.restore(); } // Schirmrucksack
  const sway = G.clamp(P.vy / 90, -3, 6); if (P.st === 'glide' && !P.dead) { // die Haltung bringt ihren eigenen kleinen Schirm mit: Haare aus der ruhigen Haltung, darunter die Arme an den Leinen
    c.save(); c.beginPath(); c.rect(-90, -160, 180, 88); c.clip(); G.figur(0, 42, .92, { st: 'idle', t: 0, dir: P.dir, sway }); c.restore(); c.beginPath(); c.rect(-90, -73, 180, 200); c.clip(); }
  G.figur(0, 42, .92, { st: P.dead ? 'hurt' : P.st, dir: P.dir, sway }); c.restore();
  if (P.hitT < .2 && !P.won) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 9 * (1 - P.hitT / .2); c.beginPath(); c.arc(P.x, P.y - 42, 70 + P.hitT * 280, 0, 7); c.stroke(); }
}
function front(G) {
  const { c, t, w, P, cam: k, VW, VH } = G, f = w.f, d0 = k.y - TOP; for (const r of f.ringe) if (drin(G, r.y)) ring(c, r, true, t); for (const s of f.staffeln) if (s.L && drin(G, s.y, 300)) for (const q of s.L) if (!(q.weg > .6) && q.x > k.x - 90 && q.x < k.x + VW + 90) flieger(c, q, t); if (f.taube) taube(G, f.taube);
  // Wolkenwände zeigen den Rand der Flugbahn
  for (let i = Math.floor((d0 - 200) / 150); i * 150 < d0 + VH + 100; i++) { const d = i * 150; if (d < 1100 || d > 20300 || (d < 2600 || d > 19000) && hz(i, 4) > .45) continue; for (const s of [0, 1]) { const x = s ? FB + 172 + hz(i, 1) * 50 : -172 - hz(i, 2) * 50; if (x + 230 < k.x || x - 230 > k.x + VW) continue; c.drawImage(wolke(tonBei(d + hz(i, s + 6) * 500 - 250), (i + s) % 3), x - 210 + S_(t * .6 + i) * 5, TOP + d - 60, 420, 229); if (VW > 1300) c.drawImage(wolke(tonBei(d), (i + s + 1) % 3), x + (s ? 60 : -480), TOP + d - 100, 420, 229); } }
  // Wind
  for (const [a, b, v] of WIND) { if (d0 + VH < a || d0 > b) continue; const s = Math.sign(v); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4.5; c.lineCap = 'round'; for (let i = 0; i < 16; i++) { const y = TOP + a + 30 + hz(i, 7) * (b - a - 60); if (!drin(G, y, 20)) continue; const q = (t * (G.calm ? .15 : .42) + hz(i, 8)) % 1, x = s > 0 ? -120 + q * 1200 : 1080 - q * 1200; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + s * 50, y - 12, x + s * 100, y); if (i % 3 === 0) c.arc(x + s * 100, y - 13, 13, Math.PI / 2, s > 0 ? -1.2 : Math.PI + 1.2, s > 0); c.stroke(); } }
  // Fahrtwind
  if (!G.calm && !P.deck && !P.won && !P.dead && P.vy > 200) { const st = P.vy / V.sturz; c.strokeStyle = `rgba(255,255,255,${.16 + st * .3})`; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < 12; i++) { const x = k.x + hz(i, 11) * VW, h = VH + 200, y = k.y + h - ((t * P.vy * 1.7 + hz(i, 12) * h) % h) - 100; c.moveTo(x, y); c.lineTo(x, y + 26 + st * 70); } c.stroke(); if (P.sturz > .3) { c.strokeStyle = `rgba(255,255,255,${P.sturz * .75})`; c.lineWidth = 5; c.beginPath(); for (const s of [-1, 1]) { c.moveTo(P.x + s * 30, P.y + 8); c.quadraticCurveTo(P.x + s * 52, P.y - 50, P.x + s * 40, P.y - 130); } c.stroke(); } }
  // Landehilfe
  const h = KISSEN - P.y; if (!P.won && h < 900 && h > 60) { c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 4; c.setLineDash([3, 15]); c.lineCap = 'round'; c.beginPath(); c.moveTo(P.x, P.y + 20); c.lineTo(P.x, (Math.abs(P.x - ZX) < 196 ? KISSEN : BODEN) - 8); c.stroke(); c.setLineDash([]); const y = (Math.abs(P.x - ZX) < 196 ? KISSEN : BODEN) - 6, g = Math.abs(P.x - ZX) < 38; c.beginPath(); c.moveTo(P.x, y); c.lineTo(P.x - 15, y - 25); c.lineTo(P.x + 15, y - 25); c.closePath(); inkPath(c, g ? '#8be04e' : '#ffcb2e', 3.4); }
}
function hud(G) {
  const { c, w, P, VW, VH, cam: k, t } = G, f = w.f, hoch = VH > VW, x = VW - 40, y0 = hoch ? 400 : 128, H = hoch ? 420 : 250, q = G.clamp((P.y - TOP) / (BODEN - TOP), 0, 1);
  c.beginPath(); c.roundRect(x - 9, y0 - 6, 18, H + 12, 9); inkPath(c, '#fff', 3.6); c.fillStyle = G2(c, y0, y0 + H, '#1b2a78', '#8ccb3f'); c.beginPath(); c.roundRect(x - 5, y0 - 2, 10, H + 4, 5); c.fill();
  for (const g of w.checks) { const y = y0 + H * (g.y - TOP) / (BODEN - TOP); c.fillStyle = g.on ? '#8be04e' : '#fff'; c.fillRect(x - 8, y - 2, 16, 4); }
  for (const e of f.teile) { const y = y0 + H * e.d / (BODEN - TOP); c.save(); c.translate(x, y); c.beginPath(); c.arc(0, 0, 13, 0, 7); inkPath(c, e.got ? '#8be04e' : e.miss ? '#c9c3d2' : e.col, 3); if (e.got) { c.strokeStyle = INK; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-5, 0); c.lineTo(-1, 5); c.lineTo(6, -5); c.stroke(); } else symbol(c, e.k, .34); c.restore(); }
  const y = y0 + H * q; c.beginPath(); c.moveTo(x - 17, y); c.lineTo(x - 33, y - 10); c.lineTo(x - 33, y + 10); c.closePath(); inkPath(c, '#ffcb2e', 3); schrift(c, (Math.round((BODEN - P.y) / 20) * 10).toLocaleString('de-DE') + ' m', x - 24, y0 + H + 38, 20);
  // Pfeil auf das nächste Teil, wenn es noch unter dem Bild liegt
  const n = f.teile.find(e => !e.got && !e.miss); if (n && n.y > k.y + VH + 30 && n.y - k.y - VH < 900 && !P.deck) { const a = G.clamp(n.x - k.x, 70, VW - 70), b = VH - (hoch ? 330 : 128) + S_(t * 6) * 5; c.save(); c.translate(a, b); c.beginPath(); c.arc(0, 0, 25, 0, 7); inkPath(c, n.col, 3.6); symbol(c, n.k, .62); c.beginPath(); c.moveTo(-12, 31); c.lineTo(12, 31); c.lineTo(0, 46); c.closePath(); inkPath(c, '#fff', 3); c.restore(); }
}

neueWelt({
  id: 'fall', kind: 'Freier Fall mit Fallschirm', name: 'Absprung aus der Wolke', par: 115, song: 'fall', theme: 'fall',
  intro: 'Der Vertrag mit der fremden Wolke ist zu teuer. Dave steigt aus, mit Plan und Fallschirm!',
  won: 'Sanft gelandet, im eigenen Rechenzentrum. Wer den Ausstieg plant, kann auch wechseln.',
  quest: (w, st) => `Ausstiegsplan: ${st.plan || 0} von 5`, make: bauen,
  mod: { start: { x: 130, y: TOP }, init, spawn, step, after, cam, check: (G, k) => !G.P.deck && G.P.y > k.y - 60, sky: himmel, back, front, figur, hud, label: G => G.P.deck ? ['Schlag', 'Sprung'] : ['Schlag', 'Schirm'], noGround: 1, noGoo: 1, noFront: 1, frei: 1, unten: 1, minY: TOP - 1000 }
});
}
