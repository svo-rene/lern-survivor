'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/rekursion.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.rekursion) && window.KURS.rekursion.fragen.push(
  {d: 2, t: 'Rekursive Funktionen auswerten (Summe, Fakultät, Potenz, Fibonacci, ggT)', typ: 'eingabe', num: true, ph: 'Ausgabe',
   q: 'Was gibt das Programm aus?\n`def ggt(a, b):\n    if b == 0:\n        return a\n    return ggt(b, a % b)\n\nprint(ggt(84, 36))`', l: ['12'],
   e: 'ggt(84, 36) → ggt(36, 12) → ggt(12, 0) → 12. Euklid: Der Rest ersetzt jeweils die kleinere Zahl.', src: 'Zusatzfrage · OPAL Rekursion'},
  {d: 3, t: 'Rekursive Funktionen auswerten (Summe, Fakultät, Potenz, Fibonacci, ggT)', typ: 'eingabe', ph: 'Ausgabe',
   q: 'Was gibt das Programm aus?\n`def r(s):\n    if len(s) <= 1:\n        return s\n    return r(s[1:]) + s[0]\n\nprint(r("ABCD"))`', l: ['DCBA'],
   e: 'r("ABCD") = r("BCD") + "A" = (r("CD") + "B") + "A" = ((r("D") + "C") + "B") + "A" = "DCBA". Der erste Buchstabe wird erst beim Aufstieg angehängt.', src: 'Zusatzfrage · OPAL Rekursion'},
  {d: 3, m: true, t: 'Aufrufstapel und Ablauf verfolgen: Abstieg und Aufstieg', typ: 'eingabe', ph: 'Ausgabe in einer Zeile',
   q: 'Was steht am Ende auf dem Bildschirm (alles in einer Zeile)?\n`def zeige(n):\n    if n == 0:\n        return\n    print(n, end=" ")\n    zeige(n - 1)\n    print(n, end=" ")\n\nzeige(3)`', l: ['3 2 1 1 2 3'],
   e: 'Vor dem rekursiven Aufruf wird beim Abstieg ausgegeben (3 2 1), nach dem Aufruf beim Aufstieg – in umgekehrter Reihenfolge (1 2 3).', src: 'Zusatzfrage · OPAL Rekursion'},
  {d: 3, t: 'Fibonacci: Aufrufbaum und exponentieller Aufwand', typ: 'eingabe', num: true, ph: 'Anzahl',
   q: 'Wie viele Aufrufe von `fib` entstehen insgesamt bei `fib(5)` (naive Rekursion mit `fib(0) = 0`, `fib(1) = 1`, sonst `fib(n-1) + fib(n-2)`), den ersten Aufruf mitgezählt?', l: ['15'],
   e: 'Aufrufe A(n) = 1 + A(n−1) + A(n−2) mit A(0) = A(1) = 1: A(2) = 3, A(3) = 5, A(4) = 9, A(5) = 15. Die Zahl wächst exponentiell – deshalb ist die naive Version so langsam.', src: 'Zusatzfrage · OPAL Rekursion'},
  {d: 3, m: true, t: 'Rekursive Lösungen entwerfen (Zahlen, Listen, Text, verschachtelte Daten)', typ: 'eingabe', num: true, ph: 'Ausgabe',
   q: 'Was gibt das Programm aus?\n`def tief(x):\n    if type(x) != list:\n        return 0\n    m = 0\n    for e in x:\n        m = max(m, tief(e))\n    return m + 1\n\nprint(tief([1, [2, [3, [4]], 5], [6]]))`', l: ['4'],
   e: 'Jede Listenebene zählt 1. Die tiefste Stelle ist [4] innerhalb von [3, [4]] innerhalb von [2, …] innerhalb der äußeren Liste: 4 Ebenen.', src: 'Zusatzfrage · OPAL Rekursion'}
);
