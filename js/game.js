// Spielkern: Eingabe, Physik, Gegner, Boss, Kamera, Menüs
{
ordneWelten();
const $ = id => document.getElementById(id), cv = $('game'), c = cv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const RUN = 390, GRAV = 2250, JUMP = -835, HW = 17, DT = 1 / 120;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), appr = (v, t, d) => v < t ? Math.min(v + d, t) : Math.max(v - d, t);
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* privat */ } } };
let wer = store.get('dave.wer') === 'maria' ? 'maria' : 'dave';
function cleanDave(o) { // gespeicherte Figur prüfen, unbekannte Werte verwerfen
  const d = { ...FIGUREN[wer] }; if (!o || typeof o !== 'object') return d;
  for (const q of DAVE_OPTIONS) { const v = o[q.k]; if (typeof v !== 'string' && typeof v !== 'number') continue; if (q.o ? Object.hasOwn(q.o, v) : q.c ? /^#[0-9a-f]{6}$/i.test(v) : v >= q.r[0] && v <= q.r[1]) d[q.k] = v; }
  if (typeof o.name === 'string' && o.name.trim()) d.name = o.name.slice(0, 12); if (typeof o.logo === 'string') d.logo = o.logo.slice(0, 4); return d;
}
const oldFig = store.get('dave.figur'); const figKey = () => wer === 'maria' ? 'dave.figurM' : 'dave.figur2'; let dave = cleanDave(store.get(figKey()));
function waehle(k) { Film.heim(); wer = k; store.set('dave.wer', k); dave = cleanDave(store.get(figKey())); titleUI(); if (mode === 'dress') wardrobe(); }
function cleanSave(o, old) { // Fortschritt liegt jetzt pro Level-Name; alter Stand (Nummern) wird umgerechnet
  const v = { best: {}, open: {}, all: !!o?.all, partners: {}, wissen: {}, skip: {} }; for (const f of ['wissen', 'skip']) for (const k in o?.[f] || {}) if (/^[a-z]+(:\d)?$/.test(k)) v[f][k] = 1; if (o?.partners) for (const k in PARTNER) if (o.partners[k]) v.partners[k] = 1; if (o) { for (const l of LEVELS) { if (o.best?.[l.id]?.ch) v.best[l.id] = o.best[l.id]; if (o.open?.[l.id]) v.open[l.id] = 1; } }
  else if (old) ['klick', 'wolke', 'box', 'flucht', 'krake'].forEach((id, i) => { if (old.best?.[i]?.ch) v.best[id] = old.best[i]; if (i < old.open) v.open[id] = 1; });
  for (const l of LEVELS) if (v.best[l.id]?.ch.peng && !l.star && !l.stars && !l.boss) for (const k in TIPPS) if (k.startsWith(l.id + ':')) v.wissen[k] = 1; // alle Pinguine befreit: Merksätze auch aus älteren Spielständen
  return v;
}
let leicht = store.get('dave.leicht', false) === true, ruheAb = performance.now(); const fehl = {}, einfach = () => leicht || Duell.an; // einfach: mehr Herzen, ruhigeres Tempo
let save = cleanSave(store.get('dave.stand2'), store.get('dave.stand')); const isOpen = i => i === 0 || save.all || !!save.best[LEVELS[i].id] || !!save.open[LEVELS[i].id] || !!save.skip[LEVELS[i - 1].id] || !!save.best[LEVELS[i - 1].id];
let quality = 2, mode = 'title', back = 'title', time = 0, W, H, VW, VH, sc, w = null, S = null, P = null, cam = { x: 0, y: 0 }, shake = 0, stop = 0, parts = [], words = [], st = null, boss = null, chase = null, bubble = null, cp = null, titleWorld, neben = {}, pose = 'idle', touchDev = matchMedia('(pointer:coarse)').matches;
GARTEN.onload = () => { for (const k of ['camp', 'heim']) if (scenes[k]) { delete scenes[k]; if (S && w?.L.theme === k) S = scene(k); } };
const scenes = {}, scene = n => scenes[n] ||= makeScene(n);

// ---------- Eingabe ----------
const keys = {}, pad = {}, inp = { x: 0, jump: 0, hit: 0, down: 0 }, prev = {}; let pressJ = 0, pressH = 0, pressD = 0;
const MAP = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', Space: 'j', ArrowUp: 'j', KeyW: 'j', KeyX: 'h', KeyJ: 'h', KeyF: 'h', KeyK: 'h', ArrowDown: 'd', KeyS: 'd' };
const taste = code => w?.L.mod?.tasten?.[code] || MAP[code], tipp = {}; // tipp: Zeitpunkt des letzten Drucks, damit auch ein ganz kurzes Antippen zwischen zwei Bildern zählt
for (const n of ['keydown', 'pointerdown', 'pointermove']) addEventListener(n, () => { ruheAb = performance.now(); }, true);
addEventListener('keydown', e => {
  if (e.target.matches?.('input') && !(e.code === 'Escape' && !e.isComposing)) return; if (e.repeat && mode !== 'play' && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); return; }
  if (e.code === 'Escape' || e.code === 'KeyP') { if (e.repeat) return; if (mode === 'play') setMode('pause'); else if (mode === 'pause') resume(); else if (mode === 'lesen') gelesen(); else if (mode === 'dress') $('done').click(); else if (['map', 'high', 'partner', 'daten', 'wissen', 'battle'].includes(mode)) setMode('title'); else if (mode === 'bende') setMode('battle'); return; }
  if (e.code === 'KeyM' && !e.repeat) return mute();
  const k = taste(e.code); if (!k || mode !== 'play') return; e.preventDefault(); touchDev = false; keys[k] = 1; if (!e.repeat) tipp[k] = time; Snd.init();
});
addEventListener('keyup', e => { const k = taste(e.code); if (k) keys[k] = 0; });
addEventListener('blur', () => { for (const k in keys) keys[k] = 0; fingers.clear(); joyAus(); padSync(); if (mode === 'play') setMode('pause'); });
document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') setMode('pause'); });
addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && !touchDev) { touchDev = true; hud(); } });
// Touch: links ein Joystick, der unter dem Daumen erscheint, rechts Schlag und Sprung
const JR = 54, joy = { id: null, x: 0, y: 0, dx: 0, dy: 0, l: 0, r: 0, j: 0, d: 0, flick: 0, ext: 0 }, fingers = new Map();
function padSync() {
  const f = [...fingers.values()]; for (const k of 'lrd') pad[k] = joy[k] || f.includes(k) ? 1 : 0; pad.j = joy.j || f.includes('j') ? 1 : 0; pad.h = f.includes('h') ? 1 : 0;
  $('joy').style.translate = joy.id === null ? '' : `${joy.x}px ${joy.y}px`; $('joy').classList.toggle('frei', joy.id === null); $('knob').style.translate = `${joy.dx}px ${joy.dy}px`; for (const q of $('joy').querySelectorAll('path')) q.classList.toggle('on', !!pad[q.dataset.r]); for (const q of $('pad').querySelectorAll('button')) q.classList.toggle('on', f.includes(w?.L.mod?.flipper ? { h: 'l', j: 'r' }[q.dataset.k] : q.dataset.k))
}
function joyMove(x, y) {
  let dx = x - joy.x, dy = y - joy.y; const n = Math.hypot(dx, dy); if (n > JR) { const q = 1 - JR / n; joy.x += dx * q; joy.y += dy * q; dx *= 1 - q; dy *= 1 - q; } joy.dx = dx; joy.dy = dy; // Mitte wandert mit, dadurch wirkt jede Umkehr sofort
  const ax = Math.abs(dx), frei = !!(w && (w.L.walk || w.L.swim || w.L.fly || w.L.mod?.frei)), an = (alt, v, q) => v > (alt ? 11 : 20) && v > ax * (alt ? q * .7 : q), h = ax > (joy.l || joy.r ? 9 : 14) && ax > Math.abs(dy) * .36; joy.r = h && dx > 0 ? 1 : 0; joy.l = h && dx < 0 ? 1 : 0;
  // hoch = springen. Kurz zurückzucken und wieder hoch zählt als neuer Sprung, ganz ohne Loslassen
  let up = !w?.L.mod?.puzzle && an(joy.j || joy.flick, -dy, frei ? .42 : .55); if (!up) { joy.flick = 0; joy.ext = dy; } else if (!frei) { if (joy.flick) { joy.ext = Math.max(joy.ext, dy); if (joy.ext - dy > 9) { joy.flick = 0; joy.ext = dy; } else up = false; } else { joy.ext = Math.min(joy.ext, dy); if (dy - joy.ext > 17) { joy.flick = 1; joy.ext = dy; up = false; } } }
  if (up && !joy.j) pressJ = 1; joy.j = up ? 1 : 0; const dn = an(joy.d, dy, frei ? .42 : .8); if (dn && !joy.d) pressD = 1; joy.d = dn ? 1 : 0;
}
const joyAus = () => Object.assign(joy, { id: null, dx: 0, dy: 0, l: 0, r: 0, j: 0, d: 0, flick: 0 });
// Knöpfe: Es zählt der nächste Knopf, nicht der genaue Treffer. Nur links neben Schlag, wo der Joystick beginnt, ist der Rand schmal
const RAND = 80, RAND_JOY = 20, abstand = (b, x, y) => { const r = b.getBoundingClientRect(); return r.width ? Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2) - r.width / 2 : 1e9; };
function tasteBei(x, y) {
  const h = abstand($('bh'), x, y), j = abstand($('bj'), x, y), r = $('bh').getBoundingClientRect(), eng = joy.id === null && x < r.left + r.width / 2 && x < $('joyfeld').getBoundingClientRect().right;
  return Math.min(h, j) > (eng ? RAND_JOY : RAND) ? '' : h < j ? 'h' : 'j';
}
function druck(id, q) { fingers.set(id, q); if (q === 'j') { pressJ = 1; dispatchEvent(new Event('sprungknopf')); } else pressH = 1; }
$('pad').addEventListener('pointerdown', e => {
  e.preventDefault(); Snd.init(); if (e.isPrimary && e.pointerType === 'touch') { fingers.clear(); joyAus(); } // erster Finger: Reste einer verschluckten Berührung verwerfen
  if (w?.L.mod?.flipper) { const k = e.clientX < innerWidth / 2 ? 'l' : 'r'; fingers.set(e.pointerId, k); tipp[k] = time; padSync(); return; } // Flipper: linke Bildhälfte links, rechte Bildhälfte rechts
  const q = tasteBei(e.clientX, e.clientY); if (q) druck(e.pointerId, q); else if (e.target.closest('#joyfeld') && joy.id === null) { const r = $('joyfeld').getBoundingClientRect(); joyAus(); joy.id = e.pointerId; joy.x = clamp(e.clientX, 40, r.right); joy.y = clamp(e.clientY, r.top, innerHeight - 40); joyMove(e.clientX, e.clientY); } padSync();
});
addEventListener('pointermove', e => {
  if (e.pointerId === joy.id) { joyMove(e.clientX, e.clientY); padSync(); return; }
  const q = fingers.get(e.pointerId); if (!q || w?.L.mod?.puzzle || w?.L.mod?.flipper) return; const n = q === 'j' ? 'h' : 'j'; if (abstand($('b' + n), e.clientX, e.clientY) < -6) { druck(e.pointerId, n); padSync(); } // Daumen rutscht auf den anderen Knopf
});
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { const j = e.pointerId === joy.id; if (j) joyAus(); if (fingers.delete(e.pointerId) || j) padSync(); });
let padText = ''; function padInfo() { // rechte Knöpfe beschriften, der Sprungknopf nennt in der Luft die Sonderaktion
  if (!touchDev || !w || !P) return; const L = w.L, a = L.fly ? 'Schuss' : boss?.s === 'caught' ? 'Drücken' : 'Schlag', luft = !L.fly && !L.swim && !L.walk && !P.ground && !P.dead && !P.won && !P.pound && P.coy <= 0, b = L.walk ? '' : L.fly || L.swim ? 'Hoch' : !luft ? 'Sprung' : L.skate ? 'Trick' : P.wallT > 0 ? 'Absprung' : 'Schirm', eig = L.mod?.label?.(G_), [A_, B_] = eig || [a, b], t = A_ + '|' + B_; if (t === padText) return; padText = t; $('bh').textContent = A_; $('bj').classList.toggle('da', !!B_); if (B_) $('bj').textContent = B_;
}
$('pad').addEventListener('contextmenu', e => e.preventDefault());
const schulter = { l: 0, r: 0 }; // Gamepad: Schultertasten für den Flipper
function readInput() {
  padInfo();
  let gx = 0, gj = 0, gh = 0, gd = 0; schulter.l = schulter.r = 0; try { const g = [...(navigator.getGamepads?.() || [])].find(Boolean); if (g) { gx = Math.abs(g.axes[0]) > .35 ? Math.sign(g.axes[0]) : (g.buttons[15]?.pressed ? 1 : 0) - (g.buttons[14]?.pressed ? 1 : 0); gj = g.buttons[0]?.pressed; gh = g.buttons[2]?.pressed || g.buttons[1]?.pressed; gd = g.axes[1] > .6 || g.buttons[13]?.pressed; schulter.l = g.buttons[4]?.pressed || g.buttons[6]?.pressed || gx < 0; schulter.r = g.buttons[5]?.pressed || g.buttons[7]?.pressed || gx > 0; } } catch { /* kein Gamepad */ }
  const on = k => keys[k] || pad[k]; inp.x = clamp((on('r') ? 1 : 0) - (on('l') ? 1 : 0) + gx, -1, 1); inp.jump = !!(on('j') || gj); inp.hit = !!(on('h') || gh); inp.down = !!(on('d') || gd);
  if (inp.jump && !prev.jump) pressJ = 1; if (inp.hit && !prev.hit) pressH = 1; if (inp.down && !prev.down) pressD = 1; Object.assign(prev, inp);
}

// ---------- Effekte ----------
function burst(x, y, n, cols, sp = 300, g = 700, r = 6) { if (parts.length > 260) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = sp * (.3 + Math.random() * .7); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - sp * .3, l: .4 + Math.random() * .5, t: 0, c: cols[i % cols.length], g, r: r * (.5 + Math.random() * .8) }); } }
const dust = (x, y, n = 6) => burst(x, y, n, ['rgba(255,245,225,.85)', 'rgba(255,225,190,.7)'], 110, -60, 9);
function word(x, y, s, col = '#ffcb2e') { words.push({ x, y, s, col, t: 0, a: (Math.random() - .5) * .3 }); }
const quake = n => { if (!calm) shake = Math.max(shake, n); };
let toastT, hinweis = ''; function toast(s, ms = 4200, nurInfo) { const e = $('toast'); e.textContent = T_(s); e.classList.toggle('info', !!nurInfo); if (!nurInfo) hinweis = e.textContent; e.classList.toggle('unten', !!(w?.fragen.length || w?.dateien.length || w?.L.walk || w?.L.mod?.unten) && VW > VH); e.classList.toggle('tief', !!w?.L.mod?.rennen && VW <= VH); e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), ms); }

