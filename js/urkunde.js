// Urkunde als PDF, wie ein Zeugnis. Entsteht komplett im Browser: Seite malen, als Bild in ein PDF legen, unsichtbarer Text zum Suchen dazu.
const Urkunde = {
  NOTEN: ['teilgenommen', 'bestanden', 'ausreichend', 'befriedigend', 'gut', 'sehr gut'],
  // o: { name, dave, titel, punkte, unter, kopf: [Spalten], zeilen: [{ n, sterne, werte: [Text], fehlt }], fuss, datei }
  seite(o) {
    const W = 1654, H = 2339, cv = document.createElement('canvas'), c = cv.getContext('2d'), T = []; cv.width = W; cv.height = H;
    const text = (s, x, y, px, { a = 'left', col = '#1d1026', f = 'Nunito', w = 800, max = 0 } = {}) => { do { c.font = `${f === 'Nunito' ? w : 400} ${px}px "${f}",sans-serif`; } while (max && c.measureText(s).width > max && (px -= 2) > 14); c.textAlign = a; c.fillStyle = col; c.fillText(s, x, y); const b = c.measureText(s).width; T.push([s, a === 'center' ? x - b / 2 : a === 'right' ? x - b : x, y, px]); };
    const L = 'Lilita One';
    c.fillStyle = '#fffdf6'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#002d60'; c.fillRect(50, 50, W - 100, 470); c.strokeStyle = '#002d60'; c.lineWidth = 12; c.strokeRect(50, 50, W - 100, H - 100); c.strokeStyle = '#ffcb2e'; c.lineWidth = 5; c.strokeRect(68, 68, W - 136, H - 136);
    text('Urkunde', 120, 235, 150, { f: L, col: '#ffcb2e' }); text('SDS: Helden der Souveränität', 124, 305, 46, { f: L, col: '#fff' }); text(o.titel, 124, 365, 34, { col: '#cfe6ff', w: 700 });
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(120, 402, 330, 90, 14); c.fill(); if (LOGO.naturalWidth) { const k = Math.min(290 / LOGO.naturalWidth, 70 / LOGO.naturalHeight); c.drawImage(LOGO, 285 - LOGO.naturalWidth * k / 2, 447 - LOGO.naturalHeight * k / 2, LOGO.naturalWidth * k, LOGO.naturalHeight * k); }
    c.save(); c.beginPath(); c.arc(1330, 420, 245, 0, 7); c.fillStyle = '#5fc8f5'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#ffcb2e'; c.stroke(); c.restore();
    c.save(); c.translate(1330, 645); c.scale(3.5, 3.5); drawDave(c, o.dave, { st: 'idle', t: 1, dir: 1, sway: 0 }); c.restore();
    text(o.name, 120, 650, 92, { f: L, col: '#1457b8', max: 900 }); text(`hat am ${o.datum} ${zahlDe(o.punkte)} Punkte erreicht.`, 122, 715, 38, { max: 940 }); text(o.unter, 122, 768, 30, { w: 700, col: '#54465f', max: 940 });
    const y0 = 850, n = o.zeilen.length, z = Math.min(74, (H - 330 - y0) / n), px = Math.min(32, z * .56), X = [720, 1010, 1200, 1530];
    c.fillStyle = '#002d60'; c.beginPath(); c.roundRect(110, y0 - 44, W - 220, 58, 10); c.fill(); text('Level', 134, y0 - 5, 28, { f: L, col: '#fff' }); o.kopf.forEach((k, i) => text(k, X[i], y0 - 5, 28, { f: L, col: '#fff', a: i ? 'right' : 'left' }));
    o.zeilen.forEach((q, i) => {
      const y = y0 + 14 + i * z; if (i % 2) { c.fillStyle = '#eef3fb'; c.fillRect(110, y, W - 220, z); } const b = y + z / 2 + px * .35, col = q.fehlt ? '#77697f' : '#1d1026'; text(q.n, 134, b, px, { col, max: 560 });
      if (q.fehlt) { text('noch offen', X[3], b, px, { a: 'right', col, w: 600 }); return; }
      if (q.sterne >= 0) for (let s = 0; s < 5; s++) { c.beginPath(); for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, r = px * (j % 2 ? .22 : .5); c[j ? 'lineTo' : 'moveTo'](X[0] + px * .5 + s * px * 1.15 + Math.cos(a) * r, y + z / 2 + Math.sin(a) * r); } c.closePath(); c.fillStyle = s < q.sterne ? '#ffcb2e' : '#fff'; c.fill(); c.strokeStyle = '#1d1026'; c.lineWidth = 2; c.stroke(); }
      q.werte.forEach((v, j) => text(v, X[j + (q.sterne >= 0 ? 1 : 0)], b, px, { a: j + (q.sterne >= 0 ? 1 : 0) ? 'right' : 'left', w: 700 }));
    });
    o.fuss.forEach((s, i) => text(s, W / 2, H - 205 + i * 36, 25, { a: 'center', w: 600, col: '#54465f', max: W - 240 }));
    return { cv, T };
  },
  pdf(cv, T, titel) {
    const jpg = Uint8Array.from(atob(cv.toDataURL('image/jpeg', .9).split(',')[1]), q => q.charCodeAt(0)), k = 595.28 / cv.width, teile = [], ab = []; let len = 0;
    const roh = s => { const b = typeof s === 'string' ? Uint8Array.from(s, q => q.charCodeAt(0) & 255) : s; teile.push(b); len += b.length; }, obj = (n, s) => { ab[n] = len; roh(`${n} 0 obj\n${s}\nendobj\n`); };
    const esc = s => [...s].map(q => { const u = q.codePointAt(0); return q === '★' ? '*' : u === 40 || u === 41 || u === 92 ? '\\' + q : u > 255 ? '?' : u > 126 ? '\\' + u.toString(8).padStart(3, '0') : q; }).join('');
    const uni = s => 'FEFF' + [...Array(s.length).keys()].map(i => s.charCodeAt(i).toString(16).padStart(4, '0')).join('').toUpperCase();
    const inhalt = `q 595.28 0 0 841.89 0 0 cm /B Do Q\nBT 3 Tr\n${T.map(([s, x, y, px]) => `/F ${(px * k).toFixed(1)} Tf 1 0 0 1 ${(x * k).toFixed(1)} ${(841.89 - y * k).toFixed(1)} Tm (${esc(s)}) Tj`).join('\n')}\nET`;
    roh('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n'); obj(1, '<</Type/Catalog/Pages 2 0 R/Lang(de-DE)/ViewerPreferences<</DisplayDocTitle true>>>>'); obj(2, '<</Type/Pages/Kids[3 0 R]/Count 1>>');
    obj(3, '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</B 5 0 R>>/Font<</F 6 0 R>>>>/Contents 4 0 R>>'); obj(4, `<</Length ${inhalt.length}>>\nstream\n${inhalt}\nendstream`);
    ab[5] = len; roh(`5 0 obj\n<</Type/XObject/Subtype/Image/Width ${cv.width}/Height ${cv.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n`); roh(jpg); roh('\nendstream\nendobj\n');
    obj(6, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>'); obj(7, `<</Title<${uni(titel)}>/Creator(SDS: Helden der Souver\\344nit\\344t)>>`);
    const x = len; roh(`xref\n0 8\n0000000000 65535 f \n${[1, 2, 3, 4, 5, 6, 7].map(i => String(ab[i]).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size 8/Root 1 0 R/Info 7 0 R>>\nstartxref\n${x}\n%%EOF`);
    return new Blob(teile, { type: 'application/pdf' });
  },
  async laden(o) { // true: Download gestartet
    try {
      await Promise.all(['400 40px "Lilita One"', '800 30px Nunito', '600 30px Nunito'].map(f => document.fonts.load(f))).catch(() => {});
      const { cv, T } = this.seite({ datum: new Date().toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }), ...o }), datei = `Urkunde-SDS-${o.name.normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'Held'}.pdf`, data = this.pdf(cv, T, `Urkunde ${o.name}`);
      if (window.claude?.use) { const d = await window.claude.use('downloads'); if (!d) return false; await d.save({ filename: datei, data }); return true; } // Claude-Fassung: eigener Speicherweg
      const url = URL.createObjectURL(data), a = document.createElement('a'); a.href = url; a.download = datei; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); return true;
    } catch (e) { console.warn('Urkunde:', e); return false; }
  }
};
const zahlDe = n => n.toLocaleString('de-DE'), zeitDe = t => Number.isFinite(t) ? `${t / 60 | 0}:${String(t % 60 | 0).padStart(2, '0')} min` : '–';
