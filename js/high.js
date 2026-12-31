// Highscoreliste: gemeinsam über den Speicher der Seite, sonst nur in diesem Browser
const Hoch = {
  lok: [], docs: [], db: null, uid: null, owner: false, darf: false, frisch: false, stumm: '', melden() {}, figur: f => f, max: 60,
  zahl: v => typeof v === 'number' ? Math.round(v) || 0 : 0,
  putz(l) { return (Array.isArray(l) ? l : []).map(e => ({ n: (typeof e?.n === 'string' ? e.n : '').replace(/\s+/g, ' ').trim().slice(0, 14), p: this.zahl(e?.p), s: this.zahl(e?.s), t: this.zahl(e?.t), ...(e?.f && typeof e.f === 'object' ? { f: this.figur(e.f) } : {}) })).filter(e => e.n && e.p > 0 && e.p <= 99999 && e.s >= 0 && e.s <= 200).slice(0, this.max); },
  dazu(l, e) { const alt = l.find(q => q.n.toLowerCase() === e.n.toLowerCase()); if (alt && (alt.p > e.p || alt.p === e.p && JSON.stringify(alt.f) === JSON.stringify(e.f))) return l; return [e, ...l.filter(q => q !== alt)].sort((a, b) => b.p - a.p).slice(0, this.max); },
  lies() { try { this.lok = this.putz(JSON.parse(localStorage.getItem('dave.high'))); } catch { /* privat */ } },
  merk() { try { localStorage.setItem('dave.high', JSON.stringify(this.lok)); } catch { /* privat */ } },
  async start() {
    this.lies(); try {
      const db = await window.claude?.use?.('db'), user = await window.claude?.use?.('user'); if (!db || !user) return; this.uid = await user.id(); this.owner = !!(await user.isOwner()); this.darf = !!this.uid && (await user.can('data.write')) !== false; this.db = db;
      db.collection('scores').onSnapshot(s => { if (s.metadata.fromCache && (this.frisch || !s.docs.length)) return; this.docs = s.docs.map(d => ({ id: d.id, list: this.putz(d.data()?.list) })); if (!s.metadata.fromCache) this.frisch = true; this.melden(); }, () => { this.db = null; this.frisch = false; this.melden(); });
    } catch { this.db = null; } this.melden();
  },
  get gemeinsam() { return !!this.db && this.darf && !this.stumm; },
  liste() { const L = this.docs.flatMap(d => d.list.map(e => ({ ...e, doc: d.id }))); for (const e of this.lok) if (!L.some(q => q.n === e.n && q.p === e.p)) L.push({ ...e, doc: '' }); return L.sort((a, b) => b.p - a.p || a.t - b.t); },
  async schreib(id, list) { if (this.busy) return false; this.busy = true; try { await this.db.doc('scores/' + id).set({ list }); this.docs = [...this.docs.filter(d => d.id !== id), { id, list }]; return true; } catch (e) { if (e?.code === 'invalid_argument') this.stumm = 'nur lesen'; return false; } finally { this.busy = false; } },
  async eintragen(n, p, s, f) { // true: für alle gespeichert, false: nur hier
    const e = this.putz([{ n, p, s, t: Date.now(), f }])[0]; if (!e) return null; const lok = this.lok, voll = (neu, alt) => neu !== alt && !neu.includes(e); this.lok = this.dazu(lok, e); this.merk(); this.melden(); if (!this.gemeinsam || !this.frisch) return voll(this.lok, lok) ? 'voll' : false;
    const alt = this.docs.find(d => d.id === this.uid)?.list || [], neu = this.dazu(alt, e); return voll(neu, alt) ? 'voll' : neu === alt ? true : this.schreib(this.uid, neu);
  },
  async weg(e) { const f = q => !(q.n === e.n && q.p === e.p); this.lok = this.lok.filter(f); this.merk(); this.melden(); const d = this.docs.find(d => d.id === e.doc); if (d && (this.owner || d.id === this.uid) && this.frisch) await this.schreib(d.id, d.list.filter(f)); }
};
