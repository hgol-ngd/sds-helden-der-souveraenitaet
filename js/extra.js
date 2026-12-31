// Tiere, Partner, Unterwasser-, Himmels- und Archivwelt
const bild = src => { const i = new Image(); i.src = src; return i; };
const GARTEN = bild('img/garten.webp'), KUH = bild('img/tiere/kuh.webp');
// b: Zeichenbreite, hw/hh: Trefferfeld, art: g(eht) s(chwimmt) f(liegt)
const TIERE = {
  rex: { n: 'Legacy-Rex', b: 230, hw: 62, hh: 120, hp: 3, sp: 60, art: 'g', t: 'Altsystem gezähmt! Erst die Daten sichern, dann in Ruhe ablösen.' },
  brachio: { n: 'Laufzeit-Brachio', b: 230, hw: 60, hh: 100, hp: 3, sp: 40, art: 'g', t: 'Langer Hals, lange Laufzeit: Verträge brauchen ein Kündigungsdatum im Kalender.' },
  trike: { n: 'Dreifach-Trike', b: 220, hw: 64, hh: 100, hp: 3, sp: 70, art: 'g', stachel: 1, t: 'Stammdaten dreimal eintippen? Offene Schnittstellen machen Schluss damit.' },
  stego: { n: 'Zettel-Stego', b: 230, hw: 62, hh: 100, hp: 3, sp: 45, art: 'g', stachel: 1, t: 'Papierstapel auf dem Rücken: Erst den Ablauf klären, dann digitalisieren.' },
  mammut: { n: 'Keller-Mammut', b: 230, hw: 66, hh: 118, hp: 3, sp: 55, art: 'g', t: 'Der Server im Keller stammt aus der Eiszeit. Updates halten ihn am Leben.' },
  yeti: { n: 'Backup-Yeti', b: 200, hw: 56, hh: 130, hp: 4, sp: 65, art: 'g', t: 'Alle reden vom Backup, keiner hat es je gesehen. Jetzt schon: Rücksicherung getestet!' },
  drache: { n: 'Lizenz-Drache', b: 270, hw: 52, hh: 100, hp: 3, sp: 70, art: 'f', t: 'Er hütet den Lizenzschatz. Wer Alternativen kennt, verhandelt besser.' },
  hai: { n: 'Daten-Hai', b: 250, hw: 80, hh: 90, hp: 3, sp: 95, art: 's', t: 'Er schnappt nach Klientendaten. An guter Verschlüsselung beißt er sich die Zähne aus.' },
  kroete: { n: 'Zwei-MBit-Kröte', b: 190, hw: 62, hh: 72, hp: 2, sp: 38, art: 's', t: 'Ohne schnelles Netz kriecht auch die beste Pflegesoftware.' },
  plesio: { n: 'Schatten-IT-Nessie', b: 190, hw: 58, hh: 150, hp: 3, sp: 60, art: 's', t: 'Viele nutzen sie, keiner gibt es zu: Gegen Schatten-IT helfen gute Alternativen.' },
  wal: { n: 'Big-Data-Wal', b: 440, hw: 170, hh: 150, hp: 99, sp: 45, art: 's', lieb: 1, t: '' }
};
for (const k in TIERE) TIERE[k].img = bild(`img/tiere/${k}.webp`);
// Partner der 2. SDS-Konferenz. x: offizieller Programmpunkt laut Flyer (Stand September 2026)
const PARTNER = {
  dcv: { n: 'Deutscher Caritasverband', lv: 'klick' },
  wgkd: { n: 'WGKD', lv: 'wolke' },
  v3d: { n: 'Bundesverband diakonischer Einrichtungsträger V3D', lv: 'haus' },
  etes: { n: 'ETES', lv: 'box', x: 'Workshop 4: Ausbruch aus der proprietären Hölle' },
  cancom: { n: 'CANCOM', lv: 'skate' },
  scopevisio: { n: 'Scopevisio', lv: 'flut' },
  curacon: { n: 'CURACON', lv: 'flucht', x: 'Workshop 3: Was wäre, wenn …? Der Ernstfall im Gedankenexperiment' },
  althammer: { n: 'Althammer & Kill', lv: 'post', x: 'Fishbowl-Diskussion: Thomas Althammer auf dem Podium' },
  connext: { n: 'Connext Vivendi', lv: 'luft' },
  dvelop: { n: 'd.velop', lv: 'tresor', x: 'Workshop 6: Souveräne KI im Umfeld sensibler Klienten- und Patientendaten' },
  cnit: { n: 'Caritas-Netzwerk IT', lv: 'tauch', x: 'Keynote 2: Governance und Strategie' },
  schwarz: { n: 'Schwarz Digits', lv: 'cloud', x: 'Workshop 1: Erfahrungsbericht Vivendi-Hosting @STACKIT' },
  avepoint: { n: 'AvePoint', lv: 'loesch', x: 'Workshop 2: Road to (KI-)Heaven' }
};
for (const k in PARTNER) PARTNER[k].img = bild(`img/partner/${k}.png`);

