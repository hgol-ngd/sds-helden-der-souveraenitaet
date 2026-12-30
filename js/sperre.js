// Passwort für die Testphase. Nur eine einfache Hürde, kein echter Schutz: Der Quelltext ist öffentlich.
// Nach der Testphase: diese Datei und ihre Zeile in index.html löschen.
(() => {
  const SOLL = 'd875b6aad36265c9aa9e280b0c93ef45ab2cc8c19468f1b4639929b8497cb5d4', KEY = 'dave.test';
  const lies = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  if (window.claude?.use || lies() === SOLL) return;
  const d = document.createElement('dialog'); d.id = 'sperre'; d.setAttribute('aria-labelledby', 'spt');
  d.innerHTML = `<form><h2 id="spt">Testphase</h2><p>Das Spiel ist noch im Test. Gib das Passwort ein, das du bekommen hast.</p><label for="spw">Passwort</label><input id="spw" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go"><p id="spf" role="alert"></p><button class="big main">Los geht’s</button></form><nav><a href="https://finsoz.de/impressum/" target="_blank" rel="noopener">Impressum</a><button type="button" id="spd" aria-expanded="false">Datenschutz</button></nav><div id="spx" hidden></div>`;
  const css = document.createElement('style'); css.textContent = `#sperre{width:min(440px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;padding:24px;border:4px solid var(--ink);border-radius:22px;background:#fff;color:var(--ink);box-shadow:0 8px 0 var(--ink);-webkit-user-select:text;user-select:text}#sperre::backdrop{background:rgba(5,15,46,.82)}#sperre h2{margin:0;color:var(--ink);-webkit-text-stroke:0;filter:none;text-shadow:none}#sperre form{display:grid;gap:10px;justify-items:start}#sperre p{margin:0;font-size:17px;line-height:1.4}#sperre label{font-weight:800}#sperre input{width:100%;box-sizing:border-box;min-height:50px;padding:8px 14px;font:inherit;font-size:20px;border:3px solid var(--ink);border-radius:14px;background:#fff;color:var(--ink)}#spf{color:#b3123c;font-weight:800;min-height:1.4em}#sperre nav{display:flex;gap:18px;margin-top:14px}#sperre nav a,#sperre nav button{min-height:44px;padding:10px 0;border:0;background:none;box-shadow:none;color:#00448f;font:inherit;font-size:16px;text-decoration:underline;text-underline-offset:3px}#sperre :focus-visible{outline:4px solid var(--pink);outline-offset:2px}#spx h3{margin:18px 0 6px;font-size:20px}#spx p{margin-bottom:8px;font-size:16px}#spx a{color:#00448f}`;
  document.head.append(css); document.body.append(d);
  const $ = s => d.querySelector(s), feld = $('#spw'), text = $('#spf'); let frei = false;
  for (const e of ['keydown', 'keyup', 'pointerdown', 'pointerup', 'touchstart', 'click']) d.addEventListener(e, q => q.stopPropagation()); // nichts davon erreicht das Spiel
  d.addEventListener('keydown', e => { if (e.key === 'Escape') e.preventDefault(); }); d.addEventListener('cancel', e => e.preventDefault()); d.addEventListener('close', () => { if (!frei) d.showModal(); });
  $('form').addEventListener('submit', async e => {
    e.preventDefault(); const p = feld.value.trim().toLowerCase(); if (!p) { text.textContent = 'Bitte gib das Passwort ein.'; feld.focus(); return; }
    let ist = ''; try { ist = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('sds-helden:' + p)))].map(b => b.toString(16).padStart(2, '0')).join(''); } catch { text.textContent = 'Das klappt nur über die sichere Adresse mit https.'; return; }
    if (ist !== SOLL) { text.textContent = 'Das Passwort stimmt nicht. Versuch es noch einmal.'; feld.select(); feld.focus(); return; }
    try { localStorage.setItem(KEY, SOLL); } catch { /* privater Modus: gilt bis zum Schließen */ } frei = true; d.close(); d.remove(); document.getElementById('go')?.focus();
  });
  $('#spd').addEventListener('click', e => { const x = $('#spx'); if (!x.firstChild) x.append(...[...document.querySelector('[data-for=daten] article').cloneNode(true).childNodes]); x.hidden = !x.hidden; e.currentTarget.setAttribute('aria-expanded', !x.hidden); });
  d.showModal(); feld.focus();
})();
