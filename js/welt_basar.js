// Der Überredungsgipfel: fünf erfundene Verkäufer, fünf Bühnen, ein freundliches und klares Nein.
Object.assign(Snd.songs, { basar: { bpm: 120, root: 98, ch: [0, 5, -2, 3], bass: '0..7..0.4..7..9.', lead: '7..9..c.b.9.7...5..7..9.7.4.2...', kick: 'x...x..xx...x...', hat: '..x.x.x...x.x.xx', wave: 'triangle' } });
Object.assign(THEMES, { basar: { sky: ['#2a2466', '#b04c86', '#ffc58a'], sun: '#ffeebf', top: '#d1293d', hi: '#ffd76a', topD: '#7a1226', body: ['#7d4550', '#2e1a3a'], trace: '#e0a060', goo: ['#8a3f8c', '#2a1650'], l: ['#8d5a9c', '#5f3a82', '#352158'], fg: '#1c1030', leaf: ['#5fae45', '#2f7f58', '#ff7a9a', '#ffc84a'] } });
Object.assign(SIGNS, {
  bsStart: ['Fünf Verkäufer wollen dich überzeugen. Hör zu, frag nach und sag freundlich Nein', 'Fünf Verkäufer wollen dich überzeugen. Hör zu, frag nach und sag freundlich Nein'],
  bsDeal: ['X oder J: Verträge zurückschlagen. Über schwere Rollen springst du', 'Schlag: Verträge zurückschicken. Über schwere Rollen springst du'],
  bsGratis: ['Fang nur Geschenke mit grüner Schleife. Am roten Paket hängt ein Preisschild!', 'Fang nur Geschenke mit grüner Schleife. Am roten Paket hängt ein Preisschild!'],
  bsBillig: ['X oder J auf Pakete mit Sternchen *: Dort steckt das Kleingedruckte', 'Schlag auf Pakete mit Sternchen *: Dort steckt das Kleingedruckte'],
  bsPaket: ['Pakete in der richtigen Reihenfolge lösen. Der Plan hängt an der Wand', 'Pakete in der richtigen Reihenfolge lösen. Der Plan hängt an der Wand'],
  bsPreis: ['Steig auf die Wolke. Oben läufst du gegen die Rolltreppe zum Notausgang', 'Steig auf die Wolke. Oben läufst du gegen die Rolltreppe zum Notausgang']
});
{
const AW = 900, QX = 370, FX = 785, FARBE = ['#6b2f9e', '#d23f7d', '#e07a1c', '#2c7a5c', '#2f6fc0'];
const BUEHNEN = [
  { id: 'deal', name: 'Herr Großdeal', h: 236, motto: 'NUR HEUTE!', n: 5, rn: 2, cur: ['#6b2f9e', '#3a1766', '#8f4fc4'],
    hallo: 'Hier ist ein riesiger Vertrag! Nur heute!', los: ['Schlag die Verträge zurück! Schwere Rollen überspringst du.'],
    ok: 'Was kostet es in drei Jahren?', no: 'Wo soll ich unterschreiben?', ja: 'Gute Frage! Rechne die ganze Laufzeit durch, nicht nur den ersten Monat. Zeitdruck ist kein Argument.', tschuess: 'Verstanden. Kein Vertrag heute. Alles Gute, Dave!' },
  { id: 'gratis', name: 'Herr Allesgratis', h: 236, motto: 'ALLES GRATIS!', n: 7, rn: 3, cur: ['#d23f7d', '#8a1f56', '#f07aa8'],
    hallo: 'Geschenke für dich! Greif einfach zu!', los: ['Fang Geschenke mit grüner Schleife. Rote kleben an dir: Schlagen schüttelt sie ab.'],
    ok: 'Wer kann mitlesen?', no: 'Gibt es noch mehr Geschenke?', ja: 'Gute Frage! Kostet ein Dienst kein Geld, prüfe: Womit verdient der Anbieter, und wer sieht die Daten?', tschuess: 'Du passt gut auf. Mach es gut, Dave!' },
  { id: 'billig', name: 'Herr Billigmodell', h: 240, motto: 'SUPERBILLIG!*', n: 4, rn: 2, cur: ['#e08a2c', '#94420f', '#f7b45a'],
    hallo: 'Alles superbillig! Das Band läuft schon!', los: ['Schlag nur Pakete mit Sternchen * auf. Bei falschen läuft das Band schneller.'],
    ok: 'Wo liegen die Daten?', no: 'Gibt es das noch billiger?', ja: 'Gute Frage! Lass dir schriftlich geben, wo die Daten liegen und welche Firmen damit arbeiten.', tschuess: 'Du liest ja wirklich alles. Bis bald, Dave!' },
  { id: 'paket', name: 'Herr Rundumpaket', h: 236, motto: 'ALLES IN EINEM!', n: 5, rn: 2, cur: ['#2c7a5c', '#123f38', '#55a880'],
    hallo: 'Du bekommst einfach alles von mir. Bleib doch hier!', los: ['Eingebaut! Löse die Pakete nach dem Plan an der Wand. Hängt es hoch: springen und schlagen.'],
    ok: 'Welche Schnittstellen sind offen?', no: 'Was kann ich noch dazubuchen?', ja: 'Gute Frage! Offene Schnittstellen halten dir die Wahl frei. So kannst du später einzelne Teile austauschen.', tschuess: 'Du packst lieber selbst. Auf Wiedersehen, Dave!' },
  { id: 'preis', name: 'Herr Wolkenpreis', h: 244, motto: 'IMMER HÖHER!', n: 1, rn: 3, cur: ['#2f6fc0', '#173a78', '#6aa8ea'],
    hallo: 'Einsteigen bitte! Hier geht es immer nach oben!', los: ['Steig auf die Wolke!'],
    ok: 'Wie komme ich an meine Daten, wenn ich kündige?', no: 'Geht es noch höher hinauf?', ja: 'Gute Frage! Klär den Ausstieg vor dem Einstieg: Format, Frist und Kosten gehören in den Vertrag.', tschuess: 'Du kennst den Ausgang. Gute Reise, Dave!' }
];
for (const b of BUEHNEN) b.im = bild(`img/basar/${b.id}.webp`);
const PLAN = ['SICHERN', 'EXPORT', 'TESTEN', 'KÜNDIGEN', 'LÖSCHEN'];
const KLEIN = ['Preis steigt nach 3 Monaten', 'Hilfe kostet extra', 'Laufzeit: 5 Jahre', 'Ort der Daten: unbekannt'];
const PREISE = ['1 €', '2 €', '4 €', '8 €', '16 €', '32 €', '64 €', '99 €'];
const kurz = b => (b.runde ? b.b.rn : b.b.n);

// ---------- Bilder aus dem Zwischenspeicher ----------
const lager = {}, stueck = (n, x0, y0, w, h, fn, q = 1.5) => { let s = lager[n]; if (!s) { const cv = document.createElement('canvas'); cv.width = Math.ceil(w * q); cv.height = Math.ceil(h * q); const c = cv.getContext('2d'); c.scale(q, q); c.translate(-x0, -y0); fn(c, rng(n.length * 57 + 9)); s = lager[n] = { cv, x0, y0, w, h }; } return s; };
const leg = (c, s, x, y) => c.drawImage(s.cv, x + s.x0, y + s.y0, s.w, s.h);
const eckig = (c, x, y, w, h, r, f, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); inkPath(c, f, lw); };
const lupe = G => G.clamp(.74 * G.VW / innerWidth, 1, 1.4);
const text = (c, s, x, y, px, col) => { F(c, px); c.textAlign = 'center'; c.fillStyle = col; c.fillText(s, x, y); };
function umbruch(c, s, w) { const L = ['']; for (const q of s.split(' ')) { const a = L[L.length - 1]; if (a && c.measureText(a + ' ' + q).width > w) L.push(q); else L[L.length - 1] = a ? a + ' ' + q : q; } return L; }
function wimpel(c, x0, y0, x1, y1, tief, t, lampen) { // Girlande zwischen zwei Punkten
  const n = Math.max(4, Math.round(Math.abs(x1 - x0) / 38)), Y = u => y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * tief + (t ? Math.sin(t * 1.4 + x0 + u * 5) * 2.5 : 0);
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= n; i++) c[i ? 'lineTo' : 'moveTo'](x0 + (x1 - x0) * i / n, Y(i / n)); c.stroke();
  for (let i = 1; i < n; i++) { const u = i / n, x = x0 + (x1 - x0) * u, y = Y(u); if (lampen) { c.fillStyle = 'rgba(255,225,130,.28)'; c.beginPath(); c.arc(x, y + 8, 15, 0, 7); c.fill(); c.beginPath(); c.arc(x, y + 8, 6.5, 0, 7); inkPath(c, Math.sin(t * 3 + i * 2.1) > -.5 ? '#ffe9a0' : '#e8a94a', 1.8); } else { c.beginPath(); c.moveTo(x - 11, y - 1); c.lineTo(x + 11, y - 1); c.lineTo(x, y + 24); c.closePath(); inkPath(c, ['#ffcb2e', '#12a59c', '#ff7a9a', '#fff4e0', '#4a90e2'][i % 5], 2); } }
}
function vorhang(c, i) { // Bühnenbild, Nullpunkt links unten
  const [a, d, h] = BUEHNEN[i].cur, W = AW - 50, H = 370; c.save(); c.translate(50, 0);
  c.fillStyle = 'rgba(15,6,30,.35)'; c.fillRect(6, -H, W - 12, H); c.beginPath(); c.rect(12, -H + 14, W - 24, H - 14); inkPath(c, d, 3);
  for (let x = 12, k = 0; x < W - 14; x += 34, k++) { const g = c.createLinearGradient(x, 0, x + 34, 0); g.addColorStop(0, d); g.addColorStop(.45, a); g.addColorStop(.62, h); g.addColorStop(1, d); c.fillStyle = g; c.beginPath(); c.moveTo(x, -H + 20); c.lineTo(x + 34, -H + 20); c.quadraticCurveTo(x + 29, -H / 2, x + 34, -6); c.quadraticCurveTo(x + 17, 5, x, -6); c.quadraticCurveTo(x + 5, -H / 2, x, -H + 20); c.fill(); }
  c.fillStyle = G2(c, -H, 0, 'rgba(255,240,200,.16)', 'rgba(15,5,30,.45)'); c.fillRect(14, -H + 16, W - 28, H - 16);
  const l = c.createRadialGradient(W * .42, -150, 20, W * .42, -150, 330); l.addColorStop(0, 'rgba(255,244,205,.42)'); l.addColorStop(1, 'rgba(255,244,205,0)'); c.fillStyle = l; c.fillRect(14, -H + 16, W - 28, H - 16);
  for (let k = 0; k < 10; k++) { const x = 6 + k * (W - 12) / 10, b = (W - 12) / 10; c.beginPath(); c.moveTo(x, -H - 6); c.lineTo(x + b, -H - 6); c.lineTo(x + b, -H + 26); c.quadraticCurveTo(x + b / 2, -H + 74, x, -H + 26); c.closePath(); inkPath(c, k % 2 ? a : mixc(a, '#ffffff', .22), 2.6); c.strokeStyle = '#ffd76a'; c.lineWidth = 5; c.beginPath(); c.moveTo(x + 2, -H + 25); c.quadraticCurveTo(x + b / 2, -H + 71, x + b - 2, -H + 25); c.stroke(); }
  for (const x of [-12, W - 12]) { for (let y = -H - 30; y < -10; y += 38) { c.strokeStyle = '#cfd3e2'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 3, y); c.lineTo(x + 21, y + 38); c.moveTo(x + 21, y); c.lineTo(x + 3, y + 38); c.stroke(); } for (const q of [0, 18]) eckig(c, x + q, -H - 34, 6, H + 34, 2, '#eef0f6', 2.2); }
  eckig(c, -14, -H - 44, W + 28, 16, 5, '#eef0f6', 2.6); for (let k = 0; k < 6; k++) { const x = 60 + k * (W - 120) / 5; c.beginPath(); c.moveTo(x - 13, -H - 28); c.lineTo(x + 13, -H - 28); c.lineTo(x + 18, -H - 8); c.lineTo(x - 18, -H - 8); c.closePath(); inkPath(c, '#3a3350', 2.4); c.beginPath(); c.ellipse(x, -H - 7, 16, 5, 0, 0, 7); inkPath(c, '#fff3b0', 2); }
  const m = BUEHNEN[i].motto; c.save(); c.translate(W * .4, -H + 6); c.rotate(-.015); eckig(c, -190, -34, 380, 62, 14, '#ffcb2e', 4); eckig(c, -181, -26, 362, 46, 10, '#fff7df', 2); text(c, m, 0, 9, 34, i === 1 ? '#a8215f' : mixc(d, '#000000', .1)); c.restore(); c.restore();
}
function podest(c, i) { const a = BUEHNEN[i].cur; c.beginPath(); c.moveTo(-112, 4); c.lineTo(-104, -26); c.lineTo(104, -26); c.lineTo(112, 4); c.closePath(); inkPath(c, a[0], 3); eckig(c, -110, -34, 220, 13, 5, '#ffd76a', 2.6); for (let k = 0; k < 8; k++) { c.beginPath(); c.arc(-84 + k * 24, -9, 5, 0, 7); inkPath(c, '#ffe9a0', 1.8); } }
function stand(c, k, h, w) { // Marktstand unter einer Plattform, Nullpunkt unten links
  const C = [['#ffcb2e', '#fff7df'], ['#12a59c', '#eafff6'], ['#ff7a9a', '#fff0f4'], ['#4a90e2', '#eef6ff']][k % 4];
  for (const x of [8, w - 18]) eckig(c, x, -h + 6, 10, h - 4, 3, '#a5672f', 2.4); c.fillStyle = 'rgba(30,10,40,.45)'; c.fillRect(18, -h + 20, w - 36, h - 20);
  eckig(c, 4, -58, w - 8, 60, 5, '#c98242', 3); c.fillStyle = '#8f5526'; for (let y = -44; y < -4; y += 16) c.fillRect(8, y, w - 16, 3);
  const n = Math.max(3, Math.floor((w - 24) / 30)); for (let i = 0; i < n; i++) { const x = 22 + i * (w - 44) / Math.max(1, n - 1); c.beginPath(); if (k % 4 === 0) c.arc(x, -68, 11, 0, 7); else if (k % 4 === 1) c.roundRect(x - 10, -84, 20, 26, 4); else if (k % 4 === 2) c.ellipse(x, -66, 13, 8, 0, 0, 7); else c.roundRect(x - 12, -76, 24, 18, 3); inkPath(c, [['#ff8a3a', '#e5322d', '#8be04e'], ['#9fe3ff', '#ffd76a', '#ff9ab0'], ['#e6a860', '#d98b3d', '#f4cf8a'], ['#fff', '#cfe6ff', '#ffe0b0']][k % 4][i % 3], 2.2); }
  const m = Math.round(w / 28); for (let i = 0; i < m; i++) { const x = -6 + i * (w + 12) / m, b = (w + 12) / m; c.beginPath(); c.moveTo(x, -h + 10); c.lineTo(x + b, -h + 10); c.lineTo(x + b, -h + 38); c.arc(x + b / 2, -h + 38, b / 2, 0, Math.PI); c.closePath(); inkPath(c, C[i % 2], 2.4); }
}
function laterne(c) { eckig(c, -5, -300, 10, 304, 3, '#4b3a5c', 2.6); eckig(c, -16, -10, 32, 14, 4, '#4b3a5c', 2.6); for (const s of [-1, 1]) { c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(0, -270); c.quadraticCurveTo(s * 32, -300, s * 34, -262); c.stroke(); c.strokeStyle = '#6d5985'; c.lineWidth = 3; c.stroke(); c.fillStyle = 'rgba(255,226,130,.25)'; c.beginPath(); c.arc(s * 34, -242, 32, 0, 7); c.fill(); c.beginPath(); c.ellipse(s * 34, -242, 14, 18, 0, 0, 7); inkPath(c, '#ffe39a', 2.4); } c.beginPath(); c.arc(0, -308, 9, 0, 7); inkPath(c, '#ffd76a', 2.4); }
function palme(c, R) { c.beginPath(); c.moveTo(-22, -34); c.lineTo(22, -34); c.lineTo(16, 4); c.lineTo(-16, 4); c.closePath(); inkPath(c, '#e0a040', 2.8); eckig(c, -26, -42, 52, 11, 4, '#ffd76a', 2.4); for (let i = -4; i < 5; i++) { c.save(); c.translate(0, -40); c.rotate(i * .3); c.beginPath(); c.moveTo(-4, 0); c.quadraticCurveTo(-15, -46, 0, -90 + Math.abs(i) * 9); c.quadraticCurveTo(15, -46, 4, 0); c.closePath(); inkPath(c, i % 2 ? '#3f9a4a' : '#5fc05a', 2); c.restore(); } }
function kordel(c) { for (const x of [-60, 60]) { eckig(c, x - 4, -62, 8, 64, 3, '#ffd76a', 2.4); c.beginPath(); c.arc(x, -66, 8, 0, 7); inkPath(c, '#ffd76a', 2.4); eckig(c, x - 14, -4, 28, 8, 4, '#c98a2a', 2.2); } for (const [l, k] of [[11, INK], [6, '#b51f4a']]) { c.strokeStyle = k; c.lineWidth = l; c.lineCap = 'round'; c.beginPath(); c.moveTo(-54, -54); c.quadraticCurveTo(0, -18, 54, -54); c.stroke(); } }
function vertragBild(c) { eckig(c, -40, -50, 80, 100, 5, '#fff8e6', 3.4); c.fillStyle = '#e5322d'; c.fillRect(-37, -47, 74, 22); text(c, 'VERTRAG', 0, -30, 17, '#fff'); c.fillStyle = '#a99c90'; for (let i = 0; i < 5; i++) c.fillRect(-28, -14 + i * 9, i === 4 ? 24 : 56, 4); c.beginPath(); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283, r = i % 2 ? 15 : 11; c[i ? 'lineTo' : 'moveTo'](20 + Math.cos(a) * r, 34 + Math.sin(a) * r); } c.closePath(); inkPath(c, '#ffcb2e', 2); }
function geschenk(c, gut) { eckig(c, -26, -40, 52, 42, 5, gut ? '#fff7df' : '#e5324a', 3); c.fillStyle = gut ? '#38a852' : '#ffcb2e'; c.fillRect(-6, -39, 12, 40); eckig(c, -30, -50, 60, 14, 4, gut ? '#fff' : '#f4566b', 2.6); c.fillStyle = gut ? '#38a852' : '#ffcb2e'; c.fillRect(-6, -48, 12, 10); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, -50); c.bezierCurveTo(s * 10, -78, s * 34, -70, s * 24, -56); c.quadraticCurveTo(s * 14, -48, 0, -50); inkPath(c, gut ? '#4cc46a' : '#ffe27a', 2.4); } if (gut) { c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-5, -20); c.lineTo(-1, -14); c.lineTo(6, -27); c.stroke(); } }
function preisschild(c, t, s = '€') { c.save(); c.translate(24, -34); c.rotate(.5 + Math.sin(t * 5) * .35); c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, 0); c.lineTo(4, 12); c.stroke(); c.beginPath(); c.moveTo(4, 9); c.lineTo(18, 18); c.lineTo(18, 42); c.lineTo(-10, 42); c.lineTo(-10, 18); c.closePath(); inkPath(c, '#fff3a0', 2.6); text(c, s, 4, 39, 22, '#a8215f'); c.restore(); }
function paketBild(c, stern) { eckig(c, -42, -76, 84, 76, 6, '#d9a05a', 3.2); c.fillStyle = '#b97f3c'; c.fillRect(-39, -44, 78, 9); c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(-38, -72, 76, 6); eckig(c, -30, -34, 38, 25, 3, '#fff7df', 2); text(c, '1 €', -11, -14, 19, '#c1272d'); if (stern) { c.beginPath(); c.arc(22, -54, 19, 0, 7); inkPath(c, '#fff', 3); c.strokeStyle = '#a8215f'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 3; i++) { const a = i * 1.047 + .52; c.beginPath(); c.moveTo(22 - Math.cos(a) * 10, -54 - Math.sin(a) * 10); c.lineTo(22 + Math.cos(a) * 10, -54 + Math.sin(a) * 10); c.stroke(); } } }
function zeichenIkon(c, k, x, y) { // kleine Bilder auf den Paketen
  c.save(); c.translate(x, y); c.lineCap = 'round'; const L = (f, lw = 2.4) => inkPath(c, f, lw);
  if (k === 0) { eckig(c, -17, -17, 34, 34, 4, '#4a90e2', 2.4); c.fillStyle = '#fff'; c.fillRect(-9, -15, 18, 11); c.fillRect(-11, 3, 22, 12); } // Speichern
  if (k === 1) { eckig(c, -18, -2, 36, 19, 4, '#ffcb2e', 2.4); c.beginPath(); c.moveTo(-6, 6); c.lineTo(-6, -8); c.lineTo(-14, -8); c.lineTo(0, -22); c.lineTo(14, -8); c.lineTo(6, -8); c.lineTo(6, 6); c.closePath(); L('#8be04e'); }
  if (k === 2) { eckig(c, -15, -19, 30, 37, 4, '#fff', 2.4); c.strokeStyle = '#38a852'; c.lineWidth = 5; c.beginPath(); c.moveTo(-8, 1); c.lineTo(-2, 8); c.lineTo(9, -8); c.stroke(); }
  if (k === 3) { c.beginPath(); c.moveTo(-14, -18); c.lineTo(8, -18); c.lineTo(8, 18); c.lineTo(-14, 18); c.closePath(); L('#8a4a2a'); c.beginPath(); c.moveTo(-2, -4); c.lineTo(10, -4); c.lineTo(10, -11); c.lineTo(22, 1); c.lineTo(10, 13); c.lineTo(10, 6); c.lineTo(-2, 6); c.closePath(); L('#8be04e'); }
  if (k === 4) { c.beginPath(); c.moveTo(-13, -10); c.lineTo(13, -10); c.lineTo(10, 18); c.lineTo(-10, 18); c.closePath(); L('#cfd3e2'); eckig(c, -17, -17, 34, 7, 3, '#8a90a8', 2.4); c.strokeStyle = INK; c.lineWidth = 2.4; for (const q of [-5, 0, 5]) { c.beginPath(); c.moveTo(q, -4); c.lineTo(q, 12); c.stroke(); } }
  c.restore();
}
SCENES.basar = T => [
  [.08, layer(41, (c, R) => { // ferne Gipfelhalle und Türme
    const tint = mixc(T.l[0], '#ffc58a', .28); for (let i = 0; i < 12; i++) { const x = i * 200 + R() * 50, h = 260 + R() * 170; c.fillStyle = G2(c, LH - h, LH, tint, T.l[0]); c.beginPath(); c.roundRect(x, LH - h, 90 + R() * 40, h + 20, [26, 26, 0, 0]); c.fill(); c.fillStyle = 'rgba(255,232,160,.75)'; for (let k = 0; k < 9; k++) if (R() > .35) c.fillRect(x + 18 + (k % 3) * 24, LH - h + 42 + (k / 3 | 0) * 44, 11, 20); }
    for (const x of [520, 1720]) { const y = LH - 330, col = mixc(tint, '#ffe3b0', .3); c.fillStyle = col; c.fillRect(x - 250, y, 500, 340); c.beginPath(); c.arc(x, y - 30, 130, Math.PI, 0); c.fill(); c.fillRect(x - 150, y - 34, 300, 40); c.fillRect(x - 5, y - 210, 10, 60); c.fillStyle = '#ff9a7a'; c.beginPath(); c.moveTo(x + 5, y - 210); c.lineTo(x + 60, y - 194); c.lineTo(x + 5, y - 176); c.fill(); c.fillStyle = mixc(T.l[0], T.l[1], .55); c.beginPath(); c.moveTo(x - 270, y + 4); c.lineTo(x, y - 62); c.lineTo(x + 270, y + 4); c.fill(); for (let k = 0; k < 9; k++) { c.fillStyle = 'rgba(70,35,110,.38)'; c.fillRect(x - 224 + k * 53, y + 26, 24, 300); c.fillStyle = 'rgba(255,226,150,.55)'; c.fillRect(x - 218 + k * 53, y + 40, 12, 300); } }
    c.fillStyle = T.l[0]; c.fillRect(0, LH - 40, LW, 40); })],
  [.24, layer(42, (c, R) => { // große Festzelte
    for (let i = 0; i < 6; i++) { const x = i * 400 + 30 + R() * 40, w = 330, y = LH - 260 - R() * 90, a = mixc(T.l[1], ['#ff8a7a', '#ffd08a', '#7ad0c8'][i % 3], .42), b = mixc(T.l[1], '#ffe0c0', .12); c.fillStyle = b; c.fillRect(x + 16, y + 100, w - 32, LH - y); for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? a : b; const p = x + k * w / 8, q = x + (k + 1) * w / 8; c.beginPath(); c.moveTo(x + w / 2, y - 70); c.quadraticCurveTo((p + x + w / 2) / 2 + (k < 4 ? 30 : -30), y + 60, p, y + 100); c.lineTo(p, y + 118); c.arc((p + q) / 2, y + 118, w / 16, Math.PI, 0, true); c.lineTo(q, y + 100); c.quadraticCurveTo((q + x + w / 2) / 2 + (k < 3 ? 30 : -30), y + 60, x + w / 2, y - 70); c.fill(); } c.fillStyle = 'rgba(255,220,140,.55)'; c.beginPath(); c.moveTo(x + w / 2, y + 130); c.lineTo(x + w / 2 + 52, LH); c.lineTo(x + w / 2 - 52, LH); c.fill(); c.strokeStyle = T.l[2]; c.lineWidth = 5; c.beginPath(); c.moveTo(x + w / 2, y - 66); c.lineTo(x + w / 2, y - 128); c.stroke(); c.fillStyle = '#ffcf7a'; c.beginPath(); c.moveTo(x + w / 2, y - 128); c.lineTo(x + w / 2 + 48, y - 112); c.lineTo(x + w / 2, y - 98); c.fill(); }
    c.fillStyle = mixc(T.l[1], T.l[2], .5); for (let i = 0; i < 16; i++) puff(c, i * 150, LH - 10 - R() * 30, 80, R); })],
  [.48, layer(43, (c, R) => { // Publikum und Lichterketten
    c.fillStyle = T.l[2]; for (let i = 0; i < 40; i++) { const x = i * 60 + R() * 20, h = 90 + R() * 50, r = 17 + R() * 5; c.beginPath(); c.arc(x, LH - h, r, 0, 7); c.fill(); c.beginPath(); c.roundRect(x - 27, LH - h + r - 3, 54, h + 40, 20); c.fill(); if (R() > .8) { c.beginPath(); c.roundRect(x + 14, LH - h - 42, 11, 60, 5); c.fill(); } }
    for (let i = 0; i < 6; i++) { const x = i * 400; c.fillStyle = T.l[2]; c.fillRect(x, LH - 340, 10, 340); c.strokeStyle = T.l[2]; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 5, LH - 336); c.quadraticCurveTo(x + 200, LH - 220, x + 405, LH - 336); c.stroke(); for (let k = 1; k < 9; k++) { const u = k / 9; c.fillStyle = 'rgba(255,226,140,.3)'; const y = LH - 336 + 4 * u * (1 - u) * 58; c.beginPath(); c.arc(x + 5 + 400 * u, y + 8, 15, 0, 7); c.fill(); c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(x + 5 + 400 * u, y + 8, 6, 0, 7); c.fill(); } } })]
];
function ballon(c, x, y, s, k, t) { // Heißluftballon
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * .7 + k) * .04); const C = [['#ffcb2e', '#e5533d'], ['#12a59c', '#fff1cf'], ['#ff7a9a', '#6b2f9e']][k % 3]; c.strokeStyle = 'rgba(29,16,38,.7)'; c.lineWidth = 2; for (const q of [-1, 1]) { c.beginPath(); c.moveTo(q * 34, 52); c.lineTo(q * 14, 96); c.stroke(); }
  c.beginPath(); c.moveTo(0, 66); c.bezierCurveTo(-34, 56, -76, 20, -76, -18); c.arc(0, -18, 76, Math.PI, 0); c.bezierCurveTo(76, 20, 34, 56, 0, 66); inkPath(c, C[0], 3); for (const q of [-1, 1]) { c.beginPath(); c.moveTo(0, -94); c.bezierCurveTo(q * 58, -70, q * 54, 20, q * 12, 62); c.lineTo(q * 3, 64); c.bezierCurveTo(q * 26, 20, q * 26, -70, 0, -94); c.fillStyle = C[1]; c.fill(); } eckig(c, -17, 94, 34, 24, 5, '#b0703a', 2.4); c.restore();
}

