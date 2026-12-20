'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/algo.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.algo) && window.KURS.algo.fragen.push(
  {d: 2, t: '2.2.2 Bubblesort', typ: 'eingabe', ph: 'Liste, z. B. 1, 2, 3', q: 'Bubblesort sortiert aufsteigend `[5, 1, 4, 2, 8]`. Wie sieht die Liste nach dem **ersten** Durchlauf aus?',
   l: ['1, 4, 2, 5, 8', '[1, 4, 2, 5, 8]', '1 4 2 5 8'], e: '5↔1, 5↔4, 5↔2, 5 bleibt vor 8: [1, 4, 2, 5, 8]. Nach dem ersten Durchlauf steht das größte Element sicher am Ende.', src: 'Zusatzfrage · OPAL LB2 2.2.2'},
  {d: 3, m: true, t: '2.2.2 Bubblesort', typ: 'eingabe', num: true, ph: 'Anzahl', q: 'Wie viele Vertauschungen braucht Bubblesort, um `[4, 3, 1, 2]` aufsteigend zu sortieren?',
   l: ['5'], e: 'Jede Vertauschung beseitigt genau eine Fehlstellung. Fehlstellungen: (4,3), (4,1), (4,2), (3,1), (3,2) – also 5.', src: 'Zusatzfrage · OPAL LB2 2.2.2'},
  {d: 2, t: '2.2.5 Insertionsort und Selectionsort', typ: 'eingabe', ph: 'Liste, z. B. 1, 2, 3', q: 'Selectionsort (aufsteigend, sucht jeweils das Minimum des unsortierten Teils) bearbeitet `[29, 10, 14, 37, 13]`. Wie sieht die Liste nach **zwei** Durchläufen aus?',
   l: ['10, 13, 14, 37, 29', '[10, 13, 14, 37, 29]', '10 13 14 37 29'], e: 'Durchlauf 1: Minimum 10 tauscht mit 29 → [10, 29, 14, 37, 13]. Durchlauf 2: Minimum 13 tauscht mit 29 → [10, 13, 14, 37, 29].', src: 'Zusatzfrage · OPAL LB2 2.2.5'},
  {d: 3, t: '2.2.3 Einführung in Komplexität und die O-Notation', typ: 'eingabe', num: true, ph: 'Sekunden', q: 'Ein Algorithmus aus O(n²) braucht für n = 1 000 genau 2 Sekunden. Wie viele Sekunden braucht er ungefähr für n = 4 000?',
   l: ['32'], e: 'Viermal so viele Daten bei quadratischem Wachstum: 4² = 16-mal so lange, 16 · 2 s = 32 s.', src: 'Zusatzfrage · OPAL LB2 2.2.3'},
  {d: 2, t: '2.2.8 Divide and Conquer, binäre Suche', typ: 'eingabe', num: true, ph: 'Anzahl', q: 'Wie viele Vergleiche braucht die binäre Suche **höchstens** in einer sortierten Liste mit 1 000 Elementen?',
   l: ['10'], e: '2¹⁰ = 1 024 ≥ 1 000: Nach höchstens 10 Halbierungen bleibt ein Element übrig. Lineare Suche bräuchte bis zu 1 000 Vergleiche.', src: 'Zusatzfrage · OPAL LB2 2.2.8'}
);
