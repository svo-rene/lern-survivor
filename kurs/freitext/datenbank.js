'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/datenbank.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.datenbank) && window.KURS.datenbank.fragen.push(
  {d: 3, m: true, t: '1.5 Aggregatfunktionen', typ: 'eingabe', num: true, ph: 'Ergebnis',
   q: 'Tabelle Schueler (Name, Klasse, Note): (Anna, 10a, 2) · (Ben, 10b, 3) · (Cem, 10a, 1) · (Dana, 10b, NULL) · (Eva, 10b, 4).\nWas liefert `SELECT COUNT(Note) FROM Schueler WHERE Klasse = \'10b\';`?', l: ['2'],
   e: 'In 10b stehen Ben, Dana und Eva. COUNT(Note) ignoriert NULL, also zählen nur Ben und Eva: 2. COUNT(*) würde 3 liefern.', src: 'Zusatzfrage · Datenbanken 1.5'},
  {d: 3, t: '1.5 Aggregatfunktionen', typ: 'eingabe', num: true, ph: 'Ergebnis',
   q: 'Gleiche Tabelle Schueler (Anna 10a 2 · Ben 10b 3 · Cem 10a 1 · Dana 10b NULL · Eva 10b 4).\nWas liefert `SELECT AVG(Note) FROM Schueler WHERE Klasse = \'10b\';`?', l: ['3,5', '3.5'],
   e: 'AVG ignoriert NULL: (3 + 4) / 2 = 3,5 – Dana zählt nicht mit.', src: 'Zusatzfrage · Datenbanken 1.5'},
  {d: 3, t: '1.6 Joins', typ: 'eingabe', num: true, ph: 'Anzahl Zeilen',
   q: 'Kunde hat 4 Zeilen, Bestellung 5 Zeilen. Kunde 1 hat 3 Bestellungen, Kunde 2 hat 2, die Kunden 3 und 4 haben keine.\nWie viele Zeilen liefert `Kunde LEFT JOIN Bestellung ON Kunde.ID = Bestellung.KundeID`?', l: ['7'],
   e: '3 + 2 Zeilen mit Partner, dazu je eine Zeile für Kunde 3 und 4 mit NULL in den Bestellspalten: 7. Ein INNER JOIN hätte 5 geliefert.', src: 'Zusatzfrage · Datenbanken 1.6'}
);
