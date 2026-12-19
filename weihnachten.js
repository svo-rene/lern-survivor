'use strict';
// 🎄 Weihnachtsspezial – Escape-Spiel im Dezember 2026: Physik Klasse 7 (15.12.2026) und Informatik LK 11 / LK 12
// (LK: der Schneemann Frostbert hat den Weihnachtsmann eingesperrt).
// In jeder Welt ist ein Geschenkpaket versteckt. Wer es findet und die Frage richtig beantwortet, bekommt eine Zahl.
// Die Gruppe addiert die Zahlen aller drei Welten (die Summe zeigt das Spiel NICHT an).
// - Drei Lernbereiche (Varianten in V unten, je eigene Zahlen, Zeiten, Fragen und eigener Speicher):
//   „Weihnachtsspezial“ (Physik, ?bereich=weihnachten), „Weihnachtsspezial LK 11“ und „… LK 12“ (Informatik,
//   ?bereich=weihnachten-lk11 bzw. ?bereich=weihnachten-lk12; LK: Paket nach 15 s, Pfeil nach 45 s, damit eine Gruppe in 5–8 min fertig ist).
// - Die Lernbereiche gibt es nur vom 15.12.2026 bis 6.1.2027 – oder immer mit ?paket-test=1.
//   Davor/danach ist alles wie sonst: Der Bereich fehlt, kein Paket, nichts ändert sich.
// - Testmodus ?paket-test=1: kurze Zeiten, eigener Speicher (echte Funde bleiben unberührt), Knopf „Pakete zurücksetzen“.
// - ?paket-reset=1 löscht die gefundenen Zahlen auf diesem Gerät (z. B. bevor die nächste Gruppe das iPad bekommt).
// - Im Weihnachtsspezial kann man die Startwelt wählen, damit sich eine Gruppe die Welten aufteilen kann.
// - Der Endboss einer Welt kommt erst, wenn das Paket dieser Welt gefunden ist (bis dahin wird es auch nicht schwerer).
// Nach Weihnachten kann die Datei bleiben (Datumssperre) oder samt <script>-Zeile in index.html und Eintrag in kurs.js weg.
window.XM = (() => {
  const URLQ = new URLSearchParams(location.search);
  const TEST = URLQ.get('paket-test') === '1';
  const now = new Date();
  const ON = TEST || (now >= new Date(2026, 11, 15) && now < new Date(2027, 0, 7));
  const MIN_D = 900;   // Abstand zum Spieler: deutlich außerhalb des Bildes (man sieht etwa ±550)
  // Varianten je Lernbereich-id. suf: Endung des Speicherschlüssels · zahl: Zahl je Welt · t: Zeiten in Sekunden echter Spielzeit
  // (Pausenmenü zählt nicht): Paket erscheint, Pfeil nach … Suchzeit ohne Fund, Pfeil nach neuem Platz · kurs: Lernbereiche,
  // deren Fragen (Kisten, Lernstationen) und Hefter mitgenutzt werden · fragen: je Welt, die erste Antwort ist die richtige (wird gemischt)
  const T_TEST = {show: 6, arrow: 20, arrow2: 10};
  const V = {};
  V.weihnachten = {suf: '', zahl: [2, 3, 4], t: {show: 30, arrow: 180, arrow2: 60}, kurs: ['kraefte'],
   stufe: 'Escape-Spiel: In jeder Welt ist ein 🎁 Geschenkpaket versteckt · Fragen wie bei Kräfte', fragen: [
    [ // Welt 1 – Gewichtskraft und Federn
      {q: 'Der Weihnachtsmann hebt ein Geschenk mit der Masse 2 kg. Wie groß ist seine Gewichtskraft?', a: ['20 N', '2 N', '200 N', '0,2 N']},
      {q: 'Eine Feder der Paketwaage dehnt sich bei 1 N um 2 cm. Wie weit dehnt sie sich bei 3 N?', a: ['6 cm', '3 cm', '5 cm', '1,5 cm']},
      {q: 'Mit welchem Gerät misst der Wichtel die Kraft, mit der er am Schlitten zieht?', a: ['Federkraftmesser', 'Thermometer', 'Lineal', 'Uhr']},
    ],
    [ // Welt 2 – Hebel und Reibung
      {q: 'Ein Wichtel (300 N) sitzt 2 m vom Drehpunkt einer Wippe entfernt. Wie weit vom Drehpunkt muss sich ein Rentier (600 N) auf die andere Seite setzen, damit die Wippe im Gleichgewicht ist?', a: ['1 m', '2 m', '4 m', '0,5 m']},
      {q: 'Warum streut man im Winter Splitt auf vereiste Gehwege?', a: ['Die Reibung wird größer', 'Die Reibung wird kleiner', 'Die Gewichtskraft wird kleiner', 'Das Eis wird magnetisch']},
      {q: 'Ein Rentier zieht einen schweren Schlitten. Wann muss es die größte Kraft aufbringen?', a: ['Beim Losziehen aus dem Stand', 'Wenn der Schlitten schon gleichmäßig rutscht', 'Es ist immer gleich viel']},
    ],
    [ // Welt 3 – Magnetismus und Elektrostatik
      {q: 'Welcher Gegenstand vom Weihnachtsbaum wird von einem Magneten angezogen?', a: ['Ein Stahlhaken', 'Alufolie', 'Ein Holzstern', 'Eine Glaskugel']},
      {q: 'Zwei Magnete werden mit den Nordpolen aneinander gehalten. Was passiert?', a: ['Sie stoßen sich ab', 'Sie ziehen sich an', 'Es passiert nichts']},
      {q: 'Ein Luftballon wird am Weihnachtspulli gerieben und zieht danach Papierschnipsel an. Warum?', a: ['Er ist elektrisch geladen', 'Er ist magnetisch geworden', 'Er ist leichter geworden', 'Er ist warm geworden']},
    ],
  ]};
  const FROST = '⛄ Der Schneemann <b>Frostbert</b> hat den Weihnachtsmann eingesperrt! Das Schloss öffnet nur die Summe der drei Zahlen aus den Paketen. ';
  V['weihnachten-lk11'] = {suf: '_lk11', zahl: [1, 2, 3], t: {show: 15, arrow: 45, arrow2: 20}, kurs: ['technik', 'algo', 'rekursion', 'ki'], story: FROST,
   stufe: 'Escape-Spiel gegen Frostbert: In jeder Welt ist ein 🎁 Geschenkpaket versteckt · Fragen aus Technischer Informatik, Algorithmen, Rekursion, KI', fragen: [
    [ // Welt 1 – Technische Informatik
      {q: 'Frostbert hat das Tor mit dem Binärcode `1011 0101` verriegelt. Welche Hexadezimalzahl ist das?', a: ['B5', 'A5', 'B3', '5B']},
      {q: 'Frostberts 8-Bit-Thermometer zeigt im Zweierkomplement `1111 1110`. Welche Temperatur ist gemeint?', a: ['−2 °C', '254 °C', '−126 °C', '−1 °C']},
      {q: 'Die Tür zur Wichtelwerkstatt öffnet nur, wenn genau einer der beiden Schalter A und B eingeschaltet ist. Welches Gatter steckt dahinter?', a: ['XOR', 'AND', 'OR', 'NAND']},
    ],
    [ // Welt 2 – Algorithmen, Komplexität, Rekursion
      {q: 'Frostbert sucht einen Namen in der sortierten Wunschliste mit 1024 Einträgen – mit binärer Suche. Wie viele Vergleiche braucht er höchstens?', a: ['etwa 10', 'etwa 100', 'etwa 512', 'etwa 1024']},
      {q: 'Frostbert sortiert 1000 Geschenke mit Selectionsort (Laufzeit O(n²)) in 4 Sekunden. Wie lange braucht er ungefähr für 2000 Geschenke?', a: ['16 s', '8 s', '4 s', '6 s']},
      {q: 'Die rekursive Funktion `f(n)` gibt für n = 0 den Wert 0 zurück, sonst `n + f(n - 1)`. Was liefert `f(4)`?', a: ['10', '4', '24', '0']},
    ],
    [ // Welt 3 – KI, Projektmanagement, Datenbanken
      {q: 'Die Wichtel zeigen einer KI 10 000 Fotos, auf denen jeweils dabeisteht, ob „Geschenk“ oder „Kohle“ zu sehen ist. Welche Art des Lernens ist das?', a: ['Überwachtes Lernen', 'Unüberwachtes Lernen', 'Bestärkendes Lernen', 'Gar kein Lernen']},
      {q: 'Das Wichtelteam arbeitet nach Scrum. Wie heißt der kurze, feste Arbeitsabschnitt (z. B. zwei Wochen), an dessen Ende ein nutzbares Zwischenergebnis steht?', a: ['Sprint', 'Meilenstein', 'Wasserfall', 'Backlog']},
      {q: 'Tabelle `geschenk(name, gewicht)`. Welche Abfrage liefert die Namen aller Geschenke, die schwerer als 5 kg sind?', a: ['`SELECT name FROM geschenk WHERE gewicht > 5`', '`SELECT * FROM geschenk`', '`SELECT name WHERE gewicht > 5 FROM geschenk`', '`SELECT gewicht FROM geschenk WHERE name > 5`']},
    ],
  ]};
  V['weihnachten-lk12'] = {suf: '_lk12', zahl: [4, 5, 7], t: {show: 15, arrow: 45, arrow2: 20}, kurs: ['daten', 'datenbank', 'sicherheit', 'automaten', 'netze'], story: FROST,
   stufe: 'Escape-Spiel gegen Frostbert: In jeder Welt ist ein 🎁 Geschenkpaket versteckt · Fragen aus Datenstrukturen, Datenbanken, Sicherheit, Automaten, Netzen', fragen: [
    [ // Welt 1 – Datenstrukturen, Backtracking
      {q: 'Frostbert legt die Geschenke A, B und C nacheinander auf einen Stapel (Stack) und nimmt dann zwei wieder herunter. Welches liegt jetzt oben?', a: ['A', 'B', 'C', 'Der Stapel ist leer']},
      {q: 'In welcher Reihenfolge liefert die Inorder-Traversierung die Werte eines binären Suchbaums?', a: ['Aufsteigend sortiert', 'Absteigend sortiert', 'Ebene für Ebene', 'In der Reihenfolge des Einfügens']},
      {q: 'Frostbert sucht mit Backtracking einen Weg durch sein Eislabyrinth. Was tut er in einer Sackgasse?', a: ['Zur letzten Abzweigung zurückgehen und den nächsten Weg probieren', 'Die Suche ganz abbrechen', 'Wieder ganz am Start beginnen', 'Stehen bleiben und warten']},
    ],
    [ // Welt 2 – Graphen, SQL
      {q: 'Vom Nordpol N führt ein Weg nach A (3 km) und einer nach B (7 km), außerdem ein Weg von A nach B (2 km). Welche Länge hat der kürzeste Weg von N nach B, den Dijkstra findet?', a: ['5 km', '7 km', '3 km', '12 km']},
      {q: 'Welche Datenstruktur verwendet die Breitensuche für die Knoten, die als Nächstes besucht werden?', a: ['Schlange (Queue)', 'Stapel (Stack)', 'Binärer Suchbaum', 'Adjazenzmatrix']},
      {q: 'Tabelle `wunsch(kind, geschenk)`. Welche Abfrage zählt, wie viele Wünsche jedes Kind hat?', a: ['`SELECT kind, COUNT(*) FROM wunsch GROUP BY kind`', '`SELECT COUNT(*) FROM wunsch`', '`SELECT kind, geschenk FROM wunsch ORDER BY kind`', '`SELECT kind FROM wunsch WHERE COUNT(*) > 1`']},
    ],
    [ // Welt 3 – Kryptologie, Automaten
      {q: 'Frostbert verschlüsselt mit der Caesar-Chiffre, Schlüssel 3 (A → D). Wie lautet der Klartext zu `HLV`?', a: ['EIS', 'KOY', 'HJT', 'SEI']},
      {q: 'Ein Wichtel will dem Weihnachtsmann heimlich eine Nachricht mit RSA schicken, die Frostbert nicht lesen kann. Mit welchem Schlüssel verschlüsselt der Wichtel?', a: ['Mit dem öffentlichen Schlüssel des Weihnachtsmanns', 'Mit dem privaten Schlüssel des Weihnachtsmanns', 'Mit seinem eigenen privaten Schlüssel', 'Mit Frostberts öffentlichem Schlüssel']},
      {q: 'Ein endlicher Automat über dem Alphabet {a, b} akzeptiert genau die Wörter, die auf `b` enden. Welches Wort akzeptiert er?', a: ['`aab`', '`aba`', '`bba`', '`ba`']},
    ],
  ]};
  let C = V.weihnachten;   // aktuelle Variante (wird mit dem gewählten Lernbereich gesetzt)
  const KEY = () => (TEST ? 'ls_paket_test' : 'ls_paket_2026') + C.suf;
  const T = () => TEST ? T_TEST : C.t;

  // ---------- Speicher (nur dieses Gerät) ----------
  // found: Zahl je Welt (1–3) · q: nächste Frage je Welt (reihum) · t: Suchzeit je Welt über alle Runden (für den Pfeil, auch nach dem Sterben)
  const load = () => { try { return Object.assign({found: {}, q: {}, t: {}}, JSON.parse(localStorage.getItem(KEY()) || '{}')); } catch (e) { return {found: {}, q: {}, t: {}}; } };
  const save = d => { try { localStorage.setItem(KEY(), JSON.stringify(d)); } catch (e) {} };
  if (URLQ.get('paket-reset') === '1') {   // löscht alle Varianten
    try { for (const k in V) { localStorage.removeItem('ls_paket_2026' + V[k].suf); localStorage.removeItem('ls_paket_test' + V[k].suf); } } catch (e) {}
    URLQ.delete('paket-reset'); history.replaceState(null, '', location.pathname + (URLQ.toString() ? '?' + URLQ : '') + location.hash);
  }
  const solved = w => load().found[w + 1] !== undefined;

  // ---------- Lernbereiche: Fragen und Hefter der Lernbereiche in kurs (Physik: wie „Kräfte“) ----------
  if (ON && window.KURS) for (const id in V) {
    const ks = V[id].kurs; if (!ks.every(k => window.KURS[k])) continue;
    window.KURS[id] = {stufe: V[id].stufe, fragen: ks.length === 1 ? window.KURS[ks[0]].fragen : [].concat(...ks.map(k => window.KURS[k].fragen))};
    const H = (window.HEFT = window.HEFT || {});
    Object.defineProperty(H, id, {get: () => [].concat(...ks.map(k => H[k] || [])), enumerable: true});
  }
  const active = () => { const v = ON && typeof choice !== 'undefined' && choice.area && V[choice.area.id]; if (v) C = v; return !!v; };

  // ---------- Aussehen: Fenster und Knöpfe (groß, für Touch) ----------
  const css = document.createElement('style');
  css.textContent = `
#ovGift .box{border:2px solid #fbbf24;box-shadow:0 0 30px #fbbf2455;text-align:center}
#ovGift h1{font-size:26px;margin:0 0 6px}
#giftQ{font-size:21px;font-weight:700;line-height:1.4;margin:10px 0 14px;text-align:left}
#giftAns{display:grid;gap:10px}
@media (min-width:700px){ #giftAns{grid-template-columns:1fr 1fr} }
#giftAns button{min-height:68px;padding:14px 16px;font:inherit;font-size:20px;font-weight:700;border-radius:14px;border:2px solid var(--line);background:#0e1914;color:var(--ink);cursor:pointer;touch-action:manipulation}
#giftAns button:active{background:#1f3a2c}
#giftRes{display:none} #giftRes p{font-size:19px;line-height:1.45}
#giftRes .zahl{font-size:30px;font-weight:900;color:var(--acc);margin:12px 0}
#giftRes.ok h1{color:var(--ok)} #giftRes.bad h1{color:var(--bad)}
#giftGo{font-size:21px;padding:16px}
#xmasBox{display:none;margin:10px 0 0;padding:10px 12px;border:2px solid #fbbf24;border-radius:12px;background:#3a1414aa;font-size:16px;line-height:1.45}
#xmasBox.on{display:block}
#xmasBox b{color:var(--acc)}
.xfound{font-weight:800;font-size:17px}
#selMap .card.xw{cursor:pointer}
#selMap .card.xw .ok{color:var(--ok);font-weight:800}`;
  document.head.appendChild(css);
  function buildOverlay() {
    if (document.getElementById('ovGift')) return;
    const d = document.createElement('div'); d.className = 'ov'; d.id = 'ovGift';
    d.innerHTML = `<div class="box">
  <div id="giftAsk"><h1>🎁 Du hast das Geschenkpaket gefunden!</h1><p class="hint" id="giftInfo"></p><div id="giftQ"></div><div id="giftAns"></div></div>
  <div id="giftRes"><h1 id="giftH"></h1><div id="giftTxt"></div><button class="btn go" id="giftGo"></button></div>
</div>`;
    document.body.appendChild(d);
    document.getElementById('giftAns').addEventListener('click', e => { const b = e.target.closest('button'); if (b) answer(+b.dataset.i); });
    document.getElementById('giftGo').onclick = () => { if (mode === 'gift') { document.getElementById('giftGo').blur(); resume(); } };
    addEventListener('keydown', e => {
      if (mode !== 'gift') return;
      if (!A) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.getElementById('giftGo').click(); } return; }
      const i = '1234'.indexOf(e.key); if (i >= 0 && i < A.opts.length) answer(i);
    });
  }

  // ---------- Spiel ----------
  // G.xg: Zustand des Pakets in der aktuellen Welt: {clock, moved (Zeit des letzten Platzwechsels), gift: {x, y} | null, done}
  function begin() {
    G.xmas = active(); if (!G.xmas) return;
    buildOverlay();
    const k = Math.max(0, Math.min(2, choice.world || 0));
    if (k > 0) {   // direkt in Welt 2 oder 3: Welt wechseln und einen Vorsprung geben (sonst ist die Figur dort zu schwach)
      const p = G.p, kn = [0, 3, 8][k]; G.world = k; R3.setWorld(k); setupWorld(); SND.music(k);
      const w = p.w[G.cls.weapon]; w.lvl += 3 * k; G.level = 1 + 4 * k; G.need = xpNeed(G.level);
      G.know += kn; p.dmg += KNOW.dmg * kn; p.maxHp += KNOW.hp * kn + 25 * k; p.hp = p.maxHp; G.gold += 25 * k; G.pending = k;
      setTimeout(() => toast(`${WORLDS[k].icon} Start in Welt ${k + 1}: Vorsprung – Waffe Stufe ${w.lvl}, 🧠 ${G.know} Wissen, ${G.gold} 🪙`), 300);
    }
    worldStart();
  }
  function worldStart() { G.xg = {clock: 0, moved: 0, gift: null, done: solved(G.world), told: false, base: load().t[G.world] || 0}; }
  // Endboss wartet, solange das Paket dieser Welt noch nicht gefunden ist
  const hold = () => !!(G && G.xmas && G.xg && !G.xg.done && !G.endless);
  const wait = () => hold() && G.wt >= WORLD_T;
  // Solange das Paket versteckt ist, wird es nicht schwerer: Schwierigkeitszeit bleibt bei 60 s stehen (Gegner wie kurz vor dem ersten Endboss)
  const calm = () => hold() && G.st >= 60;
  function clock(dt, m) {
    const X = G.xg; if (!X || !(m === 'play' || m === 'quiz' || m === 'pick' || m === 'gift')) return;
    const s0 = Math.floor(X.clock); X.clock += dt;
    if (!X.done && X.gift && Math.floor(X.clock) !== s0) { const d = load(); d.t[G.world] = Math.round(X.base + X.clock - T().show); save(d); }   // Suchzeit merken
  }
  function spot(avoid) {
    const p = G.p, others = [...G.chests, ...G.stations];
    for (const minD of [MIN_D, 700, 500]) for (let k = 0; k < 300; k++) {
      const x = (Math.random() * 2 - 1) * (R3.ARENA - 160), y = (Math.random() * 2 - 1) * (R3.ARENA - 160);
      if (Math.hypot(x - p.x, y - p.y) < minD || R3.blocked(x, y, 50)) continue;
      if (avoid && Math.hypot(x - avoid.x, y - avoid.y) < 600) continue;
      if (others.some(o => Math.hypot(o.x - x, o.y - y) < 90)) continue;
      return {x, y};
    }
    return {x: -Math.sign(p.x || 1) * (R3.ARENA - 300), y: -Math.sign(p.y || 1) * (R3.ARENA - 300)};
  }
  function tick() {
    const X = G.xg; if (!X || X.done) return;
    if (!X.gift) { if (X.clock >= T().show) { X.gift = spot(); X.moved = X.clock; toast('🎁 Irgendwo in dieser Welt ist ein Geschenkpaket versteckt – sucht es!'); SND.play('elite'); } return; }
    if (!X.told && arrowOn()) { X.told = true; toast('🎁 Der Pfeil am Rand zeigt euch den Weg zum Paket!'); }
    const p = G.p, g = X.gift; if (Math.hypot(g.x - p.x, g.y - p.y) < 34) open();
  }
  // Pfeil: frühestens nach T.arrow ohne Fund; ist das Paket nach falscher Antwort weggeflogen, erst T.arrow2 nach dem neuen Platz
  const arrowOn = () => { const X = G.xg; return !!(X && X.gift && X.base + X.clock >= T().arrow && (!X.flew || X.clock - X.moved >= T().arrow2)); };

  // ---------- Frage am Paket ----------
  let A = null;
  function open() {
    mode = 'gift'; joy = null; SND.play('station');
    const w = G.world, d = load(); if (d.q[w] === undefined) d.q[w] = Math.floor(Math.random() * 3);
    const f = C.fragen[w][d.q[w] % 3]; save(d);
    A = {w, f, opts: f.a.map((t, i) => ({t, ok: i === 0})).sort(() => Math.random() - .5), t0: performance.now()};
    document.getElementById('giftInfo').textContent = `${WORLDS[w].icon} Welt ${w + 1} · Beantworte die Frage richtig, dann bekommt ihr eine Zahl. Das Spiel ist so lange angehalten.`;
    document.getElementById('giftQ').innerHTML = fmt(f.q);
    document.getElementById('giftAns').innerHTML = A.opts.map((o, i) => `<button data-i="${i}">${fmt(o.t)}</button>`).join('');
    document.getElementById('giftAsk').style.display = ''; document.getElementById('giftRes').style.display = 'none';
    show('ovGift');
  }
  function answer(i) {
    if (!A || performance.now() - A.t0 < 600) return;   // kein versehentliches Antippen direkt nach dem Hineinlaufen
    const o = A.opts[i], w = A.w, d = load(), X = G.xg; A = null;
    d.q[w] = (d.q[w] || 0) + 1;   // nächster Fund in dieser Welt: andere Frage (reihum)
    const res = document.getElementById('giftRes');
    if (o.ok) {
      d.found[w + 1] = C.zahl[w]; save(d); X.done = true; X.gift = null; SND.play('right');
      if (G.wt > WORLD_T - 12) G.wt = WORLD_T - 12;   // Endboss kommt erst ein paar Sekunden später, mit Warnung
      res.className = 'ok'; document.getElementById('giftH').textContent = '🎉 Richtig!';
      document.getElementById('giftTxt').innerHTML = `<p class="zahl">🎁 Zahl aus Welt ${w + 1}: ${C.zahl[w]} – schreibt sie auf!</p><p>Addiert die Zahlen aller drei Welten.</p>`;
      document.getElementById('giftGo').textContent = '▶ Weiterspielen';
    } else {
      save(d); SND.play('wrong'); X.gift = spot(X.gift); X.moved = X.clock; X.flew = true;
      res.className = 'bad'; document.getElementById('giftH').textContent = '✘ Leider falsch – das Paket ist davongeflogen!';
      document.getElementById('giftTxt').innerHTML = '<p>Es ist an einer anderen Stelle in dieser Welt gelandet. Sucht es noch einmal – dann kommt eine andere Frage.</p>';
      document.getElementById('giftGo').textContent = '🔍 Weiter suchen';
    }
    document.getElementById('giftAsk').style.display = 'none'; res.style.display = 'block';
  }

  // ---------- Pfeil zum Paket (nach T.arrow Suchzeit ohne Fund) ----------
  function draw(c) {
    if (!arrowOn()) return;
    const g = G.xg.gift, p = G.p, s = R3.toScreen(g.x, g.y, 30), t = performance.now() / 1000;
    const top = 110, m = 34;
    c.save();
    if (s.vis && s.x > m && s.x < W - m && s.y > top && s.y < H - m) {   // Paket im Bild: kleiner Pfeil darüber
      const y = s.y - 30 - Math.abs(Math.sin(t * 4)) * 10; arrow(c, s.x, y, Math.PI / 2);
    } else {   // am Bildschirmrand in Richtung des Pakets (Spiel-y zeigt auf dem Bildschirm nach unten)
      let dx = g.x - p.x, dy = g.y - p.y; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      const cx0 = W / 2, cy0 = (top + H) / 2, hw = W / 2 - m, hh = (H - top) / 2 - m, k = Math.min(hw / Math.max(1e-6, Math.abs(dx)), hh / Math.max(1e-6, Math.abs(dy)));
      const pul = 1 + .12 * Math.sin(t * 6); arrow(c, cx0 + dx * k, cy0 + dy * k, Math.atan2(dy, dx), pul);
    }
    c.restore();
  }
  function arrow(c, x, y, a, sc = 1) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(sc, sc);
    c.scale(1.35, 1.35); c.fillStyle = '#fbbf24'; c.strokeStyle = '#3b0a0a'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(16, 0); c.lineTo(-10, -12); c.lineTo(-4, 0); c.lineTo(-10, 12); c.closePath(); c.stroke(); c.fill();
    c.restore(); c.font = '18px system-ui'; c.textAlign = 'center'; c.fillText('🎁', x - Math.cos(a) * 32, y - Math.sin(a) * 32 + 6);
  }

  // ---------- Menü: gefundene Pakete und Startwelt ----------
  function foundHtml() {
    const d = load();
    return `<span class="xfound">🎁 Gefundene Pakete: ${[1, 2, 3].map(w => `Welt ${w}: ${d.found[w] !== undefined ? d.found[w] : '–'}`).join(' | ')}</span>`;
  }
  function menu() {
    const box = document.getElementById('xmasBox');
    if (!active()) { box.classList.remove('on'); box.innerHTML = ''; return false; }
    if (choice.world === undefined) { const i = [0, 1, 2].find(w => !solved(w)); choice.world = i === undefined ? 0 : i; }
    box.classList.add('on');
    box.innerHTML = `${foundHtml()}<br>${C.story || ''}🎄 In jeder Welt ist ein <b>Geschenkpaket</b> versteckt. Es taucht nach etwa ${C.t.show} Sekunden irgendwo auf – lauft hinein und beantwortet die Frage. Wählt unten, in welcher Welt ihr startet.`
      + (TEST ? `<br>🧪 <b>Testmodus</b> (kurze Zeiten, eigener Speicher) <button class="mini" id="xmasReset">Pakete zurücksetzen</button>` : '');
    const rb = document.getElementById('xmasReset'); if (rb) rb.onclick = () => { save({found: {}, q: {}, t: {}}); choice.world = undefined; menu(); };
    document.getElementById('mapHead').textContent = '🎄 Startwelt wählen – danach geht es wie gewohnt weiter';
    const sm = document.getElementById('selMap');
    sm.innerHTML = WORLDS.map((w, i) => `<button class="card xw ${choice.world === i ? 'sel' : ''}" data-w="${i}"><div class="big">${w.icon}</div><b>${i + 1}. ${w.name}</b><small>${solved(i) ? '<span class="ok">🎁 Paket gefunden ✔</span>' : '🎁 Paket noch versteckt'}${i ? ' · Start mit Vorsprung' : ''}</small><small>${w.desc}</small></button>`).join('');
    sm.onclick = e => { const b = e.target.closest('[data-w]'); if (!b) return; choice.world = +b.dataset.w; menu(); };
    return true;
  }

  return {on: ON, test: TEST, area: TEST ? 'weihnachten' : null, begin, worldStart, hold, wait, calm, clock, tick, draw, menu, foundHtml, _v: V, _t: T};
})();
