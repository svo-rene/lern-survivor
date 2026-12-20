'use strict';
// Zusatzfragen Rekursion: anspruchsvoller, neue Frageformen. Inhalt wie kurs/rekursion.js und heft/rekursion.js. Code-Ausgaben mit Python geprüft.
(window.KURS && window.KURS.rekursion) && window.KURS.rekursion.fragen.push(
  {d: 2, t: 'Aufrufstapel und Ablauf verfolgen: Abstieg und Aufstieg', typ: 'reihe',
   q: '`fak(3)` wird aufgerufen (`fak(n) = n * fak(n - 1)`, Basisfall `fak(1) = 1`). In welcher Reihenfolge werden die Aufrufe **beendet** (geben ihren Wert zurück)?',
   a: ['fak(1) gibt 1 zurück', 'fak(2) gibt 2 zurück', 'fak(3) gibt 6 zurück'],
   e: 'Der zuletzt gestartete Aufruf liegt oben auf dem Stapel und endet zuerst (LIFO). Erst dann kann der darunter weiterrechnen.', src: 'Zusatzfrage · OPAL Rekursion'},
  {d: 2, t: 'Die Idee der Rekursion: Basisfall und Rekursionsschritt', typ: 'reihe',
   q: 'Bringe die Zeilen einer rekursiven Funktion, die die Summe einer Liste berechnet, in die richtige Reihenfolge.',
   a: ['`def summe(liste):`', '`    if liste == []:`', '`        return 0`', '`    return liste[0] + summe(liste[1:])`'],
   e: 'Erst der Basisfall (leere Liste → 0), dann der Rekursionsschritt: erstes Element plus Summe des Rests – das Problem wird bei jedem Aufruf kleiner.', src: 'Zusatzfrage · OPAL Rekursion'},
  {d: 2, t: 'Fehler in rekursiven Funktionen (fehlender Basisfall, Problem wird nicht kleiner)', typ: 'paare',
   q: 'Ordne jedem Fehler die Folge zu.',
   p: [['`def f(n): return n * f(n - 1)` ohne Basisfall', 'RecursionError: Der Stapel läuft über'], ['`if n == 0: return 1` – aber Aufruf mit `f(2.5)` und Schritt `n - 1`', 'Der Basisfall wird übersprungen'],
       ['`return f(n)` statt `return f(n - 1)`', 'Das Problem wird nicht kleiner'], ['`f(n - 1)` aufgerufen, aber Ergebnis nicht zurückgegeben', 'Die Funktion liefert None']],
   e: 'Jede Rekursion braucht einen Basisfall, der sicher erreicht wird, und einen Schritt, der das Problem verkleinert. Ohne `return` geht das Teilergebnis verloren.', src: 'Zusatzfrage · OPAL Rekursion'},
  {d: 3, t: 'Rekursion und Iteration vergleichen', typ: 'mehr', k: 3, q: 'Welche Aussagen zum Vergleich von Rekursion und Iteration stimmen?',
   a: ['Jede rekursive Lösung lässt sich auch iterativ schreiben.', 'Jeder rekursive Aufruf belegt Platz auf dem Aufrufstapel.', 'Für verschachtelte Daten (Ordner in Ordnern) ist Rekursion oft die natürlichere Lösung.',
       'Rekursion ist immer schneller als eine Schleife.', 'Python erlaubt beliebig tiefe Rekursion.'],
   e: 'Rekursion ist oft eleganter, kostet aber Stapelspeicher und Aufrufzeit. Python bricht standardmäßig nach etwa 1 000 Ebenen mit RecursionError ab.', src: 'Zusatzfrage · OPAL Rekursion'},
  {d: 2, t: 'Rekursion: Grundbegriffe', typ: 'paare', q: 'Ordne die Begriffe zu.',
   p: [['Basisfall', 'Fall, der ohne weiteren Aufruf direkt gelöst wird'], ['Rekursionsschritt', 'Aufruf derselben Funktion mit einem kleineren Problem'],
       ['Abstieg', 'Aufrufe werden gestartet und auf den Stapel gelegt'], ['Aufstieg', 'Ergebnisse werden zurückgegeben und verrechnet']],
   e: 'Beim Abstieg wächst der Stapel bis zum Basisfall, beim Aufstieg werden die offenen Rechnungen von oben nach unten abgearbeitet.', src: 'Zusatzfrage · OPAL Rekursion'}
);
