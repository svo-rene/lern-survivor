'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/oop.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.oop) && window.KURS.oop.fragen.push(
  {d: 3, t: '4.4 Attribute im Detail', typ: 'eingabe', ph: 'Ausgabe', q: 'Was gibt das Programm aus?\n`class Zaehler:\n    anzahl = 0\n    def __init__(self):\n        Zaehler.anzahl += 1\n\na = Zaehler()\nb = Zaehler()\nc = Zaehler()\nprint(Zaehler.anzahl, a.anzahl)`',
   l: ['3 3'], e: '`anzahl` ist ein Klassenattribut – es gibt es nur einmal. Jeder Konstruktoraufruf erhöht es, und auch über `a` liest man denselben Wert 3.', src: 'Zusatzfrage · OOP 4.4'},
  {d: 3, m: true, t: '4.11 Botschaften und Polymorphie', typ: 'eingabe', ph: 'Ausgabe',
   q: 'Was gibt das Programm aus?\n`class Tier:\n    def laut(self):\n        return "..."\n    def sprich(self):\n        return self.laut() * 2\n\nclass Hund(Tier):\n    def laut(self):\n        return "Wuff"\n\nprint(Hund().sprich())`',
   l: ['WuffWuff'], e: '`sprich` ist in Tier definiert, ruft aber `self.laut()` auf. `self` ist ein Hund, also gilt die überschriebene Methode: "Wuff" * 2 = "WuffWuff" – Polymorphie.', src: 'Zusatzfrage · OOP 4.10/4.11'},
  {d: 3, t: '4.10 Vererbung', typ: 'eingabe', ph: 'Ausgabe',
   q: 'Was gibt das Programm aus?\n`class Konto:\n    def __init__(self, stand):\n        self.stand = stand\n\nclass Sparkonto(Konto):\n    def __init__(self, stand, zins):\n        super().__init__(stand)\n        self.zins = zins\n\ns = Sparkonto(200, 3)\nprint(s.stand + s.zins)`',
   l: ['203'], e: '`super().__init__(stand)` ruft den Konstruktor der Oberklasse auf und legt `stand` an. Danach ergänzt Sparkonto `zins`: 200 + 3 = 203.', src: 'Zusatzfrage · OOP 4.10'}
);
