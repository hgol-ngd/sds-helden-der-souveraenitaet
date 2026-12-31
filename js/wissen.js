// Wissensheft: Merksätze der befreiten Pinguine. Der Satz selbst steht im Level (cage), hier kommen Thema und Praxistipp dazu.
// Schlüssel: Level-Kürzel und Nummer des Pinguins in diesem Level.
const THEMEN = {
  vertrag: { n: 'Cloud und Verträge', l: ['Leitfäden und Handreichungen von FINSOZ', 'https://finsoz.de/leitfaeden-handreichungen/'] },
  sicher: { n: 'Sicherheit und Notfall', l: ['FINSOZ zu IT-Infrastruktur und IT-Sicherheit', 'https://finsoz.de/it-infrastruktur-it-sicherheit/'] },
  schutz: { n: 'Datenschutz', l: ['Fachgruppe IT-Compliance bei FINSOZ', 'https://finsoz-akademie.de/veranstaltungen/fachgruppe-it-compliance'] },
  offen: { n: 'Offene Technik', l: ['Fachgruppe Interoperabilität bei FINSOZ', 'https://finsoz-akademie.de/veranstaltungen/fachgruppe-interoperabilitaet'] },
  mensch: { n: 'Menschen und Umstieg', l: ['FINSOZ zu Kommunikation und Kompetenzen', 'https://finsoz.de/kommunikation-kompetenzen/'] }
};
const TIPPS = {
  'klick:0': ['offen', 'Frag befreundete Träger, welche offene Software sie nutzen, bevor du neu kaufst.'],
  'klick:1': ['offen', 'Schreib in jede Ausschreibung, welche offenen Formate und Schnittstellen du brauchst.'],
  'klick:2': ['schutz', 'Lass dir zeigen, wer beim Anbieter auf eure Daten zugreifen kann.'],
  'wolke:0': ['vertrag', 'Notier zu jedem Verfahren: Kündigungsfrist, Exportformat und eine mögliche Alternative.'],
  'wolke:1': ['sicher', 'Frag den Anbieter: Wer besitzt den Schlüssel, und wie bekommen wir ihn?'],
  'wolke:2': ['offen', 'Zähl eine Woche lang mit, welche Daten im Team doppelt eingetippt werden.'],
  'haus:0': ['mensch', 'Bedien eure wichtigste Software einmal nur mit der Tastatur. Wo bleibst du hängen?'],
  'haus:1': ['mensch', 'Biete zu jedem Online-Angebot auch einen Weg per Telefon oder vor Ort an.'],
  'trampolin:0': ['mensch', 'Wähl ein Team, das auch Kritik äußert, und plane danach Zeit für Änderungen ein.'],
  'trampolin:1': ['mensch', 'Gib dieser Person feste Stunden dafür, sonst bleibt die Hilfe ein Nebenjob.'],
  'trampolin:2': ['sicher', 'Spiel die Sicherung auf einem Testgerät zurück und stopp die Zeit.'],
  'suche:0': ['mensch', 'Trenn das WLAN für Gäste vom Netz, in dem eure Klientendaten liegen.'],
  'suche:1': ['sicher', 'Eine Seite reicht zum Start: Was läuft wo, wer hat Zugang, wer vertritt wen?'],
  'tauch:0': ['offen', 'Lass dir die Beschreibung der Schnittstellen schon vor der Unterschrift geben.'],
  'tauch:1': ['sicher', 'Leg fest, wie ihr bei einem Ausfall an die wichtigsten Pflegeinfos kommt, und probt es.'],
  'tauch:2': ['vertrag', 'Prüf einen laufenden Vertrag: Stehen Format, Frist und Kosten wirklich drin?'],
  'fluss:0': ['offen', 'Speichere Vorlagen zusätzlich in einem offenen Format und öffne sie mit einem zweiten Programm.'],
  'fluss:1': ['schutz', 'Bitte um die aktuelle Liste aller Unterauftragnehmer und leg sie zum Vertrag.'],
  'fluss:2': ['sicher', 'Häng die Liste an einen festen Platz und schreib das Datum der letzten Prüfung darauf.'],
  'box:0': ['schutz', 'Frag bei jeder Empfehlung einer Software: Kann ich sie einer Klientin in zwei Sätzen erklären?'],
  'box:1': ['schutz', 'Lass Vorschläge einer KI immer von einem Menschen prüfen, der sie auch ablehnen darf.'],
  'box:2': ['offen', 'Frag nach, ob der Quellcode offen ist oder unabhängig geprüft wurde.'],
  'fall:0': ['vertrag', 'Nimm zehn erfundene Akten und vergleich nach dem Umzug jedes Feld.'],
  'fall:1': ['schutz', 'Heft die Löschbestätigung zum Vertrag und denk auch an die Sicherungskopien.'],
  'fall:2': ['vertrag', 'Frag deinen Anbieter nach Wechselfrist und Kosten. Ab dem 12. Januar 2027 sind Entgelte für den Wechsel grundsätzlich nicht mehr erlaubt.'],
  'loesch:0': ['schutz', 'Nimm ein Formular und streich jedes Feld, das niemand braucht.'],
  'loesch:1': ['schutz', 'Trag zu jeder Datenart ein: Frist, wer löscht und wo das festgehalten wird.'],
  'loesch:2': ['schutz', 'Leg fest, wer Anfragen annimmt. In der Regel hast du einen Monat Zeit für die Antwort.'],
  'flut:0': ['schutz', 'Räum einen gemeinsamen Ordner auf und kläre, was davon noch gebraucht wird.'],
  'flut:1': ['schutz', 'Setz einen festen Termin im Jahr, an dem abgelaufene Akten geprüft werden.'],
  'heim:0': ['vertrag', 'Schreib das Ende der Updates für jedes Altsystem in den Kalender.'],
  'heim:1': ['mensch', 'Lass Fachkräfte die Probeakten prüfen, nicht nur die IT.'],
  'heim:2': ['mensch', 'Kläre vor dem Abschalten, wie alte Akten bis zum Ende ihrer Frist lesbar bleiben.'],
  'flucht:0': ['sicher', 'Eine Kopie sollte vom Netz getrennt sein, damit ein Angriff sie nicht erreicht.'],
  'flucht:1': ['vertrag', 'Such zwei Träger in deiner Region, die dieselbe Software nutzen, und tauscht euch aus.'],
  'flucht:2': ['sicher', 'Übt eine Stunde ohne Computer und schreibt auf, was gefehlt hat.'],
  'cloud:0': ['vertrag', 'Bitte um einen vollständigen Probe-Export und öffne ihn ohne das Programm des Anbieters.'],
  'cloud:1': ['schutz', 'Prüf, ob zu jedem Cloud-Dienst ein Vertrag zur Auftragsverarbeitung vorliegt.'],
  'cloud:2': ['sicher', 'Schreib auf, wer am Wochenende erreichbar ist und was diese Person darf.'],
  'post:0': ['sicher', 'Ruf bei ungewöhnlichen Bitten zurück, mit der Nummer, die du schon kennst.'],
  'post:1': ['sicher', 'Fang mit E-Mail und Fernzugriff an, denn darüber kommen Angreifer oft hinein.'],
  'luft:0': ['schutz', 'Kläre mit der Praxis, welchen sicheren Weg ihr beide für Arztbriefe nutzt.'],
  'luft:1': ['schutz', 'Lass sensible Angaben auch aus dem Betreff und aus Dateinamen heraus.'],
  'buggy:0': ['sicher', 'Schreib auf, womit ihr weiterarbeitet, wenn euer wichtigster Dienst einen Tag ausfällt.'],
  'buggy:1': ['vertrag', 'Such eure drei teuersten Abos heraus und frag, wer sie wirklich braucht.'],
  'buggy:2': ['mensch', 'Geht zu zweit die Einstellungen eures meistgenutzten Programms durch.'],
  'raum:0': ['sicher', 'Schreib zu jeder Kopie auf, wo sie liegt und wann sie zuletzt getestet wurde.'],
  'raum:1': ['vertrag', 'Frag nicht nur nach dem Rechenzentrum, sondern auch nach dem Sitz des Mutterkonzerns.'],
  'raum:2': ['offen', 'Exportier heute eine Liste als CSV und prüf, ob Umlaute und Datumsangaben stimmen.'],
  'basar:0': ['vertrag', 'Vereinbart eine Nacht Bedenkzeit, bevor jemand unterschreibt.'],
  'basar:1': ['schutz', 'Hol die Datenschutzbeauftragten dazu, bevor die ersten Daten fließen.'],
  'basar:2': ['vertrag', 'Rechne fünf Jahre durch, mit Einführung, Schulung, Schnittstellen und Ausstieg.'],
  'schlange:0': ['schutz', 'Macht eine kurze Liste: Diese Daten bleiben im Haus, diese dürfen in die Cloud.'],
  'schlange:1': ['mensch', 'Such einen kleinen Bereich aus und bring ihn in diesem Quartal ganz zu Ende.'],
  'schlange:2': ['vertrag', 'Schreibt zu euren fünf wichtigsten Diensten je eine Alternative auf.'],
  'budget:0': ['vertrag', 'Trag bei eurem nächsten Kauf neben dem Preis auch ein, wie viele Arbeitsstunden er pro Jahr kostet.'],
  'budget:1': ['vertrag', 'Bitte vor der nächsten Verlängerung schriftlich um eine Obergrenze für Preiserhöhungen.'],
  'budget:2': ['vertrag', 'Schätz grob, was der Umzug eurer wichtigsten Software kosten würde, und nimm die Zahl in die Planung auf.'],
  'flipper:0': ['sicher', 'Holt diese Woche eine Datei aus der Sicherung zurück und schreibt auf, wie lange es dauert.'],
  'flipper:1': ['schutz', 'Sammelt im Team, welche Gratisdienste ihr nutzt, und sucht für heikle Daten einen geprüften Ersatz.'],
  'flipper:2': ['vertrag', 'Frag einen befreundeten Träger oder ein regionales Rechenzentrum, wer den Betrieb übernehmen könnte.'],
  'tresor:0': ['sicher', 'Schalte die Verschlüsselung auf allen Laptops und Diensthandys ein.'],
  'tresor:1': ['sicher', 'Leg einen Ersatzschlüssel sicher ab und regle, wer ihn holen darf.']
};
const Heft = {
  alle() { return this.liste ||= LEVELS.flatMap((l, i) => l.make && !l.boss ? loadLevel(i).cages.map((g, j) => { const k = `${l.id}:${j}`, m = g.txt.indexOf(': '); return { k, lv: lvName(l), titel: g.txt.slice(0, m), satz: g.txt.slice(m + 2), thema: TIPPS[k]?.[0] || 'mensch', tipp: TIPPS[k]?.[1] || '' }; }) : []); },
  zeig(habe) { // füllt die Seite; habe = gespeicherte Schlüssel
    const L = this.alle(), n = L.filter(q => habe[q.k]).length, neu = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
    document.getElementById('wn').textContent = `${n} von ${L.length} Merksätzen`;
    document.getElementById('wl').replaceChildren(...Object.entries(THEMEN).map(([t, T]) => {
      const S = L.filter(q => q.thema === t), box = neu('section', '', 'karte breit thema'), ul = neu('ul'), a = neu('a', T.l[0]); box.append(neu('h3', `${T.n} (${S.filter(q => habe[q.k]).length} von ${S.length})`));
      for (const q of S.sort((x, y) => !!habe[y.k] - !!habe[x.k])) { const li = neu('li', '', habe[q.k] ? 'ok' : ''); if (habe[q.k]) { const p = neu('p', '', 'tipp'); p.append(neu('b', 'Praxistipp: '), q.tipp); li.append(neu('h4', q.titel), neu('p', q.satz), p); } else li.append(neu('h4', 'Noch nicht gefunden'), neu('p', `Befreie die Pinguine in „${q.lv}“.`)); ul.append(li); }
      a.href = T.l[1]; a.target = '_blank'; a.rel = 'noopener'; const p = neu('p', 'Mehr dazu: ', 'mehr'); p.append(a); box.append(ul, p); return box;
    }));
  }
};