// Logo-Outfits für die Garderobe: Shirtfarbe passend zum Logo
const OUTFIT = { zeichen: { n: 'FINSOZ', src: 'img/logo.png', c: '#002d60' } };
for (const [k, c] of Object.entries({ althammer: '#8f0f5a', avepoint: '#ee4b40', v3d: '#12897f', cancom: '#e4002b', cnit: '#c3282d', connext: '#2f5570', curacon: '#7d858c', dcv: '#b81d1b', dvelop: '#26262e', etes: '#a80f2a', schwarz: '#0a9fae', scopevisio: '#f0ad1e', wgkd: '#d40a12' })) { OUTFIT[k] = { n: PARTNER[k].n, src: `img/partner/${k}.png`, c, img: PARTNER[k].img }; DAVE_OPTIONS.find(q => q.k === 'print').o[k] = PARTNER[k].n; }

Object.assign(THEMES, {
  tauch: { sky: ['#0b6fa8', '#0a4d86', '#072a58'], sun: '#c9fbff', top: '#e8c98a', hi: '#fff0c0', topD: '#a88650', body: ['#6a5a7a', '#241c48'], trace: '#7fd0e0', goo: ['#0c2a50', '#06142c'], l: ['#1b6d9c', '#124f80', '#0b3560'], fg: '#05203f', leaf: ['#2fc49a', '#1c8f8a', '#ff6f8f', '#ffb84a'] },
  himmel: { sky: ['#5a4fc0', '#f29ac0', '#ffe6b8'], sun: '#fff8d8', top: '#ffffff', hi: '#ffffff', topD: '#e3b8dc', body: ['#f0c8e4', '#8a78c8'], trace: '#ffffff', goo: ['#ffe9f2', '#e8b8d8'], l: ['#f7c8dc', '#c99ad8', '#9a80cc'], fg: '#b69ade', leaf: ['#fff', '#ffe0ee', '#ffd24a', '#8fd8f0'] },
  archiv: { sky: ['#3a3f6b', '#8a7fa0', '#f3dcb8'], sun: '#fff2cf', top: '#c98a52', hi: '#ffd9a0', topD: '#8a5530', body: ['#7a4a52', '#2e2142'], trace: '#e0a878', goo: ['#6a4a8a', '#2a1a48'], l: ['#9a86a8', '#6f5a86', '#483a66'], fg: '#231a3c', leaf: ['#5fa86a', '#3a7a5a', '#ff8f6a', '#ffd24a'] }
});
SCENES.tauch = T => [
  [.08, layer(91, (c, R) => { for (let i = 0; i < 9; i++) { const x = i * 266 + R() * 60, h = 260 + R() * 300; c.fillStyle = T.l[0]; c.beginPath(); c.moveTo(x - 150, LH); c.quadraticCurveTo(x - 60, LH - h * .5, x - 20, LH - h); c.quadraticCurveTo(x + 40, LH - h * 1.05, x + 70, LH - h * .7); c.quadraticCurveTo(x + 120, LH - h * .3, x + 190, LH); c.fill(); } })],
  [.25, layer(92, (c, R) => { for (let i = 0; i < 6; i++) { const x = i * 400 + R() * 80; c.save(); c.translate(x + 70, LH); c.rotate((R() - .5) * .4); server(c, -70, -330 - R() * 160, 140, 600, T.l[1], ['#5ff0d0', '#ffd27a'], R); c.restore(); } c.fillStyle = T.l[1]; for (let i = 0; i < 20; i++) puff(c, i * 120, LH + 10 - R() * 40, 80, R); })],
  [.5, layer(93, (c, R) => { c.lineCap = 'round'; for (let i = 0; i < 22; i++) { const x = i * 110 + R() * 40, h = 160 + R() * 330; c.strokeStyle = i % 3 ? T.l[2] : mixc(T.l[2], '#1c8f8a', .35); c.lineWidth = 16 + R() * 10; c.beginPath(); c.moveTo(x, LH + 10); c.bezierCurveTo(x - 50, LH - h * .4, x + 50, LH - h * .7, x + (R() - .5) * 50, LH - h); c.stroke(); } })]];
