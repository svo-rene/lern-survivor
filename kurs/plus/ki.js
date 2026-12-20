'use strict';
// Zusatzfragen Künstliche Intelligenz (LK LB 10/11): anspruchsvoller, neue Frageformen. Inhalt wie kurs/ki.js und heft/ki.js.
(window.KURS && window.KURS.ki) && window.KURS.ki.fragen.push(
  {d: 3, m: true, t: '11.7 k-Means-Clustering', typ: 'reihe', q: 'Bringe die Schritte des k-Means-Algorithmus in die richtige Reihenfolge.',
   a: ['k Startzentren wählen', 'jeden Punkt dem nächstgelegenen Zentrum zuordnen', 'jedes Zentrum in den Mittelpunkt seiner Punkte verschieben', 'wiederholen, bis sich die Zuordnung nicht mehr ändert'],
   e: 'Zuordnen und Verschieben wechseln sich ab, bis sich nichts mehr ändert. Das Ergebnis hängt von den Startzentren ab.', src: 'Zusatzfrage · OPAL 11.7'},
  {d: 2, t: '11.2 Wissensbasierte und datenbasierte Ansätze', typ: 'paare', q: 'Ordne jedes Verfahren seinem Ansatz bzw. seiner Lernart zu.',
   p: [['Expertensystem mit Wenn-dann-Regeln', 'wissensbasiert'], ['Entscheidungsbaum aus beschrifteten Beispielen', 'überwachtes Lernen'], ['k-Means findet Gruppen in unbeschrifteten Daten', 'unüberwachtes Lernen']],
   e: 'Wissensbasiert: Menschen schreiben das Wissen als Regeln auf. Datenbasiert: Das System lernt aus Beispielen – überwacht mit Beschriftung (Label), unüberwacht ohne.', src: 'Zusatzfrage · OPAL 11.2'},
  {d: 3, t: '11.3 Training und Optimierung', typ: 'mehr', k: 3, q: 'Ein Modell erreicht 99 % Genauigkeit auf den Trainingsdaten, aber nur 62 % auf den Testdaten. Was stimmt?',
   a: ['Das Modell ist vermutlich überangepasst (Overfitting).', 'Es hat die Trainingsdaten eher auswendig gelernt, statt zu verallgemeinern.', 'Mehr und vielfältigere Trainingsdaten können helfen.',
       'Das Modell ist zu einfach (Underfitting).', 'Die Testdaten sollte man ins Training aufnehmen, damit der Testwert steigt.'],
   e: 'Großer Abstand zwischen Trainings- und Testgüte ist das typische Zeichen für Overfitting. Testdaten dürfen nie ins Training – sonst misst der Test nichts mehr.', src: 'Zusatzfrage · OPAL 11.3'},
  {d: 2, t: '11.9 Genetische Algorithmen', typ: 'reihe', q: 'Bringe die Schritte einer Generation eines genetischen Algorithmus in die richtige Reihenfolge.',
   a: ['Fitness jedes Individuums bewerten', 'die fittesten Individuen auswählen (Selektion)', 'Eltern kombinieren (Crossover)', 'Nachkommen zufällig leicht verändern (Mutation)'],
   e: 'Bewerten – auswählen – kombinieren – verändern; die Nachkommen bilden die nächste Generation, und alles beginnt von vorn.', src: 'Zusatzfrage · OPAL 11.9'},
  {d: 2, t: '11.0 KI-Kickstart: Wie funktionieren Sprachmodelle?', typ: 'mehr', k: 2, q: 'Welche Aussagen über große Sprachmodelle stimmen?',
   a: ['Sie erzeugen Text, indem sie immer wieder ein wahrscheinliches nächstes Token wählen.', 'Sie können überzeugend klingende, aber falsche Aussagen erzeugen.',
       'Sie schlagen jede Antwort in einer geprüften Datenbank nach.', 'Sie verstehen Texte genauso wie Menschen und irren sich daher nie.', 'Sie arbeiten mit ganzen Sätzen statt mit Token.'],
   e: 'Sprachmodelle sagen Token für Token voraus. Was wahrscheinlich klingt, muss nicht stimmen – Aussagen muss man prüfen.', src: 'Zusatzfrage · OPAL 11.0'},
  {d: 3, t: '11.11 Gesellschaftliche Auswirkungen', typ: 'paare', q: 'Ordne jedem Fall das passende Risiko zu.',
   p: [['Ein Bewerbungsmodell wurde fast nur mit Daten von Männern trainiert', 'Verzerrung (Bias) in den Trainingsdaten'], ['Ein gefälschtes Video zeigt eine Politikerin bei einer Rede, die nie stattfand', 'Deepfake / Desinformation'],
       ['Niemand kann nachvollziehen, warum ein Kredit abgelehnt wurde', 'fehlende Erklärbarkeit'], ['Fotos aus sozialen Netzwerken werden ohne Zustimmung zum Training genutzt', 'Datenschutz']],
   e: 'KI übernimmt Muster aus ihren Daten – auch unfaire. Entscheidungen über Menschen sollten erklärbar und überprüfbar sein.', src: 'Zusatzfrage · OPAL 11.11'}
);