// ---------- Rechnen ----------
const steht = (G, x) => G.w.top(x) ?? 560;
function gueltig(G) { const n = G.w.bas ? G.w.bas.filter(b => b.s === 'fertig' || b.s === 'stempel').length : 0; return n; }
function tor(b, zu) { for (const g of b.tore) { if (zu) { g.gone = false; g.open = 0; } else if (!g.gone) { g.gone = true; g.open = .001; } } }
function neu(G, b) { // Bühne zurück auf Anfang
  b.s = 'frei'; b.t = 0; b.runde = 0; b.da = 0; b.dinge = []; b.gefunden = 0; b.uhr = 9.9; b.wurf = 1; b.nr = 0; b.kleb = 0; b.neig = 0; b.falsch = 0; b.v = b.i === 2 ? 95 : 105; b.ph ||= 0; b.fall = 3; b.faellt = 0; b.drin = 0; b.warte = 0;
  for (const g of b.tore) { g.gone = true; g.open = 0; } G.w.blocks = G.w.blocks.filter(q => q.b !== b); b.pakete = [];
}
function sag(b, s, d = 2.6) { b.rede = s; b.redeT = d; }
function schritt(G, b, x, y) { b.da++; if (b.da >= kurz(b)) { frage(G, b); } G.hudQ(); }
function frage(G, b) { b.s = 'frage'; b.t = 0; b.dinge = b.dinge.filter(d => d.back); b.kleb = 0; G.fx('check'); G.toast(b.runde ? 'Neuer Versuch: Welche Frage bringt dich weiter?' : 'Was fragst du zurück? Schlag auf den Knopf unter der Tafel.', 4200); }
function spielStart(G, b) {
  b.s = 'spiel'; b.t = 0; b.da = 0; b.nr = 0; b.wurf = .5; b.fall = 2.6; b.dinge = []; if (!b.runde) G.toast(b.b.los[0], 5200);
  if (b.i === 3) pakete(G, b); if (b.i === 4 && b.runde) G.toast('Noch ein paar Preisschilder! Schlag sie weg oder spring drüber.', 3600);
}
function pakete(G, b) { // Kistenwand fällt herunter
  const pos = b.runde ? [[90, 0], [580, 0]] : [[90, 0], [90, 1], [580, 0], [580, 1], [385, 9]], art = b.runde ? [0, 3] : [0, 1, 2, 3, 4], mix = art.map(k => [Math.random(), k]).sort((p, q) => p[0] - q[0]);
  b.reihe = [...art]; b.pakete = pos.map(([x, e], i) => ({ x: b.x0 + x, w: 130, h: e === 9 ? 96 : 110, ziel: e === 9 ? b.y - 268 : b.y - 110 * (e + 1), y: b.y - 900 - i * 90, art: mix[i][1], haengt: e === 9, col: x, t: 0, vy: 0, wackel: 0, b, k: 'paket', fest: 0 }));
}
function trifft(G) { const P = G.P; if (!(P.hitT > .04 && P.hitT < .24) || !P.hits || P.dead) return null; return (x, y, rx, ry) => Math.abs(x - (P.x + P.dir * 46)) < rx + 40 && Math.abs(y - (P.y - 42)) < ry + 38; }
const koerper = (P, x, y, rx, ry) => !P.dead && Math.abs(P.x - x) < rx + 15 && P.y - P.h < y + ry && P.y > y - ry;

