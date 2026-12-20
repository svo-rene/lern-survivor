'use strict';
// Zusatzfragen Informatik Kl. 8 (Einstieg Algorithmen): etwas anspruchsvoller, neue Frageformen. Inhalt wie kurs/algo8.js und heft/algo8.js.
// Code-Ausgaben mit Python nachgeprüft (tools/pruefe_fragen.js).
(window.KURS && window.KURS.algo8) && window.KURS.algo8.fragen.push(
  {d: 2, t: '2 Sequenz: Schritt für Schritt', typ: 'reihe', q: 'Bringe die Schritte zum Zähneputzen in eine sinnvolle Reihenfolge.',
   a: ['Zahnbürste und Zahnpasta nehmen', 'Zahnpasta auf die Zahnbürste geben', 'zwei Minuten putzen', 'ausspucken und Mund ausspülen'],
   e: 'Bei einer Sequenz kommt es auf die Reihenfolge an: Jeder Schritt baut auf dem vorherigen auf.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 2, t: '4 Verzweigung', typ: 'paare', q: 'Ordne jeder Bedingung zu, ob sie für x = 7 wahr oder falsch ist – und warum.',
   p: [['x > 7', 'falsch, weil 7 nicht größer als 7 ist'], ['x >= 7', 'wahr, weil 7 gleich 7 ist'], ['x % 2 == 0', 'falsch, weil 7 ungerade ist'], ['x != 5', 'wahr, weil 7 ungleich 5 ist']],
   e: '> heißt „echt größer“, >= schließt die Gleichheit ein. % liefert den Rest der Division: 7 % 2 = 1.', src: 'Zusatzfrage · Kl. 8 Algorithmen'},
  {d: 2, t: '5 Schleife', typ: 'mehr', k: 2, q: 'Welche Aussagen über Schleifen stimmen?',
   a: ['Eine for-Schleife mit range(4) läuft genau viermal.', 'Eine while-Schleife läuft, solange ihre Bedingung wahr ist.',
       'Eine while-Schleife läuft immer mindestens einmal.', 'range(4) liefert die Zahlen 1, 2, 3, 4.'],
   e: 'range(4) liefert 0, 1, 2, 3 – vier Durchläufe. Ist die Bedingung einer while-Schleife schon am Anfang falsch, läuft sie gar nicht.', src: 'Zusatzfrage · Kl. 8 Algorithmen'}
);
