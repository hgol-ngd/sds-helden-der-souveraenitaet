// Große Sprünge: Trampolinwelt. Normale Physik, dazu eigene Trampoline, Glocken, Netze, Blasen und Ringe in mod.after.
// Höhen in Weltmaßen (y nach unten). Alles Eigene liegt in G.w.tp.
{
const VN = [1080, 1500, 1900], VM = [1250, 2000, 2750], STUFE = ['SCHRITT!', 'SPRUNG!', 'RIESENSPRUNG!'], SCOL = ['#ffffff', '#ffcb2e', '#8be04e'], FENSTER = .3, HALT = .1;
const BUNT = ['#ff4d94', '#ffc928', '#12a59c', '#5b7cff', '#ff8a3a', '#a45bd8'], FN = '"Lilita One",Impact,sans-serif';
const font = (c, px) => { c.font = px + 'px ' + FN; c.textAlign = 'center'; };

Object.assign(Snd.songs, { trampolin: { bpm: 132, root: 116.5, ch: [0, 5, -3, 7], bass: '0..7..c..7..0.7.', lead: '0.4.7.c...b.9.7.4.7.9.b.c.7.4...', kick: 'x...x...x...x..x', hat: '..x...x...x.x.x.', wave: 'triangle' } });
Object.assign(THEMES, { trampolin: { sky: ['#1f8fe0', '#8fdcf7', '#fff0c2'], sun: '#fffbe0', top: '#45d3a0', hi: '#d2ffe2', topD: '#12806c', body: ['#8350bd', '#2d1a5c'], trace: '#c79af0', goo: ['#ff7ab8', '#8a1f6f'], l: ['#b9dff0', '#7dbfd6', '#3f8f9c'], fg: '#1d3f56', leaf: ['#45c98c', '#1f8f7c', '#ff6fa4', '#ffcb3a'] } });
Object.assign(SIGNS, {
  tp_an: ['Spring auf das Trampolin! Leertaste halten: Du fliegst höher', 'Spring auf das Trampolin! Sprung halten: Du fliegst höher'],
  tp_zeit: ['Drück die Leertaste, wenn der Ring grün wird. Dreimal hintereinander: Riesensprung!', 'Drück Sprung, wenn der Ring grün wird. Dreimal hintereinander: Riesensprung!'],
  tp_glocke: ['Oben hängt eine Glocke. Läute sie, dann fällt das Netz', 'Oben hängt eine Glocke. Läute sie, dann fällt das Netz'],
  tp_fahrt: ['Diese Trampoline schweben. Lenk in der Luft mit den Pfeiltasten', 'Diese Trampoline schweben. Lenk in der Luft mit dem Joystick'],
  tp_blase: ['Lass alle vier Blasen platzen. Dann kommt die Glocke herunter', 'Lass alle vier Blasen platzen. Dann kommt die Glocke herunter'],
  tp_wand: ['Lauf in den Turm und spring gegen die Wände. Sie werfen dich nach oben', 'Lauf in den Turm und spring gegen die Wände. Sie werfen dich nach oben'],
  tp_riss: ['Vorsicht, dünner Stoff! Nach zwei Sprüngen reißt er', 'Vorsicht, dünner Stoff! Nach zwei Sprüngen reißt er'],
  tp_kipp: ['Endspurt! Schräge Trampoline werfen dich nach vorn. Halte die Pfeiltaste nach rechts', 'Endspurt! Schräge Trampoline werfen dich nach vorn. Zieh den Joystick nach rechts'],
  tp_turm: ['Dein Fundament steht. Jetzt hoch hinaus, mit drei Riesensprüngen!', 'Dein Fundament steht. Jetzt hoch hinaus, mit drei Riesensprüngen!']
});
// ---------- Aufbau ----------
const STATION = [
  { n: 'Bestandsaufnahme', x: 1500, y: -580, netz: 1960, sx: 1780, sy: 180, sich: [1930, 180], txt: 'Glocke 1, Bestandsaufnahme: Schau zuerst, welche Geräte und Programme es schon gibt.' },
  { n: 'Prozesse', x: 4000, y: -160, weg: 1000, netz: 4480, sx: 4358, sy: 560, hoch: 86, sich: [4440, 560], txt: 'Glocke 2, Prozesse: Mach den Ablauf erst einfach und dann digital. Sonst bleibt der Umweg.' },
  { n: 'Schulung', x: 5470, y: -1540, netz: 5610, sx: 4842, sy: 560, hoch: 122, sich: [5420, -1140], txt: 'Glocke 3, Schulung: Neue Technik hilft nur, wenn alle sie bedienen können. Plane Zeit zum Üben ein.' },
  { n: 'Offene Standards', x: 8290, y: -360, netz: 8436, sx: 7110, sy: 560, sich: [8180, 400], txt: 'Glocke 4, Offene Standards: So tauschen Programme verschiedener Anbieter Daten aus.' },
  { n: 'Eigener Server', x: 9800, y: -4640, netz: 10040, sx: 9790, sy: 560, sich: [9930, -3340], txt: 'Glocke 5, Eigener Server: Du bestimmst, wo die Daten liegen. Updates und Backups gehören dazu. Jetzt spring hinunter!' }
];
const tramp = () => { const L = [], a = (x, y, b, o = {}) => L.push({ x, y, x0: x, y0: y, b, fuss: 46, k: 0, kv: 0, n: 0, weg: 0, farbe: BUNT[L.length % 6], ...o });
  a(560, 514, 78); a(884, 514, 74); a(1500, 134, 92, { farbe: '#ffc928' });
  a(2865, 572, 84, { luft: 1 }); a(3170, 500, 82, { luft: 1, dx: 55, dy: 0, per: 3.6 }); a(3475, 500, 82, { luft: 1 });
  a(3760, 500, 82, { kipp: 1, fuss: 60, farbe: '#12a59c' }); a(4000, 514, 84, { farbe: '#ffc928' }); a(4240, 500, 82, { kipp: -1, fuss: 60, farbe: '#12a59c' });
  a(5152, 514, 66); a(5470, -1186, 70, { farbe: '#ffc928' });
  a(7500, 576, 84, { luft: 1, riss: 1 }); a(7750, 500, 82, { luft: 1, riss: 1 }); a(8000, 420, 74, { luft: 1, dx: 0, dy: 70, per: 3.4 }); a(8290, 354, 76, { farbe: '#ffc928' }); a(8560, 450, 82, { luft: 1, riss: 1 }); a(8795, 490, 82, { luft: 1, riss: 1 });
  a(9420, 440, 150, { fuss: 120, mega: 1, farbe: '#ffc928' }); a(9800, -786, 92, { mega: 1, farbe: '#ffc928' }); a(9320, -2086, 92, { mega: 1, dx: 80, dy: 0, per: 4.4, farbe: '#ffc928' }); a(9800, -3386, 92, { mega: 1, farbe: '#ffc928' });
  a(11440, 585, 86, { luft: 1, kipp: 1, farbe: '#12a59c' }); a(11910, 560, 86, { luft: 1, kipp: 1, farbe: '#12a59c' }); a(12380, 560, 86, { luft: 1, kipp: 1, farbe: '#12a59c' }); a(12960, 514, 84); return L; };
const WAND = [{ x: 4960, w: 44, y0: -1500, y1: 390 }, { x: 5300, w: 44, y0: -1140, y1: 560 }];
const BLASE = [[3880, 330, 'Doppelt', 'getippt'], [4125, 300, 'Zettel', 'suchen'], [3890, 20, 'Umweg', 'per Fax'], [4110, -20, 'Fünf', 'Listen']];
const ringe = () => [...Array(6).keys()].map(i => ({ x: 5770 + i * 235, y: -990 + i * 245, a: .8 })).concat([[10150, -3700], [10330, -3040], [10170, -2380], [10370, -1720], [10220, -1060], [10410, -400]].map(([x, y]) => ({ x, y, a: 0 })), [[10660, 20, .7], [10880, 260, .7]].map(([x, y, a]) => ({ x, y, a })));
const LOGOS = [['finsoz', 230, 560, 190], ['dcv', 1160, 180, 160], ['v3d', 2600, 560, 180], ['cancom', 4690, 560, 172], ['scopevisio', 5860, 560, 190], ['curacon', 6330, 560, 190], ['althammer', 6610, 560, 190], ['connext', 10720, 560, 190]];
const BALLON = [['wgkd', 1070, -450, 170, '#12a59c'], ['etes', 4720, -330, 170, '#ff8a3a'], ['cnit', 5760, -1560, 170, '#5b7cff'], ['schwarz', 9180, -520, 180, '#12a59c'], ['avepoint', 9900, -1420, 180, '#a45bd8'], ['dvelop', 9120, -2900, 180, '#ff4d94']];

neueWelt({
  id: 'trampolin', kind: 'Trampolinwelt', name: 'Große Sprünge', song: 'trampolin', theme: 'trampolin', par: 95,
  intro: 'Digitalisierung in großen Sprüngen! Läute fünf Glocken. Aber ohne Fundament kein Sprung.',
  won: 'Sicher gelandet! Große Sprünge gelingen, wenn das Fundament stimmt.',
  quest: (w, st, P) => { if (!w.tp) return ''; const n = w.tp.gl.filter(g => g.an).length, q = w.tp.bl; return n === 1 && P.x > 3550 && q.some(b => !b.weg) ? `Blasen: ${q.filter(b => b.weg).length} von 4` : n === 5 ? 'Alle Glocken geläutet!' : `Glocken: ${n} von 5`; },
  make: () => {
    const b = new Build({}), A = (f, x, h, ...r) => b[f](x - b.x, h, ...r);
    b.sign(410, 'tp_an').sign(722, 'tp_zeit').flat(1000).step(380); b.sign(70, 'tp_glocke'); b.letter(240, 480, 'S'); b.plat(690, 400, 200).cage(800, 400, 'Probelauf: Teste neue Software erst in einem Team, bevor alle umsteigen.'); b.flat(1000).hill(420, -380);
    b.check(70).sign(200, 'tp_fahrt').flat(300); b.drone(320, 330, 60); b.gap(900).sign(20, 'tp_blase').flat(960 - 0);
    b.check(30).sign(190, 'tp_wand'); A('letter', 5152, 1010, 'D'); A('plat', 5316, 1700, 290); A('cage', 5376, 1700, 'Hilfe im Team: Benenne eine Person, die bei Fragen zur Technik hilft.'); A('cookie', 6050, 120); A('cookie', 6560, 120);
    b.flat(7350 - b.x - 200).sign(140, 'tp_riss').flat(200); b.gap(1600); A('drone', 7620, 390, 60); A('plat', 8146, 160, 284); A('drone', 8680, 400, 60);
    b.check(70); b.sign(200, 'tp_turm'); A('plat', 9610, 1300, 350); A('plat', 9130, 2600, 380); A('plat', 9610, 3900, 370); A('cage', 9660, 3900, 'Rückweg: Prüfe vor der Umstellung, ob sich deine Sicherung zurückspielen lässt.'); A('letter', 9520, 4200, 'S'); A('drone', 9560, 2000, 90); A('drone', 9160, 3060, 60);
    b.flat(2160).sign(20, 'tp_kipp').flat(200).gap(1420).flat(960); return b.done(420);
  },
  mod: {
    noFront: true,
    init(G) {
      const w = G.w, vor = w.checks.filter(k => k.on).pop(), T = w.tp = { tr: tramp(), gl: STATION.map(s => ({ ...s, an: 0, s: 0, yy: s.y, y: s.y - (s.weg || 0) })), bl: BLASE.map(([x, y, a, b], i) => ({ x, y, a, b, i, weg: 0 })), ri: ringe(), stufe: 0, seit: 9, j: 1, vy: 0, py: 0, on: null, halt: 0, f: .62, boden: 0, spur: Array.from({ length: 14 }, () => [0, 0]), si: 0, fund: 0, hint: 0, wt: 0, noise: 0, hoch: 0 };
      if (vor) { T.gl.forEach(g => { if (g.x < vor.x) g.an = 9; }); if (vor.x > 4300) T.bl.forEach(b => b.weg = 9); }
      const C = (x, y) => { const q = { x, y, yy: y, x0: x, b: w.coins.length % 2, h: 0 }; w.coins.push(q); return q; }, S = (x, y, n, d) => { for (let i = 0; i < n; i++) C(x, y - i * d); }, R = (x, y, n, d) => { for (let i = 0; i < n; i++) C(x + i * d, y); };
      R(420, 505, 2, 44); S(560, 380, 4, 62); S(884, 340, 6, 62); R(1060, 125, 4, 44); S(1500, 30, 8, 72); R(1720, -275, 4, 40);
      for (const [x, y] of [[2790, 300], [3020, 260], [3170, 300], [3330, 270], [3475, 300]]) C(x, y), C(x, y - 50); S(4000, 380, 6, 66); R(3700, 330, 2, 44); R(4250, 330, 2, 44); R(4640, 505, 4, 44);
      for (let i = 0; i < 12; i++) if (i !== 7) C(5152 + (i % 2 ? 78 : -78), 300 - i * 118); for (const r of T.ri) { r.c = []; for (let i = -1; i < 2; i++) r.c.push(C(r.x + i * 34 * Math.cos(r.a), r.y - i * 34 * Math.sin(r.a) )); r.got = 0; }
      for (const [x, y] of [[7490, 330], [7750, 270], [8000, 230], [8560, 260], [8795, 290]]) C(x, y), C(x, y - 50); for (const x of [11440, 11910, 12380]) for (let i = 0; i < 4; i++) C(x + 70 + i * 74, 300 - Math.sin((i + .6) / 4 * 3.14) * 90); S(8290, 220, 6, 72); S(9420, 260, 8, 100); S(9800, -900, 8, 100); S(9340, -2200, 8, 100); S(9800, -3500, 8, 110);
      G.st.max = w.coins.length; T.wolke = [[9000, -1650, 1.5], [9700, -1820, 1.9], [10760, -1500, 1.6], [9250, -3000, 1.3], [9960, -2600, 1.3], [5000, -700, 1.1], [5700, -300, 1.3], [4700, -1300, 1.2], [6420, -1000, 1], [10800, -2700, 1.3]];
    },
    spawn(G) { const T = G.w.tp; T.stufe = 0; T.on = null; T.seit = 9; T.j = 1; T.vy = 0; T.py = G.P.y; for (const q of T.tr) { q.n = 0; q.weg = 0; } for (const q of T.spur) { q[0] = G.P.x; q[1] = G.P.y; } if (G.P.x > 8900) T.fund = Math.max(T.fund, .001); },
    label(G) { const T = G.w.tp, P = G.P; return ['Schlag', T.ziel || T.on || P.x > 5004 && P.x < 5300 && P.y > -1140 && !P.ground ? 'Höher!' : P.ground || P.coy > 0 ? 'Sprung' : P.wallT > 0 ? 'Absprung' : 'Schirm']; },
    cam(G, dt) {
      const { P, cam, VW, VH, w } = G, T = w.tp, z = P.vy > 420 && !P.ground ? .36 : P.vy < -700 ? .6 : .62; T.f = dt ? T.f + (z - T.f) * Math.min(1, dt * 3.2) : .62;
      const tx = G.clamp(P.x - VW * .44 + P.vx * .28, 0, w.w - VW), ty = Math.min(800 - VH, P.y - VH * T.f); if (!dt) { cam.x = tx; cam.y = ty; return; }
      cam.x += (tx - cam.x) * Math.min(1, dt * 5); cam.y += (ty - cam.y) * Math.min(1, dt * (4.5 + Math.min(6, Math.abs(P.vy) / 260)));
    },
    after(G, dt) {
      const { P, w, inp, st } = G, T = w.tp, t = st.t; T.seit += dt; T.noise -= dt; T.wt -= dt; T.ziel = null;
      for (const q of T.tr) { const px = q.x, py = q.y; if (q.per) { const a = t / q.per * 6.283; q.x = q.x0 + Math.sin(a) * q.dx; q.y = q.y0 + Math.sin(a) * q.dy; } q.mx = q.x - px; q.my = q.y - py; q.kv += (-q.k * 520 - q.kv * 9) * dt; q.k += q.kv * dt; if (q.weg) { q.weg += dt; if (q.weg > 3.2) { q.weg = 0; q.n = 0; } } }
      for (const g of T.gl) { if (g.an) g.an += dt; g.s = Math.max(0, g.s - dt * .5); if (g.weg && g.y < g.yy && T.bl.every(b => b.weg)) g.y = Math.min(g.yy, g.y + (g.yy - g.y + 60) * 2.2 * dt); }
      for (const b of T.bl) if (b.weg) b.weg += dt; for (const r of T.ri) if (r.got) { r.got += dt; if (r.got < 1.4 && !P.dead) for (const q of r.c) if (!q.got) { const dx = P.x - q.x, dy = P.y - 42 - q.y, d = Math.hypot(dx, dy) || 1, v = Math.min(d, 1700 * dt); q.x += dx / d * v; q.y += dy / d * v; } }
      if (T.fund) T.fund += dt; else if (P.x > 9120 && P.x < 9900) T.fund = .001; 
      if (T.fund) for (let i = 0; i < 4; i++) { const f = .35 + i * .32; if (T.fund > f + .3 && T.fund - dt <= f + .3) { G.quake(6); G.fx('boom'); G.dust(9330 + i * 60, 556, 5); if (i === 3) G.word(9420, 330, 'FUNDAMENT STEHT!', '#8be04e'); } }
      if (P.dead) { T.on = null; T.j = 1; return; }
      const neu = inp.jump && !T.j; T.j = inp.jump ? 1 : 0; const surf = q => q.y + (q.kipp ? (P.x - q.x) * .34 * q.kipp : 0);
      // Trampolin unter der Figur suchen
      if (!P.ground && !T.on && T.vy > 0) for (const q of T.tr) if (!q.weg && Math.abs(P.x + P.vx * .12 - q.x) < q.b + 34) { const d = surf(q) - P.y; if (d > -12 && d < 420) { const tc = d / Math.max(T.vy, 260); if (tc < .7 && (!T.ziel || tc < T.tc)) { T.ziel = q; T.tc = tc; } } }
      const schacht = P.x > 4990 && P.x < 5316 && P.y > -1160 && P.y < 540;
      if (neu && !P.ground && !P.won) { if (T.on || schacht || T.ziel && T.tc < FENSTER + .06) { T.seit = 0; P.glide = false; if (P.vy > 0) P.vy = Math.max(P.vy, T.vy); } } if (schacht && P.vy > 0 && P.glide) P.glide = false;
      if (P.ground) { T.boden += dt; if (T.boden > .25) T.stufe = 0; } else T.boden = 0;
      const los = q => {
        const gut = T.seit < FENSTER + HALT + .06 || T.stampf, alt = T.stufe; q.oft = T.letzt === q ? (q.oft || 0) + 1 : 0; T.letzt = q; let s = gut ? Math.min(3, alt + 1) : inp.jump ? Math.max(alt, Math.min(q.oft > 4 ? 3 : 2, alt + 1)) : 1; if (gut && s < 2) s = 2; T.stufe = s; T.seit = 9; T.stampf = 0;
        const v = (q.mega ? VM : VN)[s - 1]; P.vy = -v; P.jumping = false; P.glide = false; P.pound = 0; P.coy = P.buf = P.wallT = 0; P.ground = false; P.on = null; P.combo = 0; P.hurtT = P.hurtT || 0; P.sx = .68; P.sy = 1.36; q.k = 18 + s * 7; q.kv = -300 * s; T.flug = 0; T.on = null;
        if (q.kipp) { P.vx = q.kipp * 600; P.lock = .42; P.dir = q.kipp; P.vy *= .94; }
        G.tone([240, 330, 440][s - 1], .3, 'sine', .28, [620, 990, 1760][s - 1]); if (s === 3) { G.tone(880, .22, 'triangle', .14, 2200); G.quake(5); } G.word(P.x, q.y - 70, STUFE[s - 1], SCOL[s - 1]); G.burst(P.x, q.y, 4 + s * 5, s === 3 ? ['#8be04e', '#ffcb2e', '#fff'] : ['#fff', q.farbe], 160 + s * 100, 500, 6);
        if (q.riss && ++q.n >= 2) { q.weg = .001; G.tone(500, .3, 'sawtooth', .1, 90); G.word(q.x, q.y + 20, 'RATSCH!', '#ff8a3a'); G.burst(q.x, q.y, 14, [q.farbe, '#fff'], 260); }
        if (q.oft === 3 && s < 3 && T.noise < 0) { T.noise = 9; G.toast(G.touch ? 'Tipp: Drück Sprung genau dann, wenn der Ring grün wird. So kommst du höher.' : 'Tipp: Drück die Leertaste genau dann, wenn der Ring grün wird. So kommst du höher.', 4200); }
      };
      if (T.on) { // im Tuch
        const q = T.on; T.halt += dt; const u = Math.min(1, T.halt / HALT); q.k = Math.sin(u * 1.57) * T.tief; P.y = Math.min(surf(q) + q.k, q.y + q.fuss - 6); P.x += q.mx; P.vy = 0; P.st = 'duck'; P.sx = 1 + .22 * u; P.sy = 1 - .2 * u; if (u >= 1) los(q);
      } else if (!P.won) for (const q of T.tr) {
        if (q.weg || Math.abs(P.x - q.x) > q.b - (P.ground ? 8 : -6)) continue; const y = surf(q);
        if (P.ground) { if (!q.luft && Math.abs(P.y - q.y - q.fuss) < 14) { los(q); break; } }
        else if (T.vy >= 0 && P.vy >= 0 && T.py <= y + 10 - Math.min(0, q.my) && P.y >= y) { T.on = q; T.halt = 0; T.stampf = P.pound > 0; T.tief = 14 + Math.min(1, T.vy / 900) * 16; P.pound = 0; P.glide = false; P.vy = 0; P.y = y; P.vx *= .9; G.tone(120, .12, 'sine', .22, 70); break; }
      }
      // federnde Wände
      for (const q of WAND) if (P.y > q.y0 + 6 && P.y - P.h < q.y1 && P.x + 17 > q.x && P.x - 17 < q.x + q.w) {
        const d = T.px < q.x + q.w / 2 ? -1 : 1; P.x = d < 0 ? q.x - 17.5 : q.x + q.w + 17.5; if (P.ground) { if (P.vx * d < 0) P.vx = 0; continue; }
        const gut = T.seit < .3; P.vx = d * 560; P.vy = Math.min(P.vy, gut ? -1240 : -1010); P.lock = .5; P.dir = d; P.jumping = false; P.glide = false; P.pound = 0; P.sx = .8; P.sy = 1.2; T.seit = 9; T.stufe = Math.max(T.stufe, 1); q.t = t; q.ty = P.y - 40; q.td = d; G.tone(gut ? 420 : 300, .2, 'sine', .24, gut ? 1200 : 800); G.word(P.x + d * 30, P.y - 90, gut ? 'BOING!' : 'HOPP!', gut ? '#8be04e' : '#fff'); G.burst(P.x - d * 16, P.y - 40, 8, ['#fff', '#5b7cff'], 220);
      } else if (!P.ground && T.vy > 0 && T.py <= q.y0 + 6 && P.y >= q.y0 && P.x + 10 > q.x && P.x - 10 < q.x + q.w && q.x < 5000) { P.vy = -900; P.vx = 420; P.lock = .3; P.jumping = false; }
      // Netze: erst nach der Glocke frei
      for (const g of T.gl) if (!g.an && P.x > g.netz - 17 && P.x < g.netz + 60) { P.x = g.netz - 17; if (P.vx > 60) { g.zk = t; P.vx = -170; } if (T.wt < 0) { T.wt = 5; G.toast(g.weg && T.bl.some(b => !b.weg) ? 'Das Netz hält dich auf. Lass erst alle vier Blasen platzen!' : 'Das Netz hält dich auf. Läute erst die Glocke hoch über dem Trampolin!', 3200); } }
      // Glocken
      for (const [i, g] of T.gl.entries()) if (!g.an && Math.abs(P.x - g.x) < 92 && P.y > g.y - 60 && P.y - 92 < g.y + 50) {
        g.an = .001; g.s = 1; const at = Snd.ac?.currentTime || 0; [523, 784, 1047, 1319].forEach((f, k) => Snd.tone(f, .9, 'triangle', .2, 0, at + k * .14)); G.quake(8); G.word(g.x, g.y - 90, 'DING DONG!', '#ffcb2e'); G.burst(g.x, g.y, 30, ['#ffcb2e', '#fff', '#8be04e'], 480); G.plus(g.x, g.y - 150, 100); G.toast(g.txt, i === 4 ? 6200 : 5600); G.sichern(...g.sich); P.hp = P.max; G.hud();
      }
      // Blasen
      for (const b of T.bl) if (!b.weg && Math.hypot(P.x - b.x, P.y - 42 - b.y) < 104) { b.weg = .001; G.tone(900, .12, 'sine', .2, 1900); G.word(b.x, b.y - 40, 'PLOPP!', '#8be04e'); G.plus(b.x, b.y - 90, 25); G.burst(b.x, b.y, 16, ['#fff', '#bff0ff', '#ffc8ea'], 320, 200, 7); const r = T.bl.filter(q => !q.weg).length; if (!r) G.toast('Alle Umwege sind weg! Die Glocke kommt herunter.', 3200); G.hudQ(); }
      // Buchstaben kommen der Figur in der Luft ein Stück entgegen
      for (const l of w.letters) if (!l.got) { const dx = P.x - l.x, dy = P.y - 40 - l.y, d = Math.hypot(dx, dy) || 1; if (d < 190) { const v = Math.min(d, 520 * dt); l.x += dx / d * v; l.y += dy / d * v; } }
      // Ringe
      for (const [i, r] of T.ri.entries()) if (!r.got && Math.hypot(P.x - r.x, P.y - 42 - r.y) < 88) { r.got = .001; const n = T.ri.filter(q => q.got).length; G.tone(520 * 2 ** ((i % 6) * 2 / 12), .25, 'triangle', .22); G.burst(r.x, r.y, 10, ['#ffcb2e', '#fff'], 260); G.plus(r.x, r.y - 60, 20); if (n === T.ri.length) { G.word(P.x, P.y - 130, 'ALLE RINGE!', '#8be04e'); G.plus(P.x, P.y - 170, 200); } }
      // steiler Gleitflug in den Ringstrecken
      if (P.glide && P.vy > 0 && (P.x > 5620 && P.x < 7200 || P.x > 10050) && 560 - P.y > 70) P.y += 300 * dt;
      if (P.x > 6960 && P.x < 7200 && P.ground && !T.g4) { T.g4 = 1; G.sichern(7080, 560); } if (P.x > 11000 && P.x < 11250 && P.ground && !T.g6) { T.g6 = 1; G.sichern(11080, 560); }
      if (T.gl[2].an && T.gl[2].an < 4 && T.gl[2].an > 2.6 && !T.h3) { T.h3 = 1; G.toast(G.touch ? 'Spring nach rechts und halte in der Luft Sprung: Der Schirm trägt dich durch die Ringe.' : 'Spring nach rechts und halte in der Luft die Leertaste: Der Schirm trägt dich durch die Ringe.', 4600); }
      for (const [i, q] of T.wolke.entries()) if (Math.abs(P.vy) > 500 && (T.py - q[1]) * (P.y - q[1]) < 0 && Math.abs(P.x - q[0]) < 150 * q[2]) G.burst(P.x, P.y - 30, 12, ['rgba(255,255,255,.8)'], 240, 0, 14);
      T.flug = (T.flug || 0) + dt; T.sp = (T.sp || 0) + dt; if (T.sp > .022) { T.sp = 0; const q = T.spur[T.si = (T.si + 1) % 14]; q[0] = P.x; q[1] = P.y - 40; }
      T.vy = P.vy; T.py = P.y; T.px = P.x;
    },
    sky(G) { himmel(G); },
    back(G, vis) { hinten(G, vis); },
    front(G, vis) { vorn(G, vis); },
    hud(G) {
      const { c, w, P, VW, VH, cam } = G, T = w.tp, g = T.gl.find(q => !q.an), h = Math.round((560 - P.y) / 37.4);
      if (g && Math.abs(g.x - P.x) < 620 && g.y - cam.y < 60 && (!g.weg || T.bl.every(b => b.weg)) && !P.dead) { // Glocke liegt über dem Bild
        const hoch = VH > VW, x = G.clamp(g.x - cam.x, 70, VW - 70), y = (hoch ? 330 : 215) + Math.sin(G.t * 5) * (G.calm ? 0 : 7); c.beginPath(); c.moveTo(x, y - 62); c.lineTo(x + 26, y - 34); c.lineTo(x - 26, y - 34); c.closePath(); inkPath(c, '#ffcb2e', 4); c.beginPath(); c.roundRect(x - 58, y - 30, 116, 38, 12); inkPath(c, '#fff', 3.5); glocke(c, x - 36, y - 13, .24, 0, 0); c.fillStyle = INK; font(c, 22); c.fillText(Math.max(1, Math.round((P.y - g.y - 100) / 37.4)) + ' m', x + 14, y - 3);
      }
      if (h > 24) { const x = VW - 74, y = VH > VW ? 172 : 112; c.beginPath(); c.roundRect(x - 58, y - 30, 116, 60, 13); inkPath(c, '#002d60', 4); c.fillStyle = '#9fdcff'; font(c, 15); c.fillText('HÖHE', x, y - 9); c.fillStyle = '#fff'; font(c, 28); c.fillText(h + ' m', x, y + 19); }
    }
  }
});

// ---------- Kulisse ----------
const halb = im => { const k = document.createElement('canvas'); k.width = LW / 2; k.height = LH / 2; k.getContext('2d').drawImage(im, 0, 0, LW / 2, LH / 2); im.width = im.height = 0; return k; }; // weiche Wolken brauchen nur ein Viertel des Speichers, das spart viel Zeit je Bild
SCENES.trampolin = T => [
  [.05, layer(301, (c, R) => { // ferne Berge
    for (let i = 0; i < 9; i++) { const x = i * 267 + 60 + R() * 60, h = 330 + R() * 210; c.fillStyle = G2(c, LH - h, LH, '#cfe9f6', '#a9d6ea'); c.beginPath(); c.moveTo(x - 300, LH); c.quadraticCurveTo(x - 90, LH - h * .7, x, LH - h); c.quadraticCurveTo(x + 110, LH - h * .65, x + 300, LH); c.fill(); c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(x, LH - h); c.quadraticCurveTo(x + 40, LH - h * .84, x + 58, LH - h * .8); c.lineTo(x + 20, LH - h * .84); c.lineTo(x - 6, LH - h * .76); c.lineTo(x - 26, LH - h * .84); c.lineTo(x - 52, LH - h * .78); c.quadraticCurveTo(x - 22, LH - h * .9, x, LH - h); c.fill(); } })],
  [.14, layer(302, (c, R) => { // Park: Achterbahn, Zelte
    c.strokeStyle = '#86bfe0'; c.lineWidth = 5; c.beginPath(); const Y = x => LH - 330 - Math.sin(x / 2400 * 6.283 * 3) * 110 - Math.sin(x / 2400 * 6.283 * 5) * 60; for (let x = 0; x < 2400; x += 40) { c.moveTo(x, LH); c.lineTo(x, Y(x)); c.moveTo(x, Y(x) + 60); c.lineTo(x + 40, Y(x + 40) + 130); } c.stroke();
    for (const [w, col] of [[16, '#5b9fce'], [7, '#f2fbff']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let x = 0; x <= 2400; x += 20) c[x ? 'lineTo' : 'moveTo'](x, Y(x)); c.stroke(); }
    for (let i = 0; i < 7; i++) { const x = i * 343 + 40 + R() * 90, w = 170 + R() * 60, h = 150 + R() * 50, col = ['#ff9ab8', '#ffd27a', '#8ce0c8', '#b3a4f0'][i % 4]; for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#fdf6ea' : col; c.beginPath(); c.moveTo(x + w / 2, LH - h - 90); c.quadraticCurveTo(x + w / 2 + (k - 3) * w / 8, LH - h - 20, x + k * w / 6, LH - h); c.lineTo(x + (k + 1) * w / 6, LH - h); c.quadraticCurveTo(x + w / 2 + (k - 2) * w / 8, LH - h - 20, x + w / 2, LH - h - 90); c.fill(); c.fillRect(x + k * w / 6, LH - h, w / 6 + 1, h); } c.fillStyle = col; c.fillRect(x + w / 2 - 2, LH - h - 126, 4, 40); c.beginPath(); c.moveTo(x + w / 2 + 2, LH - h - 126); c.lineTo(x + w / 2 + 34, LH - h - 114); c.lineTo(x + w / 2 + 2, LH - h - 102); c.fill(); }
    c.fillStyle = '#7cc6c4'; for (let i = 0; i < 15; i++) puff(c, i * 160, LH - 20 - R() * 30, 90, R); })],
  [.3, layer(303, (c, R) => { // Baumreihe mit Wimpeln
    for (let i = 0; i < 7; i++) { const x = i * 343 + 70 + R() * 80, h = 230 + R() * 130; c.strokeStyle = '#5d6f9c'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, LH); c.quadraticCurveTo(x + 14, LH - h * .5, x, LH - h); c.stroke(); c.fillStyle = '#3fa794'; puff(c, x, LH - h, 92, R, 11); c.fillStyle = '#6cc9a4'; puff(c, x + 20, LH - h - 26, 50, R); }
    for (let i = 0; i < 6; i++) { const x0 = i * 400, x1 = x0 + 400, y = LH - 330; c.strokeStyle = '#eef8ff'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo(x0 + 200, y + 110, x1, y); c.stroke(); for (let k = 1; k < 10; k++) { const u = k / 10, px = x0 + 400 * u, py = y + 220 * u * (1 - u); c.fillStyle = ['#ff7fae', '#ffd45a', '#4fc9bb', '#8c9cff'][k % 4]; c.beginPath(); c.moveTo(px - 13, py); c.lineTo(px + 13, py); c.lineTo(px, py + 28); c.fill(); } c.fillStyle = '#5d6f9c'; c.fillRect(x0 - 5, y - 14, 10, LH - y + 14); }
    c.fillStyle = '#2f8c88'; for (let i = 0; i < 20; i++) puff(c, i * 120, LH + 8 - R() * 36, 66, R); })],
  [.2, halb(layer(304, (c, R) => { for (let i = 0; i < 13; i++) { const x = i * 185 + R() * 60, y = 110 + (i * 5 % 9) * 92, r = 38 + R() * 46; c.fillStyle = G2(c, y - r, y + r, '#ffffff', '#d3ecfb'); puff(c, x, y, r, R, 10); } }))]
];
const STERNE = (R => Array.from({ length: 70 }, () => [R(), R(), 1 + R() * 2.4]))(rng(991));
function himmel(G) {
  const { c, VW, VH, cam, t, S } = G, alt = Math.max(0, 800 - VH - cam.y), k = G.clamp((alt - 500) / 3600, 0, 1), m = G.clamp((alt - 1700) / 2300, 0, 1), g = c.createLinearGradient(0, 0, 0, VH);
  const m3 = (a, b, d) => k < .45 ? mixc(a, b, k / .45) : mixc(b, d, (k - .45) / .55); g.addColorStop(0, m3('#1f8fe0', '#2a55d0', '#140f3f')); g.addColorStop(.5, m3('#8fdcf7', '#7fa4ff', '#40348f')); g.addColorStop(1, m3('#fff0c2', '#ffc4e6', '#e07fb0')); c.fillStyle = g; c.fillRect(0, 0, VW, VH);
  if (m > 0) { c.fillStyle = '#fff'; for (const [i, [a, b, r]] of STERNE.entries()) { c.globalAlpha = m * (.55 + Math.sin(t * 2 + i) * .4); c.beginPath(); c.arc(((a * 1.2 - cam.x * .00002) % 1 + 1) % 1 * VW, b * VH * .8, r, 0, 7); c.fill(); } c.globalAlpha = 1; }
  const sx = VW * .74, sy = VH * .26 + alt * .16; if (sy < VH + 300) { const r = c.createRadialGradient(sx, sy, 20, sx, sy, 330); r.addColorStop(0, 'rgba(255,252,225,1)'); r.addColorStop(.2, 'rgba(255,248,200,.65)'); r.addColorStop(1, 'rgba(255,248,200,0)'); c.fillStyle = r; c.fillRect(sx - 330, sy - 330, 660, 660); }
  if (m > 0) { const x = VW * .24, y = VH * .3 - (4300 - alt) * .12, r = Math.min(110, VW * .13); c.save(); c.globalAlpha = m; c.beginPath(); c.arc(x, y, r, 0, 7); inkPath(c, '#fff3cf', 4); c.fillStyle = 'rgba(214,180,120,.45)'; for (const [a, b, q] of [[-.4, -.2, .22], [.3, .3, .28], [.35, -.42, .13], [-.25, .5, .14]]) { c.beginPath(); c.arc(x + a * r, y + b * r, q * r, 0, 7); c.fill(); } c.restore(); }
  const L = S.layers, z = Math.max(1, VH / LH), lw = LW * z, F_ = [.22, .36, .55];
  if (alt > 150) { const im = L[3][1]; c.globalAlpha = G.clamp((alt - 150) / 500, 0, 1) * (1 - m * .55); let x0 = -((cam.x * .2 + t * 8) % LW); if (x0 > 0) x0 -= LW; for (let y = (alt * .4) % LH - LH; y < VH; y += LH) for (let x = x0; x < VW; x += LW) c.drawImage(im, x, y, LW, LH); c.globalAlpha = 1; }
  for (let i = 0; i < 3; i++) { const y = VH - LH * z + alt * F_[i]; if (y > VH) continue; let x = -((cam.x * L[i][0]) % lw); if (x > 0) x -= lw; if (i === 1) for (let q = x; q < VW; q += lw) rad(c, q + 1010 * z, y + 520 * z, 185 * z, t * (G.calm ? 0 : .12)); for (; x < VW; x += lw) c.drawImage(L[i][1], x, y, lw, LH * z); }
}
function rad(c, x, y, r, a) { // Riesenrad
  if (x < -r - 40 || x > 3000) return; c.save(); c.translate(x, y); c.strokeStyle = '#7fb2dc'; c.lineWidth = 11; c.beginPath(); c.moveTo(-90, r * 1.6); c.lineTo(0, 0); c.lineTo(90, r * 1.6); c.stroke(); c.lineWidth = 9; c.strokeStyle = '#f4fbff'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.moveTo(r * .82, 0); c.arc(0, 0, r * .82, 0, 7); c.stroke(); c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 12; i++) { const q = a + i * .5236; c.moveTo(0, 0); c.lineTo(Math.cos(q) * r, Math.sin(q) * r); } c.stroke();
  for (let i = 0; i < 12; i++) { const q = a + i * .5236, X = Math.cos(q) * r, Y = Math.sin(q) * r; c.fillStyle = ['#ff8fb4', '#ffd45a', '#5fcfc0', '#97a4ff'][i % 4]; c.beginPath(); c.arc(X, Y + 12, 17, 0, Math.PI); c.fill(); c.beginPath(); c.arc(X, Y + 4, 19, Math.PI, 0); c.fill(); c.fillStyle = '#fff'; c.fillRect(X - 15, Y + 4, 30, 6); } c.fillStyle = '#ffd45a'; c.beginPath(); c.arc(0, 0, 20, 0, 7); c.fill(); c.restore();
}
let WOLKE; const wolkenbild = () => { if (!WOLKE) { WOLKE = document.createElement('canvas'); WOLKE.width = 520; WOLKE.height = 240; const c = WOLKE.getContext('2d'), R = rng(77); for (const [o, col] of [[7, 'rgba(70,110,170,.55)'], [0, G2(c, 40, 210, '#ffffff', '#c9e4f8')]]) { c.fillStyle = col; for (const [x, y, r] of [[110, 150, 58], [190, 110, 72], [290, 96, 80], [380, 135, 64], [440, 165, 44], [250, 165, 60]]) { c.beginPath(); c.arc(x, y, r + o, 0, 7); c.fill(); } } } return WOLKE; };