const SPIEL = [
  function deal(G, b, dt, hit) {
    const P = G.P, links = b.x0 + 66;
    const u = Math.ceil(b.uhr); b.uhr -= dt * 1.5; if (Math.ceil(b.uhr) !== u && b.uhr > 0 && b.uhr < 4) G.tone(760, .05, 'square', .05); if (b.uhr <= 0) { b.uhr = 9.9; b.lang = 2; G.word(b.fx - 60, b.y - 330, 'VERLÄNGERT!', '#ffcb2e'); } b.lang = Math.max(0, (b.lang || 0) - dt);
    b.wurf -= dt; b.neig = b.wurf < .4 ? .1 * (1 - b.wurf / .4) : b.neig * (1 - 6 * dt);
    if (b.wurf <= 0) { const rolle = [0, 0, 1, 0, 1, 0, 0, 1][b.nr % 8]; b.nr++; b.dinge.push({ k: rolle ? 'rolle' : 'blatt', x: b.fx - 80, y: rolle ? b.y - 90 : b.y - 150, vx: -(rolle ? 270 : 225) - Math.min(95, b.nr * 14), vy: 0, t: 0 }); b.wurf = Math.max(1.15, 1.9 - b.nr * .09); G.tone(320, .16, 'triangle', .16, 180); }
    for (const d of b.dinge) {
      d.t += dt; if (d.back) { d.t2 += dt; const k = Math.min(1, d.t2 / .7); d.x = d.sx + (b.x0 + 610 - d.sx) * k; d.y = d.sy + (b.y - 62 - d.sy) * k - Math.sin(k * Math.PI) * 190; if (k >= 1) { d.weg = 1; G.fx('check'); G.burst(d.x, d.y, 10, ['#fff', '#ffcb2e'], 220); } continue; }
      d.x += d.vx * dt; if (d.k === 'rolle') { d.vy += 1500 * dt; d.y = Math.min(b.y - 27, d.y + d.vy * dt); } else d.y += (b.y - 58 + Math.sin(d.t * 7) * 10 - d.y) * dt * 4.5;
      if (hit && hit(d.x, d.y, d.k === 'rolle' ? 26 : 56, d.k === 'rolle' ? 26 : 50)) { if (d.k === 'blatt') { d.back = 1; d.t2 = 0; d.sx = d.x; d.sy = d.y; G.stop(.05); G.quake(4); G.fx('hit'); G.word(d.x, d.y - 60, ['ZURÜCK!', 'NEIN DANKE!', 'ABGELEHNT!'][b.da % 3], '#8be04e'); G.plus(d.x, d.y - 100, 20); schritt(G, b); if (b.s !== 'spiel') return; continue; } if (!P.hits.has(d)) { P.hits.add(d); G.word(d.x, d.y - 50, 'ZU SCHWER!', '#fff'); G.tone(120, .1, 'sine', .3, 60); } }
      if (koerper(P, d.x, d.y, d.k === 'rolle' ? 16 : 24, d.k === 'rolle' ? 18 : 40) && P.inv <= 0) { d.weg = 1; G.hurt(d.x, d.k === 'rolle' ? 'Zu schwer zum Schlagen. Spring über die Rollen!' : 'Schlag etwas früher, dann fliegt der Vertrag zurück.'); }
      if (d.x < links) { d.weg = 1; G.burst(d.x, d.y, 8, ['#fff', '#ffe6b0'], 200); }
    }
  },
  function gratis(G, b, dt, hit) {
    const P = G.P; b.wurf -= dt; b.neig = Math.sin(b.t * 5) * .03; if (b.wurf <= 0) { b.nr++; let k = Math.random(); if (b.lx !== undefined && Math.abs(k * 600 - b.lx) < 130) k = (k + .4) % 1; b.lx = k * 600; const gut = [1, 0, 1, 0, 0, 1, 0][b.nr % 7]; b.dinge.push({ k: 'g', gut, x: b.x0 + 90 + b.lx, y: b.y - 640, t: 0, vy: 185 + Math.min(80, b.nr * 5), ph: Math.random() * 6 }); b.wurf = .78; }
    if (b.kleb > 0) { const m = 390 * Math.pow(.8, b.kleb); P.vx = G.clamp(P.vx, -m, m); if (P.hits && P.hitT < .24 && !P.hits.has('ab')) { P.hits.add('ab'); b.kleb--; G.word(P.x, P.y - 130, 'ABGESCHÜTTELT!', '#fff'); G.burst(P.x, P.y - 50, 10, ['#e5324a', '#ffcb2e'], 340); } }
    for (const d of b.dinge) {
      d.t += dt; if (d.liegt) { d.liegt += dt; if (d.liegt > 1.5) { d.weg = 1; G.dust(d.x, b.y - 10, 5); } } else { d.y += d.vy * dt; if (d.y >= b.y) { d.y = b.y; d.liegt = .001; G.dust(d.x, d.y, 4); } }
      if (!koerper(P, d.x, d.y - 24, 24, 24)) continue; d.weg = 1;
      if (d.gut) { G.fx('letter'); G.word(d.x, d.y - 80, 'OHNE HAKEN!', '#8be04e'); G.burst(d.x, d.y - 30, 14, ['#4cc46a', '#fff', '#ffcb2e'], 320); G.plus(d.x, d.y - 120, 20); schritt(G, b); if (b.s !== 'spiel') return; }
      else { b.kleb = Math.min(4, b.kleb + 1); b.falsch++; G.fx('hurt'); G.quake(3); G.word(d.x, d.y - 80, 'PREIS: DEINE DATEN!', '#ff8a3a'); if (b.falsch === 1) G.toast('Das klebt und bremst! Einmal schlagen schüttelt ein Paket ab.', 3600); }
    }
  },
  function billig(G, b, dt, hit) {
    const P = G.P, L = b.x0 + 200; b.ph += b.v * dt; if (P.ground && !P.dead && P.x > L - 10) P.x = Math.max(b.x0 + 70, P.x - b.v * dt);
    b.wurf -= dt; b.neig = Math.sin(b.t * 9) * .012; if (b.wurf <= 0) { b.dinge.push({ k: 'p', stern: [0, 1, 0, 1, 1, 0, 0, 1][b.nr++ % 8], x: b.x0 + 730, y: b.y, t: 0 }); b.wurf = 185 / b.v; }
    b.pr = (b.pr || 0) + dt; const pz = b.pr % 2.6; if (pz > 1.75 && pz - dt <= 1.75) { G.fx('boom'); G.quake(5); G.dust(b.x0 + 250, b.y, 6); } if (pz > 1.75 && pz < 1.95 && Math.abs(P.x - b.x0 - 250) < 48 && P.y > b.y - 130) G.hurt(P.x - 5, 'Vorsicht, Stempelpresse! Geh durch, wenn sie oben ist.');
    let nah = null; for (const d of b.dinge) { d.t += dt; if (d.auf) { d.auf += dt; d.y -= 60 * dt; if (d.auf > .6) d.weg = 1; continue; } d.x -= b.v * dt; if (d.x < b.x0 + 268) { d.weg = 1; G.burst(d.x - 10, b.y - 30, 7, ['#d9a05a', '#fff'], 200); } if (hit && hit(d.x, d.y - 38, 34, 36) && (!nah || Math.abs(d.x - P.x - P.dir * 46) < Math.abs(nah.x - P.x - P.dir * 46))) nah = d; }
    if (nah && !P.hits.has('paket')) { P.hits.add('paket'); nah.auf = .001; G.stop(.05); G.fx('boom'); G.quake(5); G.burst(nah.x, nah.y - 40, 16, ['#d9a05a', '#b97f3c', '#fff'], 380); if (nah.stern) { G.word(nah.x, nah.y - 100, 'KLEINGEDRUCKTES!', '#8be04e'); G.plus(nah.x, nah.y - 140, 20); b.gefunden = Math.min(4, b.gefunden + 1); G.toast('Im Kleingedruckten steht: ' + KLEIN[(b.gefunden - 1) % 4] + '.', 3000); b.v = Math.min(235, b.v + 28); schritt(G, b); } else { b.falsch++; b.v = Math.min(235, b.v + 22); G.word(nah.x, nah.y - 100, 'NUR LUFT!', '#ff8a3a'); } }
  },
  function rundum(G, b, dt, hit) {
    const P = G.P; let unten = 0; b.neig = Math.sin(b.t * 2.2) * .02;
    for (const q of b.pakete) { // fallen, landen, nachrutschen
      q.wackel = Math.max(0, q.wackel - dt); const drunter = b.pakete.filter(o => o !== q && !o.haengt && o.col === q.col && o.y > q.y).length, ziel = q.haengt ? q.ziel : b.y - 110 * (drunter + 1);
      if (q.y < ziel - .5) { q.vy += 1900 * dt; q.y = Math.min(ziel, q.y + q.vy * dt); if (q.y >= ziel) { q.vy = 0; if (!q.fest) { q.fest = 1; if (!q.haengt) G.w.blocks.push(q); } G.fx('boom'); G.quake(6); G.dust(q.x + 20, q.y + q.h, 5); G.dust(q.x + 110, q.y + q.h, 5); if (!q.haengt && P.y > q.y + 8) { if (q.x < b.x0 + 300 && P.x < q.x + 148) { P.x = q.x + 148; P.vx = 0; } if (q.x > b.x0 + 300 && P.x > q.x - 18) { P.x = q.x - 18; P.vx = 0; } } } } if (q.fest) unten++;
    }
    if (hit && unten === b.pakete.length) { let nah = null, nd = 1e9; for (const q of b.pakete) { const x = q.x + 65, y = q.y + q.h / 2; if (!P.hits.has('los') && hit(x, y, 58, q.haengt ? 44 : 42)) { const e = Math.abs(y - P.y + 42) + Math.abs(x - P.x - P.dir * 46) * .5; if (e < nd) { nd = e; nah = q; } } }
      if (nah) { P.hits.add('los'); const x = nah.x + 65, y = nah.y + 50; if (nah.art === b.reihe[b.da]) { b.pakete = b.pakete.filter(q => q !== nah); G.w.blocks = G.w.blocks.filter(q => q !== nah); G.stop(.05); G.fx('boom'); G.quake(7); G.burst(x, y, 22, ['#d9a05a', '#55a880', '#ffcb2e'], 420); G.word(x, y - 70, PLAN[nah.art] + '!', '#8be04e'); G.plus(x, y - 110, 20); schritt(G, b); if (b.s !== 'spiel') return; } else { nah.wackel = .5; b.falsch++; G.word(x, y - 70, 'NOCH NICHT!', '#ff8a3a'); G.tone(150, .15, 'square', .1, 90); G.toast('Erst ' + PLAN[b.reihe[b.da]] + '. Der Plan an der Wand zeigt die Reihenfolge.', 2600); } } }
    b.fall -= dt; if (b.fall <= 0 && unten === b.pakete.length) { b.fall = 2.7; b.dinge.push({ k: 'z', x: G.clamp(P.x + P.vx * .2, b.x0 + 245, b.x0 + 555), y: b.y - 620, t: 0, vy: 0 }); G.tone(900, .5, 'sine', .07, 300); }
    for (const d of b.dinge) { d.t += dt; if (d.t < .55) continue; d.vy = Math.min(620, d.vy + 1100 * dt); d.y += d.vy * dt; if (koerper(P, d.x, d.y - 22, 20, 20)) { if (P.inv <= 0) { d.weg = 1; G.hurt(d.x, 'Achte auf den Schatten: Dort fällt gleich ein Zusatzpaket.'); } } if (d.y >= b.y) { d.weg = 1; G.burst(d.x, b.y - 16, 12, ['#d9a05a', '#fff'], 300); G.tone(110, .12, 'sine', .25, 50); } }
  },
  function preis(G, b, dt, hit) {
    const P = G.P;
    if (b.runde) { b.wurf -= dt; if (b.wurf <= 0) { b.wurf = 1.35; b.dinge.push({ k: 's', x: b.fx - 90, t: 0, v: 250, p: 3 + b.nr++ % 5 }); } }
    else {
      const an = P.x > b.t0 - 60 && P.x < b.t1 + 20 && P.y < b.y + 5; if (an && !b.lauf) { b.lauf = 1; b.v = 100; G.toast('Die Preistreppe fährt nach oben. Lauf nach rechts zum Notausgang!', 4200); G.fx('spring'); }
      if (b.lauf) {
        b.v = Math.min(235, b.v + (b.drin ? 11 : 0) * dt); b.ph += b.v * dt; if (P.ground && !P.on && !P.dead && P.x > b.t0 - 70 && P.x < b.t1) P.x -= b.v * dt; b.wurf -= dt; if (b.wurf <= 0 && P.x < b.t1 - 420) { b.wurf = 1.75; b.dinge.push({ k: 's', x: Math.min(b.t1 - 20, P.x + Math.max(560, G.VW * .55)), t: 0, v: b.v + 90, p: G.clamp(Math.floor((b.t1 - P.x) / 200), 0, 7) }); }
        if (P.x > b.t0 + 30) b.drin = 1; if (b.drin && P.x < b.t0 - 36 && P.y < b.y - b.hh + 40) { b.drin = 0; G.hurt(P.x - 20, 'Zu teuer! Lauf früher los und spring über die Preisschilder.'); b.v = 100; }
        if (P.x < b.t0 - 110) { b.lauf = 0; b.dinge = []; }
      }
      if (P.x > b.t1 + 30) { G.word(P.x, P.y - 130, 'RAUS!', '#8be04e'); G.fx('free'); G.plus(P.x, P.y - 170, 100); b.da = 1; b.lauf = 0; b.raus = 1; frage(G, b); return; }
    }
    for (const d of b.dinge) {
      d.t += dt; if (d.back) { d.t2 += dt; d.x += 500 * dt; d.y -= (300 - d.t2 * 900) * dt; if (d.t2 > .6) d.weg = 1; continue; } d.x -= d.v * dt; d.y = steht(G, d.x) - 30;
      if (hit && hit(d.x, d.y, 26, 28)) { d.back = 1; d.t2 = 0; G.stop(.04); G.fx('hit'); G.word(d.x, d.y - 50, ['ZU TEUER!', 'WEG DAMIT!', 'NÖ!'][b.nr++ % 3], '#8be04e'); G.burst(d.x, d.y, 10, ['#fff3a0', '#fff'], 300); G.plus(d.x, d.y - 80, 20); if (b.runde) { schritt(G, b); if (b.s !== 'spiel') return; } continue; }
      if (koerper(P, d.x, d.y, 18, 24) && P.inv <= 0) { d.weg = 1; G.hurt(d.x, 'Schlag die Preisschilder weg oder spring drüber.'); } if (d.x < (b.runde ? b.qx - 330 : b.t0 - 20)) d.weg = 1;
    }
  }
];
function fahrstuhl(G, b, dt) { // Wolke hebt die Figur nach oben
  const p = b.lift, P = G.P, oy = p.y, oben = p.y0 - b.hh - 6; const drauf = P.on === p && P.ground && !P.dead;
  if (b.s === 'spiel' && drauf) { b.warte += dt; if (b.warte > .25) p.y = Math.max(oben, p.y - 170 * dt); } else { b.warte = 0; if (!drauf) p.y = Math.min(p.y0, p.y + 190 * dt); } p.my = p.y - oy;
}
function schwebe(G, b, dt) { // Herr Wolkenpreis begleitet die Fahrt auf seiner Wolke
  let x = b.fx, y = b.y - 14 + Math.sin(G.t * 2) * 4; if (!b.runde && b.s === 'spiel') { x = G.clamp(G.cam.x + G.VW * .84, b.t0 + 200, b.fx); y = Math.min(b.y, steht(G, x) - 165 + Math.sin(G.t * 2) * 9); if (x > b.t1 - 40) y = b.y - 14 - 140 * G.clamp((b.fx - x) / 300, 0, 1); }
  y = Math.max(y, G.cam.y + 410); if (b.zx === undefined) { b.zx = x; b.zy = y; } const k = Math.min(1, dt * 4.5); b.zx += (x - b.zx) * k; b.zy += (y - b.zy) * k;
}
function merke(G, x) { for (const k of G.w.checks) if (k.x < x) k.on = 1; G.sichern(x, steht(G, x)); } // ältere Fahnen setzen den Stand nicht mehr zurück
function nach(G, dt) {
  const { w, P, st } = G; if (!w.bas) return; const hit = trifft(G);
  for (const b of w.bas) {
    b.t += dt; if (b.redeT > 0) b.redeT -= dt; if (Math.abs(P.x - (b.x0 + b.x1) / 2) > (b.x1 - b.x0) / 2 + 900) continue; if (b.lift) { fahrstuhl(G, b, dt); schwebe(G, b, dt); } if (P.dead) continue;
    if (b.s === 'frei') { if (P.x > b.x0 + 125 && P.x < b.x1 - 80 && P.ground && !P.won) { b.s = 'hallo'; b.t = 0; tor(b, 1); merke(G, b.x0 - 70); P.hp = P.max; G.hud(); G.fx('boom'); G.quake(7); sag(b, b.b.hallo, 2.6); } continue; }
    const re = [535, 0, 690, 700][b.i]; if (re && (b.s === 'hallo' || b.s === 'spiel') && P.x > b.x0 + re) { P.x = Math.max(b.x0 + re, P.x - 1000 * dt); P.vx = Math.min(0, P.vx); }
    if (b.i === 4 && (b.raus || b.runde) && b.s !== 'fertig' && P.x < b.t1 + 65) { P.x = Math.min(b.t1 + 65, P.x + 700 * dt); P.vx = Math.max(0, P.vx); }
    if (b.s === 'hallo') { b.neig = Math.sin(b.t * 9) * .05; if (b.t > (b.i === 4 ? .7 : 1.5)) spielStart(G, b); }
    if (b.s === 'spiel') { SPIEL[b.i](G, b, dt, hit); b.dinge = b.dinge.filter(d => !d.weg); }
    else if (b.dinge.length) { for (const d of b.dinge) if (d.back) { d.t2 += dt; const k = Math.min(1, d.t2 / .7); if (b.i === 0) { d.x = d.sx + (b.x0 + 610 - d.sx) * k; d.y = d.sy + (b.y - 62 - d.sy) * k - Math.sin(k * Math.PI) * 190; } if (k >= 1) d.weg = 1; } b.dinge = b.dinge.filter(d => d.back && !d.weg); }
    if (b.s === 'frage') {
      b.neig = Math.sin(b.t * 3) * .03; b.nt = Math.max(0, (b.nt || 0) - dt);
      if (hit && b.t > .8) for (const a of [0, 1]) if (!P.hits.has('knopf') && hit(b.qx + (a ? 165 : -165), b.y - 44, 30, 34)) {
        P.hits.add('knopf'); b.druck = a + 1;
        if (a === b.richtig) { b.s = 'stempel'; b.t = 0; b.kraft = 0; P.hp = P.max; st.nein = gueltig(G); G.fx('win'); G.quake(10); G.stop(.08); G.plus(b.qx, b.y - 380, 200); G.burst(b.qx, b.y - 200, 34, ['#ffcb2e', '#e5322d', '#fff', '#8be04e'], 480); G.toast(b.b.ja, 7500); G.hud(); merke(G, b.x1 + 110); for (let j = 0; j < 8; j++) w.coins.push({ x: b.qx + (j - 3.5) * 44, y: b.y - 52, yy: 0, b: j % 2, extra: 1, t: 0, vy: -300 - (j % 3) * 50 }); }
        else { b.s = 'nochmal'; b.t = 0; b.runde++; st.miss = (st.miss || 0) + 1; G.fx('hurt'); G.word(b.qx + (a ? 165 : -165), b.y - 260, 'HM …', '#ff8a3a');  G.toast('Damit redet er einfach weiter. Noch eine kleine Runde!', 3400); }
      }
    }
    if (b.s === 'nochmal') { if (b.t > 1 && b.t - dt <= 1) sag(b, 'Schön, dann erzähle ich gern weiter!', 2.2); if (b.t > 2) spielStart(G, b); }
    if (b.s === 'stempel' && b.t > 1.5) { b.s = 'fertig'; b.t = 0; tor(b, 0); G.fx('free'); sag(b, G.name(b.b.tschuess), 5); G.hudQ(); }
    if (b.s === 'fertig') b.neig = Math.sin(b.t * 6) * .07 * Math.max(.15, 1 - b.t / 8);
    const soll = b.s === 'stempel' || b.s === 'fertig' ? 0 : b.s === 'frage' ? .15 : b.s === 'spiel' ? (b.i === 4 && !b.runde ? 1 - .8 * G.clamp((P.x - b.t0) / (b.t1 - b.t0), 0, 1) : (b.runde ? .45 : 1) - ((b.runde ? .3 : .85) * b.da / kurz(b))) : b.runde ? .45 : 1; b.kraft += (soll - b.kraft) * Math.min(1, dt * 6);
  }
  if (P.x > w.tisch - 26 && P.ground && !P.won && !P.dead && gueltig(G) === 5) { G.win(); G.toast('Willkommen am offenen Tisch! Hier gelten gemeinsame Regeln.', 4000); }
}
function kamera(G, dt) {
  const { w, P, cam, VW, VH } = G, b = w.bas?.find(q => q.s !== 'frei' && q.s !== 'fertig' && P.x > q.x0 && P.x < q.x1 + 60); let x = P.x - VW * .42 + P.vx * .28;
  if (b) { const li = b.x0 - 20, re = b.x1 + 70; if (b.s === 'frage' || b.s === 'stempel' || b.s === 'nochmal' || b.i !== 4 || b.runde) { const a = b.i === 4 ? b.qx - QX : b.x0, breit = AW + 90; x = VW >= breit ? a + (breit - 20) / 2 - VW / 2 : (b.s === 'frage' || b.s === 'stempel') && Math.abs(P.x - b.qx) < VW / 2 - 40 ? b.qx - VW / 2 : G.clamp(P.x - VW * (b.s === 'hallo' ? .09 : [.2, .4, .3, .45, .3][b.i]), a - 20, a + breit - 20 - VW); } else x = G.clamp(P.x - VW * .38, li, re - VW); }
  if (P.won) x = w.tisch - VW * .42; x = G.clamp(x, 0, w.w - VW); const y = b && VW > VH && (b.i !== 4 || P.x > b.t1 + 100) ? b.y - VH * .71 : Math.min(P.y - VH * (P.vy === 0 && !dt ? .66 : .64), 800 - VH);
  if (!dt) { cam.x = x; cam.y = y; } else { cam.x += (x - cam.x) * Math.min(1, dt * 5); cam.y += (y - cam.y) * Math.min(1, dt * (P.vy > 600 ? 9 : 4.5)); }
}