// ---------- Hinweise antippen: Das Spiel hält an und zeigt den Text groß ----------
let tippt = null, offenSeit = 0;
function leseOrt(x, y) { // was unter dem Finger liegt, Meldung zuerst. Auf den Knöpfen zählt immer der Knopf
  if (touchDev && !w?.L.mod?.flipper && Math.min(abstand($('bh'), x, y), abstand($('bj'), x, y)) < 14) return null; const drin = (r, q) => x > r.x0 - q && x < r.x1 + q && y > r.y0 - q && y < r.y1 + q, e = $('toast');
  if (e.classList.contains('on') && !e.classList.contains('info')) { const r = e.getBoundingClientRect(); if (drin({ x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }, 4)) return { titel: 'Hinweis', txt: e.textContent, meldung: 1 }; }
  return LESBAR.findLast(r => drin(r, 6)) || null;
}
addEventListener('pointerdown', e => {
  tippt = null; if (mode !== 'play' || e.button || e.target.closest?.('button:not(#pad button)')) return; const o = leseOrt(e.clientX, e.clientY); if (!o) return; tippt = { o, id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
  if (o.meldung || w?.L.mod?.flipper || !e.target.closest?.('#joyfeld')) e.stopPropagation(); // im Feld des Joysticks bleibt beides möglich: ziehen lenkt, kurz tippen liest
}, true);
addEventListener('pointerup', e => { const q = tippt; if (!q || q.id !== e.pointerId) return; tippt = null; if (mode === 'play' && performance.now() - q.t < 400 && Math.hypot(e.clientX - q.x, e.clientY - q.y) < 14) lies(q.o); });
function lies(o) {
  $('lt').textContent = o.titel; $('lx').replaceChildren(...T_(o.txt).split('\n').map(s => { const p = document.createElement('p'); p.textContent = s; return p; })); if (o.meldung) { clearTimeout(toastT); $('toast').classList.remove('on'); } offenSeit = performance.now(); setMode('lesen'); $('lx').scrollTop = 0;
}
function gelesen() { // zurück ins Spiel: Es wartet, bis man sich wieder bewegt
  if (mode !== 'lesen' || performance.now() - offenSeit < 350) return; if (!P.dead && !P.won) { st.ruhe = 1; st.still = 1; toast(touchDev ? 'Weiter geht’s, sobald du lenkst oder drückst.' : 'Weiter geht’s, sobald du eine Taste drückst.', 6e5, 1); } resume();
}

// ---------- Eigene Welten (js/welt_*.js), Beschreibung in js/welten.js ----------
let M = {};
const G_ = {
  get sprungknopf() { return [...fingers.values()].includes('j'); }, get c() { return c; }, get w() { return w; }, get st() { return st; }, get P() { return P; }, get cam() { return cam; }, get inp() { return inp; }, halt: k => !!(keys[k] || pad[k] || schulter[k] || time - (tipp[k] ?? -9) < .07), get VW() { return VW; }, get VH() { return VH; }, get t() { return time; }, get S() { return S; }, get dave() { return dave; }, get touch() { return touchDev; }, get coins() { return coinSprites; }, get calm() { return calm; },
  press: { jump: 0, hit: 0, down: 0 }, clamp, appr, burst, dust, word, quake, toast, plus, breakBox, openCage, killFoe,
  hurt(x, was) { if (P.inv > 0 || P.dead || P.won) return false; hurt(x ?? P.x + 1); if (was) toast(was, 3200); return true; }, die: () => die(), win() { if (!P.won && !P.dead) win(); }, fx: n => Snd.fx(n), tone: (...a) => Snd.tone(...a), hudQ: () => hudQ(), hud: () => hud(), stop(n) { stop = n; },
  sichern(x, y) { cp = { x, y, i: cp.i }; }, bubble(b) { bubble = b ? { ...b, txt: T_(b.txt) } : null; }, name: s => T_(s),
  figur(x, y, s, o = {}) { daveAt(x, y, s, { st: 'idle', t: time, ph: P.ph, k: clamp(P.k || 0, 0, 1), dir: 1, sx: P.sx, sy: P.sy, sway: 0, ...o }); },
  blink: () => P.inv > 0 && P.inv < 50 && !P.won && P.t > .1 && Math.sin(time * 38) > .35 && !P.dead
};
function stepMod(dt) { Object.assign(G_.press, { jump: pressJ, hit: pressH, down: pressD }); pressJ = pressH = pressD = 0; w.L.mod.step(G_, dt); if (mode === 'play' && !P.dead) touch(); }

// ---------- Level ----------
function start(i, from) {
  for (const k in scenes) if (k !== LEVELS[i].theme && k !== 'camp') { for (const a of [...scenes[k].layers.map(l => l[1]), scenes[k].front, scenes[k].ray]) if (a) a.width = a.height = 0; delete scenes[k]; } // Speicher freigeben
 
  w = loadLevel(i); w.noise = 0; S = scene(w.L.theme); buildGround(w, S.T); parts = []; words = []; boss = null; bubble = null;
  st = { i, bits: 0, max: w.coins.length, sds: {}, cages: 0, maxC: w.cages.length, deaths: 0, hits: 0, t: 0, keys: 0, bag: [], ruhe: 1, neu: 0 }; cp = w.L.walk ? { x: 840, y: 1920 + PLATZ_Y, i: -1 } : w.L.swim ? { x: 140, y: w.L.meer + 90, i: -1 } : w.L.mod?.start ? { ...w.L.mod.start, i: -1 } : { x: w.L.boss === 'llm' ? 420 : 120, i: -1 }; for (const q of w.fragen) q.nein_ = q.nein, q.nein = 0;
  if (from > 0 && w.checks[from - 1]) { cp = { x: w.checks[from - 1].x, y: w.checks[from - 1].y, i: from - 1 }; w.checks.slice(0, from).forEach(k => k.on = 1); }
  boss = null; w.L.mod?.init?.(G_); spawn(); if (w.L.boss) newBoss(); camSnap();
  Snd.play(w.L.song); setMode('play'); hud(); st.intro = Duell.an ? `Runde ${Duell.nr + 1} von ${Duell.LV.length}, ${lvName(w.L)}. ${Duell.HINWEIS[w.L.id]} Los geht’s, sobald du dich bewegst!` : lvName(w.L) + (/[?!]$/.test(w.L.name) ? ' ' : '. ') + w.L.intro; if (Duell.an && boss) boss.hp = boss.max = 6; toast(st.intro, 6e5);
}
function spawn() {
  pressJ = pressH = pressD = 0;
  P = { h: 78, x: cp.x, y: cp.y ?? w.top(cp.x), vx: 0, vy: 0, dir: 1, max: 3 + (einfach() ? 2 : 0) + (w.L.boss === 'krake' && !Duell.an ? Math.min(2, Object.keys(save.partners).length / 5 | 0) : 0), air: 1, inv: 1.2, t: 0, ph: 0, st: 'idle', sx: 1, sy: 1, coy: 0, buf: 0, lock: 0, wall: 0, wallT: 0, hitT: 9, pound: 0, glide: false, canGlide: false, ground: true, dead: 0, sway: 0, on: null, combo: 0 }; P.hp = P.max; w.feuer = []; for (const e of w.tiere) if (!e.tame) { e.x = e.x0; e.y = e.yy; e.hp = TIERE[e.k].hp; e.s = 'geh'; e.st = 0; }
  if (w.L.flood) w.flood = { y: Math.max(P.y + 420, 900), wait: cp.i < 0 ? 3 : 1.5 };
  if (w.L.fly) { P.y = cp.i < 0 ? 380 : cp.y; w.scroll = cp.i < 0 ? 0 : cp.x - 240; P.x = w.scroll + 240; w.shots = []; for (const e of w.foes) if (e.x0 > cp.x) { e.gone = false; e.dead = 0; e.x = e.x0; e.y = e.yy; e.at = 0; } }
  for (const r of w.rooms) if (r.s === 1) { r.s = 0; r.k = 0; for (const g of r.gates) { g.gone = true; g.open = 0; } } w.mails = [];
  chase = w.L.chase ? { x: cp.i < 0 ? P.x - 900 : P.x - 620, on: cp.i >= 0, wait: 1 } : null;
  for (const p of w.plats) { p.t = 0; p.x = p.x0; p.y = p.y0; } for (const e of w.foes) if (e.gone && !w.L.fly && Math.abs(e.x0 - P.x) > 700 && e.k !== 'jet' && e.k !== 'kopie') { e.gone = false; e.dead = 0; e.x = e.x0; e.y = e.yy; }
  w.L.mod?.spawn?.(G_, cp.i);
}
const camX = x => w.w < VW ? (w.w - VW) / 2 : clamp(x, 0, w.w - VW), camY = y => { const u = w.L.walk && touchDev ? (W < H ? 300 : 180) : 0; return clamp(y, w.L.walk ? PLATZ_Y - (u && (W < H ? 230 : 130)) : w.L.mod?.minY ?? -9000, 800 - VH + u); };
function camSnap() { if (w.L.mod?.cam) { w.L.mod.cam(G_, 0); return; } cam.x = w.L.fly ? w.scroll : camX(P.x - VW * .4); cam.y = w.L.fly ? 800 - VH : camY(P.y - VH * (w.L.walk || w.L.swim ? .55 : .66)); }
function die(goo) {
  if (P.dead || P.won) return; P.dead = .001; P.hp = 0; st.deaths++; if (!Duell.an && (fehl[w.L.id] = (fehl[w.L.id] || 0) + 1) === 3) toast(leicht ? 'Zu knifflig? In der Pause kannst du dieses Level überspringen.' : 'Zu knifflig? In der Pause kannst du den leichten Modus einschalten oder das Level überspringen.', 6500); w.mails = []; P.vy = -700; P.vx = 0; Snd.fx('hurt'); quake(12); word(P.x, P.y - 110, goo ? 'PLATSCH!' : 'AUTSCH!', '#ff4d94'); burst(P.x, P.y - 40, 22, [dave.jacket, dave.jacket2, '#fff'], 420); hud();
}
function hurt(from) {
  if (P.inv > 0 || P.dead || P.won) return; P.hp--; st.hits++; if (P.hp <= 0) return die(); P.inv = einfach() ? 2.4 : 1.6; P.vx = P.x < from ? -330 : 330; P.vy = -430; P.lock = .28; P.pound = 0; P.glide = false; P.hurtT = .4; stop = .07; quake(8); Snd.fx('hurt'); word(P.x, P.y - 110, 'AUA!', '#ff4d94'); hud();
}
function killFoe(e, dir, how) { e.dead = .001; e.dir = dir || 1; e.vy = -420; e.vx = dir * 420; stop = .055; quake(5); Snd.fx('hit'); word(e.x, e.y - 60, how); burst(e.x, e.y - 30, 14, e.k === 'cookie' ? ['#d9964a', '#5a2c14', '#ffe6b0'] : ['#fff', '#ffcb2e', '#ff4d94'], 380); for (let i = 0; i < 3; i++) w.coins.push({ x: e.x + (i - 1) * 26, y: e.y - 40, yy: e.y - 40, b: i % 2, extra: 1, t: 0, vy: -300 - i * 40 }); }
function breakBox(b) { b.gone = true; Snd.fx('boom'); quake(7); stop = .05; word(b.x + b.w / 2, b.y, 'KRACH!', '#ff8a1f'); burst(b.x + b.w / 2, b.y + b.h / 2, 22, ['#d98b3d', '#7c431c', '#ffcb2e'], 420, 1100, 9); }
function openCage(g) { g.open = 0; st.cages++; const wk = w.L.id + ':' + w.cages.indexOf(g); if (!Duell.an && TIPPS[wk] && !save.wissen[wk]) { save.wissen[wk] = 1; st.neu++; store.set('dave.stand2', save); } Snd.fx('free'); quake(6); word(g.x, g.y - 90, 'FREI!', '#8be04e'); burst(g.x, g.y - 40, 26, ['#ffcb2e', '#e5322d', '#fff', '#8be04e'], 440); toast(g.txt, 6500); hud(); }

function stepPlayer(dt) {
  P.t += dt; P.inv -= dt; P.buf -= dt; P.coy -= dt; P.lock -= dt; P.wallT -= dt; P.hitT += dt; if (P.hurtT) P.hurtT = Math.max(0, P.hurtT - dt); P.sx += (1 - P.sx) * dt * 11; P.sy += (1 - P.sy) * dt * 11; P.sway += (clamp(P.vx / 70, -5, 5) - P.sway) * dt * 8;
  if (P.dead) { P.dead += dt; P.vy += 1700 * dt; P.y += P.vy * dt; P.st = 'hurt'; if (P.dead > 1) { spawn(); hud(); camSnap(); } return; }
  if (P.won) { P.won += dt; P.st = 'dance'; P.vx = 0; if (P.won > 2.2 && mode === 'play') finish(); }
  if (w.L.mod?.step) return stepMod(dt); if (w.L.fly) return stepFly(dt); if (w.L.swim) return stepSwim(dt); if (w.L.walk) return stepWalk(dt);
  const sk = w.L.skate, ax = P.won ? 0 : sk ? 1 : inp.x, duck = P.ground && inp.down && !P.won && P.hitT > .2; P.h = duck || (P.h < 70 && w.bars.some(b => P.x + 14 > b.x && P.x - 14 < b.x + b.w && P.y > b.y)) ? 44 : 78; if (P.trick > 0) P.trick -= dt;
  if (pressJ) { P.buf = .13; pressJ = 0; if (sk && !P.ground && P.coy <= 0) { if (!(P.trick > 0)) { P.trick = .42; st.tricks = (st.tricks || 0) + 1; Snd.fx('letter'); word(P.x, P.y - 100, ['KICKFLIP!', 'HEELFLIP!', 'SHOVE-IT!', '360!'][st.tricks % 4], '#8be04e'); burst(P.x, P.y, 8, ['#ffcb2e', '#fff'], 200); hudQ(); } } else if (!P.ground && P.coy <= 0 && P.wallT <= 0 && !P.pound) { P.glide = true; Snd.fx('glide'); } }
  if (P.lock <= 0) P.vx = appr(P.vx, (sk ? 470 + (P.ramp ? 0 : inp.x * 90) : ax * RUN * (P.h < 70 ? .35 : 1)) * (P.pound ? .3 : 1)*(P.won ? 0 : 1), (P.ground ? (ax ? 2700 : 3300) : 2100) * dt);
  if (ax && P.lock <= 0 && P.hitT > .2) P.dir = ax;
  if (pressH && (P.hitT > .24 || P.won)) { pressH = 0; if (!P.won) { P.hitT = 0; P.hits = new Set(); Snd.fx('punch'); if (P.ground) P.vx += P.dir * 130; else P.vy = Math.min(P.vy, 60); } }
  if (pressD) { pressD = 0; if (!P.ground && !P.pound && !P.won) { P.pound = .001; P.glide = false; P.vy = -220; } }
  if (!P.won && P.buf > 0) {
    if (P.coy > 0) { P.vy = JUMP; P.buf = P.coy = 0; P.ground = false; P.jumping = true; P.sx = .74; P.sy = 1.28; P.on = null; Snd.fx('jump'); dust(P.x, P.y, 7); }
    else if (P.wallT > 0) { P.vy = -790; P.lastWall = P.wall; P.vx = -P.wall * 345; P.dir = -P.wall; P.lock = .13; P.buf = P.wallT = 0; P.glide = false; P.jumping = true; P.sx = .8; P.sy = 1.2; Snd.fx('jump'); dust(P.x + P.wall * 16, P.y - 30, 7); }
  }
  if (P.jumping && !inp.jump && P.vy < -330) P.vy = -330; if (P.vy > -300) P.jumping = false;
  if (!inp.jump || P.ground) P.glide = false;
  P.vy += GRAV * (Math.abs(P.vy) < 90 && inp.jump ? .62 : 1) * dt;
  if (P.pound) { P.pound += dt; if (P.pound > .16) P.vy = 1250; else P.vy = -60; }
  const gl = P.glide && P.vy > 0; if (gl) P.vy = Math.min(P.vy, 105);
  for (const f of w.fans) if (P.x > f.x && P.x < f.x + f.w && P.y > f.y - f.top && P.y < f.y + 30 && P.glide) P.vy = Math.max(P.vy - 5200 * dt, -400);
  P.vy = Math.min(P.vy, P.pound ? 1250 : 980);
  const was = P.ground, ovy = P.vy; let side = 0; P.ground = false;
  if (P.on) { P.x += P.on.mx || 0; P.y += P.on.my || 0; if (P.on.rail) { if (Math.random() < .3) burst(P.x - 20, P.y, 2, ['#ffcb2e', '#fff'], 220); if (P.on !== P.railed) { P.railed = P.on; st.tricks = (st.tricks || 0) + 1; word(P.x, P.y - 90, 'GRIND!', '#8be04e'); hudQ(); } } }
  // waagerecht
  const ox = P.x; P.x += P.vx * dt; P.x = clamp(P.x, 24, w.w - 24);
  const near = w.blocks.filter(b => !b.gone && b.y < P.y + 200 && b.y + b.h > P.y - 300 && b.x < P.x + 200 && b.x + b.w > P.x - 200);
  for (const s of w.segs) if (P.x + HW > s.x0 && P.x - HW < s.x1 && P.y - groundAt(s, clamp(P.x, s.x0, s.x1)) > 28) { if (ox <= s.x0 + 30) { P.x = s.x0 - HW; side = 1; } else if (ox >= s.x1 - 30) { P.x = s.x1 + HW; side = -1; } }
  for (const b of near) if (P.y > b.y + 8 && P.y - P.h < b.y + b.h && P.x + HW > b.x && P.x - HW < b.x + b.w) { if (ox < b.x + b.w / 2) { P.x = b.x - HW; side = 1; } else { P.x = b.x + b.w + HW; side = -1; } if (b.k === 'gate') P.slick = .1; } P.slick = (P.slick || 0) - dt;
  if (side && P.vx * side > 0 && P.lock <= 0) P.vx = 0;
  if (side && !was && ax === side && !(P.slick > 0) && !sk && !(w.L.tall && P.lastWall === side)) { P.wall = side; P.wallT = .13; if (P.vy > 0 && !P.pound && !gl) { P.vy = Math.min(P.vy, 150); P.sliding = .05; if (Math.random() < .12) dust(P.x + side * 16, P.y - 20, 1); } } P.sliding = (P.sliding || 0) - dt;
  // senkrecht
  const oy = P.y; P.y += P.vy * dt; let land = null;
  if (P.vy >= 0) {
    let g = 1e9; for (const s of w.segs) if (P.x + HW * .6 > s.x0 && P.x - HW * .6 < s.x1) { const q = groundAt(s, clamp(P.x, s.x0, s.x1)); if (P.y - q <= 30) g = Math.min(g, q); }
    if (P.y >= g || (was && !P.on && g - P.y < 13)) land = { y: g };
    for (const b of near) if (P.x + HW > b.x && P.x - HW < b.x + b.w && oy <= b.y + 9 && P.y >= b.y) { if (b.k === 'crate' && P.pound) { breakBox(b); P.vy = -350; P.pound = 0; } else if (!land || b.y < land.y) land = { y: b.y }; }
    for (const p of w.plats) if (P.x + HW > p.x && P.x - HW < p.x + p.w && oy <= p.y + 10 && P.y >= p.y - (was && P.on === p ? 12 : 0) && !(p.t > .55) && (p.c === undefined || p.c === w.phase)) { if (!land || p.y < land.y) land = { y: p.y, p }; }
  } else for (const b of near) if (P.x + HW - 3 > b.x && P.x - HW + 3 < b.x + b.w && P.y - P.h < b.y + b.h && oy - P.h >= b.y + b.h - 12) { P.y = b.y + b.h + P.h; P.vy = 0; }
  P.on = null;
  if (land) {
    P.y = land.y; P.ground = true; P.on = land.p || null; if (land.p?.fall && !land.p.t) land.p.t = .001;
    if (!was && ovy > 260) { const k = Math.min(1, ovy / 1000); P.sx = 1 + .32 * k; P.sy = 1 - .3 * k; dust(P.x, P.y, 5 + k * 5); }
    if (P.pound) { P.pound = 0; quake(12); Snd.fx('boom'); word(P.x, P.y - 40, 'WUMMS!', '#ff8a1f'); dust(P.x - 40, P.y, 8); dust(P.x + 40, P.y, 8); for (const e of w.foes) if (!e.dead && !e.gone && Math.abs(e.x - P.x) < 120 && Math.abs(e.y - P.y) < 60) killFoe(e, Math.sign(e.x - P.x) || 1, 'ZACK!'); for (const b of w.buttons) if (Math.abs(b.x - P.x) < 80 && Math.abs(b.y - P.y) < 60) pushButton(b); for (const g of w.cages) if (g.open === undefined && Math.abs(g.x - P.x) < 100 && Math.abs(g.y - P.y) < 70) openCage(g); }
    P.vy = 0; P.coy = .1; P.combo = 0; P.ramp = P.lastWall = 0;
  }
  // Animation
  if (P.ground) P.ph += Math.abs(P.vx) * dt / 23; if (P.ground && Math.abs(P.vx) > 340 && Math.random() < .05) dust(P.x - P.dir * 14, P.y, 1);
  P.k = P.hitT / .3; P.st = P.won ? 'dance' : boss?.s === 'caught' && P.ground && atDoor() ? 'push' : P.hurtT ? 'hurt' : P.pound ? 'pound' : P.hitT < .3 ? 'punch' : !P.ground ? (P.sliding > 0 ? 'wall' : P.glide ? 'glide' : P.vy < 60 ? 'jump' : 'fall') : P.h < 70 ? 'duck' : sk ? 'skate' : Math.abs(P.vx) > 50 ? 'run' : 'idle'; if (sk && ['jump', 'fall'].includes(P.st)) P.st = 'skate';
  if (P.y > 790 && !w.L.tall) return die(1);
  for (const r of w.ramps) if (P.ground && Math.abs(P.x - r.x) < 16 && P.vx > 200) { P.vy = -1060; P.ramp = 1; P.vx = Math.max(P.vx, 470); P.ground = false; P.coy = 0; P.jumping = false; P.y -= 40; Snd.fx('spring'); word(r.x, r.y - 90, 'ABFLUG!', '#ffcb2e'); }
  for (const b of w.bars) if (P.x + 10 > b.x && P.x - 10 < b.x + b.w && P.y - P.h < b.y && P.y > b.y - 250) hurt(P.x + 1);
  for (const s of w.springs) { s.k = (s.k || 0) - dt; if (P.vy >= 0 && Math.abs(P.x - s.x) < 52 && P.y > s.y - 54 && P.y < s.y + 8) { P.vy = -1290; P.y = s.y - 56; P.ground = false; P.pound = 0; P.coy = 0; P.jumping = false; P.sx = .65; P.sy = 1.4; s.k = .6; Snd.fx('spring'); word(s.x, s.y - 90, 'BOING!', '#ff4d94'); } }
  for (const s of w.spikes) if (P.x + 10 > s.x && P.x - 10 < s.x + s.w && P.y > s.y - 26 && P.y < s.y + 30) { hurt(P.x + P.dir); if (P.vy > -300) P.vy = -560; }
  if (P.hitT > .04 && P.hitT < .24) {
    schlag(near);
  }
  touch();
  if (w.goal < w.w && !P.won && (w.L.tall ? Math.abs(P.x - w.goal) < 45 : P.x > w.goal - 30) && P.ground && Math.abs(P.y - w.goalY) < 60) win();
}
function touch() { // alles, was man im Vorbeigehen einsammelt
  for (const k of w.checks) if (!k.on && (w.L.mod?.check ? w.L.mod.check(G_, k) : w.L.tall ? P.ground && Math.abs(P.y - k.y) < 12 : Math.abs(P.x - k.x) < 50 && (w.L.fly || w.L.swim || Math.abs(P.y - k.y) < 160))) { k.on = 1; const i = w.checks.indexOf(k); if (i > cp.i) cp = { x: k.x, y: k.y, i }; P.hp = P.max; Snd.fx('check'); word(k.x, k.y - 130, 'GESICHERT!', '#8be04e'); burst(k.x, k.y - 100, 14, ['#12a59c', '#ffcb2e', '#fff'], 260); hud(); }
  if (w.L.quest && w.people.length) for (const k of w.checks) if (k.on && P.ground && Math.abs(P.x - k.x) < 50 && Math.abs(P.y - k.y) < 160) cp = { x: k.x, y: k.y, i: w.checks.indexOf(k) };
  for (const l of w.letters) if (!l.got && Math.abs(P.x - l.x) < 46 && Math.abs(P.y - 40 - l.y) < 62) { l.got = 1; st.sds[w.letters.indexOf(l)] = l.ch; Snd.fx('letter'); word(l.x, l.y - 30, l.ch + '!'); burst(l.x, l.y, 20, ['#ff4d94', '#ffcb2e', '#fff'], 340); hud(); }
  bubble = w.signs.find(s => Math.abs(P.x - s.x) < 170 && Math.abs(P.y - s.y) < 260) || null; if (bubble) bubble.txt = T_(SIGNS[bubble.id][touchOn() ? 1 : 0]);
  for (const k of w.keys) if (!k.got && Math.abs(P.x - k.x) < 46 && Math.abs(P.y - 40 - k.y) < 62) { k.got = 1; st.keys++; Snd.fx('letter'); word(k.x, k.y - 30, 'SCHLÜSSEL!'); burst(k.x, k.y, 18, ['#ffc928', '#fff'], 320); hudQ(); }
  for (const k of w.items) if (!k.got && Math.abs(P.x - k.x) < 46 && Math.abs(P.y - 40 - k.y + 30) < 72) { k.got = 1; st.bag.push(k.kind); Snd.fx('letter'); word(k.x, k.y - 60, ITEMNAME[k.kind].toUpperCase() + '!'); burst(k.x, k.y - 20, 18, ['#0076c0', '#d24600', '#fff'], 320); hudQ(); }
  for (const p of w.people) if (!p.done && Math.abs(P.x - p.x) < 130 && Math.abs(P.y - p.y) < 90) {
    const i = st.bag.indexOf(p.want); if (i < 0) { if (!bubble) bubble = { x: p.x, y: p.y, txt: p.name + ': ' + p.ask }; continue; }
    st.bag.splice(i, 1); p.done = 1; Snd.fx('free'); word(p.x, p.y - 130, 'DANKE!', '#8be04e'); toast(p.thanks, 6000); burst(p.x, p.y - 60, 26, ['#ff7a9a', '#ffcb2e', '#fff'], 420); for (let j = 0; j < 8; j++) w.coins.push({ x: p.x + (j - 3.5) * 24, y: p.y - 80, yy: 0, b: j % 2, extra: 1, t: 0, vy: -340 - (j % 3) * 60 }); hudQ();
  }
}
const touchOn = () => touchDev;
function strike(hit) { // was der Faustschlag auslöst
  for (const s of w.switches) if (!P.hits.has(s) && hit(s.x, s.y - 30, 22, 32)) { P.hits.add(s); w.phase ^= 1; Snd.fx('check'); quake(4); word(s.x, s.y - 80, w.phase ? 'ORANGE!' : 'BLAU!', w.phase ? '#ff8a3a' : '#4ab8ff'); }
  for (const b of w.buttons) if (!P.hits.has(b) && hit(b.x, b.y - 22, 26, 26)) { P.hits.add(b); pushButton(b); }
  for (const m of w.mails) if (!m.gone && hit(m.x, m.y, 100, 44)) hitMail(m);
}
function pushButton(b) { b.t = b.time; Snd.fx('check'); word(b.x, b.y - 96, 'FAKTOR!', '#8be04e'); }
function hitMail(m) { m.gone = .001; m.ok = false; if (m.phish) { m.room.k++; Snd.fx('hit'); word(m.x, m.y - 60, 'PHISHING!', '#8be04e'); toast(m.why, 3600); stop = .06; burst(m.x, m.y, 18, ['#fff', '#d24600', '#ffcb2e'], 420); } else { st.miss = (st.miss || 0) + 1; Snd.fx('hurt'); word(m.x, m.y - 60, 'DIE WAR ECHT!', '#ff4d94'); } hudQ(); }
function openGate(b, why) { b.gone = true; b.open = .001; Snd.fx('free'); quake(8); word(b.x + b.w / 2, b.y + b.h - 170, why || 'OFFEN!', '#8be04e'); hudQ(); }
let mailBag = [];
function stepTasks(dt) {
  w.noise -= dt; w.tasks = 1;
  for (const b of w.buttons) if (b.t > 0) { const k = Math.ceil(b.t); b.t = Math.max(0, b.t - dt); if (Math.ceil(b.t) !== k) Snd.tone(k > 2 ? 700 : 1000, .05, 'square', .06); }
  for (const b of w.blocks) if (b.k === 'gate') {
    if (b.open) { b.open += dt; continue; } if (b.gone) continue; const near = Math.abs(P.x - b.x - b.w / 2) < 110 && Math.abs(P.y - b.y - b.h) < 220;
    if (b.need === 'key' && near && st.keys > 0) { st.keys--; openGate(b, 'KLICK!'); hudQ(); }
    if (b.need === 'quest') { if (w.people.every(p => p.done)) { if (near) openGate(b); } else if (near && w.noise < 0) { w.noise = 4; toast('Noch wartet jemand auf Hilfe: ' + w.people.filter(p => !p.done).map(p => `${p.name} (${ITEMNAME[p.want]})`).join(', ') + '. Geh zurück nach links!', 5000); } }
    gateNeu(b);
    if (b.need.startsWith('btn:')) { const id = b.need.slice(4); if (w.buttons.filter(q => q.id === id).every(q => q.t > 0)) openGate(b, '2 VON 2!'); }
  }
  if (!P.dead) for (const l of w.lasers) if (Math.abs(P.x - l.x) < 18 && P.y > l.y - l.len && P.y - P.h < l.y && laserOn(l, st.t)) hurt(l.x);
  for (const r of w.rooms) {
    if (r.s === 0 && !P.dead && P.x > r.x + 170 && P.x < r.x + r.w - 170) { r.s = 1; r.k = 0; r.t = 1.2; r.c = 0; for (const g of r.gates) { g.gone = false; g.open = 0; } quake(8); Snd.fx('boom'); toast('Posteingang! Phishing wegschlagen, echte Mails durchlassen.', 3600); hudQ(); }
    if (r.s !== 1) continue; r.t -= dt;
    if (r.t <= 0 && r.k < r.n) {
      r.t = 330 / r.sp + .35; r.c++; if (!mailBag.length) mailBag = MAILS.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]); const want = r.c % 3 !== 0 ? 1 : 0, i = Math.max(0, mailBag.findIndex(v => v[0] === want)), [phish, from, txt, why] = mailBag.splice(i, 1)[0];
      const lines = ['']; for (const q of txt.split(' ')) { if ((lines.at(-1) + q).length > 21) lines.push(q); else lines[lines.length - 1] += (lines.at(-1) ? ' ' : '') + q; } w.mails.push({ x: r.x + r.w - 90, y: r.y - (r.n > 5 && r.c % 2 === 0 ? 150 : 68), room: r, phish, from, lines, why, vx: -r.sp });
    }
    if (r.k >= r.n) { r.s = 2; for (const m of w.mails) if (!m.gone) { m.gone = .001; m.ok = true; } for (const g of r.gates) openGate(g, ''); Snd.fx('win'); word(P.x, P.y - 130, 'SAUBER!', '#8be04e'); st.bag.length = 0; for (let j = 0; j < 10; j++) w.coins.push({ x: r.x + r.w / 2 + (j - 5) * 34, y: r.y - 200, yy: 0, b: j % 2, extra: 1, t: 0, vy: -200 - (j % 3) * 60 }); hudQ(); }
  }
  for (const m of w.mails) { if (m.gone) { m.gone += dt; continue; } m.x += m.vx * dt; if (m.x < m.room.x + 215) { m.gone = .001; m.ok = true; if (m.phish) { st.miss = (st.miss || 0) + 1; toast('Reingefallen! ' + m.why, 4200); word(m.x, m.y - 60, 'REINGEFALLEN!', '#ff4d94'); if (!P.dead) hurt(m.x); } else { m.room.k++; Snd.fx('coin'); word(m.x, m.y - 60, 'ZUGESTELLT!', '#8be04e'); } hudQ(); } }
  w.mails = w.mails.filter(m => !(m.gone > .5));
  if (w.flood && !P.won) { const f = w.flood; f.wait -= dt; if (f.wait <= 0 && !P.dead) f.y -= (f.y - P.y > 900 ? 190 : f.y - P.y > 620 ? 95 : w.L.flood * Math.max(.45, 1 - st.deaths * .15)) * (einfach() ? .8 : 1) * dt; if (P.y > f.y + 20 && !P.dead) die(1); if ((w.hq = (w.hq || 0) - dt) < 0) { w.hq = .3; hudQ(); } }
}
function stepFly(dt) {
  P.ground = false; P.on = null; P.h = 60; pressJ = pressD = pressH = 0; P.dir = 1; const end = w.w - VW, sp = P.won ? 0 : 250; const os = w.scroll; w.scroll = Math.min(Math.max(0, end), w.scroll + sp * dt); if (P.won) { P.st = 'skate'; return touch(); }
  P.vy = appr(P.vy, inp.jump ? -370 : inp.down ? 470 : 250, 1700 * dt); if (P.lock <= 0) P.vx = appr(P.vx, inp.x * 330, 2400 * dt); P.x += (w.scroll < end ? w.scroll - os : sp * dt) + P.vx * dt; P.y += P.vy * dt; P.x = clamp(P.x, w.scroll + 90, w.scroll + VW - 130);
  const g = w.top(P.x), lo = (g ?? 735) - 26; if (P.y > lo) { P.y = lo; P.vy = Math.min(0, P.vy); if (g === null) { hurt(P.x + 1); P.vy = -520; } } if (P.y < 170) { P.y = 170; P.vy = Math.max(0, P.vy); } P.st = P.hurtT ? 'hurt' : 'skate'; P.lean = (P.lean || 0) + (P.vy / 900 - (P.lean || 0)) * dt * 7;
  if (inp.hit && P.hitT > .17) { P.hitT = 0; w.shots.push({ x: P.x + 78, y: P.y - 6, t: 0, b: (w.sn = (w.sn || 0) + 1) % 2 }); Snd.tone(880, .07, 'square', .05, 330); }
  for (const s of w.shots) { s.x += 950 * dt; s.t += dt; const kill = () => { s.t = 9; };
    for (const e of w.foes) if (!e.dead && !e.gone && Math.abs(e.x - s.x) < 40 && Math.abs(e.y - 24 - s.y) < 38) { kill(); killFoe(e, 1, ['ZACK!', 'BÄM!', 'POW!'][Math.random() * 3 | 0]); st.shot = (st.shot || 0) + 1; hudQ(); break; }
    for (const q of w.cages) if (q.open === undefined && Math.abs(q.x - s.x) < 40 && Math.abs(q.y - 36 - s.y) < 48) { kill(); openCage(q); }
    for (const b of w.blocks) if (!b.gone && s.x > b.x && s.x < b.x + b.w && s.y > b.y && s.y < b.y + b.h) { kill(); if (b.k === 'crate') breakBox(b); else burst(s.x, s.y, 4, ['#ffcb2e'], 160); }
  } w.shots = w.shots.filter(s => s.t < 1.1);
  for (const b of w.blocks) if (!b.gone && P.x + 60 > b.x && P.x - 50 < b.x + b.w && P.y + 14 > b.y && P.y - 60 < b.y + b.h) hurt(P.x + 1);
  touch(); if (P.x > w.goal - 60) { P.y = Math.min(P.y, 534); win(); }
}
function win() { P.won = .001; P.inv = 99; P.dir = 1; Snd.track = null; Snd.fx('win'); word(P.x, P.y - 130, 'GESCHAFFT!', '#8be04e'); burst(P.x, P.y - 80, 40, ['#ffcb2e', '#ff4d94', '#12a59c', '#fff'], 520, 500); }

