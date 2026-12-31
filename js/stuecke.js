// Die 29 Stücke, eigens für dieses Spiel geschrieben. Jedes hat einen eigenen Musikstil, mehrere Teile und wechselnde Besetzungen.
// teile: ch Akkorde je Takt, m Melodie, n zweite Stimme (Notenschrift siehe js/musik.js). satz: l Melodie-Klang (~ zweite Stimme darunter, + Oktave höher, _ tiefer, & zusammen),
// n Klang der zweiten Stimme, b Bass, c Begleitung [Klang, Muster, Stärke], d Schlagwerk, f Wirbel am Teilende, cr Becken am Teilanfang. form: Teil.Satz, Teil.Satz ...
// takt: Sechzehntel je Takt (16 = 4/4, 12 = 3/4 oder 6/8, 14 = 7/8, 20 = 5/4). sw, sw16: Swing. dreh: Halbtöne, um die jeder zweite Durchlauf versetzt ist.
Snd.songs = {
  // Ska-Pop mit Bläsern: die Erkennungsmelodie
  titel: { bpm: 126, k: 0, dreh: 2, laut: 0.74,
    teile: {
      I: { ch: 'C|Am|F|G7' },
      A: { ch: 'C|Am|F|G|C|E7|Am F|G7', m: 'G2 cd e2 dc|A3 c e4|f2 ed c2 de|d6 G2|G2 cd e2 g2|^g2 e2 b3 a|a2 ge f2 a2|g6 z2', n: 'z4 G2E2|z4 A2E2|z4 A2F2|B2BAG2z2|z4 G2E2|z4 ^G2B2|c4 A2c2|B2AGF2D2' },
      B: { ch: 'F|G|Em|Am|F|G|C|C7', m: 'a3 g f2 a2|g3 f d4|g3 f e2 g2|e6 z2|A2 c2 f2 a2|b2 ag d2 g2|e3 d c4|z2 c2 d2 e2', n: 'F6 A2|G6 B2|B6 G2|c4 A4|F6 A2|B4 G4|G4 E4|_B4 G4' },
      C: { ch: 'Dm7|G7|Cmaj7|A7|Dm7|Fm6|C/G|G7sus4 G7', m: 'z f ed f2 a2|g4 f2 d2|e3 d B2 G2|A4 ^c4|d2 ef a3 g|_a4 f2 c2|e6 dc|d4 B4' } },
    satz: {
      ein: { b: ['ebass', '1.5.8.5.1.5.3.a.'], c: [['honky', '..x...x...x...x.', .45]], d: 'k:x.......x....... s:....x.......x... h:x.x.x.x.x.x.x.x.', f: 'snare' },
      ska: { l: 'trompete', b: ['ebass', '1.5.8.5.1.5.3.a.|1.3.5.6.8.6.5.a.'], c: [['stahl', '..x...x...x...x.', .5], ['orgel', '..x...x...x..xx.', .22]], d: 'k:x.......x.x..... s:....x.......x..o h:x.x.x.x.x.x.x.x.', f: 'snare', cr: 1 },
      voll: { l: 'trompete&sax_', n: 'posaune', b: ['ebass', '1.5.8.5.1.5.3.a.'], c: [['stahl', '..x...x...x...x.', .5], ['blech', '..............x.|x..x............', .3]], d: 'k:x..x....x.x..... s:....x.......x..o o:..x...x...x...x.', f: 'tom', cr: 1 },
      sanft: { l: 'floete', b: ['ebass', '1-----5---8---5-'], c: [['epiano', 'x.....x...x.....', .45], ['streicher', 'x---------------', .3]], d: 'r:....x.......x... m:x.x.x.x.x.x.x.x. k:x.........x.....', f: 'snare' },
      solo: { l: 'klarinette', n: 'pizz', b: ['ebass', '1...5...1...5.a.'], c: [['ukulele', '..x.u.x...x.u.x.', .5]], d: 'k:x.......x....... c:....x.......x... t:..x...x...x...x.', f: 'klatsch' } },
    form: 'I.ein A.ska A.voll B.ska C.sanft A.solo B.voll C.sanft A.voll' },

  // Bossa nova: ruhig, weil man auf der Karte verweilt
  karte: { bpm: 124, k: -1, dreh: 2, laut: 0.92,
    teile: {
      A: { ch: 'Fmaj7|Fmaj7|G7|G7|Gm7|C7|Fmaj7|Gm7 C7', m: 'c3 A2 z2 A|c3 e d2 c2|=B3 G2 z3|z2 G2 =B2 d2|B3 G2 z2 G|B3 d c2 B2|A4 c4-|c2 z6' },
      B: { ch: 'Bbmaj7|Bbm6|Am7|D7b9|Gm7|C9|Fmaj7|F7', m: 'd3 f2 z2 d|_d3 f2 z2 d|c3 e g2 e2|_e4 d2 c2|B2 AB d2 f2|e3 d2 z2 c|A6 z2|z2 c2 _e2 c2' },
      C: { ch: 'Dm9|Gm7|C7|Fmaj7|Bbmaj7|Em7b5|A7|Dm7 C7' } },
    satz: {
      leise: { b: ['kbass', '1-----5.5-----1.'], c: [['nylon', 'x..x..x...x..x..|..x..x..x...x...', .55]], d: 'm:oxxooxxooxxooxxo r:x..x..x...x..x..' },
      floete: { l: 'floete', b: ['kbass', '1-----5.5-----1.'], c: [['nylon', 'x..x..x...x..x..|..x..x..x...x...', .55]], d: 'm:oxxooxxooxxooxxo r:x..x..x...x..x.. k:x.....x.x.....x.' },
      vibes: { l: 'vibes', b: ['kbass', '1-----5.5-----a.'], c: [['nylon', 'x..x..x...x..x..|..x..x..x...x...', .5], ['streicher', 'x---------------', .22]], d: 'm:oxxooxxooxxooxxo r:x..x..x...x..x.. k:x.....x.x.....x.' },
      gitarre: { l: 'nylon', b: ['kbass', '1-------5-----a.'], c: [['epiano', 'x.........x.....', .4]], d: 'm:oxxooxxooxxooxxo' },
      luftig: { b: ['kbass', '1-----5.8-----5.'], c: [['epiano', '0.2.4.3.5.3.4.2.', .42], ['nylon', 'x..x..x...x..x..', .4]], d: 'm:oxxooxxooxxooxxo g:......x.......xx G:..x.......x.....' } },
    form: 'C.leise A.floete B.floete C.luftig A.vibes B.gitarre A.gitarre C.luftig B.vibes' },

  // Sonniger Folk: Pfeifen und Ukulele
  klick: { bpm: 108, k: 1, dreh: 3, laut: 0.92,
    teile: {
      I: { ch: 'G|C|G|D' },
      A: { ch: 'G|C|G|D|G|C|D7|G', m: 'D2 G2 B2 AG|E2 G2 c4|B2 AG B2 d2|A6 z2|D2 G2 B2 d2|e2 dc G2 c2|B2 AG F2 A2|G6 z2' },
      B: { ch: 'Em|C|G|D|Em|C|Am7|D', m: 'B2 e2 e2 dB|c2 G2 E4|B2 d2 d2 BG|A4 D4|B2 e2 g2 fe|e2 dc c4|A2 Bc e2 c2|d4 z4' },
      C: { ch: 'C|D|Bm7|Em7|C|D|G|G7', m: 'e3 d c2 e2|d3 c A2 d2|B3 A F2 B2|G4 E4|E2 G2 c2 e2|f2 ed A2 d2|B6 z2|z8' } },
    satz: {
      uke: { b: ['kbass', '1-------5-------'], c: [['ukulele', 'x...x.xu..ux.u..', .6]], d: 'm:..x...x...x...x.' },
      pfiff: { l: 'pfeif+', b: ['kbass', '1-----1.5-----5.'], c: [['ukulele', 'x...x.xu..ux.u..', .55], ['marimba', '....2.......3.4.', .4]], d: 'k:x.......x....... c:....x.......x... m:x.x.x.x.x.x.x.x.', f: 'klatsch' },
      floete: { l: 'okarina', b: ['kbass', '1-----1.5---3.a.'], c: [['ukulele', 'x...x.xu..ux.u..', .5], ['glocke', '0...............|........4.......', .25]], d: 'k:x.....x.x....... c:....x.......x... t:..x...x...x...x.', f: 'klatsch' },
      zupf: { l: 'nylon&glocke+', b: ['kbass', '1-------5-------'], c: [['streicher', 'x---------------', .25], ['stahl', '0.2.3.2.4.2.3.2.', .35]], d: 'm:x.x.x.x.x.x.x.x.' },
      alle: { l: 'pfeif+&klarinette', b: ['kbass', '1...1.5.1...5.a.'], c: [['ukulele', 'x.xux.xux.xux.xu', .5], ['streicher', 'x-------x-------', .22]], d: 'k:x...x...x...x... c:....x.......x... t:x.xxx.xxx.xxx.xx', f: 'holz', cr: 1 } },
    form: 'I.uke A.pfiff B.floete A.floete C.zupf I.uke B.pfiff C.alle A.alle' },

  // Bluegrass auf dem Campingplatz
  camp: { bpm: 138, k: 1, dreh: 2, laut: 0.70,
    teile: {
      A: { ch: 'G|G|C|G|G|Em|D7|G', m: 'Bd Bd e2 dB|G2 AB d4|ce ge d2 cA|B2 BA G4|Bd Bd g2 fe|e2 dB G2 AB|A2 Bc d2 cA|G4 z4' },
      B: { ch: 'C|G|D|G|C|G|A7|D7', m: 'e2 eg e2 dc|d2 dB G4|F2 A2 d2 cA|B2 d2 g4|e2 eg a2 ge|d2 Bd g2 dB|^c2 e2 a2 ge|f2 ed A2 z2' },
      C: { ch: 'Em|Em|Bm|Bm|C|G|Am7|D7', m: 'e6 f2|g4 e4|d6 e2|f4 d2 B2|c4 e2 g2|d6 B2|c2 cB A2 c2|d4 A4' } },
    satz: {
      ein: { b: ['kbass', '1...5...1...5...'], c: [['banjo', '0213021302130213|0231023102310231', .5]], d: 'b:....x.......x...' },
      geige: { l: 'geige', b: ['kbass', '1...5...1...5.a.'], c: [['banjo', '0213021302130213|0231023102310231', .38], ['stahl', '....x.......x.u.', .45]], d: 'k:x.......x....... b:..x...x...x...xx', f: 'besen' },
      banjo: { l: 'banjo', b: ['kbass', '1...5...1...3.a.'], c: [['stahl', '....X..u....X..u', .5]], d: 'k:x.......x....... b:..x...x...x...x. w:............x.x.' },
      duo: { l: 'geige~&klarinette', b: ['kbass', '1.1.5...1.1.5.a.'], c: [['banjo', '0213021302130213|0231023102310231', .35], ['stahl', '....x.......x.u.', .45]], d: 'k:x...x...x...x... b:..xo..xo..xo..xo c:....x.......x...', f: 'besen', cr: 1 },
      weit: { l: 'cello&floete', b: ['kbass', '1-------5-------'], c: [['stahl', '0.1.2.3.4.3.2.1.', .4], ['akkordeon', 'x---------------', .2]], d: 'k:x.......x....... t:....x.......x...' } },
    form: 'A.ein A.geige B.banjo A.duo C.weit B.geige A.banjo C.geige B.duo A.duo' },

  // Schwebender Elektro-Pop mit E-Piano
  wolke: { bpm: 100, k: 1, dreh: -2, laut: 0.80,
    teile: {
      I: { ch: 'Em9|Cmaj7|G|D' },
      A: { ch: 'Em9|Cmaj7|G|D|Em9|Cmaj7|Am7|Bm7', m: 'z2 B2 d2 e2|g4 f2 e2|d6 B2|A6 z2|z2 B2 d2 e2|b4 a2 g2|e6 g2|f6 z2' },
      B: { ch: 'Cmaj7|D|Bm7|Em|Cmaj7|D|G|G/B', m: 'g3 e c2 e2|f3 d A2 d2|d3 B F2 A2|B6 z2|e3 g b2 g2|a3 f d2 f2|g6 d2|B6 z2' },
      C: { ch: 'Am7|Am7|Em7|Em7|Fmaj7|Fmaj7|D7sus4|D', m: 'e8-|e4 c2 A2|B8-|B4 d2 e2|a8-|a4 g2 e2|g8|f8' } },
    satz: {
      nebel: { b: ['sub', '1---------------'], c: [['epiano', '0..2..4..3..2...', .45], ['flaeche', 'x---------------', .4]], d: 'm:....x.......x...' },
      treib: { l: 'warm', b: ['sbass', '1..1..1...8.1...'], c: [['epiano', 'x..x......x.....', .45], ['flaeche', 'x---------------', .35], ['kalimba', '..4...3.....5...', .3]], d: 'k:x.....x...x..... c:....x.......x... h:..x...x...x...x.', f: 'klatsch' },
      glanz: { l: 'floete&glocke+', b: ['sbass', '1..1..5...8.5.a.'], c: [['epiano', '0.2.4.2.3.2.4.2.', .4], ['chor', 'x---------------', .3]], d: 'k:x..x..x...x..... c:....x.......x... h:..xx..x...xx..x. m:x.x.x.x.x.x.x.x.', f: 'klatsch', cr: 1 },
      still: { l: 'okarina', b: ['sub', '1-------5-------'], c: [['harfe', '0.1.2.3.4.5.4.2.', .4], ['chor', 'x---------------', .3]] } },
    form: 'I.nebel A.treib B.glanz C.still I.nebel A.glanz B.treib C.still B.glanz' },

  // Musette-Walzer zum Hausbesuch
  haus: { bpm: 156, takt: 12, k: 0, dreh: -2, laut: 0.90,
    teile: {
      A: { ch: 'Am|Am|Dm|Dm|G7|G7|C|E7|Am|Am|Dm|Dm|E7|E7|Am|Am', m: 'e2 A2 c2|e4 f2|d2 A2 d2|f6|d2 G2 B2|d4 e2|c2 G2 c2|e6|e2 a2 g2|e4 c2|d2 ed cd|f4 d2|e2 ^g2 b2|d4 B2|A6-|A4 z2' },
      B: { ch: 'C|C|G7|G7|G7|G7|C|C|C|C7|F|Fm6|C/G|G7|C|E7', m: 'g3 e ce|g4 a2|f3 d Bd|f4 g2|d3 e f2|a2 g2 f2|e6-|e4 z2|g3 e ce|g4 _b2|a2 f2 c2|_a4 f2|g2 e2 c2|d4 B2|c4 d2|e4 z2' },
      C: { ch: 'F|F|C|C|G7|G7|C|C7|F|Bb|Am|D7|Dm7|Dm7|E7|E7', m: 'A6|c4 f2|e6|G4 z2|B6|d4 f2|e6|c4 z2|a6|f4 d2|c4 e2|^f4 d2|f2 e2 d2|c4 d2|B6|z6' } },
    satz: {
      klein: { l: 'akkordeon', b: ['kbass', '1...........|4...........'], c: [['nylon', '....x...x...', .5]] },
      tanz: { l: 'akkordeon', b: ['kbass', '1---........|5---........'], c: [['nylon', '....x...x...', .5], ['klavier', '....x...x...', .25]], d: 'k:x........... b:....x...x... t:........x...' },
      spiel: { l: 'spieluhr+', b: ['pizz', '1...........|5...........'], c: [['pizz', '....x...x...', .4], ['streicher', 'x-----------', .22]] },
      duett: { l: 'geige&akkordeon~', b: ['kbass', '1---....5...|1---....a...'], c: [['nylon', '....x...x...', .5], ['klavier', '....x...x...', .3]], d: 'k:x........... b:....x...x.x. y:x...x...x...', f: 'besen' },
      klari: { l: 'klarinette', b: ['kbass', '1-----------'], c: [['klavier', '0.1.2.3.2.1.', .38], ['cello', 'x-----------', .2]], d: 'b:....x...x...' } },
    form: 'A.klein B.tanz C.klari A.duett B.spiel C.duett A.klari B.duett' },

  // Calypso mit Steeldrum
  trampolin: { bpm: 112, k: 2, dreh: 3, laut: 0.93,
    teile: {
      A: { ch: 'D|G|A7|D|D|G|A7|D', m: 'F2 A d2 A f2|g2 d B2 d g2|e2 c A2 c e2|d3 A F4|F2 A d2 f a2|b2 g d2 B d2|c2 e g2 f e2|d6 z2' },
      B: { ch: 'G|D|Em|A|G|D|Em A|D', m: 'b2 ba g2 d2|a2 af d4|g2 gf e2 B2|c2 e2 a4|b2 ba g2 b2|a2 fd A2 d2|e2 g2 f2 e2|d6 z2' },
      C: { ch: 'Bm|F#m|G|D|Bm|F#m|Em7|A7', m: 'd4 c d2 B|c4 A F3|B2 d g2 d B2|A4 F4|f4 e f2 d|c4 e f3|g2 f e2 B e2|c4 e4' } },
    satz: {
      ein: { b: ['ebass', '1..5..8.5..1..a.'], c: [['ukulele', '..x...x...x.u.x.', .5]], d: 'G:x.....x...x..... g:..x..x....x..x.x m:xoxoxoxoxoxoxoxo' },
      steel: { l: 'steel', b: ['ebass', '1..5..8.5..1..a.'], c: [['ukulele', '..x...x...x.u.x.', .5], ['marimba', '0..2..4...3..2..', .35]], d: 'k:x..x..x.x..x..x. r:....x..x....x... m:xoxoxoxoxoxoxoxo', f: 'conga' },
      blech: { l: 'trompete~', b: ['ebass', '1..3..5.8..5..a.'], c: [['steel', 'x..x..x...x.x...', .35], ['ukulele', '..x...x...x...x.', .45]], d: 'k:x..x..x.x..x..x. s:....x.......x... B:x...x.x...x.x... g:..x..x....x..x..', f: 'conga', cr: 1 },
      marimba: { l: 'marimba+', b: ['ebass', '1-----5.8-----5.'], c: [['orgel', '..x...x...x...x.', .25]], d: 'G:x.....x...x..... g:..x..x....x..x.x m:xoxoxoxoxoxoxoxo w:x..x..x...x.x...', f: 'holz' },
      fest: { l: 'steel&floete', b: ['ebass', '1..5..8.5..1..a.'], c: [['ukulele', '..x...x...x.u.x.', .45], ['blech', '..............xx|x...............', .3]], d: 'k:x...x...x...x... o:..x...x...x...x. c:....x.......x... B:x...x.x...x.x...', f: 'conga', cr: 1 } },
    form: 'A.ein A.steel B.blech C.marimba A.steel B.fest C.blech A.ein B.marimba A.fest' },

  // Detektiv-Jazz mit gehendem Bass
  suche: { bpm: 112, k: -1, sw: .3, dreh: 3, laut: 1.16,
    teile: {
      I: { ch: 'Dm6|Dm6|Dm6|A7' },
      A: { ch: 'Dm6|Dm6|Gm6|Dm6|Dm6|Bb7|A7|Dm6', m: 'z2 DF A2 z A|_A2 G2 F2 z2|z2 G_B d2 z d|^c2 =c2 A2 z2|z2 DF A2 d2|f2 d_B _A2 z2|G2 E^C B,^C E2|D4 z4' },
      B: { ch: 'Gm7|C7|Fmaj7|Bbmaj7|Em7b5|A7b9|Dm6|D7b9', m: 'd3 _B G2 z2|e3 c B2 z2|c2 A2 e2 c2|d6 z2|_B2 G2 E2 G2|_B2 A2 ^c2 e2|d4 A4|z2 ^F2 A2 c2' },
      C: { ch: 'Gm6|Gm6|Dm6|Dm6|E7|E7|A7|A7', m: 'z4 g z z2|z4 g z e2|z4 f z z2|z4 f z d2|z2 ^G2 B2 e2|d2 B2 ^G2 E2|A2 z2 ^c2 z2|e2 z2 z4' } },
    satz: {
      schleich: { b: ['kbass', 'lauf'], d: 'y:x...x.x.x...x.x.' },
      vibes: { l: 'vibes', b: ['kbass', 'lauf'], c: [['klavier', '......x.......x.|..x.......x.....', .35]], d: 'y:x...x.x.x...x.x. b:....x.......x...' },
      klari: { l: 'klarinette', b: ['kbass', 'lauf'], c: [['vibes', 'x.....x.........|....x.......x...', .32]], d: 'y:x...x.x.x...x.x. r:............x... h:....x.......x...', f: 'besen' },
      pizz: { l: 'pizz&xylo+', b: ['kbass', '1.......5.......'], c: [['pizz', '....x.......x...', .4]], d: 'w:......x.......x. W:..........x.....' },
      sax: { l: 'sax', b: ['kbass', 'lauf'], c: [['klavier', '..x...x...x.....|......x...x...x.', .38]], d: 'y:x...x.x.x...x.x. s:......o...o...o. h:....x.......x... k:x...............', f: 'snare' } },
    form: 'I.schleich A.vibes A.klari B.vibes C.pizz A.sax B.klari I.schleich C.vibes B.sax A.pizz' },

  // Unterwasser-Walzer mit Harfe
  tauch: { bpm: 88, takt: 12, k: -3, dreh: 2, laut: 0.93,
    teile: {
      A: { ch: 'Ebmaj7|Cm9|Abmaj7|Bbsus4 Bb|Ebmaj7|Gm7|Abmaj7|Bb', m: 'G4 B2|d4 e2|c6|f4 d2|g4 f2|d4 B2|c2 e2 g2|f6' },
      B: { ch: 'Abmaj7|Abm6|Ebmaj7|Cm7|Fm9|Bb7sus4|Ebmaj9|Ebmaj9', m: 'e4 c2|_c4 e2|d4 g2|e6|g3 f e2|e4 c2|d6-|d4 z2' },
      C: { ch: 'Cbmaj7|Cbmaj7|Ebmaj7|Ebmaj7|Dbmaj7|Dbmaj7|Bb7sus4|Bb', m: '_g6|e4 _g2|g6|d4 B2|f6|c4 _A2|e6|d6' } },
    satz: {
      tief: { b: ['sub', '1-----------'], c: [['harfe', '0.1.2.3.4.5.', .45], ['chor', 'x-----------', .3]] },
      vibes: { l: 'vibes', b: ['sub', '1-------5---'], c: [['harfe', '0.2.3.4.3.2.|0.1.2.4.5.4.', .4], ['flaeche', 'x-----------', .32]], d: 'm:....o...o...' },
      floete: { l: 'floete', b: ['sub', '1-------5---'], c: [['epiano', 'x.....2.4...', .42], ['streicher', 'x-----------', .25]], d: 'm:....o...o... G:x...........' },
      weite: { l: 'streicher', b: ['sub', '1-----------'], c: [['harfe', '0.2.4.5.4.2.', .42], ['glocke+', '....4.......|........3...', .2]], d: 'C:o...........|............' } },
    form: 'A.tief A.vibes B.floete C.weite A.floete B.vibes C.tief B.weite' },

  // Irischer Jig auf dem Fluss
  fluss: { bpm: 168, takt: 12, k: 2, dreh: -2, laut: 0.68,
    teile: {
      A: { ch: 'D|D|G|A|D|Bm|G A|D', m: 'dAF DFA|dcd fed|BGB dBG|ABc e2 c|dAF DFA|d2 f bfd|gfe dcB|A2 F D3' },
      B: { ch: 'Bm|A|G|D|Bm|A|G A|D', m: 'f2 b fdB|e2 a ecA|d2 g dBG|A2 d f3|f2 b fdB|c2 e a2 g|fed ecA|d3 d3' },
      C: { ch: 'G|D|Em|Bm|G|D|A7|A7', m: 'B3 d3|A3 f3|g3 e2 B|d3 f3|g2 f d2 B|A3 d2 e|c3 e2 f|g3 e3' } },
    satz: {
      ein: { l: 'floete', b: ['kbass', '1-----5-----'], c: [['stahl', 'x...u.x...u.', .5]], d: 'G:x.....x.....' },
      geige: { l: 'geige', b: ['kbass', '1-----5-----|1-----8---5-'], c: [['stahl', 'x.u.u.x.u.u.', .5]], d: 'K:x........... G:......x...x. g:....x.....x. t:x.....x.....' },
      beide: { l: 'geige&floete+', b: ['kbass', '1---1.5---5.'], c: [['stahl', 'x.u.u.x.u.u.', .5], ['akkordeon', 'x-----x-----', .18]], d: 'K:x.....x..... s:o.o.x.o.o.x. t:x.x.x.x.x.x.', cr: 1 },
      ruhig: { l: 'cello&okarina', b: ['kbass', '1-----------'], c: [['harfe', '0.1.2.3.2.1.', .45], ['akkordeon', 'x-----------', .18]] },
      banjo: { l: 'banjo', b: ['kbass', '1-----5---a.'], c: [['stahl', 'x...u.x...u.', .45]], d: 'K:x...........|x.....x..... g:....x.....x. x:..x.x...x.x.' } },
    form: 'A.ein A.geige B.geige C.ruhig A.banjo B.beide C.ruhig A.beide B.banjo B.beide' },

  // Rätselhafter Fünfvierteltakt für die Blackbox
  box: { bpm: 116, takt: 20, k: 0, dreh: 3, laut: 1.08,
    teile: {
      I: { ch: 'Am|Am|Fmaj7|E7' },
      A: { ch: 'Am|Am|Fmaj7|E7|Am|Dm6|F E7|Am', m: 'A3 c e2 z4|e3 d c2 B2 z2|A3 c e2 g2 z2|^g4 e2 z4|A3 c e2 a4|b3 a f2 d2 z2|c4 z e2 d B2|A6 z4' },
      B: { ch: 'Dm7|Am7|Bm7b5|E7|Dm7|Am7|Bbmaj7|E7', m: 'f6 d4|e6 c4|d4 f2 a4|^g6 z4|a6 f4|g6 e4|f4 d2 _B4|B6 z4' } },
    satz: {
      tick: { b: ['pizz_', '1.....5...1...5.....'], c: [['kalimba', '0...2...4.3...1.....', .45]], d: 'x:x...x.....x...x.....' },
      geister: { l: 'theremin', b: ['kbass', '1.....5...1---5.....'], c: [['kalimba', '0...2...4.3...1...5.', .42], ['flaeche', 'x-------------------', .3]], d: 'k:x.........x......... r:......x.......x..... h:..x...x...x...x...x.' },
      klari: { l: 'klarinette', b: ['kbass', '1.....5...1---5.....'], c: [['epiano', 'x.....x...x...x.....', .38]], d: 'k:x.........x......... b:......x.......x...x. y:x...x...x...x...x...' },
      glocke: { l: 'glocke', b: ['sub', '1---------1---5-----'], c: [['streicher', 'x-------------------', .3], ['pizz', '......x.......x.....', .35]], d: 'x:x...x.....x...x..... G:x...................' } },
    form: 'I.tick A.geister I.tick B.klari A.klari B.glocke I.tick A.glocke B.geister' },

  // Surf-Rock auf dem Board
  skate: { bpm: 160, k: 1, dreh: -2, laut: 0.77,
    teile: {
      A: { ch: 'Em|Em|G|D|Em|Em|Am|B7', m: 'E2 GA B2 AG|B2 e2 e4|d2 dB G2 B2|A6 z2|E2 GA B2 AG|B2 e2 g4|e2 ec A2 c2|B6 z2' },
      B: { ch: 'C|G|Am|Em|C|G|F#m7b5|B7', m: 'g3 g g2 e2|d3 B G4|a3 a a2 e2|g3 e B4|g3 g g2 a2|b3 g d4|a2 e2 c2 A2|B2 ^d2 f2 z2' },
      C: { ch: 'Em|D|C|B7|Em|D|C|B7', m: 'e8-|e2 d2 A2 d2|g6 a2|a2 f2 ^d2 B2|e6 g2|f4 a4|g2 e2 c2 e2|^d4 b4' } },
    satz: {
      ein: { b: ['ebass', '1.1.1.1.5.5.8.5.'], c: [['stahl', '....x.......x.u.', .5]], d: 'k:x.......x....... s:....x..x....x... y:x.x.x.x.x.x.x.x.', f: 'tom' },
      surf: { l: 'surf', b: ['ebass', '1.1.1.1.5.5.8.a.'], c: [['stahl', '..x.x.x...x.x.x.', .45]], d: 'k:x.......x.x..... s:....x.x.....x... y:x.x.x.x.x.x.x.x.', f: 'snare', cr: 1 },
      orgel: { l: 'surf~', b: ['ebass', '1.1.3.3.5.5.3.a.'], c: [['orgel', 'x.....x...x.....', .32], ['stahl', '....x.......x...', .5]], d: 'k:x..x....x.x..... s:....x.......x... o:x...x...x...x...', f: 'tom', cr: 1 },
      halb: { l: 'warm', b: ['ebass', '1-------1---5---'], c: [['surf', '0.1.2.1.3.1.2.1.', .22], ['orgel', 'x---------------', .22]], d: 'k:x.....x......... s:........x....... y:x...x...x...x...', f: 'tom' },
      klar: { l: 'orgel', b: ['ebass', '1.1.1.1.5.5.8.a.'], c: [['stahl', '....X.......X.u.', .5]], d: 'K:x...x...x...x... c:....x.......x... t:x.x.x.x.x.x.x.x.', f: 'snare' } },
    form: 'A.ein A.surf B.orgel A.klar C.halb B.surf A.orgel C.halb B.klar A.surf' },

  // Schneller Rockabilly fürs Buggy-Rennen: Slap-Bass, Twang-Gitarre und Honky-Tonk-Klavier
  buggy: { bpm: 184, k: 3, dreh: 3, laut: .57,
    teile: {
      I: { ch: 'A|A|D7|E7' },
      A: { ch: 'A|A|D7|A|E7|D7|A|E7', m: 'A2 cA e2 cA|f2 ec A4|d2 fd a2 fd|e6 z2|e2 gf e2 dB|d2 fe d2 B2|A2 cB A2 E2|e4 z4' },
      B: { ch: 'D|D|A|A|D|D|E7|E7', m: 'f2 a2 a2 fd|f2 a2 b2 a2|e2 a2 a2 ec|e6 z2|f2 a2 b2 af|d2 f2 a2 f2|g2 b2 b2 ge|b4 e4', n: 'd4 d4|d4 f4|c4 c4|A6 z2|d4 d4|A4 d4|B4 B4|g4 B4' },
      C: { ch: 'F#m|F#m|D|A|Bm|Bm|E7|E7', m: 'f4 c4|f2 ga g2 f2|a4 f4|e6 z2|d4 f4|b2 af d2 B2|e2 g2 b2 g2|e4 z4' } },
    satz: {
      ein: { b: ['kbass', '1...5...1...5.a.'], c: [['stahl', '....x.......x.u.', .5]], d: 's:o.x.o.x.o.x.o.xo k:x.......x.......' },
      twang: { l: 'surf', b: ['kbass', '1.1.5.5.1.1.5.a.'], c: [['stahl', '....x.......x.u.', .5]], d: 'k:x.......x....... s:..o.x..o..o.x..o y:x...x.x.x...x.x.', f: 'snare', cr: 1 },
      honky: { l: 'honky', b: ['kbass', '1.1.3.3.5.5.6.a.'], c: [['stahl', '....x.......x...', .45], ['orgel', 'x.......x.......', .16]], d: 'k:x.......x....... c:....x.......x... y:x...x.x.x...x.x.', f: 'klatsch' },
      satt: { l: 'surf&sax_', n: 'sax_', b: ['kbass', '1.1.3.3.5.5.6.a.|1.1.8.8.6.6.5.a.'], c: [['honky', '..x...x...x...x.', .35], ['stahl', '....x.......x...', .45]], d: 'k:x..x....x.x..... s:....x..o....x.oo y:x...x.x.x...x.x.', f: 'tom', cr: 1 },
      halt: { l: 'surf_', b: ['kbass', '1-------5-------'], c: [['orgel', 'x---------------', .2], ['daempf', '0.2.3.2.4.2.3.2.', .35]], d: 'k:x.......x....... r:....x.......x... m:x.x.x.x.x.x.x.x.', f: 'tom' } },
    form: 'I.ein A.twang A.honky B.satt C.halt A.satt B.honky A.twang C.satt B.satt' },

  // Weite Filmmusik im freien Fall
  fall: { bpm: 96, k: 2, dreh: 3, laut: 0.77,
    teile: {
      A: { ch: 'D|A/C#|Bm|G|D|A|G|A', m: 'A4 d2 e2|e6 A2|d4 f2 a2|g6 z2|f4 e2 d2|e4 c2 A2|B4 d2 g2|e6 z2' },
      B: { ch: 'G|A|F#m|Bm|G|A|D|D7', m: 'b6 a2|a4 e2 c2|a6 f2|f4 d2 B2|g4 b2 g2|e4 a2 c2|d8|z8' },
      C: { ch: 'Bm|Gmaj7|D|A|Bm|Gmaj7|Em7|Asus4 A', m: 'z4 F2 B2|d6 B2|A4 F4|E6 z2|z4 B2 d2|f6 d2|e4 g2 b2|a8' } },
    satz: {
      schweb: { l: 'klavier', b: ['cello_', '1---------------'], c: [['klavier', '0.2.3.4.3.2.4.2.', .32], ['flaeche', 'x---------------', .3]] },
      wind: { l: 'streicher&horn', b: ['ebass', '1-------1-----5-'], c: [['klavier', '0.2.3.4.3.2.4.2.', .38], ['harfe', '..4.5.4...4.5.4.', .25]], d: 'K:x.........x..... m:x.x.x.x.x.x.x.x. r:....x.......x...', f: 'tom' },
      gross: { l: 'trompete&streicher', b: ['ebass', '1-----1-1-----5-'], c: [['streichkurz', 'x.xxx.xxx.xxx.xx', .2], ['horn', 'x---------------', .22], ['klavier', '0.2.3.4.3.2.4.2.', .32]], d: 'K:x.....x.x....... s:....x.......x... t:x.x.x.x.x.x.x.x.', f: 'tom', cr: 1 },
      floete: { l: 'floete', b: ['cello_', '1-------5-------'], c: [['harfe', '0.1.2.3.4.3.2.1.', .4], ['streicher', 'x---------------', .25]], d: 'm:x...x...x...x...' } },
    form: 'C.schweb A.wind B.gross C.floete A.schweb B.wind A.gross B.gross' },

  // Verfolgung im Siebenachteltakt
  fallhatz: { bpm: 170, takt: 14, k: 0, dreh: 2, laut: 0.78,
    teile: {
      A: { ch: 'Am|Am|F|E7|Am|Dm|E7|Am', m: 'A2 B2 c e2|a2 ^g2 e c2|f2 e2 c A2|B2 ^G2 E3|A2 B2 c e2|f2 a2 f d2|e2 d2 B ^G2|A4 z3' },
      B: { ch: 'Dm|Am|Bm7b5|E7|Dm|Am|F|E7', m: 'd4 f a2|e4 c A2|d2 f2 a f2|e2 ^g2 b2z|a4 f d2|c4 e a2|a2 c2 f a2|^g4 e3' } },
    satz: {
      jagd: { b: ['cello_', '1.1.5.1.1.5.8.'], c: [['streichkurz', '0.1.2.1.0.2.1.', .4]], d: 'K:x.......x..... x:..x.x.x...x.x.' },
      geige: { l: 'geige', b: ['kbass', '1...5...1.5.5.'], c: [['streichkurz', 'x...x...x.x.x.', .22]], d: 'k:x.......x..... s:....x.....x.x. t:x.x.x.x.x.x.x.', cr: 1 },
      blech: { l: 'trompete&klarinette', b: ['tuba_', '1...5...1.5.5.'], c: [['streichkurz', '0.1.2.1.0.2.1.', .3], ['blech', 'x.......x.....', .25]], d: 'K:x...x...x..... s:..o.x.o...x.x. t:x.x.x.x.x.x.x.', cr: 1 } },
    form: 'A.jagd A.geige B.blech A.jagd B.geige A.blech' },

  // Ragtime im Archiv, die Schreibmaschine klappert mit
  loesch: { bpm: 92, k: -1, dreh: 2, laut: 0.98,
    teile: {
      A: { ch: 'F|D7|G7|C7|F|D7|G7 C7|F', m: 'A/c/z/A/c2 f2 c2|A/d/z/A/d2 ^f2 d2|=B/d/z/=B/d2 g2 f2|e2 c2 z4|A/c/z/A/c2 a2 f2|^f2 d/e/^f a2 z2|g2 d=B e/d/c B2|A2 F2 z4' },
      B: { ch: 'Bb|Bdim7|F/C|D7|G7|C7|F|F7', m: 'd2 z/B/d f2 d2|=B2 z/^G/=B d2 f2|c2 z/A/c f2 a2|^f2 z/d/f a2 z2|g2 z/=B/d f2 d2|e2 z/c/e g2 e2|f3 c A2 F2|z2 A2 c2 _e2' },
      C: { ch: 'Dm|A7|Dm|A7|Bb|F|G7|C7', m: 'd2 A2 f2 d2|e2 ^c2 A4|d2 f2 a2 f2|e2 ^c2 e4|d2 Bd f2 d2|c2 Ac f4|=B2 d2 g2 f2|e2 c2 G2 z2' } },
    satz: {
      klavier: { l: 'honky', b: ['tuba', '1...5...1...5...'], c: [['honky', '....x.......x...', .4]], d: 'j:..x...x...x...x.' },
      band: { l: 'klarinette', b: ['tuba', '1...5...1...5.a.'], c: [['honky', '....x.......x...', .42], ['banjo', '..x.x.x...x.x.x.', .3]], d: 'k:x.......x....... b:....x.......x... j:x.xxx.x.x.xxx.x.|x.x.xxx.x.x...xx', f: 'holz' },
      kapelle: { l: 'trompete&klarinette~', b: ['tuba', '1...5...1...3.5.'], c: [['banjo', '....x..x....x..x', .4], ['posaune', 'x-----..........|........x-----..', .2]], d: 'k:x.......x....... s:....x..o....x.oo w:..x..x....x..x..', f: 'snare', cr: 1 },
      leise: { l: 'pizz', b: ['kbass', '1.......5.......'], c: [['klavier', '....x.......x...', .35], ['streicher', 'x---------------', .18]], d: 'j:x.xxx.x.x.xxx.x.|x.x.xxx.x.x...xx' } },
    form: 'A.klavier A.band B.klavier C.leise A.kapelle B.band C.klavier A.leise B.kapelle' },

  // Rumba flamenca: die Flut steigt
  flut: { bpm: 126, k: 0, dreh: 1, laut: 0.74,
    teile: {
      I: { ch: 'Am|G|F|E' },
      A: { ch: 'Am|G|F|E|Am|G|F|E', m: 'e3 d c2 e2|d3 c B2 d2|c3 B A2 c2|B2 ^G2 E4|a3 g e2 a2|g3 f d2 g2|f3 e c2 f2|e2 ^g2 b2 z2' },
      B: { ch: 'Dm|G|C|F|Bm7b5|E7|Am|A7', m: 'f2 ef a2 f2|d2 B2 G2 B2|e2 de g2 e2|c2 A2 F2 A2|d2 cd f2 a2|^g2 e2 d2 B2|c4 A4|z2 ^c2 e2 g2' },
      C: { ch: 'F|F|E|E|F|G|Am|E7', m: 'c6 A2|f4 e2 c2|B6 ^G2|e4 d2 B2|c4 f2 a2|b4 g2 d2|e8|^g4 b4' } },
    satz: {
      ein: { b: ['kbass', '1-----5.8---5.a.'], c: [['nylon', 'x..xu.x.x.xu.xu.', .6]], d: 'c:..x...x...x.x... x:x..x..x...x.x...' },
      gitarre: { l: 'nylon', b: ['kbass', '1..1..5.8..5..a.'], c: [['stahl', 'x..xu.x.x.xu.xu.', .42]], d: 'k:x.....x.x....... c:....x..x....x..x G:x.....x.........' },
      geige: { l: 'geige', b: ['kbass', '1..1..5.8..5..a.'], c: [['nylon', 'x..xu.x.x.xu.xu.', .55], ['streicher', 'x---------------', .18]], d: 'k:x...x...x...x... c:....x..x....x..x g:..x..x.x..x..x.x x:..xx..x...xx..x.', f: 'conga' },
      fest: { l: 'trompete&geige~', b: ['ebass', '1..1..5.8..5..a.'], c: [['nylon', 'x.xux.xux.xux.xu', .5], ['klavier', 'x..x..x...x.x...', .3]], d: 'k:x...x...x...x... s:....x..x....x..x G:x.....x...x..... g:..x..x.x..x..x.x x:..x...x...x...x.', f: 'conga', cr: 1 },
      welle: { l: 'cello', b: ['kbass', '1-------5-------'], c: [['nylon', '0.2.3.2.4.2.3.2.', .5]], d: 'c:....o..o....o..o G:x.....x.........' } },
    form: 'I.ein A.gitarre A.geige B.fest C.welle I.ein B.gitarre A.fest C.geige B.fest' },

  // New-Orleans-Kapelle für schwere Tiere
  heim: { bpm: 96, k: -2, sw16: .28, dreh: 2, laut: 0.85,
    teile: {
      A: { ch: 'Bb|Bb|Eb|Bb|Bb|G7|C7 F7|Bb', m: 'B,2 D2 F3 D|G2 F2 D4|E2 G2 B3 G|F6 z2|B,2 D2 F3 D|G2 =B2 d4|c2 =E2 F2 A2|B4 z4' },
      B: { ch: 'Eb|Edim7|Bb/F|G7|C7|F7|Bb|Bb7', m: 'G3 B e2 B2|G3 B ^c4|d2 BF D2 F2|=B4 G4|c3 _B G2 =E2|F3 A c2 e2|d2 B2 F2 D2|z2 F2 _A2 B2' },
      C: { ch: 'Gm|D7|Gm|C7|Eb|Bb|C7|F7', m: 'd4 B2 G2|^F2 A2 d4|g4 d2 B2|c2 =e2 g4|g3 e B2 G2|f3 d B2 F2|=e3 c B2 G2|A2 c2 f2 z2' } },
    satz: {
      tapsen: { l: 'tuba', b: ['pizz_', '1.......5.......'], c: [['marimba', '....x.......x...', .4]], d: 'K:x.......x....... w:....x..x....x... ' },
      kapelle: { l: 'posaune', b: ['tuba', '1.....1.5...1.a.'], c: [['banjo', '....x.x.....x.x.', .4]], d: 'K:x.....x...x..... s:x.oxo.xox.oxo.xo t:....x.......x...', f: 'snare' },
      klari: { l: 'klarinette+', b: ['tuba', '1.....1.5...1.a.'], c: [['honky', '....x.x.....x.x.', .38], ['posaune', 'x---............|........x---....', .2]], d: 'K:x.....x...x..... s:..oxo.xo..oxo.xo B:x...x...x...x...', f: 'snare' },
      parade: { l: 'trompete&klarinette+', n: 'posaune', b: ['tuba', '1...5.1.8...5.a.'], c: [['banjo', '..x.x.x...x.x.x.', .38], ['posaune', 'x-----..........|........x-----..', .2]], d: 'K:x..x..x...x..... s:x.oxo.xox.oxo.xo o:....x.......x...', f: 'snare', cr: 1 },
      brumm: { l: 'cello', b: ['tuba', '1-------5-------'], c: [['marimba', '0.2.3.2.4.2.3.2.', .4]], d: 'm:x.x.x.x.x.x.x.x. K:x.......x.......' } },
    form: 'A.tapsen A.kapelle B.klari C.brumm A.parade B.kapelle C.klari A.tapsen B.parade' },

  // Breakbeat und Agentenbass auf der Flucht
  flucht: { bpm: 164, k: -4, dreh: 2, laut: 0.81,
    teile: {
      I: { ch: 'Fm|Fm|Db|C7' },
      A: { ch: 'Fm|Fm|Db|C7|Fm|Fm|Bbm|C7', m: 'z2 F2 A2 c2|=B2 c4 z2|z2 F2 A2 d2|c2 =B2 c2 z2|z2 F2 A2 c2|f4 e2 c2|d2 f2 b2 a2|g4 =e4' },
      B: { ch: 'Db|Eb|Fm|Fm|Db|Eb|C7|C7', m: 'f6 a2|g6 e2|f4 c4|A6 z2|a6 f2|b4 g2 e2|=e4 g4|b4 z4' },
      C: { ch: 'Bbm|Bbm|Fm|Fm|G7|G7|C7|C7', m: 'd4 z2 d2|f4 d4|c4 z2 c2|f4 c4|=B4 z2 =B2|=d4 g4|=e8|c4 z4' } },
    satz: {
      ein: { b: ['sbass', '1..1..1...1.3...|1..1..1...8.7.5.'], c: [['clav', '..x..x....x..x..', .42]], d: 'k:x.........x..... s:....x..o.o..x... h:x.x.x.x.x.x.x.x.' },
      surf: { l: 'surf', b: ['sbass', '1..1..1...1.3...|1..1..1...8.7.a.'], c: [['clav', '..x..x....x..x..', .35], ['flaeche', 'x---------------', .25]], d: 'k:x.x.......xx.... s:....x..o.o..x..o h:x.x.x.x.x.x.x.x.', f: 'snare', cr: 1 },
      blech: { l: 'blech&trompete', b: ['sbass', '1..1..1...1.5.a.'], c: [['streichkurz', 'x..x..x...x..x..', .25], ['clav', '....x.......x.x.', .35]], d: 'k:x..x..x...x..... s:....x.......x..o o:..x...x...x...x.', f: 'tom', cr: 1 },
      schleich: { l: 'vibes', b: ['sbass', '1-----..1---5---'], c: [['streicher', 'x---------------', .25], ['pizz', '....x..x....x...', .35]], d: 'k:x.........x..... r:....x.......x... m:x.x.x.x.x.x.x.x.', f: 'tom' } },
    form: 'I.ein A.surf B.blech C.schleich A.surf I.ein B.surf C.blech A.blech' },

  // Entspannter Lo-Fi-Beat zum Nachdenken
  cloud: { bpm: 82, k: 3, sw16: .24, dreh: -2, laut: 1.29,
    teile: {
      A: { ch: 'Dmaj9|C#m7|Bm9|E7sus4|Dmaj9|C#m7|Bm7 E7|Amaj9', m: 'z2 F2 A2 c2|B2 G2 E4|z2 D2 F2 A2|B6 z2|z2 F2 A2 e2|c2 B2 G4|A2 F2 G2 B2|c6 z2' },
      B: { ch: 'F#m9|F#m9|Bm7|E9|C#m7|F#m7|Bm7|E7', m: 'e3 c A2 c2|e4 z4|d3 B A2 F2|G4 z4|e2 g2 f2 e2|c4 A4|B2 d2 f2 a2|g4 z4' },
      C: { ch: 'Dmaj9|Dm6|C#m7|F#7|Bm9|E9|Amaj9|Amaj9' } },
    satz: {
      beat: { b: ['ebass', '1-----..1..5..a.'], c: [['epiano', 'x-----..x-......|..x-......x-....', .5]], d: 'k:x......xx....... r:....x.......x... h:x.xxx.x.x.xxx.x.' },
      gitarre: { l: 'nylon', b: ['ebass', '1-----..1..5..a.'], c: [['epiano', 'x-----..x-......|..x-......x-....', .42]], d: 'k:x......xx....... b:....x.......x... h:x.xxx.x.x.xxx.x.' },
      vibes: { l: 'vibes', b: ['ebass', '1-----..1..5..8.'], c: [['epiano', 'x-------x-------', .4], ['streicher', 'x---------------', .16]], d: 'k:x..x....x....... b:....x.......x... m:x.x.x.x.x.x.x.x.', f: 'besen' },
      floete: { l: 'floete', b: ['kbass', '1-------5-----a.'], c: [['nylon', '0..2..3.4..3..2.', .42], ['epiano', 'x---------------', .35]], d: 'm:x.x.x.x.x.x.x.x. r:............x...' },
      nacht: { b: ['ebass', '1---------..5.a.'], c: [['epiano', '0.2.4.2.5.4.3.2.', .42], ['chor', 'x---------------', .22]], d: 'k:x.......x....... r:....x.......x...' } },
    form: 'C.beat A.gitarre B.vibes C.nacht A.floete B.gitarre C.beat A.vibes' },

  // Schneller Saiten-Swing: der Postbote hat es eilig
  post: { bpm: 176, k: -2, sw: .28, dreh: 2, laut: 0.73,
    teile: {
      A: { ch: 'Bb6|Bb6|C7|C7|Cm7|F7|Bb6|F7', m: 'z F GB d2 B2|d2 cB G4|z G Bc =e2 c2|=e2 dc G4|z G ce g2 e2|f2 ec A4|d3 B G2 F2|z8' },
      B: { ch: 'Eb|Edim7|Bb6|G7|C7|F7|Bb6|Bb7', m: 'g2 ge B2 e2|g2 ge ^c2 e2|f2 fd B2 d2|f3 d =B2 G2|=e2 c2 g2 e2|_e2 c2 a2 f2|b4 f2 d2|B2 z2 z4' },
      C: { ch: 'D7|D7|Gm|Gm|C7|C7|F7|F7', m: '^f2 a2 z4|^f2 a2 d2 z2|g2 b2 z4|g2 b2 d2 z2|=e2 g2 z4|=e2 g2 c2 z2|f2 ec A2 c2|e2 z2 f2 z2' } },
    satz: {
      ein: { b: ['kbass', '1...5...1...5...'], c: [['stahl', 'x...X...x...X...', .5]] , d: 'j:..x...x.x.x...x.' },
      klari: { l: 'klarinette', b: ['kbass', '1...5...1...5.a.'], c: [['stahl', 'x...X...x...X...', .5]], d: 'b:..x.x.x...x.x.x. j:............x.x.', f: 'besen' },
      geige: { l: 'geige', b: ['kbass', 'lauf'], c: [['stahl', 'x...X...x...X...', .48], ['klavier', '..x...x.........|......x.....x...', .3]], d: 'y:x...x.x.x...x.x. b:....x.......x...', f: 'besen' },
      gitarre: { l: 'stahl', b: ['kbass', '1...5...1...5...'], c: [['ukulele', 'x...X...x...X...', .42]], d: 'b:....x.......x...' },
      alle: { l: 'klarinette&geige~', b: ['kbass', 'lauf'], c: [['stahl', 'x...X...x...X...', .48], ['blech', '......x.........|..x...x.........', .25]], d: 'k:x.......x....... y:x...x.x.x...x.x. s:....x..o....x..o', f: 'snare', cr: 1 } },
    form: 'A.ein A.klari A.geige B.klari C.gitarre A.gitarre B.geige C.klari A.alle B.alle' },

  // Fliegermarsch im Sechsachteltakt
  luft: { bpm: 172, takt: 12, k: -1, dreh: 2, laut: 0.72,
    teile: {
      A: { ch: 'F|F|Bb|C|F|Dm|Gm7 C7|F', m: 'c2 A F2 A|c3 f3|d2 B G2 B|c3 e3|f2 c A2 c|f3 a3|g2 f e2 d|f6' },
      B: { ch: 'Bb|C|Am|Dm|Bb|C|F|F7', m: 'b3 f2 d|g3 e3|a3 e2 c|f3 d3|d2 f b2 a|g2 e c2 e|f3 a3|f3 z3' },
      C: { ch: 'Db|Eb|F|F|Db|Eb|C|C7', m: '_a3 f3|g3 _e3|f3 c3|a6|_a3 _d3|_b3 g3|g3 e3|c6' } },
    satz: {
      start: { l: 'floete', b: ['tuba', '1.....5.....'], c: [['pizz', '..x.x...x.x.|....x.....x.', .4]], d: 's:o...o.o.o.o. t:x.....x.....' },
      marsch: { l: 'trompete', n: 'horn', b: ['tuba', '1.....5.....|1.....5...a.'], c: [['horn', '....x.....x.', .3], ['pizz', '....x.....x.', .35]], d: 'K:x.....x..... s:o...x.o.o.x. t:x.....x.....', cr: 1 },
      weit: { l: 'streicher&horn', b: ['cello_', '1-----5-----'], c: [['harfe', '0.1.2.3.4.3.', .42]], d: 'K:x...........|............ m:x...x.x...x.' },
      gleit: { l: 'okarina&glocke+', b: ['kbass', '1-----5-----'], c: [['harfe', '0.2.3.4.3.2.', .4], ['streicher', 'x-----------', .25]] },
      sieg: { l: 'trompete~&floete+', b: ['tuba', '1...1.5...5.'], c: [['streichkurz', 'x.x.x.x.x.x.', .18], ['blech', 'x---..x---..', .25]], d: 'K:x.....x..... s:x.o.x.x.o.x. t:x.x.x.x.x.x.', cr: 1 } },
    form: 'A.start A.marsch B.weit A.gleit C.weit B.marsch A.sieg C.gleit B.sieg A.marsch' },

  // Synthwave im All
  raum: { bpm: 94, k: 0, dreh: 3, laut: 0.97,
    teile: {
      I: { ch: 'Am|Am|F|G' },
      A: { ch: 'Am|F|C|G|Am|F|Dm7|E7sus4 E7', m: 'z2 e2 a3 g|f4 c4|z2 e2 g3 e|d6 z2|z2 e2 a3 b|c\'4 a4|f2 e2 d2 f2|e4 ^g4' },
      B: { ch: 'F|G|Em7|Am|F|G|A|A', m: 'c4 f2 a2|b4 g2 d2|g4 e2 B2|c6 z2|a4 f2 c2|d4 g2 b2|a8-|a4 z4' },
      C: { ch: 'Dm9|Dm9|Am9|Am9|Bbmaj7|Bbmaj7|E7sus4|E7' } },
    satz: {
      stille: { b: ['sub', '1---------------'], c: [['spieluhr', '0...4...3...5...|2...4.....3.....', .35], ['flaeche', 'x---------------', .42]] },
      fahrt: { l: 'synth', b: ['sbass', '1.1.8.1.1.1.8.1.'], c: [['flaeche', 'x---------------', .35], ['kalimba+', '..4...3...5...3.', .25]], d: 'k:x...x...x...x... c:....x.......x... h:..x...x...x...x.', f: 'tom', cr: 1 },
      theremin: { l: 'theremin', b: ['sbass', '1..1..1.8..1..5.'], c: [['epiano', '0.2.4.2.5.2.4.2.', .38], ['flaeche', 'x---------------', .3]], d: 'k:x.....x...x..... c:....x.......x... m:x.x.x.x.x.x.x.x.', f: 'tom' },
      stern: { l: 'glocke', b: ['sub', '1-------5-------'], c: [['epiano', 'x...............', .4], ['chor', 'x---------------', .3]], d: 'h:..x...x...x...x. k:x.......x.......' } },
    form: 'I.stille A.fahrt B.theremin C.stille A.stern B.fahrt I.stille A.theremin C.stille B.stern' },

  // Tango: ein Angebot, das man ablehnen kann
  basar: { bpm: 116, k: -1, dreh: 2, laut: 0.94,
    teile: {
      A: { ch: 'Dm|Dm|A7|A7|A7|A7|Dm|Dm', m: 'A2 d2 f2 ed|a4 f4|z e g2 _b2 ag|e6 z2|z ^c e2 g2 fe|_b4 a2 g2|f2 ed A2 d2|f4 z4' },
      B: { ch: 'Gm|Dm|A7|Dm|Gm|Dm|E7|A7', m: 'd3 g b2 a2|a3 f d4|e3 g ^c2 e2|f6 z2|b3 a g2 d2|f3 e d2 A2|^g3 e =B2 d2|^c4 z4' },
      C: { ch: 'D|D|A7|A7|Em7|A7|D|D7', m: '^f6 ed|a4 ^f2 d2|e6 ^c=B|A4 e4|g6 ^fe|=b4 a2 ^c2|d6 z2|z2 ^f2 a2 c2' } },
    satz: {
      ein: { b: ['kbass', '1.....5.1...5...'], c: [['klavier', 'X...x...x...x.x.', .4]], d: 'x:......x.......xx' },
      bando: { l: 'akkordeon', b: ['kbass', '1.....5.1...5.a.'], c: [['klavier', 'X...x...x...x.x.', .38], ['streichkurz', '....x...x...x...', .16]], d: 'r:x.....x.x...x... b:............x.xx' },
      geige: { l: 'geige', b: ['kbass', '1...1...1...5.a.'], c: [['akkordeon', 'x...x...x...x.x.', .24], ['nylon', '0.2.3.2.4.2.3.2.', .35]], d: 'r:x..x..x.x..x..x. x:..x...x...x...xx', f: 'snare' },
      dur: { l: 'klarinette&geige_', b: ['kbass', '1-----5-8-----5-'], c: [['nylon', 'x..x..x.x..x..x.', .45], ['streicher', 'x---------------', .22]], d: 'r:x..x..x...x...x. m:x.x.x.x.x.x.x.x.' },
      alle: { l: 'geige&akkordeon', b: ['kbass', '1.1.5.5.1.1.5.a.'], c: [['klavier', 'X...X...X...X.x.', .42], ['streichkurz', '..x...x...x...xx', .2]], d: 'k:x...x...x...x... s:......x.......xx x:..xx..xx..xx..xx', f: 'snare', cr: 1 } },
    form: 'A.ein A.bando B.geige C.dur A.geige B.bando C.bando A.alle B.alle' },

  // Klezmer beim Budget-Puzzle: Klarinette, Akkordeon und Tuba
  budget: { bpm: 126, k: -2, dreh: 2, laut: 0.8,
    teile: {
      I: { ch: 'D|D|Gm|D' },
      A: { ch: 'D|D|Gm|D|Cm|Cm|D|D', m: 'd3 _e ^f2 d2|a3 g ^f4|g2 b2 a2 g2|^f6 z2|g2 _ed c2 e2|g3 a g2 _e2|d2 _e^f a2 g2|^f4 d4' },
      B: { ch: 'Gm|Gm|D|D|Cm|Gm|D7|Gm', m: 'b2 bc\' b2 g2|d4 g4|a2 ab a2 ^f2|d6 z2|c2 _eg e2 c2|B2 dg d2 B2|A2 c_e d2 c2|B2 A2 G4', n: 'd4 d4|B4 d4|^f4 ^f4|A6 z2|G4 G4|G4 G4|^F4 ^F4|G4 G4' },
      C: { ch: 'Bb|F|Gm|D|Bb|F|Cm|D7', m: 'f6 d2|c4 A2 c2|d6 B2|A6 z2|f4 b4|a4 f2 c2|_e3 d c2 g2|^f8' } },
    satz: {
      ein: { b: ['tuba', '1.......5.......'], c: [['akkordeon', '....x.......x...', .3]], d: 'k:x.......x....... b:....x.......x...' },
      klar: { l: 'klarinette', b: ['tuba', '1.......5.......|1.......5...3...'], c: [['akkordeon', '....x.x.....x.x.', .28]], d: 'k:x.......x....... b:....x..x....x..x', f: 'besen' },
      geige: { l: 'geige', n: 'pizz', b: ['kbass', '1...5...1...5.a.'], c: [['akkordeon', '..x...x...x...x.', .26], ['pizz', '..x...x...x...x.', .3]], d: 'k:x.......x....... x:..x...x...x...xx', f: 'snare' },
      sanft: { l: 'akkordeon', b: ['cello_', '1-------5-------'], c: [['harfe', '0.2.3.2.4.2.3.2.', .35]], d: 'r:....x.......x... m:x.x.x.x.x.x.x.x.' },
      tanz: { l: 'klarinette&geige', b: ['tuba', '1...5...1...5.a.'], c: [['akkordeon', '..x...x...x...x.', .3], ['honky', '..x...x...x..xx.', .25]], d: 'k:x...x...x...x... s:..x..xx...x..xx. y:x...x...x...x...', f: 'snare', cr: 1 } },
    form: 'I.ein A.klar A.geige B.klar C.sanft B.tanz A.tanz C.geige A.sanft B.geige' },

  // Surf-Gitarre und Bongos: Die Schlange schleicht über den Campingplatz
  schlange: { bpm: 134, k: -1, dreh: 2, laut: 0.8,
    teile: {
      I: { ch: 'Dm|Dm|Eb|Dm' },
      A: { ch: 'Dm|Dm|Eb|Dm|Gm|Dm|A7|Dm', m: 'd2 a2 gf ef|d4 z2 A2|_e3 f g2 b2|a6 z2|g2 b2 ag fg|f2 a2 d4|^c2 e2 g2 b2|a2 ^c2 d4' },
      B: { ch: 'Gm|C7|F|Dm|Gm|A7|Dm|A7', m: "b3 a g2 d2|c2 e2 g4|a3 g f2 c2|d6 z2|b2 d2 g2 ba|g2 e2 ^c4|d2 f2 a2 d'2|^c'4 a4" },
      C: { ch: 'Bb|C|Dm|Dm|Bb|C|A7sus4|A7', m: 'f4 d4|e4 g4|a6 gf|d6 z2|f2 d2 B4|e2 c2 G4|A4 d4|^c6 z2' } },
    satz: {
      ein: { b: ['kbass', '1.....5.1...8.5.'], c: [['daempf', '0.2.3.2.4.2.3.2.', .4]], d: 'g:x..x..x.x..x..x. G:......x.......x.' },
      surf: { l: 'surf', b: ['ebass', '1.1.5.5.8.8.5.a.'], c: [['stahl', '..x...x...x..xx.', .4]], d: 'k:x.....x.x....... s:....x..x....x... y:x...x...x...x...', f: 'tom', cr: 1 },
      schleich: { l: 'klarinette', b: ['kbass', '1.....5.1...8.5.'], c: [['marimba', '0.2.3.2.4.2.3.2.', .4]], d: 'g:x..x..x.x..x..x. G:......x.......x. m:x.x.x.x.x.x.x.x.', f: 'conga' },
      weit: { l: 'floete', b: ['kbass', '1-------5-----a.'], c: [['nylon', '0.2.4.3.5.3.4.2.', .42], ['streicher', 'x---------------', .22]], d: 'g:x.....x.x.....x. m:x.x.x.x.x.x.x.x.', f: 'conga' },
      alle: { l: 'surf&klarinette', b: ['ebass', '1.1.5.5.8.8.5.a.'], c: [['orgel', '..x...x...x..xx.', .22], ['stahl', '..x...x...x...x.', .38]], d: 'k:x..x..x.x..x.... s:....x..x....x..o t:x.x.x.x.x.x.x.x.', f: 'tom', cr: 1 } },
    form: 'I.ein A.schleich A.surf B.surf C.weit A.schleich B.alle C.weit A.alle B.schleich' },
  // Disco am Flipperautomaten: Oktavbass, Streicher und Bläserstöße
  flipper: { bpm: 122, k: -1, dreh: 3, laut: 0.78,
    teile: {
      I: { ch: 'Dm7|Dm7|G7|A7' },
      A: { ch: 'Dm7|G7|Cmaj7|Fmaj7|Bbmaj7|Gm7|A7|A7', m: 'd2 za f2 ed|=B2 d2 g2 z2|e2 zg e2 dc|A2 c2 f2 z2|d2 zf d2 cB|G2 B2 d2 f2|e2 ^c2 A2 ^c2|e4 z4' },
      B: { ch: 'Bb|C|Am7|Dm7|Bb|C|A7|Dm7', m: 'f3 d f2 a2|g3 e c4|e2 ec A2 c2|d6 z2|f3 d f2 b2|a2 g2 e2 g2|a2 g2 e2 ^c2|d4 z4', n: 'd4 B4|e4 c4|c4 A4|A6 z2|d4 f4|e4 c4|^c4 A4|A4 z4' },
      C: { ch: 'Gm7|Gm7|Dm7|Dm7|Em7b5|A7|Dm7|A7', m: 'z2 d2 f2 g2|b4 g4|a2 f2 d4|z8|z2 e2 g2 b2|a4 ^c4|d4 f4|e4 z4' } },
    satz: {
      ein: { b: ['slap', '1.8.1.8.1.8.1.8.'], c: [['clav', '..x..x.x..x..x..', .34]], d: 'k:x...x...x...x... o:..x...x...x...x.' },
      streicher: { l: 'streicher+&geige', b: ['slap', '1.8.1.8.1.8.5.a.'], c: [['clav', '..x..x.x..x..x..', .32], ['blech', '..............x.|x..x............', .24]], d: 'k:x...x...x...x... c:....x.......x... o:..x...x...x...x.', f: 'tom', cr: 1 },
      blech: { l: 'trompete', n: 'posaune', b: ['slap', '1.8.1.8.1.8.5.a.'], c: [['epiano', 'x..x..x...x.....', .34], ['streicher', 'x---------------', .2]], d: 'k:x...x...x...x... s:....x.......x..o o:..x...x...x...x. t:x.xxx.xxx.xxx.xx', f: 'snare', cr: 1 },
      vibes: { l: 'vibes', b: ['ebass', '1.....1.5...8.a.'], c: [['epiano', 'x-----..x-----..', .36], ['clav', '....x..x....x..x', .24]], d: 'k:x.......x....... c:....x.......x... h:x.x.x.x.x.x.x.x. g:..x..x....x..x..', f: 'conga' },
      floete: { l: 'floete', b: ['slap', '1.8.1.8.1.8.1.8.'], c: [['clav', '..x..x.x..x..x..', .32], ['streicher', 'x---------------', .2]], d: 'k:x...x...x...x... o:..x...x...x...x. g:x..x..x...x.x...', f: 'conga' } },
    form: 'I.ein A.streicher B.blech C.vibes A.floete B.streicher I.ein C.floete A.vibes B.blech' },

  // Funk für den Tresorknacker
  tresor: { bpm: 104, k: -2, sw16: .12, dreh: -2, laut: 1.03,
    teile: {
      I: { ch: 'Gm7|Gm7|C9|D7' },
      A: { ch: 'Gm7|Gm7|C9|C9|Gm7|Gm7|Eb7|D7', m: 'G2 z B d2 z2|c/^c/d- d2 B2 z2|G2 z B =e2 z2|d2 c2 z4|G2 z B d2 z2|f/^f/g- g2 d2 z2|_d2 B2 G2 E2|^F2 A2 c2 z2' },
      B: { ch: 'Ebmaj7|F|Dm7|Gm7|Ebmaj7|F|Am7b5|D7', m: 'g3 f d2 B2|c2 A2 F4|f3 e c2 A2|B2 G2 D4|g3 f d2 g2|a2 f2 c4|e2 c2 A2 c2|d2 ^f2 a2 z2' },
      C: { ch: 'Cm7|Cm7|Gm7|Gm7|Cm7|Cm7|D7|D7', m: 'z4 e z d z|c2 z2 z4|z4 d z c z|B2 z2 z4|z4 g z f z|e2 z2 c2 z2|d2 z2 ^f2 z2|a2 z2 z4' } },
    satz: {
      schleich: { b: ['slap', '1.....1.8..7..5.|1.....1...3.4.a.'], d: 'k:x.....x......... h:x.x.x.x.x.x.x.x. r:....x.......x...' },
      funk: { l: 'sax', b: ['slap', '1.....1.8..7..5.|1.....1...3.4.a.'], c: [['clav', 'x..x..x...x..x..|..x..x.x..x..x.x', .4]], d: 'k:x.....x...x..... s:....x..o.o..x..o h:xoxoxoxoxoxoxoxo', f: 'snare' },
      blech: { l: 'trompete~', b: ['slap', '1..1..8...1..5a.'], c: [['clav', 'x..x..x...x..x..|..x..x.x..x..x.x', .36], ['epiano', 'x---------------', .32]], d: 'k:x..x..x...x..... s:....x..o.o..x..o o:..x...x...x...x. t:x...x...x...x...', f: 'tom', cr: 1 },
      leise: { l: 'pizz&vibes', b: ['kbass', '1.....1.5.....5.'], c: [['epiano', 'x-........x-....', .38]], d: 'x:x..x..x...x.x... r:....x.......x...' },
      floete: { l: 'floete', b: ['slap', '1.....1.8..7..5.|1.....1...3.4.a.'], c: [['clav', 'x..x..x...x..x..', .34], ['streicher', 'x---------------', .18]], d: 'k:x.....x...x..... c:....x.......x... h:xoxoxoxoxoxoxoxo g:..x..x....x..x..', f: 'conga' } },
    form: 'I.schleich A.funk B.blech C.leise A.floete I.schleich B.funk C.leise A.blech B.floete' },

  // Rock mit Faxgeräusch
  fax: { bpm: 140, k: 1, dreh: 2, laut: 0.77,
    teile: {
      I: { ch: 'E5|E5|F5|E5' },
      A: { ch: 'E5|E5|F5|E5|E5|G5|F5|B7', m: 'E2 E=F G2 E2|B2 AG E4|=F2 FG A2 F2|G2 =F2 E4|E2 E=F G2 B2|d2 cB G4|c2 A2 =F2 =F2|B4 ^d4' },
      B: { ch: 'Am|G|C|B7|Am|G|F|B7', m: 'e2 e2 c2 A2|d2 d2 B2 G2|e2 g2 e2 c2|^d6 z2|a2 a2 e2 c2|b2 g2 d2 B2|a2 =f2 c2 A2|B2 ^d2 f2 z2' },
      C: { ch: 'Em|Cmaj7|Am6|B7|Em|Cmaj7|Am6|B7', m: 'B8|g4 e4|f4 e2 c2|^d6 z2|e8|b4 g4|a4 f2 e2|^d4 B4' } },
    satz: {
      riff: { b: ['ebass', '1.1..11.1.1..7a.'], c: [['zerr', 'x-..x-..x-..x.x.', .28]], d: 'k:x.x...x.x.x..... s:....x.......x... h:x.x.x.x.x.x.x.x. x:..xx..x...xx.xx.' },
      rock: { l: 'surf', b: ['ebass', '1.1..11.1.1..7a.'], c: [['zerr', 'x-..x-..x-..x.x.', .26]], d: 'k:x.x...x.x.x..... s:....x.......x..o o:x...x...x...x...', f: 'tom', cr: 1 },
      orgel: { l: 'orgel&zerr_', b: ['ebass', '1.1.1.1.1.1.5.a.'], c: [['zerr_', 'x---....x---....', .24], ['orgel', '....x.......x...', .25]], d: 'k:x..x..x.x..x..x. s:....x.......x... o:x...x...x...x...', f: 'snare', cr: 1 },
      papier: { l: 'warm', b: ['ebass', '1-------5-------'], c: [['daempf', '0.0.1.0.2.0.1.0.', .45], ['chor', 'x---------------', .25]], d: 'j:x.xx.x.xx.xx.xx. k:x.......x....... r:....x.......x...', f: 'tom' } },
    form: 'I.riff A.rock B.orgel A.riff C.papier B.rock I.riff A.orgel C.papier B.orgel' },

  // Orchester gegen die Krake, die Erkennungsmelodie kehrt in Moll zurück
  krake: { bpm: 138, k: -3, dreh: 2, laut: 0.64,
    teile: {
      I: { ch: 'Cm|Ab|Fm|G' },
      A: { ch: 'Cm|Ab|Fm|G|Cm|G7|Ab Fm|G7', m: 'G2 cd e2 dc|A3 c e4|f2 ed c2 df|d6 G2|G2 cd e2 g2|=b2 g2 d3 f|e2 dc A2 f2|=B6 z2' },
      B: { ch: 'Ab|Bb|Gm|Cm|Ab|Bb|Cm|C7', m: 'a3 g e2 c2|b3 a f2 d2|b3 a g2 d2|e6 z2|e2 a2 c\'3 b|f2 b2 d\'3 b|c\'6 g2|=e4 b4' },
      C: { ch: 'Fm|Fm|Cm|Cm|D7|D7|G7|G7', m: 'c6 A2|f4 c4|e6 c2|g4 e4|^f6 d2|=a4 ^f4|g6 =b2|d4 z4' },
      D: { ch: 'C|Am|F|G|C|E7|F Fm|G', m: 'G2 c=d =e2 dc|=A3 c =e4|f2 =ed c2 d=e|d6 G2|G2 c=d =e2 g2|^g2 =e2 =b3 =a|=a2 gf _a2 f2|g6 z2' } },
    satz: {
      unheil: { b: ['cello_', '1.1.1.1.1.1.1.1.'], c: [['streichkurz', '0.0.1.0.2.0.1.0.', .35], ['chor', 'x---------------', .3]], d: 'K:x.......x..x.... T:..........x.x.x.' },
      blech: { l: 'trompete&horn', b: ['cello_', '1.1.1.1.1.1.1.a.'], c: [['streichkurz', '0.1.2.1.3.1.2.1.', .32], ['blech', 'x---....x---....', .22]], d: 'K:x.....x.x....... s:....x..oo...x.oo C:x...............|................', f: 'tom' },
      voll: { l: 'trompete&streicher', n: 'horn', b: ['posaune_', '1...1.1.1...5.a.'], c: [['streichkurz', '0.1.2.1.3.1.2.1.', .3], ['chor', 'x---------------', .35], ['pauke__', '0.......0...0.0.', .5]], d: 'K:x..x..x.x..x..x. s:....x.......x... t:x.x.x.x.x.x.x.x.', f: 'tom', cr: 1 },
      orgel: { l: 'kirche', b: ['cello_', '1-------5-------'], c: [['kirche', 'x---------------', .25], ['pizz', '0.2.3.2.4.2.3.2.', .35]], d: 'K:x............... T:............x.x.' },
      hoffnung: { l: 'horn&streicher', b: ['cello_', '1-----5-8-----5-'], c: [['harfe', '0.1.2.3.4.3.2.1.', .4], ['chor', 'x---------------', .3]], d: 'K:x.......x....... s:o.o.x.o.o.o.x.oo t:....x.......x...', f: 'snare', cr: 1 } },
    form: 'I.unheil A.blech B.voll C.orgel A.voll I.unheil D.hoffnung B.blech C.unheil A.voll' }
};
for (const L of LEVELS) if (Snd.songs[L.id]) L.song = L.id; // das Stück hängt am Level, nicht an seiner Nummer
