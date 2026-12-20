'use strict';
// Zusatzfragen Datenstrukturen (LK LB 2): anspruchsvoller, neue Frageformen. Inhalt wie kurs/daten.js und heft/daten.js.
(window.KURS && window.KURS.daten) && window.KURS.daten.fragen.push(
  {d: 2, t: '3.2 Schlange (Queue)', typ: 'reihe',
   q: 'In eine leere Schlange: enqueue(A), enqueue(B), enqueue(C), dequeue(), enqueue(D). In welcher Reihenfolge kommen die übrigen Elemente danach heraus?', a: ['B', 'C', 'D'],
   e: 'FIFO: A wurde schon entnommen. Die Schlange ist B, C, D – vorne wird entnommen, hinten angestellt.', src: 'Zusatzfrage · OPAL 3.2'},
  {d: 2, t: '3.6 Traversierung', typ: 'paare', q: 'Ordne jedem Durchlauf die Reihenfolge zu, in der er einen Knoten und seine Teilbäume besucht.',
   p: [['Preorder', 'Wurzel – links – rechts'], ['Inorder', 'links – Wurzel – rechts'], ['Postorder', 'links – rechts – Wurzel']],
   e: 'Der Name sagt, wann die Wurzel drankommt: pre = vorher, in = dazwischen, post = danach. Inorder liefert beim Suchbaum die sortierte Folge.', src: 'Zusatzfrage · OPAL 3.6'},
  {d: 3, t: '3.5 Binärbaum und binärer Suchbaum', typ: 'mehr', k: 2, q: 'In einen leeren binären Suchbaum werden die Zahlen 1, 2, 3, …, 1 000 **in dieser Reihenfolge** eingefügt. Was stimmt?',
   a: ['Der Baum entartet zu einer Liste der Höhe 999.', 'Die Suche nach 1 000 braucht 1 000 Vergleiche.', 'Die Suche braucht wie immer etwa log₂(1 000) ≈ 10 Vergleiche.', 'Jeder Knoten hat zwei Kinder.', 'Inorder liefert die Zahlen absteigend.'],
   e: 'Sortiert eingefügt hängt jedes Element rechts am vorigen: eine Kette. Suchen kostet dann O(n) statt O(log n) – deshalb ist die Einfügereihenfolge wichtig.', src: 'Zusatzfrage · OPAL 3.5'},
  {d: 3, m: true, t: '3.8 Graph mit Adjazenzlisten, Breitensuche', typ: 'reihe',
   q: 'Breitensuche ab A. Nachbarn werden in der angegebenen Reihenfolge in die Schlange gestellt:\nA: D, B · B: A, C · C: B, E · D: A, E · E: D, C, F · F: E\nIn welcher Reihenfolge werden die Knoten besucht?', a: ['A', 'D', 'B', 'E', 'C', 'F'],
   e: 'Schlange: A → D, B → (D) E → (B) C → (E) F, C ist schon eingereiht → C → F. Breitensuche arbeitet Ebene für Ebene: erst alle direkten Nachbarn, dann deren Nachbarn.', src: 'Zusatzfrage · OPAL 3.8'},
  {d: 3, t: '3.1 Verkettete Listen', typ: 'mehr', k: 3, q: 'Welche Aussagen über eine einfach verkettete Liste stimmen?',
   a: ['Einfügen am Anfang geht in O(1), ohne Elemente zu verschieben.', 'Der Zugriff auf das i-te Element braucht im schlechtesten Fall O(n), weil man den Zeigern folgen muss.', 'Jeder Knoten speichert seinen Wert und einen Verweis auf den Nachfolger.',
       'Die Knoten müssen im Speicher direkt hintereinander liegen.', 'Man kann vom letzten Knoten direkt zum Vorgänger springen.'],
   e: 'Verkettete Listen tauschen schnellen Indexzugriff gegen schnelles Einfügen. Rückwärts geht es erst mit einer doppelt verketteten Liste.', src: 'Zusatzfrage · OPAL 3.1'},
  {d: 3, t: '3.6b / 3.10 Backtracking', typ: 'mehr', k: 3, q: 'Welche Aussagen über Backtracking stimmen?',
   a: ['Führt eine Teillösung in eine Sackgasse, wird der letzte Schritt zurückgenommen und die nächste Möglichkeit probiert.', 'Gibt es in einem endlichen Suchraum eine Lösung, findet Backtracking sie.', 'Im schlechtesten Fall wächst der Aufwand exponentiell.',
       'Backtracking probiert die Möglichkeiten zufällig aus.', 'Backtracking braucht immer nur polynomielle Zeit.'],
   e: 'Backtracking durchsucht den Lösungsbaum systematisch in die Tiefe und kehrt an Sackgassen zur letzten Entscheidung zurück – vollständig, aber im schlechtesten Fall sehr teuer.', src: 'Zusatzfrage · OPAL 3.10'}
);
