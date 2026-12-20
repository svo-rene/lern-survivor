'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/lyrik.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.lyrik) && window.KURS.lyrik.fragen.push(
  {d: 2, t: '3 Reim und Strophe', typ: 'eingabe', ph: 'z. B. aabb', q: 'Eine Strophe endet auf: Haus – Licht – Maus – nicht. Gib das Reimschema an.', l: ['abab'],
   e: 'Haus/Maus = a, Licht/nicht = b → abab, ein Kreuzreim.', src: 'Zusatzfrage · Deutsch Lyrik'},
  {d: 3, t: '3 Reim und Strophe', typ: 'eingabe', ph: 'z. B. aabb', q: 'Eine Strophe endet auf: Wind – Nacht – Macht – Kind. Gib das Reimschema an.', l: ['abba'],
   e: 'Wind/Kind umschließen Nacht/Macht → abba, ein umarmender Reim.', src: 'Zusatzfrage · Deutsch Lyrik'},
  {d: 2, t: '1 Grundbegriffe', typ: 'eingabe', num: true, ph: 'Anzahl', q: 'Aus wie vielen Versen besteht ein Sonett?', l: ['14'],
   e: 'Zwei Quartette (je 4 Verse) und zwei Terzette (je 3 Verse): 4 + 4 + 3 + 3 = 14.', src: 'Zusatzfrage · Deutsch Lyrik'}
);
