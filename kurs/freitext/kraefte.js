'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/kraefte.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.kraefte) && window.KURS.kraefte.fragen.push(
  {d: 2, t: '3 Gewichtskraft und Ortsfaktor', typ: 'eingabe', num: true, ph: 'in N', q: 'Ein Rucksack hat die Masse 2500 g. Wie groß ist seine Gewichtskraft auf der Erde (g = 10 N/kg)? Gib nur die Zahl in N an.', l: ['25'],
   e: 'Erst umrechnen: 2500 g = 2,5 kg. F_G = m · g = 2,5 kg · 10 N/kg = 25 N.', src: 'Zusatzfrage · Physik Kl. 7 LB 1'},
  {d: 3, m: true, t: '3 Gewichtskraft und Ortsfaktor', typ: 'eingabe', num: true, ph: 'in N', q: 'Ein Astronaut wiegt auf der Erde 800 N. Wie groß ist seine Gewichtskraft auf dem Mond (1,6 N/kg)? Gib nur die Zahl in N an.', l: ['128'],
   e: 'Masse: m = 800 N : 10 N/kg = 80 kg – sie ist überall gleich. Auf dem Mond: 80 kg · 1,6 N/kg = 128 N.', src: 'Zusatzfrage · Physik Kl. 7 LB 1'},
  {d: 3, t: '4 Das Hooke’sche Gesetz', typ: 'eingabe', num: true, ph: 'in N/cm', q: 'Eine Feder wird mit 6 N um 4 cm verlängert. Wie groß ist ihre Federhärte D? Gib nur die Zahl in N/cm an.', l: ['1,5', '1.5'],
   e: 'D = F : s = 6 N : 4 cm = 1,5 N/cm.', src: 'Zusatzfrage · Physik Kl. 7 LB 1'},
  {d: 3, t: '4 Das Hooke’sche Gesetz', typ: 'eingabe', num: true, ph: 'in cm', q: 'Dieselbe Feder (D = 1,5 N/cm) wird mit 9 N belastet. Um wie viel cm verlängert sie sich? Gib nur die Zahl an.', l: ['6'],
   e: 's = F : D = 9 N : 1,5 N/cm = 6 cm. Kontrolle: anderthalbfache Kraft wie vorher (6 N → 9 N), also auch anderthalbfache Verlängerung (4 cm → 6 cm).', src: 'Zusatzfrage · Physik Kl. 7 LB 1'},
  {d: 3, m: true, t: '5 Hebel und Hebelgesetz', typ: 'eingabe', num: true, ph: 'in N', q: 'An einer Wippe sitzt links ein Kind mit 300 N Gewichtskraft, 2 m vom Drehpunkt entfernt. Rechts ist eine Stelle 1,5 m vom Drehpunkt frei. Mit welcher Gewichtskraft herrscht Gleichgewicht? Gib nur die Zahl in N an.', l: ['400'],
   e: 'Links: 300 N · 2 m = 600 Nm. Rechts: Welche Zahl mal 1,5 m ergibt 600? 400 N.', src: 'Zusatzfrage · Physik Kl. 7 LB 1'},
  {d: 2, t: '2 Kraftpfeil und Kräfte addieren', typ: 'eingabe', num: true, ph: 'in N', q: 'Zwei Mannschaften ziehen am Seil: links mit 450 N, rechts mit 380 N. Wie groß ist die resultierende Kraft? Gib nur die Zahl in N an.', l: ['70'],
   e: 'Entgegengesetzte Kräfte: die kleinere von der größeren abziehen, 450 N − 380 N = 70 N, Richtung links.', src: 'Zusatzfrage · Physik Kl. 7 LB 1'}
);