function stepWorld(dt) {
  st.t += P.won || P.dead ? 0 : dt;
  for (const p of w.plats) { const x = p.x, y = p.y; if (p.per) { const a = st.t / p.per * 6.283; p.x = p.x0 + Math.sin(a) * p.dx; p.y = p.y0 + Math.sin(a) * p.dy; } if (p.fall && p.t) { p.t += dt; if (p.t > .55) p.y += 700 * dt * Math.min(1, (p.t - .5) * 2); if (p.t > 3) { p.t = 0; p.y = p.y0; } } p.mx = p.x - x; p.my = p.y - y; }
  stepTasks(dt); if (!w) return; stepNeu(dt);
  for (const q of w.coins) {
    if (q.got) continue; if (q.extra) { q.t += dt; if (q.t < .4) { q.vy += 1200 * dt; q.y += q.vy * dt; } }
    const dx = P.x - q.x, dy = P.y - 42 - q.y, d = Math.hypot(dx, dy);
    if (d < 115 && !P.dead) { q.x += dx / d * 520 * dt; q.y += dy / d * 520 * dt; } if (d < 36 && !P.dead) { q.got = 1; st.bits++; if (!q.extra) st.own = (st.own || 0) + 1; Snd.fx('coin'); parts.push({ x: q.x, y: q.y, vx: 0, vy: 0, l: .25, t: 0, c: '#fff3a8', g: 0, r: 16 }); hudBits(); }
  }
  for (const e of w.foes) {
    if (e.gone) continue; if (e.dead) { e.dead += dt; e.vy += 1500 * dt; e.x += e.vx * dt; e.y += e.vy * dt; if (e.dead > .7) e.gone = true; continue; }
    if (Math.abs(e.x - P.x) > 1500) continue; e.dir ||= -1; const sp = { cookie: 85, spam: 95, drone: 70, lock: 60, jet: 0, qualle: 0, kopie: 240 }[e.k] * (einfach() ? .75 : 1); e.at = (e.at || 0) + dt; if (w.L.walk) { wandern(e, dt); continue; } if (e.k === 'kopie' && Math.abs(P.x - e.x) < 260 && Math.random() < dt * 4) e.dir = Math.sign(e.x - P.x) || 1;
    if (e.k === 'jet') { if (e.x - P.x < (w.L.fly ? VW : 900)) { e.x -= 150 * dt; e.y = e.yy + Math.sin(e.at * 3) * 22; if (e.x < P.x - 900) e.gone = true; } } const nx = e.x + e.dir * sp * dt; if (e.k === 'qualle') e.dir = Math.sign(P.x - e.x) || 1; else if (Math.abs(nx - e.x0) > e.r || (e.k !== 'drone' && e.k !== 'jet' && (w.top(nx + e.dir * 26) === null || w.spikes.some(s => nx + 30 > s.x && nx - 30 < s.x + s.w)))) e.dir = nx > e.x0 ? -1 : 1; else e.x = nx;
    if (e.k === 'jet') { /* fliegt */ } else if (e.k === 'qualle') e.y = e.yy + Math.sin(e.at * 1.3) * e.r; else if (e.k === 'drone') e.y = e.yy + Math.sin(e.at * 2.6) * 26; else { const g = e.boss ? 560 : w.top(e.x) ?? e.yy; e.air = e.k === 'spam' ? Math.abs(Math.sin(e.at * 3.6)) : 0; e.y = g - e.air * 74; }
    if (!P.dead && Math.abs(P.x - e.x) < 40 && P.y > e.y - 56 && P.y - P.h < e.y) {
      if (!w.L.fly && !w.L.swim && !w.L.mod?.step && e.k !== 'lock' && P.vy > 40 && P.y < e.y - 14) { P.vy = inp.jump ? -800 : -560; P.jumping = !!inp.jump; P.pound = 0; P.combo++; killFoe(e, P.dir, P.combo > 1 ? P.combo + 'x!' : 'PLOPP!'); hudQ(); } else if (e.k !== 'kopie') hurt(e.x);
    }
  }
  for (const g of w.cages) if (g.open !== undefined) g.open += dt;
  if (chase) {
    if (!chase.on && P.x > 420) { chase.on = true; quake(14); Snd.fx('boom'); toast('LAUF!', 1600); }
    if (chase.on && !P.dead && !P.won) { chase.wait -= dt; const gap = P.x - chase.x; if (chase.wait <= 0) chase.x += (gap > 640 ? 590 : gap > 470 ? 440 : gap > 390 ? 380 : gap > 230 ? 310 : 265) * (einfach() ? .88 : 1) * dt; if (gap < 95) die(); }
  }
  if (boss) stepBoss(dt); Snd.druck = boss && !boss.dead && boss.max > 1 ? 1 - boss.hp / boss.max : 0;
  for (let i = parts.length; i--;) { const p = parts[i]; p.t += dt; if (p.t > p.l) { parts.splice(i, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
  for (let i = words.length; i--;) if ((words[i].t += dt) > .9) words.splice(i, 1);
  shake = Math.max(0, shake - 34 * dt); w.L.mod?.after?.(G_, dt); if (w.L.mod?.cam) { w.L.mod.cam(G_, dt); return; }
  const look = P.vx * .28, tx = camX(P.x - VW * (chase ? .52 : w.L.skate ? .26 : .42) + (w.L.skate ? 0 : look)), ty = camY(P.y - VH * (w.L.walk || w.L.swim ? .55 : .64)); if (w.L.fly) { cam.x = w.scroll; cam.y = 800 - VH; return; } cam.x += (tx - cam.x) * Math.min(1, dt * 5); cam.y += (ty - cam.y) * Math.min(1, dt * (P.vy > 600 ? 9 : 4.5));
}

// ---------- Neue Aufgaben: Tiere, Tauchen, Suchspiel, Fälle, Akten ----------
const T_ = s => typeof s === 'string' ? s.replace(/\bDave(s?)\b/g, (m, q) => dave.name + (q && /[sßxz]$/i.test(dave.name) ? '’' : q)) : s; // Texte nennen die gewählte Figur
function plus(x, y, n) { st.extra = (st.extra || 0) + n; word(x, y, '+' + n, '#8be04e'); }
function trefferTier(e, how) {
  if (e.tame || e.weh > 0 || TIERE[e.k].lieb) return; e.hp--; e.weh = .55; stop = .06; quake(6); Snd.fx('hit'); word(e.x, e.y - 130, how); burst(e.x, e.y - 60, 14, ['#fff', '#ffcb2e', '#ff4d94'], 380);
  if (e.hp > 0) { e.s = 'platt'; e.st = -.1; e.push = (e.x < P.x ? -1 : 1) * 420; return; }
  e.tame = 1; e.s = 'geh'; e.nr = w.tiere.filter(q => q.tame).length - 1; st.tame = (st.tame || 0) + 1; Snd.fx('free'); word(e.x, e.y - 190, 'GEZÄHMT!', '#8be04e'); plus(e.x, e.y - 90, 200); burst(e.x, e.y - 80, 28, ['#ff4d6a', '#ff9ab0', '#fff'], 440); toast(TIERE[e.k].n + ': ' + TIERE[e.k].t, 6200);
  for (let j = 0; j < 8; j++) w.coins.push({ x: e.x + (j - 3.5) * 26, y: e.y - 90, yy: 0, b: j % 2, extra: 1, t: 0, vy: -320 - (j % 3) * 60 }); hudQ();
}
function stepTiere(dt) {
  for (const e of w.tiere) {
    const B = TIERE[e.k]; e.weh -= dt; e.st += dt; if (e.push) { e.x = clamp(e.x + e.push * dt, e.x0 - e.r - 60, e.x0 + e.r + 60); e.push = Math.abs(e.push) < 40 ? 0 : e.push * (1 - 5 * dt); }
    if (e.tame) {
      if (w.L.heim) { let zx = Math.max(60, P.x - 150 * (e.nr + 1)); while (zx > 60 && (w.top(zx - 50) === null || w.top(zx + 50) === null)) zx -= 20; const d = zx - e.x; e.lauf = Math.abs(d) > 30; if (Math.abs(d) > 20) { e.dir = Math.sign(d); e.x += clamp(d * 2.4, -430, 430) * dt; e.x = Math.max(60, e.x); } const g = w.top(e.x); e.g = g ?? e.g ?? e.y; e.y = appr(e.y, g ?? e.g - 60, 900 * dt); }
      else if (Math.abs(P.x - e.x) > 60) e.dir = Math.sign(P.x - e.x); continue;
    }
    if (Math.abs(e.x - P.x) > 1400) continue; const zu = w.blocks.filter(b => b.k === 'gate' && !b.gone), dx = P.x - e.x, nah = !zu.some(b => (b.x - P.x) * (b.x - e.x) < 0) && Math.abs(dx) < (B.art === 'g' ? 430 : 560) && Math.abs(P.y - e.y) < (B.art === 'g' ? 190 : 420) && !P.dead && !P.won, geh = (v, r) => { let nx = e.x + v * dt; if (nx < e.x0 - r || nx > e.x0 + r || zu.some(b => Math.abs(nx - b.x - b.w / 2) < b.w / 2 + B.hw && Math.abs(nx - b.x - b.w / 2) < Math.abs(e.x - b.x - b.w / 2)) || (B.art === 'g' && [-46, 46].some(q => w.top(nx + q) === null || Math.abs(w.top(nx + q) - w.top(nx)) > 40 || w.spikes.some(s => nx + q > s.x - 6 && nx + q < s.x + s.w + 6)))) return false; e.x = nx; return true; };
    if (B.lieb) { if (!geh(e.dir * B.sp, e.r)) e.dir = e.x > e.x0 ? -1 : 1; e.y = e.yy + Math.sin(e.st * .6) * 18; continue; }
    if (e.s === 'geh') {
      if (!geh(e.dir * B.sp, e.r)) e.dir = e.x > e.x0 ? -1 : 1; if (B.art === 's') e.y += (e.yy - e.y) * dt * 1.2; if (B.art === 'f') e.y += (e.yy + Math.sin(e.st * 2) * 22 - e.y) * dt * 4;
      if (nah && e.st > 1) { e.s = 'warn'; e.st = 0; e.dir = Math.sign(dx) || 1; Snd.tone(150, .45, 'sawtooth', .13, 80); }
    } else if (e.s === 'warn') {
      if (e.st > (e.k === 'brachio' || e.k === 'kroete' ? .8 : .6)) { e.s = 'los'; e.st = 0; e.dir = Math.sign(dx) || e.dir; if (B.art === 'f') { const x = e.x + e.dir * 40, y = e.y - 90, a = P.x - x, b = P.y - 40 - y, d = Math.hypot(a, b) || 1; w.feuer.push({ x, y, vx: a / d * 350, vy: b / d * 350, t: 0 }); Snd.tone(420, .3, 'sawtooth', .12, 120); } else { const b = P.y - 30 - (e.y - B.hh / 2), d = Math.hypot(dx, b) || 1, v = e.k === 'kroete' ? 190 : 350; e.vx = dx / d * v; e.vy = b / d * v; Snd.noise(.3, .12, 300); } }
    } else if (e.s === 'los') {
      let aus = e.st > (B.art === 'g' ? 1.15 : B.art === 's' ? 1.15 : .7); if (B.art === 'g') aus = !geh(e.dir * (e.k === 'brachio' ? 300 : 420), e.r + 140) || aus; if (B.art === 's') { if (!geh(e.vx, e.r + 160)) aus = true; e.y = clamp(e.y + e.vy * dt, (w.L.meer ?? -900) + B.hh, (w.top(e.x) ?? 560) - 4); } if (aus) { e.s = 'platt'; e.st = 0; e.ry = e.y; }
    } else if (e.s === 'platt') { const g = w.top(e.x) ?? P.y; if (B.art === 'f') e.y += (Math.max(e.yy, g - 6) - e.y) * dt * 4; if (e.st > (B.art === 'f' ? 2 : 1.25)) { e.s = 'geh'; e.st = .2; } }
    if (B.art === 'g') e.y = w.top(e.x) ?? e.y;
    if (P.dead || P.won || e.weh > 0) continue; const hx = Math.abs(P.x - e.x) < B.hw + 12, drin = P.y > e.y - B.hh && P.y - P.h < e.y;
    if (hx && drin && !w.L.swim && !B.stachel && P.vy > 60 && P.y < e.y - B.hh + 46) { P.vy = inp.jump ? -820 : -600; P.jumping = !!inp.jump; P.pound = 0; P.glide = false; Snd.fx('spring'); trefferTier(e, 'HOPP!'); }
    else if (hx && drin && e.s !== 'platt') hurt(e.x);
  }
  for (const f of w.feuer) { f.t += dt; f.x += f.vx * dt; f.y += f.vy * dt; if (!P.dead && Math.abs(f.x - P.x) < 30 && f.y > P.y - P.h - 8 && f.y < P.y + 8) { f.t = 9; hurt(f.x); burst(f.x, f.y, 10, ['#ff6a1f', '#ffb02e'], 260); } const g = w.top(f.x); if (g !== null && f.y > g) { f.t = 9; burst(f.x, g, 8, ['#ff6a1f', '#ffb02e'], 200); } } w.feuer = w.feuer.filter(f => f.t < 3.2);
}
const naheAkte = () => { const d = f => Math.abs(f.x - P.x - P.dir * 30); return w.dateien.filter(f => !f.weg && d(f) < 66 && P.y > f.y - 120 && P.y < f.y + 70).sort((a, b) => d(a) + Math.abs(a.y - P.y) - d(b) - Math.abs(b.y - P.y))[0]; }; // leuchtet, zeigt Text und wird getroffen
function schlagNeu(hit) {
  for (const e of w.tiere) if (!P.hits.has(e) && !w.blocks.some(b => b.k === 'gate' && !b.gone && (b.x - P.x) * (b.x - e.x) < 0) && hit(e.x, e.y - TIERE[e.k].hh / 2, TIERE[e.k].hw, TIERE[e.k].hh / 2)) { P.hits.add(e); trefferTier(e, ['ZACK!', 'BÄM!', 'POW!'][e.hp % 3]); }
  for (const f of w.feuer) if (hit(f.x, f.y, 26, 26)) { f.t = 9; Snd.fx('punch'); word(f.x, f.y - 20, 'PFFFT!', '#fff'); burst(f.x, f.y, 10, ['#ccc', '#fff'], 200); }
  for (const q of w.fragen) if (!q.s && !P.hits.has(q)) for (const a of [0, 1]) if (!P.hits.has(q) && hit(q.x + (a ? 170 : -170), q.y - 70, 66, 46)) {
    P.hits.add(q); if (q.nt > .5) continue; if (a === q.a) { q.s = 2; Snd.fx('win'); quake(6); word(q.x + (a ? 170 : -170), q.y - 150, 'GUT GEWÄHLT!', '#8be04e'); plus(q.x, q.y - 60, 100); toast(q.ja, 7000); for (let j = 0; j < 6; j++) w.coins.push({ x: q.x + (j - 2.5) * 40, y: q.y - 120, yy: 0, b: j % 2, extra: 1, t: 0, vy: -300 }); }
    else { q.nein = a + 1; q.nt = 1.2; st.miss = (st.miss || 0) + 1; Snd.fx('hurt'); quake(5); word(q.x + (a ? 170 : -170), q.y - 150, 'GRÜBEL …', '#ff8a3a'); toast('Lieber nicht: ' + q.nein_, 5600); } hudQ();
  }
  const f = P.hits.has('datei') ? null : naheAkte(); if (w.dateien.length) P.hits.add('datei');
  if (f && !f.fest && (f.weg1 || !w.foes.some(e => e.k === 'kopie' && !e.dead && !e.gone && Math.abs(e.x - P.x) < 200))) {
    if (f.weg1) { f.weg = .001; Snd.noise(.4, .25, 900); Snd.fx('check'); word(f.x, f.y - 100, 'GELÖSCHT!', '#8be04e'); plus(f.x, f.y - 60, 50); toast(f.why, 4200); burst(f.x, f.y - 30, 16, ['#fff', '#ffd27a'], 300); if (f.kop) { for (const s of [-1, 1]) w.foes.push({ k: 'kopie', x: f.x + s * 26, y: f.y, x0: f.x, yy: f.y, r: 190, dir: s, raum: f.raum, neu: P.hits }); word(f.x, f.y - 150, 'KOPIEN!', '#ff8a3a'); } }
    else { f.fest = 1; st.miss = (st.miss || 0) + 1; word(f.x, f.y - 100, 'HALT!', '#ff4d94'); toast(f.why + ' Aus dem Backup zurückgeholt.', 5200); hurt(f.x); } hudQ();
  }
  for (const b of w.buesche) if (!b.weg && !P.hits.has('busch') && hit(b.x, b.y - 50, 60, 50)) {
    P.hits.add('busch'); b.hieb = (b.hieb || 0) + 1; b.wackel = .3; Snd.fx('punch'); burst(b.x, b.y - 60, 10, ['#5fae45', '#3d8a34', '#8fd05a'], 300); if (b.hieb < 2) break; b.weg = .001;
    if (b.ziel) { w.fund = { x: clamp(b.x, 230, w.w - 230), y: Math.max(b.y, PLATZ_Y + 270), t: 0 }; Snd.fx('win'); quake(10); word(b.x, b.y - 200, 'GEFUNDEN!', '#8be04e'); plus(b.x, b.y - 100, 200); if (VW > VH) toast('Da ist er! Schnell rein in den Wohnwagen.', 4000); else $('toast').classList.remove('on'); }
    else { st.miss = (st.miss || 0) + 1; Snd.fx('boom'); word(b.x, b.y - 150, ['NUR LAUB!', 'EIN IGEL!', 'NIX DA!'][st.miss % 3], '#fff'); for (let j = 0; j < 4; j++) w.coins.push({ x: b.x + (j - 1.5) * 40, y: b.y - 60, yy: 0, b: j % 2, extra: 1, t: 0, vy: -260 }); }
  }
}
function schlag(near) { // Trefferzone des Faustschlags
  const hx = P.x + P.dir * 46, hit = (x, y, rx, ry) => Math.abs(x - hx) < rx + 40 && Math.abs(y - (P.y - 42)) < ry + 38;
  for (const e of w.foes) if (!e.dead && !e.gone && e.neu !== P.hits && hit(e.x, e.y - 25, 24, 28)) { killFoe(e, P.dir, ['ZACK!', 'BÄM!', 'POW!'][Math.random() * 3 | 0]); if (e.k === 'kopie') { P.hits.add('datei'); hudQ(); } }
  for (const b of near) if (b.k === 'crate' && !b.gone && hit(b.x + b.w / 2, b.y + b.h / 2, b.w / 2 - 8, b.h / 2 - 8)) breakBox(b);
  for (const g of w.cages) if (g.open === undefined && hit(g.x, g.y - 36, 32, 36)) openCage(g);
  strike(hit); schlagNeu(hit); if (boss) bossHit(hit);
}
function stepNeu(dt) {
  stepTiere(dt); for (const q of w.fragen) if (q.nt > 0) q.nt -= dt; for (const f of w.dateien) if (f.weg && f.weg < 1) f.weg += dt; for (const b of w.buesche) { if (b.weg) b.weg += dt * 2; b.wackel = (b.wackel || 0) - dt; }
  for (const k of w.karten) { if (k.got) { k.got += dt; continue; } if (!P.dead && Math.abs(P.x - k.x) < 105 && P.y > k.y - 62 && P.y - P.h < k.y + 66) { k.got = .001; st.karte = 1; const neu = !save.partners[k.id]; if (!Duell.an) { save.partners[k.id] = 1; store.set('dave.stand2', save); } Snd.fx('win'); plus(k.x, k.y - 80, 300); burst(k.x, k.y, 30, ['#ffcb2e', '#fff', '#5fc8f5'], 460); toast(`${PARTNER[k.id].n} ist ${neu ? 'jetzt' : 'schon'} in deinem Team! Partner der 2. SDS-Konferenz`, 5600); } }
  for (const b of w.kuehe) { if (b.got) { b.got += dt; continue; } const d = Math.hypot(P.x - b.x, P.y - b.y); b.muh = (b.muh || 0) - dt; if (d < 760 && b.muh < 0) { b.muh = 1.6; Snd.tone(1500, .12, 'triangle', .1 * (1 - d / 800), 1300); } if (d < 90 && !P.dead) { b.got = .001; st.kuh = 1; Snd.tone(170, .7, 'sawtooth', .16, 120); Snd.fx('free'); word(b.x, b.y - 190, 'MUUUH!', '#fff'); plus(b.x, b.y - 120, 500); burst(b.x, b.y - 80, 30, ['#ff4d6a', '#fff', '#ffcb2e'], 460); toast('Bonus-Kuh Berta gefunden! Sie freut sich riesig über deinen Besuch.', 4600); } }
  if (w.fund && !P.dead) { w.fund.t += dt; if (w.fund.t > .9 && !P.won && Math.abs(P.x - w.fund.x) < 150 && Math.abs(P.y - w.fund.y) < 110) win(); }
}
function gateNeu(b) { // Tore der neuen Level
  if (b.need.startsWith('fr:') && w.fragen[+b.need.slice(3)]?.s === 2) openGate(b, 'WEITER!');
  if (b.need.startsWith('dat:')) { const r = b.need.slice(4); if (w.dateien.every(f => f.raum !== r || !f.weg1 || f.weg) && w.foes.every(e => e.k !== 'kopie' || e.raum !== r || e.dead || e.gone)) openGate(b, 'SAUBER!'); }
  if (b.need.startsWith('bag:') && st.bag.length >= +b.need.slice(4)) openGate(b); if (b.need === 'zahm') { if (w.tiere.every(e => e.tame)) openGate(b); }
  if (!b.gone && Math.abs(P.x - b.x - b.w / 2) < 110 && w.noise < 0) { const t = b.need.startsWith('fr:') ? 'Lös erst den Fall: Schlag auf die passende Wolke.' : b.need.startsWith('dat:') ? 'Hier liegt noch etwas, das gelöscht werden muss.' : b.need.startsWith('bag:') ? 'Es fehlen noch: ' + w.items.filter(i => !i.got).map(i => ITEMNAME[i.kind]).join(', ') : b.need === 'zahm' ? 'Noch nicht alle gezähmt. Schau weiter links nach!' : ''; if (t) { w.noise = 4; toast(t, 3600); } }
}
function stepSwim(dt) {
  P.ground = false; P.on = null; P.h = 58; P.glide = false; pressJ = pressD = 0; const M = w.L.meer, ax = P.won ? 0 : inp.x, up = inp.jump && !P.won, dn = inp.down && !P.won;
  if (P.lock <= 0) { P.vx = appr(P.vx, ax * 320, 1500 * dt); P.vy = appr(P.vy, up ? -310 : dn ? 330 : 38, 1400 * dt); if (ax && P.hitT > .2) P.dir = ax; }
  if (pressH && P.hitT > .24) { pressH = 0; P.hitT = 0; P.hits = new Set(); Snd.fx('punch'); P.vx += P.dir * 210; }
  let sx = 0; for (const f of w.strom) if (P.x > f.x && P.x < f.x + f.w && P.y > f.y && P.y - 40 < f.y + f.hh) sx = f.vx; const near = w.blocks.filter(b => !b.gone && Math.abs(P.x - b.x - b.w / 2) < b.w / 2 + 120), HB = 22;
  const ox = P.x; P.x = clamp(P.x + (P.vx + sx) * dt, 30, w.w - 30); if ((w.top(P.x) ?? 560) < P.y - 46) P.x = ox;
  for (const b of near) if (P.x + HB > b.x && P.x - HB < b.x + b.w && P.y > b.y + 6 && P.y - P.h < b.y + b.h - 6) { P.x = ox < b.x + b.w / 2 ? b.x - HB : b.x + b.w + HB; P.vx = 0; }
  const oy = P.y; P.y += P.vy * dt; const g = (w.top(P.x) ?? 560) - 2; if (P.y > g) { P.y = g; P.vy = Math.min(0, P.vy); }
  for (const b of near) if (P.x + HB - 2 > b.x && P.x - HB + 2 < b.x + b.w && P.y > b.y && P.y - P.h < b.y + b.h) { if (oy - P.h / 2 < b.y + b.h / 2) P.y = b.y; else P.y = b.y + b.h + P.h; P.vy = 0; }
  if (P.y < M + 66) { P.y = M + 66; P.vy = Math.max(0, P.vy); }
  // Luftvorrat
  const luft = P.y < M + 76 || w.vents.some(v => Math.abs(P.x - v.x) < 58 && P.y < v.y + 10 && P.y > v.y - v.top - 20) || w.tiere.some(e => e.k === 'wal' && Math.abs(P.x - e.x) < 90 && P.y < e.y - 120 && P.y > e.y - 400); const L0 = P.air;
  P.air = clamp(P.air + (luft ? 1.1 : P.won || P.dead ? 0 : -1 / 30) * dt, 0, 1); if (luft && L0 < .75 && P.air >= .75) Snd.fx('check'); P.piep = (P.piep || 0) - dt; if (P.air < .28 && !luft && P.piep < 0) { P.piep = P.air < .12 ? .4 : .8; Snd.tone(900, .08, 'square', .08); if (P.air > .2 && !P.lw) { P.lw = 1; toast('Luft wird knapp! Schwimm zu den Blasen.', 2600); } } if (P.air > .5) P.lw = 0;
  if (P.air <= 0) { P.inv = Math.min(P.inv, P.atem > 0 ? 9 : 0); if ((P.atem = (P.atem || 0) - dt) <= 0) { P.atem = 2.4; P.inv = 0; hurt(P.x + 1); P.lock = 0; if (!P.dead) word(P.x, P.y - 150, 'LUFT!', '#c9fbff'); } }
  if (Math.random() < dt * 3) parts.push({ x: P.x + P.dir * 18, y: P.y - 60, vx: (Math.random() - .5) * 20, vy: -60, l: 1.1, t: 0, c: 'rgba(225,250,255,.75)', g: -60, r: 3 + Math.random() * 5 });
  const v = Math.hypot(P.vx, P.vy), zi = v > 80 ? clamp(Math.atan2(Math.abs(P.vx), -P.vy), .1, 2.5) : .3; P.ang = (P.ang ?? .3) + (zi - (P.ang ?? .3)) * Math.min(1, dt * 7); P.k = P.hitT / .3; P.st = P.won ? 'dance' : P.hurtT ? 'hurt' : P.hitT < .3 ? 'punch' : 'swim'; if (P.won) P.ang += (0 - P.ang) * dt * 9;
  if (P.hitT > .04 && P.hitT < .24) schlag(near); touch(); if (!P.won && P.x > w.goal - 50) win();
}
function stepWalk(dt) { // Vogelperspektive: freie Bewegung in alle Richtungen
  P.ground = true; P.on = null; P.h = 60; P.glide = false; pressJ = pressD = 0; const ax = P.won ? 0 : inp.x, ay = P.won ? 0 : (inp.down ? 1 : 0) - (inp.jump ? 1 : 0), k = ax && ay ? .74 : 1;
  if (P.lock <= 0) { P.vx = appr(P.vx, ax * 340 * k, 2800 * dt); P.vy = appr(P.vy, ay * 290 * k, 2800 * dt); if (ax && P.hitT > .2) P.dir = ax; } else { P.vx *= 1 - 3 * dt; P.vy *= 1 - 3 * dt; }
  if (pressH && P.hitT > .24) { pressH = 0; P.hitT = 0; P.hits = new Set(); Snd.fx('punch'); }
  const nx = P.x + P.vx * dt; if (frei(nx, P.y)) P.x = nx; else if (!ay && ax) for (const s of [-1, 1]) if (frei(nx, P.y + s * 26)) { P.y += s * 170 * dt; if (!frei(P.x, P.y)) P.y -= s * 170 * dt; break; } const ny = P.y + P.vy * dt; if (frei(P.x, ny)) P.y = ny; else if (!ax && ay) for (const s of [-1, 1]) if (frei(P.x + s * 34, ny)) { P.x += s * 190 * dt; if (!frei(P.x, P.y)) P.x -= s * 190 * dt; break; }
  const v = Math.hypot(P.vx, P.vy); P.ph += v * dt / 23; P.k = P.hitT / .3; P.st = P.won ? 'dance' : P.hurtT ? 'hurt' : P.hitT < .3 ? 'punch' : v > 50 ? 'run' : 'idle';
  const z = w.buesche.find(b => b.ziel), d = Math.hypot(P.x - z.x, P.y - z.y), i = w.fund ? 5 : d < 260 ? 4 : d < 560 ? 3 : d < 950 ? 2 : d < 1500 ? 1 : 0; st.funk = w.fund ? 'Rein in den Wohnwagen!' : 'Signal: ' + ['eiskalt', 'kalt', 'lauwarm', 'warm', 'heiß!'][i] + ` (${i + 1} von 5)`; if (st.fi !== i) { st.fi = i; hudQ(); }
  if (!w.fund && !P.dead && (P.piep = (P.piep || 0) - dt) < 0) { P.piep = [2.6, 1.9, 1.2, .7, .3][i]; Snd.tone(500 + i * 170, .07, 'sine', .09); }
  if (P.hitT > .04 && P.hitT < .24) schlag([]); touch();
}
function wandern(e, dt) { // Cookies in der Vogelperspektive
  const dx = P.x - e.x, dy = P.y - e.y, d = Math.hypot(dx, dy) || 1; e.dir ||= 1; e.w = (e.w ?? Math.random() * 6) + dt * .7; const jagt = d < 300 && !P.dead && !P.won, zx = jagt ? dx / d : Math.cos(e.w), zy = jagt ? dy / d : Math.sin(e.w), v = jagt ? 135 : 60; if (Math.hypot(e.x - e.x0, e.y - e.yy) < 380 || !jagt) { const a = e.x + zx * v * dt, b = e.y + zy * v * dt; if (frei(a, e.y, 20)) e.x = a; if (frei(e.x, b, 20)) e.y = b; } if (Math.abs(zx) > .2) e.dir = Math.sign(zx); if (d < 46 && !P.dead) hurt(e.x);
}
const drawNeuHeim = vis => { if (vis(w.goal, 900)) drawHeim(c, w.goal, w.goalY); };
function drawNeu(vis) { // hinter der Figur
  const t = time; for (const f of w.strom) if (vis(f.x + f.w / 2, f.w)) drawStrom(c, f, t); for (const v of w.vents) if (vis(v.x)) drawBlase(c, v, t);
  for (const b of w.kuehe) if (vis(b.x)) { drawBerta(c, b, t); if (b.ring) { c.beginPath(); c.ellipse(b.x, b.y + 6, 92, 17, 0, 0, 7); inkPath(c, '#ff8a3a', 4); c.strokeStyle = '#fff'; c.lineWidth = 9; c.setLineDash([34, 40]); c.beginPath(); c.ellipse(b.x, b.y + 6, 92, 17, 0, 0, 7); c.stroke(); c.setLineDash([]); } }
  const f = naheAkte(); if (f) bubble = { x: f.x, y: f.y + 6, txt: f.fest ? f.why : f.info, titel: f.n }; for (const q of w.dateien) if (vis(q.x)) drawDatei(c, q, t, q === f);
  for (const b of w.buesche) if (vis(b.x, 200)) drawBusch(c, b, t); if (w.fund) drawWagen(c, w.fund.x, w.fund.y + 40, 440, Math.min(1, w.fund.t * 1.6) * (1 + Math.max(0, .2 - Math.abs(w.fund.t - .6)) * .6));
  for (const e of w.tiere) if (vis(e.x, 320)) drawTier(c, e, t, Math.abs(P.x - e.x) < 620); for (const f of w.feuer) drawFeuer(c, f, t); for (const k of w.karten) if (vis(k.x, 200)) drawKarte(c, k, t);
}
function drawNeuVorn(vis) {
  const t = time, z = clamp(.62 * VW / W, 1, 1.5); for (const q of w.fragen) if (vis(q.x, 420)) { const nah = Math.abs(P.x - q.x) < 420, k = nah ? Math.min(z, VW / 470) : 1; drawFrage(c, q, t, k, nah ? clamp(q.x, cam.x + 232 * k, cam.x + VW - 232 * k) : q.x); }
  if (w.L.swim) { drawOberflaeche(c, w.L.meer, cam.x, VW, t); for (const b of w.kuehe) if (vis(b.x)) drawBerta(c, b, t); const k = clamp((cam.y + VH * .5 - w.L.meer) / 1200, 0, 1) * .3; c.fillStyle = `rgba(4,22,60,${k})`; c.fillRect(cam.x - 40, cam.y - 40, VW + 80, VH + 80); if (P.air < .985 && !P.dead) { const x = P.x - 44, y = P.y - 118; c.beginPath(); c.roundRect(x, y, 88, 15, 7); inkPath(c, 'rgba(10,30,60,.75)', 3); c.fillStyle = P.air < .28 ? (Math.sin(t * 14) > 0 ? '#ff4d6a' : '#ffd0d8') : '#7fe8ff'; c.beginPath(); c.roundRect(x + 3, y + 3, Math.max(4, 82 * P.air), 9, 4); c.fill(); } }
}
function drawTaucher() { // Figur im Wasser, mit Glashelm
  c.save(); c.translate(P.x, P.y - 32); c.scale(P.dir * .88 * P.sx, .88 * P.sy); c.rotate(P.ang || 0); c.translate(0, 48); drawDave(c, dave, { st: P.st, t: time, k: clamp(P.k || 0, 0, 1), dir: P.dir, sx: 1, sy: 1, sway: 3 + Math.sin(time * 3) * 2 });
  const y = -30 * dave.legs - 60 - 21 * dave.head, r = 41 * dave.head; c.beginPath(); c.arc(3, y, r, 0, 7); c.fillStyle = 'rgba(190,240,255,.24)'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); c.strokeStyle = '#eafcff'; c.lineWidth = 2.4; c.stroke(); c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.arc(3, y, r - 8, -2.6, -1.8); c.stroke(); c.restore();
}

// ---------- Boss ----------
function newBoss() {
  if (w.L.boss === 'fax') boss = { k: 'fax', hp: 6, max: 6, x: 1100, y: 560, vx: 0, vy: 0, dir: -1, s: 'wait', t: -1.6, n: 0, rolls: [], hurt: 0, dead: 0 };
  else if (w.L.boss === 'llm') { boss = { k: 'llm', hp: 3, max: 3, x: 1150, y: 560, dir: -1, s: 'idle', t: -1.6, round: 0, baits: 0, bales: [], carry: 0, m: 0, grace: 0, shots: [], spit: 3, hurt: 0, dead: 0, doorX: 1465 }; bales(); }
  else boss = { k: 'krake', hp: 9, max: 9, x: 760, y: 345, arms: [], shots: [], next: 2.6, shot: 5, hurt: 0, dead: 0, mouth: .3 };
}
const BX = 1500; // linke Kante des Wohnwagens
function bales() { boss.bales = [[[560, 235]], [[330, 120], [1055, 235]], [[330, 120], [560, 235], [835, 120]]][boss.round].map(([x, h]) => ({ x, y: 560 - h })); boss.carry = 0; boss.baits = 0; }
const need = () => boss.round + 1, atDoor = () => P.x > BX - 130 && P.x < BX + 240;
function llmQuest() { const b = boss; return b.dead ? 'Eingesperrt!' : b.s === 'locked' ? 'Klack! Tür ist zu … hält sie?' : b.s === 'caught' ? (touchDev ? 'Schlag, Schlag, Schlag: Tür zudrücken!' : 'X, X, X: Tür zudrücken!') : b.baits < need() ? (b.carry ? 'Köder zum Wohnwagen bringen' : `Datenballen holen: ${b.baits} von ${need()}`) : 'Köder liegt! Lock das Monster von links in die Tür'; }
function stepLLM(dt) {
  const b = boss, fast = 1 + b.round * .14, q0 = llmQuest(); b.t += dt; b.hurt -= dt; b.grace -= dt; if (P.dead) { b.shots = []; b.wasDead = 1; } else if (b.wasDead) { b.wasDead = 0; if (b.s !== 'locked') { b.s = 'idle'; b.t = -1.2; b.m = 0; if (Math.abs(b.x - P.x) < 500 || b.x > 1330) { b.x = 1180; } } if (b.carry) { b.carry = 0; b.bales.forEach(o => { if (o.held) o.got = o.held = 0; }); } }
  if (b.dead) { b.dead += dt; b.m = 1; if (b.dead > 1.4 && !P.won && !P.dead) win(); return; }
  for (const o of b.bales) if (!o.got && !b.carry && !P.dead && Math.abs(P.x - o.x) < 48 && Math.abs(P.y - o.y) < 60) { o.got = o.held = 1; b.carry = 1; Snd.fx('letter'); word(o.x, o.y - 70, 'KÖDER!'); }
  if (b.carry && !P.dead && P.x > BX - 110 && P.x < BX + 230 && ['idle', 'wind', 'charge', 'dizzy'].includes(b.s)) { b.carry = 0; b.bales.forEach(o => o.held = 0); b.baits++; Snd.fx('check'); word(BX + 120, 300, `KÖDER ${b.baits}/${need()}`, '#8be04e'); burst(BX + 120, 440, 16, ['#e6c46a', '#fff'], 300); }
  const near = Math.abs(P.x - b.x) < 100 && !P.dead;
  if (near && ['idle', 'wind', 'charge', 'dizzy'].includes(b.s)) { if (P.vy > 0 && P.y < b.y - 105 && P.y > b.y - 175) { P.vy = inp.jump ? -860 : -640; P.jumping = !!inp.jump; P.glide = false; P.pound = 0; Snd.fx('spring'); word(b.x, b.y - 210, 'MÄÄÄH!', '#fff'); burst(b.x, b.y - 150, 10, ['#f0dfbf', '#fff'], 240, 200); } else if (P.y > b.y - 118 && b.s !== 'dizzy') hurt(b.x); }
  if (b.s === 'idle') {
    if (Math.abs(P.x - b.x) > 60) b.dir = Math.sign(P.x - b.x); if (b.t > 0 && Math.abs(P.x - b.x) > 160 && b.x < BX - 180) b.x = clamp(b.x + b.dir * 80 * fast * dt, 150, BX - 190); if (b.t > 1.5 / fast && !P.dead) { b.s = 'wind'; b.t = 0; Snd.tone(160, .5, 'sawtooth', .16, 70); word(b.x + b.dir * 80, b.y - 250, 'GRRR!', '#ff8a1f'); }
    b.spit -= dt; if (b.round && b.spit < 0 && !P.dead) { b.spit = 4.2 - b.round * .7; const x = b.x + b.dir * 150, y = b.y - 150, dx = P.x - x, dy = P.y - 45 - y, d = Math.hypot(dx, dy) || 1; b.shots.push({ x, y, vx: dx / d * 230, vy: dy / d * 230, t: 0, txt: HALLU[Math.random() * HALLU.length | 0] }); Snd.tone(300, .25, 'triangle', .2, 620); }
  }
  if (b.s === 'wind' && b.t > .75 / fast) { b.s = 'charge'; b.t = 0; b.dir = Math.sign(P.x - b.x) || 1; b.tx = P.x + b.dir * 280; Snd.fx('hit'); }
  if (b.s === 'charge') {
    b.x += b.dir * 600 * fast * dt; if (Math.random() < .3) dust(b.x - b.dir * 90, b.y, 2); if (b.t > .3 && (b.step = (b.step || 0) - dt) < 0) { b.step = .18; quake(4); Snd.tone(70, .1, 'sine', .3, 40); }
    if (b.dir > 0 && b.x > BX - 130) { if (b.baits >= need()) { b.s = 'caught'; b.t = 0; b.m = .3; b.grace = 2.8; b.x = BX + 40; b.shots = []; quake(18); Snd.fx('boom'); word(BX + 60, 270, 'DRIN!', '#8be04e'); toast(touchDev ? 'Es steckt drin! Schnell zur Tür und Schlag, Schlag, Schlag!' : 'Es steckt drin! Schnell zur Tür und X, X, X!', 3200); } else { b.x = BX - 130; b.s = 'dizzy'; b.t = 0; quake(14); Snd.fx('boom'); word(b.x + 60, 290, 'RUMMS!', '#ff8a1f'); toast(b.baits ? `Noch zu wenig Köder: ${b.baits} von ${need()}. Hol weitere Datenballen!` : 'Ohne Köder geht es nicht rein. Hol erst die Datenballen!', 3000); } }
    else if (b.x < 130 || b.x > 1980) { b.x = clamp(b.x, 130, 1980); b.s = 'dizzy'; b.t = 0; quake(14); Snd.fx('boom'); word(b.x, 290, 'RUMMS!', '#ff8a1f'); }
    else if ((b.tx - b.x) * b.dir < 0) { b.s = 'idle'; b.t = -.4; }
  }
  if (b.s === 'dizzy' && b.t > 1.5) { b.s = 'idle'; b.t = 0; }
  if (b.s === 'caught') { if (b.grace < 0) b.m -= [.16, .2, .24][b.round] * dt; if (P.dead) b.m = 0; if (b.m <= 0) { st.slips = (st.slips || 0) + 1; burstOut('ENTWISCHT!'); } }
  if (b.s === 'locked' && b.t > 1.5) { b.round++; burstOut('AUSGEBROCHEN!'); bales(); toast(b.round === 1 ? 'Es ist ausgebrochen! Jetzt braucht es zwei Köder. Und es erfindet Unsinn …' : 'Letzte Runde: drei Köder, dann hält das Schloss!', 4800); }
  for (const o of b.shots) { o.t += dt; const los = o.t > .5; if (los) { o.x += o.vx * dt; o.y += o.vy * dt + Math.sin(o.t * 5) * .5; } if (los && !o.gone && !P.dead && Math.abs(o.x - P.x) < 74 && Math.abs(o.y - P.y + 40) < 58) { o.gone = 1; hurt(o.x); } if (o.t > 6 || o.y > 545) o.gone = 1; } b.shots = b.shots.filter(o => !o.gone);
  if (q0 !== llmQuest()) hudQ();
}
function burstOut(txt) { const b = boss; b.s = 'charge'; b.t = 0; b.dir = -1; b.x = BX - 150; b.tx = 620; b.m = 0; quake(16); Snd.fx('boom'); word(BX, 270, txt, '#ff4d94'); burst(BX + 40, 430, 26, ['#f0dfbf', '#b3714a', '#fff'], 480); P.inv = Math.max(P.inv, 1.2); if (P.x > BX - 260 && P.x < BX + 30 && P.y > 380 && P.lock <= 0) { P.vx = -300; P.vy = -760; P.lock = .5; P.inv = Math.max(P.inv, 1.6); } }
function hitLLM(hit) {
  const b = boss; for (const o of b.shots) if (hit(o.x, o.y, 70, 30)) { o.gone = 1; st.pops = (st.pops || 0) + 1; Snd.fx('hit'); word(o.x, o.y - 40, 'FAKTENCHECK!', '#8be04e'); burst(o.x, o.y, 14, ['#e9d8ff', '#fff'], 320); }
  if (P.hits.has(b)) return; if (b.s === 'caught' && atDoor() && P.y > 470) { P.hits.add(b); b.m += .125; b.hurt = .15; quake(5); Snd.tone(120 + b.m * 200, .12, 'square', .14, 80); dust(P.x - 20, P.y, 3); if (b.m >= 1) { b.m = 1; b.hp--; b.s = 'locked'; b.t = 0; Snd.fx('win'); quake(12); word(BX + 100, 300, b.hp ? 'KLACK!' : 'ABGESCHLOSSEN!', '#8be04e'); burst(BX + 60, 420, 30, ['#ffcb2e', '#fff', '#0076c0', '#d24600'], 460); if (!b.hp) { b.dead = .001; P.inv = 99; Snd.track = null; } hud(); } }
  else if (hit(b.x, b.y - 90, 90, 70) && b.s !== 'locked' && b.s !== 'caught') { P.hits.add(b); word(b.x, b.y - 200, 'WOLLE!', '#fff'); burst(b.x - b.dir * 20, b.y - 110, 9, ['#f0dfbf', '#fff'], 260, 200); Snd.tone(300, .15, 'triangle', .2, 200); }
}
function stepFax(dt) {
  const b = boss, rage = b.hp <= 3; b.t += dt; b.hurt -= dt; if (b.dead) { b.dead += dt; if (Math.random() < .12) { burst(b.x + (Math.random() - .5) * 200, b.y - 100 + (Math.random() - .5) * 120, 14, ['#fff', '#ffcb2e', '#d24600'], 440); quake(7); Snd.fx('hit'); } if (b.dead > 2.2 && !P.won && !P.dead) win(); return; }
  if (P.dead) { b.rolls = []; b.s = 'wait'; b.t = -1.5; b.air = false; b.y = 560; b.n = 0; if (P.dead > .9) b.x = 1150; return; }
  if (b.s !== 'jam' && !b.air) b.dir = P.x > b.x ? 1 : -1;
  if (b.s === 'wait' && b.t > (rage ? .55 : .95)) { b.t = 0; if (b.n >= 3) { b.s = 'jam'; b.n = 0; Snd.tone(500, .6, 'sawtooth', .16, 90); } else { b.s = ['hop', 'spit', 'plane'][(b.n + (b.hp % 2)) % 3]; b.n++; b.c = 0; if (b.s === 'hop') Snd.tone(150, .3, 'sine', .2, 320); } }
  if (b.s === 'hop' && !b.air) { if (b.t > .35) { b.air = true; b.vy = -1080; b.vx = clamp((P.x - b.x) / .96, -520, 520); Snd.fx('jump'); } } else if (b.s === 'hop') { b.vy += 2250 * dt; b.x = clamp(b.x + b.vx * dt, 130, 1370); b.y += b.vy * dt; if (b.y >= 560) { b.y = 560; b.air = false; b.s = 'wait'; b.t = 0; quake(17); Snd.fx('boom'); dust(b.x - 90, 560, 8); dust(b.x + 90, 560, 8); for (const d of [-1, 1]) b.rolls.push({ k: 'wave', x: b.x + d * 110, y: 538, vx: d * 400, vy: 0, t: 0 }); } }
  if (b.s === 'spit' && b.t > .55) { b.t = 0; b.c++; b.rolls.push({ k: 'roll', x: b.x + b.dir * 110, y: 535, vx: b.dir * (rage ? 400 : 330), vy: 0, t: 0 }); Snd.fx('spring'); if (b.c >= (rage ? 3 : 2)) b.s = 'wait'; else b.t = -.35; }
  if (b.s === 'plane' && b.t > .45) { b.t = 0; b.c++; const y = b.y - 190, dx = P.x - b.x, dy = P.y - 45 - y, d = Math.hypot(dx, dy) || 1; b.rolls.push({ k: 'plane', x: b.x, y, vx: dx / d * 340, vy: dy / d * 340, t: 0 }); Snd.fx('glide'); if (b.c >= (rage ? 4 : 3)) b.s = 'wait'; }
  if (b.s === 'jam' && b.t > (rage ? 2.6 : 3.2)) { b.s = 'wait'; b.t = 0; }
  const near = Math.abs(P.x - b.x) < 118 && P.y > b.y - 160 && P.y - P.h < b.y; if (near && b.s === 'jam') { if (P.vy > 200 && P.y < b.y - 110) { P.vy = -760; P.pound = 0; faxHurt(); } } else if (near) { if (P.vy > 0 && P.y < b.y - 125) { P.vy = -640; P.vx = -b.dir * 200; word(b.x, b.y - 200, 'KLONK!', '#fff'); } hurt(b.x); }
  for (const r of b.rolls) { r.t += dt; r.x += r.vx * dt; r.y += r.vy * dt; if (r.y > 545 && r.k === 'plane') r.gone = 1; if (r.x < 25 || r.x > 1475 || r.t > 5) r.gone = 1; if (!r.gone && Math.abs(r.x - P.x) < 34 && Math.abs(r.y - P.y + (r.k === 'plane' ? 40 : 22)) < (r.k === 'plane' ? 46 : 32)) { if (P.inv <= 0) r.gone = 1; hurt(r.x); } }
  b.rolls = b.rolls.filter(r => !r.gone);
}
function faxHurt() { const b = boss; b.hp--; b.hurt = .5; b.s = 'wait'; b.t = -.5; b.n = 0; P.inv = Math.max(P.inv, 1.2); if (P.ground) { P.vx = P.x < b.x ? -420 : 420; P.lock = .25; } stop = .1; quake(12); Snd.fx('hit'); word(b.x, b.y - 220, ['PIEEEP!', 'KNACK!', 'TUUUT!'][b.hp % 3], '#ffcb2e'); burst(b.x, b.y - 120, 24, ['#fff', '#ffcb2e', '#d24600'], 480); hud(); if (b.hp === 3) toast('Achtung, das Fax läuft heiß!'); if (b.hp <= 0) { b.dead = .001; b.rolls = []; P.inv = 99; Snd.track = null; Snd.fx('boom'); } }
function hitFax(hit) { const b = boss; for (const r of b.rolls) if (r.k === 'plane' && hit(r.x, r.y, 24, 24)) { r.gone = 1; st.paper = (st.paper || 0) + 1; word(r.x, r.y - 30, 'ZERKNÜLLT!', '#8be04e'); burst(r.x, r.y, 8, ['#fff'], 240); Snd.fx('punch'); } if (!P.hits.has(b) && !b.dead && hit(b.x, b.y - 85, 108, 85)) { P.hits.add(b); if (b.s === 'jam') faxHurt(); else word(b.x, b.y - 210, 'KLONK!', '#fff'); } }
function bossDamage(x, y) { boss.hp--; boss.hurt = .5; stop = .1; quake(12); Snd.fx('hit'); word(x, y - 50, ['KNACK!', 'BÄM!', 'TREFFER!'][boss.hp % 3], '#ffcb2e'); burst(x, y, 24, ['#d2447f', '#ffcb2e', '#fff'], 480); hud(); if (boss.hp === 6) toast('Jetzt spuckt sie AGB. Schlag sie zurück!'); if (boss.hp === 3) toast('Sie wird wütend: zwei Arme auf einmal!'); if (boss.hp <= 0) { boss.dead = .001; boss.arms = []; boss.shots = []; w.foes.forEach(e => { if (!e.dead) killFoe(e, 1, 'ZACK!'); }); P.inv = 99; Snd.track = null; Snd.fx('boom'); } }
function bossHit(hit) {
  if (boss.k === 'llm') return hitLLM(hit); if (boss.k === 'fax') return hitFax(hit);
  for (const a of boss.arms) if (a.s === 'stuck' && !a.hit && hit(a.x, 520, 40, 60)) { a.hit = 1; a.s = 'back'; a.t = 0; bossDamage(a.x, 500); }
  for (const s of boss.shots) if (!s.back && hit(s.x, s.y, 26, 26)) { s.back = 1; st.agb = (st.agb || 0) + 1; const dx = boss.x - s.x, dy = boss.y - s.y, d = Math.hypot(dx, dy); s.vx = dx / d * 900; s.vy = dy / d * 900; Snd.fx('hit'); word(s.x, s.y - 30, 'ABGELEHNT!', '#8be04e'); stop = .06; }
}
function stepBoss(dt) {
  if (boss.k === 'llm') return stepLLM(dt); if (boss.k === 'fax') return stepFax(dt);
  const b = boss, rage = b.hp <= 3; b.hurt -= dt;
  if (b.dead) { b.dead += dt; b.y += 60 * dt; if (Math.random() < .12) { burst(b.x + (Math.random() - .5) * 240, b.y - 60 + (Math.random() - .5) * 200, 16, ['#ffcb2e', '#ff4d94', '#fff', '#12a59c'], 420); quake(8); Snd.fx('hit'); } if (b.dead > 2.6 && !P.won && !P.dead) win(); return; }
  b.x += ((P.x > 750 ? P.x - 400 : P.x + 400) - b.x) * dt * .8; if (P.dead) { b.arms = []; b.shots = []; b.next = 1.5; return; }
  b.next -= dt; if (b.next <= 0) { const n = rage ? 2 : 1; for (let i = 0; i < n; i++) b.arms.push({ x: clamp(P.x + P.vx * .25 + (i ? (P.x > 750 ? -300 : 300) : 0), 70, 1430), s: 'aim', t: -i * .35, side: i ? 1 : -1 }); b.next = rage ? 3.5 : 3.7; }
  for (const a of b.arms) {
    a.t += dt; const aim = rage ? .85 : 1.05; if (a.s === 'aim' && a.t < aim - .4) a.x += (clamp(P.x + (b.arms.length > 1 && a.side > 0 ? 200 : 0), 70, 1430) - a.x) * dt * 2;
    if (a.s === 'aim' && a.t > aim) { a.s = 'slam'; a.t = 0; } if (a.s === 'slam') { if (a.t > .07 && a.t < .2 && Math.abs(P.x - a.x) < 62 && P.y > 400) hurt(a.x); if (a.t > .16) { a.s = 'stuck'; a.t = 0; quake(15); Snd.fx('boom'); dust(a.x - 40, 560, 9); dust(a.x + 40, 560, 9); } }
    if (a.s === 'stuck') { if (P.ground === false && P.vy > 200 && Math.abs(P.x - a.x) < 52 && P.y > 470 && P.y < 530 && !a.hit) { a.hit = 1; P.pound = 0; P.vy = -620; a.s = 'back'; a.t = 0; bossDamage(a.x, 500); } else if (a.t > (rage ? 1.6 : 2)) { a.s = 'back'; a.t = 0; } }
  }
  b.arms = b.arms.filter(a => !(a.s === 'back' && a.t > .5));
  if (b.hp <= 6) { b.shot -= dt; b.mouth = b.shot < .5 ? 1 : .3; if (b.shot <= 0) { const dx = P.x - b.x, dy = P.y - 50 - b.y - 40, d = Math.hypot(dx, dy) || 1; b.shots.push({ x: b.x, y: b.y + 40, vx: dx / d * 330, vy: dy / d * 330, t: 0 }); Snd.fx('spring'); b.shot = rage ? 2.6 : 3.2; } }
  for (const s of b.shots) { s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.back && Math.hypot(s.x - b.x, s.y - b.y + 40) < 120) { s.gone = 1; bossDamage(s.x, s.y); if (b.dead) return; } else if (!s.back && Math.hypot(s.x - P.x, s.y - P.y + 40) < 44) { s.gone = 1; hurt(s.x); } if (s.y > 548 && !s.back) { s.gone = 1; burst(s.x, 550, 8, ['#fff', '#ffe6b0'], 220); } if (s.t > 5) s.gone = 1; }
  b.shots = b.shots.filter(s => !s.gone);
  if (rage && !w.foes.some(e => !e.gone)) { b.minion = (b.minion ?? 4) - dt; if (b.minion < 0) { b.minion = 7; const x = P.x > 750 ? 120 : 1380; w.foes.push({ k: 'cookie', x, y: 560, yy: 560, x0: 750, r: 720, dir: x < 750 ? 1 : -1 }); } }
}

// ---------- Zeichnen ----------
function resize() { const d = Math.min(quality, devicePixelRatio || 1); W = Math.max(1, innerWidth); H = Math.max(1, innerHeight); cv.width = Math.max(1, Math.round(W * d)); cv.height = Math.max(1, Math.round(H * d)); const s = Math.min(H / 720, W / (W < H ? 720 : 860)); sc = s * d; VW = W / s; VH = H / s; }
function daveAt(x, y, s, p) { c.save(); c.translate(x, y); c.scale(s * (p.dir < 0 ? -1 : 1), s); drawDave(c, dave, p); c.restore(); }
function drawBoss() {
  const b = boss, t = time; for (let i = 0; i < 4; i++) { const s = i < 2 ? -1 : 1, k = i % 2; tentacle(c, b.x + s * 60, b.y + 40, b.x + s * (200 + k * 90), b.y + 130, b.x + s * (240 + k * 130), b.y + 60 - k * 120, b.x + s * (330 + k * 80) + Math.sin(t * 2 + i) * 30, b.y - 60 - k * 90 + Math.cos(t * 1.7 + i) * 40, 34, 9, '#8f2468', '#ffb3cf', t + i); }
  drawKrake(c, b.x, b.y, .98, t, clamp((P.x - b.x) / 300, -1, 1), b.hurt, b.mouth);
}
function drawBossFront() {
  const b = boss, t = time;
  if (b.k === 'fax') { drawFax(c, b, t); for (const r of b.rolls) drawRollPaper(c, r); return; }
  const inside = b.s === 'caught' || b.s === 'locked' || b.dead, mx = BX + 150 + b.m * 60;
  caravanBack(c, BX, 562); if (inside) { c.save(); c.beginPath(); c.rect(BX + 41, 340, 180, 200); c.clip(); drawLLM(c, mx, 556, -1, t, 'caught', .9); c.restore(); } else for (let i = 0; i < b.baits; i++) drawItem(c, 'bale', BX + 95 + i * 34, 515 - (i % 2) * 34);
  drawPerson(c, { who: 'rot', x: BX + 515, y: 560, dir: -1, push: inside, done: b.dead > 0 }, t); caravanFront(c, BX, 562, t, inside && !b.dead);
  if (inside && b.m < .97) { c.save(); c.beginPath(); c.rect(BX - 200, 200, 420, 400); c.clip(); drawLLM(c, mx, 556, -1, t, 'caught', .9, true); c.restore(); } caravanDoor(c, BX, 562, b.dead ? 1 : b.m, t);
  if (b.dead) { padlock(c, BX + 200, 445, 1.1, '#ffc928', INK); c.save(); c.translate(BX + 235, 270 + Math.sin(t * 4) * 4); c.rotate(-.05); c.beginPath(); c.roundRect(-90, -24, 180, 46, 8); inkPath(c, '#d24600', 4); c.fillStyle = '#fff'; c.font = '25px "Lilita One",Impact,sans-serif'; c.textAlign = 'center'; c.fillText('LÄUFT LOKAL', 0, 9); c.restore(); }
  if (b.s === 'caught') { const x = BX - 60, y = 250; c.beginPath(); c.roundRect(x, y, 260, 30, 12); inkPath(c, '#4a1c40', 4); c.fillStyle = b.m > .7 ? '#8be04e' : b.m > .3 ? '#ffcb2e' : '#ff4d6a'; c.beginPath(); c.roundRect(x + 4, y + 4, Math.max(8, 252 * b.m), 22, 9); c.fill(); }
  for (const o of b.bales) if (!o.got) { const g = Math.sin(t * 4 + o.x) * 6; c.drawImage(coinSprites[0], o.x - 60, o.y - 90 + g, 120, 120); drawItem(c, 'bale', o.x, o.y - 30 + g); }
  if (!inside) drawLLM(c, b.x, 560, b.dir, t, b.s === 'locked' ? 'idle' : b.s); for (const o of b.shots) drawHalluc(c, o, t);
  if (b.carry) drawItem(c, 'bale', P.x, P.y - 142 + Math.sin(t * 9) * 3, .9);
  if (b.baits >= need() && ['idle', 'wind', 'charge', 'dizzy'].includes(b.s)) { const y = 285 + Math.sin(t * 7) * 9; c.beginPath(); c.moveTo(BX + 95, y); c.lineTo(BX + 161, y); c.lineTo(BX + 128, y + 42); c.closePath(); inkPath(c, '#8be04e', 4); }
}
function drawTasks(vis) { // hinter Dave
  const t = time; for (const b of w.boards) if (vis(b.x, 200)) drawBoard(c, b); for (const p of w.people) if (vis(p.x)) { drawPerson(c, p, t); if (!p.done) { const y = p.y - 128 + Math.sin(t * 3 + p.x) * 5; c.beginPath(); c.arc(p.x, y, 24, 0, 7); inkPath(c, '#fff', 3); drawItem(c, p.want, p.x, y, .62); } }
  for (const r of w.ramps) if (vis(r.x)) drawRamp(c, r); for (const s of w.switches) if (vis(s.x)) drawSwitch(c, s, w.phase); for (const b of w.buttons) if (vis(b.x)) drawButton(c, b, t);
  for (const k of [...w.keys.map(k => [k, 'key', 0]), ...w.items.map(k => [k, k.kind, 34])]) if (!k[0].got && vis(k[0].x)) { const y = k[0].y - k[2] + Math.sin(t * 3) * 6; c.drawImage(coinSprites[0], k[0].x - 62, y - 62, 124, 124); drawItem(c, k[1], k[0].x, y, 1.15); }
  for (const r of w.rooms) if (r.s && vis(r.x + 150)) drawMailbox(c, r.x + 130, r.y); for (const m of w.mails) drawMail(c, m, t);
}
function drawTasksFront(vis) { // vor Dave
  const t = time; for (const b of w.blocks) if (b.k === 'gate' && vis(b.x)) drawGate(c, b, t); for (const l of w.lasers) if (vis(l.x)) drawLaser(c, l, st.t); for (const b of w.bars) if (vis(b.x)) drawBar(c, b);
  for (const s of w.shots) { c.beginPath(); c.arc(s.x, s.y, 12, 0, 7); inkPath(c, '#ffcb2e', 2.6); c.fillStyle = '#8f4a00'; c.font = '16px "Lilita One",Impact,sans-serif'; c.textAlign = 'center'; c.fillText(s.b, s.x, s.y + 6); }
  const bag = [...Array(st.keys).fill('key'), ...st.bag]; bag.forEach((k, i) => drawItem(c, k, P.x - P.dir * (46 + i * 34), P.y - 88 + Math.sin(t * 4 + i) * 6, .7));
}
function drawArms() {
  if (boss.k !== 'krake') return;
  for (const a of boss.arms) { let y = 130 + Math.sin(time * 16) * 6; if (a.s === 'slam') y = 130 + Math.min(1, a.t / .14) ** 2 * 420; if (a.s === 'stuck') y = 550 + Math.sin(time * 40) * (a.t > 1.2 ? 4 : 0); if (a.s === 'back') y = 550 - a.t * 1100; if (a.s === 'aim') { const k = clamp(a.t, 0, 1); c.fillStyle = `rgba(200,20,70,${.2 + k * .35})`; c.beginPath(); c.ellipse(a.x, 562, 40 + k * 26, 12, 0, 0, 7); c.fill(); y -= (1 - Math.min(1, Math.max(0, a.t) * 3)) * 300; }
    const col = boss.hurt > 0 ? '#ff9aa8' : '#a82c74'; tentacle(c, boss.x + (a.x < boss.x ? -105 : 105), boss.y + 40, boss.x + (a.x < boss.x ? -230 : 230), y - 330, a.x, y - 330, a.x, y - 10, 36, 23, col, '#ffb3cf', time); if (a.s === 'stuck') { padlock(c, a.x, 505, .7, '#ffcb2e', INK); c.fillStyle = '#fff'; c.font = '20px "Lilita One",Impact,sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = INK; const q = 'JETZT!', yy = 440 + Math.sin(time * 12) * 5; c.strokeText(q, a.x, yy); c.fillText(q, a.x, yy); } }
  for (const s of boss.shots) { c.save(); c.translate(s.x, s.y); c.rotate(s.t * (s.back ? 16 : 4)); c.beginPath(); c.roundRect(-24, -30, 48, 60, 4); inkPath(c, s.back ? '#c9f7a8' : '#fff8e6', 3); c.fillStyle = '#c1272d'; c.font = '18px "Lilita One",Impact,sans-serif'; c.textAlign = 'center'; c.fillText('AGB', 0, -8); c.fillStyle = '#9a8f88'; for (let i = 0; i < 4; i++) c.fillRect(-16, i * 7, i === 3 ? 18 : 32, 3); c.restore(); }
}
function drawChase() {
  const x = chase.x, t = time, base = clamp(cam.y + VH * .55, -2000, 500), Y = v => base + v; if (x < cam.x - 420) return;
  for (let i = 0; i < 6; i++) tentacle(c, x - 120, Y(-330 + i * 120), x + 10, Y(-420 + i * 130), x + 60, Y(-300 + i * 110 + Math.sin(t * 5 + i) * 60), x + 95 + Math.sin(t * 6 + i * 2) * 34, Y(-350 + i * 125 + Math.cos(t * 5 + i) * 40), 40, 10, '#6e1a58', '#ff9ac4', t + i);
  c.beginPath(); c.moveTo(x - 1400, Y(-1200)); for (let i = 0; i <= 26; i++) c.lineTo(x - 70 + Math.sin(i * .9 + t * 6) * 22 - Math.abs(i - 13) * 4, Y(-1200 + i * 90)); c.lineTo(x - 1400, Y(1200)); c.closePath(); inkPath(c, '#3d0f3f', 6); drawKrake(c, x - 150, Y(-10), 1.15, t, 1, 0, .6 + Math.sin(t * 9) * .4);
}
function drawBubble(s) {
  const txt = s.txt, z = Math.max(1, .74 * VW / W); c.save(); c.translate(s.x, s.y - 100); c.scale(z, z); c.translate(-s.x, 100 - s.y); c.font = '700 19px Nunito,"Segoe UI",sans-serif'; const words = txt.split(' '), lines = ['']; for (const q of words) { const l = lines[lines.length - 1]; if (c.measureText(l + q).width > 270) lines.push(q + ' '); else lines[lines.length - 1] += q + ' '; }
  const bw = Math.max(...lines.map(l => c.measureText(l).width)) + 34, bh = lines.length * 25 + 22, x = clamp(s.x, s.x + (cam.x + 12 - s.x) / z + bw / 2, s.x + (cam.x + VW - 12 - s.x) / z - bw / 2), y = s.y - 122 - bh; c.beginPath(); c.roundRect(x - bw / 2, y, bw, bh, 16); c.moveTo(s.x - 12, y + bh - 1); c.lineTo(s.x, y + bh + 20); c.lineTo(s.x + 12, y + bh - 1); inkPath(c, '#fff', 3.4); c.fillStyle = '#fff'; c.fillRect(s.x - 10, y + bh - 5, 20, 6); c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; lines.forEach((l, i) => c.fillText(l.trim(), x, y + 24 + i * 25)); c.textBaseline = 'alphabetic'; const [, wer_, was_] = /^([^:.!?]{3,24}): (.+)$/s.exec(txt) || []; lesbar(c, x - bw / 2, y, bw, bh, wer_ && w.people.some(p => p.name === wer_) ? wer_ : s.titel || 'Hinweis', wer_ && w.people.some(p => p.name === wer_) ? was_ : txt); c.restore();
}
function drawPlay() {
  const T = S.T, t = time; M = w.L.mod || {}; LESBAR.length = 0; LESBAR.touch = touchDev; LESBAR.je = cv.width / W; c.setTransform(sc, 0, 0, sc, 0, 0); if (M.sky) { c.save(); M.sky(G_); c.restore(); } else drawBack(c, S, cam, VW, VH, t); if (boss?.k === 'krake') { c.save(); c.translate(-cam.x, -cam.y); drawBoss(); c.restore(); }
  c.save(); const k = shake ? shake * .7 : 0; c.translate(-cam.x + (Math.random() - .5) * k, -cam.y + (Math.random() - .5) * k);
  const vis = (x, m = 120) => x > cam.x - m && x < cam.x + VW + m;
  for (const f of w.fans) if (vis(f.x, 400)) { c.fillStyle = G2(c, f.y - f.top, f.y, 'rgba(255,255,255,0)', 'rgba(255,255,255,.4)'); c.fillRect(f.x, f.y - f.top, f.w, f.top); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = f.y - ((t * 330 + i * 71) % f.top), x = f.x + 14 + (i * 47) % (f.w - 28); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - 18, x, y - 38); c.stroke(); } }
  if (w.L.walk) drawPlatz(c); if (w.L.heim) drawNeuHeim(vis);
  if (w.goal < w.w && !w.L.heim && vis(w.goal, 300)) drawGoal(c, w.goal, w.goalY, t);
  if (!M.noGround) drawGround(c, w, S, cam, VW, t); if (M.back) { c.save(); M.back(G_, vis); c.restore(); }
  for (const b of w.blocks) if (!b.gone && b.x < cam.x + VW + 40 && b.x + b.w > cam.x - 40) b.k !== 'gate' && drawBlock(c, b, T);
  if (boss && boss.k !== 'krake') drawBossFront();
  for (const p of w.plats) if (p.rail) { if (vis(p.x + p.w / 2, 400)) drawRail(c, p); } else if (p.c !== undefined) { if (vis(p.x + p.w / 2, 200)) { const on = p.c === w.phase; c.globalAlpha = on ? 1 : .28; c.beginPath(); c.roundRect(p.x, p.y - 4, p.w, 26, 9); if (on) inkPath(c, p.c ? '#e05a12' : '#0076c0', 3.4); else { c.setLineDash([9, 7]); c.strokeStyle = p.c ? '#ff8a3a' : '#4ab8ff'; c.lineWidth = 5; c.stroke(); c.setLineDash([]); } c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(p.x + 10, p.y, p.w - 20, 4); c.globalAlpha = 1; } } else if (boss?.k === 'llm' && p.x > 1500) { /* Dach des Wohnwagens */ } else if (vis(p.x + p.w / 2, 200)) slab(c, p.x + (p.t > 0 && p.t < .55 ? Math.sin(t * 60) * 3 : 0), p.y, p.w, T, p.per ? Math.sin(t * 2) * .012 : 0);
  if (!w.dateien.length) { /* frei */ } else if (bubble && !bubble.id && !bubble.name) bubble = null; drawNeu(vis); drawTasks(vis);
  for (const s of w.signs) if (vis(s.x)) { c.beginPath(); c.roundRect(s.x - 5, s.y - 60, 10, 64, 3); inkPath(c, '#a5672f', 2.4); c.save(); c.translate(s.x, s.y - 76); c.rotate(-.05); c.beginPath(); c.roundRect(-32, -22, 64, 42, 6); inkPath(c, '#e0a052', 3); c.fillStyle = '#5a2c14'; c.font = '28px "Lilita One",Impact,sans-serif'; c.textAlign = 'center'; c.fillText('!', 0, 9); c.restore(); }
  for (const k of w.checks) if (vis(k.x)) drawCheck(c, k, t);
  for (const s of w.springs) if (vis(s.x)) drawSpring(c, s, T);
  for (const s of w.spikes) if (vis(s.x, 300)) drawSpikes(c, s, T);
  for (const g of w.cages) if (vis(g.x)) drawCage(c, g, t);
  for (const l of w.letters) if (!l.got && vis(l.x)) { c.save(); c.translate(l.x, l.y + Math.sin(t * 3) * 7); c.rotate(Math.sin(t * 2) * .16); c.drawImage(coinSprites[0], -60, -60, 120, 120); c.beginPath(); c.roundRect(-24, -27, 48, 54, 11); inkPath(c, '#ff4d94', 3.4); c.fillStyle = '#fff'; c.font = '42px "Lilita One",Impact,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 6; c.strokeStyle = INK; c.strokeText(l.ch, 0, 2); c.fillText(l.ch, 0, 2); c.textBaseline = 'alphabetic'; c.restore(); }
  for (const e of w.foes) if (!e.gone && vis(e.x)) ({ jet: drawJet, qualle: drawQualle, kopie: drawKopie }[e.k] || drawFoe)(c, e, t);
  if (boss) drawArms();
  if (!P.dead && !M.figur) { const g = w.top(P.x); if (g !== null && g >= P.y - 4 && !w.L.tall) { c.fillStyle = `rgba(20,5,30,${.32 * clamp(1 - (g - P.y) / 320, 0, 1)})`; c.beginPath(); c.ellipse(P.x, g + 2, 28, 6, 0, 0, 7); c.fill(); } if (w.L.walk) { c.fillStyle = 'rgba(20,40,10,.35)'; c.beginPath(); c.ellipse(P.x, P.y + 1, 28, 8, 0, 0, 7); c.fill(); } }
  if (M.figur) { if (!G_.blink()) { c.save(); M.figur(G_); c.restore(); } } else if (!(P.inv > 0 && P.inv < 50 && !P.won && P.t > .1 && Math.sin(t * 38) > .35 && !P.dead)) { if (w.L.skate) drawSkateboard(c, P.x, P.y + (P.trick > 0 ? -8 : 0), P.trick > 0 ? P.trick * 15 : P.ground ? 0 : -.12); if (w.L.fly) drawPlane(c, P.x, P.y, P.lean || 0, t); } if (!M.figur && !G_.blink()) if (w.L.swim) drawTaucher(); else daveAt(P.x - (w.L.fly ? 12 : 0), P.y - (w.L.skate ? 11 + (P.trick > 0 ? 14 : 0) : w.L.fly ? 6 : 0), w.L.fly ? .8 : .92, { st: P.st, t, ph: P.ph, k: clamp(P.k, 0, 1), dir: P.dir, sx: P.sx, sy: P.sy, sway: P.sway * P.dir });
  drawTasksFront(vis); drawNeuVorn(vis); if (M.front) { c.save(); M.front(G_, vis); c.restore(); }
  if (P.hitT < .16 && !P.dead && !w.L.fly && !w.L.swim && !M.figur) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 7 * (1 - P.hitT / .16); c.lineCap = 'round'; c.beginPath(); c.arc(P.x + P.dir * 28, P.y - 44, 52, P.dir > 0 ? -.8 : Math.PI - .8, P.dir > 0 ? .8 : Math.PI + .8); c.stroke(); }
  if (w.L.dark) { // nur Dave leuchtet, gesicherte Fahnen bleiben hell
    const y = P.y - 50, r = 430 + Math.sin(t * 3) * 10, g = c.createRadialGradient(P.x, y, 120, P.x, y, r); g.addColorStop(0, 'rgba(10,5,26,0)'); g.addColorStop(1, 'rgba(10,5,26,.9)'); c.fillStyle = g; c.fillRect(cam.x - 50, cam.y - 50, VW + 100, VH + 100);
    for (const e of w.foes) if (!e.gone && !e.dead && Math.hypot(e.x - P.x, e.y - P.y) > 260 && vis(e.x)) eyes(c, e.x, e.y - 32, 5, e.dir || 1, '#ffe682');
    for (const s of w.spikes) if (vis(s.x, 300)) { c.globalAlpha = .45 + Math.sin(t * 5) * .15; c.strokeStyle = '#ff4d6a'; c.lineWidth = 4; c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x + s.w, s.y); c.stroke(); c.globalAlpha = 1; }
  }
  for (const q of w.coins) if (!q.got && vis(q.x, 40)) { const y = q.y + Math.sin(t * 4 + q.x * .02) * 5, f = Math.abs(Math.cos(t * 2.4 + q.x * .012)) * .35 + .65; c.drawImage(coinSprites[q.b], q.x - 30 * f, y - 30, 60 * f, 60); }
  if (chase) drawChase();
  for (const p of parts) { c.globalAlpha = 1 - p.t / p.l; c.fillStyle = p.c; c.beginPath(); c.arc(p.x, p.y, p.r * (1 - p.t / p.l * .5), 0, 7); c.fill(); } c.globalAlpha = 1;
  if (!w.L.walk && !M.noGoo) drawGoo(c, T, cam, VW, VH, t, w.flood ? Math.min(w.flood.y, 2000) : 735);
  for (const q of words) { const z = Math.min(1, q.t * 9) * (1 + Math.max(0, .15 - q.t) * 3); c.save(); c.translate(q.x, q.y - q.t * 60); c.rotate(q.a); c.scale(z, z); c.globalAlpha = clamp((.9 - q.t) * 4, 0, 1); c.font = '34px "Lilita One",Impact,sans-serif'; c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = 9; c.strokeStyle = INK; c.strokeText(q.s, 0, 0); c.fillStyle = q.col; c.fillText(q.s, 0, 0); c.restore(); }
  if (bubble && !P.dead) drawBubble(bubble); c.restore(); if (!w.L.walk && !w.L.swim && !M.noFront) drawFront(c, S, cam, VW, VH); if (M.hud) { c.save(); M.hud(G_); c.restore(); }
  if (P.dead > .75) { c.fillStyle = `rgba(29,16,38,${(P.dead - .75) * 4})`; c.fillRect(0, 0, VW, VH); }
}
let freiH = 200, freiT = 0, freiAb = 0; // Platz unter dem Menü im Hochformat
function drawTitle() {
  if (mode !== 'dress') { // Startseite: Neonportal, davor beide Figuren
    const t = time, wide = W > H * 1.05, r = wide ? Math.min(VH * .29, VW * .15) : Math.min(VW * .2, VH * .12), cx = wide ? VW * .74 : VW * .5, cy = wide ? VH * .4 : VH * .8; c.setTransform(sc, 0, 0, sc, 0, 0); titelbild(c, VW, VH, t, cx, cy, r); if (mode === 'title') {
      const z = wide ? Math.min(3.1, VH / 250) : Math.min(1.5, VH / 620), y = VH - (wide ? VH * .07 : 14), other = wer === 'dave' ? 'maria' : 'dave'; other !== neben.k && (neben = { k: other, d: (() => { const m = wer; wer = other; const d = cleanDave(store.get(figKey())); wer = m; return d; })() });
      if (freiT !== W * 1e4 + H || t - freiAb > 1) { freiT = W * 1e4 + H; freiAb = t; const e = document.querySelector('.title .recht'); freiH = (H - e.getBoundingClientRect().bottom) * VH / H - 12; }
      Film.zeichne(c, { VW, VH, t, cx, cy, r, breit: wide, frei: freiH, ruhig: calm, figuren: [dave, neben.d], plaetze: [[cx - r * (wide ? .75 : 1.2), y, z * 1.06, 1], [cx + r * (wide ? .85 : 1.3), y, z * .9, -1]] });
    } return;
  }
  const s = scene('camp'), t = time, wide = W > H * 1.05; c.setTransform(sc, 0, 0, sc, 0, 0); const cm = { x: 300 + t * 12, y: 800 - VH }; drawBack(c, s, cm, VW, VH, t);
  const gy = VH - (wide ? 110 : 74), dress = mode === 'dress', x = wide ? VW * (dress ? .26 : .74) : VW * .5, y = dress && !wide ? VH * .4 : gy;
  if (!dress) { const kx = wide ? VW * .9 : VW * .8, ky = gy - (wide ? 130 : 40) + Math.sin(t) * 12, ks = wide ? 1.15 : .8; for (let i = 0; i < 3; i++) tentacle(c, kx - 60 + i * 60, ky + 60, kx - 170 + i * 110, ky - 40, kx - 260 + i * 230, ky - 60, kx - 230 + i * 210 + Math.sin(t * 1.5 + i) * 30, ky - 260 - i % 2 * 60 + Math.cos(t * 1.3 + i) * 30, 34, 9, '#8f2468', '#ffb3cf', t + i); drawKrake(c, kx, ky, ks, t, -1, 0, .3); }
  if (!titleWorld) { titleWorld = { i: 5, segs: [{ x0: -200, x1: 6000, p: [[-200, 40], [500, 0], [1100, 26], [6000, 0]] }] }; buildGround(titleWorld, s.T); }
  c.save(); c.translate(0, y); drawGround(c, titleWorld, s, { x: 0, y: -400 }, VW, t); const gx = groundAt(titleWorld.segs[0], x), z = wide ? Math.min(3.6, VH / 215) : dress ? VH * .4 / 175 : Math.min(3, VH / 330);
  c.fillStyle = 'rgba(20,5,30,.3)'; c.beginPath(); c.ellipse(x, gx + 4, 34 * z, 7 * z, 0, 0, 7); c.fill();
  const p = dress ? pose : 'idle'; daveAt(x, gx - (p === 'glide' ? 40 : 0), z, { st: p, t, ph: t * 13, k: p === 'punch' ? (t * 1.6) % 1 : 0, dir: 1, sway: p === 'run' ? 4 : Math.sin(t * 2) }); c.restore();
  if (!dress) drawFront(c, s, cm, VW, VH);
}