SCENES.himmel = T => {
  const cl = (c, R, n, y, r, a, b) => { for (let i = 0; i < n; i++) { const x = i * LW / n + R() * 90, yy = y - R() * 120; c.fillStyle = G2(c, yy - r, yy + r, a, b); puff(c, x, yy, r * (.6 + R() * .6), R, 10); } };
  return [[.08, layer(94, (c, R) => { c.lineWidth = 17; for (const x of [700, 1900]) ['#ff8a9a', '#ffc07a', '#fff0a0', '#a8e8b8', '#a0d0ff'].forEach((q, i) => { c.strokeStyle = q; c.globalAlpha = .55; c.beginPath(); c.arc(x, 860, 430 - i * 17, Math.PI, 0); c.stroke(); }); c.globalAlpha = 1; cl(c, R, 10, LH - 40, 130, '#fff5fa', T.l[0]); })],
    [.26, layer(95, (c, R) => { for (let i = 0; i < 6; i++) { const x = i * 400 + 90 + R() * 80, y = 430 + R() * 210; for (let k = 0; k < 3; k++) server(c, x + k * 58, y - 150 + Math.abs(k - 1) * 46, 50, 190, mixc(T.l[1], '#ffffff', .15 + k * .1), ['#fff0a0', '#8ff0e0'], R); c.fillStyle = '#fff2f8'; puff(c, x + 40, y + 46, 62, R); puff(c, x + 130, y + 50, 70, R); } cl(c, R, 9, LH, 120, '#fff0f6', T.l[1]); })],
    [.55, layer(96, (c, R) => cl(c, R, 9, LH + 70, 110, '#ffe6f2', T.l[2]))]];
};
SCENES.archiv = T => {
  const reg = (c, x, y, w, h, col, dk, R) => { c.fillStyle = dk; c.fillRect(x, y, w, h); c.fillStyle = col; for (let j = y; j < y + h; j += 74) c.fillRect(x - 6, j, w + 12, 10); c.fillRect(x - 6, y, 10, h); c.fillRect(x + w - 4, y, 10, h); for (let j = y + 10; j < y + h - 60; j += 74) for (let q = x + 8; q < x + w - 20;) { const b = 12 + R() * 14, hh = 44 + R() * 16; if (R() > .14) { c.fillStyle = mixc(['#e07a4a', '#4a90c0', '#5fa86a', '#ffd27a', '#c05a7a', '#efe2c8'][R() * 6 | 0], col, .42); c.fillRect(q, j + 64 - hh, b, hh); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(q + 3, j + 72 - hh, b - 6, 10); } q += b + 2; } };
  return [[.1, layer(97, (c, R) => { for (let i = 0; i < 7; i++) reg(c, i * 343 + 20, LH - 760, 290, 800, T.l[0], mixc(T.l[0], T.l[1], .6), R); })],
    [.27, layer(98, (c, R) => { for (let i = 0; i < 4; i++) { reg(c, i * 600 + 40 + R() * 60, LH - 520 - R() * 90, 250, 700, T.l[1], mixc(T.l[1], T.l[2], .7), R); const x = i * 600 + 450; c.strokeStyle = T.l[2]; c.lineWidth = 6; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 300); c.stroke(); const g = c.createRadialGradient(x, 340, 10, x, 340, 210); g.addColorStop(0, 'rgba(255,236,170,.55)'); g.addColorStop(1, 'rgba(255,236,170,0)'); c.fillStyle = g; c.fillRect(x - 210, 130, 420, 420); c.fillStyle = T.l[2]; c.beginPath(); c.moveTo(x - 58, 340); c.quadraticCurveTo(x, 260, x + 58, 340); c.fill(); } })],
    [.5, layer(99, (c, R) => { for (let i = 0; i < 14; i++) { const x = i * 172 + R() * 40, h = 60 + R() * 150; c.fillStyle = T.l[2]; for (let y = 0; y < h; y += 46) { c.fillRect(x + R() * 14, LH - y - 44, 118, 42); c.fillStyle = mixc(T.l[2], '#ffd9a0', .16); c.fillRect(x + 40, LH - y - 32, 40, 14); c.fillStyle = T.l[2]; } } })]];
};
const campAlt = SCENES.camp;
SCENES.camp = T => !GARTEN.naturalWidth ? campAlt(T) : [[.22, layer(100, c => { // linker Teil des Gartenbilds, gespiegelt aneinandergesetzt
  c.fillStyle = '#1470d4'; c.fillRect(0, 0, LW, LH); const y0 = 40, k = 1200 / 1160, sh = 740;
  for (const m of [0, 1]) { c.save(); if (m) { c.translate(LW, 0); c.scale(-1, 1); } c.drawImage(GARTEN, 0, 0, 1160, sh, 0, y0, 1202, sh * k); c.restore(); }
  const g = c.createLinearGradient(0, y0, 0, y0 + 60); g.addColorStop(0, '#1470d4'); g.addColorStop(1, 'rgba(20,112,212,0)'); c.fillStyle = g; c.fillRect(0, y0, LW, 60);
  c.fillStyle = '#4a7a2c'; c.fillRect(0, y0 + sh * k - 2, LW, LH); c.fillStyle = 'rgba(235,246,255,.16)'; c.fillRect(0, 0, LW, LH); })]];

