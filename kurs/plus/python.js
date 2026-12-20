'use strict';
// Zusatzfragen Python-Grundlagen: anspruchsvoller und in neuen Frageformen (Eingabe, Reihenfolge, Zuordnen, Mehrfachauswahl).
// Inhalt wie kurs/python.js und heft/python.js – nur die Art zu fragen ist neu. Code-Ausgaben mit Python nachgeprüft (tools/pruefe_fragen.js).
(window.KURS && window.KURS.python) && window.KURS.python.fragen.push(
  {d: 2, t: '2.1.3 EVA in Python', typ: 'reihe',
   q: 'Bringe die Zeilen in eine Reihenfolge, in der das Programm läuft und den Endpreis nach 20 % Rabatt ausgibt.',
   a: ['`preis = float(input("Preis: "))`', '`rabatt = preis * 0.2`', '`endpreis = preis - rabatt`', '`print(round(endpreis, 2))`'],
   e: 'EVA: erst die Eingabe (als float umgewandelt), dann die Verarbeitung – jede Zeile braucht die Variable der Zeile davor –, zuletzt die Ausgabe.', src: 'Zusatzfrage · OPAL LB2 2.1.3'},
  {d: 2, t: '2.1.3 EVA in Python', typ: 'paare',
   q: 'Ordne jedem Ausdruck sein Ergebnis zu.',
   p: [['`17 // 5`', '3'], ['`17 % 5`', '2'], ['`17 / 5`', '3.4'], ['`-17 // 5`', '-4'], ['`2 + 3 * 4 ** 2`', '50']],
   e: '`//` rundet immer ab – auch bei negativen Zahlen: −3,4 wird zu −4. `**` bindet stärker als `*`, das stärker als `+`: 2 + 3 · 16 = 50.', src: 'Zusatzfrage · OPAL LB2 2.1.3'},
  {d: 2, t: '2.1.4 Array – eine Datenstruktur', typ: 'paare',
   q: 'Gegeben ist `zahlen = [3, 1, 4, 1, 5]`. Ordne jedem Ausdruck sein Ergebnis zu.',
   p: [['`zahlen[-1]`', '5'], ['`zahlen[1:3]`', '[1, 4]'], ['`zahlen.count(1)`', '2'], ['`sum(zahlen)`', '14'], ['`zahlen[::2]`', '[3, 4, 5]']],
   e: 'Negative Indizes zählen von hinten, `[1:3]` nimmt die Indizes 1 und 2 (ohne 3), `[::2]` jedes zweite Element ab Index 0.', src: 'Zusatzfrage · OPAL LB2 2.1.4'},
  {d: 2, t: '2.1.4 Datei – Daten dauerhaft speichern', typ: 'mehr', k: 3,
   q: 'Welche Aussagen zum Arbeiten mit Dateien in Python stimmen?',
   a: ['Der Modus `"w"` überschreibt eine vorhandene Datei.', '`with open(…) as datei:` schließt die Datei am Ende des Blocks von selbst.', 'Fehlt die Datei beim Lesen (`"r"`), bricht Python mit FileNotFoundError ab.',
       'Der Modus `"r"` legt eine fehlende Datei leer an.', '`datei.write(5)` schreibt die Zahl 5 in die Datei.', '`"-3".isdigit()` liefert True.'],
   e: '`write` erwartet einen Text: erst `str(5)`. `isdigit` prüft nur auf Ziffern – das Minuszeichen ist keine. Nur `"w"` und `"a"` legen fehlende Dateien an.', src: 'Zusatzfrage · OPAL LB2 2.1.4'},
  {d: 3, t: '2.1.2 Eigenschaften von Algorithmen', typ: 'paare',
   q: 'Ordne jede Beobachtung der Eigenschaft zu, die sie betrifft (bzw. verletzt).',
   p: [['Eine Schleife `while True:` ohne `break`', 'Terminiertheit'], ['Gleiche Eingabe, aber durch `random` mal 3, mal 5 als Ergebnis', 'Determiniertheit'],
       ['Der nächste Schritt ist immer eindeutig festgelegt', 'Determinismus'], ['Die Anleitung ist endlich lang aufgeschrieben', 'Finitheit (statisch)']],
   e: 'Determiniert betrifft das Ergebnis, deterministisch den Weg. Terminiertheit heißt: Der Algorithmus endet nach endlich vielen Schritten.', src: 'Zusatzfrage · OPAL LB2 2.1.2'},
  {d: 3, t: '2.1.5 Unterprogramme', typ: 'mehr', k: 2,
   q: 'Gegeben:\n`def pruefe(n):\n    if n > 0:\n        return "positiv"\n    print("nicht positiv")`\nWelche Aussagen stimmen?',
   a: ['`pruefe(-1)` gibt „nicht positiv“ aus und liefert `None`.', '`return` beendet die Funktion sofort – danach läuft keine Zeile mehr.',
       '`pruefe(5)` gibt „positiv“ auf dem Bildschirm aus.', '`pruefe` ist eine reine Prozedur, weil sie nie etwas zurückgibt.', '`pruefe(0)` liefert den Text "nicht positiv" zurück.'],
   e: '`return` liefert den Wert nur zurück – ausgegeben wird er erst mit `print(pruefe(5))`. Ohne `return` liefert eine Funktion `None`.', src: 'Zusatzfrage · OPAL LB2 2.1.5'}
);
