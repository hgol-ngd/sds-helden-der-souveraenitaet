// Campingplatz-Schlange: Dave zieht mit dem Wohnwagen los und zäunt Fläche ein. Wer einen Bogen vom Zaun bis zurück zum Zaun fährt, sichert alles,
// was die unsouveräne Schlange nicht mehr erreicht. Beißt sie in die offene Schnur, kostet das ein Herz. Drei Plätze sind das Ziel. Alles Eigene liegt in G.w.sl.
(() => { // eigener Bereich, damit sich keine Namen mit den übrigen Dateien beißen
let NU = 44, NV = 24; const INNEN = () => (NU - 2) * (NV - 2), FN = '"Lilita One",Impact,sans-serif', S = Math.sin; // Feld: NU lang, NV kurz, zusammen immer rund 1056 Felder. Im Hochformat wird es anders herum gezeichnet. Bei Touch passt sich die Form je Platz dem Bildschirm an
const RD = [ // len: Länge der Schlange, ruhig/jagd: Felder je Sekunde, merkt: Sekunden bis sie loslegt, dauer: Jagdzeit, pause: Verschnaufen
  { n: 'Zeltwiese', ziel: 55, len: 7, ruhig: 4.2, jagd: 5, merkt: 1.8, dauer: 4, pause: 2.6, frech: 0, vk: ['deal'], dinge: ['safe', 'router', 'akte'] },
  { n: 'Seeplatz', ziel: 60, len: 9, ruhig: 4.6, jagd: 5.6, merkt: 1.5, dauer: 5, pause: 2.1, frech: .35, vk: ['gratis', 'billig'], dinge: ['plan', 'stamm', 'tablet'] },
  { n: 'Waldrand', ziel: 65, len: 11, ruhig: 5, jagd: 6.2, merkt: 1.2, dauer: 5.5, pause: 1.7, frech: .5, vk: ['paket', 'preis'], dinge: ['doku', 'hilfe', 'abrech'] }
];
const VK = { deal: ['Herr Großdeal', 'NUR HEUTE!'], gratis: ['Herr Allesgratis', 'ALLES GRATIS!'], billig: ['Herr Billigmodell', 'SUPERBILLIG!*'], paket: ['Herr Rundumpaket', 'ALLES IN EINEM!'], preis: ['Herr Wolkenpreis', 'IMMER HÖHER!'] };
const VB = {}; for (const k in VK) VB[k] = bild(`img/basar/${k}.webp`);
const DING = {
  safe: ['Passwort-Safe', 'Jeder Zugang hat sein eigenes, langes Passwort.'], router: ['Eigenes Netz', 'Gäste surfen getrennt von den Klientendaten.'], akte: ['Klientenakte', 'Du weißt, wo sie liegt und wer sie lesen darf.'],
  plan: ['Notfallplan', 'Auch auf Papier, falls gar nichts mehr geht.'], stamm: ['Stammdaten', 'In einem offenen Format ziehen sie jederzeit mit um.'], tablet: ['Offene App', 'Läuft auf Geräten verschiedener Hersteller.'],
  doku: ['Pflegedoku', 'Bleibt auch nach einem Anbieterwechsel lesbar.'], hilfe: ['Hilfe im Team', 'Wissen im Haus macht unabhängig.'], abrech: ['Abrechnung', 'Der Export ist getestet, nicht nur versprochen.']
};
const TIPP = [
  'Grenzen ziehen: Leg fest, welche Daten euer Haus nie verlassen dürfen.',
  'Schritt für Schritt: Sichere erst einen Bereich ganz, bevor du den nächsten angehst.',
  'Abhängigkeit wächst leise: Prüf jedes Jahr, welchen Anbieter ihr kaum noch ersetzen könntet.'
];
Object.assign(THEMES, { schlange: { ...THEMES.camp, sky: ['#4b2a7a', '#6fa52b', '#a8d84a'] } }); SCENES.schlange = () => [];
const txt = (c, s, x, y, px, col = '#fff', rand = INK, a = 'center') => { c.font = px + 'px ' + FN; c.textAlign = a; c.lineJoin = 'round'; if (rand) { c.strokeStyle = rand; c.lineWidth = px * .22; c.strokeText(s, x, y); } c.fillStyle = col; c.fillText(s, x, y); };
const id = (u, v) => v * NU + u, uv = i => [i % NU, i / NU | 0], VIER = [[1, 0], [-1, 0], [0, 1], [0, -1]], drin = (u, v) => u >= 0 && v >= 0 && u < NU && v < NV, zufall = a => a[Math.random() * a.length | 0];
const milde = G => G.P.max > 3 ? .8 : 1; // leichter Modus: alles etwas langsamer

neueWelt({
  id: 'schlange', kind: 'Fläche einzäunen', name: 'Campingplatz-Schlange', song: 'schlange', theme: 'schlange', par: 240,
  intro: 'Zäun mit dem Wohnwagen den Campingplatz ein! Die unsouveräne Schlange will dich und deine Daten fressen.',
  won: 'Alle drei Plätze gehören dir! Wer seinen Bereich Stück für Stück absteckt, lässt der Abhängigkeit keinen Raum.',
  quest: w => { const T = w.sl; if (!T || T.hoch) return ''; const n = Math.min(2, T.rd); return T.knapp ? `Platz ${n + 1}: ${T.ende ? 100 : T.pct} von ${RD[n].ziel} %` : `Platz ${n + 1} von 3`; }, // im Hochformat steht alles im Balken
  make: () => { const b = new Build({}); for (const q of 'SDS') b.letter(50000, 0, q); for (const q of TIPP) b.cage(50000, 0, q); for (let i = 1; i < 4; i++) b.check(50000 + i); b.flat(400).gap(60000); return b.done(100); },
  mod: {
    noGround: 1, noGoo: 1, noFront: 1, frei: 1, unten: 1, zaun: 1, start: { x: 0, y: 500 }, label: G => [G.w.sl?.hupe > 0 ? 'Lädt' : 'Hupe', ''],
    hilfe: t => t ? 'Joystick: in alle vier Richtungen fahren. Zurückfahren rollt die Schnur wieder auf. Hupe: Die Schlange erstarrt kurz und spuckt gefressene Daten aus.' : 'Pfeile oder WASD: in alle vier Richtungen fahren. Zurückfahren rollt die Schnur wieder auf. X oder J: hupen, dann erstarrt die Schlange kurz und spuckt gefressene Daten aus. Ton: M.',
    init(G) { G.st.max = 48; G.w.sl = { rd: 0, pct: 0, hint: 0, fl: [] }; },
    spawn(G, i) { const T = G.w.sl; if (T.g && T.rd === i + 1) wieder(G); else neuerPlatz(G, Math.min(2, i + 1)); G.P.inv = .8; },
    cam(G) { G.cam.x = G.cam.y = 0; }, check: (G, k) => G.w.sl.rd + (G.w.sl.ende ? 1 : 0) > G.w.checks.indexOf(k),
    step, after, sky, back, figur, hud
  }
});

// ---------- Platz vorbereiten ----------
function raum(G) { // freie Fläche: oben Platz für die Anzeige, unten für den Balken und im Hochformat für die Handyknöpfe. knapp: Handy quer, da steht der Stand oben statt im Balken
  const { VW, VH } = G, hoch = VH > VW, z = VH / innerHeight, knapp = !hoch && G.touch && innerHeight <= 480, o = hoch ? Math.max(100, 106 * z) : knapp ? 54 * z : Math.max(74, 54 * z); return { hoch, knapp, o, b: VW - (hoch ? 24 : 36), h: VH - o - (hoch ? 60 + (G.touch ? 158 * z : 20) : knapp ? 14 : 50) };
}
function form(G) { // Feldform für den nächsten Platz
  const R = raum(G); if (!G.touch && !R.hoch) { NU = 44; NV = 24; return; } NV = Math.round(Math.sqrt(1056 / G.clamp(R.hoch ? R.h / R.b : R.b / R.h, 1, 2.2))); NU = Math.round(1056 / NV);
}
function lage(G) { // so groß wie möglich
  const { VW } = G, T = G.w.sl, { hoch, knapp, o, b, h } = raum(G), c = hoch ? Math.min(b / NV, h / NU) : Math.min(b / NU, h / NV); if (T.knapp !== knapp || T.hoch !== hoch) { T.knapp = knapp; T.hoch = hoch; G.hudQ(); }
  if (T.c !== c || T.lh !== hoch) T.neu = 1; T.lh = hoch; T.c = c; T.hoch = hoch; T.b = (hoch ? NV : NU) * c; T.h = (hoch ? NU : NV) * c; T.x = (VW - T.b) / 2; T.y = o;
}
const ort = (T, u, v) => T.hoch ? [T.x + (v + .5) * T.c, T.y + (u + .5) * T.c] : [T.x + (u + .5) * T.c, T.y + (v + .5) * T.c]; // Feld (auch Bruchteile) zu Bildpunkt
function neuerPlatz(G, n) {
  const T = G.w.sl, { w } = G, R = RD[n]; form(G); lage(G); const M = NU >> 1; Object.assign(T, { rd: n, pct: 0, ende: 0, g: new Uint8Array(NU * NV), spur: [], frisch: [], ft: 9, hupe: 0, welle: 9, neu: 1, jagdT: 0, tap: null, raus: 0, sagt: 3 });
  for (let u = 0; u < NU; u++) T.g[id(u, 0)] = T.g[id(u, NV - 1)] = 1; for (let v = 0; v < NV; v++) T.g[id(0, v)] = T.g[id(NU - 1, v)] = 1;
  stell(T, [M, NV - 1], Array.from({ length: R.len }, (_, i) => [M + 5 - i, 7]));
  const belegt = [], platz = (ab, rand = 3) => { for (let i = 0; i < 400; i++) { const u = rand + Math.random() * (NU - 2 * rand) | 0, v = rand + Math.random() * (NV - 2 * rand) | 0, a = i > 250 ? 2 : ab; if (Math.abs(v - 7) < 2 && u > M - 8 && u < M + 10) continue; if (belegt.every(q => Math.hypot(q[0] - u, q[1] - v) >= a)) { belegt.push([u, v]); return { u, v, t: Math.random() * 6 }; } } return { u: 5, v: 5, t: 0 }; };
  T.dinge = R.dinge.map(k => ({ k, ...platz(8, 4) })); if (w.cages[n].open === undefined) T.dinge.push({ k: 'pingu', ...platz(7, 4) }); if (!w.letters[n].got) T.dinge.push({ k: 'sds', ...platz(6, 4) }); for (let i = 0; i < 16; i++) T.dinge.push({ k: 'bit', b: i % 2, ...platz(3, 2) });
  T.vk = R.vk.map((k, i) => { const a = Math.random() * 6.28; return { k, u: Math.round(NU * (.23 + i * .55)), v: Math.round(NV * .58), du: Math.cos(a), dv: S(a), t: i * 2, weg: 0 }; });
  const [x, y] = ort(T, M, NV - 1); G.P.x = x; G.P.y = y; G.P.dir = 1; G.hudQ();
}

function stell(T, d, leib) { // Dave auf den Zaun, Schlange ins freie Feld
  T.d = { u: d[0], v: d[1], nu: d[0], nv: d[1], k: 1, lauf: 0 }; T.basis = d; T.wag = null; T.spur = []; T.tap = null; T.s = { leib, schwanz: leib.at(-1), k: 1, m: 'weg', mt: 2, z: null, starr: 0, frass: 0, wuchs: 0, ruf: 0, biss: 0, dreh: 0 };
}
function wieder(G) { // nach einem Absturz: Gesichertes bleibt gesichert, die Schlange verdaut und kommt später
  const T = G.w.sl, s = T.s; stell(T, T.basis, s.leib); Object.assign(T.s, { frass: s.frass, wuchs: s.wuchs, mt: 3, starr: 1.2 }); T.hupe = 0; setz(G); G.hudQ();
}

// ---------- Regeln ----------
const imLeib = (T, u, v) => T.s.leib.some(q => q[0] === u && q[1] === v);
function step(G, dt) {
  const { P, inp, press, st } = G, T = G.w.sl, D = T.d; lage(G); P.vx = P.vy = 0; P.ground = true;
  if (P.won) { D.lauf = 0; return setz(G); }
  if (T.ende) { D.lauf = 0; T.ende += dt; setz(G); if (T.ende > 2.6) { if (T.rd >= 2) { st.own = Math.min(st.own || 0, st.max); G.win(); } else { neuerPlatz(G, T.rd + 1); P.inv = .8; G.toast(`Platz ${T.rd + 1}: ${RD[T.rd].n}. Sichere ${RD[T.rd].ziel} %.` + (T.rd === 1 ? ' Jetzt beißt sie auch gern in die Schnur!' : ' Die Schlange ist länger und schneller.'), 4200); } } return; }
  if (!T.hint && st.t > 3.8) { T.hint = 1; G.toast(G.touch ? 'Fahr mit dem Joystick einen Bogen vom Zaun zurück zum Zaun. Die Hupe stoppt die Schlange.' : 'Fahr einen Bogen vom Zaun zurück zum Zaun. X: hupen, dann stoppt die Schlange.', 5200); }
  // Richtung: die zuletzt gedrückte zählt, ein kurzer Tipp reicht für ein Feld
  const ix = Math.sign(inp.x), iy = (inp.down ? 1 : 0) - (inp.jump ? 1 : 0); if (ix !== T.ax) { T.ax = ix; if (ix) { T.achse = 'x'; T.tap = { x: ix, y: 0, t: .16 }; } } if (iy !== T.ay) { T.ay = iy; if (iy) { T.achse = 'y'; T.tap = { x: 0, y: iy, t: .16 }; } } if (T.tap && (T.tap.t -= dt) < 0) T.tap = null;
  const wege = []; if (T.tap) wege.push([T.tap.x, T.tap.y]); if (T.achse === 'x') { if (ix) wege.push([ix, 0]); if (iy) wege.push([0, iy]); } else { if (iy) wege.push([0, iy]); if (ix) wege.push([ix, 0]); }
  D.lauf = 0; let weit = dt * (T.spur.length ? 10 : 12);
  while (weit > 0) {
    if (D.k >= 1) { const w = wege.find(q => geht(G, q)); if (!w) break; T.tap = null; const [du, dv] = T.hoch ? [w[1], w[0]] : w; D.nu = D.u + du; D.nv = D.v + dv; D.k = 0; if (w[0]) P.dir = w[0]; roll(T, D); }
    const q = Math.min(weit, 1 - D.k); D.k += q; weit -= q; D.lauf = 1; if (D.k >= .9999) { D.k = 1; D.u = D.nu; D.v = D.nv; if (ankunft(G)) break; if (T.ende) return; }
  }
  P.ph += D.lauf * dt * 15; T.raus = T.spur.length ? T.raus + dt : 0; setz(G);
  if (press.hit) hupen(G); if (T.hupe > 0) { T.hupe -= dt; if (T.hupe <= 0) G.tone(880, .08, 'triangle', .1, 1100); }
  schlange(G, dt); if (!T.ende && !P.dead) verkaeufer(G, dt);
}
function geht(G, w) { const T = G.w.sl, D = T.d, [du, dv] = T.hoch ? [w[1], w[0]] : w, u = D.u + du, v = D.v + dv; if (!drin(u, v)) return false; if (T.g[id(u, v)] === 2) { const z = T.spur.at(-2); return !!z && z[0] === u && z[1] === v; } return !(G.P.inv > 0 && imLeib(T, u, v)); }
function roll(T, D) { // zurück auf der eigenen Schnur: aufrollen
  const n = T.spur.length; if (!n) { if (T.g[id(D.u, D.v)] === 1) T.basis = [D.u, D.v]; return; } const z = n > 1 ? T.spur[n - 2] : T.basis; if (z[0] === D.nu && z[1] === D.nv) { T.g[id(...T.spur.pop())] = 0; D.heim = 1; }
}
function ankunft(G) { // true: gebissen
  const T = G.w.sl, D = T.d, i = id(D.u, D.v), heim = D.heim; D.heim = 0; if (T.g[i] === 0) { T.g[i] = 2; T.spur.push([D.u, D.v]); G.tone(300 + Math.min(40, T.spur.length) * 9, .03, 'triangle', .05); if (imLeib(T, D.u, D.v)) { biss(G, 'AUFGESCHNAPPT!'); return true; } } else if (T.g[i] === 1 && T.spur.length && !heim) zaun(G); return false;
}
function setz(G) { // Bildpunkt von Dave, der Wohnwagen hängt wie ein echter Anhänger hinten dran
  const T = G.w.sl, D = T.d, u = D.u + (D.k < 1 ? (D.nu - D.u) * D.k : 0), v = D.v + (D.k < 1 ? (D.nv - D.v) * D.k : 0); T.du = u; T.dv = v; [G.P.x, G.P.y] = ort(T, u, v); G.P.y += T.c * .3;
  const W = T.wag ||= { u: u - (T.hoch ? 0 : 2.4), v: v - (T.hoch ? 2.4 : 0) }, a = u - W.u, b = v - W.v, l = Math.hypot(a, b); if (l > 2.4) { W.u += a * (1 - 2.4 / l); W.v += b * (1 - 2.4 / l); }
}
function zaun(G) { // Bogen geschlossen: alles sichern, was die Schlange nicht erreicht
  const T = G.w.sl, { g, s } = T, neu = []; for (const q of T.spur) { g[id(...q)] = 1; neu.push(id(...q)); } T.spur = []; const da = new Uint8Array(g.length), st = []; for (const q of s.leib) { const i = id(...q); if (g[i] === 0 && !da[i]) { da[i] = 1; st.push(i); } }
  while (st.length) { const [u, v] = uv(st.pop()); for (const [a, b] of VIER) { const j = id(u + a, v + b); if (g[j] === 0 && !da[j]) { da[j] = 1; st.push(j); } } }
  for (let i = 0; i < g.length; i++) if (g[i] === 0 && !da[i]) { g[i] = 1; neu.push(i); }
  const p = neu.length / INNEN() * 100; auf(G, neu); ernte(G); const voll = quote(T) >= RD[T.rd].ziel; G.plus(G.P.x, G.P.y - 90, Math.max(5, Math.round(p * (p > 12 ? 8 : 5)))); if (!voll && p > 12) { G.word(T.x + T.b / 2, T.y + T.h * .42, p > 25 ? 'RIESENFLÄCHE!' : 'GROSSE FLÄCHE!', '#8be04e'); G.quake(5); } G.fx(p > 6 ? 'check' : 'coin'); if (voll) geschafft(G); G.hud();
}
const quote = T => { let n = 0; for (let v = 1; v < NV - 1; v++) for (let u = 1; u < NU - 1; u++) if (T.g[id(u, v)] === 1) n++; return T.pct = Math.min(100, Math.floor(n / INNEN() * 100)); };
function auf(G, neu) { const T = G.w.sl, D = T.d; T.frisch = neu.map(i => { const [u, v] = uv(i); return [u, v, Math.hypot(u - D.u, v - D.v) * .018]; }); T.ft = 0; T.neu = 1; }
function ernte(G, rest) { // eingezäunte Sachen einsammeln. rest: Der Platz ist fertig, übrige Datenbits zählen noch
  const T = G.w.sl, { st, w, P } = G; let wort = 0; for (const d of T.dinge) {
    if (rest ? d.k !== 'bit' : T.g[id(d.u, d.v)] !== 1) continue; d.weg = 1; const [x, y] = ort(T, d.u, d.v);
    if (d.k === 'bit') { st.bits++; st.own = (st.own || 0) + 1; T.fl.push({ x, y, b: d.b, t: -Math.random() * .25 }); }
    else if (d.k === 'pingu') { const q = w.cages[T.rd]; q.x = x; q.y = y + 20; G.openCage(q); q.x = 50000; T.fl.push({ x, y, p: 1, t: 0 }); wort = 1; }
    else if (d.k === 'sds') { const l = w.letters[T.rd]; l.got = 1; st.sds[T.rd] = l.ch; G.fx('letter'); G.word(x, y - 20, l.ch + '!'); G.burst(x, y, 18, ['#ff4d94', '#ffcb2e', '#fff'], 320); }
    else { G.plus(x, y + 26, 100); G.word(x, y - 16, DING[d.k][0].toUpperCase() + '!', '#ffcb2e'); G.burst(x, y, 14, ['#0076c0', '#d24600', '#fff'], 300); if (!wort) G.toast(`${DING[d.k][0]}: ${DING[d.k][1]}`, 3600); }
  } T.dinge = T.dinge.filter(d => !d.weg);
  for (const q of T.vk) if (!q.weg && (rest || T.g[id(Math.floor(q.u + .5), Math.floor(q.v + .5))] === 1)) { q.weg = .001; const [x, y] = ort(T, q.u, q.v); G.word(x, y - 60, 'NEIN DANKE!', '#8be04e'); if (!rest) G.plus(x, y - 20, 150); G.fx('hit'); }
}
function geschafft(G) {
  const T = G.w.sl, neu = []; T.ende = .001; ernte(G, 1); for (let i = 0; i < T.g.length; i++) if (T.g[i] !== 1) { T.g[i] = 1; neu.push(i); } auf(G, neu); G.word(T.x + T.b / 2, T.y + T.h * .4, `PLATZ ${T.rd + 1} GESICHERT!`, '#ffcb2e'); G.fx('free'); G.quake(6); for (let i = 0; i < 5; i++) G.burst(T.x + T.b * (.15 + i * .175), T.y + T.h * .4, 12, ['#ffcb2e', '#ff4d94', '#12a59c', '#fff'], 460);
}
function biss(G, wort, nurSchnur) { // Schnur weg, zurück zum Zaun, ein Herz weniger. nurSchnur: Ein Verkäufer hat sie nur durchtrennt
  const T = G.w.sl, P = G.P, D = T.d; for (const q of T.spur) { T.g[id(...q)] = 0; const [x, y] = ort(T, ...q); if (Math.random() < .5) G.burst(x, y, 2, ['#fff', '#e5322d'], 200); } T.spur = []; D.u = D.nu = T.basis[0]; D.v = D.nv = T.basis[1]; D.k = 1; D.heim = 0; T.tap = null; if (nurSchnur) { P.inv = 1; P.hurtT = .4; G.word(P.x, P.y - 60, 'SCHNUR WEG!', '#ffcb2e'); G.fx('hit'); if (!T.vh) { T.vh = 1; G.toast('Ein Verkäufer hat die Schnur zerrissen. Zäun ihn ein, dann ist er weg!', 3600); } return setz(G); } T.s.biss = .5; T.s.m = 'weg'; T.s.mt = RD[T.rd].pause + 1; T.s.z = null;
  G.word(P.x, P.y - 60, wort, '#ff4d94'); P.inv = 0; if (P.hp > 1 && !T.tipp) { T.tipp = 1; G.toast('Erwischt! Kleinere Bögen sind sicherer, und hupen hält sie auf.', 3400); } G.hurt(P.x + 1); setz(G);
}
function hupen(G) {
  const T = G.w.sl, s = T.s; if (T.hupe > 0) { G.tone(160, .06, 'square', .05); return; } T.hupe = 7; T.welle = 0; T.wo = [G.P.x, G.P.y - T.c]; for (const f of [392, 494]) G.tone(f, .3, 'sawtooth', .12, f * .98); G.word(G.P.x, G.P.y - 80, 'TRÖÖÖT!', '#fff');
  const [a, b] = s.leib[0], nah = Math.min(...s.leib.map(q => Math.hypot(q[0] - T.du, q[1] - T.dv))); for (const q of T.vk) if (Math.hypot(q.u - T.du, q.v - T.dv) < 11) { const l = Math.hypot(q.u - T.du, q.v - T.dv) || 1; q.du = (q.u - T.du) / l; q.dv = (q.v - T.dv) / l; } if (nah > 11) return;
  s.starr = 1.9; s.m = 'weg'; s.mt = 1.5; s.z = null; let n = Math.min(3, s.frass); for (let r = 2; r < 9 && n; r++) for (let i = 0; i < 8 && n; i++) { const u = Math.round(a + Math.cos(i * .785 + r) * r), v = Math.round(b + S(i * .785 + r) * r); if (drin(u, v) && T.g[id(u, v)] === 0 && !imLeib(T, u, v) && !T.dinge.some(d => Math.abs(d.u - u) + Math.abs(d.v - v) < 2)) { T.dinge.push({ k: 'bit', b: n % 2, u, v, t: 0, von: [a, b], vt: 0 }); n--; s.frass--; if (s.wuchs) s.wuchs--; else if (s.leib.length > 5) s.schwanz = s.leib.pop(); G.fx('coin'); } }
}
function weg(T, start, ziel, schnur) { // Breitensuche: erster Schritt zum nächsten Feld, auf das ziel(i) zutrifft
  const von = new Int16Array(NU * NV).fill(-1), Q = [id(...start)]; von[Q[0]] = Q[0]; const leib = new Set(T.s.leib.slice(0, -1).map(q => id(...q)));
  for (let k = 0; k < Q.length; k++) { const i = Q[k]; if (k && ziel(i)) { let j = i; while (von[j] !== Q[0]) j = von[j]; return uv(j); } if (T.g[i] === 2) continue; const [u, v] = uv(i); for (const [a, b] of VIER) { const j = id(u + a, v + b); if (von[j] < 0 && !leib.has(j) && (T.g[j] === 0 || (schnur && T.g[j] === 2 && ziel(j)))) { von[j] = i; Q.push(j); } } } return null;
}
function schlange(G, dt) {
  const T = G.w.sl, s = T.s, R = RD[T.rd], P = G.P, m = milde(G); s.ruf = Math.max(0, s.ruf - dt); s.biss = Math.max(0, s.biss - dt); if (s.starr > 0) { s.starr -= dt; return; } s.mt -= dt;
  if (s.m === 'weg' && s.mt <= 0 && T.raus > R.merkt / m && !P.dead) { s.m = 'jagd'; s.mt = R.dauer; s.ruf = .9; s.schnur = Math.random() < R.frech; G.tone(220, .25, 'sawtooth', .1, 440); } else if (s.m === 'jagd' && (s.mt <= 0 || !T.spur.length)) { s.m = 'weg'; s.mt = T.spur.length ? R.pause : .6; s.z = null; }
  s.k += dt * (s.m === 'jagd' ? R.jagd : R.ruhig) * m; if (s.k < 1) return;
  const [u, v] = s.leib[0], da = id(T.d.u, T.d.v); let n = null;
  if (s.m === 'jagd') n = weg(T, [u, v], s.schnur ? i => T.g[i] === 2 : i => i === da, 1) || weg(T, [u, v], i => T.g[i] === 2, 1);
  if (!n) { if (!s.z || (s.z[0] === u && s.z[1] === v) || T.g[id(...s.z)] !== 0) { const b = T.dinge.filter(d => d.k === 'bit'); s.z = null; if (b.length && Math.random() < .15) { const d = zufall(b); s.z = [d.u, d.v]; } else if (Math.random() < .35) { const f = weg(T, [u, v], i => { const [a, b] = uv(i); return Math.hypot(a - T.du, b - T.dv) < 7; }); if (f) s.z = [Math.round(u + (T.du - u) * .6), Math.round(v + (T.dv - v) * .6)]; } for (let i = 0; i < 40 && (!s.z || T.g[id(...s.z)] !== 0); i++) s.z = [1 + Math.random() * (NU - 2) | 0, 1 + Math.random() * (NV - 2) | 0]; } const z = id(...s.z); n = weg(T, [u, v], i => i === z); if (!n) s.z = null; }
  if (!n) { const f = VIER.map(([a, b]) => [u + a, v + b]).filter(q => T.g[id(...q)] === 0 && !imLeib(T, ...q)); n = f.length ? zufall(f) : null; }
  if (!n) { s.leib.reverse(); s.schwanz = s.leib.at(-1); s.k = 1; if (++s.dreh > 1) { s.k = .3; s.dreh = 0; } return; } s.dreh = 0; // Sackgasse: umdrehen
  if (T.g[id(...n)] === 2) { if (P.inv > 0) { s.k = .5; s.m = 'weg'; s.mt = 1; return; } s.k = 1; return biss(G, 'SCHNAPP!'); }
  s.k -= 1; if (s.k > 1) s.k = 0; s.leib.unshift(n); if (s.wuchs > 0 && s.leib.length < 20) { s.wuchs--; s.schwanz = s.leib.at(-1); } else s.schwanz = s.leib.pop();
  const d = T.dinge.find(q => q.k === 'bit' && q.u === n[0] && q.v === n[1]); if (d) { d.weg = 1; T.dinge = T.dinge.filter(q => !q.weg); s.frass++; s.wuchs++; s.biss = .3; const [x, y] = ort(T, ...n); G.word(x, y - 24, 'MAMPF!', '#d9a6ff'); G.tone(180, .12, 'square', .08, 90); if (!T.warn) { T.warn = 1; G.toast('Sie frisst deine Daten und wird länger! Hup in ihrer Nähe, dann spuckt sie welche aus.', 4200); } }
}
function verkaeufer(G, dt) {
  const T = G.w.sl, P = G.P, m = milde(G); for (const q of T.vk) {
    if (q.weg) continue; q.t += dt; const v = (1.8 + T.rd * .25) * m, sieh = (a, b) => { const u = Math.floor(a + .5), w = Math.floor(b + .5); return drin(u, w) ? T.g[id(u, w)] : 1; }; let tr = 0;
    if (q.t > 5) { q.t = Math.random() * 2; const a = Math.atan2(T.dv - q.v, T.du - q.u) + (Math.random() - .5) * 2.4; if (T.spur.length) { q.du = Math.cos(a); q.dv = S(a); } q.sag = 1.6; }
    if (q.sag > 0) q.sag -= dt; const a = sieh(q.u + q.du * v * dt + Math.sign(q.du) * .6, q.v), b = sieh(q.u, q.v + q.dv * v * dt + Math.sign(q.dv) * .6); if (a) q.du = -q.du; if (b) q.dv = -q.dv; tr = a === 2 || b === 2; q.u += q.du * v * dt * (a ? 0 : 1); q.v += q.dv * v * dt * (b ? 0 : 1);
    if (!(P.inv > 0) && T.spur.length) { const nah = Math.hypot(q.u - T.du, q.v - T.dv) < 1; if (nah || tr) { q.sag = 1.6; return biss(G, VK[q.k][1], !nah); } }
  }
}
function after(G, dt) { const T = G.w.sl; if (!T.g) return; T.ft += dt; T.welle += dt; for (const q of T.vk) if (q.weg) q.weg += dt; for (const f of T.fl) f.t += dt; T.fl = T.fl.filter(f => f.t < (f.p ? 1.5 : .8)); for (const d of T.dinge) if (d.vt !== undefined) d.vt = Math.min(1, d.vt + dt * 3); if (T.s.k > 1.2) T.s.k = 1; }

// ---------- Bilder ----------
const AUS = { quer: [[0, 0], [790, 60], [420, 700]], hoch: [[0, 20], [730, 0], [1470, 30]] }; // Ausschnitte aus dem gemalten Campingplatz
function male(G) { // zwei Vorratsbilder: wilder Platz und gesicherter Platz mit Zaun. Nur neu, wenn sich etwas geändert hat
  const T = G.w.sl; if (!T.neu && T.da === PLATZ.naturalWidth) return; T.neu = 0; T.da = PLATZ.naturalWidth; const px = T.px = Math.max(8, Math.round(T.c * 1.6)), bw = (T.hoch ? NV : NU) * px, bh = (T.hoch ? NU : NV) * px, [ax, ay] = AUS[T.hoch ? 'hoch' : 'quer'][T.rd], vb = bw / bh, aw = Math.min(T.hoch ? 818 : 1500, (T.hoch ? 1500 : 818) * vb), ah = aw / vb; // Ausschnitt in der Form des Feldes
  const blatt = n => { const q = T[n] ||= document.createElement('canvas'); if (q.width !== bw || q.height !== bh) { q.width = bw; q.height = bh; } const c = q.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, bw, bh); return c; }, grund = c => { c.fillStyle = '#7ab030'; c.fillRect(0, 0, bw, bh); if (T.da) c.drawImage(PLATZ, ax, ay, aw, ah, 0, 0, bw, bh); };
  const schl = [T.rd, bw, bh, T.da].join(); if (T.fs !== schl) { T.fs = schl; const c = blatt('wild'), R = rng(40 + T.rd); grund(c); c.fillStyle = 'rgba(43,20,84,.8)'; c.fillRect(0, 0, bw, bh); // fremdes Land: Nebel und Schlösser
    for (let i = 0; i < 26; i++) { const x = R() * bw, y = R() * bh, r = px * (3 + R() * 4), g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(176,120,255,.17)'); g.addColorStop(1, 'rgba(176,120,255,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); } c.globalAlpha = .16; for (let j = 0; j < (T.hoch ? 9 : 5); j++) for (let i = 0; i < (T.hoch ? 5 : 9); i++) padlock(c, (i + .5 + (j % 2) * .5) * px * 5, (j + .5) * px * 5, px / 26, '#d9b8ff', '#d9b8ff'); c.globalAlpha = 1; }
  const c = blatt('gut'), eck = (u, v) => T.hoch ? [v * px, u * px] : [u * px, v * px], zu = (u, v) => drin(u, v) ? T.g[id(u, v)] === 1 : null; c.save(); c.beginPath(); for (let v = 0; v < NV; v++) for (let u = 0; u < NU; u++) if (zu(u, v)) c.rect(...eck(u, v), px, px); c.clip(); grund(c); c.fillStyle = 'rgba(255,250,200,.1)'; c.fillRect(0, 0, bw, bh); c.restore();
  const li = [], pf = new Map(), kante = (a, b, d, e) => { li.push([...eck(a, b), ...eck(d, e)]); for (const q of [[a, b], [d, e]]) if ((q[0] + q[1]) % 2 === 0) pf.set(q.join(), eck(...q)); }; for (let v = 0; v < NV; v++) for (let u = 0; u < NU; u++) { const a = zu(u, v), b = zu(u + 1, v), d = zu(u, v + 1); if (b !== null && a !== b) kante(u + 1, v, u + 1, v + 1); if (d !== null && a !== d) kante(u, v + 1, u + 1, v + 1); }
  c.lineCap = 'round'; for (const [lw, col, o] of [[.34, INK, 0], [.18, '#f3dcae', 0], [.05, '#fff', -.04]]) { c.lineWidth = px * lw; c.strokeStyle = col; c.beginPath(); for (const [a, b, d, e] of li) { c.moveTo(a, b + o * px); c.lineTo(d, e + o * px); } c.stroke(); }
  for (const [x, y] of pf.values()) { c.beginPath(); c.roundRect(x - px * .16, y - px * .5, px * .32, px * .72, px * .1); inkPath(c, '#c98a4a', px * .1); }
}
function sky(G) { const { c, VW, VH } = G; c.fillStyle = G2(c, 0, VH, '#5f9a2c', '#38701f'); c.fillRect(0, 0, VW, VH); c.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i * 90 < VW + VH; i += 2) { c.beginPath(); c.moveTo(i * 90, 0); c.lineTo(i * 90 + 90, 0); c.lineTo(i * 90 + 90 - VH, VH); c.lineTo(i * 90 - VH, VH); c.fill(); } }
function back(G) {
  const { c, t, w } = G, T = w.sl; lage(G); male(G); const C = T.c, X = T.x, Y = T.y; c.fillStyle = 'rgba(20,5,30,.3)'; c.beginPath(); c.roundRect(X - 6, Y + 2, T.b + 12, T.h + 14, 14); c.fill(); c.beginPath(); c.roundRect(X - 9, Y - 9, T.b + 18, T.h + 18, 14); inkPath(c, '#b0763e', 4); c.drawImage(T.wild, X, Y, T.b, T.h); c.drawImage(T.gut, X, Y, T.b, T.h);
  if (T.ft < 1.4) for (const [u, v, d] of T.frisch) { const q = T.ft - d; if (q > .4) continue; const [x, y] = ort(T, u, v), a = T.hoch ? v : u, b = T.hoch ? u : v; if (q < 0) c.drawImage(T.wild, a * T.px, b * T.px, T.px, T.px, x - C / 2, y - C / 2, C + .5, C + .5); else { c.fillStyle = `rgba(255,246,170,${.9 * (1 - q / .4)})`; c.fillRect(x - C / 2, y - C / 2, C + .5, C + .5); } }
  if (T.spur.length) { // offene Schnur mit Fähnchen
    const L = [ort(T, ...T.basis), ...T.spur.map(q => ort(T, ...q))]; const D = T.d; if (D.k < 1 && D.heim) L.push(ort(T, D.u, D.v)); L.push(ort(T, T.du, T.dv)); const gef = T.s.m === 'jagd' && S(t * 18) > 0; c.lineJoin = c.lineCap = 'round'; const zug = (lw, col, da) => { c.strokeStyle = col; c.lineWidth = lw; c.setLineDash(da || []); c.beginPath(); L.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](...q)); c.stroke(); }; zug(C * .46, INK); zug(C * .28, '#fff'); c.lineCap = 'butt'; zug(C * .28, gef ? '#ffcb2e' : '#e5322d', [C * .5, C * .5]); c.setLineDash([]);
    T.spur.forEach((q, i) => { if (i % 3 !== 1 || i > T.spur.length - 3) return; const [x, y] = ort(T, ...q), h = C * .95; c.beginPath(); c.roundRect(x - 2.5, y - h, 5, h + 4, 2); inkPath(c, '#c98a4a', 2); c.beginPath(); c.moveTo(x + 2, y - h); c.lineTo(x + C * .7 + S(t * 6 + i) * 2, y - h + C * .22); c.lineTo(x + 2, y - h + C * .46); c.closePath(); inkPath(c, '#ffcb2e', 2); }); }
  for (const d of T.dinge) { let [x, y] = ort(T, d.u, d.v); if (d.vt < 1) { const [a, b] = ort(T, ...d.von); x = a + (x - a) * d.vt; y = b + (y - b) * d.vt - S(d.vt * 3.14) * 50; } const h = S(t * 3 + d.t) * 3; if (d.k === 'bit') { const r = C * 1.35; c.drawImage(G.coins[d.b], x - r / 2, y - r / 2 + h, r, r); continue; }
    c.fillStyle = 'rgba(255,240,170,.2)'; c.beginPath(); c.arc(x, y, C * 1.35 + h, 0, 7); c.fill(); if (d.k === 'pingu') { c.fillStyle = '#eaf6ff'; c.beginPath(); c.arc(x, y, C, 0, 7); inkPath(c, '#cfe9ff', 3); c.save(); c.beginPath(); c.arc(x, y, C * .95, 0, 7); c.clip(); drawPenguin(c, x, y + C * .8, C / 32, t); c.restore(); c.strokeStyle = INK; c.lineWidth = 2.5; for (const q of [-.5, 0, .5]) { c.beginPath(); c.moveTo(x + q * C, y - C * .84); c.lineTo(x + q * C, y + C * .84); c.stroke(); } }
    else if (d.k === 'sds') { c.save(); c.translate(x, y + h); c.scale(C / 27, C / 27); c.beginPath(); c.roundRect(-21, -24, 42, 48, 10); inkPath(c, '#ff4d94', 3.4); txt(c, w.letters[T.rd].ch, 0, 13, 37); c.restore(); } else drawItem(c, d.k, x, y - C * .4 + h, C / 27); }
  zeichneSchlange(G); for (const q of [...T.vk].sort((a, b) => a.v - b.v)) zeichneVk(G, q);
  for (const f of T.fl) { if (f.t < 0) continue; const [zx, zy] = [90, 30], q = f.t / .8, e = q * q; if (f.p) { c.globalAlpha = Math.min(1, (1.5 - f.t) * 2); drawPenguin(c, f.x, f.y - f.t * 110 + 20, 1.1, t); c.globalAlpha = 1; } else c.drawImage(G.coins[f.b], f.x + (zx - f.x) * e - 16, f.y + (zy - f.y) * e - 16 - S(q * 3.14) * 40, 32, 32); }
  if (T.welle < .7) { c.lineWidth = 6 * (1 - T.welle / .7); c.strokeStyle = `rgba(255,255,255,${1 - T.welle / .7})`; for (const o of [0, .12, .24]) if (T.welle > o) { c.beginPath(); c.arc(...T.wo, (T.welle - o) * 11 * C / .7, 0, 7); c.stroke(); } }
}
function zeichneSchlange(G) {
  const { c, t } = G, T = G.w.sl, s = T.s, C = T.c, k = G.clamp(s.k, 0, 1), jagd = s.m === 'jagd', st = s.starr > 0, fl = T.ende ? Math.min(1, T.ende / .9) : 0; if (fl >= 1) return; const L = s.leib, P = []; for (let i = 0; i < L.length; i++) { const a = L[i], b = L[i + 1] || s.schwanz; P.push(ort(T, b[0] + (a[0] - b[0]) * k, b[1] + (a[1] - b[1]) * k)); }
  const [r0x, r0y] = P[0], rx = P[0][0] - P[1][0], ry = P[0][1] - P[1][1], w = Math.atan2(ry, rx); c.save(); if (fl) { c.globalAlpha = 1 - fl; c.translate(r0x, r0y); c.scale(1 - fl * .8, 1 - fl * .8); c.rotate(fl * 5); c.translate(-r0x, -r0y); } if (st && !G.calm) c.translate(S(t * 60) * 1.5, 0);
  const K = [], n = P.length; for (let i = 0; i < n - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], d = P[i + 1], e = P[Math.min(n - 1, i + 2)]; for (let q = 0; q < 4; q++) { const z = q / 4, f = (m) => .5 * (2 * b[m] + (d[m] - a[m]) * z + (2 * a[m] - 5 * b[m] + 4 * d[m] - e[m]) * z * z + (3 * b[m] - a[m] - 3 * d[m] + e[m]) * z * z * z), i4 = i * 4 + q, j = i4 / ((n - 1) * 4), sl = S(t * (jagd ? 13 : 7) - i4 * .55) * C * .1 * Math.min(1, i4 / 5), nx = -(d[1] - b[1]), ny = d[0] - b[0], l = Math.hypot(nx, ny) || 1; K.push([f(0) + nx / l * sl, f(1) + ny / l * sl, C * (.62 - .4 * j * j), i4]); } } K.push([...P[n - 1], C * .2, 0]);
  c.fillStyle = 'rgba(10,0,25,.35)'; for (const [x, y, r] of K) { c.beginPath(); c.arc(x + 3, y + 6, r + 2, 0, 7); c.fill(); }
  { const [x, y] = K.at(-1), [a, b] = K.at(-3); c.save(); c.translate(x, y); c.rotate(Math.atan2(y - b, x - a)); c.beginPath(); c.roundRect(-2, -C * .32, C * .5, C * .64, 4); inkPath(c, '#4b3a5c', 3); c.fillStyle = '#e6e0ee'; for (const q of [-.17, .17]) c.fillRect(C * .5, q * C - 2, C * .34, 4); c.restore(); } // Schwanz: ein Stecker, der nirgends passt
  c.fillStyle = INK; for (const [x, y, r] of K) { c.beginPath(); c.arc(x, y, r + 3, 0, 7); c.fill(); } const F1 = st ? '#a9b6cc' : jagd ? '#ff6a3a' : '#c9e23a', F2 = st ? '#7f8ca6' : jagd ? '#b3203c' : '#5f9e2a'; for (let i = K.length; i-- > 0;) { const [x, y, r, q] = K[i]; c.fillStyle = q % 8 < 5 ? F1 : F2; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.fillStyle = 'rgba(255,255,255,.3)'; for (const [x, y, r] of K) { c.beginPath(); c.arc(x - r * .25, y - r * .35, r * .3, 0, 7); c.fill(); }
  if (K[8]) padlock(c, K[8][0], K[8][1] + 2, C / 52, '#ffcb2e', '#ffe9a0');
  c.translate(r0x, r0y); const vor = Math.cos(w) < -.01 ? -1 : 1, off = s.biss > 0 || (jagd && Math.hypot(r0x - G.P.x, r0y - G.P.y) < C * 5); c.save(); c.rotate(w); // Zunge und Kopf
  if (!st && (S(t * 5) > .1 || jagd)) { c.strokeStyle = INK; c.lineCap = 'round'; for (const [lw, col] of [[6, INK], [3, '#ff4d94']]) { c.lineWidth = lw; c.strokeStyle = col; const l = C * (1.35 + S(t * 20) * .12); c.beginPath(); c.moveTo(C * .7, 0); c.lineTo(l, 0); c.lineTo(l + C * .3, -C * .2); c.moveTo(l, 0); c.lineTo(l + C * .3, C * .2); c.stroke(); } }
  if (off) { const m = .32 + Math.abs(S(t * 14)) * .2; for (const q of [-1, 1]) { c.save(); c.rotate(q * m); c.beginPath(); c.ellipse(C * .42, q * C * .16, C * .88, C * .48, 0, 0, 7); inkPath(c, F1, 3.4); c.fillStyle = '#fff'; for (const z of [.75, 1.02]) { c.beginPath(); c.moveTo(C * z, -q * C * .22); c.lineTo(C * (z + .13), -q * C * .24); c.lineTo(C * (z + .06), -q * C * .02 - q * C * .4); c.fill(); } c.restore(); } } else { c.beginPath(); c.ellipse(C * .2, 0, C * .98, C * .76, 0, 0, 7); inkPath(c, F1, 3.4); }
  c.restore(); const bx = Math.cos(w) * C * .1, by = S(w) * C * .1 - C * .3, bl = Math.atan2(G.P.y - C - r0y, G.P.x - r0x); for (const q of [-1, 1]) { const x = bx + q * C * .36, y = by; c.beginPath(); c.arc(x, y, C * .33, 0, 7); inkPath(c, '#fff', 2.6); if (st) { c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); for (let a = 0; a < 11; a += .5) c[a ? 'lineTo' : 'moveTo'](x + Math.cos(a + t * 6) * a * C * .025, y + S(a + t * 6) * a * C * .025); c.stroke(); } else { c.fillStyle = jagd ? '#b3001e' : INK; c.beginPath(); c.arc(x + Math.cos(bl) * C * .13, y + S(bl) * C * .13, C * .15, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = C * .14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + q * C * .32, y - C * (jagd ? .46 : .34)); c.lineTo(x - q * C * .22, y - C * (jagd ? .2 : .32)); c.stroke(); } }
  if (s.ruf > 0) txt(c, '!', 0, -C * 1.3 - Math.abs(S(t * 12)) * 6, C * 2, '#ff4d5e'); if (st) for (let i = 0; i < 3; i++) txt(c, '*', Math.cos(t * 5 + i * 2.1) * C * 1.1, -C * .9 + S(t * 5 + i * 2.1) * C * .3, C * 1.2, '#ffcb2e'); c.restore();
}
function zeichneVk(G, q) {
  const { c, t } = G, T = G.w.sl, im = VB[q.k], C = T.c, raus = q.weg ? Math.min(1, q.weg / .8) : 0; if (!im.naturalWidth || raus >= 1) return; const [x, y0] = ort(T, q.u, q.v), h = C * 3.3, b = h * im.naturalWidth / im.naturalHeight, y = y0 + C * .6 - Math.abs(S(t * 7 + q.u)) * 3 - raus * 120; c.save(); c.globalAlpha = 1 - raus; c.fillStyle = 'rgba(10,0,25,.35)'; c.beginPath(); c.ellipse(x, y0 + C * .6, C * .9, C * .26, 0, 0, 7); c.fill(); c.translate(x, y); c.rotate(S(t * 7 + q.u) * .05); c.drawImage(im, -b / 2, -h, b, h); c.restore();
  if (q.sag > 0 && !raus) { const s = VK[q.k][1]; c.font = '18px ' + FN; const w = c.measureText(s).width + 20, X = G.clamp(x, T.x + w / 2, T.x + T.b - w / 2), Y = y - h - 14; c.beginPath(); c.roundRect(X - w / 2, Y - 20, w, 28, 10); inkPath(c, '#fff', 2.6); txt(c, s, X, Y, 18, '#a8215f', null); }
}
function figur(G) {
  const { c, P, t } = G, T = G.w.sl, C = T.c, W = T.wag, gr = C / 25 * .74; if (!W) return; const [x, y0] = ort(T, W.u, W.v), y = y0 + C * .5 - (T.d.lauf && !G.calm ? Math.abs(S(t * 16)) * 1.5 : 0), vor = y > P.y + 1, b = C * 3.6;
  const wagen = () => { c.strokeStyle = INK; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y - 6); c.lineTo(P.x, P.y - C * .5); c.stroke(); c.save(); c.translate(x, 0); c.scale(P.x < x - 2 ? 1 : P.x > x + 2 ? -1 : P.dir < 0 ? 1 : -1, 1); drawWagen(c, 0, y, b, 1); c.restore(); }; // im Bild ist die Deichsel links
  if (P.dead) { G.figur(P.x, P.y, gr, { st: 'hurt', t, dir: P.dir }); return; } if (!vor) wagen(); G.figur(P.x, P.y, gr, { st: P.won || T.ende ? 'dance' : P.hurtT ? 'hurt' : T.d.lauf ? 'run' : 'idle', t, dir: P.dir, ph: P.ph }); if (vor) wagen();
}
function hud(G) { // Balken unter dem Platz: gesicherte Fläche mit Zielmarke, daneben die Hupe
  const { c, VW } = G, T = G.w.sl; if (T.knapp) return; const R = RD[T.rd], hu = 150, bh = T.hoch ? 34 : 27, fs = T.hoch ? 22 : 18, ty = T.hoch ? 25 : 20, B = Math.min(T.b, 900), x = (VW - B) / 2, y = T.y + T.h + 15, b = B - hu - 12, p = T.ende ? 100 : T.pct; T.za = T.za === undefined || T.za > p ? p : T.za + (p - T.za) * .08; const kasten = (X, w, col) => { c.beginPath(); c.roundRect(X, y, w, bh, 9); inkPath(c, col, 3); };
  kasten(x, b, '#3a1d66'); if (T.za > .5) { c.save(); c.beginPath(); c.roundRect(x + 2, y + 2, b - 4, bh - 4, 7); c.clip(); c.fillStyle = '#6fc23a'; c.fillRect(x, y, b * T.za / 100, bh); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x, y + 3, b * T.za / 100, 6); c.restore(); } const z = x + b * R.ziel / 100; c.fillStyle = '#ffcb2e'; c.fillRect(z - 2.5, y - 4, 5, bh + 8); c.beginPath(); c.moveTo(z, y - 7); c.lineTo(z + 17, y - 1); c.lineTo(z, y + 6); c.closePath(); inkPath(c, '#ffcb2e', 2); txt(c, T.ende ? `${R.n}: gesichert!` : T.hoch ? `Platz ${T.rd + 1} von 3: ${p} % von ${R.ziel} %` : `${R.n}: ${p} % von ${R.ziel} % gesichert`, x + 14, y + ty, fs, '#fff', INK, 'left');
  const f = 1 - Math.max(0, T.hupe) / 7; kasten(x + b + 12, hu, '#3a1d66'); c.save(); c.beginPath(); c.roundRect(x + b + 14, y + 2, hu - 4, bh - 4, 7); c.clip(); c.fillStyle = f >= 1 ? '#ff8a1f' : '#8a6aa8'; c.fillRect(x + b + 12, y, hu * f, bh); c.restore(); txt(c, f >= 1 ? (G.touch ? 'Hupe bereit' : 'X: Hupe') : 'Hupe lädt', x + b + 12 + hu / 2, y + ty, fs);
}
})();
