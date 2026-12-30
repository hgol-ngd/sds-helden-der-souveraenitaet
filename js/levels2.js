// Neue Welten: Tauchen, Private Cloud oder SaaS, Datenschutz-Archiv. Dazu Tiere, Partnerkarten und Bonusfiguren für alle Level.
Object.assign(Build.prototype, {
  frage(dx) { return this.put('fragen', dx, 0); },
  datei(dx, raum, id, h = 0) { return this.put('dateien', dx, h, { raum, id, ...DATEIEN[id] }); },
  tier(dx, k, h = 0, r = 260) { return this.put('tiere', dx, h, { k, r }); },
  quelle(dx, top = 420) { return this.put('vents', dx, 0, { top }); },
  strom(dx, h, w, hh, vx) { return this.put('strom', dx, h, { w, hh, vx }); },
  qualle(dx, h, r = 70) { return this.put('foes', dx, h, { k: 'qualle', r }); },
  fels(dx, h, w = 120) { return this.block(dx, h, w, h + 60); },
  decke(dx, h, w = 120) { return this.block(dx, 1500, w, 1500 - h); }
});
Object.assign(SIGNS, {
  dive: ['Schwimmen: Pfeiltasten. Leertaste oder Pfeil hoch: auftauchen, Pfeil runter: abtauchen', 'Joystick: in alle Richtungen schwimmen'],
  luft: ['Luftblasen füllen deine Luft auf', 'Luftblasen füllen deine Luft auf'],
  frage: ['Lies den Fall und schlag auf die passende Wolke', 'Lies den Fall und schlag auf die passende Wolke'],
  datei: ['Lies die Akte. Muss sie weg? Dann schlag zu! Sonst lass sie liegen', 'Lies die Akte. Muss sie weg? Dann schlag zu! Sonst lass sie liegen'],
  kopie: ['Achtung, Schattenkopien! Fang sie, bevor sie sich verbreiten', 'Achtung, Schattenkopien! Fang sie, bevor sie sich verbreiten']
});
// a: 0 = Private Cloud, 1 = SaaS. Beide Wege haben ihren Preis, der steht immer dabei.
const FAELLE = [
  { a: 0, t: 'Hilfepläne', q: 'Ein Träger der Jugendhilfe hat ein eigenes IT-Team. Seine Hilfepläne sollen laut Vereinbarung im eigenen Rechenzentrum bleiben.', ja: 'Volle Kontrolle bei sehr sensiblen Daten. Der Preis: Betrieb und Updates sind deine Aufgabe.', nein: 'Die Vereinbarung verlangt das eigene Rechenzentrum, und ein IT-Team ist da.' },
  { a: 0, t: 'KI-Assistent', q: 'Eine KI soll Pflegeberichte zusammenfassen. Die Texte dürfen das eigene Rechenzentrum nicht verlassen.', ja: 'Die KI läuft bei dir, die Berichte auch. Der Preis: eigene Hardware und Fachwissen.', nein: 'Bei SaaS würden die Pflegeberichte das eigene Rechenzentrum verlassen.' },
  { a: 0, t: 'Altes Fachverfahren', q: 'Ein Fachverfahren braucht drei selbst gebaute Schnittstellen. Der Mietdienst lässt keine Anpassungen zu.', ja: 'Du kannst alles anpassen. Der Preis: Jede Eigenentwicklung will gepflegt werden.', nein: 'Der Mietdienst lässt die drei Schnittstellen gar nicht zu.' },
  { a: 1, t: 'Veranstaltungskalender', q: 'Ein kleiner Verein ohne IT-Team braucht einen öffentlichen Veranstaltungskalender.', ja: 'Fertig nutzbar, der Anbieter kümmert sich. Der Preis: Du brauchst einen Plan für den Ausstieg.', nein: 'Ohne IT-Team wird der eigene Server schnell zum Sicherheitsrisiko.' },
  { a: 1, t: 'Lernplattform', q: '40 Standorte brauchen bis nächsten Monat Schulungen. Anbieter in der EU, Vertrag zur Auftragsverarbeitung und Datenexport sind geprüft.', ja: 'Schnell überall verfügbar und sauber geprüft. Der Preis: Du bist auf den Anbieter angewiesen.', nein: 'Alles ist geprüft, und bis nächsten Monat ist der Eigenbau nicht fertig.' },
  { a: 1, t: 'Spendenaktion', q: 'Die Seite zur Spendenaktion enthält nur öffentliche Infos. Nach dem Fernsehbeitrag kommen 100-mal mehr Besucher.', ja: 'Wächst mit dem Andrang, und die Inhalte sind ohnehin öffentlich. Der Preis: Kosten im Blick behalten.', nein: 'Für einen einzigen Abend Server kaufen? Der Andrang ist kurz, die Infos sind öffentlich.' }
];
const DATEIEN = {
  bewerbung: { n: 'Bewerbung', col: '#e0a052', weg1: 1, info: 'Bewerbung, vor 3 Jahren abgelehnt. Kein offener Streit, keine Einwilligung zum Aufheben.', why: 'Zweck erledigt, also weg damit.' },
  doku: { n: 'Pflegedoku', col: '#6fb3e0', info: 'Pflegedokumentation. Die Aufbewahrungsfrist läuft noch.', why: 'Die Aufbewahrungsfrist läuft noch!' },
  foto: { n: 'Festfoto', col: '#f08aa8', weg1: 1, info: 'Foto vom Sommerfest. Die abgebildete Person hat ihre Einwilligung widerrufen.', why: 'Einwilligung widerrufen, Foto gelöscht.' },
  rechnung: { n: 'Rechnung', col: '#8fc0a0', info: 'Rechnung vom letzten Jahr. Die steuerliche Aufbewahrungsfrist läuft noch.', why: 'Die steuerliche Frist läuft noch!' },
  konto: { n: 'Zugang', col: '#b79ae0', weg1: 1, info: 'Benutzerkonto eines Praktikanten, der seit einem Jahr nicht mehr da ist.', why: 'Verwaiste Zugänge sind offene Türen.' },
  stick: { n: 'USB-Stick', col: '#e0a052', weg1: 1, kop: 1, info: 'Klientenliste, kopiert auf einen privaten USB-Stick.', why: 'Klientendaten gehören nicht auf private Geräte.' },
  hilfe: { n: 'Hilfeplan', col: '#6fb3e0', info: 'Hilfeplan aus einem laufenden Fall. Die Beraterin arbeitet täglich damit.', why: 'Der Fall läuft noch, der Plan wird gebraucht!' },
  chat: { n: 'Chat-Export', col: '#f08aa8', weg1: 1, kop: 1, info: 'Export aus einer privaten Chatgruppe des Teams. Darin stehen Diagnosen.', why: 'Diagnosen haben in privaten Chats nichts verloren.' },
  dienst: { n: 'Dienstplan', col: '#8fc0a0', info: 'Dienstplan für die nächste Woche.', why: 'Ohne Dienstplan kommt nächste Woche niemand!' },
  kurs: { n: 'Kursliste', col: '#b79ae0', weg1: 1, info: 'Teilnehmerliste eines Kurses von 2012. Die festgelegte Löschfrist ist abgelaufen.', why: 'Frist abgelaufen, Liste gelöscht.' },
  vertrag: { n: 'Vertrag', col: '#6fb3e0', info: 'Arbeitsvertrag einer Kollegin, die hier angestellt ist.', why: 'Sie arbeitet doch hier! Der Vertrag bleibt.' },
  test: { n: 'Testsystem', col: '#e0a052', weg1: 1, kop: 1, info: 'Testsystem, das mit echten Klientendaten gefüllt wurde statt mit Übungsdaten.', why: 'Zum Testen reichen erfundene Daten.' },
  auskunft: { n: 'Akte Yilmaz', col: '#6fb3e0', info: 'Akte, Löschfrist abgelaufen. Aber: Die Klientin hat gestern Auskunft über ihre Daten verlangt.', why: 'Erst die Auskunft geben, dann löschen!' },
  alt: { n: 'Akte 0815', col: '#e0a052', weg1: 1, info: 'Beratungsakte. Löschfrist abgelaufen, kein offenes Verfahren, keine Anfrage.', why: 'Frist um, nichts offen: gelöscht.' },
  protokoll: { n: 'Protokoll', col: '#8fc0a0', info: 'Löschprotokoll: Es belegt, was wann gelöscht wurde. Ohne Klientennamen.', why: 'Das Protokoll ist dein Nachweis!' },
  ki: { n: 'KI-Upload', col: '#f08aa8', weg1: 1, kop: 1, info: 'Pflegebericht mit Klarnamen, hochgeladen in einen privaten KI-Chat.', why: 'Klarnamen gehören nicht in private KI-Dienste.' },
  video: { n: 'Kamera', col: '#b79ae0', weg1: 1, info: 'Aufnahme der Eingangskamera, 2 Monate alt. Es gab keinen Vorfall.', why: 'Kein Vorfall, kein Grund zum Speichern.' },
  kasse: { n: 'Abrechnung', col: '#8fc0a0', info: 'Offene Abrechnung mit der Pflegekasse. Das Geld ist noch nicht da.', why: 'Ohne Abrechnung kein Geld von der Pflegekasse!' },
  liste: { n: 'Liste_neu2', col: '#f08aa8', weg1: 1, kop: 1, info: 'Heimliche Tabelle mit Diagnosen. Alles davon steht schon im Fachverfahren.', why: 'Doppelte Listen verdoppeln nur das Risiko.' }
};
const offen = w => w.dateien.filter(f => f.weg1 && !f.weg).length + w.foes.filter(e => e.k === 'kopie' && !e.dead && !e.gone).length;
LEVELS.push(
  {
    id: 'tauch', kind: 'Tauchen und bergen', name: 'Abgetaucht', song: 'tauch', theme: 'tauch', par: 120, swim: 1, meer: -560, intro: 'Der Anbieter ist abgetaucht, und die Daten der Einrichtung mit ihm! Hol sie zurück.',
    won: 'Alle Daten geborgen! Wer vor dem Vertrag den Datenexport klärt, muss hinterher nicht tauchen.', quest: (w, st) => st.bag.length < 5 ? `Daten-Container: ${st.bag.length} von 5` : 'Alles geborgen, ab zum Tor!',
    make: () => new Build({})
      .put('signs', 330, 880, { id: 'dive' }).coins(420, 840, 6, 60, -90).quelle(760).put('signs', 900, 0, { id: 'luft' }).qualle(1000, 420).fels(1160, 430).coins(1120, 520, 5, 46, 50).flat(1300)
      .item(120, 0, 'stamm').tier(330, 'kroete', 230, 130).coins(60, 60, 5).decke(620, 560, 130).qualle(800, 200).qualle(920, 480, 110).hill(1000, 60)
      .check(60).quelle(170, 520).letter(420, 620, 'S').strom(520, 760, 620, 300, 210).coins(560, 600, 8, 64).tier(820, 'hai', 330, 240).item(1130, 0, 'doku').fels(1300, 380, 130).flat(1450)
      .cage(120, 0, 'Schnittstellen offenlegen: Dann kommen Stammdaten auch in ein neues Fachverfahren.').decke(330, 300, 140).coins(280, 150, 5).quelle(620, 480).tier(980, 'wal', 560, 420).hill(700, -120).flat(600)
      .check(40).decke(260, 640, 120).fels(480, 520, 130).item(780, 90, 'plan').fels(960, 520, 130).decke(700, 460, 170).qualle(860, 320, 60).coins(500, 610, 5, 40).letter(1180, 780, 'D').quelle(1230, 560).flat(1420)
      .tier(420, 'plesio', 260, 340).item(700, 0, 'abrech').coins(200, 420, 8, 60, 120).cage(900, 0, 'Zugriff für den Notfall: Auch wenn der Anbieter ausfällt, muss die Pflegedoku lesbar bleiben.').strom(1000, 900, 700, 380, -170).hill(1200, 100)
      .check(60).quelle(180, 520).fels(420, 420, 120).decke(420, 640, 120).tier(1000, 'hai', 300, 220).item(1180, 0, 'hilfe').letter(1240, 480, 'S').qualle(1080, 330, 100).coins(620, 200, 7, 60, 100).cage(1390, 0, 'Exit-Strategie: Format, Frist und Kosten der Datenrückgabe gehören in den Vertrag.').quelle(1520, 460).flat(1700)
      .gate(60, 'bag:5').coins(240, 90, 8, 55, 90).flat(900).done(260)
  },
  {
    id: 'cloud', kind: 'Private Cloud oder SaaS?', name: 'Wolkenkunde', song: 'cloud', theme: 'himmel', par: 190, intro: 'Sechs Einrichtungen, sechs Fälle. Private Cloud oder SaaS? Du entscheidest!',
    won: 'Alle gut beraten! Es gibt nicht die eine richtige Wolke. Souverän ist, wer begründet wählt und wieder wechseln kann.', quest: w => `Fälle gelöst: ${w.fragen.filter(q => q.s === 2).length} von ${w.fragen.length}`, star: ['Höchstens 1 Fehlgriff', st => (st.miss || 0) <= 1],
    make: () => new Build({})
      .board(400).coins(540, 55, 4).flat(720).sign(-60, 'frage').frage(440).gate(740, 'fr:0').flat(860)
      .gap(150).plat(-20, 60, 130).gap(210).plat(-30, 120, 130).coins(-190, 170, 7, 48, 30).gap(190).flat(280).check(-60).frage(420).gate(720, 'fr:1').flat(840)
      .spring(60).column(60, 170, 5).plat(150, 330, 180).letter(240, 400, 'S').tier(620, 'drache', 210, 260).cage(960, 0, 'Datenexport: Teste vor dem Vertrag, ob du alles wieder herausbekommst.').flat(1100)
      .gap(170).plat(-10, 40, 120, { dx: 0, dy: 80, per: 3.4 }).gap(240).coins(-220, 200, 5, 48, 30).check(90).frage(460).gate(760, 'fr:2').flat(860)
      .fan(30, 190, 620).column(125, 120, 8, 56).gap(260).step(300).flat(300).lock(240, 90).coins(60, 60, 5).flat(400).check(20).frage(420).gate(720, 'fr:3').flat(820)
      .plat(60, -60, 120, { fall: 1 }).gap(230).plat(0, -110, 120, { fall: 1 }).coins(-180, 30, 7, 50, 20).gap(210).step(-170).cage(170, 0, 'Auftragsverarbeitung: Wer Klientendaten für dich speichert, braucht einen Vertrag mit klaren Regeln.').letter(330, 170, 'D').flat(440).check(-40).frage(420).gate(720, 'fr:4').flat(820)
      .gap(160).plat(-20, 70, 130, { dx: 90, dy: 0, per: 3.6 }).gap(320).coins(-300, 190, 6, 48, 30).tier(480, 'drache', 210, 240).cage(860, 0, 'Betriebskonzept: Wer macht am Sonntag das Update? Auch das ist Souveränität.').flat(1300)
      .check(20).letter(120, 160, 'S').frage(480).gate(780, 'fr:5').flat(860).coins(60, 60, 7).flat(780).done(320)
  },
  {
    id: 'loesch', kind: 'Die richtigen Daten löschen', name: 'Löschkonzept', song: 'loesch', theme: 'archiv', par: 190, intro: 'Das Archiv platzt! Lösch, was weg muss, und bewahre, was gebraucht wird.',
    won: 'Aufgeräumt! Datenschutz heißt nicht, alles zu löschen, sondern das Richtige zur richtigen Zeit.', quest: w => { const n = offen(w); return n ? `Noch zu löschen: ${n}` : 'Alles sauber!'; }, star: ['Nichts Wichtiges gelöscht', st => !st.miss],
    make: () => new Build({})
      .board(400).coins(560, 55, 4).flat(760).sign(40, 'datei').datei(240, 'a', 'bewerbung').datei(400, 'a', 'doku').datei(560, 'a', 'foto').datei(720, 'a', 'rechnung').datei(880, 'a', 'konto').gate(980, 'dat:a').flat(1160)
      .check(-60).gap(150).plat(-10, 60, 120).gap(220).coins(-300, 170, 7, 48, 40).step(80).tier(600, 'yeti', 0, 200).cage(820, 0, 'Datensparsamkeit: Was du nicht erhebst, musst du später nicht löschen.').flat(960)
      .plat(60, 120, 150).plat(260, 235, 160).letter(340, 310, 'S').cookie(300, 140).coins(280, 60, 4).flat(520).step(-80).check(40)
      .sign(130, 'kopie').datei(300, 'b', 'stick').datei(470, 'b', 'hilfe').datei(640, 'b', 'chat').plat(740, 125, 330).datei(800, 'b', 'dienst', 125).datei(980, 'b', 'kurs', 125).datei(900, 'b', 'vertrag').datei(1140, 'b', 'test').gate(1420, 'dat:b').flat(1540)
      .hill(300, 110).coins(-260, 60, 5, 48).cage(120, 0, 'Löschfristen: Am besten stehen sie schon im Verzeichnis, bevor die Akte entsteht.').spike(330, 100).coins(300, 130, 4, 45, 30).tier(760, 'yeti', 0, 230).flat(1080).gap(170).plat(-10, 60, 120, { dx: 0, dy: 60, per: 3 }).gap(170).letter(-160, 250, 'D')
      .step(-110).check(60).datei(260, 'c', 'auskunft').datei(420, 'c', 'alt').plat(500, 125, 160).datei(580, 'c', 'protokoll', 125).datei(640, 'c', 'ki').datei(800, 'c', 'video').datei(960, 'c', 'kasse').plat(1040, 125, 170).datei(1125, 'c', 'liste', 125).datei(1200, 'c', 'foto').letter(840, 190, 'S').gate(1480, 'dat:c').flat(1600)
      .cage(120, 0, 'Recht auf Auskunft: Klientinnen und Klienten dürfen fragen, was du über sie speicherst.').coins(220, 55, 7).flat(860).done(330)
  }
);
// Zusätze für alle Level: [Liste, x, Höhe, Werte]
const ZUSATZ = {
  klick: [['karten', 1720, 130], ['tiere', 12080, 0, { k: 'brachio', r: 200 }], ['plats', 9900, 130, { w: 130 }], ['plats', 10090, 250, { w: 120 }], ['plats', 9880, 370, { w: 120 }], ['plats', 10080, 490, { w: 190 }], ['kuehe', 10175, 490]],
  wolke: [['karten', 2350, 130], ['plats', 7260, 120, { w: 130 }], ['plats', 7450, 240, { w: 120 }], ['plats', 7250, 360, { w: 120 }], ['plats', 7440, 480, { w: 190 }], ['kuehe', 7535, 480]],
  haus: [['karten', 2650, 130], ['tiere', 7830, 0, { k: 'trike', r: 90 }]],
  box: [['karten', 3700, 130], ['tiere', 11500, 0, { k: 'mammut', r: 130 }]],
  skate: [['karten', 4760, 130]],
  flut: [['karten', 430, 2175]],
  flucht: [['karten', 4400, 120]],
  post: [['karten', 6330, 130], ['tiere', 9800, 0, { k: 'stego', r: 120 }]],
  luft: [['karten', 4620, 230]],
  tresor: [['karten', 1960, 130], ['tiere', 9860, 0, { k: 'rex', r: 230 }]],
  tauch: [['karten', 3800, 180], ['kuehe', 5000, 1085, { ring: 1 }]],
  cloud: [['karten', 2230, 130]],
  loesch: [['karten', 3350, 130]]
};
for (const [id, p] of Object.entries(PARTNER)) for (const z of ZUSATZ[p.lv]) if (z[0] === 'karten') z[3] = { id };
Object.assign(Snd.songs, {
  tauch: { bpm: 96, root: 98, ch: [0, -4, 3, -2], bass: '0.....7.....a...', lead: '7...c...a...7...5...3...5.......', kick: 'x.........x.....', hat: '......x.......x.', wave: 'triangle' },
  cloud: { bpm: 122, root: 117, ch: [0, 5, -3, 7], bass: '0..7..c..7..0.4.', lead: '4..7..b..9.7....2..5..9..7.4....', kick: 'x...x...x...x...', hat: '..x...x...x..xx.', wave: 'triangle' },
  loesch: { bpm: 110, root: 104, ch: [0, 3, 5, 0], bass: '0.0...7.0.0..5..', lead: '0.3.5.6.5.3.....0.3.5.a.7.......', kick: 'x.....x.x.......', hat: '....x.x.....x.xx', wave: 'square' }
});
LEVELS.push(
  {
    id: 'suche', kind: 'Suchspiel auf dem Campingplatz', name: 'Wo ist der Wohnwagen?', song: 'camp', theme: 'platz', par: 90, walk: 1, intro: 'Der Wohnwagen mit dem eigenen Server ist gut getarnt. Folge dem Funksignal!',
    won: 'Gefunden! Der eigene Server steht im Wohnwagen. Wer weiß, wo die Daten liegen, muss niemanden danach fragen.', quest: (w, st) => st.funk || 'Signal: sucht …', star: ['Höchstens 3 falsche Büsche', st => (st.miss || 0) <= 3],
    make: () => {
      const b = new Build({}), at = (l, x, y, m) => b.o[l].push({ x: x * 2, h: 0, y0: y * 2 + PLATZ_Y, ...m }), R = rng(12), O = [[83, 678], [77, 951], [1468, 92], [994, 182], [1206, 90], [245, 418], [1225, 554], [627, 226], [985, 560], [1265, 770], [1019, 820], [545, 486], [1465, 512]], ziel = 1 + Math.random() * (O.length - 1) | 0;
      b.x = 3072; b.close(); b.w = 3072; b.goal = 99999; b.o.signs.push({ x: 760, h: 0, y0: 1900 + PLATZ_Y, id: 'walk' }); O.forEach(([x, y], i) => at('buesche', x, y, { ziel: i === ziel }));
      at('letters', 432, 470, { ch: 'S' }); at('letters', 933, 725, { ch: 'D' }); at('letters', 1252, 256, { ch: 'S' }); at('cages', 238, 330, { txt: 'Funknetz für alle: Freies WLAN gehört auch in Wohnheime und Treffpunkte.' }); at('cages', 1300, 985, { txt: 'Eigener Server: Klein anfangen, sauber dokumentieren, Vertretung regeln.' });
      for (const [x, y] of [[660, 503], [564, 775], [1079, 450], [273, 806], [909, 160], [1210, 236]]) at('foes', x, y, { k: 'cookie', r: 200 });
      for (let i = 0; i < 400 && b.o.coins.length < 70; i++) { const x = 60 + R() * 2900, y = PLATZ_Y + 90 + R() * 1880; for (let j = 0; j < 5; j++) if (frei(x + j * 46, y + 20, 26)) b.o.coins.push({ x: x + j * 46, h: 0, y0: y, b: j % 2 }); }
      return b;
    }
  },
  {
    id: 'heim', kind: 'Altsysteme zähmen', name: 'Ein Heim für Dinos', song: 'haus', theme: 'heim', par: 150, heim: 1, intro: 'Fünf Altsysteme sind ausgebüxt. Zähme sie und bring sie ins Tierheim!',
    won: 'Alle haben ein Zuhause! Alte Software braucht Pflege, bis der Umstieg klappt. Wegwerfen kann jeder.', quest: w => { const n = w.tiere.filter(e => e.tame).length; return n < w.tiere.length ? `Gezähmt: ${n} von ${w.tiere.length}` : 'Ab ins Tierheim!'; },
    make: () => new Build({})
      .board(380).coins(500, 55, 5).flat(700).sign(60, 'zahm').tier(620, 'brachio', 0, 260).coins(100, 60, 6).flat(1100)
      .hill(240, 70).cage(140, 0, 'Pflegevertrag: Klär, wie lange der Hersteller noch Sicherheitsupdates liefert.').flat(320).gap(160).plat(-10, 50, 110).gap(200).check(60).tier(620, 'trike', 0, 280).letter(260, 170, 'S').flat(1100)
      .step(80).coins(60, 60, 5).cookie(220, 90).flat(440).step(80).plat(120, 130, 150).plat(330, 250, 170).cage(415, 250, 'Datenumzug: Erst eine Probe mit wenigen Akten, dann der Rest.').coins(140, 180, 3).tier(760, 'mammut', 0, 260).flat(1160)
      .hill(300, -160).check(60).spike(240, 100).coins(210, 130, 4, 45, 30).tier(820, 'stego', 0, 260).letter(460, 170, 'D').flat(1180).gap(150).plat(0, 60, 120).gap(210).coins(-240, 160, 5, 48, 30)
      .check(60).tier(620, 'rex', 0, 280).letter(880, 170, 'S').cage(1010, 0, 'Abschied planen: Auch das älteste Fachverfahren braucht ein Datum für den Ruhestand.').flat(1100).gate(40, 'zahm').coins(200, 60, 8, 60).flat(1500).done(420)
  }
);
SIGNS.walk = ['Pfeiltasten: in alle Richtungen laufen. X: Tarnbusch aufschlagen', 'Joystick: in alle Richtungen laufen. Schlag: Tarnbusch'];
SIGNS.zahm = ['Ausweichen, wenn es losstürmt. Dann dreimal zuschlagen: gezähmt!', 'Ausweichen, wenn es losstürmt. Dann dreimal zuschlagen: gezähmt!'];
{ const O = ['klick', 'camp', 'wolke', 'haus', 'suche', 'tauch', 'box', 'skate', 'loesch', 'flut', 'heim', 'flucht', 'cloud', 'post', 'luft', 'tresor', 'fax', 'krake']; LEVELS.sort((a, b) => O.indexOf(a.id) - O.indexOf(b.id)); }
