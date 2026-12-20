'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/automaten.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.automaten) && window.KURS.automaten.fragen.push(
  {d: 2, t: '6.2 Aufbau von Sprachen', typ: 'eingabe', num: true, ph: 'Anzahl', q: 'Wie viele verschiedene Wörter der Länge 3 gibt es über dem Alphabet Σ = {a, b}?', l: ['8'],
   e: 'An jeder der 3 Stellen stehen 2 Zeichen zur Wahl: 2³ = 8 (aaa, aab, aba, abb, baa, bab, bba, bbb).', src: 'Zusatzfrage · Automaten 6.2'},
  {d: 2, t: '6.10 Potenzmengenkonstruktion', typ: 'eingabe', num: true, ph: 'Anzahl', q: 'Ein NEA hat 3 Zustände. Wie viele Zustände kann der DEA aus der Potenzmengenkonstruktion höchstens haben?', l: ['8'],
   e: 'Jeder DEA-Zustand ist eine Teilmenge der NEA-Zustände: 2³ = 8 (einschließlich der leeren Menge als Fangzustand).', src: 'Zusatzfrage · Automaten 6.10'}
);
