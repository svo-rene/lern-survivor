'use strict';
// Zusatzfragen Datensicherheit und Kryptologie: anspruchsvoller, neue Frageformen. Inhalt wie kurs/sicherheit.js und heft/sicherheit.js.
// Alle Rechnungen mit Python nachgerechnet.
(window.KURS && window.KURS.sicherheit) && window.KURS.sicherheit.fragen.push(
  {d: 3, t: '8.5 One-Time-Pad', typ: 'mehr', k: 3, q: 'Welche Bedingungen muss der Schlüssel eines One-Time-Pads erfüllen, damit es sicher ist?',
   a: ['Er ist echt zufällig.', 'Er ist mindestens so lang wie die Nachricht.', 'Er wird nur ein einziges Mal benutzt.', 'Er ist ein Wort aus dem Wörterbuch, damit man ihn sich merken kann.', 'Er wird öffentlich bekannt gegeben.'],
   e: 'Nur mit einem echt zufälligen, ausreichend langen und nur einmal verwendeten Schlüssel ist das One-Time-Pad nicht zu brechen.', src: 'Zusatzfrage · Sicherheit 8.5'},
  {d: 3, t: '8.8 Asymmetrische Verfahren', typ: 'paare', q: 'Alice schickt Bob eine Nachricht. Ordne jedem Vorgang den richtigen Schlüssel zu.',
   p: [['Alice verschlüsselt die Nachricht für Bob', 'öffentlicher Schlüssel von Bob'], ['Bob entschlüsselt die Nachricht', 'privater Schlüssel von Bob'],
       ['Alice signiert den Hashwert', 'privater Schlüssel von Alice'], ['Bob prüft die Signatur', 'öffentlicher Schlüssel von Alice']],
   e: 'Verschlüsseln mit dem öffentlichen Schlüssel des Empfängers, signieren mit dem eigenen privaten Schlüssel – geprüft wird jeweils mit dem Gegenstück.', src: 'Zusatzfrage · Sicherheit 8.8/8.13'},
  {d: 2, t: '8.11 Hybride Verfahren', typ: 'reihe', q: 'Bringe die Schritte eines hybriden Verfahrens in die richtige Reihenfolge.',
   a: ['Absender erzeugt einen zufälligen Sitzungsschlüssel', 'Absender verschlüsselt die Daten symmetrisch und den Sitzungsschlüssel mit dem öffentlichen Schlüssel des Empfängers', 'Absender verschickt beides', 'Empfänger entschlüsselt den Sitzungsschlüssel mit seinem privaten Schlüssel', 'Empfänger entschlüsselt die Daten mit dem Sitzungsschlüssel'],
   e: 'Hybrid verbindet das schnelle symmetrische Verschlüsseln der Daten mit dem asymmetrischen Schlüsseltausch.', src: 'Zusatzfrage · Sicherheit 8.11'},
  {d: 2, t: '8.12 Hashfunktionen', typ: 'mehr', k: 3, q: 'Welche Eigenschaften hat eine kryptographische Hashfunktion?',
   a: ['Gleiche Eingabe ergibt immer denselben Hashwert.', 'Aus dem Hashwert lässt sich die Eingabe praktisch nicht berechnen.', 'Eine winzige Änderung der Eingabe ändert den Hashwert stark.',
       'Der Hashwert ist immer so lang wie die Eingabe.', 'Kollisionen sind mathematisch unmöglich.'],
   e: 'Deterministisch, Einwegeigenschaft, Lawineneffekt. Der Hashwert hat eine feste Länge; Kollisionen existieren, sind aber praktisch nicht zu finden.', src: 'Zusatzfrage · Sicherheit 8.12'},
  {d: 2, t: '8.15 Datensicherung und RAID', typ: 'paare', q: 'Ordne jedem RAID-Level seine Arbeitsweise zu.',
   p: [['RAID 0', 'Striping ohne Redundanz'], ['RAID 1', 'Spiegelung'], ['RAID 5', 'verteilte Parität'], ['RAID 6', 'doppelte Parität']],
   e: 'RAID 0 ist schnell, aber ein Ausfall zerstört alles. RAID ersetzt kein Backup – dafür gilt die 3-2-1-Regel.', src: 'Zusatzfrage · Sicherheit 8.15'}
);
