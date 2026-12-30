// Sternenkurs: Dave sitzt rittlings auf einer Rakete und baut unterwegs den eigenen Satelliten zusammen.
{
Object.assign(THEMES, { raum: { sky: ['#171a52', '#4a2c96', '#e0709a'], sun: '#fff1c4', top: '#b9a9d8', hi: '#efe6ff', topD: '#6d5a9a', body: ['#6d5a9a', '#2a1f52'], trace: '#8fd8f0', goo: ['#4a2c96', '#171a52'], l: ['#5a4aa8', '#3d2f86', '#2a2168'], fg: '#120e38', leaf: ['#8fd8f0', '#ffcb2e', '#ff7ab8', '#fff'] } });
SCENES.raum = () => []; // eigene Kulisse, siehe sky
Object.assign(Snd.songs, { raum: { bpm: 122, root: 98, ch: [0, 8, 3, 10], bass: '0..0..7.0..0.c7.', lead: '0...7...c...e.c.7...5.7.3.......', kick: 'x...x...x...x.x.', hat: '..x...x.x.x...x.', wave: 'triangle' } });

const D = 3000, MITTE = 462, OBEN = 225, UNTEN = 700, HEIM_X = 27000, TAU = Math.PI * 2, S = Math.sin, C = Math.cos;
const MODUL = {
  energie: ['ENERGIE', '#ffcb2e', 'Energie an Bord! Auch ein eigener Server braucht einen Plan für den Stromausfall.'],
  antenne: ['ANTENNE', '#4ab8ff', 'Antenne an Bord! Mit offenen Standards können verschiedene Systeme miteinander reden.'],
  speicher: ['SPEICHER', '#ff8a3a', 'Speicher an Bord! Jetzt bestimmst du, wo deine Daten liegen.'],
  schluessel: ['VERSCHLÜSSELUNG', '#c08bff', 'Verschlüsselung an Bord! Wichtig: Der Schlüssel bleibt bei dir.'],
  ausgang: ['NOTAUSGANG', '#6fe08a', 'Notausgang an Bord! Mit einem Datenexport kannst du umziehen. Jetzt nichts wie raus!']
};
Object.assign(SIGNS, {
  raumFlug: ['Pfeiltasten: Lenk die Rakete in alle Richtungen', 'Joystick links: Lenk die Rakete in alle Richtungen'],
  raumPuls: ['X halten: Lichtpulse räumen Weltraumschrott weg', '„Puls“ halten: Lichtpulse räumen Weltraumschrott weg'],
  raumHol: ['Da schwebt ein Modul! Flieg hin und nimm es mit.', 'Da schwebt ein Modul! Flieg hin und nimm es mit.'],
  raumFels: ['Asteroiden sind zu hart für Lichtpulse. Flieg durch die Lücke!', 'Asteroiden sind zu hart für Lichtpulse. Flieg durch die Lücke!'],
  raumSog: ['Der Sogplanet zieht dich an. Flieg durch seine Ringe, das gibt Schwung!', 'Der Sogplanet zieht dich an. Flieg durch seine Ringe, das gibt Schwung!'],
  raumBahn: ['Die Antenne kreist um den Sogplaneten. Schnapp sie dir!', 'Die Antenne kreist um den Sogplaneten. Schnapp sie dir!'],
  raumMeteor: ['Meteore! Die roten Linien zeigen, wo sie gleich fliegen.', 'Meteore! Die roten Linien zeigen, wo sie gleich fliegen.'],
  raumStation: ['Fremde Umlaufbahn! Schieß mit X die drei Schlösser auf.', 'Fremde Umlaufbahn! Halte „Puls“ und schieß die drei Schlösser auf.'],
  raumWurm: ['Oben wartet ein Wurmloch. Es führt auf eine zweite Spur!', 'Oben wartet ein Wurmloch. Es führt auf eine zweite Spur!'],
  raumWind: ['Sonnenwind! Er schiebt dich zur Seite. Steuere dagegen.', 'Sonnenwind! Er schiebt dich zur Seite. Steuere dagegen.'],
  raumCode: ['Triff mit X immer das Schloss, das leuchtet.', 'Triff mit „Puls“ immer das Schloss, das leuchtet.'],
  raumBauch: ['Im Bauch der fremden Station steckt das letzte Modul.', 'Im Bauch der fremden Station steckt das letzte Modul.'],
  raumDock: ['Zuhause! Bleib im grünen Ring, bis er voll ist.', 'Zuhause! Bleib im grünen Ring, bis er voll ist.']
});
const HINWEIS = [[1250, 'raumPuls'], [3150, 'raumFels'], [4950, 'raumSog'], [11900, 'raumMeteor'], [14900, 'raumWurm'], [18450, 'raumWind'], [22800, 'raumBauch']];

// ---------- Bauplan ----------
const bauen = () => {
  const b = new Build({}), o = b.o, R = rng(77), fels = [], schrott = [], bonus = [];
  const an = (l, x, y, m) => l.push({ x, h: 0, y0: y, ...m });
  const M = (x, y, n = 5, dx = 52, arc = 0, l = o.coins) => { for (let i = 0; i < n; i++) l.push({ x: x + i * dx, h: 0, y0: y + arc * S(i / Math.max(1, n - 1) * Math.PI), b: i % 2 }); };
  const stein = (x, y, r, m = {}) => fels.push({ x, y, y0: y, r, v: R() * 6 | 0, a: R() * TAU, dr: (R() - .5) * .3, ...m });
  const tor = (x, m, gap, o = {}) => { for (const s of [-1, 1]) { let r = 56, y = m + s * (gap / 2 + r), q = x; while (y > m - 1050 && y < m + 1050) { stein(q, y, r, o); const n = 58 + R() * 26; y += s * (r + n) * .8; r = n; q = x + (R() - .5) * 60; } } };
  const muell = (x, y, art, m = {}) => schrott.push({ x, y, art, vx: -50, amp: 0, hp: 1, r: 27, ph: R() * 6, ...m });
  const spion = (x, y, amp = 90) => muell(x, y, 'spion', { amp, vx: -40, r: 30 });
  // 1 Aufbruch
  M(620, 460, 6, 54, -70); muell(1500, 440, 'platte'); muell(1690, 330, 'mutter'); muell(1700, 580, 'dose'); M(1420, 560, 5); muell(2020, 470, 'floppy'); muell(2140, 360, 'platte'); M(2060, 300, 5, 52, 60); muell(2330, 560, 'mutter');
  // 2 Asteroidentore
  tor(3650, 520, 320); M(3570, 520, 4); tor(4080, 390, 300); M(4000, 390, 4); an(o.letters, 4320, 625, { ch: 'S' }); tor(4560, 540, 285); M(4480, 540, 4);
  // 3 Sogplanet
  M(5130, 430, 9, 52, -25); M(5720, 440, 14, 72, 60);
  an(o.checks, 7000, 540);
  // 4 Schrottfeld
  muell(7500, 330, 'floppy'); muell(7560, 580, 'platte'); spion(7750, 460, 110); an(o.cages, 8050, 330, { txt: 'Backup-Regel: Drei Kopien, zwei Speicherarten, eine davon an einem anderen Ort.' }); muell(8000, 560, 'mutter'); muell(8120, 640, 'dose'); M(7850, 640, 5); spion(8260, 420, 80);
  // 5 Antenne, dann zwei Sogplaneten
  M(9700, 470, 6); M(10280, 485, 6, 60); M(10950, 470, 14, 72, -80);
  // 6 Meteorschauer
  M(12250, 560, 5, 60, 40); an(o.cages, 12800, 500, { txt: 'Serverstandort: Er ist wichtig, reicht aber nicht. Auch das Recht am Sitz des Anbieters zählt.' }); M(12500, 330, 5, 60);
  an(o.checks, 13450, 540);
  // 7 Gabelung: oben Wurmloch, unten Zickzack
  for (const [x, y, r] of [[15090, 498, 36], [15175, 504, 50], [15275, 500, 56], [15370, 506, 46]]) stein(x, y, r);
  tor(15980, 430, 300); M(15900, 430, 4, 52, 0, bonus); tor(16430, 540, 295); M(16350, 540, 4, 52, 0, bonus); muell(16620, 440, 'floppy'); tor(16900, 420, 285, { amp: 50, per: 4.4 }); M(16980, 430, 5, 52, 0, bonus); tor(17400, 510, 280, { amp: 60, per: 4.2, ph: 2 }); M(17600, 480, 6, 52, 0, bonus);
  // zweite Spur
  M(15700, D + 400, 8, 58, 130); M(16260, D + 560, 7, 58, -190); an(o.letters, 16700, D + 300, { ch: 'D' }); M(17150, D + 520, 10, 58, -90); for (const [x, y, r] of [[15900, 270, 50], [16250, 660, 56], [16480, 545, 40], [17500, 300, 52], [17760, 610, 50]]) stein(x, D + y, r, { kris: 1, amp: 20, per: 4, ph: x }); spion(17380, D + 600, 40);
  // 8 Sonnenwind
  M(18760, 520, 7); tor(19230, 470, 300); M(19400, 430, 7); an(o.letters, 19640, 290, { ch: 'S' }); tor(19880, 440, 285); M(19960, 460, 4); muell(19560, 620, 'dose');
  an(o.checks, 20350, 540);
  // 9 nach dem Codeschloss: zweiter Schauer
  M(21450, 460, 6, 56, 80); M(22150, 400, 5); an(o.cages, 22450, 420, { txt: 'Offene Formate: Eine CSV-Datei können viele Programme lesen, nicht nur eines.' });
  // 10 Bauch der Station
  M(24000, 470, 6, 62, -40); M(24820, 460, 4); M(25260, 470, 5); M(26050, 440, 8, 66, 60);
  b.x = HEIM_X + 2000; b.done(-9999);
  o.raum = {
    fels, schrott, bonus,
    planet: [{ x: 5330, y: 650, r: 105, v: 0 }, { x: 8800, y: 470, r: 84, v: 1 }, { x: 10000, y: 250, r: 95, v: 2 }, { x: 10620, y: 705, r: 105, v: 0 }, { x: 17000, y: D + 760, r: 100, v: 1 }, { x: 21950, y: 690, r: 95, v: 2 }],
    ev: [{ k: 'energie', x: 2800 }, { k: 'antenne', x: 8800 }, { k: 'speicher', x: 14250 }, { k: 'schluessel', x: 20950 }, { k: 'ausgang', x: 23650 }, { k: 'dock', x: HEIM_X }],
    regen: [{ a: 12100, b: 13000, dt: .85 }, { a: 21350, b: 22250, dt: .7, zwei: 1 }],
    wind: [{ a: 18720, b: 19180, f: -760 }, { a: 19330, b: 19800, f: 760 }, { a: 19920, b: 20180, f: -640 }],
    tunnel: { a: 23150, b: 25500, o: 205, u: 668 },
    tuer: [{ x: 24150, m: 470, g: 275, amp: 50, per: 3.6, ph: 0 }, { x: 24640, m: 440, g: 262, amp: 62, per: 3.6, ph: 2 }, { x: 25120, m: 450, g: 256, amp: 66, per: 3.4, ph: 4 }],
    wurm: { a: 15330, ay: 330, b: 18080 }
  };
  return b;
};

// ---------- Spielregeln ----------
const KREISE = [[-40, 2, 14], [0, 2, 17], [42, 1, 13], [-4, -46, 21]]; // Trefferflächen der Rakete und der Figur
const trifft = (P, x, y, r) => { for (const [a, b, q] of KREISE) { const dx = P.x + a - x, dy = P.y - 40 + b - y; if (dx * dx + dy * dy < (r + q) * (r + q)) return true; } return false; };
const trifftKasten = (P, x, y0, y1, b) => { for (const [a, d, q] of KREISE) { const cx = P.x + a, cy = P.y - 40 + d; if (cx + q > x - b && cx - q < x + b && cy + q > y0 && cy - q < y1) return true; } return false; };
const versatz = (q, t) => q.amp ? S(t / q.per * TAU + (q.ph || 0)) * q.amp : 0;
const halt = (G, e) => e.x - G.VW * .62;
const sag = (G, id, ms = 4600) => G.toast(SIGNS[id][G.touch ? 1 : 0], ms);
const grenzen = (R, x) => {
  let lo = OBEN, hi = UNTEN; const T = R.tunnel, k = x < T.a ? 1 - (T.a - x) / 420 : x > T.b ? 1 - (x - T.b) / 200 : 1;
  if (k > 0) { lo += (T.o + 80 - lo) * k; hi += (T.u - 30 - hi) * k; } const h = Math.min(1, Math.max(0, (x - HEIM_X + 700) / 400)); hi += (600 - hi) * h; return [lo, hi];
};
const zurueck = (R, x) => { // alles hinter der Fahne wieder aufbauen
  for (const q of R.schrott) if (q.x0 > x) { q.x = q.x0; q.y = q.y0; q.weg = 0; q.hp = q.hp0; q.an = 0; } for (const p of R.planet) if (p.x > x) p.fertig = 0;
  for (const e of R.ev) if (!e.fertig) { e.s = 0; e.t = 0; e.los = 0; e.n = 0; e.kugeln = []; e.schloss = [2, 2, 2]; e.weh = [0, 0, 0]; e.mx = e.x; e.my = MITTE; e.voll = 0; }
  R.meteor = []; R.licht = []; R.regenT = .4; R.schub = 0; R.puls = 0; R.takt = 0;
};
const nimm = (G, e) => {
  const R = G.w.raum, [n, col, txt] = MODUL[e.k]; e.fertig = 1; R.mod[e.k] = .001; R.flug.push({ k: e.k, x: e.mx, y: e.my, t: 0 }); G.fx('free'); G.quake(6); G.word(e.mx, e.my - 60, n + '!', col); G.burst(e.mx, e.my, 26, [col, '#fff', '#ffcb2e'], 420, 60); G.toast(txt, 5600); G.st.extra = (G.st.extra || 0) + 100; G.hudQ();
};
const step = (G, dt) => {
  const { P, w, inp } = G, R = w.raum, VW = G.VW; P.ground = false; P.on = null; P.h = 60; P.dir = 1; P.coy = 1; R.t += dt; R.weiss = Math.max(0, R.weiss - dt * 1.7);
  const altS = w.scroll, base = R.spur * D; let tempo = P.won || R.fertig ? 0 : P.x < 3000 ? 250 : P.x < 13500 ? 268 : 285; if (R.mod.ausgang && P.x < 25600) tempo = 330;
  if (R.schub > 0) { R.schub -= dt; tempo += 400 * Math.min(1, R.schub * 3); }
  let wx = 0, wy = 0; R.imWind = 0; if (!R.spur) for (const q of R.wind) if (P.x > q.a && P.x < q.b) { wy += q.f; R.imWind = Math.sign(q.f); }
  let ziel = 1e9; for (const e of R.ev) if (!e.fertig) ziel = Math.min(ziel, halt(G, e)); const rest = ziel - w.scroll; if (rest < 160) tempo *= G.clamp(rest / 160, .12, 1); if (!R.fertig && !P.won) w.scroll = Math.min(w.scroll + tempo * dt, Math.max(w.scroll, ziel));
  R.sp = (w.scroll - altS) / dt;
  // Steuern mit weicher Trägheit
  const ax = P.won ? 0 : inp.x, ay = P.won ? 0 : (inp.down ? 1 : 0) - (inp.jump ? 1 : 0), n = ax && ay ? .8 : 1; R.gas += (Math.min(1, Math.max(.35 + ax * .5 + Math.abs(ay) * .25, R.schub > 0 ? 1 : 0)) - R.gas) * Math.min(1, dt * 7);
  for (const p of R.planet) { const dx = p.x - P.x, dy = p.y - (P.y - 40), d = Math.hypot(dx, dy) || 1, RR = p.r + 235; if (d < RR && !P.won) { const k = 560 * Math.min(1, (RR - d) / 190); wx += dx / d * k; wy += dy / d * k; p.nah = .3; } p.nah = Math.max(0, (p.nah || 0) - dt); }
  if (P.lock > 0) { P.vx *= 1 - 3 * dt; P.vy *= 1 - 3 * dt; } else { P.vx += (ax * n * 1280 + wx - P.vx * 3.3) * dt; P.vy += (ay * n * 1400 + wy - P.vy * 3.3) * dt; }
  P.vy = G.clamp(P.vy, -430, 430); P.x += w.scroll - altS + P.vx * dt; P.y += P.vy * dt;
  const li = w.scroll + Math.min(150, VW * .19), re = w.scroll + VW * (VW < 900 ? .84 : .76); if (P.x < li) { P.x = li; P.vx = Math.max(0, P.vx); } if (P.x > re) { P.x = re; P.vx = Math.min(0, P.vx); }
  let [lo, hi] = grenzen(R, P.x); lo += base + 40; hi += base + 40; if (P.y < lo) { P.y += Math.min(lo - P.y, 500 * dt); P.vy = Math.max(0, P.vy); } if (P.y > hi) { P.y -= Math.min(P.y - hi, 500 * dt); P.vy = Math.min(0, P.vy); }
  P.lean += (G.clamp(P.vy / 1050 + (P.vx < -60 ? -.05 : 0), -.36, .36) - P.lean) * Math.min(1, dt * 7); P.st = P.won ? 'dance' : P.hurtT ? 'hurt' : 'push'; const cy = P.y - 40;
  if (P.won) return;
  // Lichtpulse
  if (inp.hit && P.hitT > .19) { P.hitT = 0; R.licht.push({ x: P.x + 92, y: cy + 4 + P.lean * 70, vy: P.lean * 260, t: 0 }); G.tone(1250, .09, 'square', .045, 480); }
  for (const s of R.licht) {
    s.x += (1000 + R.sp) * dt; s.y += s.vy * dt; s.t += dt; const aus = (c = '#8ff6ff') => { s.t = 9; G.burst(s.x, s.y, 5, [c, '#fff'], 200, 0, 4); };
    for (const q of R.schrott) if (q.an && !q.weg && Math.hypot(q.x - s.x, q.y - s.y) < q.r + 13) { aus(); if (--q.hp <= 0) weg(G, q); break; } if (s.t > 8) continue;
    for (const g of w.cages) if (g.open === undefined && Math.abs(g.x - s.x) < 46 && Math.abs(g.y - 36 - s.y) < 54) { aus(); G.openCage(g); }
    for (const q of R.fels) if (Math.abs(q.x - s.x) < q.r && Math.hypot(q.x - s.x, q.y - s.y) < q.r) { aus('#d8c8f0'); break; }
    for (const e of R.ev) if (e.s === 1 && !e.los) {
      if (e.k === 'speicher') { for (const m of e.kugeln) if (!m.weg && Math.hypot(m.x - s.x, m.y - s.y) < 34) { m.weg = 1; aus(); G.fx('hit'); G.burst(m.x, m.y, 10, ['#ffcb2e', '#e5322d'], 260, 0); }
        for (let i = 0; i < 3; i++) if (s.t < 8 && e.schloss[i] > 0 && s.x > e.x - 4 && s.x < e.x + 60 && Math.abs(s.y - schlossY(e, i)) < 46) { aus(); e.weh[i] = .25; if (--e.schloss[i]) G.fx('punch'); else { G.fx('hit'); G.quake(6); G.word(e.x, schlossY(e, i) - 40, 'KLACK!'); G.burst(e.x + 20, schlossY(e, i), 18, ['#ffcb2e', '#fff'], 360, 200); if (e.schloss.every(q => q < 1)) { e.los = .001; G.fx('free'); G.toast('Offen! Hol dir den Speicher zurück.', 3000); } } }
        if (s.t < 8 && s.x > e.x + 60 && s.x < e.x + 90) aus('#ff9a7a'); }
      if (e.k === 'schluessel') for (let i = 0; i < 3; i++) if (s.t < 8 && Math.abs(s.x - e.x - 70) < 30 && Math.abs(s.y - lampeY(e, i)) < 48) { aus(); if (i === folge[e.n]) { e.n++; e.weh[i] = .4; G.fx('check'); G.word(e.x + 70, lampeY(e, i) - 50, e.n + ' VON 4!', '#8be04e'); if (e.n > 3) { e.los = .001; G.fx('free'); G.quake(8); G.toast('Entschlüsselt! Nimm das Modul mit.', 3000); } } else { if (R.t - (e.falsch || -9) > 1.2) { e.falsch = R.t; G.fx('punch'); G.word(e.x + 70, lampeY(e, i) - 50, 'DAS ANDERE!', '#ff8a3a'); } } }
    }
    if (s.x > w.scroll + VW + 60) s.t = 9;
  }
  R.licht = R.licht.filter(s => s.t < 1.5);
  // Hindernisse
  for (const q of R.fels) { if (q.amp) q.y = q.y0 + versatz(q, R.t); if (Math.abs(q.x - P.x) < 190 && trifft(P, q.x, q.y, q.r * .9)) prall(G, q.x, q.y); }
  for (const p of R.planet) { if (Math.abs(p.x - P.x) < 260 && trifft(P, p.x, p.y, p.r - 4)) prall(G, p.x, p.y); const d = Math.abs(cy - p.y); if (!p.fertig && P.x > p.x && P.x < p.x + 60) { p.fertig = 1; const e = R.ev[1]; if (d < p.r + 185 && P.inv <= .9 && (p.x !== e.x || e.fertig)) { R.schub = 1.25; G.fx('spring'); G.word(P.x, P.y - 130, ['SCHWUNG!', 'WUSCH!', 'KATAPULT!'][R.sw++ % 3], '#8ff6ff'); G.plus(P.x + 40, P.y - 170, 50); G.burst(P.x - 60, cy, 18, ['#8ff6ff', '#fff', '#c08bff'], 420, 0); } } }
  if (!R.spur) for (const q of R.tuer) { const m = q.m + (R.mod.ausgang ? versatz(q, R.t) : 0); if (Math.abs(q.x - P.x) < 150 && (trifftKasten(P, q.x, -900, m - q.g / 2, 30) || trifftKasten(P, q.x, m + q.g / 2, 1800, 30))) prall(G, P.x + 60, cy < m ? cy - 60 : cy + 60); }
  for (const q of R.schrott) {
    if (q.weg) { q.weg += dt; continue; } if (!q.an) { if (q.x0 < w.scroll + VW + 90 && (q.y0 > 2000) === !!R.spur) q.an = .001; else continue; }
    q.an += dt; q.x += q.vx * dt; q.y = q.y0 + S(q.an * 1.7 + q.ph) * (q.amp || 12); if (q.x < w.scroll - 200) { q.weg = 9; continue; } if (trifft(P, q.x, q.y, q.r * .82)) { weg(G, q); G.hurt(q.x); }
  }
  for (const g of w.cages) if (g.open === undefined && Math.abs(g.x - P.x) < 80 && Math.abs(g.y - 36 - cy) < 80) G.openCage(g);
  // Meteore: erst Warnlinie, dann Flug. Positionen gelten relativ zum Bildrand
  for (const q of R.regen) if (P.x > q.a && P.x < q.b) { R.regenT -= dt; if (R.regenT <= 0) { R.regenT = q.dt; const px = P.x - w.scroll + R.sp * .0; R.meteor.push(stern(px + 20, cy)); if (q.zwei && R.takt++ % 2) R.meteor.push(stern(px + 330, cy - 60)); G.tone(900, .12, 'square', .04, 700); } }
  for (const m of R.meteor) { const u = m.t; m.t += dt; if (u < 1.05 && m.t >= 1.05) G.tone(300, .4, 'sawtooth', .07, 60); if (m.t > 1.05) { const s = (m.t - 1.05) * 1500 - 1000; m.sx = m.x + m.dx * s; m.sy = m.y + m.dy * s; if (trifft(P, m.sx + w.scroll, m.sy, 24)) G.hurt(m.sx + w.scroll); } } R.meteor = R.meteor.filter(m => m.t < 2.6);
  // Wurmloch
  const W = R.wurm; if (!R.spur && !R.durch) { const dx = W.a - P.x, dy = W.ay - cy, d = Math.hypot(dx, dy); if (d < 230 && dx > -40) { P.vy += dy / d * 700 * dt; P.vx += dx / d * 300 * dt; } if (d < 74) spring(G, 1); } if (R.spur && P.x > W.b) spring(G, 0);
  if (!R.durch && P.x > W.b) { R.durch = 1; if (!R.oben) G.st.max = R.maxU; } // Wer unten bleibt, braucht die Bits der zweiten Spur nicht
  // Module und Andocken
  for (const e of R.ev) if (!e.fertig) ereignis(G, e, dt, cy);
};
const folge = [1, 0, 2, 1], schlossY = (e, i) => MITTE + (i - 1) * 122 + S(e.t * .9) * 26, lampeY = (e, i) => MITTE + (i - 1) * 150 + S(e.t * 1.1 + i * 2) * 16;
const stern = (x, y) => { const a = 2.05 + S(x * 7 + y) * .16; return { x, y, dx: C(a), dy: S(a), t: 0, sx: -999, sy: 0 }; };
const weg = (G, q) => { q.weg = .001; G.st.schrott = (G.st.schrott || 0) + 1; G.fx('hit'); G.word(q.x, q.y - 40, ['WEG!', 'PENG!', 'SAUBER!', 'ZISCH!'][G.st.schrott % 4]); G.burst(q.x, q.y, 14, ['#ffcb2e', '#8ff6ff', '#fff'], 340, 60); for (let i = 0; i < 2; i++) G.w.coins.push({ x: q.x + (i - .5) * 34, y: q.y, yy: q.y, b: i, extra: 1, t: 9, vy: 0 }); };
const prall = (G, x, y) => { const P = G.P; if (!G.hurt(x)) return; P.lock = .2; const dy = P.y - 40 - y; P.vy = Math.abs(dy) < 20 ? -200 : Math.sign(dy) * 330; P.vx = -200; };
const spring = (G, zu) => {
  const { P, w } = G, R = w.raum, d = zu ? D : -D; G.fx('spring'); G.tone(180, .7, 'sine', .25, 1400); R.durch = 1; R.spur = zu; if (zu && !R.oben) { R.oben = 1; G.st.max = R.maxA; } R.weiss = 1; P.y += d; P.vy *= .3; P.vx = 0; R.sat.y += d; for (const f of R.flug) f.y += d; R.licht = []; R.camY += d; G.cam.y += d; P.inv = Math.max(P.inv, 1); G.word(P.x, P.y - 130, zu ? 'SPURWECHSEL!' : 'ZURÜCK!', '#c08bff'); G.burst(P.x, P.y - 40, 30, ['#c08bff', '#8ff6ff', '#fff'], 520, 0); if (zu) G.toast('Zweite Spur! Hier kreisen vergessene Datenbits.', 3400);
};
const ereignis = (G, e, dt, cy) => {
  const { P, w } = G, R = w.raum; if (!e.s) { if (w.scroll > halt(G, e) - 260 && !R.spur) { e.s = 1; e.t = 0; const h = { energie: 'raumHol', antenne: 'raumBahn', speicher: 'raumStation', schluessel: 'raumCode', dock: 'raumDock' }[e.k]; if (h) sag(G, h, 5200); e.hilfe = h; e.mahn = 14; } else return; }
  e.t += dt; if (e.hilfe && !e.los && e.t > e.mahn && !R.fertig) { e.mahn += 14; sag(G, e.hilfe, 5200); } // wer hängen bleibt, bekommt den Hinweis noch einmal
  for (let i = 0; i < 3; i++) e.weh[i] = Math.max(0, e.weh[i] - dt);
  if (e.k === 'dock') { if (R.fertig) { R.fertig += dt; if (R.fertig > 1.9 && !P.won) G.win(); return; }
    e.my = 430 + S(e.t * .8) * 95; const d = Math.hypot(P.x - e.x, cy - e.my); e.drin = d < 92 && w.scroll > halt(G, e) - 6; if (e.drin) { const v = e.voll; e.voll += dt / 2.6; if ((v * 6 | 0) !== (e.voll * 6 | 0)) G.tone(500 + e.voll * 500, .1, 'triangle', .14); } else e.voll = Math.max(0, e.voll - dt * .12);
    if (e.voll >= 1) { R.fertig = .001; P.inv = 99; G.quake(8); G.fx('free'); G.word(e.x, e.my - 120, 'EIGENE UMLAUFBAHN!', '#8be04e'); G.burst(R.sat.x, R.sat.y, 34, ['#8be04e', '#fff', '#ffcb2e'], 480, 0); } return; }
  if (e.k === 'antenne') { const p = R.planet[1], a = e.t * .95 + 2.6; e.mx = p.x + C(a) * 172; e.my = p.y + S(a) * 172; }
  else if (e.k === 'speicher' && !e.los) {
    e.mx = e.x + 130; e.my = MITTE + S(e.t * .9) * 26; e.takt = (e.takt || 0) + dt; if (w.scroll > halt(G, e) - 20 && e.takt > 2.1) { e.takt = 0; e.kugeln.push({ x: e.x - 10, y: G.clamp(cy, 280, 660), y0: e.my, t: 0 }); G.tone(200, .15, 'square', .06, 120); }
    for (const m of e.kugeln) { m.t += dt; m.x -= 250 * dt; m.yy = m.y; if (!m.weg && trifft(P, m.x, m.y, 20)) { m.weg = 1; G.hurt(m.x); } } e.kugeln = e.kugeln.filter(m => !m.weg && m.x > w.scroll - 60);
  } else if (e.k === 'schluessel' && !e.los) { e.mx = e.x + 196; e.my = MITTE; }
  else { if (e.los) { e.los += dt; e.mx += (e.x - 70 - e.mx) * Math.min(1, dt * 2.2); } e.my += (MITTE + S(e.t * 1.6) * 34 - e.my) * Math.min(1, dt * 4); }
  if ((e.k === 'speicher' || e.k === 'schluessel') && !(e.los > .3)) return; const dx = P.x - e.mx, dy = cy - 10 - e.my, d = Math.hypot(dx, dy); if (d < 78) nimm(G, e); else if (d < 170 && e.k !== 'antenne') { e.mx += dx / d * 160 * dt; e.my += dy / d * 160 * dt; }
};
const after = (G, dt) => {
  const { P, w } = G, R = w.raum; if (P.t < 5.2 && P.t > .2 && w.scroll < 1100 && !P.dead) G.bubble({ x: P.x, y: P.y - 8, txt: SIGNS.raumFlug[G.touch ? 1 : 0] });
  for (const h of HINWEIS) if (!R.gesagt[h[1]] && P.x > h[0] && P.x < h[0] + 900) { R.gesagt[h[1]] = 1; sag(G, h[1]); }
  for (const e of R.ev) if (e.fertig || e.los) e.nach = (e.nach || 0) + dt; for (const k in R.mod) R.mod[k] = Math.min(1, R.mod[k] + dt * 1.1); for (const f of R.flug) f.t += dt; if (R.flug[0]?.t > .9) { R.flug.shift(); G.fx('check'); G.burst(R.sat.x, R.sat.y, 14, ['#fff', '#8be04e'], 240, 0); }
  // Der Satellit hängt an einem Seil hinter der Rakete
  const s = R.sat; if (R.fertig) { const e = R.ev[5], k = Math.min(1, R.fertig / 1.6), q = k * k * (3 - 2 * k), a = 3.5 + R.fertig * .55, zx = e.x + 40 + C(a) * 300, zy = 640 - S(a) * -66; if (!s.x0) { s.x0 = s.x; s.y0 = s.y; } s.x = s.x0 + (zx - s.x0) * q; s.y = s.y0 + (zy - s.y0) * q - S(k * Math.PI) * 90; R.fertig += P.won ? dt : 0; }
  else { const zx = P.x - (G.VW < 900 ? 128 : 142), zy = P.y - 34 + S(G.t * 1.8) * 6; s.vx = (zx - s.x); s.x += (zx - s.x) * Math.min(1, dt * 7); s.y += (zy - s.y) * Math.min(1, dt * 4.5); }
  if (R.schub > 0 && !G.calm && Math.random() < .5) G.burst(P.x - 90, P.y - 40, 1, ['#8ff6ff', '#fff'], 90, 0, 5);
};
const cam = (G, dt) => { const { w, P, VW, VH } = G, R = w.raum, hoch = VH > VW, a = hoch ? 230 : 110, b = hoch ? 210 : 90, y = MITTE + R.spur * D - (a + (VH - a - b) / 2) + (P.dead ? 0 : (P.y - 40 - MITTE - R.spur * D) * .09); R.camY = dt ? R.camY + (y - R.camY) * Math.min(1, dt * 5) : y; G.cam.x = w.scroll; G.cam.y = R.camY; };

// ---------- Bilder ----------
const blatt = (w, h, q, fn) => { const cv = document.createElement('canvas'); cv.width = Math.ceil(w * q); cv.height = Math.ceil(h * q); const c = cv.getContext('2d'); c.scale(q, q); fn(c); return cv; };
const vorrat = {}, hole = (n, fn) => vorrat[n] ||= fn();
const glanz = (c, x, y, r, a, b = 'rgba(255,255,255,0)') => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const felsBild = v => hole('fels' + v, () => blatt(230, 230, 1.6, c => { // Radius 100 in der Mitte
  const R = rng(200 + v * 31), n = 13, p = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, r = 88 + R() * 16; p.push([C(a) * r, S(a) * r]); } c.translate(115, 115); const form = () => { c.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = p[i % n], [u, q] = p[(i + 1) % n]; i ? c.quadraticCurveTo(x, y, (x + u) / 2, (y + q) / 2) : c.moveTo((x + u) / 2, (y + q) / 2); } c.closePath(); };
  form(); c.lineJoin = 'round'; c.strokeStyle = 'rgba(214,200,255,.55)'; c.lineWidth = 12; c.stroke(); form(); const g = c.createRadialGradient(-34, -40, 10, 0, 0, 112); g.addColorStop(0, '#e2d6f4'); g.addColorStop(.45, v % 2 ? '#a996c9' : '#b79bb8'); g.addColorStop(1, '#584383'); inkPath(c, g, 6);
  c.save(); form(); c.clip(); c.fillStyle = 'rgba(40,22,86,.32)'; c.beginPath(); c.arc(0, 0, 140, 0, 7); c.arc(-30, -34, 104, 0, 7, true); c.fill();
  for (let i = 0; i < 6; i++) { const a = R() * TAU, d = R() * 66, r = 9 + R() * 15, x = C(a) * d, y = S(a) * d; c.beginPath(); c.ellipse(x, y, r, r * .8, .4, 0, 7); c.fillStyle = '#6c5794'; c.fill(); c.lineWidth = 2.6; c.strokeStyle = 'rgba(29,16,38,.75)'; c.stroke(); c.beginPath(); c.ellipse(x + 2, y + 3, r * .7, r * .5, .4, 0, 7); c.fillStyle = '#8d76b3'; c.fill(); }
  c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(-4, -4, 78, 3.5, 4.5); c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(29,16,38,.5)'; c.beginPath(); c.moveTo(20, -70); c.lineTo(8, -46); c.lineTo(24, -30); c.moveTo(-70, 26); c.lineTo(-48, 34); c.lineTo(-44, 54); c.stroke(); c.restore();
}));
const kristall = v => hole('kris' + v % 3, () => blatt(230, 230, 1.6, c => {
  c.translate(115, 115); const R = rng(400 + v % 3 * 17); for (const [a, l, b, col, hell] of [[-.9, 96, 30, '#3aa6c9', '#a8f4ff'], [.8, 92, 28, '#6a5ae0', '#cfc4ff'], [2.3, 94, 30, '#3aa6c9', '#a8f4ff'], [-2.4, 90, 28, '#a050d8', '#f0c4ff'], [0, 104, 34, '#7a68f0', '#dcd4ff'], [Math.PI, 100, 34, '#46b8d8', '#c4faff']]) { c.save(); c.rotate(a + R() * .2); c.beginPath(); c.moveTo(-b, 0); c.lineTo(-b * .8, -l * .66); c.lineTo(0, -l); c.lineTo(b * .8, -l * .66); c.lineTo(b, 0); c.closePath(); inkPath(c, G2(c, -l, 0, hell, col), 5); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(-b * .55, -8); c.lineTo(-b * .5, -l * .62); c.lineTo(0, -l * .9); c.lineTo(-b * .1, -8); c.fill(); c.restore(); }
  c.beginPath(); c.arc(0, 0, 38, 0, 7); c.fillStyle = 'rgba(160,240,255,.75)'; c.fill();
}));
const FARBE = [['#ffd98a', '#e8743a', '#8a2a5a', '#ffb35c'], ['#b8fff0', '#2fa6a0', '#1a4a86', '#7fe8d8'], ['#ffd0f0', '#c84a9c', '#4a1f86', '#ff9ad0']];
const planetBild = v => hole('planet' + v, () => blatt(280, 280, 1.8, c => { // Radius 120
  c.translate(140, 140); const [h, m, d, b] = FARBE[v], R = rng(70 + v); c.beginPath(); c.arc(0, 0, 124, 0, 7); c.strokeStyle = 'rgba(255,240,255,.45)'; c.lineWidth = 10; c.stroke(); c.beginPath(); c.arc(0, 0, 120, 0, 7); const g = c.createRadialGradient(-44, -50, 8, 0, 0, 135); g.addColorStop(0, h); g.addColorStop(.5, m); g.addColorStop(1, d); inkPath(c, g, 6); c.save(); c.clip();
  c.strokeStyle = b; c.globalAlpha = .6; c.lineCap = 'round'; for (let i = 0; i < 7; i++) { c.lineWidth = 7 + R() * 9; c.beginPath(); for (let a = 0; a < 4.4; a += .15) { const r = 22 + i * 15 + a * 6, x = C(a + i * 2.4) * r, y = S(a + i * 2.4) * r; a ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.globalAlpha = 1;
  c.fillStyle = 'rgba(25,8,60,.34)'; c.beginPath(); c.arc(0, 0, 125, 0, 7); c.arc(-26, -28, 122, 0, 7, true); c.fill('evenodd'); c.beginPath(); c.arc(0, 0, 25, 0, 7); c.fillStyle = d; c.fill(); c.beginPath(); c.arc(-2, -2, 14, 0, 7); c.fillStyle = '#1d1026'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 100, 3.5, 4.35); c.stroke(); c.restore();
}));
const erde = () => hole('erde', () => blatt(1340, 1340, 1, c => {
  c.translate(670, 670); glanz(c, 0, 0, 670, 'rgba(120,210,255,.95)', 'rgba(120,210,255,0)'); c.beginPath(); c.arc(0, 0, 600, 0, 7); const g = c.createRadialGradient(-150, -330, 40, 0, 0, 640); g.addColorStop(0, '#8fe4ff'); g.addColorStop(.45, '#2f97e0'); g.addColorStop(1, '#0d3a86'); inkPath(c, g, 6); c.save(); c.clip();
  const R = rng(9); const land = (x, y, r) => { c.fillStyle = '#3f9a52'; puff(c, x, y + 8, r, rng(x + 900), 9); c.fillStyle = '#7fd05a'; puff(c, x, y, r * .96, rng(x + 900), 9); c.fillStyle = 'rgba(230,255,150,.5)'; puff(c, x - r * .2, y - r * .16, r * .4, rng(x + 901), 7); };
  land(-300, -330, 130); land(-150, -440, 90); land(70, -470, 100); land(210, -300, 150); land(420, -240, 110); land(-420, -120, 100); land(-60, -200, 80); land(20, 60, 200); land(-260, 160, 140); land(330, 180, 160); for (let i = 0; i < 16; i++) { c.fillStyle = 'rgba(255,255,255,.85)'; const a = R() * TAU, q = 200 + R() * 370; c.save(); c.translate(C(a) * q, S(a) * q); c.scale(1.6, .55); puff(c, 0, 0, 34 + R() * 28, R, 7); c.restore(); }
  c.fillStyle = 'rgba(8,16,70,.38)'; c.beginPath(); c.arc(0, 0, 610, 0, 7); c.arc(-60, -120, 610, 0, 7, true); c.fill('evenodd'); c.restore(); c.strokeStyle = 'rgba(200,245,255,.8)'; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, 594, 3.7, 5.5); c.stroke();
}));
const himmel = (sp, hoch) => hole('himmel' + sp + hoch, () => blatt(hoch ? 420 : 800, hoch ? 900 : 450, 1, c => {
  const w = hoch ? 420 : 800, h = hoch ? 900 : 450, g = c.createLinearGradient(0, 0, w * .25, h); (sp ? ['#0c3a5e', '#1f7f94', '#5b4fc4', '#b05ad0'] : ['#12154a', '#33268a', '#7a3aa4', '#e0709a']).forEach((q, i) => g.addColorStop([0, .4, .72, 1][i], q)); c.fillStyle = g; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'screen';
  for (const [x, y, r, q] of sp ? [[.2, .3, .5, '#1fa88a'], [.75, .55, .6, '#7a4ae0'], [.5, .95, .5, '#e060c0']] : [[.18, .28, .5, '#1f4aa8'], [.7, .42, .55, '#a03a9c'], [.45, .85, .5, '#e07a5a'], [.95, .1, .4, '#1f7aa0']]) glanz(c, x * w, y * h, r * Math.max(w, h) * .8, q + 'aa', q + '00');
}));
const wolken = sp => hole('wolken' + sp, () => layer(301 + sp, (c, R) => { // Sternennebel in zwei Tönen, dazwischen Sterne
  for (let i = 0; i < 7; i++) { const x = i * 343 + R() * 120, y = i % 2 ? 180 + R() * 150 : 720 + R() * 160, r = 90 + R() * 80; c.save(); c.translate(x, y); c.rotate(-.25); c.scale(1.7, .62); c.fillStyle = sp ? 'rgba(90,240,220,.13)' : 'rgba(255,130,190,.13)'; puff(c, 0, 0, r * 1.35, R, 9); c.fillStyle = sp ? 'rgba(150,250,240,.14)' : 'rgba(255,180,160,.14)'; puff(c, 14, 8, r * .85, R, 8); c.restore(); }
  for (let i = 0; i < 230; i++) { const x = R() * LW, y = R() * LH, r = .8 + R() * R() * 2.6; c.fillStyle = ['#fff', '#ffe9b0', '#bfe8ff', '#ffd0ea'][R() * 4 | 0]; c.globalAlpha = .45 + R() * .55; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.globalAlpha = 1;
  for (let i = 0; i < 15; i++) { const x = 60 + R() * (LW - 120), y = 40 + R() * (LH - 80), r = 7 + R() * 9; c.fillStyle = '#fff'; c.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? r * .2 : r; c.lineTo(x + C(a) * q, y + S(a) * q); } c.fill(); }
}));
const fern = sp => hole('fern' + sp, () => layer(331 + sp, (c, R) => { // ferner Asteroidengürtel als Schattenriss
  for (let i = 0; i < 110; i++) { const u = R(), x = u * LW, y = 610 + S(u * TAU) * 120 + (R() - .5) * 170, r = 4 + R() * R() * 24; c.globalAlpha = .5; c.fillStyle = sp ? '#3a6fb0' : '#6a48a8'; c.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * TAU, q = r * (.78 + R() * .3); c.lineTo(x + C(a) * q, y + S(a) * q); } c.fill(); c.fillStyle = sp ? '#4f88c0' : '#7d58b4'; c.beginPath(); c.ellipse(x - r * .25, y - r * .3, r * .5, r * .3, -.5, 0, 7); c.fill(); }
}));
const riese = () => hole('riese', () => blatt(560, 360, 1.3, c => { // Ringplanet weit hinten
  c.translate(280, 180); const ring = (a, b) => { for (const [r, l, q] of [[215, 24, '#ffd9a0'], [184, 14, '#e89ab0'], [246, 9, '#c8a0e0']]) { c.beginPath(); c.ellipse(0, 0, r, r * .27, 0, a, b); c.lineWidth = l; c.strokeStyle = q; c.stroke(); } };
  c.rotate(-.24); c.globalAlpha = .9; ring(Math.PI, TAU); c.globalAlpha = 1; c.beginPath(); c.arc(0, 0, 122, 0, 7); const g = c.createRadialGradient(-44, -50, 10, 0, 0, 130); g.addColorStop(0, '#ffe6bc'); g.addColorStop(.55, '#f0906a'); g.addColorStop(1, '#8a3a84'); c.fillStyle = g; c.fill(); c.save(); c.clip(); c.globalAlpha = .35; for (let i = -4; i < 5; i++) { c.fillStyle = i % 2 ? '#fff0d0' : '#a84a7a'; c.beginPath(); c.ellipse(0, i * 27, 150, 9, 0, 0, 7); c.fill(); } c.restore(); c.globalAlpha = .9; ring(0, Math.PI);
}));
// Abstand zu fremden Stationen und Meteoren: kein Logo steht neben etwas Bösem
const FREUNDE = [[600, 'dcv', 0], [1620, 'wgkd', 1], [2640, 'etes', 2], [3660, 'v3d', 0], [4680, 'cancom', 1], [5700, 'scopevisio', 2], [6720, 'curacon', 0], [7740, 'althammer', 1], [8760, 'connext', 2], [9780, 'dvelop', 0], [18100, 'cnit', 0], [19020, 'schwarz', 2], [20350, 'avepoint', 1]];
const lampe = (c, x, y, an, col) => { c.beginPath(); c.arc(x, y, 5, 0, 7); inkPath(c, an ? col : '#4b3a5c', 2); };
const segel = (c, x, y, w, h, n = 4) => { c.beginPath(); c.roundRect(x, y, w, h, 5); inkPath(c, G2(c, y, y + h, '#5aa8f0', '#1f4aa8'), 3); c.strokeStyle = 'rgba(210,240,255,.75)'; c.lineWidth = 1.6; c.beginPath(); for (let i = 1; i < n; i++) { c.moveTo(x + w * i / n, y + 2); c.lineTo(x + w * i / n, y + h - 2); } c.moveTo(x + 2, y + h / 2); c.lineTo(x + w - 2, y + h / 2); c.stroke(); };
const freund = (c, x, y, k, art, t) => { // befreundete Satelliten tragen die Logos der Partner
  c.save(); c.translate(x, y + S(t * .8 + x * .001) * 7); c.rotate(S(t * .5 + art) * .03); const an = S(t * 4 + art) > 0;
  if (art === 0) { for (const s of [-1, 1]) { c.beginPath(); c.rect(s > 0 ? 95 : -125, -5, 30, 10); inkPath(c, '#cfd3e2', 2.4); segel(c, s > 0 ? 122 : -212, -38, 90, 76); } c.beginPath(); c.moveTo(-22, -40); c.lineTo(0, -74); c.lineTo(22, -40); inkPath(c, '#cfd3e2', 2.6); c.beginPath(); c.arc(0, -84, 25, .25, Math.PI - .25); c.closePath(); inkPath(c, '#fff', 3); c.beginPath(); c.arc(0, -90, 5, 0, 7); inkPath(c, '#ff4d94', 2); c.beginPath(); c.roundRect(-70, 34, 140, 34, 12); inkPath(c, '#ffcb2e', 3); for (const q of [-42, 0, 42]) lampe(c, q, 53, an, '#8be04e'); }
  else if (art === 1) { c.lineWidth = 34; c.strokeStyle = INK; c.beginPath(); c.ellipse(0, 6, 158, 66, 0, 0, 7); c.stroke(); c.lineWidth = 27; c.strokeStyle = '#dfe6f5'; c.stroke(); c.lineWidth = 9; c.strokeStyle = '#4ab8ff'; c.setLineDash([15, 17]); c.lineDashOffset = -t * 9; c.stroke(); c.setLineDash([]); c.beginPath(); c.roundRect(-34, -86, 68, 176, 28); inkPath(c, G2(c, -86, 90, '#fff', '#a9b4d4'), 3); c.beginPath(); c.arc(0, -86, 19, Math.PI, 0); inkPath(c, '#ff8a3a', 3); lampe(c, 0, 70, an, '#8be04e'); }
  else { c.beginPath(); c.arc(0, -34, 62, Math.PI, 0); c.closePath(); inkPath(c, 'rgba(170,236,255,.5)', 3); drawPenguin(c, -22, -36, .95, t * .5); drawPenguin(c, 24, -36, .8, t * .45 + 1); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(0, -34, 50, 3.5, 4.2); c.stroke(); c.beginPath(); c.moveTo(-128, -34); c.lineTo(128, -34); c.quadraticCurveTo(150, 10, 74, 62); c.lineTo(-74, 62); c.quadraticCurveTo(-150, 10, -128, -34); c.closePath(); inkPath(c, G2(c, -34, 62, '#a8f0d8', '#2f9a94'), 3.4); for (const q of [-48, 0, 48]) { c.beginPath(); c.moveTo(q - 12, 62); c.lineTo(q, 78 + S(t * 14 + q) * 5); c.lineTo(q + 12, 62); inkPath(c, '#ffb02e', 2.4); } }
  schild(c, k, 0, 2, 186); c.restore();
};
const kacheln = (c, im, x, VW, y, h) => { const w = LW * h / LH; x = -((x % w + w) % w); for (; x < VW; x += w) c.drawImage(im, x, y, w, h); };
const sky = G => {
  const { c, w, VW, VH, t } = G, R = w.raum, hoch = VH > VW ? 1 : 0, sp = R.spur, x = w.scroll, h = Math.max(1000, VH), y0 = (VH - h) / 2, dy = -(G.cam.y - sp * D) * .1; c.drawImage(himmel(sp, hoch), 0, 0, VW, VH);
  kacheln(c, wolken(sp), x * .05, VW, y0 + dy * .4, h);
  c.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { const f = .5 + .5 * S(t * (1.4 + i % 5 * .4) + i * 2); c.globalAlpha = f * .9; const px = ((i * 337.7 - x * .05) % VW + VW) % VW, py = i * 211.3 % VH, r = 2 + i % 3; c.fillRect(px - r * 2, py - .8, r * 4, 1.6); c.fillRect(px - .8, py - r * 2, 1.6, r * 4); } c.globalAlpha = 1;
  if (!sp) {
    const px = VW * .8 - (x - 1500) * .05, z = hoch ? .8 : 1; for (const [q, yy] of [[px, .58], [px + 1150, .3]]) if (q > -300 && q < VW + 300) c.drawImage(riese(), q - 280 * z, VH * yy - 180 * z, 560 * z, 360 * z);
    const s = VW * .82 - (x - 18600) * .13; if (s > -420 && s < VW + 420) { const sy = VH * .3; glanz(c, s, sy, 400, 'rgba(255,214,120,.85)', 'rgba(255,170,90,0)'); c.save(); c.translate(s, sy); c.rotate(G.calm ? 0 : t * .05); c.fillStyle = '#ffd24a'; c.beginPath(); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, r = i % 2 ? 84 : 106 + S(t * 2 + i) * 4; c.lineTo(C(a) * r, S(a) * r); } c.fill(); c.beginPath(); c.arc(0, 0, 78, 0, 7); c.fillStyle = '#fff3b8'; c.fill(); c.restore(); }
    const e = (x - 9000) / 17000; if (e > 0 && x < HEIM_X - 1900) { const r = 26 + e * 74, ex = VW * .9 - e * VW * .12, ey = VH * (hoch ? .6 : .72); c.drawImage(erde(), ex - r, ey - r, r * 2, r * 2); }
  } else { c.save(); c.translate(VW * .6, VH * .42); c.rotate(G.calm ? 0 : t * .06); c.lineCap = 'round'; for (let i = 0; i < 5; i++) { c.strokeStyle = `rgba(200,250,255,${.10 + i * .025})`; c.lineWidth = 34 - i * 5; c.beginPath(); for (let a = 0; a < 5; a += .25) { const r = 60 + a * 78; c.lineTo(C(a + i * 1.257) * r, S(a + i * 1.257) * r * .8); } c.stroke(); } c.restore(); }
  kacheln(c, fern(sp), x * .2, VW, y0 + dy, h);
  // Staub, der die Fahrt zeigt
  const sch = R.schub > 0 ? 1 : 0; c.strokeStyle = sch ? 'rgba(190,250,255,.75)' : 'rgba(255,255,255,.5)'; c.lineCap = 'round'; c.lineWidth = 2.4; c.beginPath(); for (let i = 0; i < 26; i++) { const px = ((i * 173.3 - x * (.8 + i % 4 * .18)) % (VW + 200) + VW + 200) % (VW + 200) - 100, py = (i * 127.1 + 40) % VH, l = (sch && !G.calm ? 90 : 5 + R.sp * .03) * (.6 + i % 3 * .3); c.moveTo(px, py); c.lineTo(px + l, py); } c.stroke();
};
// Der eigene Satellit: fehlende Teile sind nur gestrichelt zu sehen
const umriss = (c, hat, col, lw = 3) => { if (hat) inkPath(c, col, lw); else { c.setLineDash([6, 5]); c.lineWidth = 2.4; c.strokeStyle = 'rgba(255,255,255,.75)'; c.stroke(); c.setLineDash([]); } };
const satellit = (c, x, y, s, m, t, rot = 0) => {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); const z = k => m[k] >= 1;
  for (const q of [-1, 1]) { const hat = z('energie'), a = hat ? 1 : .8; c.save(); c.scale(q, 1); if (hat) { c.beginPath(); c.rect(34, -5, 20, 10); inkPath(c, '#cfd3e2', 2.4); segel(c, 52, -28 * a, 62, 56 * a, 3); } else { c.beginPath(); c.roundRect(46, -24, 60, 48, 5); umriss(c, 0); } c.restore(); }
  c.beginPath(); c.moveTo(0, -38); c.lineTo(0, -56); c.lineWidth = 6; c.strokeStyle = z('antenne') ? INK : 'rgba(255,255,255,0)'; c.stroke(); c.save(); c.translate(0, -60); c.rotate(-.35 + S(t * 1.2) * .15); c.beginPath(); c.arc(0, -4, 26, .15, Math.PI - .15); c.closePath(); umriss(c, z('antenne'), '#e8f4ff'); if (z('antenne')) { c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -20); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); c.beginPath(); c.arc(0, -22, 5, 0, 7); inkPath(c, '#4ab8ff', 2); } c.restore();
  c.beginPath(); c.moveTo(-24, -38); c.lineTo(24, -38); c.lineTo(38, -20); c.lineTo(38, 22); c.lineTo(24, 38); c.lineTo(-24, 38); c.lineTo(-38, 22); c.lineTo(-38, -20); c.closePath(); inkPath(c, G2(c, -38, 38, '#ffe28a', '#e0902e'), 3.4); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-31, 14); c.lineTo(-31, -17); c.lineTo(-21, -31); c.stroke();
  for (let i = 0; i < 3; i++) { c.beginPath(); c.roundRect(-24, -27 + i * 13, 48, 10, 3); if (z('speicher')) { inkPath(c, '#2f3a6e', 2); c.fillStyle = S(t * 6 + i * 2) > 0 ? '#8be04e' : '#ffcb2e'; c.fillRect(13, -24 + i * 13, 5, 4); } else { c.fillStyle = 'rgba(90,40,20,.25)'; c.fill(); } }
  c.beginPath(); c.roundRect(-13, 18, 26, 18, 4); if (z('ausgang')) { inkPath(c, '#2fa85a', 2.4); c.strokeStyle = '#fff'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-7, 27); c.lineTo(6, 27); c.moveTo(1, 22); c.lineTo(6, 27); c.lineTo(1, 32); c.stroke(); } else { c.fillStyle = 'rgba(90,40,20,.25)'; c.fill(); }
  if (z('schluessel')) { c.beginPath(); c.moveTo(27, -2); c.quadraticCurveTo(38, 1, 47, -3); c.quadraticCurveTo(50, 22, 34, 34); c.quadraticCurveTo(18, 22, 21, -3); c.closePath(); inkPath(c, '#a66bf0', 2.6); padlock(c, 35, 9, .22, '#ffcb2e', INK); }
  c.restore();
};
const modulBild = (c, k, x, y, t, s = 1) => {
  const [, col] = MODUL[k]; c.save(); c.translate(x, y); c.drawImage(G_schein(), -90 * s, -90 * s, 180 * s, 180 * s); c.scale(s, s); c.rotate(S(t * 1.6) * .1); c.beginPath(); c.roundRect(-36, -36, 72, 72, 15); inkPath(c, G2(c, -36, 36, '#fff', col), 4); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.roundRect(-28, -28, 56, 56, 10); c.stroke();
  if (k === 'energie') { c.beginPath(); c.moveTo(6, -24); c.lineTo(-15, 4); c.lineTo(-2, 4); c.lineTo(-7, 25); c.lineTo(16, -6); c.lineTo(3, -6); c.closePath(); inkPath(c, '#ffcb2e', 3); }
  if (k === 'antenne') { c.save(); c.rotate(-.5); c.beginPath(); c.arc(0, -2, 20, 0, Math.PI); c.closePath(); inkPath(c, '#4ab8ff', 3); c.beginPath(); c.moveTo(0, -2); c.lineTo(0, -16); c.stroke(); c.beginPath(); c.arc(0, -18, 4, 0, 7); inkPath(c, '#fff', 2); c.restore(); }
  if (k === 'speicher') for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(0, 13 - i * 12, 19, 8, 0, 0, 7); inkPath(c, i % 2 ? '#ffd0a0' : '#ff8a3a', 2.6); }
  if (k === 'schluessel') padlock(c, 0, -2, .56, '#a66bf0', INK);
  if (k === 'ausgang') { c.beginPath(); c.roundRect(-20, -21, 24, 42, 3); inkPath(c, '#2fa85a', 3); c.strokeStyle = INK; c.lineWidth = 9; c.lineCap = 'round'; for (const [q, l] of [[INK, 10], ['#fff', 5]]) { c.strokeStyle = q; c.lineWidth = l; c.beginPath(); c.moveTo(-9, 0); c.lineTo(20, 0); c.moveTo(12, -9); c.lineTo(21, 0); c.lineTo(12, 9); c.stroke(); } }
  c.restore();
};
const G_schein = () => hole('schein', () => blatt(180, 180, 1, c => glanz(c, 90, 90, 90, 'rgba(255,246,190,.95)', 'rgba(255,246,190,0)')));
const schrottBild = (c, q, t) => {
  c.save(); c.translate(q.x, q.y); if (q.art === 'spion') { c.rotate(S(t * 2 + q.ph) * .15); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 20, -6); c.lineTo(s * 52, -20); c.lineTo(s * 52, 16); c.lineTo(s * 20, 8); c.closePath(); inkPath(c, '#8a2f4a', 3); c.strokeStyle = '#e08a9a'; c.lineWidth = 2; c.beginPath(); c.moveTo(s * 36, -12); c.lineTo(s * 36, 11); c.stroke(); } c.beginPath(); c.arc(0, 0, 28, 0, 7); inkPath(c, '#e5455a', 3.6); c.beginPath(); c.arc(-4, 0, 18, 0, 7); inkPath(c, '#fff', 3); c.beginPath(); c.arc(-9, S(t * 3) * 4, 9, 0, 7); inkPath(c, '#4ab8ff', 2.4); c.beginPath(); c.arc(-11, S(t * 3) * 4, 4, 0, 7); c.fillStyle = INK; c.fill(); c.beginPath(); c.moveTo(-25, -16); c.quadraticCurveTo(-5, -29, 16, -18); c.lineWidth = 5; c.stroke(); c.beginPath(); c.moveTo(4, -27); c.lineTo(9, -44); c.lineWidth = 3; c.stroke(); lampe(c, 9, -46, S(t * 9) > 0, '#ffcb2e'); c.restore(); return; }
  c.beginPath(); c.arc(0, 0, 37, 0, 7); c.setLineDash([10, 9]); c.lineDashOffset = t * 20; c.strokeStyle = 'rgba(255,170,70,.9)'; c.lineWidth = 3; c.stroke(); c.setLineDash([]); c.rotate(t * .8 + q.ph);
  if (q.art === 'platte') { segel(c, -28, -17, 46, 34, 3); c.beginPath(); c.moveTo(18, -17); c.lineTo(30, -6); c.lineTo(20, 0); c.lineTo(29, 11); c.lineTo(18, 17); c.closePath(); inkPath(c, '#cfd3e2', 2.6); }
  if (q.art === 'mutter') { c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo(C(i * 1.047) * 26, S(i * 1.047) * 26); c.closePath(); c.moveTo(11, 0); c.arc(0, 0, 11, 0, 7, true); c.fillStyle = '#ffb35c'; c.fill('evenodd'); c.strokeStyle = INK; c.lineWidth = 3.4; c.stroke(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.moveTo(-15, -15); c.lineTo(6, -18); c.stroke(); }
  if (q.art === 'floppy') { c.beginPath(); c.roundRect(-24, -24, 48, 48, 5); inkPath(c, '#4a7ae0', 3.4); c.beginPath(); c.rect(-13, -24, 24, 16); inkPath(c, '#dfe6f5', 2.4); c.beginPath(); c.rect(-17, 1, 34, 23); inkPath(c, '#fff', 2.4); c.fillStyle = '#c9a0a0'; c.fillRect(-12, 7, 24, 3); c.fillRect(-12, 14, 17, 3); }
  if (q.art === 'dose') { c.beginPath(); c.roundRect(-17, -24, 34, 48, 9); inkPath(c, '#3fc0a0', 3.4); c.beginPath(); c.moveTo(-17, -6); c.quadraticCurveTo(0, 4, 17, -6); c.lineTo(17, 9); c.quadraticCurveTo(0, 19, -17, 9); c.closePath(); inkPath(c, '#fff', 2.2); c.beginPath(); c.ellipse(0, -22, 14, 5, 0, 0, 7); inkPath(c, '#dfe6f5', 2.4); }
  c.restore();
};
const strudel = (c, x, y, r, t, a = '#c08bff', b = '#8ff6ff') => {
  c.save(); c.translate(x, y); glanz(c, 0, 0, r * 2.1, 'rgba(190,150,255,.75)', 'rgba(190,150,255,0)'); c.scale(.72, 1); c.beginPath(); c.arc(0, 0, r, 0, 7); inkPath(c, '#160b3a', 5); c.lineCap = 'round'; for (let i = 0; i < 6; i++) { c.strokeStyle = i % 2 ? a : b; c.lineWidth = r * .12; c.beginPath(); for (let q = 0; q < 2.6; q += .2) { const d = r * (.94 - q * .33); c.lineTo(C(q + i * 1.047 - t * 2.4) * d, S(q + i * 1.047 - t * 2.4) * d); } c.stroke(); }
  c.beginPath(); c.arc(0, 0, r * 1.08, 0, 7); c.lineWidth = r * .15; c.strokeStyle = INK; c.stroke(); c.lineWidth = r * .09; c.strokeStyle = '#ffcb2e'; c.setLineDash([r * .3, r * .16]); c.lineDashOffset = t * 30; c.stroke(); c.setLineDash([]); c.restore();
};
const windBild = (c, q, G) => { // goldene Strömung mit Pfeilen in Schubrichtung
  const { t, cam, VH } = G, s = Math.sign(q.f), y0 = cam.y - 20, h = VH + 40, w = q.b - q.a; c.fillStyle = 'rgba(255,200,90,.2)'; c.save(); c.beginPath(); c.moveTo(q.a, y0); c.lineTo(q.b, y0); c.lineTo(q.b, y0 + h); c.lineTo(q.a, y0 + h); c.clip(); c.fillRect(q.a, y0, w, h);
  c.lineCap = 'round'; c.lineJoin = 'round'; for (let i = 0; i < 16; i++) { const x = q.a + 24 + i * 67 % (w - 48), l = 60 + i % 4 * 26, k = ((t * (230 + i % 5 * 40) + i * 171) % (h + 240)) - 120, y = s > 0 ? y0 + k : y0 + h - k; c.strokeStyle = i % 3 ? 'rgba(255,214,90,.8)' : 'rgba(255,255,225,.95)'; c.lineWidth = 3 + i % 3; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 13, y - s * l * .5, x, y - s * l); c.stroke(); if (i % 3 === 0) { c.beginPath(); c.moveTo(x - 13, y - s * 14); c.lineTo(x, y); c.lineTo(x + 13, y - s * 14); c.stroke(); } } c.restore();
  c.setLineDash([4, 16]); c.lineWidth = 5; c.strokeStyle = 'rgba(255,226,130,.7)'; c.beginPath(); for (const x of [q.a, q.b]) { c.moveTo(x, y0); c.lineTo(x, y0 + h); } c.stroke(); c.setLineDash([]);
};
const wandBild = () => hole('wand', () => blatt(400, 300, 1.4, c => { const R = rng(55); c.fillStyle = '#4a2a4e'; c.fillRect(0, 0, 400, 300); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const x = i * 100 + (j % 2) * 50, y = j * 100; for (const o of [0, -400]) { c.beginPath(); c.roundRect(x + 4 + o, y + 4, 92, 92, 9); inkPath(c, G2(c, y, y + 100, ['#8a5068', '#7a4664', '#94586a'][(i + j) % 3], '#583050'), 3); c.strokeStyle = 'rgba(255,200,190,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 14 + o, y + 12); c.lineTo(x + 84 + o, y + 12); c.stroke(); c.fillStyle = INK; for (const [a, b] of [[13, 13], [87, 13], [13, 87], [87, 87]]) { c.beginPath(); c.arc(x + a + o, y + b, 3, 0, 7); c.fill(); } if ((i * 3 + j) % 4 === 1) { c.beginPath(); c.roundRect(x + 26 + o, y + 36, 48, 30, 5); inkPath(c, '#2a1838', 2.4); for (let k = 0; k < 4; k++) { c.fillStyle = ['#ff6a5a', '#ffcb2e', '#ff6a5a', '#8a4a5a'][k]; c.fillRect(x + 32 + k * 10 + o, y + 44, 6, 13); } } } } }));
const tunnelBild = (c, G, vis) => {
  const { cam, VW, VH, t } = G, R = G.w.raum, T = R.tunnel; if (T.a - 200 > cam.x + VW || T.b + 200 < cam.x) return; const x0 = Math.max(T.a, cam.x - 20), x1 = Math.min(T.b, cam.x + VW + 20), alarm = R.mod.ausgang;
  c.fillStyle = 'rgba(40,18,54,.96)'; c.fillRect(x0, T.o - 4, x1 - x0, T.u - T.o + 8); // Halle
  c.save(); c.beginPath(); c.rect(x0, T.o, x1 - x0, T.u - T.o); c.clip(); for (let x = Math.floor(cam.x / 260) * 260; x < x1; x += 260) { if (x + 220 < T.a) continue; c.beginPath(); c.roundRect(x + 40, T.o + 80, 150, 300, 14); c.fillStyle = '#43284f'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#6a4266'; c.stroke(); for (let j = 0; j < 7; j++) { c.fillStyle = '#2c1938'; c.fillRect(x + 54, T.o + 98 + j * 39, 122, 27); for (let i = 0; i < 5; i++) { c.fillStyle = S(t * 3 + i * 2 + j * 5 + x) > .1 ? (alarm ? '#ff6a5a' : '#ffcb2e') : '#6a4266'; c.fillRect(x + 62 + i * 14, T.o + 108 + j * 39, 7, 7); } } } if (alarm && !G.calm) { c.fillStyle = `rgba(255,60,60,${.07 + .07 * S(t * 7)})`; c.fillRect(x0, T.o, x1 - x0, T.u - T.o); } c.restore();
  const im = wandBild(); c.save(); c.beginPath(); c.rect(T.a, cam.y - 30, T.b - T.a, T.o - cam.y + 30); c.rect(T.a, T.u, T.b - T.a, cam.y + VH + 30 - T.u); c.clip(); for (let x = Math.floor(x0 / 400) * 400; x < x1; x += 400) { for (let y = T.o; y > cam.y - 20; y -= 300) c.drawImage(im, x, y - 300, 400, 300); for (let y = T.u; y < cam.y + VH + 20; y += 300) c.drawImage(im, x, y, 400, 300); } c.restore();
  for (const [y, s] of [[T.o, -1], [T.u, 1]]) { c.beginPath(); c.rect(x0, y - (s < 0 ? 20 : 0), x1 - x0, 20); inkPath(c, '#ffb02e', 3.4); c.save(); c.beginPath(); c.rect(x0, y - (s < 0 ? 18 : -2), x1 - x0, 16); c.clip(); c.fillStyle = INK; c.beginPath(); for (let x = Math.floor(x0 / 44) * 44; x < x1; x += 44) { const q = y - (s < 0 ? 20 : 0); c.moveTo(x, q + 20); c.lineTo(x + 20, q); c.lineTo(x + 40, q); c.lineTo(x + 20, q + 20); } c.fill(); c.restore(); for (let x = Math.ceil(x0 / 300) * 300; x < x1; x += 300) { const an = S(t * 7 + x) > 0; c.beginPath(); c.arc(x, y, 11, s < 0 ? 0 : Math.PI, s < 0 ? Math.PI : TAU); inkPath(c, an ? (alarm ? '#ff4d4d' : '#ffe682') : '#7a3a4a', 3); } }
  for (const [x, s] of [[T.a, -1], [T.b, 1]]) if (vis(x, 200)) for (const [y, q] of [[T.o, -1], [T.u, 1]]) { c.beginPath(); c.moveTo(x + s * -26, y); c.lineTo(x + s * 46, y + q * 74); c.lineTo(x + s * 46, y + q * 1100); c.lineTo(x + s * -26, y + q * 1100); c.closePath(); inkPath(c, '#b0506a', 4); c.strokeStyle = '#ffb0a0'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + s * 32, y + q * 84); c.lineTo(x + s * 32, y + q * 1000); c.stroke(); }
  if (vis(T.a + 330, 400)) { c.beginPath(); c.roundRect(T.a + 130, T.o + 22, 400, 50, 9); inkPath(c, '#2a1838', 3.4); schrift(c, 'FREMDE STATION', T.a + 330, T.o + 58, 31, '#ff8a7a', 5); }
};
const tuerBild = (c, q, G) => { const R = G.w.raum, m = q.m + (R.mod.ausgang ? versatz(q, R.t) : 0), T = R.tunnel; for (const [a, b, s] of [[T.o, m - q.g / 2, -1], [m + q.g / 2, T.u, 1]]) { if (b <= a) continue; c.beginPath(); c.roundRect(q.x - 30, a, 60, b - a, 6); inkPath(c, G2(c, a, b, '#e2697a', '#9a3a5a'), 4); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(q.x - 21, a + 6, 7, Math.max(0, b - a - 12)); const y = s < 0 ? b - 26 : a; c.beginPath(); c.roundRect(q.x - 38, y, 76, 26, 6); inkPath(c, '#ffcb2e', 3.6); c.fillStyle = INK; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(q.x - 28 + i * 24, y + 23); c.lineTo(q.x - 16 + i * 24, y + 3); c.lineTo(q.x - 7 + i * 24, y + 3); c.lineTo(q.x - 19 + i * 24, y + 23); c.fill(); } } };
const stationBild = (c, e, t) => { // hält den Speicher fest, drei Schlösser davor
  const k = e.los ? Math.min(1, e.los / 1.8) : 0; if (e.nach > 3.5) return; const x = e.x + 130 + (e.nach || 0) ** 2 * 60, y = MITTE + S(e.t * .9) * 26 - (e.nach || 0) ** 2 * 90;
  c.save(); c.translate(x, y); c.rotate((e.nach || 0) * .12); for (const s of [-1, 1]) { c.beginPath(); c.roundRect(-22, s > 0 ? 160 : -250, 44, 90, 8); inkPath(c, '#7a4664', 3.4); c.beginPath(); c.arc(0, s * 252, 17, 0, 7); inkPath(c, S(t * 5 + s) > 0 ? '#ff5a5a' : '#7a2a3a', 3); }
  c.beginPath(); c.moveTo(-62, -172); c.lineTo(62, -172); c.lineTo(96, -120); c.lineTo(96, 120); c.lineTo(62, 172); c.lineTo(-62, 172); c.lineTo(-84, 120); c.lineTo(-84, -120); c.closePath(); inkPath(c, G2(c, -172, 172, '#b0607a', '#5c3052'), 5); c.strokeStyle = 'rgba(255,220,210,.5)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-72, 112); c.lineTo(-72, -116); c.lineTo(-54, -156); c.stroke();
  c.beginPath(); c.arc(4, 0, 60, 0, 7); inkPath(c, '#22112e', 4); c.beginPath(); c.roundRect(-72, -156, 152, 40, 7); inkPath(c, '#2a1838', 3); schrift(c, 'FREMDE', 4, -128, 25, '#ff8a7a', 4); c.beginPath(); c.roundRect(-72, 112, 152, 40, 7); inkPath(c, '#2a1838', 3); schrift(c, 'STATION', 4, 140, 25, '#ff8a7a', 4); c.restore();
  if (!e.los) modulBild(c, 'speicher', e.mx, e.my, t, .95); if (!e.los) { c.strokeStyle = INK; for (const [l, q] of [[9, INK], [5, '#dfa0a8']]) { c.lineWidth = l; c.strokeStyle = q; c.beginPath(); for (const d of [-36, -12, 12, 36]) { c.moveTo(e.mx - 52 + Math.abs(d) * .3, e.my + d); c.lineTo(e.mx + 52 - Math.abs(d) * .3, e.my + d); } c.stroke(); } }
  for (let i = 0; i < 3; i++) if (e.schloss[i] > 0) { const yy = schlossY(e, i), w = e.weh[i] > 0; c.strokeStyle = INK; c.lineWidth = 15; c.beginPath(); c.moveTo(e.x + 14, yy); c.lineTo(e.x + 52, yy); c.stroke(); c.strokeStyle = '#dfa0a8'; c.lineWidth = 8; c.stroke(); c.beginPath(); c.arc(e.x + 8, yy, 34 + S(t * 6 + i) * 2, 0, 7); c.strokeStyle = 'rgba(255,220,100,.85)'; c.lineWidth = 3; c.setLineDash([12, 9]); c.stroke(); c.setLineDash([]); padlock(c, e.x + 8 + (w ? S(t * 70) * 4 : 0), yy - 5, .72, w ? '#fff' : e.schloss[i] > 1 ? '#ffcb2e' : '#ff8a3a', INK); }
};
const codeBild = (c, e, t) => {
  if (e.nach > 3) return; const g = e.nach || 0; c.save(); c.globalAlpha = 1 - Math.min(1, Math.max(0, g - 1.6)); for (let i = 0; i < 3; i++) { // Strahlen vom Schloss zum Modul
    const y = lampeY(e, i), an = !e.los && i === folge[e.n], w = e.weh[i] > 0; if (!e.los) { c.strokeStyle = an ? 'rgba(255,226,90,.8)' : 'rgba(192,139,255,.4)'; c.lineWidth = an ? 7 : 4; c.beginPath(); c.moveTo(e.x + 70, y); c.lineTo(e.mx, e.my); c.stroke(); }
    const oy = y + (i - 1) * g * g * 130; if (an) c.drawImage(G_schein(), e.x - 30, oy - 100, 200, 200); c.beginPath(); for (let k = 0; k < 6; k++) c.lineTo(e.x + 70 + C(k * 1.047 + .52) * 46, oy + S(k * 1.047 + .52) * 46); c.closePath(); inkPath(c, w ? '#fff' : an ? '#ffe25a' : '#5a4a8c', 4.6); padlock(c, e.x + 70, oy - 7, .7, an ? '#fff8d8' : '#8d7ab8', INK);
  } c.restore(); if (!e.los) { modulBild(c, 'schluessel', e.mx, e.my, t, .95); c.save(); c.translate(e.mx, e.my); for (const s of [-1, 1]) { c.save(); c.rotate(t * .7 * s); c.scale(1, .5); c.beginPath(); c.arc(0, 0, 66, 0, 7); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#c08bff'; c.stroke(); c.restore(); } c.restore(); }
};
const heimBild = (c, G) => { // Erde, Heimatstation und Umlaufbahn
  const { t, VW, VH, w } = G, hoch = VH > VW, R = w.raum, e = R.ev[5]; c.drawImage(erde(), e.x + 40 - 670, 655 - 70, 1340, 1340); c.save(); c.setLineDash([16, 12]); c.lineDashOffset = -t * 14; c.lineWidth = 4; c.strokeStyle = 'rgba(190,255,190,.85)'; c.beginPath(); c.ellipse(e.x + 40, 640, 300, 66, 0, 0, 7); c.stroke(); c.restore();
  const x = hoch ? e.x + 30 : e.x + Math.min(330, VW * .38 - 190), y = hoch ? 850 : 262, z = hoch ? .8 : .92; c.save(); c.translate(x, y + S(t * .7) * 6); c.scale(z, z); for (const s of [-1, 1]) { c.beginPath(); c.rect(s > 0 ? 116 : -146, -8, 30, 16); inkPath(c, '#cfd3e2', 3); segel(c, s > 0 ? 140 : -196, -66, 56, 132, 2); }
  c.beginPath(); c.roundRect(-46, -128, 92, 250, 34); inkPath(c, G2(c, -128, 122, '#fff', '#9fb4dc'), 4); c.beginPath(); c.arc(0, -124, 34, Math.PI, 0); c.closePath(); inkPath(c, '#d24600', 4); c.beginPath(); c.moveTo(0, -158); c.lineTo(0, -186); c.lineWidth = 5; c.stroke(); lampe(c, 0, -190, S(t * 5) > 0, '#8be04e'); for (const q of [-22, 22]) { c.beginPath(); c.arc(q, -88, 13, 0, 7); inkPath(c, '#ffe682', 3); } c.beginPath(); c.roundRect(-120, 62, 240, 34, 15); inkPath(c, '#0076c0', 4); for (const q of [-88, -44, 0, 44, 88]) { c.beginPath(); c.arc(q, 79, 7, 0, 7); inkPath(c, S(t * 3 + q) > 0 ? '#ffe682' : '#8fd8f0', 2); } schild(c, 'finsoz', 0, 0, 224); c.restore();
};
const ringBild = (c, e, R, t) => { if (R.fertig) return; const x = e.x, y = e.my || MITTE; c.save(); c.translate(x, y); c.drawImage(G_schein(), -170, -170, 340, 340); c.lineWidth = 26; c.strokeStyle = INK; c.beginPath(); c.arc(0, 0, 122, 0, 7); c.stroke(); c.lineWidth = 18; c.strokeStyle = '#e8f4ff'; c.stroke(); c.strokeStyle = '#2f6a4a'; c.lineWidth = 9; c.stroke(); c.lineCap = 'round'; c.strokeStyle = '#8be04e'; c.lineWidth = 11; c.beginPath(); c.arc(0, 0, 122, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(.001, Math.min(1, e.voll || 0))); c.stroke(); for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * Math.PI / 2 + .785); c.beginPath(); const q = 98 + S(t * 5) * 5; c.moveTo(q, 0); c.lineTo(q + 15, -11); c.lineTo(q + 15, 11); c.closePath(); inkPath(c, e.drin ? '#8be04e' : '#ffcb2e', 2.6); c.restore(); } c.restore(); };

const back = (G, vis) => {
  const { c, w, t, cam, VW, VH } = G, R = w.raum, yv = (y, m) => y > cam.y - m && y < cam.y + VH + m;
  if (!R.spur) { const hoch = VH > VW, z = hoch ? 1 : .86;
    for (const q of R.wind) if (q.b > cam.x && q.a < cam.x + VW) windBild(c, q, G);
    for (const [p, k, art] of FREUNDE) { const sx = (p - w.scroll - VW / 2) * .55 + VW / 2; if (sx > -260 && sx < VW + 260) { c.save(); c.translate(cam.x + sx, cam.y + (hoch ? VH * .745 : 205)); c.scale(z, z); freund(c, 0, 0, k, art, t); c.restore(); } }
    if (vis(HEIM_X, 900)) heimBild(c, G); tunnelBild(c, G, vis); }
  for (const p of R.planet) if (vis(p.x, 380) && yv(p.y, 380)) {
    c.save(); c.translate(p.x, p.y); const nah = p.nah > 0; for (let i = 0; i < 4; i++) { const k = 1 - ((t * .28 + i / 4) % 1), r = p.r + 14 + k * 200; c.globalAlpha = Math.min(1, (1 - k) * 3) * Math.min(1, k * 4) * (nah ? .95 : .6); c.strokeStyle = nah ? '#8ff6ff' : FARBE[p.v][3]; c.lineWidth = 3 + (1 - k) * 4; c.setLineDash([r * .5, r * .16]); c.lineDashOffset = t * 60; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); } c.setLineDash([]); c.globalAlpha = 1;
    const z = p.r / 120; c.save(); c.rotate(-t * .25); c.drawImage(planetBild(p.v), -140 * z, -140 * z, 280 * z, 280 * z); c.restore(); const s = p.y - 0 > cam.y + VH - 250 ? -1 : 1; schrift(c, 'SOGPLANET', 0, s > 0 ? p.r + 34 : -p.r - 18, 22, '#fff', 6); c.restore();
  }
  if (!R.spur && !R.durch && vis(R.wurm.a, 260)) { strudel(c, R.wurm.a, R.wurm.ay, 88, t); schrift(c, 'WURMLOCH', R.wurm.a, R.wurm.ay - 106, 24, '#e6d0ff', 6); } if (vis(R.wurm.b, 360)) strudel(c, R.wurm.b + 60, MITTE + (R.spur ? D : 0), R.spur ? 150 : 88, t, '#ffcb2e', '#ff7ab8');
  for (const q of R.fels) if (vis(q.x, q.r + 20) && yv(q.y, q.r + 20)) { const z = q.r / 100; c.save(); c.translate(q.x, q.y); c.rotate(q.a + t * q.dr); c.drawImage(q.kris ? kristall(q.v) : felsBild(q.v), -115 * z, -115 * z, 230 * z, 230 * z); c.restore(); }
  if (R.spur) return; for (const k of w.checks) if (vis(k.x)) { c.save(); c.translate(k.x, k.y + 24); c.scale(.62, .36); c.drawImage(felsBild(1), -115, -115, 230, 230); c.restore(); }
  for (const g of w.cages) if (g.open === undefined && vis(g.x)) { c.save(); c.translate(g.x, g.y - 38); c.drawImage(G_schein(), -100, -100, 200, 200); c.beginPath(); c.arc(0, 0, 66, 0, 7); c.fillStyle = 'rgba(170,236,255,.22)'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); c.strokeStyle = '#d8f8ff'; c.lineWidth = 3; c.stroke(); c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 56, 3.4, 4.3); c.stroke(); c.restore(); }
  for (const e of R.ev) { if (!e.s && !e.fertig) { if (e.k === 'dock' && vis(e.x, 300)) ringBild(c, e, R, t); if (e.k === 'speicher' && vis(e.x, 300)) stationBild(c, e, t); if (e.k === 'schluessel' && vis(e.x, 300)) codeBild(c, e, t); continue; }
    if (e.k === 'speicher') stationBild(c, e, t); if (e.k === 'schluessel') codeBild(c, e, t); if (e.k === 'dock') { ringBild(c, e, R, t); continue; } if (!e.fertig && (e.los || !['speicher', 'schluessel'].includes(e.k))) { modulBild(c, e.k, e.mx, e.my, t); schrift(c, MODUL[e.k][0], e.mx, e.my + 66, 22, '#fff', 6); } }
  for (const q of R.tuer) if (vis(q.x)) tuerBild(c, q, G);
};
const flamme = (c, x, y, l, t) => { for (const [k, b, col] of [[1, 17, '#ff6a1f'], [.68, 12, '#ffb02e'], [.36, 7, '#fff6c8']]) { const q = l * k * (1 + S(t * 47 + k * 5) * .1); c.beginPath(); c.moveTo(x, y - b); c.quadraticCurveTo(x - q * .55, y - b * 1.25, x - q, y + S(t * 31) * 3); c.quadraticCurveTo(x - q * .55, y + b * 1.25, x, y + b); c.closePath(); if (k === 1) inkPath(c, col, 3.4); else { c.fillStyle = col; c.fill(); } } };
const rakete = (c, t, gas) => {
  flamme(c, -78, 2, 26 + gas * 62, t); c.beginPath(); c.moveTo(-46, -14); c.lineTo(-90, -40); c.quadraticCurveTo(-88, -14, -76, -4); c.closePath(); inkPath(c, '#d24600', 3.4);
  c.beginPath(); c.moveTo(-82, -11); c.lineTo(-66, -15); c.lineTo(-66, 19); c.lineTo(-82, 15); c.closePath(); inkPath(c, '#5b6b80', 3.2);
  c.beginPath(); c.moveTo(-70, -14); c.bezierCurveTo(-30, -27, 34, -25, 62, -10); c.quadraticCurveTo(74, -4, 86, 2); c.quadraticCurveTo(74, 9, 62, 14); c.bezierCurveTo(34, 29, -30, 30, -70, 18); c.quadraticCurveTo(-75, 2, -70, -14); c.closePath(); inkPath(c, G2(c, -25, 29, '#ffffff', '#b9c4e4'), 3.8);
  c.save(); c.clip(); c.fillStyle = '#d8232a'; c.beginPath(); c.moveTo(56, -30); c.quadraticCurveTo(48, 2, 56, 34); c.lineTo(100, 34); c.lineTo(100, -30); c.fill(); c.fillStyle = '#0076c0'; c.fillRect(-58, -30, 11, 64); c.fillStyle = 'rgba(30,20,70,.2)'; c.fillRect(-90, 14, 190, 20); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(66, -7, 9, 3, .4, 0, 7); c.fill(); c.restore();
  c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.moveTo(55, -13); c.quadraticCurveTo(48, 2, 55, 18); c.stroke(); schrift(c, 'SDS', -23, 11, 19, '#ffcb2e', 4.6);
  c.beginPath(); c.moveTo(-42, 17); c.lineTo(-86, 44); c.quadraticCurveTo(-86, 20, -74, 8); c.closePath(); inkPath(c, '#ff7a2e', 3.4);
};
const HALTUNG = { push: [.42, -.25, 6], hurt: [-.35, 0, 0], dance: [0, 0, 0] };
const bein = (c, d, x, y, vorn) => { // Knie nach vorn, Fuß hinter dem Rumpf
  const f = vorn ? 0 : -.25, haut = f ? shade(d.skin, f * .6) : d.skin, hose = f ? shade(d.pants, f) : d.pants, kx = x + 25, ky = y + 11, fx = x + 13, fy = y + 37;
  limb(c, kx, ky, fx, fy, -2, d.hose === 'kurz' ? 9 : 12, d.hose === 'kurz' ? haut : hose); if (d.hose === 'kurz') limb(c, (kx + fx * 2) / 3, (ky + fy * 2) / 3, fx, fy, 0, 9, '#fff6e2'); limb(c, x, y, kx, ky, 3, 14, hose); c.save(); c.scale(.8, .8); daveShoe(c, (fx + 1) / .8, (fy + 13) / .8, .2, d); c.restore();
};
const figur = G => {
  const { c, P, t, w, dave: d } = G, R = w.raum, s = .82, st = P.dead ? 'hurt' : P.st, [lean, hr, plus] = HALTUNG[st] || HALTUNG.push; const sa = R.sat;
  if (!P.dead) { // Seil und Satellit
    if (!R.fertig) { c.strokeStyle = INK; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(P.x - 78, P.y - 38); c.quadraticCurveTo((P.x - 78 + sa.x) / 2, Math.max(P.y - 38, sa.y) + 24, sa.x + 26, sa.y); c.stroke(); c.lineWidth = 2.6; c.strokeStyle = '#ffcb2e'; c.stroke(); }
    satellit(c, sa.x, sa.y, R.fertig ? .62 + Math.min(1, R.fertig / 1.6) * .4 : .62, R.mod, t, R.fertig ? .12 : G.clamp((P.y - 34 - sa.y) / 300, -.3, .3));
  }
  c.save(); c.translate(P.x, P.y - 40); c.rotate(P.dead ? P.dead * 7 : P.lean + (R.weiss > .3 && !G.calm ? (R.weiss - .3) * 9 : 0)); const hip = -30 * d.legs + plus;
  bein(c, d, 1, -20, 0); c.save(); c.beginPath(); c.rect(-120, -260, 260, 242); c.clip(); G.figur(-6, -20 - hip * s, s, { st }); c.restore(); rakete(c, t, R.gas);
  c.strokeStyle = INK; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(36, -21); c.lineTo(31, -40); c.stroke(); c.lineWidth = 4; c.strokeStyle = '#ffcb2e'; c.stroke(); bein(c, d, -2, -17, 1);
  c.save(); c.translate(-6, -20); c.scale(s, s); c.rotate(lean); c.translate(1, -34); c.rotate(hr); c.scale(d.head, d.head); c.beginPath(); c.arc(4, -28, 42, 0, 7); c.fillStyle = 'rgba(190,240,255,.2)'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5.4; c.stroke(); c.strokeStyle = '#eafcff'; c.lineWidth = 2.6; c.stroke(); c.lineWidth = 5; c.beginPath(); c.arc(4, -28, 34, -2.6, -1.8); c.stroke(); c.restore(); c.restore();
};
const front = (G, vis) => {
  const { c, w, t, cam, VW, VH, P } = G, R = w.raum;
  for (const q of R.schrott) if (q.an && !q.weg && vis(q.x)) schrottBild(c, q, t);
  const e = R.ev[2]; if (e.s && !e.los) for (const m of e.kugeln) { c.save(); c.translate(m.x, m.y); c.rotate(m.t * 4); c.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, r = i % 2 ? 19 : 28; c.lineTo(C(a) * r, S(a) * r); } c.closePath(); inkPath(c, '#e5455a', 3.4); c.rotate(-m.t * 4); padlock(c, 0, -3, .36, '#ffcb2e', INK); c.restore(); }
  for (const s of R.licht) { c.lineCap = 'round'; for (const [l, q] of [[15, 'rgba(90,220,255,.45)'], [8, '#8ff6ff'], [3.5, '#fff']]) { c.lineWidth = l; c.strokeStyle = q; c.beginPath(); c.moveTo(s.x - 22, s.y - s.vy * .02); c.lineTo(s.x + 10, s.y); c.stroke(); } }
  for (const f of R.flug) { const k = Math.min(1, f.t / .9), q = k * k * (3 - 2 * k); modulBild(c, f.k, f.x + (R.sat.x - f.x) * q, f.y + (R.sat.y - f.y) * q - S(k * Math.PI) * 120, t, 1 - q * .62); }
  for (const m of R.meteor) { const x = m.x + cam.x; if (m.t < 1.05) { const k = m.t / 1.05, an = G.calm || S(m.t * 24) > -.4; c.lineCap = 'butt'; c.strokeStyle = `rgba(255,70,80,${.16 + k * .12})`; c.lineWidth = 48; c.beginPath(); c.moveTo(x - m.dx * 1400, m.y - m.dy * 1400); c.lineTo(x + m.dx * 1200, m.y + m.dy * 1200); c.stroke(); if (an) { c.strokeStyle = '#ff5a62'; c.lineWidth = 5; c.setLineDash([26, 16]); c.lineDashOffset = -t * 240; c.stroke(); c.setLineDash([]); } const l = (m.y - cam.y - (VH > VW ? 490 : 150)) / m.dy, ax = Math.min(cam.x + VW - 50, x - m.dx * l); c.save(); c.translate(ax, m.y - m.dy * l); c.beginPath(); c.moveTo(0, -30); c.lineTo(29, 21); c.lineTo(-29, 21); c.closePath(); inkPath(c, '#ffcb2e', 4); schrift(c, '!', 0, 16, 34, '#fff', 6); c.restore(); }
    else { c.save(); c.translate(m.sx + cam.x, m.sy); c.rotate(Math.atan2(m.dy, m.dx)); for (const [l, b, q] of [[230, 27, 'rgba(255,110,40,.75)'], [150, 19, '#ffb02e'], [80, 11, '#fff3b0']]) { c.fillStyle = q; c.beginPath(); c.moveTo(6, -b); c.quadraticCurveTo(-l * .4, -b * .8, -l, 0); c.quadraticCurveTo(-l * .4, b * .8, 6, b); c.fill(); } c.rotate(m.t * 9); c.drawImage(felsBild(2), -33, -33, 66, 66); c.restore(); } }
};
const hud = G => { // weißer Blitz beim Spurwechsel, Streifen bei Schwung
  const { c, w, VW, VH } = G, R = w.raum; if (R.weiss > 0) { c.fillStyle = `rgba(236,222,255,${Math.min(G.calm ? .5 : .92, R.weiss * R.weiss)})`; c.fillRect(0, 0, VW, VH); }
};
neueWelt({
  id: 'raum', kind: 'Mit der Rakete durchs All', name: 'Sternenkurs', song: 'raum', theme: 'raum', par: 135, intro: 'Unsere Daten kreisen in fremder Umlaufbahn. Dave sammelt fünf Module für den eigenen Satelliten.',
  won: 'Der eigene Satellit kreist in der eigenen Umlaufbahn. Dave bestimmt den Kurs und kann ihn jederzeit ändern.',
  quest: w => { const n = w.raum.mod ? Object.keys(w.raum.mod).length : 0; return n < 5 ? `Satellit: ${n} von 5 Modulen` : 'Satellit nach Hause bringen'; },
  make: bauen,
  mod: {
    start: { x: 300, y: 500 }, noGround: 1, noGoo: 1, noFront: 1, frei: 1, unten: 1, label: () => ['Puls', 'Hoch'],
    init(G) {
      for (let i = 0; i < 6; i++) { felsBild(i); kristall(i); planetBild(i % 3); } const hoch = G.VH > G.VW ? 1 : 0; for (const q of [0, 1]) { himmel(q, hoch); wolken(q); fern(q); } erde(); riese(); wandBild(); G_schein(); // alles vorab malen, damit unterwegs nichts ruckelt
      const w = G.w, R = w.raum; Object.assign(R, { t: 0, mod: {}, flug: [], gesagt: {}, spur: 0, durch: 0, weiss: 0, schub: 0, gas: .4, sp: 0, sw: 0, camY: 0, sat: { x: 150, y: 460 }, licht: [], meteor: [] });
      for (const q of R.schrott) { q.x0 = q.x; q.y0 = q.y; q.hp0 = q.hp; } R.maxA = w.coins.length; R.maxU = R.maxA - w.coins.filter(q => q.y > 2000).length; for (const q of R.bonus) w.coins.push({ x: q.x, y: q.y0, yy: q.y0, x0: q.x, b: q.b, extra: 1, t: 9, vy: 0 });
    },
    spawn(G, i) {
      const { P, w } = G, R = w.raum; R.spur = 0; R.fertig = 0; R.durch = P.x > R.wurm.b ? 1 : 0; w.scroll = i < 0 ? 0 : P.x - G.VW * .3; if (i < 0) P.x = G.VW * .28; P.lean = 0; P.vx = P.vy = 0; R.sat.x = P.x - 142; R.sat.y = P.y - 34; R.flug = []; zurueck(R, i < 0 ? 0 : P.x);
      // Start an einer späteren Fahne: frühere Module sind schon an Bord
      for (const e of R.ev) if (e.x < P.x - 300 && !e.fertig) { e.fertig = 1; e.nach = 9; R.mod[e.k] = 1; } G.hudQ();
    },
    step, after, cam, sky, back, front, figur, hud, check: (G, k) => !G.w.raum.spur && G.P.x > k.x - 20
  }
});
}
