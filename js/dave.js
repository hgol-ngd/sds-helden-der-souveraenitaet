// Dave: komplett aus Daten gezeichnet. Alles, was man anpassen kann, steht in DAVE_DEFAULT und DAVE_OPTIONS.
const INK = '#1d1026';
const LOGO = new Image(), ZEICHEN = new Image(); LOGO.src = 'img/logo.png'; ZEICHEN.src = 'img/zeichen.png';
const DAVE_DEFAULT = {
  name: 'Dave', skin: '#f2a661', hair: 'wuschel', hairC: '#6e431f', hat: 'none', hatC: '#d24600',
  eyes: 'none', beard: 'none', top: 'shirt', pattern: 'uni', jacket: '#6b2f9e', jacket2: '#ffc928', print: 'ohne', logo: 'SDS',
  gesicht: 'dave', extra: 'laptop', hose: 'kurz', pants: '#b98a2e', shoes: '#d8232a', shoes2: '#ffffff', head: 1, width: .85, legs: 1.25
};
const FIGUREN = {
  dave: DAVE_DEFAULT,
  maria: { ...DAVE_DEFAULT, name: 'Maria', gesicht: 'maria', skin: '#fbb676', hair: 'bob', hairC: '#c0481a', eyes: 'nerd', jacket: '#159aa3', extra: 'uhr', hose: 'lang', pants: '#2f5f9e', shoes: '#159aa3', head: .98, width: .8, legs: 1.22 }
};
const DAVE_PRESETS = {
  original: ['Original', {}],
  buero: ['Mit Jeans', { hose: 'lang', extra: 'ohne', pants: '#2f6796', shoes: '#8a6bb0' }],
  held: ['Held der Souveränität', { jacket: '#1d4f9e', hose: 'lang', extra: 'laptop', pants: '#5a4028', shoes: '#5a3a22', eyes: 'nerd' }],
  finsoz: ['FINSOZ-Team', { hose: 'lang', jacket: '#002d60', jacket2: '#d24600', print: 'zeichen', shoes: '#0076c0', pants: '#26262e' }],
  neunziger: ['90er-Dave', { hose: 'lang', extra: 'ohne', skin: '#f3b58c', hair: 'stachel', hairC: '#ffc928', hat: 'capback', hatC: '#e5322d', eyes: 'shades', top: 'jacke', pattern: 'block', jacket: '#12a59c', jacket2: '#ff4d94', print: 'text', pants: '#3f57bd', shoes: '#ffffff', shoes2: '#e5322d', head: 1, width: 1, legs: 1 }, 'dave'],
  heldin: ['Heldin der Souveränität', { jacket: '#2b2f3a', jacket2: '#7fa3d8', top: 'jacke', hairC: '#6e3a1f', pants: '#26262e', shoes: '#26262e' }, 'maria'],
  neunzigerin: ['90er-Maria', { top: 'jacke', pattern: 'zacken', jacket: '#ff4d94', jacket2: '#ffc928', hat: 'band', hatC: '#12a59c', pants: '#3f57bd', shoes: '#ffffff', shoes2: '#e5322d' }, 'maria']
};
DAVE_PRESETS.held[2] = 'dave';
const DAVE_OPTIONS = [
  { g: 'Kopf', k: 'hair', l: 'Frisur', o: { wuschel: 'Wuschel', bob: 'Bob', stachel: 'Stachel', flattop: 'Flat Top', vokuhila: 'Vokuhila', vorhang: 'Mittelscheitel', locken: 'Locken', glatze: 'Glatze' } },
  { g: 'Kopf', k: 'hairC', l: 'Haarfarbe', c: ['#6e431f', '#ffc928', '#1f1a24', '#c0481a', '#b9b9c4', '#39c26d', '#ff4d94'] },
  { g: 'Kopf', k: 'hat', l: 'Kopfbedeckung', o: { capback: 'Cap verkehrt', cap: 'Cap', propeller: 'Propeller', bucket: 'Fischerhut', beanie: 'Mütze', band: 'Stirnband', none: 'Keine' } },
  { g: 'Kopf', k: 'hatC', l: 'Hutfarbe', c: ['#e5322d', '#1d1026', '#3f57bd', '#12a59c', '#ffc928', '#ff4d94', '#ffffff'] },
  { g: 'Kopf', k: 'eyes', l: 'Brille', o: { shades: 'Sonnenbrille', round: 'Rund', nerd: 'Nerd', drei: '3D', none: 'Keine' } },
  { g: 'Kopf', k: 'gesicht', l: 'Gesicht', o: { dave: 'Dave', maria: 'Maria' } },
  { g: 'Kopf', k: 'beard', l: 'Bart', o: { none: 'Keiner', stoppel: 'Stoppeln', goatee: 'Ziegenbart', schnauzer: 'Schnauzer', voll: 'Vollbart' } },
  { g: 'Kopf', k: 'skin', l: 'Hautton', c: ['#fbd3b4', '#f3b58c', '#fbb676', '#f2a661', '#d99263', '#ad6a3f', '#7a4527', '#4e2c1b'] },
  { g: 'Outfit', k: 'top', l: 'Oberteil', o: { shirt: 'T-Shirt', jacke: 'Jacke' } },
  { g: 'Outfit', k: 'print', l: 'Aufdruck', o: { ohne: 'Ohne', text: 'Eigener Text', zeichen: 'FINSOZ-Zeichen' } },
  { g: 'Outfit', k: 'pattern', l: 'Muster', o: { block: 'Colorblock', zacken: 'Zickzack', streifen: 'Streifen', punkte: 'Punkte', uni: 'Einfarbig' } },
  { g: 'Outfit', k: 'jacket', l: 'Farbe Oberteil', c: ['#6b2f9e', '#159aa3', '#1d4f9e', '#002d60', '#d24600', '#0076c0', '#12a59c', '#e5322d', '#1d2f6f', '#ff8a1f', '#26262e', '#f4f1ea'] },
  { g: 'Outfit', k: 'jacket2', l: 'Akzent', c: ['#d24600', '#0076c0', '#ff4d94', '#ffc928', '#12a59c', '#ffffff', '#3f57bd', '#8be04e', '#26262e'] },
  { g: 'Outfit', k: 'hose', l: 'Hosenlänge', o: { kurz: 'Kurz', lang: 'Lang' } },
  { g: 'Outfit', k: 'extra', l: 'Dabei', o: { laptop: 'IT-Laptop', uhr: 'Smartwatch', ohne: 'Nichts' } },
  { g: 'Outfit', k: 'pants', l: 'Hosenfarbe', c: ['#b98a2e', '#2f6796', '#2f5f9e', '#3f57bd', '#7fa3d8', '#26262e', '#8a7350', '#4f7a4a', '#e5322d', '#6a3fc0'] },
  { g: 'Outfit', k: 'shoes', l: 'Schuhe', c: ['#d8232a', '#159aa3', '#8a6bb0', '#0076c0', '#ffffff', '#26262e', '#5a3a22', '#ffc928', '#12a59c', '#ff4d94'] },
  { g: 'Outfit', k: 'shoes2', l: 'Schuhstreifen', c: ['#e5322d', '#3f57bd', '#26262e', '#12a59c', '#ffc928', '#ffffff'] },
  { g: 'Statur', k: 'head', l: 'Kopfgröße', r: [0.8, 1.35] },
  { g: 'Statur', k: 'width', l: 'Breite', r: [0.8, 1.4] },
  { g: 'Statur', k: 'legs', l: 'Beinlänge', r: [0.8, 1.35] }
];