// ---------- Zeichnen ----------
function verkaeufer(G, b) {
  const c = G.c, im = b.b.im, h = b.b.h, t = G.t, hoch = b.i === 4 ? 0 : 34; if (!im.naturalWidth) return; let x = b.fx, y = b.y - hoch;
  if (b.i === 4) { x = b.zx ?? x; y = b.zy ?? y; }
  if (b.i === 4) { c.fillStyle = 'rgba(40,60,120,.25)'; c.beginPath(); c.ellipse(x, y + 12, 96, 20, 0, 0, 7); c.fill(); for (const [q, r, o] of [[-62, 24, 8], [58, 26, 8], [-28, 32, 4], [22, 34, 4], [0, 26, 14]]) { c.beginPath(); c.arc(x + q, y + o, r, 0, 7); inkPath(c, '#fff', 3); } c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, y + 6, 68, 20, 0, 0, 7); c.fill(); }
  else { c.save(); c.translate(b.fx, b.y); leg(c, stueck('podest' + b.i, -120, -44, 240, 56, q => podest(q, b.i)), 0, 0); c.restore(); }
  c.fillStyle = 'rgba(20,5,30,.3)'; c.beginPath(); c.ellipse(x, y + 1, 66, 9, 0, 0, 7); c.fill();
  c.save(); c.translate(x, y + 5); c.rotate(b.neig + Math.sin(t * 1.8 + b.i) * .012); const q = 1 + Math.sin(t * 2.6 + b.i) * .008, wd = h * im.naturalWidth / im.naturalHeight; c.scale(1 / q, q); c.drawImage(im, -wd / 2, -h, wd, h); c.restore(); b.kx = x; b.ky = y - h;
}
function schildchen(G, b) { // Name und Überredungskraft
  const c = G.c, z = lupe(G), t = G.t; c.save(); c.translate(G.clamp(b.kx, G.cam.x + 122 * z, Math.max(G.cam.x + 122 * z, Math.min(b.x1 + 55, G.cam.x + G.VW) - 116 * z)), G.VH > G.VW && !(b.i === 4 && b.s === 'spiel' && !b.runde) ? b.y - 425 : b.ky - 10); c.scale(z, z);
  eckig(c, -112, -61, 224, 60, 12, '#fff', 3.4); text(c, b.b.name, 0, -38, 21, INK); c.beginPath(); c.roundRect(-104, -31, 208, 24, 9); inkPath(c, '#4a1c40', 2.6); if (b.kraft > .02) { c.fillStyle = b.kraft > .6 ? '#ff4d94' : b.kraft > .3 ? '#ffcb2e' : '#8be04e'; c.beginPath(); c.roundRect(-101, -28, Math.max(10, 202 * b.kraft), 18, 7); c.fill(); }
  const s = b.kraft < .02 ? 'Nein akzeptiert' : 'Überredungskraft'; F(c, 17); c.textAlign = 'center'; c.lineJoin = 'round'; c.strokeStyle = '#4a1c40'; c.lineWidth = 4; c.strokeText(s, 0, -13); text(c, s, 0, -13, 17, '#fff'); c.restore();
}
function sprechblase(G, b) {
  if (!(b.redeT > 0) || !b.rede) return; const c = G.c, z = lupe(G), y = b.ky + (b.i === 4 && b.s !== 'fertig' && G.VW > G.VH ? 92 : 78); c.save(); c.font = '800 20px Nunito,"Segoe UI",sans-serif'; const L = umbruch(c, b.rede, 215), bw = Math.max(...L.map(l => c.measureText(l).width)) + 34, bh = L.length * 26 + 22, px = Math.max(G.cam.x + 10 + (bw + 26) * z, Math.min(b.kx - 70, G.cam.x + G.VW - 8)); if (px > b.kx - 35) { c.restore(); return; } c.translate(px, y); c.scale(z, z);
  c.beginPath(); c.roundRect(-bw - 26, -bh / 2, bw, bh, 16); inkPath(c, '#fff', 3.4); c.beginPath(); c.moveTo(-28, -10); c.lineTo(0, 2); c.lineTo(-28, 12); inkPath(c, '#fff', 3.4); c.fillStyle = '#fff'; c.fillRect(-34, -8, 8, 18); c.fillStyle = INK; c.textAlign = 'center'; L.forEach((l, i) => c.fillText(l, -26 - bw / 2, -bh / 2 + 30 + i * 26)); lesbar(c, -bw - 26, -bh / 2, bw, bh, b.b.name, b.rede, { ecke: 'l' }); c.restore();
}
function tafeln(G, b) { // zwei Fragen zur Auswahl
  const c = G.c, t = G.t, P = G.P, auf = b.s === 'frage' ? G.clamp((b.t - .45) * 2.8, 0, 1) : b.s === 'stempel' ? 1 : b.s === 'nochmal' ? Math.max(0, 1 - Math.max(0, b.t - .8) * 3) : 0, e = 1 - (1 - auf) * (1 - auf); if (e <= 0) return; c.save(); c.beginPath(); c.rect(b.qx - 420, b.y - 900, 840, 905); c.clip();
  for (const a of [0, 1]) {
    const x = b.qx + (a ? 165 : -165), gut = a === b.richtig, ja = b.s === 'stempel' && gut, nein = b.s === 'nochmal' && !gut, nah = b.s === 'frage' && Math.abs(P.x + P.dir * 46 - x) < 72; c.save(); c.translate(x, b.y + (1 - e) * 330); c.globalAlpha = (b.s === 'stempel' && !gut ? .35 : 1) * Math.min(1, e * 1.5); if (nein) c.translate(Math.sin(t * 60) * 4, 0);
    for (const q of [-60, 60]) eckig(c, q - 5, -140, 10, 142, 3, '#5b6b80', 2.4); eckig(c, -148, -258, 296, 126, 14, ja ? '#d9f7c0' : nein ? '#ffd9d9' : '#fff', nah ? 6 : 4); if (nah) { c.strokeStyle = '#ffcb2e'; c.lineWidth = 5; c.beginPath(); c.roundRect(-140, -250, 280, 110, 9); c.stroke(); }
    F(c, 27); const L = umbruch(c, gut ? b.b.ok : b.b.no, 262); c.textAlign = 'center'; c.fillStyle = '#002d60'; L.forEach((l, i) => c.fillText(l, 0, -186 - (L.length - 1) * 15 + i * 31)); if (b.s === 'frage') lesbar(c, -148, -258, 296, 126, 'Was fragst du zurück?', `Links, blauer Knopf: ${b.richtig === 0 ? b.b.ok : b.b.no}\nRechts, oranger Knopf: ${b.richtig === 1 ? b.b.ok : b.b.no}`);
    const dr = ja || nein, y = nah && !dr ? Math.sin(t * 9) * 2.5 : 0; eckig(c, -36, -30, 72, 34, 7, '#4b3a5c', 3); c.beginPath(); c.moveTo(-28, -30); c.lineTo(-28, (dr ? -36 : -50) + y); c.quadraticCurveTo(0, (dr ? -50 : -80) + y, 28, (dr ? -36 : -50) + y); c.lineTo(28, -30); c.closePath(); inkPath(c, a ? '#d24600' : '#0076c0', 3.4); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-9, (dr ? -38 : -56) + y, 9, 4.500, -.3, 0, 7); c.fill(); c.restore();
  }
  if (b.s === 'frage') { c.save(); c.translate(b.qx, b.y - 296 - (1 - e) * 60); c.globalAlpha = e; eckig(c, -200, -27, 400, 50, 14, '#002d60', 4); text(c, 'Was fragst du zurück?', 0, 9, 30, '#fff'); c.restore(); } c.restore();
}
function stempel(G, b) {
  if (b.s !== 'stempel' && b.s !== 'fertig') return; const c = G.c, k = b.s === 'fertig' ? 1 : Math.min(1, b.t * 5), z = G.calm ? 1 : 1 + (1 - k) * 1.6; c.save(); c.translate(b.qx - (b.s === 'fertig' ? 80 : 0), b.y - (b.s === 'fertig' ? 215 : 205)); if (b.s === 'fertig') { c.scale(.8, .8); eckig(c, -215, -72, 430, 144, 10, '#fff8e6', 4); c.fillStyle = '#d8ccb8'; for (let i = 0; i < 4; i++) c.fillRect(-190, -46 + i * 28, 380 - (i === 3) * 160, 6); }
  c.rotate(-.1); c.scale(z, z); c.globalAlpha = k; c.beginPath(); c.roundRect(-190, -48, 380, 96, 16); c.fillStyle = 'rgba(255,255,255,.88)'; c.fill(); c.strokeStyle = '#d21f35'; c.lineWidth = 9; c.stroke(); c.lineWidth = 3; c.beginPath(); c.roundRect(-179, -37, 358, 74, 10); c.stroke(); text(c, 'NEIN DANKE!', 0, 20, 57, '#d21f35'); c.restore();
}
function rolltreppe(G, b) {
  const c = G.c, L = Math.max(b.t0 - 90, G.cam.x - 80), R = Math.min(b.t1 + 40, G.cam.x + G.VW + 80); if (L >= R) return; const Y = x => x < b.t0 ? b.y - b.hh : x > b.t1 ? b.y : b.y - b.hh + (x - b.t0) / (b.t1 - b.t0) * b.hh, B = 52, ph = b.ph % B;
  c.beginPath(); c.moveTo(L, Y(L) - 74); for (let x = L; x < R; x += 60) c.lineTo(x, Y(x) - 74); c.lineTo(R, Y(R) - 74); c.lineTo(R, Y(R)); for (let x = R; x > L; x -= 60) c.lineTo(x, Y(x)); c.lineTo(L, Y(L)); c.closePath(); c.fillStyle = 'rgba(190,226,255,.3)'; c.fill();
  for (const [lw, col, o] of [[17, INK, 0], [11, '#e07a1c', 0], [3, 'rgba(255,255,255,.55)', -3]]) { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.beginPath(); c.moveTo(L, Y(L) - 78 + o); if (L < b.t0 && R > b.t0) c.lineTo(b.t0, Y(b.t0) - 78 + o); if (R > b.t1) c.lineTo(b.t1, b.y - 78 + o); c.lineTo(R, Y(R) - 78 + o); c.stroke(); }
  c.beginPath(); c.moveTo(L, Y(L) + 4); if (L < b.t0) c.lineTo(b.t0, Y(b.t0) + 4); if (R > b.t1) c.lineTo(b.t1, b.y + 4); c.lineTo(R, Y(R) + 4); c.lineTo(R, Y(R) + 78); if (R > b.t1) c.lineTo(b.t1, b.y + 78); if (L < b.t0) c.lineTo(b.t0, Y(b.t0) + 78); c.lineTo(L, Y(L) + 78); c.closePath(); inkPath(c, '#465a86', 4); c.save(); c.clip();
  for (let k = Math.floor((L - b.t0 + ph) / B); k * B - ph + b.t0 < R; k++) { const x = b.t0 + k * B - ph, y = Y(x + B / 2); c.beginPath(); c.rect(x, y - 2, B + 1, 90); inkPath(c, '#8fa4cc', 2.4); c.fillStyle = '#c8d6f0'; c.fillRect(x + 2, y, B - 3, 9); c.fillStyle = 'rgba(30,40,80,.3)'; for (let i = 0; i < 4; i++) c.fillRect(x + 8 + i * 12, y + 13, 3, 60); c.fillStyle = '#ffcb2e'; c.fillRect(x + 2, y, 4, 60); } c.restore();
  c.strokeStyle = '#ffd76a'; c.lineWidth = 5; c.beginPath(); c.moveTo(L, Y(L) + 76); if (L < b.t0) c.lineTo(b.t0, Y(b.t0) + 76); if (R > b.t1) c.lineTo(b.t1, b.y + 76); c.lineTo(R, Y(R) + 76); c.stroke();
  for (let i = 0; i < 8; i++) { const x = b.t1 - 90 - i * (b.t1 - b.t0 - 130) / 7; if (x < L - 60 || x > R + 60) continue; const y = Y(x) - 178 + Math.sin(G.t * 2 + i) * 4; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + 26); c.lineTo(x, Y(x) - 82); c.stroke(); eckig(c, x - 44, y - 28, 88, 54, 10, mixc('#8be04e', '#ff4d5e', i / 7), 3.4); text(c, PREISE[i], 0 + x, y + 9, 30, '#fff'); }
}
function notausgang(c, x, y, t) { eckig(c, x - 62, y - 206, 12, 208, 3, '#1f8a4a', 3); eckig(c, x + 50, y - 206, 12, 208, 3, '#1f8a4a', 3); c.fillStyle = 'rgba(150,255,180,.26)'; c.fillRect(x - 50, y - 160, 100, 160); eckig(c, x - 122, y - 256, 244, 62, 10, '#23a158', 4); text(c, 'KÜNDIGUNG', x + 18, y - 217, 28, '#fff'); c.save(); c.translate(x - 88, y - 225); c.strokeStyle = '#fff'; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-2, -6); c.lineTo(-5, 7); c.lineTo(6, 13); c.lineTo(4, 23); c.moveTo(-5, 7); c.lineTo(-13, 19); c.moveTo(-14, 0); c.lineTo(-2, -5); c.lineTo(10, 3); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(1, -16, 6, 0, 7); c.fill(); c.restore(); }
function wolke(c, x, y, s, col = '#fff') { for (const [q, o, r] of [[-60, 6, 26], [58, 6, 28], [-26, -12, 36], [26, -16, 38], [0, 10, 34]]) { c.beginPath(); c.arc(x + q * s, y + o * s, r * s, 0, 7); inkPath(c, col, 3); } c.fillStyle = col; c.beginPath(); c.ellipse(x, y, 66 * s, 24 * s, 0, 0, 7); c.fill(); }
const HINTEN = [
  function (G, b) { const c = G.c, x = b.x0 + 610; if (b.s === 'spiel' || b.s === 'hallo') { const u = b.x0 + 370, y = b.y - 262, z = Math.max(0, Math.ceil(b.uhr)); eckig(c, u - 96, y - 48, 192, 92, 14, '#2b2038', 4); eckig(c, u - 84, y - 36, 168, 68, 8, '#140c1e', 2); if (b.lang > 0) text(c, 'VERLÄNGERT', u, y + 8, 25, '#8be04e'); else text(c, 'NOCH ' + z, u, y + 13, 41, b.uhr < 4 && Math.sin(G.t * 16) > 0 ? '#ffcb2e' : '#ff4d5e'); }
    eckig(c, x - 46, b.y - 62, 92, 64, 7, '#8a5a30', 3.4); c.fillStyle = '#5a3518'; c.fillRect(x - 38, b.y - 58, 76, 10); for (let i = 0; i < Math.min(5, b.i === 0 ? (b.runde ? 5 : b.da) : 0); i++) { c.save(); c.translate(x - 26 + i * 13, b.y - 66); c.rotate(-.25 + i * .12); eckig(c, -13, -20, 26, 28, 2, '#fff8e6', 2); c.restore(); } eckig(c, x - 46, b.y - 48, 92, 50, 7, '#b0763e', 3.4); text(c, 'ZURÜCK', x, b.y - 17, 21, '#fff7df'); },
  function (G, b) { const c = G.c; for (let i = 0; i < 4; i++) { const x = b.x0 + 120 + i * 165, y = b.y - 250 + (i % 2) * 26 + Math.sin(G.t * 1.6 + i) * 5; c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y + 26); c.quadraticCurveTo(x + 8, y + 70, x - 2, y + 110); c.stroke(); c.beginPath(); c.ellipse(x, y, 25, 30, 0, 0, 7); inkPath(c, ['#ffcb2e', '#12a59c', '#fff1cf', '#8d5bd0'][i], 2.8); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x - 9, y - 11, 5, 9, .5, 0, 7); c.fill(); } },
  function (G, b) { const c = G.c, t = G.t, y = b.y; // Tafel mit dem Kleingedruckten
    const zeig = b.s === 'frei' || b.s === 'hallo' || b.s === 'spiel'; if (zeig) { eckig(c, b.x0 + 335, y - 318, 330, 158, 8, '#fff7df', 4); text(c, 'Kleingedrucktes', b.x0 + 500, y - 290, 23, '#94420f'); c.font = '800 19px Nunito,"Segoe UI",sans-serif'; c.textAlign = 'left'; for (let i = 0; i < 4; i++) { const da = i < b.gefunden; c.fillStyle = da ? INK : '#b9a890'; c.fillText(da ? '* ' + KLEIN[i] : '* ? ? ?', b.x0 + 354, y - 258 + i * 27); } }
    eckig(c, b.x0 + 686, y - 128, 26, 130, 5, '#5b4a70', 3.4); eckig(c, b.x0 + 672, y - 142, 54, 22, 6, '#ffcb2e', 3); eckig(c, b.x0 + 196, y - 16, 496, 34, 14, '#3a3350', 4); c.save(); c.beginPath(); c.roundRect(b.x0 + 198, y - 6, 492, 18, 8); c.clip(); c.fillStyle = '#5b5478'; c.fillRect(b.x0 + 190, y - 8, 510, 22); c.strokeStyle = '#ffcb2e'; c.lineWidth = 6; for (let x = b.x0 + 170 - (b.ph % 46); x < b.x0 + 740; x += 46) { c.beginPath(); c.moveTo(x + 16, y - 8); c.lineTo(x + 4, y + 3); c.lineTo(x + 16, y + 14); c.stroke(); } c.restore(); for (const x of [214, 674]) { c.save(); c.translate(b.x0 + x, y + 4); c.rotate(-b.ph / 14); c.beginPath(); c.arc(0, 0, 13, 0, 7); inkPath(c, '#cfd3e2', 3); c.fillStyle = INK; c.fillRect(-11, -2, 22, 4); c.fillRect(-2, -11, 4, 22); c.restore(); }
    const pz = (b.pr || 0) % 2.6, h = b.s !== 'spiel' ? 0 : pz < 1.15 ? 0 : pz < 1.75 ? 8 + Math.sin(t * 60) * 3 : pz < 1.85 ? (pz - 1.75) * 1050 : pz < 2.05 ? 105 : 105 * (1 - (pz - 2.05) / .55), px = b.x0 + 250; if (zeig) { for (const q of [-62, 52]) eckig(c, px + q, y - 270, 10, 262, 3, '#6d7894', 2.6); eckig(c, px - 74, y - 286, 148, 34, 8, '#e5322d', 3.4); text(c, 'UNTERSCHRIFT', px, y - 262, 18, '#fff'); eckig(c, px - 9, y - 256, 18, 60 + h, 4, '#cfd3e2', 2.8); eckig(c, px - 44, y - 200 + h, 88, 44, 8, pz > 1.15 && pz < 1.75 && b.s === 'spiel' ? '#ffcb2e' : '#8a5a3c', 3.4); eckig(c, px - 48, y - 160 + h, 96, 14, 3, '#d21f35', 2.8); }
    for (const d of b.dinge) if (d.k === 'p') { c.save(); c.translate(d.x, d.y - 14); if (d.auf) { c.globalAlpha = 1 - d.auf / .6; c.rotate(d.auf * 2); c.scale(1 + d.auf, 1 + d.auf); } leg(c, stueck('kiste' + d.stern, -50, -84, 100, 92, q => paketBild(q, d.stern)), 0, 0); c.restore(); } },
  function (G, b) { const c = G.c; for (const q of b.pakete) if (q.haengt) { const s = Math.sin(G.t * 1.8) * 3 + (q.wackel > 0 ? Math.sin(G.t * 50) * 5 : 0); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(q.x + 65, q.y > b.y - 335 ? b.y - 335 : q.y - 400); c.lineTo(q.x + 65 + s, q.y); c.stroke(); kiste(c, q, G.t, s); }
    if (b.s === 'spiel') { const n = b.reihe?.length || 0, br = 113, x0 = G.clamp(b.x0 + 342 - n * br / 2, G.cam.x + 8, Math.max(G.cam.x + 8, G.cam.x + G.VW - n * br - 8)); for (let i = 0; i < n; i++) { const da = i < b.da, jetzt = i === b.da, x = x0 + i * br; eckig(c, x + 3, b.y - 324, br - 6, 48, 10, da ? '#8be04e' : jetzt ? '#ffcb2e' : '#fff7df', jetzt ? 5 : 3); text(c, `${i + 1} ${PLAN[b.reihe[i]]}`, x + br / 2, b.y - 293, 18, INK); } }
    for (const d of b.dinge) if (d.k === 'z') { const k = G.clamp(d.t / 1.2, .2, 1); c.fillStyle = `rgba(160,10,50,${.25 + k * .35})`; c.beginPath(); c.ellipse(d.x, b.y + 2, 18 + k * 18, 7, 0, 0, 7); c.fill(); if (d.t > .3) { c.save(); c.translate(d.x, d.y); c.rotate(Math.sin(d.t * 9) * .15); eckig(c, -24, -44, 48, 44, 5, '#f0b45a', 3); c.fillStyle = '#c1272d'; c.fillRect(-4, -43, 8, 42); c.fillRect(-23, -26, 46, 7); text(c, '+', 13, -4, 20, INK); c.restore(); } } },
  function (G, b) { const c = G.c, t = G.t; rolltreppe(G, b); if (b.t0 - 200 < G.cam.x + G.VW && b.t0 + 200 > G.cam.x) { const y = b.y - b.hh; wolke(c, b.t0 - 60, y - 200, 1.25, '#dfe4f2'); schrift(c, 'ZU TEUER', b.t0 - 60, y - 194, 27, '#ff6a7a', 6); c.strokeStyle = '#ffcb2e'; c.lineWidth = 5; for (let i = 0; i < 3; i++) if (Math.sin(t * 5 + i * 2) > .2) { const x = b.t0 - 110 + i * 48; c.beginPath(); c.moveTo(x, y - 150); c.lineTo(x - 9, y - 126); c.lineTo(x + 5, y - 126); c.lineTo(x - 5, y - 98); c.stroke(); } }
    notausgang(c, b.t1 + 70, b.y, t); const p = b.lift; wolke(c, p.x + p.w / 2, p.y + 30, .95); if (b.s === 'spiel' && !b.runde && p.y > p.y0 - 40) { const y = p.y - 90 + Math.sin(t * 6) * 8; c.beginPath(); c.moveTo(p.x + 38, y); c.lineTo(p.x + 62, y - 30); c.lineTo(p.x + 86, y); c.lineTo(p.x + 70, y); c.lineTo(p.x + 70, y + 26); c.lineTo(p.x + 54, y + 26); c.lineTo(p.x + 54, y); c.closePath(); inkPath(c, '#8be04e', 3); } }
];
function kiste(c, b, t, s = 0) { const x = b.x + s + (b.wackel > 0 && !b.haengt ? Math.sin(t * 50) * 5 : 0); leg(c, stueck('bund' + b.art + (b.haengt ? 'h' : ''), -4, -4, 138, b.h + 8, q => { const h = b.h, C = ['#e0a85e', '#d99a72', '#c9b06a', '#d58f5a', '#b8a58c'][b.art]; eckig(q, 1, 1, 128, h - 2, 8, C, 3.4); q.fillStyle = 'rgba(255,255,255,.25)'; q.fillRect(5, 5, 120, 6); q.fillStyle = 'rgba(60,20,20,.16)'; q.fillRect(5, h - 14, 120, 9); q.fillStyle = '#2c7a5c'; q.fillRect(14, 3, 9, h - 6); q.fillRect(107, 3, 9, h - 6); zeichenIkon(q, b.art, 65, 32); eckig(q, 5, h - 45, 120, 32, 5, '#fff7df', 2.6); text(q, PLAN[b.art], 65, h - 21, 23, INK); }), x, b.y); }
const blockAlt = drawBlock; drawBlock = function (c, b, T) { if (b.k === 'paket') kiste(c, b, performance.now() / 1000); else blockAlt(c, b, T); };

