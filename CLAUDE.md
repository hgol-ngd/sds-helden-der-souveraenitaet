# Hinweise für die Arbeit an diesem Spiel

- Ein Push auf `main` stellt das Spiel sofort öffentlich bereit (GitHub Pages).
- **Vor jeder Bereitstellung** zuerst mit `main` zusammenführen, dann `./neue-version.sh` ausführen und `js/version.js` mit einchecken. Das Skript zählt die Buildnummer hoch und setzt die deutsche Uhrzeit. Beides steht unten links auf der Startseite.
- Bei einem Konflikt in `js/version.js` die höhere Nummer behalten und das Skript danach ausführen.
- Die Claude-Fassung bekommt denselben Stand mit derselben `js/version.js`, ohne das Skript noch einmal zu starten.