function shade(hex, a) { // a<0 dunkler, a>0 heller
  const n = parseInt(hex.slice(1), 16), t = a < 0 ? 0 : 255, k = Math.abs(a);
  const f = v => Math.round(v + (t - v) * k);
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
function inkPath(c, fill, lw = 2.6) {
  c.fillStyle = fill; c.fill(); c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke();
}
function limb(c, x1, y1, x2, y2, bend, w, col) {
  const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1;
  const mx = (x1 + x2) / 2 - dy / l * bend, my = (y1 + y2) / 2 + dx / l * bend;
  c.lineCap = 'round';
  for (const [s, lw] of [[INK, w + 5], [col, w]]) {
    c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(mx, my, x2, y2); c.stroke();
  }
}
function daveShoe(c, x, y, rot, d) {
  c.save(); c.translate(x, y); c.rotate(rot);
  c.beginPath(); c.moveTo(-9, -17); c.lineTo(4, -17); c.quadraticCurveTo(5, -10, 14, -9); c.quadraticCurveTo(21, -7, 20, 0);
  c.lineTo(-11, 0); c.quadraticCurveTo(-13, -8, -9, -17); c.closePath(); inkPath(c, d.shoes);
  c.fillStyle = d.shoes2; c.beginPath(); c.moveTo(-9, -8); c.lineTo(2, -13); c.lineTo(5, -10); c.lineTo(-8, -4); c.fill();
  c.beginPath(); c.roundRect(-12, -4, 33, 5.5, 2.5); inkPath(c, '#fff', 2);
  c.strokeStyle = INK; c.lineWidth = 1.3; c.beginPath(); c.moveTo(4, -14); c.lineTo(8, -13); c.moveTo(6, -11); c.lineTo(10, -11.5); c.stroke();
  c.restore();
}
function daveHand(c, x, y, s, d, open) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (open) for (const a of [-0.9, -0.3, 0.3]) { c.beginPath(); c.ellipse(Math.sin(a) * 8, -Math.cos(a) * 8, 3, 5, a, 0, 7); inkPath(c, d.skin, 2); }
  c.beginPath(); c.ellipse(0, 0, 8, 7.2, 0, 0, 7); inkPath(c, d.skin, 2.4);
  c.strokeStyle = INK; c.lineWidth = 1.3; c.beginPath();
  if (!open) { c.moveTo(3, -3); c.lineTo(7, -3); c.moveTo(3, 0); c.lineTo(7.6, 0); c.moveTo(3, 3); c.lineTo(7, 3); }
  c.stroke(); c.restore();
}
function daveTorso(c, d, w, dir) {
  const p = new Path2D(`M${-11 * w} -31 Q${-19 * w} -28 ${-17 * w} -14 Q${-20 * w} -3 ${-14 * w} 1 Q0 5 ${14 * w} 1 Q${20 * w} -4 ${17 * w} -15 Q${19 * w} -28 ${10 * w} -31 Z`);
  c.fillStyle = d.jacket; c.fill(p);
  c.save(); c.clip(p); c.fillStyle = d.jacket2;
  if (d.pattern === 'block') { c.beginPath(); c.moveTo(-26, -36); c.lineTo(26, -36); c.lineTo(26, -24); c.lineTo(0, -13); c.lineTo(-26, -22); c.fill(); }
  if (d.pattern === 'zacken') { c.beginPath(); c.moveTo(-28, -10); for (let i = 0; i < 8; i++) c.lineTo(-24 + i * 7, i % 2 ? -4 : -14); c.lineTo(28, 0); for (let i = 7; i >= 0; i--) c.lineTo(-24 + i * 7, i % 2 ? 2 : -8); c.fill(); }
  if (d.pattern === 'streifen') for (let i = 0; i < 4; i++) c.fillRect(-28, -30 + i * 9, 56, 4);
  if (d.pattern === 'punkte') for (let i = 0; i < 16; i++) { c.beginPath(); c.arc(-21 + (i % 4) * 13 + (i >> 2) % 2 * 6, -28 + (i >> 2) * 9, 2.7, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(29,16,38,.2)'; c.beginPath(); c.ellipse(-20 * w, -8, 14, 26, .2, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(13 * w, -26, 6, 4, .4, 0, 7); c.fill();
  c.restore();
  c.strokeStyle = INK; c.lineWidth = 2.8; c.lineJoin = 'round'; c.stroke(p);
  if (d.top === 'jacke') { c.lineWidth = 1.6; c.beginPath(); c.moveTo(9 * w, -30); c.quadraticCurveTo(12 * w, -15, 9 * w, 2); c.stroke();
  c.beginPath(); c.moveTo(-15 * w, -3); c.quadraticCurveTo(0, 2, 15 * w, -3); c.stroke(); }
  if (d.print === 'zeichen' && ZEICHEN.naturalWidth) { c.save(); c.translate(-5 * w, -14); c.scale(dir < 0 ? -1 : 1, 1); c.beginPath(); c.roundRect(-9.5, -9.5, 19, 19, 5); c.fillStyle = '#fff'; c.fill(); c.drawImage(ZEICHEN, -7.6, -7.8, 15.2, 15.6); c.restore(); }
  const lg = typeof OUTFIT === 'object' && OUTFIT[d.print]?.img; if (lg?.naturalWidth) { // Partnerlogo unverändert auf weißem Feld
    const bw = 23.5 * w, k = Math.min((bw - 2) / lg.naturalWidth, 15 / lg.naturalHeight), iw = lg.naturalWidth * k, ih = lg.naturalHeight * k, bh = Math.max(9, ih + 3); c.save(); c.translate(-5.2 * w, -15); c.scale(dir < 0 ? -1 : 1, 1); c.beginPath(); c.roundRect(-bw / 2, -bh / 2, bw, bh, 2.5); c.fillStyle = '#fff'; c.fill(); c.imageSmoothingQuality = 'high'; c.drawImage(lg, -iw / 2, -ih / 2, iw, ih); c.restore();
  }
  if (d.logo && d.print === 'text') {
    c.save(); c.translate(-9.5 * w, -14); c.scale(dir < 0 ? -1 : 1, 1);
    c.font = '900 10px "Lilita One",Impact,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineWidth = 3; c.strokeStyle = INK; c.lineJoin = 'round'; c.strokeText(d.logo, 0, 0, 14.5 * w); c.fillStyle = '#fff'; c.fillText(d.logo, 0, 0, 14.5 * w); c.restore();
  }
}
function daveHairBack(c, d, sway) {
  if (d.hair === 'bob') { const q = [[-4, -48], [-27, -44], [-29 - sway, -16], [-34 - sway * 1.3, -5], [-26 - sway, -3], [-27 - sway * 1.2, 4], [-16 - sway, 1], [-13 - sway, 7], [-4, 1], [18, 1], [25 - sway * .4, 5], [24 - sway * .3, -2], [31 - sway * .5, -4], [27, -20], [24, -40]]; c.beginPath(); c.moveTo(...q[0]); for (let i = 1; i < q.length; i++) { const [x, y] = q[i], [a, b] = q[i - 1]; c.quadraticCurveTo((a + x) / 2 - (i < 5 ? 3 : 0), (b + y) / 2 + (i > 5 ? 2 : 0), x, y); } c.closePath(); inkPath(c, shade(d.hairC, -.14)); c.strokeStyle = shade(d.hairC, -.42); c.lineWidth = 1.5; c.lineCap = 'round'; c.beginPath(); for (const [x, y, u, v] of [[-22, -28, -26, -8], [-17, -20, -20, -2], [-12, -14, -13, 1]]) { c.moveTo(x, y); c.quadraticCurveTo(x - 4, (y + v) / 2, u - sway, v); } c.stroke(); }
  if (d.hair === 'vokuhila') { c.beginPath(); c.moveTo(-6, -36); c.quadraticCurveTo(-26, -34, -22 - sway, -8); c.lineTo(-27 - sway, 6); c.lineTo(-17 - sway, 1); c.lineTo(-14, 7); c.lineTo(-8, 0); c.lineTo(-2, 3); c.lineTo(0, -10); c.closePath(); inkPath(c, d.hairC); }
  if (d.hair === 'locken') { c.beginPath(); for (const [x, y, r] of [[-15, -14, 7], [-19, -24, 8]]) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } inkPath(c, d.hairC); }
}
function daveHair(c, d, sway) {
  const under = !['none', 'band'].includes(d.hat), h = d.hair, col = d.hairC;
  if (h === 'glatze') { if (!under) { c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(8, -39, 5, 2.4, .3, 0, 7); c.fill(); } return; }
  c.beginPath();
  if (under) { // Haare, die unter dem Hut hervorschauen
    if (h === 'locken') { for (const [x, y, r] of [[-13, -30, 6], [-14, -22, 6], [15, -36, 5], [7, -37, 5]]) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } }
    else if (h === 'vorhang') { c.moveTo(6, -40); c.quadraticCurveTo(22, -40, 21, -24); c.quadraticCurveTo(15, -30, 6, -35); c.quadraticCurveTo(-4, -32, -6, -20); c.lineTo(-14, -18); c.lineTo(-17, -34); c.closePath(); }
    else if (h === 'bob') { c.moveTo(-17, -38); c.quadraticCurveTo(-28 - sway, -26, -22 - sway, -8); c.lineTo(-12, -14); c.lineTo(-8, -32); c.closePath(); c.moveTo(20, -38); c.quadraticCurveTo(29, -28, 28, -12); c.quadraticCurveTo(22, -22, 17, -36); c.closePath(); }
    else { c.moveTo(-17, -34); c.lineTo(-24 - sway, -25); c.lineTo(-16, -25); c.lineTo(-19 - sway, -15); c.lineTo(-8, -22); c.lineTo(-5, -34); c.closePath(); if (h === 'stachel') { c.moveTo(5, -37); c.lineTo(9, -29); c.lineTo(13, -36); c.lineTo(19, -28); c.lineTo(21, -37); c.closePath(); } }
    return inkPath(c, col, 2.2);
  }
  if (h === 'wuschel') {
    c.fillStyle = col; c.ellipse(4, -41, 15, 5, 0, 0, 7); c.fill(); c.beginPath();
    const q = [[-12, -20], [-19, -27], [-15, -31], [-25, -38], [-18, -43], [-28, -51], [-17, -52], [-20, -63], [-7, -59], [-5, -71], [4, -60], [15, -68], [14, -58], [27, -59], [21, -51], [31, -46], [23, -42], [25, -34], [20, -39], [16, -39], [13, -45], [7, -41], [2, -46], [-4, -38], [-8, -29], [-9, -18]];
    c.moveTo(...q[0]); for (let i = 1; i < q.length; i++) { const [x, y] = q[i], [a, b] = q[i - 1], k = Math.max(0, -y - 30) / 16; c.quadraticCurveTo((a + x) / 2 - 1.5 - sway * k, (b + y) / 2 - 2, x - sway * k, y); } c.closePath(); inkPath(c, col);
    c.strokeStyle = shade(col, .28); c.lineWidth = 2.2; c.lineCap = 'round'; c.beginPath(); for (const [x, y, a, b] of [[-15, -47, -9, -53], [-3, -55, 2, -59], [9, -53, 14, -56], [-14, -37, -10, -43], [17, -48, 21, -49]]) { c.moveTo(x, y); c.quadraticCurveTo(x + 1, b, a, b); } c.stroke();
    c.strokeStyle = shade(col, -.4); c.lineWidth = 1.5; c.beginPath(); for (const [x, y, a, b] of [[-9, -40, -4, -51], [4, -46, 7, -55], [14, -45, 17, -52]]) { c.moveTo(x, y); c.quadraticCurveTo(x - 2, (y + b) / 2, a, b); } c.stroke(); return;
  }
  if (h === 'bob') {
    c.moveTo(-15, -16); c.bezierCurveTo(-32, -34, -22, -62, 0, -61); c.lineTo(-4 - sway, -68); c.quadraticCurveTo(6 - sway, -67, 9, -61); c.lineTo(15 - sway, -67); c.quadraticCurveTo(17 - sway * .6, -60, 17, -57); c.bezierCurveTo(30, -52, 32, -34, 28, -14); c.quadraticCurveTo(23, -24, 21, -38); c.quadraticCurveTo(17, -44, 11, -47); c.quadraticCurveTo(4, -38, -7, -33); c.quadraticCurveTo(-11, -26, -9, -18); c.closePath(); inkPath(c, col);
    c.strokeStyle = shade(col, .3); c.lineWidth = 2.2; c.lineCap = 'round'; c.beginPath(); for (const [x, y, u, v, m, n] of [[-19, -38, -8, -54, -18, -49], [-11, -40, 4, -54, -6, -50], [18, -50, 25, -36, 25, -46]]) { c.moveTo(x, y); c.quadraticCurveTo(m, n, u, v); } c.stroke();
    c.strokeStyle = shade(col, -.35); c.lineWidth = 1.5; c.beginPath(); for (const [x, y, u, v, m, n] of [[-14, -30, 8, -54, -10, -46], [12, -55, 24, -26, 24, -46]]) { c.moveTo(x, y); c.quadraticCurveTo(m, n, u, v); } c.stroke(); return;
  }
  if (h === 'stachel') { c.moveTo(-15, -22); for (const [x, y] of [[-26, -30], [-17, -33], [-27, -46], [-13, -42], [-15, -59], [-2, -46], [5, -64], [10, -46], [23, -57], [19, -42], [29, -42], [20, -32], [13, -37], [8, -30], [2, -37], [-6, -30], [-8, -20]]) c.lineTo(x - sway * Math.max(0, -y - 30) / 14, y); c.closePath(); }
  if (h === 'flattop') { c.moveTo(-16, -20); c.lineTo(-19, -58); c.lineTo(23, -62); c.lineTo(20, -34); c.lineTo(-5, -35); c.lineTo(-8, -20); c.closePath(); }
  if (h === 'vokuhila') { c.moveTo(-15, -18); c.bezierCurveTo(-24, -52, 12, -58, 22, -38); c.lineTo(16, -34); c.lineTo(12, -38); c.lineTo(7, -32); c.lineTo(2, -37); c.lineTo(-6, -30); c.lineTo(-7, -18); c.closePath(); }
  if (h === 'vorhang') { c.moveTo(8, -40); c.bezierCurveTo(12, -53, 28, -44, 22, -22); c.quadraticCurveTo(16, -32, 8, -38); c.quadraticCurveTo(-4, -34, -5, -16); c.lineTo(-15, -14); c.bezierCurveTo(-26, -46, -4, -56, 8, -46); c.closePath(); }
  if (h === 'locken') { for (const [x, y, r] of [[-15, -28, 8], [-14, -39, 9], [-3, -47, 10], [10, -47, 10], [20, -40, 7], [4, -39, 8]]) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } inkPath(c, col); c.beginPath(); for (const [x, y, r] of [[-14, -38, 7], [-3, -45, 8], [10, -45, 8], [4, -39, 7]]) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } c.fillStyle = col; c.fill(); return; }
  inkPath(c, col);
}
function daveHat(c, d, t) {
  const col = d.hatC, dome = () => { c.beginPath(); c.moveTo(-18, -31); c.bezierCurveTo(-21, -55, 22, -57, 22, -36); c.quadraticCurveTo(0, -40, -18, -31); c.closePath(); inkPath(c, col); c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(9, -47, 6, 2.6, .25, 0, 7); c.fill(); };
  if (d.hat === 'capback') { c.beginPath(); c.moveTo(-15, -36); c.quadraticCurveTo(-32, -36, -37, -25); c.quadraticCurveTo(-26, -28, -16, -28); c.closePath(); inkPath(c, shade(col, -.25)); dome(); c.beginPath(); c.arc(16, -38, 5.5, Math.PI, 0); inkPath(c, d.hair === 'glatze' ? d.skin : d.hairC, 2); }
  if (d.hat === 'cap') { dome(); c.beginPath(); c.moveTo(8, -39); c.quadraticCurveTo(36, -43, 43, -33); c.quadraticCurveTo(28, -34, 9, -33); c.closePath(); inkPath(c, shade(col, -.25)); }
  if (d.hat === 'propeller') { dome(); c.save(); c.beginPath(); c.moveTo(-6, -50); c.quadraticCurveTo(-7, -38, -4, -36); c.lineTo(9, -38); c.quadraticCurveTo(10, -46, 6, -52); c.closePath(); inkPath(c, '#ffc928', 2); c.beginPath(); c.moveTo(1, -51); c.lineTo(1, -59); c.lineWidth = 3; c.stroke(); c.translate(1, -60); c.scale(Math.cos(t * 9), 1); c.beginPath(); c.ellipse(-9, 0, 10, 3.4, 0, 0, 7); inkPath(c, '#ff4d94', 2); c.beginPath(); c.ellipse(9, 0, 10, 3.4, 0, 0, 7); inkPath(c, '#12a59c', 2); c.restore(); }
  if (d.hat === 'bucket') { c.beginPath(); c.moveTo(-14, -38); c.lineTo(-10, -56); c.quadraticCurveTo(4, -60, 15, -56); c.lineTo(20, -40); c.closePath(); inkPath(c, col); c.beginPath(); c.moveTo(-13, -42); c.quadraticCurveTo(4, -47, 19, -43); c.quadraticCurveTo(28, -36, 30, -29); c.quadraticCurveTo(4, -38, -25, -25); c.quadraticCurveTo(-20, -36, -13, -42); c.closePath(); inkPath(c, shade(col, -.18)); }
  if (d.hat === 'beanie') { c.beginPath(); c.moveTo(-17, -34); c.bezierCurveTo(-22, -64, 20, -66, 21, -38); c.closePath(); inkPath(c, col); c.beginPath(); c.arc(-3, -60, 6, 0, 7); inkPath(c, '#fff'); c.beginPath(); c.moveTo(-19, -39); c.quadraticCurveTo(2, -47, 22, -42); c.lineTo(22, -33); c.quadraticCurveTo(2, -38, -18, -29); c.closePath(); inkPath(c, shade(col, .35)); }
  if (d.hat === 'band') { const s = Math.sin(t * 7) * 3; c.beginPath(); c.moveTo(-15, -33); c.lineTo(-32, -34 + s); c.lineTo(-29, -28 + s); c.lineTo(-15, -29); c.closePath(); inkPath(c, col, 2); c.beginPath(); c.moveTo(-16, -34); c.quadraticCurveTo(4, -42, 21, -37); c.lineTo(21, -31); c.quadraticCurveTo(4, -35, -16, -27); c.closePath(); inkPath(c, col, 2.2); }
}
function daveHead(c, d, p) {
  const sway = p.sway || 0, t = p.t, hurt = p.st === 'hurt';
  daveHairBack(c, d, sway);
  c.beginPath(); c.ellipse(20.5, -21, 4.5, 6.5, .2, 0, 7); inkPath(c, shade(d.skin, -.1), 2.2);
  c.beginPath(); c.moveTo(-14, -30); c.bezierCurveTo(-14, -47, 19, -47, 20, -30); c.bezierCurveTo(21.5, -18, 21, -8, 17, 1); c.bezierCurveTo(13, 9, 4, 9, -2, 2); c.bezierCurveTo(-11, -6, -15, -17, -14, -30); c.closePath(); inkPath(c, d.skin);
  c.save(); c.clip(); c.fillStyle = 'rgba(90,20,50,.17)'; c.beginPath(); c.ellipse(-13, -10, 13, 24, .35, 0, 7); c.fill();
  if (d.beard === 'stoppel') { c.fillStyle = shade(d.skin, -.45); for (let i = 0; i < 30; i++) { c.beginPath(); c.arc(-4 + (i * 7.3) % 24, -7 + (i * 3.7) % 10, .8, 0, 7); c.fill(); } }
  if (d.beard === 'voll') { c.beginPath(); c.moveTo(-12, -22); c.quadraticCurveTo(-4, -12, 6, -14); c.lineTo(21, -15); c.lineTo(24, 8); c.lineTo(-14, 8); c.closePath(); c.fillStyle = d.hairC; c.fill(); }
  c.restore();
  if (d.beard === 'goatee') { c.beginPath(); c.moveTo(7, -3); c.quadraticCurveTo(13, -5, 18, -4); c.lineTo(14, 10); c.closePath(); inkPath(c, d.hairC, 2); }
  // Mund
  c.save(); c.translate(0, 4);
  if (hurt || p.st === 'glide' || p.st === 'fall') { c.beginPath(); c.ellipse(12, -8, 5, hurt ? 3 : 4.6, 0, 0, 7); inkPath(c, '#7c1430', 2); }
  else if (['punch', 'dance', 'pound'].includes(p.st)) { c.beginPath(); c.moveTo(3, -13); c.quadraticCurveTo(12, -11, 19, -14); c.quadraticCurveTo(17, -1, 9, -2); c.quadraticCurveTo(4, -4, 3, -13); c.closePath(); inkPath(c, '#7c1430', 2); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(4.5, -11.6); c.quadraticCurveTo(12, -10, 17.6, -12.4); c.lineTo(17, -9.6); c.quadraticCurveTo(11, -7.6, 5, -9); c.fill(); }
  else if (p.st === 'push' || p.st === 'skate') { c.beginPath(); c.roundRect(4, -12, 14, 7, 3); inkPath(c, '#fff', 2); c.lineWidth = 1.2; c.beginPath(); c.moveTo(5, -8.5); c.lineTo(17, -8.5); for (const x of [8, 11, 14]) { c.moveTo(x, -12); c.lineTo(x, -5); } c.stroke(); }
  else { c.lineWidth = 2.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(2, -8.5); c.quadraticCurveTo(12, .5, 19, -9.5); c.moveTo(17.4, -11.6); c.quadraticCurveTo(20, -10.5, 20.4, -7.8); c.stroke(); }
  if (d.beard === 'schnauzer') { c.beginPath(); c.moveTo(2, -10); c.quadraticCurveTo(8, -18, 13, -15); c.quadraticCurveTo(20, -18, 25, -10); c.quadraticCurveTo(14, -10, 2, -10); c.closePath(); inkPath(c, d.hairC, 2); }
  c.restore();
  // Augen
  if (hurt && d.eyes !== 'shades') { c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); for (const x of [7, 16]) { c.moveTo(x - 3, -31); c.lineTo(x + 3, -25); c.moveTo(x + 3, -31); c.lineTo(x - 3, -25); } c.stroke(); }
  else {
    const blink = (t % 3.4) < .12;
    for (const [x, rx, ry] of [[7, 5.4, 7.5], [16.5, 4.8, 7]]) {
      c.beginPath(); c.ellipse(x, -28, rx, blink ? 1 : ry, 0, 0, 7); inkPath(c, '#fff', 2);
      if (!blink) { c.fillStyle = INK; c.beginPath(); c.ellipse(x + 1.8, -27, 2.2, 3.2, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.fillRect(x + 2, -29.4, 1.4, 1.6); }
    }
  }
  if (d.eyes === 'shades') {
    c.beginPath(); c.moveTo(-10, -32); c.lineTo(23, -34); c.lineTo(22, -24); c.quadraticCurveTo(18, -19, 13.5, -26); c.lineTo(11.5, -26); c.quadraticCurveTo(7, -18, 0, -24); c.lineTo(-2, -29); c.lineTo(-10, -28); c.closePath(); inkPath(c, '#17121f', 2.2);
    c.fillStyle = d.jacket2; c.beginPath(); c.moveTo(2, -30.5); c.lineTo(9, -31); c.lineTo(5, -24); c.lineTo(3, -25); c.fill(); c.beginPath(); c.moveTo(15, -31.4); c.lineTo(19.5, -31.8); c.lineTo(17.5, -25); c.fill();
  }
  const frame = (fn, col, a, b) => { c.lineWidth = 2.6; c.strokeStyle = col; for (const [x, f] of [[6.5, a], [17, b]]) { c.beginPath(); fn(x); if (f) { c.fillStyle = f; c.fill(); } c.stroke(); } c.beginPath(); c.moveTo(-1, -29); c.lineTo(-11, -27); c.stroke(); };
  if (d.eyes === 'round') frame(x => c.arc(x, -28, 7, 0, 7), '#b07a12', 'rgba(255,220,120,.3)', 'rgba(255,220,120,.3)');
  if (d.eyes === 'nerd') frame(x => c.roundRect(x - 6.5, -35, 12.4, 13, 2.5), INK);
  if (d.eyes === 'drei') frame(x => c.rect(x - 6.5, -34, 12.4, 11), '#fff', 'rgba(230,40,50,.7)', 'rgba(30,120,240,.7)');
  if (d.eyes !== 'shades') { const u = ['fall', 'glide', 'push', 'hurt'].includes(p.st) ? -3 : 0, m = p.st === 'punch' ? 3 : 0; c.strokeStyle = d.hair === 'glatze' ? '#4a3020' : shade(d.hairC, -.3); c.lineWidth = 3.8; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -37 + u); c.quadraticCurveTo(5, -41.5 + u, 11, -38 + u + m); c.moveTo(15, -38 + u + m); c.quadraticCurveTo(19, -41 + u, 22, -36.5 + u); c.stroke(); }
  if (d.gesicht === 'maria' && !hurt && d.eyes !== 'shades') { c.strokeStyle = INK; c.lineWidth = 1.8; c.lineCap = 'round'; c.beginPath(); for (const [x, y, u, v] of [[2.4, -32, -1.6, -35], [4, -34.4, 1.4, -38], [20.6, -32, 24, -34.6], [19, -34.4, 21.4, -38]]) { c.moveTo(x, y); c.lineTo(u, v); } c.stroke(); }
  // Nase, Ohr
  const mar = d.gesicht === 'maria', nx = mar ? 14.5 : 17.5, ny = mar ? -18 : -16.5, na = mar ? 5.4 : 9.4, nb = mar ? 4.8 : 7.6;
  if (mar) { c.fillStyle = 'rgba(230,90,80,.28)'; c.beginPath(); c.ellipse(1, -13, 5, 3.2, 0, 0, 7); c.fill(); }
  c.beginPath(); c.ellipse(nx, ny, na, nb, .08, 0, 7); c.fillStyle = d.skin; c.fill(); c.fillStyle = 'rgba(215,75,40,.2)'; c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(nx + na * .27, ny - nb * .46, na * .32, nb * .22, .3, 0, 7); c.fill();
  c.strokeStyle = INK; c.lineWidth = 2.3; c.lineCap = 'round'; c.beginPath(); c.ellipse(nx, ny, na, nb, .08, -1.9, 3.5); c.stroke();
  daveHair(c, d, sway);
  c.beginPath(); c.ellipse(-12, -20, 5.6, 7.6, -.25, 0, 7); inkPath(c, d.skin, 2.3);
  c.beginPath(); c.arc(-11.5, -19.5, 2.8, 1, 4.6); c.lineWidth = 1.5; c.stroke();
  if (d.gesicht === 'maria') { c.beginPath(); c.arc(-12.5, -11.5, 2.8, 0, 7); inkPath(c, d.jacket, 1.6); }
  daveHat(c, d, t);
}
// p: {st, t, ph (Laufphase), k (0..1 Schlag), dir, sx, sy, sway}. Ursprung = zwischen den Füßen.
function drawDave(c, d, p) {
  const t = p.t, st = p.st, L = 30 * d.legs, w = d.width;
  let hip = -L, lean = 0, hr = 0, f1 = [9, 0, 0], f2 = [-9, 0, 0], h1 = [25, -L - 8], h2 = [-20, -L - 6], b1 = 6, b2 = -6, open = false, fist = 1, bob = 0;
  const S = Math.sin, C = Math.cos;
  if (st === 'idle') { bob = S(t * 3) * 1.4; h1[1] += bob; h2[1] += bob; hr = S(t * 1.5) * .04; }
  if (st === 'run') {
    const a = p.ph, r = 23 * Math.sqrt(d.legs);
    f1 = [C(a) * r, -Math.max(0, -S(a)) * 17, S(a) < 0 ? .5 * C(a) + .3 : 0]; f2 = [-C(a) * r, -Math.max(0, S(a)) * 17, S(a) > 0 ? -.5 * C(a) + .3 : 0];
    h1 = [6 - C(a) * 25, -L - 12 - Math.abs(C(a)) * 6]; h2 = [2 + C(a) * 25, -L - 12 - Math.abs(C(a)) * 6]; b1 = 11; b2 = 11; lean = .17; bob = -Math.abs(S(a)) * 5; hr = -.1;
  }
  if (st === 'jump') { f1 = [14, -13, -.3]; f2 = [-12, -2, .7]; h1 = [23, -L - 44]; h2 = [-21, -L - 30]; lean = .08; open = true; }
  if (st === 'fall') { f1 = [13, -4, -.25]; f2 = [-13, -8, .3]; h1 = [27, -L - 38 + S(t * 24) * 5]; h2 = [-27, -L - 38 - S(t * 24) * 5]; open = true; }
  if (st === 'glide') { f1 = [6 + S(t * 6) * 5, -3, .3]; f2 = [-8 + S(t * 6 + 1) * 5, -5, .4]; h1 = [26, -L - 66 - 12 * d.head]; h2 = [-26, -L - 66 - 12 * d.head]; b1 = -4; b2 = 4; }
  if (st === 'wall') { f1 = [15, -8, -.9]; f2 = [11, -26, -.9]; h1 = [20, -L - 34]; h2 = [18, -L - 10]; lean = -.12; hr = -.25; open = true; }
  if (st === 'pound') { f1 = [12, -14, -.4]; f2 = [-4, -16, -.2]; h1 = [20, -L - 40]; h2 = [-20, -L - 40]; hip += 6; }
  if (st === 'hurt') { f1 = [18, -10, -.6]; f2 = [-6, -4, -.2]; h1 = [26, -L - 32]; h2 = [-26, -L - 32]; lean = -.35; open = true; }
  if (st === 'punch') { const e = p.k < .3 ? p.k / .3 : 1 - (p.k - .3) / .7 * .75; h1 = [18 + e * 46, -L - 16]; h2 = [-20, -L - 20]; fist = 1 + e * 1.1; b1 = 0; f1 = [17, 0, 0]; f2 = [-17, 0, 0]; lean = .16 * e; hip += 3; }
  if (st === 'dance') { const s = S(t * 9); f1 = [12, -Math.max(0, s) * 13, 0]; f2 = [-12, -Math.max(0, -s) * 13, 0]; h1 = [27, -L - 36 - s * 18]; h2 = [-27, -L - 36 + s * 18]; bob = -Math.abs(s) * 4; hr = s * .16; open = true; }
  if (st === 'push') { const s = S(t * 14) * 3; f1 = [2, 0, 0]; f2 = [-34, 0, .35]; h1 = [36, -L - 30 + s]; h2 = [35, -L - 12 + s]; lean = .42; hip += 6; hr = -.25; b1 = 3; b2 = 3; open = true; }
  if (st === 'skate') { f1 = [17, 0, 0]; f2 = [-18, 0, 0]; hip += 9; h1 = [30, -L - 26 + S(t * 9) * 4]; h2 = [-29, -L - 30 - S(t * 9) * 4]; lean = .14; hr = -.1; open = true; }
  if (st === 'swim') { const k = p.lahm ? 3 : 11; f1 = [5 + S(t * k) * 11, 2, 1.15]; f2 = [-5 - S(t * k) * 11, 2, 1.15]; const a = S(t * k * .45); h1 = [21 + a * 5, -L - 48 - a * 22]; h2 = [-21 + a * 4, -L - 30 + a * 24]; open = true; hr = -.12; }
  if (st === 'duck') { f1 = [19, 0, 0]; f2 = [-20, 0, 0]; hip += 19; h1 = [34, -L + 6]; h2 = [-24, -L - 2]; lean = .75; hr = -.6; }
  c.save(); c.scale(p.sx || 1, p.sy || 1);
  const sh = hip - 25 + bob, arm = (x1, y1, x2, y2, b, dk) => {
    if (d.top !== 'shirt') return limb(c, x1, y1, x2, y2, b, 12, dk ? shade(d.jacket, dk) : d.jacket);
    limb(c, x1, y1, x2, y2, b, 8.5, dk ? shade(d.skin, dk * .6) : d.skin); const l = Math.hypot(x2 - x1, y2 - y1) || 1, k = Math.min(.4, 9 / l), q = 2 * k * (1 - k) * b;
    limb(c, x1, y1, x1 + (x2 - x1) * k - (y2 - y1) / l * q, y1 + (y2 - y1) * k + (x2 - x1) / l * q, 0, 13, dk ? shade(d.jacket, dk) : d.jacket);
  };
  if (st === 'glide') { // FINSOZ-Fallschirm
    c.save(); c.translate(0, -L - 80 - 18 * d.head); c.rotate(S(t * 4) * .06);
    c.beginPath(); c.moveTo(-40, 6); c.bezierCurveTo(-38, -34, 38, -34, 40, 6); c.quadraticCurveTo(27, -5, 14, 4); c.quadraticCurveTo(0, -6, -14, 4); c.quadraticCurveTo(-27, -5, -40, 6); c.closePath(); inkPath(c, '#002d60');
    c.beginPath(); c.moveTo(-14, 4); c.quadraticCurveTo(-13, -20, 0, -24); c.quadraticCurveTo(13, -20, 14, 4); c.quadraticCurveTo(0, -6, -14, 4); inkPath(c, '#fff', 2.2); if (ZEICHEN.naturalWidth) { c.scale(p.dir < 0 ? -1 : 1, 1); c.drawImage(ZEICHEN, -8.5, -18, 17, 17.4); } c.restore();
    c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath(); for (const x of [-38, 38]) { c.moveTo(x, -L - 74 - 18 * d.head); c.lineTo(x * .62, -L - 62 - 12 * d.head); } c.stroke();
  }
  c.save(); c.translate(0, hip); c.rotate(lean); c.translate(0, -hip);
  arm(-11 * w, sh + 3, h2[0] * (w * .4 + .6), h2[1] + bob, b2, -.22); daveHand(c, h2[0] * (w * .4 + .6), h2[1] + bob, .95, d, open);
  c.restore();
  const bein = (x1, f, dk) => {
    const y1 = hip + bob, x2 = f[0], y2 = f[1] - 13, col = dk ? shade(d.pants, dk) : d.pants; if (d.hose !== 'kurz') return limb(c, x1, y1, x2, y2, -5, 14, col);
    limb(c, x1, y1, x2, y2, -5, 9, dk ? shade(d.skin, dk * .6) : d.skin); const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, B = q => { const k = -10 * q * (1 - q); return [x1 + dx * q - dy / l * k, y1 + dy * q + dx / l * k]; }, a = B(.78), k = B(.42);
    limb(c, a[0], a[1], x2, y2, 0, 9.5, '#fff6e2'); limb(c, x1, y1, k[0], k[1], -1.5, 15, col);
  };
  bein(-6 * w, f2, -.25); daveShoe(c, f2[0], f2[1], f2[2], d);
  bein(5 * w, f1, 0); daveShoe(c, f1[0], f1[1], f1[2], d);
  if (d.extra === 'laptop' && ['idle', 'run', 'duck'].includes(st)) { c.save(); c.translate(-24 * w, -L - 4 + bob); c.rotate(st === 'run' ? .25 : -.03); c.beginPath(); c.roundRect(-17, -14, 32, 25, 2.5); inkPath(c, '#a59a90', 2.6); c.beginPath(); c.moveTo(11, -14); c.lineTo(11, 11); c.lineWidth = 1.8; c.stroke(); c.scale(p.dir < 0 ? -1 : 1, 1); c.font = '900 13px "Lilita One",Impact,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText('IT', p.dir < 0 ? 3 : -3, 0); c.restore(); }
  c.save(); c.translate(0, hip + bob); c.rotate(lean); daveTorso(c, d, w, p.dir || 1);
  c.beginPath(); c.moveTo(-6, -28); c.lineTo(-5, -38); c.lineTo(9, -38); c.lineTo(8, -28); c.closePath(); inkPath(c, shade(d.skin, -.12), 2.2);
  c.save(); c.translate(1, -34); c.rotate(hr); c.scale(d.head, d.head); daveHead(c, d, p); c.restore();
  c.beginPath(); c.ellipse(1, -29, 11 * w, 4, 0, 0, Math.PI); inkPath(c, d.top === 'shirt' ? shade(d.jacket, -.28) : shade(d.jacket2, -.1), 2.2);
  c.translate(0, -hip - bob);
  const hx = h1[0] * (w * .4 + .6), hy = h1[1] + bob;
  arm((typeof OUTFIT === 'object' && OUTFIT[d.print]?.img ? 15.5 : 10) * w, sh + 4, hx, hy, b1, 0); // Arm gibt das Logo frei
  if (d.extra === 'uhr') { const ax = 10 * w, ay = sh + 4, l = Math.hypot(hx - ax, hy - ay) || 1, u = (hx - ax) / l, v = (hy - ay) / l; c.save(); c.translate(hx - u * 9, hy - v * 9); c.rotate(Math.atan2(v, u)); c.beginPath(); c.roundRect(-3, -6, 6, 12, 2); inkPath(c, '#26262e', 1.6); c.beginPath(); c.arc(0, 0, 4, 0, 7); inkPath(c, '#5fd0e0', 1.8); c.restore(); }
  if (st === 'idle' && t % 9 > 5) { const y = Math.abs(S(t * 3.2)) * 30; c.strokeStyle = '#fff'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + 2, hy + y); c.stroke(); c.beginPath(); c.arc(hx + 2, hy + y, 6, 0, 7); inkPath(c, d.shoes2, 2); c.beginPath(); c.arc(hx + 2, hy + y, 2, 0, 7); c.fillStyle = '#ffc928'; c.fill(); }
  daveHand(c, hx, hy, fist, d, open);
  c.restore(); c.restore();
}