const torAlt = drawGate; drawGate = function (c, b, t) { // Samttor der Buehnen
  if (b.need !== 'basar') return torAlt(c, b, t); const o = b.open ? Math.min(1, b.open * 1.6) : 0; if (b.gone && (!b.open || o >= 1)) return; const y = b.y + b.h, h = 300 * (1 - o); c.fillStyle = 'rgba(20,8,40,.3)'; c.fillRect(b.x + 14, b.y, b.w - 28, b.h - 330);
  c.save(); c.translate(b.x + b.w / 2, y); if (h > 20) { c.beginPath(); c.moveTo(-26, -312); c.lineTo(26, -312); c.lineTo(28, -312 + h); c.quadraticCurveTo(14, -300 + h, 0, -312 + h); c.quadraticCurveTo(-14, -300 + h, -28, -312 + h); c.closePath(); inkPath(c, '#b51f4a', 3.4); c.strokeStyle = 'rgba(60,5,30,.5)'; c.lineWidth = 5; c.beginPath(); for (const q of [-13, 1, 15]) { c.moveTo(q, -306); c.lineTo(q, -318 + h); } c.stroke(); }
  for (const q of [-34, 24]) eckig(c, q, -322, 10, 326, 4, '#ffd76a', 2.8); eckig(c, -42, -342, 84, 26, 8, '#ffd76a', 3.4); if (o < .3) { c.beginPath(); c.arc(0, -165, 22, 0, 7); inkPath(c, '#fff7df', 3.4); c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * .6283 - 1.571, r = i % 2 ? 6 : 14; c.lineTo(Math.cos(a) * r, -165 + Math.sin(a) * r); } c.closePath(); inkPath(c, '#ffcb2e', 2.2); } c.restore();
};
function tisch(G, x, y) { // das Ziel: offener Tisch
  const c = G.c, t = G.t, z = 1; leg(c, stueck('pavillon', -430, -420, 900, 430, q => {
    for (const p of [-380, 400]) { eckig(q, p, -330, 14, 334, 4, '#fff7df', 3); q.strokeStyle = '#38a852'; q.lineWidth = 5; q.beginPath(); for (let i = 0; i < 26; i++) q[i ? 'lineTo' : 'moveTo'](p + 7 + Math.sin(i * 1.1) * 9, -i * 13); q.stroke(); for (let i = 0; i < 9; i++) { q.beginPath(); q.arc(p + 7 + Math.sin(i * 2.3) * 11, -20 - i * 34, 7, 0, 7); inkPath(q, ['#ff7a9a', '#ffcb2e', '#fff'][i % 3], 2); } }
    for (let i = 0; i < 12; i++) { const a = -410 + i * 70; q.beginPath(); q.moveTo(a, -330); q.quadraticCurveTo(10 + (a - 10) * .5, -400, 10 + (a - 10) * .2, -414); q.lineTo(10 + (a + 60) * .2, -414); q.quadraticCurveTo(10 + (a + 60) * .5, -400, a + 70, -330); q.lineTo(a + 70, -312); q.arc(a + 35, -312, 35, 0, Math.PI); q.closePath(); inkPath(q, i % 2 ? '#fff7df' : '#12a59c', 2.6); }
    eckig(q, -300, -262, 268, 192, 10, '#2f5a48', 5); q.strokeStyle = '#c98242'; q.lineWidth = 8; q.beginPath(); q.roundRect(-300, -262, 268, 192, 10); q.stroke(); text(q, 'Unsere Regeln', -166, -228, 29, '#ffe9a0'); q.font = '800 21px Nunito,"Segoe UI",sans-serif'; q.textAlign = 'left'; q.fillStyle = '#fff'; ['Offene Standards', 'Eigene Daten', 'Faire Preise', 'Klarer Ausstieg'].forEach((s, i) => { q.fillText(s, -246, -192 + i * 33); q.strokeStyle = '#8be04e'; q.lineWidth = 5; q.lineCap = 'round'; q.beginPath(); q.moveTo(-278, -200 + i * 33); q.lineTo(-272, -193 + i * 33); q.lineTo(-261, -207 + i * 33); q.stroke(); }); }), x, y);
  schild(c, 'finsoz', x + 200, y - 226, 250, 92);
  for (const [who, q, d] of [['demir', 90, 1], ['nowak', 330, -1], ['erna', 210, -1]]) drawPerson(c, { who, x: x + q, y: y - 26, dir: d, done: G.P.won > 0 }, t);
  for (let i = 0; i < 4; i++) drawPenguin(c, x + 40 + i * 104 + (i > 1 ? 14 : 0), y - 48 + Math.abs(Math.sin(t * (G.P.won ? 7 : 2) + i)) * -7, 1.05, t * .3 + i);
  c.save(); c.translate(x, y); eckig(c, 0, -62, 400, 20, 9, '#e6b070', 3.6); c.beginPath(); c.moveTo(10, -44); c.lineTo(390, -44); c.lineTo(382, -16); for (let i = 7; i >= 0; i--) c.quadraticCurveTo(10 + i * 46.500 + 23, 6, 14 + i * 46, -16); c.closePath(); inkPath(c, '#fff', 3); text(c, 'OFFENER TISCH', 200, -20, 25, '#0f7f78'); for (const p of [34, 366]) eckig(c, p - 6, -14, 12, 18, 3, '#a5672f', 2.6);
  for (const [p, col] of [[74, '#4a90e2'], [226, '#ff8a3a'], [326, '#38a852']]) { c.beginPath(); c.moveTo(p - 25, -64); c.lineTo(p - 20, -94); c.lineTo(p + 24, -94); c.lineTo(p + 20, -64); c.closePath(); inkPath(c, '#cfd3e2', 2.6); herz(c, p + 1, -80, .55); } for (const p of [150, 280]) { eckig(c, p - 8, -82, 16, 20, 4, '#fff', 2.4); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(p, -88); c.quadraticCurveTo(p + 5, -98, p + Math.sin(t * 2) * 4, -106); c.stroke(); } c.restore();
}
function karte5(G, x, y) { const c = G.c, n = gueltig(G); for (const q of [-84, 74]) eckig(c, x + q, y - 100, 10, 102, 3, '#a5672f', 2.6); eckig(c, x - 134, y - 226, 268, 136, 12, '#fff8e6', 4); text(c, '5 × Nein danke', x, y - 192, 26, INK); for (let i = 0; i < 5; i++) { const q = x - 100 + i * 50, r = y - 144; c.beginPath(); c.arc(q, r, 20, 0, 7); c.setLineDash([5, 4]); c.strokeStyle = '#a99c90'; c.lineWidth = 2.6; c.stroke(); c.setLineDash([]); if (i < n) { c.save(); c.translate(q, r); c.rotate(-.2 + i * .08); c.beginPath(); c.arc(0, 0, 20, 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#d21f35'; c.lineWidth = 5; c.stroke(); text(c, 'NEIN', 0, 6, 15, '#d21f35'); c.restore(); } } }

function hinten(G, vis) {
  const { c, w, t, cam, VW } = G, L = cam.x - 60, R = cam.x + VW + 60; if (!w.bas) return;
  for (const b of w.bas) { const a = b.i === 4 ? b.qx - QX : b.x0; if (a < R && a + AW + 60 > L) leg(c, stueck('buehne' + b.i, 20, -510, AW + 30, 520, q => vorhang(q, b.i), 1.4), a, b.y); }
  const m = w.masten; for (let i = 0; i < m.length; i++) { const a = m[i], n = m[i + 1]; if (n && n.x - a.x < 520 && n.x > L && a.x < R) wimpel(c, a.x, a.y - 296, n.x, n.y - 296, 46, G.calm ? .001 : t, i % 2); if (a.x > L && a.x < R) leg(c, stueck('laterne', -70, -325, 140, 340, laterne), a.x, a.y); }
  for (const d of w.deko) if (d.x > L - 200 && d.x < R + 200) { if (d.k === 'finsoz') { for (const q of [-60, 60]) eckig(c, d.x + q - 5, d.y - 120, 10, 122, 3, '#5b6b80', 2.6); schild(c, 'finsoz', d.x, d.y - 160, 210, 84); } else if (d.k === 'karte') karte5(G, d.x, d.y); else if (d.k === 'palme') leg(c, stueck('palme', -90, -150, 180, 160, palme), d.x, d.y); else leg(c, stueck('kordel', -80, -80, 160, 90, kordel), d.x, d.y); }
  for (const p of w.plats) if (p.stand !== undefined && p.x < R && p.x + p.w > L) leg(c, stueck('stand' + p.stand % 4 + '_' + p.w + '_' + p.h, -12, -p.h - 4, p.w + 24, p.h + 10, q => stand(q, p.stand, p.h, p.w)), p.x, p.y0 + p.h);
  if (w.tisch - 460 < R) tisch(G, w.tisch, steht(G, w.tisch));
  for (const b of w.bas) if (b.x0 < R && b.x1 + 60 > L) { HINTEN[b.i](G, b); verkaeufer(G, b); tafeln(G, b); stempel(G, b); }
}
function vorn(G) {
  const { c, w, t, P, cam, VW } = G; if (!w.bas) return;
  for (const b of w.bas) if (b.x0 < cam.x + VW + 60 && b.x1 > cam.x - 60) {
    for (const d of b.dinge) {
      if (d.k === 'blatt') { c.save(); c.translate(d.x, d.y); c.rotate(d.back ? d.t2 * 14 : Math.sin(d.t * 7) * .16); if (!d.back) { c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 4; c.lineCap = 'round'; for (const q of [-24, 4, 30]) { c.beginPath(); c.moveTo(52, q); c.lineTo(80 + Math.sin(t * 20 + q) * 8, q); c.stroke(); } } leg(c, stueck('vertrag', -46, -56, 92, 112, vertragBild), 0, 0); c.restore(); }
      if (d.k === 'rolle') { c.save(); c.translate(d.x, d.y); c.fillStyle = 'rgba(20,5,30,.3)'; c.beginPath(); c.ellipse(0, 28, 32, 6, 0, 0, 7); c.fill(); c.rotate(d.x / 27); c.beginPath(); c.arc(0, 0, 28, 0, 7); inkPath(c, '#f6e6c0', 3.6); c.strokeStyle = '#b99a62'; c.lineWidth = 3; c.beginPath(); for (let a = 0; a < 15; a += .4) c.lineTo(Math.cos(a) * a * 1.55, Math.sin(a) * a * 1.55); c.stroke(); c.fillStyle = '#e5322d'; c.fillRect(-28, -5, 13, 10); c.restore(); }
      if (d.k === 'g') { c.save(); c.translate(d.x, d.y); if (!d.liegt) c.rotate(Math.sin(d.t * 2.4 + d.ph) * .16); leg(c, stueck('geschenk' + d.gut, -42, -84, 84, 90, q => geschenk(q, d.gut)), 0, 0); if (!d.gut) preisschild(c, t + d.ph); c.restore(); if (!d.liegt && d.y > b.y - 420) { c.fillStyle = 'rgba(20,5,30,.22)'; c.beginPath(); c.ellipse(d.x, b.y + 2, 24, 5, 0, 0, 7); c.fill(); } }
      if (d.k === 's') { c.save(); c.translate(d.x, d.y); c.rotate((d.back ? d.t2 * 12 : Math.sin(d.t * 9) * .12)); c.beginPath(); c.moveTo(-24, -14); c.lineTo(-9, -32); c.lineTo(9, -32); c.lineTo(24, -14); c.lineTo(24, 28); c.lineTo(-24, 28); c.closePath(); inkPath(c, '#fff3a0', 3.4); c.beginPath(); c.arc(0, -19, 5, 0, 7); inkPath(c, '#fff', 2.4); text(c, PREISE[d.p].replace(' ', ''), 0, 15, 21, '#c1272d'); c.restore(); }
    }
    if (b.kleb > 0) for (let i = 0; i < b.kleb; i++) { c.save(); c.translate(P.x + [-26, 26, -20, 20][i], P.y - [16, 34, 62, 82][i]); c.scale(.62, .62); c.rotate([-.3, .25, .3, -.2][i] + Math.sin(t * 12 + i) * .06); leg(c, stueck('geschenk0', -42, -84, 84, 90, q => geschenk(q, 0)), 0, 20); c.restore(); }
    if (b.kx !== undefined) { if (Math.abs(P.x - b.kx) < 1100 || b.s !== 'frei') schildchen(G, b); }
  }
}
function oben(G) { const { c, w, cam, VW } = G; if (!w.bas) return; c.save(); c.translate(-cam.x, -cam.y); for (const b of w.bas) if (b.kx !== undefined && b.x0 < cam.x + VW + 60 && b.x1 > cam.x - 60) sprechblase(G, b); c.restore(); } // Sprechblasen liegen über den Datenbits
let licht = null;
function fernlicht(T, w, h) { // Himmel, Sonne und ruhige Scheinwerfer: nur bei neuer Bildgröße neu gemalt
  if (licht && licht.width === w && licht.height === h) return licht; licht ||= document.createElement('canvas'); licht.width = w; licht.height = h; const c = licht.getContext('2d', { alpha: false });
  const g = c.createLinearGradient(0, 0, 0, h); T.sky.forEach((s, i) => g.addColorStop(i * .42, s)); c.fillStyle = g; c.fillRect(0, 0, w, h);
  const x = w * .68, y = h * .3, r = c.createRadialGradient(x, y, 10, x, y, 380); r.addColorStop(0, T.sun); r.addColorStop(.18, T.sun + 'aa'); r.addColorStop(1, T.sun + '00'); c.fillStyle = r; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = 'lighter'; for (const [u, a] of [[.05, -1.2], [.14, -1.75], [.36, -1.1], [.7, -1.95], [.86, -1.38], [1, -1.8]]) { const l = Math.max(h, 700) * 1.25; c.save(); c.translate(w * u, h - 150); c.rotate(a); const q = c.createLinearGradient(0, 0, l, 0); q.addColorStop(0, 'rgba(255,226,150,.2)'); q.addColorStop(1, 'rgba(255,226,150,0)'); c.fillStyle = q; c.beginPath(); c.moveTo(0, -8); c.lineTo(l, -l * .085); c.lineTo(l, l * .085); c.lineTo(0, 8); c.fill(); c.restore(); }
  return licht;
}
function himmel(G) {
  const { c, S, cam, VW, VH, t } = G, hoch = VH > VW, q = G.calm ? 0 : t, fein = v => Math.round(v * innerWidth / VW) * VW / innerWidth;
  c.drawImage(fernlicht(S.T, Math.round(VW), Math.round(VH)), 0, 0, VW, VH);
  for (const [par, im] of S.layers) { const z = Math.max(1, VH / LH), lw = LW * z, y = fein(VH - LH * z + Math.max(0, (800 - VH - cam.y) * par * .7)); let x = -(((cam.x + 2400) * par) % lw); if (x > 0) x -= lw; for (x = fein(x); x < VW; x += lw) if (x + lw > 0) c.drawImage(im, x, y, lw, LH * z); }
  for (let i = 0; i < 26; i++) { const x = (i * 331 + 40) % VW, y = (i * 97 + 10) % (VH * .34); c.fillStyle = `rgba(255,246,214,${.35 + .3 * Math.sin(t * 1.5 + i)})`; c.beginPath(); c.arc(x, y, 1.4 + i % 3 * .7, 0, 7); c.fill(); }
  c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 1; i < 2; i++) { const x = VW * (.14 + i * .36), a = -1.57 + Math.sin(q * .3 + i * 2) * .32, l = VH * 1.05; c.save(); c.translate(x, VH - 170); c.rotate(a); const g = c.createLinearGradient(0, 0, l, 0); g.addColorStop(0, 'rgba(255,226,150,.17)'); g.addColorStop(1, 'rgba(255,226,150,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -8); c.lineTo(l, -l * .085); c.lineTo(l, l * .085); c.lineTo(0, 8); c.fill(); c.restore(); } c.restore();
  const n = hoch ? 4 : 2; for (let i = 0; i < n; i++) { const b = VW + 340, x = ((i * b / n * 1.35 + 150 - cam.x * (.05 + i * .012) + q * 5) % b + b) % b - 170; ballon(c, x, (hoch ? VH * (.27 + i * .1) : 185 + i * 70) + Math.sin(t * .6 + i * 2) * 9 - (cam.y - 800 + VH) * .1, hoch ? 1.25 - i * .17 : .85 - i * .2, i, t); }
}

neueWelt({
  id: 'basar', kind: 'Fünf Angebote, ein klares Nein', name: 'Der Überredungsgipfel', song: 'basar', theme: 'basar', par: 150, intro: 'Fünf Verkäufer wollen Dave überzeugen. Hör zu, frag nach und sag freundlich Nein!',
  won: 'Fünf Angebote, nichts unterschrieben! Zusammenarbeit ist gut, wenn die Bedingungen stimmen: offen, fair und mit klarem Ausstieg.',
  quest: w => w.bas ? `Nein danke: ${w.bas.filter(b => b.s === 'fertig' || b.s === 'stempel').length} von 5` : '',
  stars: st => [['Fünfmal freundlich Nein gesagt', true], [`80 % der Datenbits (${Math.floor((st.own || 0) / st.max * 100)} %)`, (st.own || 0) >= st.max * .8], [`Buchstaben S, D, S (${Object.keys(st.sds).length}/3)`, Object.keys(st.sds).length === 3], [`Alle Pinguine (${st.cages}/${st.maxC})`, st.cages === st.maxC]],
  make: () => {
    const b = new Build({}), arena = []; let nr = 0; const markt = (dx, h, w, o) => b.plat(dx, h, w, { stand: nr++, h, ...o }), buehne = () => { arena.push({ x0: b.x }); b.flat(AW + 50); arena.at(-1).x1 = b.x - 50; };
    // Marktstraße 1
    b.sign(300, 'bsStart').board(560).coins(420, 55, 6).flat(780); markt(60, 120, 150); markt(290, 225, 160); b.coins(80, 170, 3).coins(310, 280, 3).cookie(250, 110).coins(500, 55, 4).sign(720, 'bsDeal').flat(860); buehne();
    // Marktstraße 2
    b.flat(330).coins(-120, 55, 4).gap(150).coins(-140, 120, 4, 45, 40); b.flat(180); markt(20, 125, 150); markt(230, 235, 170); b.letter(315, 320, 'S').coins(40, 175, 3).spam(480, 70).cage(640, 0, 'Vier Augen sehen mehr: Lass große Verträge immer von einer zweiten Person lesen.').coins(420, 55, 4).check(820).sign(960, 'bsGratis').flat(1100); buehne();
    // Marktstraße 3
    b.flat(300).coins(-60, 55, 5).step(70).cookie(200, 90).flat(330).step(70).coins(40, 60, 4).flat(300).gap(170).coins(-150, 130, 4, 42, 40); b.flat(200).spring(60).column(60, 170, 4); markt(150, 330, 220, { h: 330 }); b.cage(215, 330, 'Auftragsverarbeitung: Wer personenbezogene Daten für dich verarbeitet, braucht einen Vertrag mit dir.').coins(280, 380, 2); b.drone(420, 110, 60).check(560).sign(700, 'bsBillig').flat(860); buehne();
    // Marktstraße 4
    b.flat(280).coins(-40, 55, 5).hill(260, -90); markt(120, 120, 140); b.coins(130, 170, 3).cookie(330, 80).letter(480, 170, 'D').coins(560, 55, 4).sign(760, 'bsPaket').flat(900); buehne();
    // Marktstraße 5
    b.flat(300).coins(-100, 55, 5).gap(160).plat(-10, 50, 110, { fall: 1 }).coins(-140, 140, 4, 60, 30).gap(140); b.flat(220); markt(10, 120, 150); markt(210, 230, 150); markt(410, 330, 170, { h: 330 }); b.coins(30, 170, 3).coins(230, 280, 3).letter(495, 415, 'S').spam(330, 90).cage(660, 0, 'Vergleichen hilft: Hol mehrere Angebote ein und rechne alle Kosten zusammen.').check(860).sign(1010, 'bsPreis').flat(1140);
    // Rolltreppe
    const e = { x0: b.x, hh: 400 }; arena.push(e); b.flat(300).step(400); b.coins(150, 60, 3); b.flat(150); e.t0 = b.x; for (let i = 0; i < 60; i++) { if (i % 6 === 3) b.coins(0, 70 + (i % 12 === 3 ? 60 : 0), 2, 40); b.hill(20, -400 / 60); } e.t1 = b.x; b.flat(160); e.a = b.x; b.flat(AW + 50); e.x1 = b.x - 50;
    // offener Tisch
    b.flat(300).coins(-60, 55, 8, 52); b.gap(150).coins(-150, 120, 4, 45, 40).flat(700).coins(-560, 55, 5).flat(900); b.tischX = b.x - 760; b.gx = undefined; b.done(-9999); b.o.arena = arena; b.o.tischX = b.tischX; return b;
  },
  mod: {
    noFront: 1, unten: 1, after: nach, cam: kamera, back: hinten, front: vorn, sky: himmel, hud: oben,
    label(G) { const b = G.w.bas?.find(q => q.s === 'frage' && Math.abs(G.P.x - q.qx) < 330); return b ? ['Wählen', 'Sprung'] : undefined; },
    init(G) {
      const w = G.w; w.tisch = w.tischX; for (const s of w.segs) s.deco = []; w.masten = []; w.deko = [];
      w.bas = w.arena.map((a, i) => { const x0 = a.x0, qx = (a.a ?? x0) + QX, y = w.top(qx), b = { i, b: BUEHNEN[i], ...a, y, qx, fx: (a.a ?? x0) + FX, kraft: 1, richtig: Math.random() < .5 ? 0 : 1, tore: [x0, a.x1].map(x => ({ x, y: w.top(x + 10) - 1400, w: 50, h: 1400, k: 'gate', need: 'basar', gone: true, open: 0 })) }; w.blocks.push(...b.tore); if (i === 4) { b.lift = { x: x0 + 160, y: y - 8, w: 124, t: 0, mx: 0, my: 0 }; b.lift.x0 = b.lift.x; b.lift.y0 = b.lift.y; w.plats.push(b.lift); } neu(G, b); return b; });
      const frei_ = x => w.top(x) !== null && !w.arena.some(a => x > a.x0 - 40 && x < a.x1 + 90), leer = (x, r) => frei_(x) && ![...w.checks, ...w.signs, ...w.cages, ...w.boards, ...w.springs].some(q => Math.abs(q.x - x) < r) && !w.plats.some(p => x > p.x - r * .7 && x < p.x + p.w + r * .7) && Math.abs(x - w.tisch) > 520 && w.top(x - 40) !== null && w.top(x + 40) !== null;
      for (let x = 60; x < w.tisch - 420; x += 20) if (frei_(x) && (!w.masten.length || x - w.masten.at(-1).x > 340) && w.top(x - 30) !== null && w.top(x + 30) !== null) w.masten.push({ x, y: w.top(x) });
      const zus = w.arena.map(a => a.x1 + 200); for (const [i, x] of zus.entries()) if (i === 1 || i === 3) w.deko.push({ k: 'finsoz', x: x + 10, y: w.top(x) }); w.deko.push({ k: 'karte', x: w.tisch - 640, y: w.top(w.tisch - 640) });
      let l = 0; for (let x = 150; x < w.tisch - 420; x += 30) if (x - l > 300 && leer(x, 105) && !w.deko.some(d => Math.abs(d.x - x) < 200)) { l = x; w.deko.push({ k: w.deko.length % 3 ? 'palme' : 'kordel', x, y: w.top(x) }); }
    },
    spawn(G) { for (const b of G.w.bas) { if (b.x0 < G.P.x && b.x1 < G.P.x + 60) { if (b.s !== 'fertig') { neu(G, b); b.s = 'fertig'; b.t = 9; b.kraft = 0; } } else { neu(G, b); b.kraft = 1; b.lauf = 0; b.raus = 0; b.zx = b.zy = undefined; } } }
  }
});
}
