'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/technik.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.technik) && window.KURS.technik.fragen.push(
  {d: 2, t: '1.1 Zahlenformate', typ: 'eingabe', num: true, ph: 'Dezimalzahl', q: 'Rechne die Hexadezimalzahl 2F in eine Dezimalzahl um.', l: ['47'],
   e: '2 · 16 + 15 · 1 = 32 + 15 = 47.', src: 'Zusatzfrage · Technik 1.1'},
  {d: 3, t: '1.1 Zahlenformate', typ: 'eingabe', ph: '8 Bit', q: 'Addiere binär: 0110 1011 + 0011 0110. Gib das 8-Bit-Ergebnis an.',
   l: ['10100001', '1010 0001'], e: '0x6B + 0x36 = 107 + 54 = 161 = 1010 0001. Beim Addieren entsteht ein Übertrag schon bei 1 + 1.', src: 'Zusatzfrage · Technik 1.1'},
  {d: 3, m: true, t: '1.2 Zweierkomplement', typ: 'eingabe', ph: '8 Bit', q: 'Stelle −45 im 8-Bit-Zweierkomplement dar.',
   l: ['11010011', '1101 0011'], e: '45 = 0010 1101 → alle Bits invertieren: 1101 0010 → 1 addieren: 1101 0011.', src: 'Zusatzfrage · Technik 1.2'},
  {d: 3, t: '1.3 Festkommazahlen', typ: 'eingabe', ph: 'z. B. 0,11', q: 'Schreibe die Dezimalzahl 0,625 als Binärbruch (Festkomma).',
   l: ['0,101', '0.101'], e: '0,625 · 2 = 1,25 → 1; 0,25 · 2 = 0,5 → 0; 0,5 · 2 = 1,0 → 1. Von oben nach unten gelesen: 0,101 (= 1/2 + 1/8).', src: 'Zusatzfrage · Technik 1.3'},
  {d: 2, t: '1.4 Zeichenkodierung', typ: 'eingabe', num: true, ph: 'Code', q: 'Welchen ASCII-Code hat der Kleinbuchstabe „d“?', l: ['100'],
   e: '„a“ = 97, also „d“ = 97 + 3 = 100.', src: 'Zusatzfrage · Technik 1.4'}
);
