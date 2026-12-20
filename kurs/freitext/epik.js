'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/epik.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.epik) && window.KURS.epik.fragen.push(
  {d: 3, m: true, t: '6 Darbietungsformen der Rede', typ: 'eingabe', ph: 'Fachbegriff', q: '„Er starrte auf den Brief. War das wirklich alles gewesen? Morgen würde er ihr schreiben, ganz bestimmt.“ – Welche Darbietungsform liegt im zweiten und dritten Satz vor?',
   l: ['erlebte Rede', 'die erlebte Rede'], e: 'Die Gedanken der Figur stehen ohne Begleitsatz (kein „dachte er“), in der 3. Person und im Erzähltempus (Präteritum) – typisch für erlebte Rede.', src: 'Zusatzfrage · Deutsch Kl. 10 Epik'}
);
