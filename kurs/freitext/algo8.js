'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/algo8.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.algo8) && window.KURS.algo8.fragen.push(
  {d: 2, t: '3 Variablen', typ: 'eingabe', ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`a = 5\nb = 3\na = a + b\nb = a - b\nprint(a, b)`', l: ['8 5'],
   e: 'Erst wird a zu 5 + 3 = 8. Dann rechnet b mit dem neuen a: 8 − 3 = 5.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 3, m: true, t: '3 Variablen', typ: 'eingabe', ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`x = 4\ny = x * 2\nx = y + x\ny = x - 1\nprint(x, y)`', l: ['12 11'],
   e: 'y = 8, dann x = 8 + 4 = 12, dann y = 12 − 1 = 11. Eine Tabelle mit allen Variablen hilft, den Überblick zu behalten.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 2, t: '6 Code lesen: Verzweigungen', typ: 'eingabe', ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`punkte = 17\nif punkte >= 20:\n    print("Gold")\nelif punkte >= 15:\n    print("Silber")\nelse:\n    print("Bronze")`', l: ['Silber'],
   e: '17 ≥ 20 ist falsch, 17 ≥ 15 ist wahr → „Silber“. Danach werden die übrigen Zweige nicht mehr geprüft.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 3, t: '7 Code lesen: Schleifen', typ: 'eingabe', num: true, ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`summe = 0\nfor i in range(1, 6):\n    summe = summe + i\nprint(summe)`', l: ['15'],
   e: '`range(1, 6)` liefert 1, 2, 3, 4, 5 – die 6 gehört nicht dazu. 1 + 2 + 3 + 4 + 5 = 15.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 3, m: true, t: '7 Code lesen: Schleifen', typ: 'eingabe', num: true, ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`n = 1\nzaehler = 0\nwhile n < 50:\n    n = n * 3\n    zaehler = zaehler + 1\nprint(zaehler)`', l: ['4'],
   e: 'n wird 3, 9, 27, 81. Nach dem 4. Durchlauf ist n = 81 nicht mehr kleiner als 50 – die Schleife endet.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 3, t: '8 Bausteine kombinieren', typ: 'eingabe', num: true, ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`anzahl = 0\nfor i in range(10):\n    if i % 3 == 0:\n        anzahl = anzahl + 1\nprint(anzahl)`', l: ['4'],
   e: 'Durch 3 teilbar sind 0, 3, 6 und 9 – auch die 0 zählt mit, weil range(10) bei 0 beginnt.', src: 'Zusatzfrage · Kl. 8 Algorithmen'}
);