const F = (c, px) => { c.font = `${px}px "Lilita One",Impact,sans-serif`; };
function schrift(c, s, x, y, px, col = '#fff', lw = 5) { F(c, px); c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = lw; c.strokeStyle = INK; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); }
function herz(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, 12); c.bezierCurveTo(-22, -4, -12, -20, 0, -9); c.bezierCurveTo(12, -20, 22, -4, 0, 12); inkPath(c, '#ff4d6a', 2.6); c.restore(); }
function drawTier(c, e, t, nah) {
  const B = TIERE[e.k], im = B.img, S = Math.sin; if (!im.naturalWidth) return; const h = B.b * im.naturalHeight / im.naturalWidth, lauf = e.s === 'geh' || e.s === 'los';
  c.save(); c.translate(e.x, e.y); if (B.art === 'g') { c.fillStyle = 'rgba(20,5,30,.26)'; c.beginPath(); c.ellipse(0, 3, B.b * .4, 9, 0, 0, 7); c.fill(); }
  const p = t * (e.s === 'los' ? 22 : 7) + e.x0; let sx = 1, sy = 1, r = 0, dy = 0;
  if (B.art === 'g') { if (lauf && (!e.tame || e.lauf)) { r = S(p) * (e.s === 'los' ? .07 : .03); dy = -Math.abs(S(p)) * (e.s === 'los' ? 12 : 5); } else { sy = 1 + S(t * 3) * .015; } } else { dy = S(t * 2 + e.x0) * 7; r = S(t * 1.7 + e.x0) * .04; if (e.k === 'drache') { sy = 1 + S(t * 9) * .06; sx = 1 - S(t * 9) * .03; } }
  if (e.s === 'warn') { sx = 1.08; sy = .9; c.translate(S(t * 60) * 3, 0); } if (e.s === 'platt') r += S(t * 16) * .04; if (e.weh > 0) { sx *= 1.1; sy *= .88; }
  c.translate(0, dy); c.scale(e.dir > 0 ? -1 : 1, 1); c.rotate(r); c.scale(sx, sy); c.drawImage(im, -B.b / 2, -h + 4, B.b, h);
  c.restore();
  if (e.s === 'platt' && !e.tame) for (let i = 0; i < 3; i++) { const a = t * 5 + i * 2.1; c.save(); c.translate(e.x + Math.cos(a) * 46, e.y - h - 6 + S(a) * 10); c.rotate(a); c.beginPath(); for (let q = 0; q < 10; q++) { const z = q % 2 ? 5 : 12; c[q ? 'lineTo' : 'moveTo'](Math.cos(q * .628) * z, S(q * .628) * z); } c.closePath(); inkPath(c, '#ffcb2e', 2); c.restore(); }
  if (e.tame) { herz(c, e.x, e.y - h - 22 + S(t * 3) * 5, 1.2 + S(t * 6) * .08); return; }
  if (e.s === 'warn') schrift(c, '!', e.x, e.y - h - 14, 58, '#ff5a3a', 10);
  if (nah && !B.lieb && e.s !== 'warn') { schrift(c, B.n, e.x, e.y - h - 30, 21, '#fff', 6); for (let i = 0; i < B.hp; i++) { c.beginPath(); c.arc(e.x + (i - (B.hp - 1) / 2) * 19, e.y - h - 14, 6.5, 0, 7); inkPath(c, i < e.hp ? '#ff4d6a' : 'rgba(29,16,38,.4)', 2.4); } } else if (nah) schrift(c, B.n, e.x, e.y - h - 14, 21, '#c9fbff', 6);
}
function drawBerta(c, b, t) {
  if (!KUH.naturalWidth) return; const S = Math.sin, k = b.got ? Math.min(1, b.got * 3) : 0, hop = b.got ? -Math.abs(S(b.got * 8)) * 22 * Math.max(0, 1 - b.got / 3) : S(t * 2) * 3;
  c.save(); c.translate(b.x, b.y); c.save(); c.translate(0, hop - 20); c.rotate(S(t * (b.got ? 9 : 2.4)) * .05); c.drawImage(KUH, -62, -118, 124, 124); c.restore();
  for (const x of [-60, -30, 0, 30, 60]) { c.beginPath(); c.moveTo(x - 11, 4); c.lineTo(x - 11, -34); c.lineTo(x, -46); c.lineTo(x + 11, -34); c.lineTo(x + 11, 4); c.closePath(); inkPath(c, '#fff', 2.6); } c.beginPath(); c.roundRect(-78, -26, 156, 9, 3); inkPath(c, '#eee6da', 2.4);
  if (k) herz(c, 58, -118 + S(t * 4) * 5, k); c.restore();
}
function logoIn(c, im, x, y, w, h) { if (!im.naturalWidth) return; const k = Math.min(w / im.naturalWidth, h / im.naturalHeight), a = im.naturalWidth * k, b = im.naturalHeight * k; c.drawImage(im, x - a / 2, y - b / 2, a, b); }
function drawKarte(c, k, t) { // Partnerkarte zum Einsammeln
  if (k.got > .5) return; const y = k.y + Math.sin(t * 2.4) * 7, z = k.got ? 1 + k.got * 1.4 : 1; c.save(); c.globalAlpha = k.got ? 1 - k.got * 2 : 1; c.translate(k.x, y); c.scale(z, z);
  const g = c.createRadialGradient(0, 0, 30, 0, 0, 150); g.addColorStop(0, 'rgba(255,240,150,.75)'); g.addColorStop(1, 'rgba(255,240,150,0)'); c.fillStyle = g; c.fillRect(-150, -150, 300, 300);
  c.beginPath(); c.roundRect(-94, -46, 188, 92, 14); inkPath(c, '#fff', 4); c.strokeStyle = '#ffcb2e'; c.lineWidth = 4; c.beginPath(); c.roundRect(-88, -40, 176, 80, 9); c.stroke(); logoIn(c, PARTNER[k.id].img, 0, 0, 158, 62); c.restore();
}
const DATEN = { stamm: ['STAMM', '#0076c0'], doku: ['DOKU', '#d24600'], plan: ['PLAN', '#2fa86a'], abrech: ['ABRECHN.', '#8d5bd0'], hilfe: ['HILFE', '#e0a020'] };
const ITEMNAME = { tablet: 'Tablet', router: 'Router', safe: 'Passwort-Safe', akte: 'Akte', stamm: 'Stammdaten', doku: 'Pflegedoku', plan: 'Dienstplan', abrech: 'Abrechnung', hilfe: 'Hilfepläne' };
const drawItemAlt = drawItem;
drawItem = function (c, k, x, y, s = 1) { // eslint-disable-line no-func-assign
  if (!DATEN[k]) return drawItemAlt(c, k, x, y, s); const [n, col] = DATEN[k]; c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.roundRect(-34, -24, 68, 50, 7); inkPath(c, col, 3); c.fillStyle = 'rgba(255,255,255,.22)'; for (let i = -26; i < 30; i += 12) c.fillRect(i, -20, 4, 42); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-30, -9, 60, 20, 3); c.fill(); c.fillStyle = INK; F(c, 13); c.textAlign = 'center'; c.fillText(n, 0, 6); c.restore();
};
function drawQualle(c, e, t) { const S = Math.sin; c.save(); c.translate(e.x, e.y - 30); if (e.dead) { c.rotate(e.dead * 6); c.globalAlpha = Math.max(0, 1 - e.dead * 1.5); } const q = S(t * 4 + e.x0) * .1; c.strokeStyle = '#ffb3e0'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = -2; i < 3; i++) { c.beginPath(); c.moveTo(i * 9, 6); c.bezierCurveTo(i * 9 + S(t * 5 + i) * 9, 20, i * 9 - S(t * 5 + i) * 9, 32, i * 9 + S(t * 4 + i) * 6, 46); c.stroke(); } c.scale(1 + q, 1 - q); c.beginPath(); c.moveTo(-32, 10); c.bezierCurveTo(-36, -40, 36, -40, 32, 10); for (let i = 3; i > -4; i--) c.quadraticCurveTo(i * 10 + 1, 18, i * 10 - 5, 9); c.closePath(); inkPath(c, '#e86ac0', 3); eyes(c, (e.dir || 1) * 4, -6, 7, e.dir || 1); c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-14, -20, 7, 4, -.6, 0, 7); c.fill(); c.restore(); }
function drawKopie(c, e, t) { c.save(); c.translate(e.x, e.y); if (e.dead) { c.rotate(e.dead * 9); c.globalAlpha = Math.max(0, 1 - e.dead * 1.5); } const p = t * 24; for (const s of [-1, 1]) { c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(s * 9, -14); c.lineTo(s * 9 + Math.sin(p) * s * 9, 0); c.stroke(); } c.translate(0, -34 - Math.abs(Math.sin(p)) * 5); c.rotate((e.dir || 1) * .12); c.beginPath(); c.roundRect(-20, -26, 40, 50, 4); inkPath(c, '#fffbe8', 3); c.fillStyle = '#d24600'; F(c, 11); c.textAlign = 'center'; c.fillText('KOPIE', 0, 17); eyes(c, 0, -8, 6.5, e.dir || 1); c.restore(); }
function drawDatei(c, f, t, nah) {
  if (f.weg > .7) return; const S = Math.sin; c.save(); c.translate(f.x, f.y);
  if (f.weg) { const k = f.weg / .7; for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#fff' : '#ffd27a'; c.globalAlpha = 1 - k; c.save(); c.translate(-28 + i * 7, -30 + k * k * 70 + S(i * 3) * 9); c.rotate(S(i * 5 + k * 9) * .5); c.fillRect(-2, -26, 5, 52); c.restore(); } c.restore(); return; }
  if (nah) { c.fillStyle = 'rgba(255,240,150,.55)'; c.beginPath(); c.arc(0, -36, 62 + S(t * 6) * 4, 0, 7); c.fill(); }
  c.translate(0, nah ? -4 - Math.abs(S(t * 5)) * 4 : 0); c.beginPath(); c.moveTo(-36, -66); c.lineTo(-10, -66); c.lineTo(-3, -57); c.lineTo(36, -57); c.lineTo(36, 0); c.lineTo(-36, 0); c.closePath(); inkPath(c, f.fest ? '#8fc78a' : f.col, 3.2); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-29, -44, 58, 30, 3); c.fill(); c.fillStyle = '#c9bfd2'; c.fillRect(-23, -37, 46, 4); c.fillRect(-23, -29, 38, 4); c.fillRect(-23, -21, 28, 4);
  if (f.fest) { c.strokeStyle = INK; c.lineWidth = 9; c.lineCap = 'round'; const h = () => { c.beginPath(); c.moveTo(2, -26); c.lineTo(14, -14); c.lineTo(36, -44); c.stroke(); }; h(); c.strokeStyle = '#fff'; c.lineWidth = 5; h(); }
  schrift(c, f.n, 0, -74, LESBAR.touch ? 21 : 17, '#fff', 5); c.restore();
}
function drawFrage(c, q, t, z, px = q.x) { // Entscheidungsstation: Private Cloud oder SaaS
  for (const [i, x, n, col, dk] of [[0, q.x - 170, 'PRIVATE CLOUD', '#0076c0', '#00508a'], [1, q.x + 170, 'SAAS', '#d24600', '#943000']]) {
    const on = q.s === 2 && q.a === i, no = q.nein === i + 1 && q.nt > 0; c.save(); c.translate(x, q.y - 4); if (no) c.translate(Math.sin(t * 60) * 5, 0); const p = on ? 0 : Math.sin(t * 3 + i * 2) * 3; c.globalAlpha = q.s === 2 && !on ? .45 : 1;
    c.beginPath(); c.roundRect(-12, -46, 24, 50, 4); inkPath(c, '#fff', 3); c.translate(0, -74 + p); c.beginPath(); c.moveTo(-78, 26); c.bezierCurveTo(-112, 24, -106, -18, -72, -16); c.bezierCurveTo(-66, -50, -16, -58, 2, -34); c.bezierCurveTo(28, -56, 70, -42, 68, -14); c.bezierCurveTo(108, -18, 110, 26, 76, 26); c.closePath(); inkPath(c, no ? '#6a6478' : col, 4); c.fillStyle = dk; c.globalAlpha *= .35; c.fillRect(-74, 12, 148, 10); c.globalAlpha = q.s === 2 && !on ? .45 : 1; F(c, i ? 32 : 21); c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText(n, 0, i ? 8 : 4); c.restore();
  }
  const y = q.y - 172; c.save(); c.translate(px, y); c.scale(z, z); c.font = '800 21px Nunito,"Segoe UI",sans-serif'; const L = ['']; for (const s of q.q.split(' ')) { if (c.measureText(L.at(-1) + s).width > 390) L.push(s + ' '); else L[L.length - 1] += s + ' '; }
  const h = L.length * 28 + 58; c.beginPath(); c.roundRect(-222, -h, 444, h, 18); inkPath(c, '#fff', 4); c.fillStyle = '#002d60'; c.beginPath(); c.roundRect(-218, -h + 4, 436, 36, [14, 14, 0, 0]); c.fill(); F(c, 21); c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText(q.s === 2 ? 'Gut begründet!' : q.t, 0, -h + 30); c.font = '800 21px Nunito,"Segoe UI",sans-serif'; c.fillStyle = INK; L.forEach((s, i) => c.fillText(s.trim(), 0, -h + 66 + i * 28)); lesbar(c, -222, -h, 444, h, q.t, q.q + (q.s === 2 ? '' : '\nPrivate Cloud oder SaaS? Schlag auf die passende Wolke.')); c.restore();
}
function drawBlase(c, v, t) { // Luftquelle
  c.beginPath(); c.moveTo(v.x - 46, v.y + 4); c.quadraticCurveTo(v.x - 30, v.y - 30, v.x - 14, v.y - 26); c.lineTo(v.x + 14, v.y - 26); c.quadraticCurveTo(v.x + 30, v.y - 30, v.x + 46, v.y + 4); c.closePath(); inkPath(c, '#ff8a6a', 3);
  for (let i = 0; i < 12; i++) { const k = (t * .32 + i / 12) % 1, r = 7 + (i * 5) % 13, x = v.x + Math.sin(k * 11 + i * 2) * 24, y = v.y - 30 - k * v.top; c.globalAlpha = Math.min(1, (1 - k) * 3) * .9; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = 'rgba(210,250,255,.35)'; c.fill(); c.strokeStyle = '#e8fdff'; c.lineWidth = 2.4; c.stroke(); c.beginPath(); c.arc(x - r * .3, y - r * .35, r * .22, 0, 7); c.fillStyle = '#fff'; c.fill(); } c.globalAlpha = 1;
}
function drawStrom(c, f, t) { c.save(); c.beginPath(); c.rect(f.x, f.y, f.w, f.hh); c.clip(); c.fillStyle = 'rgba(180,240,255,.13)'; c.fillRect(f.x, f.y, f.w, f.hh); c.strokeStyle = 'rgba(225,252,255,.55)'; c.lineWidth = 4; c.lineCap = 'round'; const d = Math.sign(f.vx); for (let i = 0; i < 16; i++) { const x = f.x + ((((i * 137 + t * f.vx * 1.6) % f.w) + f.w) % f.w), y = f.y + 20 + (i * 71) % (f.hh - 40); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - d * 24, y - 7, x - d * 52, y); c.stroke(); } c.restore(); }
function drawOberflaeche(c, y, x0, vw, t) { c.fillStyle = G2(c, y - 500, y, '#8fd4f5', '#eafaff'); c.beginPath(); c.moveTo(x0 - 40, y - 1400); for (let x = Math.floor(x0 / 24) * 24 - 48; x <= x0 + vw + 48; x += 24) c.lineTo(x, y + Math.sin(x * .017 + t * 1.8) * 7); c.lineTo(x0 + vw + 48, y - 1400); c.closePath(); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); for (let x = Math.floor(x0 / 24) * 24 - 48; x <= x0 + vw + 48; x += 24) c.lineTo(x, y + Math.sin(x * .017 + t * 1.8) * 7); c.stroke(); }
function drawFeuer(c, f, t) { c.save(); c.translate(f.x, f.y); c.rotate(Math.atan2(f.vy, f.vx)); for (const [r, col] of [[24, '#ff6a1f'], [16, '#ffb02e'], [8, '#fff3b0']]) { c.beginPath(); c.moveTo(r, 0); c.quadraticCurveTo(r * .6, -r, -r * .4, -r * .8); c.quadraticCurveTo(-r * 1.2, -r * .3, -r * 2 - Math.sin(t * 40) * 6, 0); c.quadraticCurveTo(-r * 1.2, r * .3, -r * .4, r * .8); c.quadraticCurveTo(r * .6, r, r, 0); if (r === 24) inkPath(c, col, 3); else { c.fillStyle = col; c.fill(); } } c.restore(); }

