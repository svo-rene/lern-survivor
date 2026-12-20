'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/ki.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.ki) && window.KURS.ki.fragen.push(
  {d: 2, t: '11.6 k-Nächste-Nachbarn', typ: 'eingabe', ph: 'Klasse', q: 'k-NN mit k = 3. Die Abstände des neuen Punktes zu den Trainingspunkten: A (Klasse rot) 1,0 · B (blau) 1,5 · C (blau) 2,0 · D (rot) 2,5 · E (rot) 3,0. Welcher Klasse wird der Punkt zugeordnet?',
   l: ['blau'], e: 'Die 3 nächsten Nachbarn sind A (rot), B (blau), C (blau): Mehrheit blau. Mit k = 5 wäre es rot (3 : 2) – k beeinflusst das Ergebnis.', src: 'Zusatzfrage · OPAL 11.6'},
  {d: 3, t: '11.6 k-Nächste-Nachbarn', typ: 'eingabe', num: true, ph: 'Abstand',
   q: 'Wie groß ist der euklidische Abstand zwischen den Punkten (1 | 2) und (4 | 6)?', l: ['5'],
   e: '√((4 − 1)² + (6 − 2)²) = √(9 + 16) = √25 = 5.', src: 'Zusatzfrage · OPAL 11.6'},
  {d: 2, t: '11.7 k-Means-Clustering', typ: 'eingabe', ph: 'z. B. (1 | 2)', q: 'Einem Zentrum sind die Punkte (1 | 2), (3 | 4) und (5 | 0) zugeordnet. Wohin wird das Zentrum verschoben?',
   l: ['(3 | 2)', '(3|2)', '3|2', '3, 2', '(3, 2)', '3 2'], e: 'Mittelwert je Koordinate: x = (1 + 3 + 5) / 3 = 3, y = (2 + 4 + 0) / 3 = 2.', src: 'Zusatzfrage · OPAL 11.7'},
  {d: 3, t: '11.4 Lineare Regression', typ: 'eingabe', num: true, ph: 'Vorhersage',
   q: 'Eine lineare Regression hat die Gerade y = 2,5 · x + 4 gelernt. Welcher Wert wird für x = 6 vorhergesagt?', l: ['19'],
   e: '2,5 · 6 + 4 = 15 + 4 = 19. Die Steigung sagt, um wie viel y je Einheit x wächst; 4 ist der Wert bei x = 0.', src: 'Zusatzfrage · OPAL 11.4'},
  {d: 3, m: true, t: '11.5 Entscheidungsbäume', typ: 'eingabe', num: true, ph: 'Dezimalzahl',
   q: 'Ein Knoten enthält 6 Beispiele der Klasse „ja“ und 2 der Klasse „nein“. Wie groß ist die Gini-Unreinheit 1 − Σ pᵢ²? (Dezimalzahl, z. B. 0,25)', l: ['0,375', '0.375', '3/8'], tol: .002,
   e: 'p(ja) = 6/8 = 0,75, p(nein) = 0,25. 1 − (0,75² + 0,25²) = 1 − (0,5625 + 0,0625) = 0,375. Ein reiner Knoten hätte 0.', src: 'Zusatzfrage · OPAL 11.5'}
);
