// Eigene Welten: Jede Datei js/welt_<id>.js ruft neueWelt({...}) auf und bringt Spielregeln, Bilder und Texte selbst mit.
// Felder wie bei jedem Level (id, kind, name, song, theme, par, intro, won, quest(w, st, P), star, make), dazu mod: {
//   start: {x, y}        Startpunkt, sonst x 120 auf dem Boden
//   init(G)              einmal beim Levelstart, G.w ist schon da; hier Listen anlegen: G.w.meins = [...]
//   spawn(G, i)          nach jedem Start und nach jedem Absturz (i = Nummer der Fahne, -1 = Anfang). G.P ist frisch
//   step(G, dt)          ersetzt Laufen und Springen komplett (120 Mal je Sekunde). Fehlt step, gilt die normale Physik
//   after(G, dt)         läuft immer zusätzlich, auch bei normaler Physik und nach dem Tod
//   cam(G, dt)           setzt G.cam.x und G.cam.y selbst (dt 0 = sofort hinspringen). Fehlt cam, folgt die Kamera der Figur
//   check(G, k)          true, wenn Fahne k erreicht ist
//   sky(G)               Hintergrund in Bildschirmmaßen (0..G.VW, 0..G.VH), ersetzt die Landschaft
//   back(G, vis), front(G, vis)  hinter und vor der Figur, in Weltmaßen. vis(x, rand) = im Bild
//   figur(G)             zeichnet die Figur selbst (Weltmaße), z. B. auf einer Rakete. Dafür G.figur(x, y, groesse, {st, dir, ph})
//   hud(G)               ganz oben, in Bildschirmmaßen
//   label(G)             [Schlagknopf, Sprungknopf] fürs Handy, '' blendet den Sprungknopf aus
//   hilfe(touch)         Steuerung für das Pausenfenster
//   flipper               Handy: linke Bildhälfte = 'l', rechte = 'r'. Abfragen mit G.halt('l'), G.halt('r'), beide gleichzeitig möglich
//   tasten               eigene Tastenbelegung für dieses Level, z. B. { KeyF: 'l' } (l, r, j, h, d)
//   noGround, noGoo, noFront, frei (Joystick ohne Vorzugsrichtung), unten (Meldungen unten), rennen (Platz für die Rennanzeige), zaun (Feld füllt den Bildschirm, Meldungen oben), puzzle (Kasten in der Mitte, Joystick nach oben löst nichts aus), minY (oberste Kamera)
// }
// G: c w st P cam inp{x,jump,hit,down} press{jump,hit,down} (nur im Moment des Drückens) VW VH t S dave touch calm
//    clamp appr burst dust word quake toast plus(x,y,punkte) hurt(vonX, grund) die win sichern(x,y) bubble({x,y,txt}) figur blink fx tone hudQ hud stop
function neueWelt(L) { LEVELS.push(L); return L; }
// Logo auf weißem Schild, Mitte bei x, y. k = Kürzel aus PARTNER oder 'finsoz'
function schild(c, k, x, y, b = 180, h = b * .46) {
  const im = k === 'finsoz' ? LOGO : PARTNER[k].img; c.save(); c.translate(x, y); c.beginPath(); c.roundRect(-b / 2, -h / 2, b, h, Math.min(12, h * .16)); inkPath(c, '#fff', Math.max(2.4, b / 60)); logoIn(c, im, 0, 0, b * .86, h * .74); c.restore();
}
// Lesestellen: Wer einen Hinweis im Spiel zeichnet, meldet ihn hier an. Antippen hält das Spiel an und zeigt den Text groß (lies in js/game.js).
// x, y, b, h = Kasten in den gerade gültigen Zeichenmaßen. Die kleine Lupe an der Ecke erscheint nur bei Touch. o: { lupe: 0 } ohne Lupe, { ecke: 'l' } links
const LESBAR = Object.assign([], { touch: false, je: 1 }); // je = Bildpunkte der Zeichenfläche je CSS-Pixel
function lesbar(c, x, y, b, h, titel, txt, o = {}) {
  const m = c.getTransform(), k = LESBAR.je, P = [[x, y], [x + b, y], [x, y + h], [x + b, y + h]].map(([u, v]) => [(m.a * u + m.c * v + m.e) / k, (m.b * u + m.d * v + m.f) / k]), X = P.map(q => q[0]), Y = P.map(q => q[1]); LESBAR.push({ x0: Math.min(...X), y0: Math.min(...Y), x1: Math.max(...X), y1: Math.max(...Y), titel, txt });
  if (!LESBAR.touch || o.lupe === 0) return; const r = 10 * k / Math.hypot(m.a, m.b); c.save(); c.translate(o.ecke === 'l' ? x + r * .3 : x + b - r * .3, y + r * .1); c.scale(r / 10, r / 10); c.beginPath(); c.arc(0, 0, 10, 0, 7); inkPath(c, '#ffcb2e', 2); c.strokeStyle = INK; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.arc(-1.2, -1.2, 3.8, 0, 7); c.moveTo(1.8, 1.8); c.lineTo(5, 5); c.stroke(); c.restore();
}
const ORDNUNG = ['klick', 'haus', 'wolke', 'trampolin', 'suche', 'tauch', 'fluss', 'box', 'skate', 'fall', 'loesch', 'flut', 'heim', 'flucht', 'cloud', 'flipper', 'post', 'camp', 'buggy', 'luft', 'schlange', 'raum', 'basar', 'budget', 'tresor', 'fax', 'krake'];
const ordneWelten = () => LEVELS.sort((a, b) => ORDNUNG.indexOf(a.id) - ORDNUNG.indexOf(b.id));
// Levelnummer = Platz in ORDNUNG, zählt sich also selbst. Levelnamen im Spiel immer hierüber anzeigen, nie L.name allein.
const lvNr = L => LEVELS.indexOf(L) + 1, lvName = L => `Level ${lvNr(L)}: ${L.name}`, lvKurz = L => `${lvNr(L)}. ${L.name}`; // lvKurz für Listen und Tabellen
const ZIEL = { raum: 'Satellit im eigenen Orbit', trampolin: 'Alle fünf Glocken geläutet', fall: 'Sicher gelandet', fluss: 'Eigenen Steg erreicht', basar: 'Alle fünf Angebote abgelehnt', buggy: 'Heimathafen erreicht', budget: 'Alle zwölf Monate bezahlt', flipper: 'Daten im eigenen Server', schlange: 'Alle drei Plätze gesichert' }; // erster Stern
