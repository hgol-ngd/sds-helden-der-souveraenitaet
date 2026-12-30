#!/bin/sh
# Vor jeder Bereitstellung ausführen, nach dem Zusammenführen mit main: zählt die Buildnummer hoch und trägt die deutsche Uhrzeit ein.
# Danach js/version.js mit einchecken und denselben Stand auch in die Claude-Fassung laden.
cd "$(dirname "$0")" || exit 1
alt=$(sed -n 's/.*nr: \([0-9][0-9]*\).*/\1/p' js/version.js)
[ -n "$alt" ] || { echo "Keine Buildnummer in js/version.js gefunden" >&2; exit 1; }
zeit=$(node -e 'console.log(new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Berlin",dateStyle:"short",timeStyle:"short"}).format(new Date()))') || exit 1
printf "// Wird von neue-version.sh geschrieben, nicht von Hand ändern.\nconst BUILD = { nr: %s, zeit: '%s' };\n" "$((alt + 1))" "$zeit" > js/version.js
cat js/version.js