// ---------- Campingplatz (Suchspiel aus der Vogelperspektive), Tierheim, Titelbild ----------
const PLATZ = bild('img/campingplatz.webp'), WAGEN = bild('img/wohnwagen.webp'), HEIM = bild('img/tierheim.webp'), PLATZ_Y = -1248;
const HINDERNIS = [[99, 47, 283, 152], [278, 115, 372, 180], [364, 46, 478, 111], [530, 49, 688, 156], [13, 194, 117, 269], [195, 201, 313, 266], [286, 261, 453, 373], [507, 263, 600, 314], [37, 362, 189, 461], [515, 367, 637, 439], [683, 192, 800, 260], [410, 147, 490, 196], [9, 255, 81, 304], [119, 288, 191, 339], [750, 90, 834, 135], [831, 45, 891, 78], [946, 28, 1024, 84], [1031, 51, 1146, 129], [886, 193, 934, 233], [1129, 133, 1238, 193], [1290, 49, 1406, 136], [1307, 169, 1479, 285], [892, 258, 988, 310], [1045, 223, 1197, 298], [689, 291, 877, 398], [996, 319, 1087, 378], [1143, 330, 1265, 427], [1331, 347, 1501, 465], [907, 430, 1016, 502], [730, 462, 904, 552], [1037, 506, 1169, 596], [1208, 439, 1276, 498], [1290, 490, 1418, 558], [31, 493, 185, 600], [162, 633, 338, 734], [215, 475, 289, 515], [282, 538, 398, 603], [430, 580, 558, 652], [632, 573, 760, 647], [397, 683, 503, 747], [535, 648, 655, 705], [47, 769, 201, 879], [346, 788, 472, 876], [211, 903, 331, 978], [636, 727, 750, 800], [541, 833, 679, 911], [546, 534, 598, 580], [852, 592, 946, 648], [1002, 663, 1100, 748], [1157, 612, 1309, 720], [1317, 705, 1457, 824], [1390, 560, 1506, 632], [756, 670, 870, 726], [816, 775, 960, 875], [745, 822, 849, 892], [1079, 777, 1215, 850], [1227, 848, 1367, 923], [1004, 880, 1136, 980], [1389, 883, 1509, 963], [691, 914, 807, 979], [1182, 936, 1250, 976]].map(q => [q[0] * 2, q[1] * 2 + PLATZ_Y, q[2] * 2, q[3] * 2 + PLATZ_Y]);
const frei = (x, y, r = 14) => x > 30 && x < 3042 && y > PLATZ_Y + 50 && y < PLATZ_Y + 2030 && !HINDERNIS.some(q => x + r > q[0] && x - r < q[2] && y + r * .6 > q[1] && y - r * .6 < q[3]);
Object.assign(THEMES, { platz: { ...THEMES.camp, sky: ['#7ab030', '#6fa52b', '#86bb3a'] } }, { heim: { ...THEMES.camp } });
SCENES.platz = () => []; SCENES.heim = T => SCENES.camp(T);
function drawPlatz(c) { c.fillStyle = '#6fa52b'; c.fillRect(-60, PLATZ_Y - 400, 3200, 2900); if (PLATZ.naturalWidth) c.drawImage(PLATZ, 0, PLATZ_Y, 3072, 2048); else { c.fillStyle = '#7ab030'; c.fillRect(0, PLATZ_Y, 3072, 2048); } }
function drawBusch(c, b, t) { // Tarnbusch
  if (b.weg > 1) return; const S = Math.sin, k = b.weg || 0, w = b.wackel > 0 ? S(t * 50) * 5 : S(t * 2 + b.x) * 1.2; c.save(); c.translate(b.x + w, b.y); c.globalAlpha = 1 - k; c.scale(1 + k * .6, 1 - k * .5); c.fillStyle = 'rgba(20,40,10,.3)'; c.beginPath(); c.ellipse(0, 2, 104, 20, 0, 0, 7); c.fill();
  c.beginPath(); for (const [x, y, r] of [[-66, -26, 36], [66, -26, 36], [-36, -66, 42], [36, -66, 42], [0, -92, 38], [0, -34, 52]]) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 7); } c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); c.fillStyle = '#3d8a34'; c.fill();
  c.fillStyle = '#5fae45'; for (const [x, y, r] of [[-60, -36, 22], [-30, -78, 26], [38, -76, 24], [4, -102, 22], [62, -36, 18], [4, -46, 26]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.strokeStyle = '#2c6a2a'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const x = -70 + i * 18, y = -20 - (i * 37) % 70; c.beginPath(); c.arc(x, y, 9, .4, 2.4); c.stroke(); }
  schrift(c, '?', 0, -38, 48, '#ffcb2e', 8); c.restore();
}
function drawWagen(c, x, y, b, k) { if (!WAGEN.naturalWidth) return; const h = b * WAGEN.naturalHeight / WAGEN.naturalWidth; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = 'rgba(20,40,10,.3)'; c.beginPath(); c.ellipse(0, 0, b * .48, 20, 0, 0, 7); c.fill(); c.drawImage(WAGEN, -b / 2, -h + 6, b, h); c.restore(); }
function drawHeim(c, x, y) { if (HEIM.naturalWidth) c.drawImage(HEIM, x - 690, y - 822, 1380, 843); }
let racks = null;
function titelbild(c, W, H, t, cx, cy, r) { // Neonportal mit goldener 2, frei nach dem Plakat zur Staffel zwei
  const S = Math.sin, g = c.createRadialGradient(cx, cy, r * .1, cx, cy, Math.max(W, H) * .8); g.addColorStop(0, '#dff8ff'); g.addColorStop(.16, '#5fc8f5'); g.addColorStop(.36, '#1668c4'); g.addColorStop(.62, '#0b2c6e'); g.addColorStop(1, '#050f2e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(70,170,240,.32)'; for (let i = 0; i < 16; i++) { const w = 34 + (i * 29) % 40, h = 90 + (i * 83) % 190, x = W - i * 47 - 20; if (x < W * .55) break; c.fillRect(x, H * .62 - h, w, h + 300); if (i % 3 === 1) { c.beginPath(); c.moveTo(x, H * .62 - h); c.lineTo(x + w / 2, H * .62 - h - 90); c.lineTo(x + w, H * .62 - h); c.fill(); } }
  c.strokeStyle = 'rgba(110,210,255,.2)'; c.lineWidth = 2; const hz = H * .74; for (let i = 0; i < 9; i++) { const y = hz + (H - hz) * ((i + t * .3 % 1) / 9) ** 2; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } for (let i = -14; i < 15; i++) { c.beginPath(); c.moveTo(cx + i * 40, hz); c.lineTo(cx + i * 190, H); c.stroke(); }
  c.save(); c.translate(cx, cy); for (const [q, lw, a, v] of [[1.42, 3, .6, .1], [1.3, 10, .28, -.16], [1.18, 4, .85, .22], [1.08, 2, .6, -.3]]) { c.strokeStyle = `rgba(150,232,255,${a})`; c.lineWidth = lw; c.setLineDash([r * .9, r * .1, r * .25, r * .16]); c.lineDashOffset = t * v * 200; c.beginPath(); c.arc(0, 0, r * q, 0, 7); c.stroke(); } c.setLineDash([]);
  racks ||= [[-1.75, -.8, .95, -.3], [1.75, -.85, .95, .35], [-2.35, .35, .8, .25], [2.3, .4, .8, -.25]]; for (const [x, y, z, a] of racks) { c.save(); c.translate(x * r, y * r + S(t * .9 + x) * 9); c.rotate(a + S(t * .6 + y) * .05); const w = r * .46 * z, h = r * .74 * z; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 6); inkPath(c, '#15305f', 4); for (let i = 0; i < 6; i++) { c.fillStyle = '#0a1a3c'; c.fillRect(-w * .4, -h * .43 + i * h * .145, w * .8, h * .1); c.fillStyle = S(t * 6 + i * 2 + x) > 0 ? '#5fe0ff' : '#ff9a2e'; c.fillRect(-w * .34, -h * .405 + i * h * .145, w * .1, h * .05); c.fillStyle = '#3f8ad0'; c.fillRect(-w * .16, -h * .39 + i * h * .145, w * .46, h * .022); } c.restore(); }
  for (const [x, y, z] of [[-1.98, -1.22, 1], [2, -1.2, .9], [2.2, 1, .8]]) { const s = r * .42 * z * (1 + S(t * 5 + x) * .08), q = c.createRadialGradient(x * r, y * r, 1, x * r, y * r, s); q.addColorStop(0, '#fff6cc'); q.addColorStop(.25, 'rgba(255,180,50,.9)'); q.addColorStop(1, 'rgba(255,110,20,0)'); c.fillStyle = q; c.beginPath(); for (let i = 0; i < 22; i++) { const a = i * Math.PI / 11 + x, d = i % 2 ? s * .35 : s * (.7 + (i * 7 % 5) / 12); c[i ? 'lineTo' : 'moveTo'](x * r + Math.cos(a) * d, y * r + S(a) * d); } c.fill(); }
  for (let i = 0; i < 34; i++) { const k = (t * .12 + i * .137) % 1, a = i * 2.4, d = r * (.9 + k * 2.2); c.fillStyle = i % 3 ? `rgba(120,215,255,${1 - k})` : `rgba(255,170,60,${1 - k})`; c.save(); c.translate(Math.cos(a) * d, S(a) * d * .8); c.rotate(a + t); c.fillRect(-4, -4, 8 + i % 4 * 2, 8); c.restore(); }
  const zwei = () => { c.beginPath(); c.moveTo(-r * .42, -r * .32); c.bezierCurveTo(-r * .42, -r * .95, r * .46, -r * .95, r * .44, -r * .3); c.bezierCurveTo(r * .42, r * .1, -r * .2, r * .36, -r * .4, r * .62); c.lineTo(r * .5, r * .62); };
  c.lineCap = 'butt'; c.lineJoin = 'miter'; c.save(); c.translate(-r * .05, r * .07); zwei(); c.strokeStyle = '#04102c'; c.lineWidth = r * .4; c.stroke(); c.restore(); const au = c.createLinearGradient(0, -r, 0, r); au.addColorStop(0, '#ffe9a8'); au.addColorStop(.5, '#e0932e'); au.addColorStop(1, '#ffd77a');
  for (const [col, lw] of [[au, .36], ['#0a2a6c', .29], ['#38b6ff', .2], ['#0c2f78', .165], ['#7fe0ff', .1], ['#0c2f78', .066]]) { zwei(); c.strokeStyle = col; c.lineWidth = r * lw; c.stroke(); } c.restore();
}
