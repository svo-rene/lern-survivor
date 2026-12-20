'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/daten.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.daten) && window.KURS.daten.fragen.push(
  {d: 2, t: '3.3 Stapel (Stack)', typ: 'eingabe', ph: 'z. B. 1, 2, 3',
   q: 'Auf einen leeren Stapel: push(3), push(7), pop(), push(2), push(9), pop(), pop(). Welche Zahlen werden in welcher Reihenfolge entnommen?', l: ['7, 9, 2', '7 9 2'],
   e: 'LIFO: Was zuletzt hineinkam, kommt zuerst heraus. 7 wird sofort wieder entnommen, dann liegen 3, 2, 9 – heraus kommen 9 und 2. Übrig bleibt 3.', src: 'Zusatzfrage · OPAL 3.3'},
  {d: 3, m: true, t: '3.6 Traversierung', typ: 'eingabe', ph: 'z. B. 1, 2, 3',
   q: 'In einen leeren binären Suchbaum werden nacheinander 50, 30, 70, 20, 40, 60, 80 eingefügt. Gib die Knoten in **Postorder** an.', l: ['20, 40, 30, 60, 80, 70, 50', '20 40 30 60 80 70 50'],
   e: 'Postorder: links – rechts – Wurzel. Linker Teilbaum 30 (20, 40) → 20, 40, 30; rechter Teilbaum 70 (60, 80) → 60, 80, 70; zuletzt die Wurzel 50.', src: 'Zusatzfrage · OPAL 3.6'},
  {d: 2, t: '3.5 Binärbaum und binärer Suchbaum', typ: 'eingabe', num: true, ph: 'Anzahl',
   q: 'In einen leeren binären Suchbaum werden 10, 5, 15, 3, 7, 12, 20, 6 eingefügt. Mit wie vielen Knoten wird verglichen, bis die Suche nach 6 erfolgreich ist?', l: ['4'],
   e: '10 (kleiner → links) – 5 (größer → rechts) – 7 (kleiner → links) – 6 gefunden: 4 Vergleiche.', src: 'Zusatzfrage · OPAL 3.5'},
  {d: 2, t: '3.9 Kürzeste Wege: Moore und Dijkstra', typ: 'eingabe', num: true, ph: 'Länge',
   q: 'Ungerichteter Graph mit Kantengewichten: A–B 4, A–C 1, C–B 2, B–D 1, C–D 5. Wie lang ist der kürzeste Weg von A nach D?', l: ['4'],
   e: 'Dijkstra: C (1), dann B über C (1 + 2 = 3, besser als 4), dann D über B (3 + 1 = 4, besser als 1 + 5 = 6). Weg A–C–B–D.', src: 'Zusatzfrage · OPAL 3.9'},
  {d: 2, t: '3.0.1 Was kostet das Einfügen in eine Liste?', typ: 'eingabe', num: true, ph: 'Anzahl',
   q: 'Eine Python-Liste hat 1 000 Elemente. Wie viele Elemente müssen bei `liste.insert(0, x)` um eine Stelle verschoben werden?', l: ['1000', '1 000'],
   e: 'Alle 1 000 Elemente rutschen eine Position nach hinten – Einfügen am Anfang kostet O(n). `append` am Ende muss dagegen nichts verschieben.', src: 'Zusatzfrage · OPAL 3.0.1'}
);
