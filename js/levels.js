// Level-Baukasten. Höhen (h) sind Pixel ÜBER dem Boden. Sprunghöhe von Dave: ca. 150, Sprungweite: ca. 280 (mit Gleiten deutlich mehr).
class Build {
  constructor(o) { Object.assign(this, o); this.x = 0; this.y = 560; this.segs = []; this.cur = null; this.o = { coins: [], foes: [], plats: [], blocks: [], springs: [], spikes: [], cages: [], letters: [], checks: [], signs: [], fans: [], keys: [], items: [], people: [], switches: [], buttons: [], lasers: [], boards: [], ramps: [], bars: [], rooms: [], karten: [], kuehe: [], tiere: [], vents: [], strom: [], fragen: [], dateien: [], buesche: [] }; }
  open() { if (!this.cur) { this.cur = { x0: this.x, p: [[this.x, this.y]] }; this.segs.push(this.cur); } }
  close() { if (this.cur) { this.cur.x1 = this.x; this.cur = null; } }
  flat(w) { return this.hill(w, 0); }
  hill(w, up) { this.open(); this.x += w; this.y -= up; this.cur.p.push([this.x, this.y]); return this; }
  gap(w) { this.close(); this.x += w; return this; }
  step(up) { this.close(); this.y -= up; return this; }
  coins(dx, h, n = 5, gap = 44, arc = 0) { for (let i = 0; i < n; i++) this.o.coins.push({ x: this.x + dx + i * gap, h: h + arc * Math.sin(i / Math.max(1, n - 1) * Math.PI), y0: this.y, b: i % 2 }); return this; }
  column(dx, h, n, gap = 50) { for (let i = 0; i < n; i++) this.o.coins.push({ x: this.x + dx, h: h + i * gap, y0: this.y, b: i % 2 }); return this; }
  put(list, dx, h, more) { this.o[list].push({ x: this.x + dx, h, y0: this.y, ...more }); return this; }
  cookie(dx, r = 130) { return this.put('foes', dx, 0, { k: 'cookie', r }); }
  spam(dx, r = 100) { return this.put('foes', dx, 0, { k: 'spam', r }); }
  drone(dx, h = 90, r = 90) { return this.put('foes', dx, h, { k: 'drone', r }); }
  lock(dx, r = 110) { return this.put('foes', dx, 0, { k: 'lock', r }); }
  cage(dx, h, txt) { return this.put('cages', dx, h, { txt }); }
  letter(dx, h, ch) { return this.put('letters', dx, h, { ch }); }
  check(dx) { return this.put('checks', dx, 0); }
  sign(dx, id) { return this.put('signs', dx, 0, { id }); }
  spring(dx) { return this.put('springs', dx, 0); }
  spike(dx, w) { return this.put('spikes', dx, 0, { w }); }
  fan(dx, w, top) { return this.put('fans', dx, 0, { w, top }); }
  plat(dx, h, w, more = {}) { this.o.plats.push({ x: this.x + dx, y: this.y - h, w, ...more }); return this; }
  block(dx, h, w, hh, k = 'solid') { this.o.blocks.push({ x: this.x + dx, y: this.y - h, w, h: hh, k }); return this; }
  board(dx) { return this.put('boards', dx, 0); }
  key(dx, h) { return this.put('keys', dx, h); }
  item(dx, h, kind) { return this.put('items', dx, h, { kind }); }
  person(dx, h, who, dir = -1) { return this.put('people', dx, h, { who, dir, ...PEOPLE[who] }); }
  lever(dx, h = 0) { return this.put('switches', dx, h); }
  button(dx, id, time = 5, h = 0) { return this.put('buttons', dx, h, { id, time, t: 0 }); }
  laser(dx, h, len, per = 2.4, off = 0) { return this.put('lasers', dx, h, { len, per, off }); }
  jet(dx, h, r = 0) { return this.put('foes', dx, h, { k: 'jet', r }); }
  ramp(dx) { return this.put('ramps', dx, 0); }
  bar(dx, w = 90) { return this.put('bars', dx, 56, { w }); }
  room(dx, w, n, sp) { return this.put('rooms', dx, 0, { w, n, sp }); }
  gate(dx, need, w = 64) { this.o.blocks.push({ x: this.x + dx, y: this.y - 1400, w, h: 1400, k: 'gate', need }); return this; }
  goalAt(x, h) { this.gx = x; this.gh = h; return this; }
  done(endDx) { this.goal = this.x - endDx; this.close(); this.w = this.x; return this; }
}
const SIGNS = {
  run: ['Pfeiltasten oder A und D: laufen', 'Daumen links auflegen und zur Seite ziehen: laufen'],
  help: ['Menschen brauchen Hilfe! Finde, was sie sich wünschen', 'Menschen brauchen Hilfe! Finde, was sie sich wünschen'],
  key: ['Hol den Schlüssel, dann öffnet sich das Tor', 'Hol den Schlüssel, dann öffnet sich das Tor'],
  lever: ['X auf den Hebel: Blau und Orange tauschen', 'Schlag auf den Hebel: Blau und Orange tauschen'],
  twin: ['Zwei Faktoren! Beide Knöpfe drücken, bevor die Uhr abläuft', 'Zwei Faktoren! Beide Knöpfe drücken, bevor die Uhr abläuft'],
  laser: ['Überwachungs-Laser: warte, bis sie aus sind', 'Überwachungs-Laser: warte, bis sie aus sind'],
  skate: ['Dave rollt von allein! Leertaste springen, in der Luft nochmal: Trick', 'Dave rollt von allein! Rechts auf Sprung, in der Luft nochmal: Trick'],
  duck: ['Pfeil runter halten: unter Bannern ducken', 'Joystick runter halten: unter Bannern ducken'],
  mail: ['Schlag Phishing-Mails weg. Echte Mails lässt du durch!', 'Schlag Phishing-Mails weg. Echte Mails lässt du durch!'],
  fly: ['Leertaste halten: steigen. Loslassen: sinken. X halten: schießen', 'Hoch halten: steigen. Loslassen: sinken. Schuss halten: schießen'],
  flood: ['Die Datenflut steigt. Schnell nach oben!', 'Die Datenflut steigt. Schnell nach oben!'],
  jump: ['Leertaste: springen. Länger halten = höher', 'Sprung oder Joystick hoch. Länger halten = höher'],
  hit: ['X oder J: Zuschlagen. Tracking-Cookies zerbröseln!', 'Schlag, rechts: Zuschlagen. Cookies zerbröseln!'],
  glide: ['In der Luft nochmal Leertaste halten: Fallschirm auf', 'In der Luft nochmal drücken und halten: Fallschirm auf'],
  wall: ['An die Wand springen und wieder Leertaste: Wandsprung', 'An die Wand springen und wieder Sprung: Wandsprung'],
  pound: ['In der Luft Pfeil runter: Stampfer knackt Kisten', 'In der Luft Joystick runter: Stampfer knackt Kisten'],
  cage: ['Käfig aufschlagen und Open-Source-Pinguine befreien', 'Käfig aufschlagen und Open-Source-Pinguine befreien'],
  lock: ['Vendor-Locks haben Stacheln: nur schlagen, nie draufspringen', 'Vendor-Locks haben Stacheln: nur schlagen, nie draufspringen'],
  fan: ['Im Aufwind den Fallschirm öffnen', 'Im Aufwind den Fallschirm öffnen'],
  flee: ['Die Datenkrake kommt. Lauf nach rechts!', 'Die Datenkrake kommt. Lauf nach rechts!']
};
const PEOPLE = {
  erna: { want: 'tablet', name: 'Oma Erna', ask: 'Ich möchte per Video mit meinen Enkeln reden. Hast du ein Tablet?', thanks: 'Oma Erna: „Digitale Teilhabe kennt kein Alter!“' },
  jonas: { want: 'router', name: 'Jonas', ask: 'Hier gibt es kein WLAN. Bringst du mir einen Router?', thanks: 'Jonas: „Internet ist kein Luxus, sondern Teilhabe.“' },
  nowak: { want: 'safe', name: 'Herr Nowak', ask: 'Meine Passwörter kleben am Monitor. Gibt es da was Besseres?', thanks: 'Herr Nowak: „Ein Passwort-Safe! Nie wieder Zettel.“' },
  demir: { want: 'akte', name: 'Frau Demir', ask: 'Die Akte einer Klientin fehlt. Sie gehört in sichere Hände!', thanks: 'Frau Demir: „Sozialdaten sind besonders schützenswert.“' }
};
const MAILS = [
  [1, 'chef@verband-intern.example', 'Dringend! Kauf Gutscheinkarten', 'Der Chef bittet nie per Mail um Gutscheinkarten.'],
  [1, 'paket@zoll-gebuehr.example', '1,99 € zahlen, sonst Rückversand', 'Kleine Gebühr, großer Druck: typisch Phishing.'],
  [1, 'it-hilfe@passwort-neu.example', 'Passwort hier bestätigen', 'Die IT fragt nie nach deinem Passwort.'],
  [1, 'pflegekasse@bonus-jetzt.example', 'Bonus für Heime! Klick jetzt', 'Geschenke per Link gibt es nicht. Ruf im Zweifel selbst an.'],
  [1, 'buero@rechnung-24.example', 'Mahnung: Rechnung.exe', 'Eine Rechnung ist nie ein Programm (.exe).'],
  [1, 'kollege@freemail.example', 'Neue IBAN fürs Gehalt, eilt!', 'Neue Bankdaten immer per Telefon prüfen.'],
  [1, 'support@konto-sperre.example', 'Konto wird in 1 Std. gesperrt', 'Künstlicher Zeitdruck ist ein Warnsignal.'],
  [0, 'Teamleitung (Intranet)', 'Dienstplan KW 12 ist online'],
  [0, 'Oma Erna', 'Danke für deine Hilfe mit dem Tablet'],
  [0, 'Frau Demir', 'Teamsitzung am Dienstag, 10 Uhr'],
  [0, 'Fortbildung', 'Dein Platz im Kurs Datenschutz in der Pflege'],
  [0, 'Wohngruppe 3', 'Übergabe vom Nachtdienst: alles ruhig'],
  [0, 'Jonas', 'Das WLAN läuft, danke!'],
  [0, 'Hausmeisterei', 'Aufzug ist wieder in Betrieb']
];
const HALLU = ['2 + 2 = 5', 'Pflegegrad 9 bewilligt', 'Frau Huber ist 214', 'Der Dienstplan ist leer', 'Ich irre mich nie', 'Goethe erfand das Fax', 'Schafe legen Eier'];
const LEVELS = [
  {
    id: 'klick', kind: 'Laufen, springen, gleiten', name: 'Klickwiese', par: 100, song: 'wald', theme: 'wald', intro: 'Überall Tracking-Cookies auf der Seite der Beratungsstelle! Dave räumt auf.',
    won: 'Die Wiese ist sauber. Wer Hilfe sucht, soll dabei nicht ausspioniert werden.',
    make: () => new Build({})
      .board(620).sign(330, 'run').coins(470, 55, 5).flat(820)
      .hill(260, 60).sign(40, 'jump').coins(170, 110, 6, 48, 60).flat(230).gap(170)
      .flat(180).sign(20, 'hit').cookie(330).coins(200, 55, 6).flat(560)
      .step(90).coins(60, 60, 4).flat(260).step(90).cookie(200, 90).flat(360).hill(320, -120)
      .plat(120, 120, 150).plat(330, 225, 150).coins(140, 170, 3, 50).coins(350, 275, 3, 50).letter(620, 330, 'S').plat(540, 260, 170).coins(130, 50, 8, 60).cookie(400, 180).flat(860)
      .check(60).sign(200, 'cage').cage(420, 0, 'Open Source: Viele Träger können gemeinsam entwickeln, statt alles einzeln zu kaufen.').flat(620)
      .hill(200, 70).sign(60, 'glide').flat(200).coins(40, 90, 8, 52, 70).gap(430)
      .flat(260).spam(200, 40).flat(220).hill(240, -80).spring(160).column(160, 150, 5).plat(270, 330, 260).coins(290, 380, 5).cage(470, 330, 'Offene Standards: So passen Klientendaten auch in das nächste Fachverfahren.').coins(330, 55, 5).cookie(500, 140).flat(760)
      .gap(150).plat(30, 60, 90).flat(130).gap(170).coins(-150, 110, 4, 45, 40).flat(300).check(-180)
      .sign(60, 'wall').block(260, 520, 90, 390).column(425, 90, 7, 52).flat(500)
      .step(400).letter(130, 60, 'D').flat(420).drone(140, 100).hill(400, -100).drone(260, 100).coins(60, 60, 6).flat(420)
      .step(-140).spike(180, 120).coins(150, 120, 5, 45, 50).flat(480).cookie(200).cookie(420, 80).flat(560)
      .sign(60, 'pound').block(300, 110, 110, 110, 'crate').block(410, 110, 110, 110, 'crate').coins(320, 165, 5).block(300, 330, 220, 50).cage(405, 330, 'Datenhoheit: Die Einrichtung bestimmt, wer die Daten ihrer Klienten sieht.').plat(130, 130, 110).plat(150, 250, 90).flat(700)
      .hill(260, 80).gap(220).coins(-200, 110, 4, 45, 40).plat(-10, 110, 110, { dx: 0, dy: 60, per: 3 }).letter(45, 260, 'S').gap(110)
      .flat(300).coins(20, 55, 6).cookie(200, 90).flat(700).done(360)
  },
  {
    id: 'wolke', kind: 'Plattformen und Aufwind', name: 'Wolkenkäfig', par: 120, song: 'wolke', theme: 'wolke', intro: 'Alle Daten des Trägers liegen in einer fremden Wolke, und der Ausgang ist abgeschlossen.',
    won: 'Ausgang gefunden. Eine Cloud hilft nur, wenn der Träger sie auch wieder verlassen kann.',
    make: () => new Build({})
      .coins(300, 55, 5).flat(560).sign(60, 'lock').lock(380, 110).coins(220, 60, 6).flat(600)
      .gap(120).plat(0, 40, 130).gap(180).coins(-120, 110, 3, 40).plat(0, 100, 130, { dx: 90, dy: 0, per: 3.4 }).gap(320).plat(-20, 60, 120).gap(170)
      .step(60).drone(230, 90).coins(80, 60, 6).flat(520)
      .sign(40, 'fan').flat(200).fan(20, 180, 620).column(110, 120, 8, 58).gap(240).step(400)
      .letter(120, 60, 'S').flat(300).lock(180, 90).flat(380).check(-60)
      .gap(140).plat(0, 0, 110, { fall: 1 }).gap(190).plat(0, 40, 110, { fall: 1 }).gap(190).plat(0, 80, 110, { fall: 1 }).coins(-330, 130, 9, 48).gap(190)
      .step(-40).flat(260).cage(140, 0, 'Exit-Strategie: Plane den Wechsel des Fachverfahrens, bevor du ihn brauchst.').flat(330)
      .hill(300, -140).spike(130, 100).spike(430, 100).coins(110, 130, 4, 42, 30).coins(410, 130, 4, 42, 30).drone(300, 150, 60).flat(680)
      .check(40).block(260, 560, 90, 430).column(425, 90, 8, 52).flat(500)
      .step(440).coins(60, 55, 5).flat(330).gap(450).coins(-420, 60, 9, 46).letter(-225, -110, 'D').plat(-290, -190, 150)
      .flat(300).spam(180, 90).flat(300).spam(120, 90).flat(300)
      .step(-160).block(130, 110, 100, 110, 'crate').block(230, 110, 100, 110, 'crate').block(230, 220, 100, 110, 'crate').cage(430, 0, 'Verschlüsselung: Der Schlüssel zu den Klientendaten bleibt beim Träger.').lock(640, 70).flat(820)
      .gap(150).plat(-20, 110, 120, { dx: 0, dy: 90, per: 3.6 }).gap(230).plat(-30, 220, 120, { dx: 0, dy: 90, per: 3.6 }).coins(0, 380, 3, 34).gap(250)
      .step(260).check(80).lock(330, 100).drone(420, 170).coins(130, 60, 7).flat(640)
      .hill(300, -100).spring(200).column(200, 170, 5).plat(300, 330, 170).plat(520, 400, 170).letter(605, 470, 'S').cage(700, 0, 'Interoperabilität: Pflege, Abrechnung und Dienstplan sprechen miteinander.').flat(900)
      .gap(200).coins(-180, 110, 4, 45, 40).flat(740).done(360)
  },
  {
    id: 'box', kind: 'Im Dunkeln', name: 'Blackbox', par: 120, song: 'box', theme: 'box', dark: 1, intro: 'Eine Software sortiert Hilfeanträge, und niemand weiß, wie. Folge den leuchtenden Bits!',
    won: 'Licht an! Wenn Software über Hilfe mitentscheidet, muss man sie prüfen können.',
    make: () => new Build({})
      .coins(300, 55, 6).flat(640).step(80).coins(60, 60, 4).cookie(260, 80).flat(420).step(-150).flat(200).spike(40, 100).coins(20, 130, 4, 45, 30).flat(360)
      .gap(150).plat(-10, 50, 110).gap(230).plat(-10, 110, 110, { fall: 1 }).coins(-200, 150, 5, 45, 30).gap(230)
      .flat(220).cage(140, 0, 'Transparenz: Klienten dürfen wissen, warum ein Programm etwas vorschlägt.').drone(230, 100, 60).flat(420).check(-60)
      .block(240, 600, 90, 480).column(405, 90, 9, 52).flat(480).step(470).letter(120, 60, 'S').flat(300).lock(160, 90).flat(340)
      .hill(320, -120).coins(-300, 60, 6, 50).fan(20, 200, 560).column(120, 120, 8, 54).gap(260).step(330).flat(260).cookie(200, 90).flat(380)
      .gap(160).plat(-30, 60, 120, { dx: 100, dy: 0, per: 3.2 }).gap(300).plat(-60, 120, 120, { dx: 0, dy: 80, per: 3 }).coins(-260, 220, 7, 46, 30).gap(200)
      .step(40).check(80).spam(330, 70).flat(520).hill(360, -160).spike(120, 90).spike(380, 90).coins(90, 130, 4, 45, 30).coins(350, 130, 4, 45, 30).flat(620)
      .letter(110, -90, 'D').plat(40, -160, 150).gap(420).flat(240)
      .block(80, 110, 100, 110, 'crate').block(180, 110, 100, 110, 'crate').block(180, 220, 100, 110, 'crate').cage(400, 0, 'Prüfbarkeit: Vier Augen sehen mehr als eine Werbebroschüre.').lock(620, 60).flat(780)
      .step(100).flat(220).step(100).drone(120, 90, 70).flat(320).coins(20, 100, 9, 48, 60).gap(450).flat(300).check(-180)
      .spring(140).column(140, 170, 5).plat(230, 340, 200).cage(330, 340, 'Quellcode: Bei Software für Menschen gehört das Rezept auf den Tisch.').plat(470, 440, 130).letter(535, 520, 'S').cookie(420, 120).flat(760)
      .hill(260, 60).gap(180).coins(-170, 110, 4, 45, 40).flat(760).done(360)
  },
  {
    id: 'flucht', kind: 'Verfolgungsjagd', name: 'Kabelflucht', par: 70, song: 'flucht', theme: 'kabel', chase: 1, intro: 'Die Datenkrake will die Klientenakten. Nicht stehen bleiben!',
    won: 'Entwischt! Mit eigenen Backups läuft der Pflegedienst auch nach einem Angriff weiter.',
    make: () => new Build({})
      .sign(260, 'flee').flat(700).coins(0, 55, 8, 55).flat(500).gap(150).coins(-140, 120, 4, 45, 40)
      .flat(420).coins(120, 55, 5).step(80).flat(380).step(80).cookie(260, 60).flat(420).gap(190).coins(-190, 120, 5, 45, 40)
      .flat(300).hill(420, -160).coins(-380, 60, 7, 55).flat(260).spike(120, 90).coins(90, 130, 4, 45, 30).flat(480)
      .check(20).letter(300, 160, 'S').flat(520).gap(130).plat(0, 30, 130).gap(260).plat(0, 60, 130).gap(260).coins(-370, 140, 8, 48).flat(200)
      .cage(240, 0, 'Backups: Drei Kopien, zwei Medien, eine an einem anderen Ort.').flat(560)
      .spring(120).column(120, 160, 4).coins(250, 330, 5).flat(300).step(260).flat(460).drone(160, 60, 40).flat(420).gap(420).coins(-400, 90, 8, 48, 40)
      .flat(420).check(-300).block(180, 100, 80, 100, 'crate').block(460, 100, 80, 100, 'crate').coins(190, 150, 3, 30).flat(760)
      .hill(380, -140).coins(-330, 60, 6, 55).letter(180, 150, 'D').spike(140, 90).flat(420).spike(110, 90).coins(80, 130, 4, 45, 30).flat(420)
      .gap(120).plat(0, 0, 120, { fall: 1 }).gap(200).plat(0, 30, 120, { fall: 1 }).gap(200).plat(0, 60, 120, { fall: 1 }).coins(-390, 110, 10, 50).gap(200)
      .step(40).flat(300).check(-150).cage(260, 0, 'Verbund: Viele kleine Träger sind gemeinsam stärker als allein.').cookie(420, 60).flat(620)
      .step(90).flat(260).step(90).flat(260).step(90).flat(300).gap(460).coins(-440, 60, 9, 48, 40).letter(-230, 180, 'S')
      .flat(400).spam(200, 60).coins(60, 55, 6).flat(500).gap(170).flat(240).gap(170).coins(-420, 130, 9, 50).flat(260)
      .cage(160, 0, 'Notfallplan: Weiß jede Schicht, was ohne Computer zu tun ist?').flat(900).done(340)
  },
  {
    id: 'krake', kind: 'Großes Finale', name: 'Die Datenkrake', par: 75, song: 'boss', theme: 'krake', boss: 'krake', intro: 'Schlag auf die Fangarme, wenn sie feststecken. Wirf ihr die AGB zurück!',
    won: 'Die Krake ist besiegt, die Klientendaten sind frei. Digital souverän heißt: Soziale Einrichtungen haben die Wahl.',
    make: () => new Build({}).block(-60, 1200, 70, 1200).flat(1500).block(-10, 1200, 70, 1200).flat(60).done(-9999)
  }
];
// ---------- Neue Level mit eigenen Aufgaben ----------
const MORE = [
  {
    id: 'haus', kind: 'Menschen helfen', name: 'Hausbesuch', song: 'haus', theme: 'haus', par: 170, intro: 'Vier Menschen im Viertel brauchen Hilfe. Bring ihnen, was fehlt!',
    won: 'Alle versorgt! Digitalisierung hilft nur, wenn sie bei den Menschen ankommt.', quest: (w, st) => `Geholfen: ${w.people.filter(p => p.done).length} von ${w.people.length}`,
    make: () => new Build({})
      .sign(250, 'help').board(480).person(800, 0, 'erna').coins(880, 55, 4).flat(1100)
      .plat(60, 120, 170).plat(290, 235, 200).item(390, 235, 'tablet').plat(560, 130, 150).coins(300, 290, 4).coins(560, 180, 3).cookie(420, 160).flat(820)
      .hill(200, 60).check(40).plat(150, 110, 150).plat(360, 220, 300).person(560, 220, 'jonas').coins(370, 275, 3).spam(420, 120).cage(700, 0, 'Barrierefreiheit: Gute Software können alle bedienen.').flat(820)
      .gap(170).coins(-160, 110, 4, 45, 40).flat(300).lock(160, 80).flat(320).item(-60, 0, 'router').letter(-60, 170, 'S').step(100).cookie(200, 90).flat(420)
      .spring(140).column(140, 170, 4).plat(230, 330, 220).item(340, 330, 'akte').drone(480, 330, 80).plat(560, 400, 160).letter(640, 470, 'D').person(620, 0, 'nowak').flat(860)
      .hill(260, -160).check(60).spike(200, 100).coins(170, 130, 4, 45, 30).cookie(470, 100).flat(640)
      .gap(150).plat(-20, 70, 120).gap(240).plat(-30, 130, 120).coins(-250, 130, 4, 50, 40).gap(200)
      .step(40).plat(160, 120, 140).plat(360, 230, 130).plat(150, 340, 140).item(220, 340, 'safe').coins(170, 170, 3).drone(330, 330, 90).cage(520, 0, 'Teilhabe: Niemand darf offline zurückbleiben.').flat(760)
      .person(240, 0, 'demir').coins(300, 55, 6).spam(520, 60).flat(700).letter(-60, 160, 'S').gate(40, 'quest').flat(760).done(330)
  },
  {
    id: 'camp', kind: 'Monster in den Wohnwagen sperren', name: 'Das LLM-Monster', song: 'camp', theme: 'camp', par: 150, boss: 'llm', intro: 'Ein LLM-Monster frisst Pflegeberichte! Sperr es in Daves Wohnwagen.',
    won: 'Eingesperrt! Jetzt läuft die KI lokal beim Träger, und die Pflegeberichte bleiben im Haus.',
    stars: st => [['Monster eingesperrt', true], ['4 Halluzinationen platzen lassen', (st.pops || 0) >= 4], ['Ohne Absturz', !st.deaths], ['Die Tür nie losgelassen', !st.slips]],
    make: () => { const b = new Build({}).board(330).flat(2100); b.x = 0; b.plat(250, 120, 160).plat(480, 235, 160).plat(760, 120, 150).plat(980, 235, 150).plat(1190, 120, 100).plat(1310, 195, 130).plat(1520, 252, 400); b.x = 2100; return b.done(-9999); }
  },
  {
    id: 'flut', kind: 'Klettern vor der Flut', name: 'Datenflut', song: 'flut', theme: 'flut', par: 110, tall: 1, flood: 46, intro: 'Der Speicher des Trägers läuft über! Klettere, bevor dich die Datenflut erwischt.',
    won: 'Oben angekommen! Wer nur speichert, was die Arbeit braucht, geht nicht darin unter.', quest: (w, st, P) => `Höhe: ${Math.max(0, Math.round((560 - P.y) / 37.4))} von 100 m`,
    make: () => {
      const b = new Build({}).sign(260, 'flood').flat(1400); b.x = 0; b.o.blocks.push({ x: -1100, y: -4300, w: 1200, h: 5300, k: 'solid' }, { x: 1300, y: -4300, w: 1200, h: 5300, k: 'solid' });
      const P = (x, h, w, o) => b.plat(x, h, w, o), C = (x, h, n = 3) => b.coins(x, h + 50, n);
      P(330, 115, 200); C(370, 115); P(640, 225, 190); C(680, 225); P(940, 335, 200); C(980, 335); P(640, 445, 160); P(330, 555, 200); C(360, 555); P(600, 665, 140, { dx: 110, dy: 0, per: 3.4 }); P(960, 775, 260); C(980, 775); b.put('springs', 1130, 775);
      P(560, 1100, 420); b.put('checks', 620, 1100); C(700, 1100, 4); b.lever(900, 1100); b.put('signs', 760, 1100, { id: 'lever' });
      P(330, 1210, 170, { c: 1 }); P(160, 1320, 150, { c: 1 }); C(180, 1320, 2); P(330, 1430, 300); b.lever(560, 1430); C(350, 1430); b.letter(150, 1560, 'S'); P(110, 1500, 90);
      P(720, 1540, 160, { c: 0 }); P(960, 1650, 170, { c: 0 }); C(980, 1650); P(1000, 1760, 260); b.lever(1210, 1760); b.drone(860, 1780, 60);
      P(760, 1870, 160, { c: 1 }); P(500, 1980, 170, { c: 1 }); P(140, 2090, 640); b.put('checks', 230, 2090); C(290, 2090, 4); b.cage(700, 2090, 'Datensparsamkeit: Was du nicht speicherst, kann niemand klauen.');
      b.put('fans', 450, 2090, { w: 170, top: 560 }); b.column(535, 2200, 9, 52); P(720, 2620, 220); C(740, 2620); P(1010, 2730, 190); b.letter(1190, 2860, 'D'); P(730, 2840, 130, { fall: 1 }); P(470, 2950, 130, { fall: 1 }); P(170, 3050, 230); b.put('checks', 240, 3050); C(280, 3050, 2);
      P(480, 3160, 140, { dx: 0, dy: 40, per: 3 }); P(740, 3270, 180); b.cage(830, 3270, 'Löschkonzept: Auch Klientenakten haben ein Verfallsdatum.'); P(1030, 3380, 230); b.put('springs', 1150, 3380); C(1040, 3380, 2); b.letter(1240, 3620, 'S'); P(420, 3740, 640); C(480, 3740, 6);
      b.goalAt(820, 3740); b.x = 1400; return b.done(-9999);
    }
  },
  {
    id: 'skate', kind: 'Tricks auf dem Board', name: 'Skate-Meile', song: 'skate', theme: 'skate', par: 62, skate: 1, intro: 'Rauf aufs Board! Zeig ein paar Tricks auf dem Weg zum eigenen Server.',
    won: 'Stark gefahren! Wer selbst lenkt, bestimmt auch die Richtung seiner IT.', quest: (w, st) => `Tricks: ${st.tricks || 0}`, star: ['Mindestens 12 Tricks', st => (st.tricks || 0) >= 12],
    make: () => new Build({})
      .sign(330, 'skate').board(640).flat(900).coins(100, 55, 6).ramp(520).coins(600, 190, 5, 60, 60).flat(1240).gap(190).coins(-180, 120, 4, 50, 40)
      .flat(500).block(300, 100, 90, 100, 'crate').coins(420, 55, 5).flat(500).sign(40, 'duck').bar(420).coins(400, 30, 4).flat(700)
      .hill(400, 120).plat(100, 90, 460, { rail: 1 }).coins(120, 130, 8, 52).flat(700).gap(230).flat(400).spike(200, 90).coins(170, 140, 4, 45, 30).flat(620)
      .check(40).ramp(420).flat(444).gap(430).coins(-400, 190, 7, 55, 60).step(-60).flat(700).cookie(200, 60).cookie(420, 60).flat(700).letter(-300, 170, 'S')
      .hill(500, -60).bar(200).bar(560).coins(180, 30, 4).coins(540, 30, 4).flat(900).gap(200).plat(0, 40, 380, { rail: 1 }).coins(20, 90, 7, 52).gap(560).flat(500)
      .check(20).block(300, 100, 90, 100, 'crate').spike(620, 90).coins(590, 140, 4, 45, 30).flat(900).ramp(200).coins(270, 200, 6, 55, 70).drone(520, 190, 50).letter(470, 330, 'D').flat(1160)
      .gap(220).flat(320).gap(220).coins(-740, 130, 12, 62, 30).flat(600).step(70).flat(500).step(70).spam(300, 50).flat(600).plat(0, 60, 420, { rail: 1 }).gap(480).coins(-440, 110, 7, 55)
      .check(120).flat(500).bar(120).spike(420, 90).bar(760).coins(740, 30, 4).coins(390, 140, 4, 45, 30).flat(1100).ramp(300).flat(324).gap(440).coins(-420, 200, 7, 55, 60).step(-80).letter(180, 170, 'S').flat(800).cookie(120, 60).coins(200, 55, 8).flat(900).done(360)
  },
  {
    id: 'post', kind: 'Phishing erkennen', name: 'Posteingang', song: 'post', theme: 'post', par: 170, intro: 'Phishing-Alarm im Pflegedienst! Nur echte Mails dürfen in den Briefkasten.',
    won: 'Postfach sauber! Kurz prüfen, dann klicken: Das ist die beste Firewall.', quest: (w, st) => { const r = w.rooms.find(r => r.s === 1); return r ? `Richtig sortiert: ${r.k} von ${r.n}` : `Briefkästen gesichert: ${w.rooms.filter(r => r.s === 2).length} von ${w.rooms.length}`; }, star: ['Höchstens 2 Mails falsch sortiert', st => (st.miss || 0) <= 2],
    make: () => new Build({})
      .board(420).coins(500, 55, 5).flat(760).step(70).spam(220, 90).coins(60, 60, 4).flat(420).sign(-90, 'mail').room(60, 960, 5, 135).flat(1220)
      .check(-70).gap(160).flat(200).plat(-40, 130, 120).gap(180).plat(20, 60, 120).coins(-340, 180, 9, 46).gap(200).spam(200, 90).cookie(420, 60).letter(300, 170, 'S').flat(620)
      .step(110).flat(260).step(110).drone(200, 100, 80).cage(330, 0, 'Absender prüfen: Der Name ist schnell gefälscht, die Adresse verrät mehr.').flat(520).hill(320, -150).coins(-300, 60, 6, 48)
      .room(80, 1000, 7, 165).flat(1180).check(60).spring(300).column(300, 170, 4).plat(390, 340, 260).coins(410, 390, 4).letter(600, 410, 'D').spike(420, 110).flat(760)
      .gap(150).plat(0, 60, 110, { fall: 1 }).gap(200).plat(0, 100, 110, { fall: 1 }).coins(-220, 160, 6, 48).gap(200).lock(260, 90).spam(520, 70).flat(700)
      .step(90).check(60).cage(150, 0, 'Zwei-Faktor-Anmeldung: Ein geklautes Passwort reicht dann nicht mehr.').letter(280, 170, 'S').flat(400)
      .room(60, 1060, 8, 190).flat(1220).coins(40, 55, 7).flat(720).done(340)
  },
  {
    id: 'luft', kind: 'Fliegen und schießen', name: 'Luftpost', song: 'luft', theme: 'luft', par: 75, fly: 1, intro: 'Einsteigen! Flieg den Arztbrief sicher und Ende-zu-Ende-verschlüsselt ans Ziel.',
    won: 'Zugestellt! Ende-zu-Ende-verschlüsselt liest unterwegs niemand mit.', quest: (w, st) => `Abgeschossen: ${st.shot || 0}`, star: ['Mindestens 20 Abschüsse', st => (st.shot || 0) >= 20],
    make: () => {
      const b = new Build({}).flat(1100), J = (x, ...h) => h.forEach((y, i) => b.jet(x + i * 70 - b.x, y)), D = (x, h, r = 60) => b.drone(x - b.x, h, r), C = (x, h, n, a = 0) => b.coins(x - b.x, h, n, 50, a);
      const wall = (x, lo, hi) => { b.o.blocks.push({ x, y: 560 - lo, w: 90, h: lo + 260, k: 'solid' }, { x, y: -900, w: 90, h: 1460 - hi, k: 'solid' }); };
      b.sign(480 - b.x, 'fly').sign(820 - b.x, 'fly'); C(620, 220, 7, 90); J(1200, 200, 300); D(1500, 350); C(1450, 160, 6); J(1900, 120, 220, 320); wall(2300, 100, 360); C(2220, 230, 5); D(2700, 180); D(2850, 330); b.letter(3000 - b.x, 420, 'S'); J(3200, 150, 250, 350);
      C(3400, 330, 8, -160); b.o.blocks.push({ x: 3900, y: 260, w: 100, h: 100, k: 'crate' }, { x: 3900, y: 360, w: 100, h: 100, k: 'crate' }); wall(3905, 95, 315); b.put('checks', 4250 - b.x, 180); D(4500, 250, 90); J(4800, 100, 200, 300, 400); b.cage(5200 - b.x, 250, 'Ende-zu-Ende: Nur Pflegedienst und Praxis können den Arztbrief lesen.');
      wall(5600, 200, 440); C(5520, 320, 5); wall(6050, 40, 280); C(5960, 160, 5); wall(6500, 200, 440); C(6420, 320, 5); J(6900, 150, 230, 310); D(7100, 400); D(7250, 120); b.letter(7300 - b.x, 60, 'D'); C(7200, 260, 10, 100); b.put('checks', 7900 - b.x, 200);
      J(8200, 100, 180, 260, 340); J(8550, 340, 260, 180, 100); b.cage(8950 - b.x, 330, 'Metadaten: Schon der Kontakt zur Suchtberatung verrät viel. Auch das ist schützenswert.'); wall(9300, 60, 290); C(9220, 175, 5); D(9550, 250, 110); D(9750, 150, 110); wall(10000, 180, 410); C(9920, 290, 5); J(10350, 140, 240, 340); b.letter(10600 - b.x, 300, 'S'); D(10800, 200); D(10950, 320); J(11200, 120, 220, 320, 420); C(11300, 270, 10, 90);
      b.gap(11800 - b.x).flat(1000); return b.done(420);
    }
  },
  {
    id: 'tresor', kind: 'Schlüssel, Laser, Schalter', name: 'Zwei-Faktor-Tresor', song: 'tresor', theme: 'tresor', par: 170, intro: 'Hinter diesen Türen liegen die Klientenakten. Schlüssel, Laser, Doppelknöpfe: Komm durch!',
    won: 'Offen! Nur wer die Schlüssel selbst hält, ist wirklich souverän.', quest: (w, st) => { if (st.keys) return `Schlüssel dabei: ${st.keys}`; const g = w.blocks.find(b => b.k === 'gate' && !b.gone); return !g ? 'Weg frei zum Ziel!' : g.need === 'key' ? 'Schlüssel gesucht' : 'Beide Knöpfe drücken'; },
    make: () => new Build({})
      .board(420).sign(640, 'key').flat(800).plat(40, 120, 150).plat(250, 235, 150).key(320, 300).coins(60, 170, 3).lock(420, 120).flat(700).gate(60, 'key').flat(220)
      .check(-20).sign(90, 'lever').lever(260).flat(380).gap(120).plat(0, 0, 130, { c: 1 }).gap(230).plat(0, 40, 130, { c: 1 }).coins(-200, 110, 6, 48).gap(230).lever(140).flat(280).gap(120).plat(0, 20, 130, { c: 0 }).gap(230).plat(0, 60, 130, { c: 0 }).coins(-200, 120, 6, 48).gap(230)
      .step(60).check(60).sign(200, 'laser').laser(420, 0, 260, 2.6, 0).laser(620, 0, 260, 2.6, .9).laser(820, 0, 260, 2.6, 1.8).coins(460, 55, 9, 48).key(1000, 60).letter(720, 180, 'S').flat(1120).gate(40, 'key').cage(260, 0, 'Verschlüsselung: Ohne Schlüssel sind Daten nur Buchstabensalat.').flat(420)
      .check(20).sign(150, 'twin').button(330, 'a', 5).plat(480, 110, 130).cookie(560, 90).coins(420, 55, 7).button(900, 'a', 5).flat(1080).gate(20, 'btn:a').flat(260)
      .step(100).flat(240).step(100).check(80).plat(300, 120, 120).plat(480, 240, 120, { c: 0 }).plat(300, 350, 120, { c: 0 }).lever(150).plat(500, 460, 150).key(575, 520).laser(440, 480, 200, 2.8, 0).letter(360, 420, 'D').coins(500, 510, 2).drone(640, 120, 80).flat(860).gate(40, 'key').flat(200)
      .hill(260, -140).spike(150, 100).coins(120, 130, 4, 45, 30).cage(520, 0, 'Schlüsselhoheit: Liegt der Schlüssel beim Anbieter, liegt dort auch die Macht.').flat(640)
      .check(20).button(170, 'b', 6.5).laser(330, 0, 220, 2.2, 0).laser(520, 0, 220, 2.2, 1.1).spike(640, 80).laser(840, 0, 220, 2.2, .5).button(960, 'b', 6.5).letter(660, 175, 'S').flat(1100).gate(20, 'btn:b').flat(840).coins(-560, 55, 6).done(330)
  },
  {
    id: 'fax', kind: 'Bosskampf', name: 'Das Faxmonster', song: 'fax', theme: 'fax', par: 110, boss: 'fax', intro: 'Es lebt! Weich dem Papier aus und schlag zu, wenn es sich staut.',
    won: 'Endlich abgeschaltet! Verordnungen kommen jetzt digital an, statt im Papierstau zu stecken.',
    stars: st => [['Faxmonster abgeschaltet', true], ['5 Papierflieger abgewehrt', (st.paper || 0) >= 5], ['Ohne Absturz', !st.deaths], ['Höchstens 1 Treffer kassiert', st.hits <= 1]],
    make: () => new Build({}).block(-60, 1200, 70, 1200).plat(330, 130, 150).plat(1020, 130, 150).flat(1500).block(-10, 1200, 70, 1200).flat(60).done(-9999)
  }
];
LEVELS.push(...MORE);
const smooth = t => t * t * (3 - 2 * t);
function groundAt(s, x) {
  const p = s.p; if (x <= p[0][0]) return p[0][1];
  for (let i = 1; i < p.length; i++) if (x <= p[i][0]) { const a = p[i - 1], b = p[i]; return a[1] + (b[1] - a[1]) * smooth((x - a[0]) / (b[0] - a[0])); }
  return p[p.length - 1][1];
}
function loadLevel(i) {
  const L = LEVELS[i], b = L.make(), w = { ...b.o, segs: b.segs, w: b.w, goal: b.goal, i, L };
  for (const [k, x, h, more] of ZUSATZ[L.id] || []) if (k === 'plats') w.plats.push({ x, y: (b.segs.find(s => x >= s.x0 && x <= s.x1) ? groundAt(b.segs.find(s => x >= s.x0 && x <= s.x1), x) : 560) - h, ...more }); else w[k].push({ x, h, y0: 560, ...more });
  const top = x => { const s = w.segs.find(s => x >= s.x0 && x <= s.x1); return s ? groundAt(s, x) : null; };
  for (const k of ['coins', 'foes', 'cages', 'letters', 'checks', 'signs', 'springs', 'spikes', 'fans', 'keys', 'items', 'people', 'switches', 'buttons', 'lasers', 'boards', 'ramps', 'bars', 'rooms', 'karten', 'kuehe', 'tiere', 'vents', 'strom', 'fragen', 'dateien', 'buesche']) {
    w[k] = w[k].filter(o => o.x > -500);
    for (const o of w[k]) { const g = top(o.x); o.y = (k === 'fans' && !o.h ? 720 : g === null || k === 'coins' && Math.abs(g - o.y0) > 200 ? o.y0 : g) - o.h; o.x0 = o.x; o.yy = o.y; }
  }
  for (const p of w.plats) { p.x0 = p.x; p.y0 = p.y; p.t = 0; p.vx = 0; }
  const mix = FAELLE.map(f => [Math.random(), f]).sort((a, b) => a[0] - b[0]); w.fragen.forEach((q, j) => Object.assign(q, mix[j % mix.length][1], { s: 0, nr: j }));
  for (const e of w.tiere) { e.hp = TIERE[e.k].hp; e.s = 'geh'; e.st = 0; e.dir = -1; e.weh = 0; }
  w.feuer = []; w.phase = 0; w.shots = []; w.mails = [];
  for (const r of w.rooms) { r.s = 0; r.k = 0; r.gates = [r.x, r.x + r.w].map(x => ({ x, y: r.y - 1400, w: 50, h: 1400, k: 'gate', need: 'room', gone: true })); w.blocks.push(...r.gates); }
  if (b.gx) { w.goal = b.gx; w.goalY = 560 - b.gh; } else w.goalY = w.goal < w.w ? top(w.goal) : 0;
  w.top = top;
  return w;
}