// ---------- Oberfläche ----------
function hudQ() { const q = w.L.quest || (boss?.k === 'llm' ? llmQuest : null); $('quest').textContent = q && P ? q(w, st, P) : ''; }
function hudBits() { $('bits').textContent = st.bits; }
function hud() { document.body.dataset.touch = touchDev ? 1 : 0; if (!st || !w) return; hudBits(); $('hearts').innerHTML = [...Array(P.max).keys()].map(i => `<svg viewBox="0 0 24 22" class="${i < P.hp ? '' : 'off'}"><path d="M12 21C3 14 1 10 1 6.5A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 11 1.5C23 10 21 14 12 21Z"/></svg>`).join(''); $('hearts').setAttribute('aria-label', P.hp + ' von ' + P.max + ' Leben'); $('sds').innerHTML = w.letters.map((l, i) => `<b class="${st.sds[i] ? 'on' : ''}">${l.ch}</b>`).join(''); $('peng').textContent = st.maxC ? `${st.cages}/${st.maxC} Pinguine` : ''; $('bossbar').hidden = !boss; if (boss) $('bosshp').style.width = boss.hp / boss.max * 100 + '%'; hudQ(); }
function setMode(m) { mode = m; document.body.dataset.mode = m; document.body.classList.toggle('rennen', !!w?.L.mod?.rennen); document.body.classList.toggle('puzzle', !!w?.L.mod?.puzzle); document.body.classList.toggle('zaun', !!w?.L.mod?.zaun); document.body.classList.toggle('flipper', !!w?.L.mod?.flipper); if (m !== 'play') { fingers.clear(); joyAus(); padSync(); for (const k in keys) keys[k] = 0; for (const k in tipp) delete tipp[k]; } for (const s of document.querySelectorAll('.screen')) s.hidden = s.dataset.for !== m; const lied = { title: 'titel', daten: 'titel', map: 'karte', high: 'karte', partner: 'karte', wissen: 'karte', battle: 'karte', bende: 'karte' }[m]; if (lied && Snd.track !== lied) Snd.play(lied); if (m === 'title') titleUI(); if (m === 'map') levelList(); if (m === 'high') { if (!$('hname').value) $('hname').value = dave.name; $('hmsg').textContent = ''; highUI(); } if (m === 'partner') partnerUI(); if (m === 'wissen') Heft.zeig(save.wissen); if (m === 'battle') battleUI(); if (m === 'bende') bendeUI(); if (m === 'pause') pauseUI(); document.body.classList.toggle('duell', Duell.an); if (m === 'daten') for (const e of document.querySelectorAll('[data-ort]')) e.hidden = (e.dataset.ort === 'claude') !== !!window.claude?.use; if (m === 'pause') $('hilfe').textContent = (w.L.mod?.hilfe?.(touchDev) || (touchDev ? 'Links den Daumen auflegen und ziehen: seitlich laufen, hoch springen, runter ducken oder abtauchen. In der Luft nochmal hoch: Fallschirm. In der Luft runter: stampfen. Rechts: schlagen und springen.' : HILFE)) + (touchDev ? ' Hinweise mit Lupe kannst du antippen: Dann hält das Spiel an und zeigt sie groß.' : ' Hinweise kannst du anklicken, dann hält das Spiel an.'); if (m === 'play') { document.activeElement?.blur?.(); pressJ = pressH = pressD = 0; prev.jump = true; } else if (m !== 'dress') document.querySelector(`.screen[data-for=${m}] .main`)?.focus({ preventScroll: true }); }
function resume() { setMode('play'); if (!P.won) Snd.track = w.L.song; }
function mute() { Snd.init(); const on = Snd.toggle(); document.querySelectorAll('.mute').forEach(b => { b.textContent = on ? 'Ton aus' : 'Ton an'; b.setAttribute('aria-pressed', !on); }); }
const medalCount = b => b ? Object.values(b.ch).filter(Boolean).length : 0, nextLevel = () => { let i = 0; while (i < LEVELS.length - 1 && (save.best[LEVELS[i].id] || save.skip[LEVELS[i].id]) && isOpen(i + 1)) i++; return save.best[LEVELS[i].id] ? 0 : i; };
function titleUI() { $('go').textContent = Object.keys(save.best).length ? 'Weiterspielen' : 'Spielen'; neben = {}; for (const b of document.querySelectorAll('.wer button')) { const k = b.dataset.w; b.setAttribute('aria-pressed', k === wer); const q = b.querySelector('canvas').getContext('2d'), m = wer; wer = k; const d = cleanDave(store.get(figKey())); wer = m; b.querySelector('span').textContent = d.name; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, 150, 150); q.translate(68, 232); q.scale(1.95, 1.95); drawDave(q, d, { st: 'idle', t: 1, dir: 1, sway: 0 }); } }
const alleP = () => LEVELS.reduce((s, l) => s + punkte(l.id), 0), punkte = id => { const b = save.best[id]; return !b ? 0 : Number.isFinite(b.p) ? clamp(b.p, 0, 6000) : medalCount(b) * 200; }, sterne = () => LEVELS.reduce((s, l) => s + medalCount(save.best[l.id]), 0), zahl = n => n.toLocaleString('de-DE');
function highUI() {
  const p = alleP(), L = Hoch.liste(); $('hp').textContent = zahl(p); $('hs').textContent = `${sterne()} von ${LEVELS.length * 5} Sternen, ${Object.keys(save.partners).length} von ${Object.keys(PARTNER).length} Partnern`; $('hform').hidden = !p; $('hleer').hidden = !!p; $('hhin').hidden = !!(Hoch.gemeinsam && Hoch.frisch); $('hurk').hidden = !p;
  $('hnote').textContent = Hoch.gemeinsam && Hoch.frisch ? 'Ein Spitzname reicht. Deinen Eintrag sehen alle, die dieses Spiel öffnen dürfen.' : 'Ein Spitzname reicht. Dein Eintrag bleibt nur in diesem Browser.';
  $('hl').replaceChildren(...L.filter((e, i) => i < 10 || e.doc === '' || e.doc === Hoch.uid).map(e => { const li = document.createElement('li'), a = document.createElement('b'), n = document.createElement('span'), q = document.createElement('i'); a.textContent = L.indexOf(e) + 1 + '.'; n.textContent = e.n; q.textContent = zahl(e.p); const cv2 = document.createElement('canvas'), g = cv2.getContext('2d'), fig = e.f ? { ...FIGUREN.dave, ...e.f, name: '' } : FIGUREN.dave, o = OUTFIT[fig.print]; cv2.width = 144; cv2.height = 168; const k = 168 / (39 + 73 * fig.head); g.translate(68, 168 + (30 * fig.legs - 3) * k); g.scale(k, k); drawDave(g, { ...fig, extra: fig.extra === 'laptop' ? 'ohne' : fig.extra }, { st: 'idle', t: 1, dir: 1, sway: 0 }); if (o) { const im = document.createElement('img'); im.src = o.src; im.alt = 'Outfit: ' + o.n; n.append(im); } li.append(a, cv2, n, q); if (e.doc === '' || e.doc === Hoch.uid || Hoch.owner) { const x = document.createElement('button'); x.textContent = '✕'; x.setAttribute('aria-label', `Eintrag ${e.n} entfernen`); x.onclick = ev => { if (ev.detail > 1) return; if (x.dataset.ja) Hoch.weg(e); else { x.dataset.ja = 1; x.textContent = 'Weg?'; } }; li.append(x); } return li; }));
  $('hkein').hidden = !!L.length;
}
$('hform').onsubmit = async e => { e.preventDefault(); const n = $('hname').value.trim(); if (!n) { $('hmsg').textContent = 'Bitte gib einen Namen ein.'; $('hname').focus(); return; } $('hmsg').textContent = 'Wird eingetragen …'; const ok = await Hoch.eintragen(n, alleP(), sterne(), dave); $('hmsg').textContent = ok === null ? 'Das hat nicht geklappt. Prüf bitte den Namen.' : ok === 'voll' ? `Die Liste ist voll, ${n}. Für einen Platz brauchst du mehr Punkte.` : ok ? `Eingetragen, ${n}! Dein bestes Ergebnis zählt.` : `Eingetragen, ${n}! Der Eintrag liegt in diesem Browser.`; Snd.fx('win'); highUI(); };
$('hneu').onclick = e => { const b = $('hneu'); if (e.detail > 1) return; if (!b.dataset.ja) { b.dataset.ja = 1; b.textContent = 'Wirklich? Fortschritt und Figuren werden gelöscht'; setTimeout(() => { delete b.dataset.ja; b.textContent = 'Neues Spiel für die nächste Person'; }, 4000); return; } delete b.dataset.ja; b.textContent = 'Neues Spiel für die nächste Person'; save = cleanSave({ all: false }); store.set('dave.stand2', save); for (const k of ['dave.figur2', 'dave.figurM']) store.set(k, null); waehle('dave'); w = st = null; $('hname').value = ''; $('hmsg').textContent = ''; setMode('title'); };
function partnerUI() { const n = Object.keys(save.partners).length, g = Object.keys(PARTNER).length; $('pn').textContent = `${n} von ${g} im Team`; $('pl').innerHTML = Object.entries(PARTNER).map(([k, p]) => save.partners[k] ? `<li class="ok"><img src="img/partner/${k}.png" alt="${p.n.replace('&', '&amp;')}">${p.x ? `<span>${p.x.replace('&', '&amp;')}</span>` : ''}</li>` : `<li><b>?</b><span>${p.n.replace('&', '&amp;')}<br>Karte in ${lvName(LEVELS.find(l => l.id === p.lv))}</span></li>`).join(''); }
document.querySelectorAll('.wer').forEach(q => q.onclick = e => { const b = e.target.closest('button'); if (b) waehle(b.dataset.w); });
function levelList() {
  const n = LEVELS.reduce((s, l) => s + medalCount(save.best[l.id]), 0); $('stars').textContent = `${n} von ${LEVELS.length * 5} Sternen`; $('all').hidden = LEVELS.every((l, i) => isOpen(i));
  $('levels').innerHTML = LEVELS.map((l, i) => { const o = isOpen(i), k = medalCount(save.best[l.id]), T = THEMES[l.theme]; return `<button data-l="${i}" ${o ? '' : 'disabled'} ><span class="bild" style="background:linear-gradient(${T.sky.join(',')})"><img src="img/level/${l.id}.webp" alt="" width="560" height="315" loading="lazy" decoding="async">${o ? '' : '<svg viewBox="0 0 24 24" class="zu"><path d="M6 10V8a6 6 0 0 1 12 0v2h1.500v11h-15V10zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>'}</span><span class="cap"><b>${lvKurz(l).replace('Überredungs', 'Überredungs&shy;')}</b><span>${o ? l.kind : 'Noch gesperrt'}</span><i aria-label="${k} von 5 Sternen">${[0, 1, 2, 3, 4].map(q => `<svg viewBox="0 0 24 24" class="${q < k ? 'on' : ''}"><path d="M12 1.8l3.2 6.7 7.3 1-5.3 5.1 1.3 7.3L12 18.4l-6.5 3.500 1.300-7.300L1.500 9.500l7.300-1z"/></svg>`).join('')}</i></span></button>`; }).join('');
}
const mmss = t => (t / 60 | 0) + ':' + String(t % 60 | 0).padStart(2, '0');
function finish() {
  if (Duell.an) return Duell.rundeEnde(true);
  const i = st.i, id = w.L.id, B = w.L.boss, letters = Object.keys(st.sds).length, last = i === LEVELS.length - 1, zeit = `Unter ${mmss(w.L.par)} (${mmss(st.t)})`; let L;
  if (w.L.stars) L = w.L.stars(st); else if (B) L = [['Krake besiegt', true], ['Zwei AGB zurückgeschlagen', (st.agb || 0) >= 2], ['Ohne Absturz', !st.deaths], ['Höchstens 1 Treffer kassiert', st.hits <= 1]];
  else L = [[w.L.heim ? 'Alle ins Tierheim gebracht' : ZIEL[w.L.id] || 'Eigenen Server erreicht', true], [`80 % der Datenbits (${Math.floor((st.own || 0) / st.max * 100)} %)`, (st.own || 0) >= st.max * .8], [`Buchstaben S, D, S (${letters}/3)`, letters === 3], w.L.star ? [w.L.star[0], w.L.star[1](st)] : [`Alle Pinguine (${st.cages}/${st.maxC})`, st.cages === st.maxC]];
  L.push([zeit, st.t < w.L.par]); const old = save.best[id]?.ch || {}, m = {}; ['ziel', 'bits', 'sds', 'peng', 'zeit'].forEach((k, q) => m[k] = L[q][1] || !!old[k]); const T0 = st.t < w.L.par * 1.5 ? Math.min(500, (w.L.par * 1.5 - st.t) * 6) : 0, pts = Math.max(100, Math.round(L.filter(q => q[1]).length * 200 + (st.own || 0) * 10 + letters * 150 + st.cages * 150 + (st.extra || 0) + T0 - st.hits * 25 - st.deaths * 50)), altP = punkte(id); $('rp').textContent = `${zahl(pts)} Punkte` + (altP && pts > altP ? ', neuer Rekord!' : ''); const altT = save.best[id]?.t; save.best[id] = { ch: m, p: Math.max(pts, altP), t: Number.isFinite(altT) ? Math.min(altT, st.t) : st.t }; delete save.skip[id]; $('wissen3').hidden = !st.neu; $('wissen3').textContent = `Wissensheft (+${st.neu})`; store.set('dave.stand2', save);
  $('rt').textContent = `Level ${lvNr(w.L)}: ` + (B === 'krake' ? 'Daten befreit!' : B === 'llm' ? 'Monster eingesperrt!' : B === 'fax' ? 'Faxmonster erledigt!' : id === 'suche' ? 'Wohnwagen gefunden!' : w.L.name + ' geschafft!'); $('rw').textContent = T_(w.L.won); $('rl').innerHTML = L.map(([txt, v]) => `<li class="${v ? 'ok' : ''}"><svg viewBox="0 0 24 24"><path d="M12 1.8l3.2 6.7 7.3 1-5.3 5.1 1.3 7.3L12 18.4l-6.5 3.5 1.3-7.3L1.500 9.500l7.300-1z"/></svg><span>${txt}</span></li>`).join('');
  $('next').textContent = last ? 'Zur Highscoreliste' : 'Nächstes Level'; setMode('result');
}
function wardrobe() {
  const groups = [...new Set(DAVE_OPTIONS.map(q => q.g))];
  const kopf = `<h3>Logo-Outfits</h3><div class="logos" role="group" aria-label="Logo-Outfits">${Object.entries(OUTFIT).map(([k, o]) => `<button data-out="${k}" aria-pressed="${dave.print === k}"><img src="${o.src}" alt="${o.n.replace('&', '&amp;')}"></button>`).join('')}</div>`;
  $('opts').innerHTML = `<div class="acts pre">${Object.entries(DAVE_PRESETS).filter(([, v]) => !v[2] || v[2] === wer).map(([k, v]) => `<button data-p="${k}">${v[0]}</button>`).join('')}${oldFig && wer === 'dave' ? '<button data-p="alt">Meine alte Figur</button>' : ''}</div><label class="row" for="o-name"><span>Name</span><input id="o-name" maxlength="12"></label><label class="row" for="o-logo"><span>Eigener Text (Aufdruck)</span><input id="o-logo" maxlength="4"></label>${kopf}` + groups.map(g => `<h3>${g}</h3>` + DAVE_OPTIONS.filter(q => q.g === g).map(q => q.r ? `<label class="row" for="o-${q.k}"><span>${q.l}</span><input type="range" id="o-${q.k}" min="${q.r[0]}" max="${q.r[1]}" step=".05" value="${dave[q.k]}"></label>`
    : `<fieldset><legend>${q.l}</legend>${q.o ? Object.entries(q.o).filter(([v]) => q.k !== 'print' || !PARTNER[v]).map(([v, l]) => `<button class="chip" data-k="${q.k}" data-v="${v}" aria-pressed="${dave[q.k] === v}">${l}</button>`).join('') : q.c.map(v => `<button class="sw" data-k="${q.k}" data-v="${v}" style="background:${v}" aria-pressed="${dave[q.k] === v}" aria-label="${q.l} ${v}"></button>`).join('') + `<label class="sw own" title="Eigene Farbe"><input type="color" id="o-${q.k}" value="${dave[q.k]}" aria-label="${q.l}: eigene Farbe"></label>`}</fieldset>`).join('')).join('');
  $('o-name').value = dave.name; $('o-logo').value = dave.logo;
}
const keep = () => store.set(figKey(), dave);
$('opts').addEventListener('click', e => { const pre = e.target.closest('button[data-p]'); if (pre) { const k = pre.dataset.p; dave = cleanDave({ ...FIGUREN[wer], ...(k === 'alt' ? { ...DAVE_PRESETS.neunziger[1], ...oldFig } : DAVE_PRESETS[k][1]), name: k === 'alt' ? oldFig.name : dave.name, logo: k === 'alt' ? oldFig.logo : dave.logo }); keep(); wardrobe(); return; } const o = e.target.closest('button[data-out]'); if (o) { const k = o.dataset.out; Object.assign(dave, { print: k, top: 'shirt', pattern: 'uni', jacket: OUTFIT[k].c }); keep(); const y = $('opts').scrollTop; wardrobe(); $('opts').scrollTop = y; $('opts').querySelector(`[data-out=${k}]`).focus({ preventScroll: true }); return; } const b = e.target.closest('button[data-k]'); if (!b) return; if (b.dataset.k === 'print') for (const q of $('opts').querySelectorAll('[data-out]')) q.setAttribute('aria-pressed', q.dataset.out === b.dataset.v); dave[b.dataset.k] = b.dataset.v; for (const o of $('opts').querySelectorAll(`button[data-k=${b.dataset.k}]`)) o.setAttribute('aria-pressed', o === b); keep(); });
$('opts').addEventListener('input', e => { const k = e.target.id.slice(2); if (k === 'name') dave.name = e.target.value.trim() || FIGUREN[wer].name; else if (k === 'logo') { dave.logo = e.target.value; dave.print = 'text'; for (const o of $('opts').querySelectorAll('[data-out]')) o.setAttribute('aria-pressed', false); for (const o of $('opts').querySelectorAll('button[data-k=print]')) o.setAttribute('aria-pressed', o.dataset.v === 'text'); } else { dave[k] = e.target.type === 'range' ? +e.target.value : e.target.value; if (e.target.type === 'color') for (const o of $('opts').querySelectorAll(`button[data-k=${k}]`)) o.setAttribute('aria-pressed', o.dataset.v === dave[k]); } keep(); });
$('poses').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; pose = b.dataset.p; for (const o of $('poses').children) o.setAttribute('aria-pressed', o === b); });
$('rand').onclick = () => { for (const q of DAVE_OPTIONS) { const L = q.o ? Object.keys(q.o) : q.c; dave[q.k] = L ? L[Math.random() * L.length | 0] : +(q.r[0] + Math.random() * (q.r[1] - q.r[0])).toFixed(2); } keep(); wardrobe(); };
$('reset').onclick = () => { dave = { ...FIGUREN[wer] }; keep(); wardrobe(); };
$('done').onclick = () => setMode(back);
const dress = from => { back = from; wardrobe(); setMode('dress'); };
document.addEventListener('click', () => Snd.init(), true);
$('go').onclick = () => start(nextLevel()); $('map').onclick = $('map2').onclick = () => setMode('map'); $('mapback').onclick = () => setMode('title'); $('all').onclick = () => { save.all = true; store.set('dave.stand2', save); levelList(); };
$('levels').onclick = e => { const b = e.target.closest('button'); if (b) start(+b.dataset.l); };
$('custom').onclick = () => dress('title'); $('custom2').onclick = () => dress('pause'); $('custom3').onclick = () => dress('result');
$('cont').onclick = resume; $('lzu').onclick = gelesen; $('again').onclick = $('again2').onclick = () => start(st.i); $('home').onclick = $('home2').onclick = () => { Duell.raus(); setMode('title'); }; $('next').onclick = () => st.i === LEVELS.length - 1 ? setMode('high') : start(st.i + 1); $('high').onclick = $('high2').onclick = () => setMode('high'); $('partner').onclick = $('partner2').onclick = () => setMode('partner'); $('daten').onclick = () => setMode('daten'); $('hback').onclick = $('pback').onclick = $('dback').onclick = () => setMode('title'); $('pauseb').onclick = () => setMode('pause');
document.querySelectorAll('.mute').forEach(b => b.onclick = mute);

