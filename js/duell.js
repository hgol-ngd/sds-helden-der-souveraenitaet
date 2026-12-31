// Konferenz-Battle: drei kurze Runden mit Uhr, immer im leichten Modus. Wer die meisten Punkte holt, führt die Liste an.
// Mit #battle am Ende der Adresse startet das Spiel als Stand-Version: Es öffnet direkt das Battle und kehrt nach einer Pause dorthin zurück.
const Duell = {
  LV: ['klick', 'luft', 'krake'], ZEIT: 100, RUHE: 45, RUHE_ENDE: 90,
  an: false, nr: 0, rest: 0, summe: 0, runden: [], name: '', letzte: null, frei: 0, spiel: null,
  get stand() { return location.hash === '#battle'; },
  putz: l => (Array.isArray(l) ? l : []).map(e => ({ n: (typeof e?.n === 'string' ? e.n : '').replace(/\s+/g, ' ').trim().slice(0, 14), p: Math.round(+e?.p) || 0, t: +e?.t || 0 })).filter(e => e.n && e.p > 0).sort((a, b) => b.p - a.p).slice(0, 200),
  liste() { if (!this.lok) try { this.lok = this.putz(JSON.parse(localStorage.getItem('dave.battle'))); } catch { this.lok = []; } return this.lok; },
  merk() { try { localStorage.setItem('dave.battle', JSON.stringify(this.lok)); } catch { /* privat */ } },
  gast() { let i = 1; while (this.liste().some(e => e.n === 'Gast ' + i)) i++; return 'Gast ' + i; },
  los(name) { this.name = name.replace(/\s+/g, ' ').trim().slice(0, 14) || this.gast(); this.an = true; this.nr = 0; this.summe = 0; this.runden = []; this.runde(); },
  runde() { this.rest = this.ZEIT; this.spiel.start(LEVELS.findIndex(l => l.id === this.LV[this.nr])); },
  jetzt() { // Punkte der laufenden Runde
    const { st, boss, P } = this.spiel.s; if (!st) return 0; const eigen = st.own || 0;
    return Math.round(eigen * 10 + Math.max(0, st.bits - eigen) * 5 + Object.keys(st.sds).length * 100 + st.cages * 100 + (st.extra || 0) + (boss ? (boss.max - Math.max(0, boss.hp)) * 200 : 0) + (P.won ? 500 + Math.ceil(this.rest) * 5 : 0));
  },
  ziel(p) { const L = this.liste().filter(e => e.p > p); return L.length ? { platz: L.length, e: L[L.length - 1] } : null; }, // wen man als Nächstes überholt
  text() { const s = Math.max(0, Math.ceil(this.rest)), p = this.summe + this.jetzt(), z = this.ziel(p); return [`${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`, `${zahlDe(p)} Punkte`, z ? `noch ${zahlDe(z.e.p - p + 1)} bis Platz ${z.platz} (${z.e.n})` : this.liste().length ? 'Du führst!' : 'Setz die erste Marke!']; },
  takt(dt) { // jedes Bild im Spiel
    if (!this.an) return; const { st, P } = this.spiel.s; if (!st.ruhe && !P.won) { this.rest -= dt; if (this.rest <= 0) { this.rest = 0; return this.rundeEnde(false); } }
    const q = this.text().join('|'); if (q !== this.alt) { this.alt = q; const [a, b, c] = q.split('|'), d = document.getElementById('duell'); d.children[0].textContent = a; d.children[1].textContent = b; d.children[2].textContent = c; d.classList.toggle('knapp', this.rest <= 10); }
  },
  rundeEnde(geschafft) {
    const p = this.jetzt(), id = this.LV[this.nr]; this.runden.push({ id, p, t: this.ZEIT - this.rest, geschafft }); this.summe += p; this.nr++;
    if (this.nr >= this.LV.length) return this.ende(); const L = LEVELS.find(l => l.id === this.LV[this.nr]), $ = i => document.getElementById(i), z = this.ziel(this.summe);
    $('zt').textContent = geschafft ? 'Runde geschafft!' : 'Zeit um!'; $('zp').textContent = `+${zahlDe(p)} Punkte`; $('zw').textContent = `${zahlDe(this.summe)} Punkte insgesamt. ${z ? `${z.e.n} auf Platz ${z.platz} hat ${zahlDe(z.e.p)}.` : 'Damit liegst du vorn!'}`; $('zn').textContent = `Runde ${this.nr + 1} von ${this.LV.length}, ${lvName(L)}. ${this.HINWEIS[L.id]}`; this.spiel.setMode('zwischen');
    const b = $('zweiter'); b.disabled = true; clearTimeout(this.frei); this.frei = setTimeout(() => { b.disabled = false; if (this.spiel.s.mode === 'zwischen') b.focus({ preventScroll: true }); }, 700); // kurz gesperrt, damit niemand versehentlich weiterdrückt
  },
  HINWEIS: { klick: 'Lauf nach rechts und sammle Bits.', luft: 'Weich aus, sammle Bits und schieß Spam ab.', krake: 'Schlag auf die Fangarme, wenn sie feststecken.' },
  ende() {
    this.an = false; const e = { n: this.name, p: this.summe, t: Date.now() }, L = this.liste(), alt = L.find(q => q.n.toLowerCase() === e.n.toLowerCase()); this.besser = !alt || e.p > alt.p;
    if (e.p > 0 && this.besser) { this.lok = this.putz([...L.filter(q => q !== alt), e]); this.merk(); }
    this.letzte = { ...e, runden: this.runden, platz: this.lok.filter(q => q.p > e.p).length + 1, von: this.lok.length }; this.spiel.setMode('bende');
  },
  tafel(ol, name) { const L = this.liste(); ol.replaceChildren(...L.slice(0, 10).map((e, i) => { const li = document.createElement('li'), t = ['b', 'span', 'i'].map((k, j) => { const q = document.createElement(k); q.textContent = [i + 1 + '.', e.n, zahlDe(e.p)][j]; return q; }); li.append(...t); if (e.n === name) li.className = 'ich'; return li; })); return L.length; },
  raus() { this.an = false; }
};