// ---------- Dinge ----------
function ballon(c, x, y, r, col, seil = 0, t = 0) {
  if (seil) { c.strokeStyle = INK; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x, y + r * 1.25); c.quadraticCurveTo(x + Math.sin(t * 1.6 + x) * 8, y + r + seil * .5, x, y + r * 1.2 + seil); c.stroke(); }
  c.beginPath(); c.moveTo(x - 6, y + r * 1.32); c.lineTo(x, y + r * 1.12); c.lineTo(x + 6, y + r * 1.32); c.closePath(); inkPath(c, shade(col, -.2), 2.4); c.beginPath(); c.moveTo(x, y + r * 1.2); c.bezierCurveTo(x - r * 1.35, y + r * .35, x - r * 1.05, y - r, x, y - r); c.bezierCurveTo(x + r * 1.05, y - r, x + r * 1.35, y + r * .35, x, y + r * 1.2); inkPath(c, col, 3);
  c.fillStyle = 'rgba(30,10,50,.14)'; c.beginPath(); c.ellipse(x - r * .48, y + r * .2, r * .28, r * .62, .3, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.65)'; c.beginPath(); c.ellipse(x + r * .38, y - r * .45, r * .17, r * .3, -.6, 0, 7); c.fill();
}
function glocke(c, x, y, s, a, an) {
  c.save(); c.translate(x, y - 62 * s); c.rotate(a); c.scale(s, s); c.beginPath(); c.arc(0, 0, 13, 0, 7); c.lineWidth = 12; c.strokeStyle = INK; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#ffe07a'; c.stroke(); c.save(); c.rotate(-a * .7); c.beginPath(); c.arc(0, 112, 17, 0, 7); inkPath(c, '#c9831a', 4); c.restore();
  c.beginPath(); c.moveTo(-22, 14); c.bezierCurveTo(-52, 30, -40, 76, -68, 98); c.quadraticCurveTo(0, 116, 68, 98); c.bezierCurveTo(40, 76, 52, 30, 22, 14); c.quadraticCurveTo(0, 2, -22, 14); c.closePath(); const g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#d98a12'); g.addColorStop(.45, '#ffc928'); g.addColorStop(.7, '#fff0a0'); g.addColorStop(1, '#f0a81c'); inkPath(c, g, 5);
  c.strokeStyle = '#a8600c'; c.lineWidth = 4; c.beginPath(); c.moveTo(-54, 84); c.quadraticCurveTo(0, 98, 54, 84); c.moveTo(-38, 40); c.quadraticCurveTo(0, 50, 38, 40); c.stroke(); if (an) { c.beginPath(); c.arc(0, 64, 21, 0, 7); inkPath(c, '#8be04e', 3.4); c.strokeStyle = '#fff'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-9, 64); c.lineTo(-2, 72); c.lineTo(10, 56); c.stroke(); } c.restore();
}
function trampHinten(c, q, t, T) {
  const { x, y, b } = q, k = q.k; c.save(); c.translate(x, y); const lebt = !q.weg, auf = q.weg > 2.7 ? (q.weg - 2.7) * 2 : 1;
  if (q.luft) for (const s of [-1, 1]) { const w = Math.sin(t * 1.7 + x + s) * 5, r = q.kipp ? s * b * .32 * q.kipp : 0; c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.moveTo(s * (b - 2), r); c.lineTo(s * (b + 26) + w, -96); c.moveTo(s * (b - 2), r); c.lineTo(s * (b + 4) + w, -118); c.stroke(); ballon(c, s * (b + 4) + w, -152, 25, BUNT[(q.x0 / 7 + (s > 0 ? 2 : 0) | 0) % 6]); ballon(c, s * (b + 30) + w, -128, 23, BUNT[(q.x0 / 7 + 3 + (s > 0 ? 1 : 0) | 0) % 6]); }
  else if (q.fuss > 100) { /* steht auf den Fundamentsteinen */ } else for (const s of [-1, -.35, .35, 1]) { const o = Math.abs(s) < 1 ? 12 : 4, h = q.fuss + (q.kipp ? 0 : 0), top = q.kipp ? s * b * .34 * q.kipp : 0; c.lineCap = 'round'; for (const [l, col] of [[12, INK], [6, '#dfe6f2']]) { c.strokeStyle = col; c.lineWidth = l; c.beginPath(); c.moveTo(s * (b - 10), top + o); c.lineTo(s * (b - 4), h); c.lineTo(s * (b - 4) + (s < 0 ? -9 : 9), h); c.stroke(); } }
  if (q.kipp) c.rotate(.328 * q.kipp); const ry = Math.max(13, b * .17);
  c.beginPath(); c.ellipse(0, 5, b + 9, ry + 5, 0, 0, 7); inkPath(c, shade(q.farbe, -.35), 3.4); c.beginPath(); c.ellipse(0, 0, b + 9, ry + 4, 0, 0, 7); inkPath(c, q.farbe, 3.4); c.beginPath(); c.ellipse(0, 0, b - 12, ry - 4, 0, 0, 7); inkPath(c, lebt ? '#20306e' : 'rgba(20,10,50,.35)', 2.6);
  if (lebt) { const d = Math.max(-10, k); if (Math.abs(d) > 1) { c.beginPath(); c.moveTo(-b + 13, 0); c.bezierCurveTo(-b * .4, d * 1.5, b * .4, d * 1.5, b - 13, 0); c.bezierCurveTo(b * .4, d * 1.5 + ry, -b * .4, d * 1.5 + ry, -b + 13, 0); inkPath(c, '#2c4196', 2.2); }
    c.strokeStyle = q.riss ? '#ffd9a8' : 'rgba(160,200,255,.6)'; c.lineWidth = 1.8; c.beginPath(); for (let i = -2; i < 3; i++) { c.moveTo(i * b * .3, -ry * .55 * (1 - Math.abs(i) * .2) + d * .8 * (1 - Math.abs(i) * .3)); c.lineTo(i * b * .33, ry * .55 * (1 - Math.abs(i) * .2) + d * (1 - Math.abs(i) * .3)); } c.stroke();
    if (q.riss) { c.fillStyle = '#ff8a3a'; c.strokeStyle = '#fff3df'; c.lineWidth = 2; for (const [a, r] of [[-.4, -.2], [.35, .25]]) { c.save(); c.translate(a * b, d * .7); c.rotate(r); c.fillRect(-11, -5, 22, 10); c.setLineDash([3, 3]); c.strokeRect(-11, -5, 22, 10); c.setLineDash([]); c.restore(); } if (q.n) { c.strokeStyle = INK; c.lineWidth = 3.4; c.beginPath(); c.moveTo(-16, -8 + d); c.lineTo(-4, -2 + d); c.lineTo(-10, 3 + d); c.lineTo(8, 9 + d); c.stroke(); } }
    if (q.kipp) { c.fillStyle = '#ffcb2e'; for (const o of [-22, 4]) { c.beginPath(); c.moveTo(q.kipp * o, -7); c.lineTo(q.kipp * (o + 20), 0); c.lineTo(q.kipp * o, 7); c.fill(); } } }
  else { c.strokeStyle = '#fff3df'; c.lineWidth = 3; c.beginPath(); for (const s of [-1, 1]) { c.moveTo(s * (b - 14), 0); c.quadraticCurveTo(s * b * .6, 14 + Math.sin(t * 9 + s) * 5, s * b * .5, 34); c.moveTo(s * (b - 26), 5); c.lineTo(s * b * .55, 24); } c.stroke(); if (q.weg > 2.2) { c.globalAlpha = (q.weg - 2.2); c.beginPath(); c.ellipse(0, 0, (b - 12) * (q.weg - 2.2), ry - 4, 0, 0, 7); c.fillStyle = '#20306e'; c.fill(); c.globalAlpha = 1; } }
  c.strokeStyle = '#eef4ff'; c.lineWidth = 2.2; c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * .3927 + .2; c.moveTo(Math.cos(a) * (b - 13), Math.sin(a) * (ry - 4)); c.lineTo(Math.cos(a) * (b - 4), Math.sin(a) * (ry)); } c.stroke(); c.restore();
}
function trampVorn(c, q, t, G, T) { // vorderer Rand, Stufenlampen, Takt-Ring
  const { x, y, b } = q, ry = Math.max(13, b * .17); c.save(); c.translate(x, y); if (q.kipp) c.rotate(.328 * q.kipp);
  c.beginPath(); c.ellipse(0, 0, b + 9, ry + 4, 0, .12, Math.PI - .12); c.ellipse(0, 0, b - 10, ry - 4, 0, Math.PI - .12, .12, true); c.closePath(); inkPath(c, q.farbe, 3); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 1, b + 1, ry, 0, .5, 1.3); c.stroke();
  if (!q.kipp) { const n = T.letzt === q || T.ziel === q ? T.stufe : 0; c.beginPath(); c.roundRect(-34, ry + 1, 68, 22, 8); inkPath(c, '#241447', 2.8); for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-20 + i * 20, ry + 12, 6, 0, 7); c.fillStyle = n > i ? SCOL[i] : '#5c4b86'; c.fill(); } }
  if (T.ziel === q && !q.weg) { const f = T.tc < FENSTER + .02, r = 1 + Math.max(0, T.tc - .06) * 1.5; c.beginPath(); c.ellipse(0, 0, (b + 9) * r, (ry + 6) * r, 0, 0, 7); c.strokeStyle = INK; c.lineWidth = f ? 13 : 9; c.stroke(); c.strokeStyle = f ? '#8be04e' : '#fff'; c.lineWidth = f ? 8 : 4.5; c.stroke(); } c.restore();
}
function netz(c, g, G, t) {
  const { cam, VH } = G, f = g.an ? Math.min(1, g.an * 1.3) : 0; if (f >= 1) return; const gy = g.netz === 5610 ? -1140 : g.netz === 8436 ? 400 : g.netz === 1960 ? 180 : 560, y0 = Math.max(cam.y - 60, cam.y + (gy - cam.y) * f), y1 = Math.min(cam.y + VH + 40, gy), x = g.netz, d = st => st - (g.zk || -9), z = d(G.st.t), w = z < .8 ? Math.sin(z * 26) * 9 * (.8 - z) : 0; if (y1 <= y0) return;
  c.strokeStyle = 'rgba(29,16,38,.75)'; c.lineWidth = 5; c.beginPath(); const s = 42; for (let y = Math.floor(y0 / s) * s; y < y1; y += s) { const a = Math.max(y, y0), b = Math.min(y + s, y1); c.moveTo(x, a); c.lineTo(x + 40 + w, b); c.moveTo(x + 40 + w, a); c.lineTo(x, b); } c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 2.4; c.stroke();
  for (const o of [-3, 43]) { c.beginPath(); c.roundRect(x + o - 4, y0, 8, y1 - y0, 4); inkPath(c, '#ff4d94', 2.6); }
}
function wand(c, q, t, G) {
  const { cam, VH } = G, y0 = Math.max(q.y0, cam.y - 80), y1 = Math.min(q.y1, cam.y + VH + 80); if (y1 < y0) return; const z = G.st.t - (q.t ?? -9), B = z < .5 ? Math.sin(z * 22) * 15 * (1 - z * 2) : 0;
  c.beginPath(); c.roundRect(q.x, q.y0, q.w, q.y1 - q.y0, 14); inkPath(c, '#3d5be0', 4); c.save(); c.beginPath(); c.rect(q.x + 9, y0, q.w - 18, y1 - y0); c.clip(); c.fillStyle = '#20306e'; c.fillRect(q.x + 9, Math.max(q.y0 + 14, y0), q.w - 18, Math.min(q.y1 - 14, y1) - Math.max(q.y0 + 14, y0)); c.fillStyle = '#7fd0ff'; for (let y = Math.floor(y0 / 90) * 90; y < y1; y += 90) { c.beginPath(); c.moveTo(q.x + 12, y + 20); c.lineTo(q.x + q.w / 2, y + 2); c.lineTo(q.x + q.w - 12, y + 20); c.lineTo(q.x + q.w - 12, y + 32); c.lineTo(q.x + q.w / 2, y + 14); c.lineTo(q.x + 12, y + 32); c.fill(); } c.restore();
  c.strokeStyle = '#eef4ff'; c.lineWidth = 2.4; c.beginPath(); for (let y = Math.floor(y0 / 30) * 30 + 15; y < y1; y += 30) if (y > q.y0 + 12 && y < q.y1 - 8) { c.moveTo(q.x + 2, y); c.lineTo(q.x + 10, y); c.moveTo(q.x + q.w - 10, y); c.lineTo(q.x + q.w - 2, y); } c.stroke();
  for (const [x, col] of [[q.x, '#ffc928'], [q.x + q.w, '#ffc928']]) { const d = q.td && (q.td < 0) === (x === q.x) ? -B * q.td : 0; c.lineCap = 'round'; for (const [l, k] of [[11, INK], [6, col]]) { c.strokeStyle = k; c.lineWidth = l; c.beginPath(); c.moveTo(x, Math.max(y0, q.y0 + 10)); if (d) { c.lineTo(x, q.ty - 90); c.quadraticCurveTo(x + d * 1.6, q.ty, x, q.ty + 90); } c.lineTo(x, Math.min(y1, q.y1 - 8)); c.stroke(); } }
}
function blase(c, b, t) {
  if (b.weg) return; const y = b.y + Math.sin(t * 1.8 + b.i) * 8, r = 62; c.save(); c.translate(b.x, y); c.scale(1 + Math.sin(t * 3 + b.i) * .025, 1 - Math.sin(t * 3 + b.i) * .025); const g = c.createRadialGradient(-14, -18, 8, 0, 0, r); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(.7, 'rgba(190,232,255,.55)'); g.addColorStop(1, 'rgba(255,150,220,.75)'); c.beginPath(); c.arc(0, 0, r, 0, 7); inkPath(c, g, 3.4); c.strokeStyle = '#fff'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, r - 11, -2.7, -1.8); c.stroke(); c.beginPath(); c.arc(0, 0, r - 11, .5, .8); c.stroke(); schrift(c, b.a, 0, -3, 23, '#fff', 6); schrift(c, b.b, 0, 22, 23, '#fff', 6); c.restore();
}
function ring(c, r, t, vorn) {
  if (r.got > .5) return; c.save(); c.translate(r.x, r.y); c.rotate(-r.a + 0); const s = r.got ? 1 + r.got * 1.6 : 1; c.globalAlpha = r.got ? 1 - r.got * 2 : 1; c.scale(s, s); const a = vorn ? [0, Math.PI] : [Math.PI, 6.2832]; for (const [l, col] of [[19, INK], [12, r.got ? '#8be04e' : '#ffc928']]) { c.strokeStyle = col; c.lineWidth = l; c.beginPath(); c.ellipse(0, 0, 88, 27, 0, ...a); c.stroke(); } c.strokeStyle = '#ff4d94'; c.lineWidth = 12; for (let i = 0; i < 4; i++) { const q = a[0] + (i + .25) * .785; c.beginPath(); c.ellipse(0, 0, 88, 27, 0, q, q + .36); c.stroke(); } c.restore();
}
function stand(c, k, x, y, b) { // Werbewand am Trampolinplatz
  const h = b * .46; for (const s of [-1, 1]) { c.beginPath(); c.roundRect(x + s * (b / 2 - 16) - 6, y - 92 - h, 12, 98 + h, 4); inkPath(c, '#dfe6f2', 3); } schild(c, k, x, y - 84 - h / 2, b, h); c.fillStyle = 'rgba(29,16,38,.18)'; c.fillRect(x - b / 2 + 10, y - 80, b - 20, 5);
}
function fahne(c, i, n, x, y, an, h = 0) { // Stationsschild
  if (h) { c.beginPath(); c.roundRect(x - 6, y - h - 60, 12, h + 64, 4); inkPath(c, '#a5672f', 3); y -= h; }
  font(c, 25); const b = c.measureText(n).width + 74; if (!h) { c.beginPath(); c.roundRect(x - 6, y - 66, 12, 70, 4); inkPath(c, '#a5672f', 3); } c.beginPath(); c.moveTo(x - b / 2, y - 112); c.lineTo(x + b / 2, y - 112); c.lineTo(x + b / 2 + 18, y - 88); c.lineTo(x + b / 2, y - 64); c.lineTo(x - b / 2, y - 64); c.closePath(); inkPath(c, an ? '#2f9e5c' : '#002d60', 4); c.beginPath(); c.arc(x - b / 2 + 4, y - 88, 25, 0, 7); inkPath(c, '#ffcb2e', 4); c.fillStyle = INK; font(c, 30); c.fillText(i, x - b / 2 + 4, y - 77); c.fillStyle = '#fff'; font(c, 25); c.fillText(n, x + 18, y - 79);
}
// Kulissen der Stationen
function regal(c, x, y) { c.beginPath(); c.roundRect(x - 92, y - 212, 184, 214, 8); inkPath(c, '#b9804a', 4); c.fillStyle = '#6e4426'; for (let j = 0; j < 3; j++) c.fillRect(x - 82, y - 202 + j * 68, 164, 58); // Regal mit Geräten
  const G = (a, b, w, h, col) => { c.beginPath(); c.roundRect(x + a, y + b - h, w, h, 4); inkPath(c, col, 2.6); }; G(-74, -144, 54, 42, '#cfd8e6'); c.fillStyle = '#4fb5e8'; c.fillRect(x - 68, y - 181, 42, 28); G(-8, -144, 26, 46, '#ffc928'); G(26, -144, 44, 28, '#ff8fb4'); G(-72, -76, 34, 46, '#5a6a86'); c.fillStyle = '#8be04e'; c.fillRect(x - 65, y - 114, 5, 5); G(-28, -76, 60, 18, '#dfe6f2'); G(-20, -94, 44, 14, '#8fd9cf'); G(44, -76, 28, 40, '#c3a4f0'); G(-70, -8, 72, 40, '#ffd9a0'); c.strokeStyle = '#a5672f'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 34, y - 47); c.lineTo(x - 34, y - 9); c.stroke(); G(14, -8, 56, 46, '#8a9bb8'); c.fillStyle = '#20306e'; c.fillRect(x + 20, y - 48, 44, 28);
}
function rad2(c, x, y, r, n, col, a) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); for (let i = 0; i < n * 4; i++) { const q = i / (n * 4) * 6.283, k = i % 4 < 2 ? r : r * .8; c[i ? 'lineTo' : 'moveTo'](Math.cos(q) * k, Math.sin(q) * k); } c.closePath(); inkPath(c, col, 3.6); c.beginPath(); c.arc(0, 0, r * .36, 0, 7); inkPath(c, '#fff', 3.2); c.restore(); }
function tafel(c, x, y) { for (const s of [-1, 1]) { c.beginPath(); c.roundRect(x + s * 70 - 5, y - 60, 10, 64, 3); inkPath(c, '#a5672f', 2.6); } c.beginPath(); c.roundRect(x - 104, y - 176, 208, 122, 7); inkPath(c, '#a5672f', 4); c.fillStyle = '#1f6a58'; c.fillRect(x - 95, y - 167, 190, 104); c.fillStyle = '#eafff4'; font(c, 23); c.fillText('Übung macht', x, y - 128); c.fillText('den Meister', x, y - 100); c.strokeStyle = '#ffe07a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 60, y - 84); c.quadraticCurveTo(x, y - 74, x + 60, y - 86); c.stroke(); }
function stecker(c, x, y, t) { // zwei Teile, die zusammenpassen
  const o = 8 + Math.sin(t * 1.6) * 7; for (const s of [-1, 1]) { c.save(); c.translate(x + s * (46 + o), y - 96); c.beginPath(); if (s < 0) { c.moveTo(-44, -40); c.lineTo(34, -40); c.lineTo(34, -15); c.arc(44, 0, 18, -2.2, 2.2); c.lineTo(34, 40); c.lineTo(-44, 40); } else { c.moveTo(44, -40); c.lineTo(-34, -40); c.lineTo(-34, -16); c.arc(-24, 0, 19, -2.2, 2.2); c.lineTo(-34, 40); c.lineTo(44, 40); } c.closePath(); inkPath(c, s < 0 ? '#0076c0' : '#ff8a3a', 4); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-28, -29); c.lineTo(14, -29); c.stroke(); c.restore(); c.beginPath(); c.roundRect(x + s * (60 + o) - 5, y - 58, 10, 62, 3); inkPath(c, '#dfe6f2', 2.8); }
}
function fundament(c, T) { // vier Steine fallen unter das große Trampolin
  for (let i = 0; i < 4; i++) { const u = Math.min(1, Math.max(0, (T.fund - .35 - i * .32) / .3)), y = 560 - (1 - u * u) * 900, x = 9294 + i * 63; if (!u) continue; c.beginPath(); c.roundRect(x, y - 88, 62, 90, 6); inkPath(c, G2(c, y - 88, y, ['#ffb3cf', '#ffdf8a', '#9be8d8', '#b9c4ff'][i], ['#e0699a', '#e0a030', '#2fa597', '#6f80e0'][i]), 4); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(x + 7, y - 81, 46, 6); c.fillStyle = INK; font(c, 34); c.fillText(i + 1, x + 31, y - 32); }
}
function hinten(G, vis) {
  const { c, w, t, cam, VH, P } = G, T = w.tp, vy = (y, m = 200) => y > cam.y - m && y < cam.y + VH + m;
  // Türme
  const mast = (x0, x1, y0, y1) => { if (!vis((x0 + x1) / 2, 420)) return; const a = Math.max(y0, cam.y - 170), b = Math.min(y1, cam.y + VH + 170); if (b < a) return; c.lineCap = 'round'; c.beginPath(); for (let y = y1; y > y0; y -= 150) if (y > a - 150 && y < b + 150) { const o = Math.max(y0, y - 150); c.moveTo(x0, y); c.lineTo(x1, o); c.moveTo(x1, y); c.lineTo(x0, o); c.moveTo(x0, o); c.lineTo(x1, o); } c.strokeStyle = 'rgba(29,16,38,.6)'; c.lineWidth = 9; c.stroke(); c.strokeStyle = '#ffd98a'; c.lineWidth = 5; c.stroke(); c.beginPath(); for (const x of [x0, x1]) { c.moveTo(x, a); c.lineTo(x, b); } c.strokeStyle = INK; c.lineWidth = 17; c.stroke(); c.strokeStyle = '#ff7a59'; c.lineWidth = 10; c.stroke(); };
  mast(5360, 5560, -1140, 560); mast(9680, 9900, -3340, 560); mast(9190, 9440, -2040, 380); mast(8200, 8380, 400, 900);
  for (const [k, x, y, b] of LOGOS) if (vis(x, 200) && vy(y - 100, 260)) stand(c, k, x, y, b);
  for (const [i, s] of STATION.entries()) if (vis(s.sx, 300) && vy(s.sy, 260)) fahne(c, i + 1, s.n, s.sx, s.sy, T.gl[i].an, s.hoch);
  if (vis(1340, 200)) { regal(c, 1352, 180); } if (vis(4000, 400) && vy(300, 400)) { const a = G.calm ? 0 : t * .7; rad2(c, 4112, 470, 50, 9, '#ff8a3a', a); rad2(c, 4152, 400, 32, 7, '#ffc928', -a * 1.45); } if (vis(6835, 200)) stecker(c, 6835, 560, t); if (vis(6100, 200) && vy(500, 300)) tafel(c, 6100, 560);
  if (T.fund && vis(9420, 260) && vy(500, 1200)) fundament(c, T);
  for (const [k, x, y, b, col] of BALLON) if (vis(x, 260) && vy(y, 330)) { const o = Math.sin(t * .8 + x) * 9; for (const s of [-1, 1]) { c.strokeStyle = INK; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x + s * b * .36, y + o - 34); c.lineTo(x + s * 14, y + o - 78); c.stroke(); } ballon(c, x, y + o - 170, 76, col); schild(c, k, x, y + o, b); }
  for (const q of WAND) if (vis(q.x, 200)) wand(c, q, t, G); for (const g of T.gl) if (vis(g.netz, 120)) netz(c, g, G, t);
  for (const g of T.gl) if (vis(g.x, 260) && vy(g.y, 300)) { const y = g.y + Math.sin(t * 1.5 + g.x) * 6; if (!g.an) { const r = c.createRadialGradient(g.x, y, 20, g.x, y, 190); r.addColorStop(0, 'rgba(255,240,150,.8)'); r.addColorStop(1, 'rgba(255,240,150,0)'); c.fillStyle = r; c.fillRect(g.x - 190, y - 190, 380, 380); } c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); for (const s of [-1, 0, 1]) { c.moveTo(g.x, y - 70); c.lineTo(g.x + s * 56, y - 138 - (s ? 0 : 22)); } c.stroke(); ballon(c, g.x - 58, y - 180, 36, '#ff4d94'); ballon(c, g.x + 58, y - 180, 36, '#12a59c'); ballon(c, g.x, y - 210, 40, '#5b7cff'); glocke(c, g.x, y, 1, g.s ? Math.sin(t * 11) * .6 * g.s : Math.sin(t * 1.5) * .05, g.an); }
  for (const r of T.ri) if (vis(r.x, 200) && vy(r.y)) ring(c, r, t, 0);
  if (vis(w.goal, 420) && vy(300, 500)) ziel(c, w.goal, w.goalY, t);
  for (const q of T.tr) if (vis(q.x, 240) && vy(q.y)) trampHinten(c, q, t, T);
  if (!G.calm && !P.dead && T.stufe > 1 && !P.ground && P.vy < -300) { c.lineCap = 'round'; const n = T.spur.length; for (let i = 1; i < n; i++) { const a = T.spur[(T.si + i) % n], b = T.spur[(T.si + i + 1) % n]; if (i + 1 >= n || Math.abs(a[1] - b[1]) > 160) continue; c.globalAlpha = i / n * .6; c.strokeStyle = T.stufe > 2 ? BUNT[i % 6] : '#fff'; c.lineWidth = 6 + i * 2.2; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); } c.globalAlpha = 1; }
}
function ziel(c, x, y, t) { // Zielbogen mit FINSOZ
  for (const s of [-1, 1]) { c.beginPath(); c.roundRect(x + s * 190 - 15, y - 350, 30, 354, 8); inkPath(c, G2(c, y - 350, y, '#ff7fae', '#d23a78'), 4); c.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 6; i++) c.fillRect(x + s * 190 - 13, y - 320 + i * 54, 26, 20); }
  c.beginPath(); c.moveTo(x - 214, y - 340); c.quadraticCurveTo(x, y - 480, x + 214, y - 340); c.lineTo(x + 196, y - 304); c.quadraticCurveTo(x, y - 430, x - 196, y - 304); c.closePath(); inkPath(c, '#ffc928', 4); schild(c, 'finsoz', x, y - 408, 250);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) ballon(c, x + s * (196 + (i - 1) * 40), y - 420 - (i === 1 ? 44 : 0) + Math.sin(t * 1.6 + i + s) * 5, 27, BUNT[(i + (s > 0 ? 3 : 0)) % 6]);
}
function vorn(G, vis) {
  const { c, w, t, cam, VH } = G, T = w.tp, vy = (y, m = 200) => y > cam.y - m && y < cam.y + VH + m;
  for (const q of T.tr) if (vis(q.x, 240) && vy(q.y)) trampVorn(c, q, t, G, T); for (const b of T.bl) if (vis(b.x) && vy(b.y)) blase(c, b, t); for (const r of T.ri) if (vis(r.x, 200) && vy(r.y)) ring(c, r, t, 1);
  for (const [x, y, s] of T.wolke) if (vis(x, 420) && vy(y, 260)) { const nah = Math.abs(G.P.x - x) < 300 * s && Math.abs(G.P.y - 40 - y) < 160 * s; c.globalAlpha = nah ? .5 : .88; const X = x + (G.calm ? 0 : Math.sin(t * .2 + x) * 26); c.drawImage(wolkenbild(), X - 260 * s, y - 120 * s, 520 * s, 240 * s); c.globalAlpha = 1; }
}
}