// ---------- Leichter Modus, Wissensheft, Battle, Urkunde ----------
function leichtUI() { for (const b of document.querySelectorAll('.leicht')) { b.textContent = 'Leichter Modus: ' + (leicht ? 'an' : 'aus'); b.setAttribute('aria-pressed', leicht); } }
document.querySelectorAll('.leicht').forEach(b => b.onclick = () => { leicht = !leicht; store.set('dave.leicht', leicht); leichtUI(); if (w && P && mode === 'pause') { P.max += leicht ? 2 : -2; P.hp = leicht ? P.hp + 2 : Math.max(1, Math.min(P.hp, P.max)); hud(); } }); leichtUI();
const HILFE = $('hilfe').textContent; // Steuerung mit Tastatur, eigene Welten bringen über mod.hilfe ihren eigenen Text mit
function pauseUI() { $('plv').textContent = lvName(w.L); $('letzt').hidden = !hinweis; $('letzt').textContent = 'Letzter Hinweis: ' + hinweis; for (const k of ['again', 'custom2']) $(k).hidden = Duell.an; $('leicht2').hidden = Duell.an; $('skip').hidden = Duell.an || (fehl[w.L.id] || 0) < 3 || st.i === LEVELS.length - 1; $('home').textContent = Duell.an ? 'Battle abbrechen' : 'Zum Menü'; }
$('skip').onclick = () => { save.skip[w.L.id] = 1; store.set('dave.stand2', save); start(st.i + 1); };
const meldung = (id, s) => { $(id).textContent = s; }, urkundeFertig = (id, ok) => meldung(id, ok ? 'Die Urkunde wurde als PDF heruntergeladen.' : 'Der Download hat hier nicht geklappt. Öffne das Spiel über den normalen Link in einem aktuellen Browser.');
function battleUI() { $('bleer').hidden = !!Duell.tafel($('bl')); $('bweg').hidden = !Duell.liste().length; $('bname').placeholder = Duell.gast(); titleUI(); }
$('battle').onclick = () => setMode('battle'); $('bback').onclick = () => setMode('title');
$('bform').onsubmit = e => { e.preventDefault(); Snd.init(); Duell.los($('bname').value); };
$('bweg').onclick = e => { const b = $('bweg'); if (e.detail > 1) return; if (!b.dataset.ja) { b.dataset.ja = 1; b.textContent = 'Wirklich alle löschen?'; setTimeout(() => { delete b.dataset.ja; b.textContent = 'Bestenliste leeren'; }, 4000); return; } delete b.dataset.ja; b.textContent = 'Bestenliste leeren'; Duell.lok = []; Duell.merk(); battleUI(); };
$('zweiter').onclick = () => Duell.runde();
function bendeUI() {
  const L = Duell.letzte; $('et').textContent = L.platz === 1 && L.p > 0 ? 'Neue Nummer eins!' : `Platz ${L.platz}, ${L.n}!`; $('ep').textContent = zahl(L.p) + ' Punkte'; $('emsg').textContent = '';
  $('er').replaceChildren(...L.runden.map(r => { const li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('i'); a.textContent = lvName(LEVELS.find(l => l.id === r.id)) + (r.geschafft ? ' geschafft' : ''); b.textContent = zahl(r.p); li.append(a, b); return li; }));
  $('ew').textContent = Duell.besser ? '' : `${L.n} hat schon ein besseres Ergebnis in der Liste. Es bleibt stehen.`; Duell.tafel($('el'), L.n); if (L.platz === 1 && L.p > 0) Snd.fx('win');
}
$('erev').onclick = () => Duell.los(Duell.letzte.n); $('eneu').onclick = () => { $('bname').value = ''; setMode('battle'); }; $('ehome').onclick = () => setMode('title');
$('eurk').onclick = async () => { const L = Duell.letzte; urkundeFertig('emsg', await Urkunde.laden({ name: L.n, dave, titel: 'Konferenz-Battle', punkte: L.p, unter: `Platz ${L.platz} von ${L.von} auf der Bestenliste dieses Geräts`, kopf: ['Ergebnis', '', 'Zeit', 'Punkte'], zeilen: L.runden.map(r => ({ n: lvKurz(LEVELS.find(l => l.id === r.id)), sterne: -1, werte: [r.geschafft ? 'geschafft' : 'Zeit um', '', zeitDe(r.t), zahl(r.p)] })), fuss: FUSS })); };
const FUSS = ['Vom Spiel automatisch erstellt. Das Ergebnis ist nur in diesem Browser gespeichert,', 'nicht bei FINSOZ. Diese Urkunde ist dein Nachweis zum Vorzeigen oder Einreichen.'];
$('hurk').onclick = async () => {
  const n = LEVELS.filter(l => save.best[l.id]).length, name = $('hname').value.trim() || dave.name;
  urkundeFertig('hmsg', await Urkunde.laden({ name, dave, titel: 'Zeugnis über alle Level', punkte: alleP(), unter: `${n} von ${LEVELS.length} Leveln geschafft, ${sterne()} von ${LEVELS.length * 5} Sternen, ${Object.keys(save.partners).length} von ${Object.keys(PARTNER).length} Partnern`, kopf: ['Sterne', 'Punkte', 'Bestzeit', 'Note'],
    zeilen: LEVELS.map(l => { const b = save.best[l.id], m = medalCount(b); return b ? { n: lvKurz(l), sterne: m, werte: [zahl(punkte(l.id)), zeitDe(b.t), Urkunde.NOTEN[m]] } : { n: lvKurz(l), fehlt: 1 }; }), fuss: FUSS }));
};
$('build').textContent = `Build ${BUILD.nr} · ${BUILD.zeit.replace(' ', ', ')} Uhr · ${window.claude?.use ? 'Claude-Fassung' : 'Web-Fassung'}`;
$('wissen').onclick = $('wissen2').onclick = $('wissen3').onclick = () => setMode('wissen'); $('wback').onclick = () => setMode('title');

