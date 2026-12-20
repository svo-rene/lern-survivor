'use strict';
// Zusatzfragen Algorithmen & Komplexität (LK LB 2/3): anspruchsvoller, neue Frageformen. Inhalt wie kurs/algo.js und heft/algo.js.
(window.KURS && window.KURS.algo) && window.KURS.algo.fragen.push(
  {d: 2, t: 'Komplexitätsklasse aus dem Code bestimmen', typ: 'paare', q: 'Ordne jedem Codeausschnitt bzw. Algorithmus (n = Länge der Liste) seine Zeitkomplexität zu.',
   p: [['eine Schleife über alle Elemente, darin nur Vergleiche', 'O(n)'], ['zwei geschachtelte Schleifen über alle Elemente', 'O(n²)'],
       ['n wird in jedem Schritt halbiert, bis n = 1', 'O(log n)'], ['Zugriff `liste[0]`', 'O(1)'], ['Mergesort', 'O(n · log n)']],
   e: 'Geschachtelte Schleifen multiplizieren sich, Halbieren ergibt log n Schritte. Mergesort halbiert (log n Ebenen) und mischt auf jeder Ebene alle n Elemente.', src: 'Zusatzfrage · OPAL LB2 2.2.3/2.2.4'},
  {d: 2, t: '2.2.4 Komplexitätsklassen im Überblick', typ: 'reihe', q: 'Ordne die Komplexitätsklassen von **langsam wachsend** (oben) nach **schnell wachsend** (unten).',
   a: ['O(1)', 'O(log n)', 'O(n)', 'O(n · log n)', 'O(n²)', 'O(2ⁿ)'], e: 'Für große n gilt: konstant < logarithmisch < linear < n log n < quadratisch < exponentiell.', src: 'Zusatzfrage · OPAL LB2 2.2.4'},
  {d: 3, t: '2.2.8 Divide and Conquer, binäre Suche', typ: 'reihe', q: 'Binäre Suche nach 23 in `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]` (Mitte = (links + rechts) // 2). In welcher Reihenfolge werden die Elemente angesehen?',
   a: ['16', '56', '23'], e: 'Indizes 0–9: Mitte 4 → 16 < 23, rechts weiter (5–9). Mitte 7 → 56 > 23, links weiter (5–6). Mitte 5 → 23 gefunden.', src: 'Zusatzfrage · OPAL LB2 2.2.8'},
  {d: 3, t: '2.2.9 Mergesort', typ: 'reihe', q: 'Bringe die Schritte von Mergesort für eine Liste mit mehr als einem Element in die richtige Reihenfolge.',
   a: ['Liste in der Mitte teilen', 'linke Hälfte rekursiv sortieren', 'rechte Hälfte rekursiv sortieren', 'beide sortierten Hälften zu einer Liste mischen'],
   e: 'Divide (teilen) – Conquer (Hälften rekursiv lösen) – Combine (mischen). Beim Mischen wird jeweils das kleinere der beiden vorderen Elemente übernommen.', src: 'Zusatzfrage · OPAL LB2 2.2.9'},
  {d: 3, t: '2.2.9b Quicksort', typ: 'mehr', k: 3, q: 'Welche Aussagen über Quicksort stimmen?',
   a: ['Im Mittel braucht Quicksort O(n · log n) Vergleiche.', 'Ist das Pivotelement immer das kleinste, wird Quicksort zu O(n²).', 'Nach dem Aufteilen steht das Pivotelement an seiner endgültigen Position.',
       'Quicksort braucht wie Mergesort immer eine zweite Liste der Länge n.', 'Quicksort ist im schlechtesten Fall schneller als Mergesort.'],
   e: 'Quicksort teilt nach einem Pivot auf, das danach endgültig steht. Ungünstige Pivots (immer Minimum oder Maximum) lassen nur ein Element abfallen: n Ebenen → O(n²). Mergesort bleibt immer bei O(n · log n).', src: 'Zusatzfrage · OPAL LB2 2.2.9'},
  {d: 3, m: true, t: '2.2.10 Berechenbarkeit: technische und theoretische Grenzen', typ: 'mehr', k: 2, q: 'Welche Aussagen zu den Grenzen der Berechenbarkeit stimmen?',
   a: ['Es gibt kein Programm, das für jedes Programm und jede Eingabe entscheidet, ob es anhält (Halteproblem).', 'Ein Problem mit exponentieller Laufzeit ist berechenbar, kann aber praktisch zu lange dauern.',
       'Mit einem schnelleren Rechner lässt sich das Halteproblem lösen.', 'Jedes Problem, das man genau beschreiben kann, ist auch berechenbar.', 'Exponentielle Algorithmen werden durch doppelt so schnelle Hardware zu polynomiellen.'],
   e: 'Technische Grenzen (Zeit, Speicher) verschiebt bessere Hardware nur ein wenig. Theoretische Grenzen wie das Halteproblem gelten für jeden Rechner – egal wie schnell.', src: 'Zusatzfrage · OPAL LB3 2.2.10'}
);
