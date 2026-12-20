'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/python.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.python) && window.KURS.python.fragen.push(
  {d: 2, t: '2.1.2 Algorithmus und Kontrollstrukturen', typ: 'eingabe', num: true, ph: 'Ausgabe',
   q: 'Was gibt das Programm aus?\n`s = 0\nfor i in range(1, 10, 3):\n    s = s + i\nprint(s)`', l: ['12'],
   e: '`range(1, 10, 3)` liefert 1, 4, 7 (die 10 gehört nicht dazu). 1 + 4 + 7 = 12.', src: 'Zusatzfrage · OPAL LB2 2.1.2'},
  {d: 3, m: true, t: '2.1.2 Algorithmus und Kontrollstrukturen', typ: 'eingabe', num: true, ph: 'Ausgabe',
   q: 'Wie oft läuft die Schleife – was gibt das Programm aus?\n`x = 7\nn = 0\nwhile x != 1:\n    if x % 2 == 0:\n        x = x // 2\n    else:\n        x = 3 * x + 1\n    n += 1\nprint(n)`', l: ['16'],
   e: '7 → 22 → 11 → 34 → 17 → 52 → 26 → 13 → 40 → 20 → 10 → 5 → 16 → 8 → 4 → 2 → 1: sechzehn Durchläufe. Bei solchen Schleifen hilft nur eine Ablaufverfolgung (Tracetabelle).', src: 'Zusatzfrage · OPAL LB2 2.1.2'},
  {d: 3, t: '2.1.4 Array – eine Datenstruktur', typ: 'eingabe', ph: 'Ausgabe, z. B. [1, 2]',
   q: 'Was gibt das Programm aus?\n`liste = [5, 2, 8]\nliste.insert(1, 9)\nliste.remove(8)\nliste.append(liste.pop(0))\nprint(liste)`', l: ['[9, 2, 5]'],
   e: '[5, 2, 8] → insert: [5, 9, 2, 8] → remove(8): [5, 9, 2] → pop(0) nimmt die 5 vorn weg, append hängt sie hinten an: [9, 2, 5].', src: 'Zusatzfrage · OPAL LB2 2.1.4'},
  {d: 3, t: '2.1.6 Parameter in Funktionen', typ: 'eingabe', num: true, ph: 'Ausgabe',
   q: 'Was gibt das Programm aus?\n`def f(a, b=2):\n    return a ** b\n\nprint(f(3) + f(2, 3))`', l: ['17'],
   e: '`f(3)` nutzt den Standardwert b = 2: 3² = 9. `f(2, 3)` = 2³ = 8. Zusammen 17.', src: 'Zusatzfrage · OPAL LB2 2.1.6'},
  {d: 3, m: true, t: '2.1.6 Parameter in Funktionen', typ: 'eingabe', ph: 'Ausgabe',
   q: 'Was gibt das Programm aus?\n`def neu(liste):\n    liste = liste + [3]\n\ndef dazu(liste):\n    liste.append(4)\n\nz = [1, 2]\nneu(z)\ndazu(z)\nprint(z)`', l: ['[1, 2, 4]'],
   e: 'Call by sharing: `liste = liste + [3]` baut eine neue Liste und hängt nur den Parameter um – z merkt nichts. `append` verändert dagegen das Objekt selbst, auf das auch z zeigt.', src: 'Zusatzfrage · OPAL LB2 2.1.6'},
  {d: 2, t: '2.1.7 Lokale und globale Variablen', typ: 'eingabe', ph: 'Ausgabe',
   q: 'Was gibt das Programm aus?\n`x = 5\ndef aendern(x):\n    x = x + 1\n    return x\n\ny = aendern(x)\nprint(x, y)`', l: ['5 6'],
   e: 'Der Parameter x ist lokal. Die Zuweisung in der Funktion ändert nur ihn, das globale x bleibt 5. Zurückgegeben wird 6.', src: 'Zusatzfrage · OPAL LB2 2.1.7'}
);