// ---------- Schleife ----------
let last = 0, acc = 0, slow = 0, seen = 0; const on_ = () => keys.l || keys.r || pad.l || pad.r;
function sim() { if (st.ruhe) { if (inp.x || inp.jump || inp.hit || inp.down || (w.L.mod?.flipper && 'lrj'.split('').some(G_.halt))) { st.ruhe = 0; if (st.still) { st.still = 0; $('toast').classList.remove('on'); } else toast(Duell.an ? Duell.HINWEIS[w.L.id] : st.intro, 3600); } else { pressJ = pressH = pressD = 0; return; } } if (stop > 0) { stop -= DT; return; } stepPlayer(DT); stepWorld(DT); }
function frame(now) {
  requestAnimationFrame(frame); const roh = (now - last) / 1000 || 0, dt = Math.min(.05, roh); last = now; if (window.__manual) return;
  if (roh > 0 && roh < .4) { slow += roh; if (++seen === 90) { if (slow / seen > .0215 && quality > .75) { quality = Math.max(.75, Math.min(quality, devicePixelRatio || 1) - .35); resize(); } slow = seen = 0; } } // zu langsam: Auflösung senken
  if (!['pause', 'result', 'lesen'].includes(mode)) time += dt;
  if (mode === 'play') { readInput(); if (inp.x || inp.jump || inp.hit || inp.down || on_()) ruheAb = now; acc += dt * (einfach() ? .85 : 1); while (acc >= DT && mode === 'play') { sim(); acc -= DT; } if (mode === 'play') Duell.takt(dt); }
  if (Duell.stand && mode !== 'battle' && now - ruheAb > (mode === 'bende' ? Duell.RUHE_ENDE : Duell.RUHE) * 1000) { Duell.raus(); $('bname').value = ''; setMode('battle'); } // Stand-Version: niemand da, bereit für die nächste Person
  render();
}
function render() { if (['title', 'dress', 'map', 'high', 'partner', 'daten', 'wissen', 'battle', 'bende'].includes(mode)) drawTitle(); else if (w) drawPlay(); }
addEventListener('resize', () => { resize(); render(); });
window.DaveGame = { G: G_, get save() { return save; }, ids: LEVELS.map(l => l.id),  get s() { return { mode, P, w, st, boss, chase, cam, VW, VH }; }, start, render, tick(n = 1) { for (let i = 0; i < n && mode === 'play'; i++) { readInput(); time += DT; sim(); } }, keys, setMode };
function boot(d) {
  resize(); makeCoins(); if (d?.dave) dave = cleanDave(d.dave); Hoch.melden = () => { if (mode === 'high') highUI(); }; Hoch.figur = f => { const { name, ...d } = cleanDave(f); return d; }; Hoch.start(); Duell.spiel = window.DaveGame; setMode(Duell.stand ? 'battle' : 'title'); requestAnimationFrame(frame);
  const q = typeof d?.lv === 'string' ? LEVELS.findIndex(l => l.id === d.lv) : -1; if (q >= 0) { start(q, d.cp); setMode('pause'); }
}
document.fonts?.load?.('20px "Lilita One"').catch(() => {}).then(() => { coinSprites.length = 0; makeCoins(); });
window.claude?.hot?.snapshot(() => ({ dave, lv: ['play', 'pause'].includes(mode) ? LEVELS[st.i].id : -1, cp: cp ? cp.i + 1 : 0 }));
if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data);
}
