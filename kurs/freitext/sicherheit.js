'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/sicherheit.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.sicherheit) && window.KURS.sicherheit.fragen.push(
  {d: 2, t: '8.3 Symmetrische Verfahren', typ: 'eingabe', ph: 'Geheimtext', q: 'Verschlüssele „HALLO“ mit der Caesar-Verschiebung um 3.', l: ['KDOOR'],
   e: 'Jeder Buchstabe rückt 3 Stellen weiter: H→K, A→D, L→O, L→O, O→R.', src: 'Zusatzfrage · Sicherheit 8.3'},
  {d: 3, t: '8.3 Symmetrische Verfahren', typ: 'eingabe', ph: 'Geheimtext', q: 'Verschlüssele „ABEND“ mit Vigenère und dem Schlüsselwort „KEY“ (A = 0 … Z = 25).', l: ['KFCXH'],
   e: 'A+K = K, B+E = F, E+Y = 4 + 24 = 28 mod 26 = 2 → C, N+K = 23 → X, D+E = 7 → H. Das Schlüsselwort wird wiederholt (KEYKE).', src: 'Zusatzfrage · Sicherheit 8.3'},
  {d: 3, t: '8.4 Kasiski-Test', typ: 'eingabe', num: true, ph: 'Schlüssellänge', q: 'Im Vigenère-Geheimtext wiederholen sich Folgen in den Abständen 12, 18 und 30. Welche Schlüssellänge ist am wahrscheinlichsten?', l: ['6'],
   e: 'Jeder Abstand ist ein Vielfaches der Schlüssellänge: ggT(12, 18, 30) = 6.', src: 'Zusatzfrage · Sicherheit 8.4'},
  {d: 3, m: true, t: '8.9 RSA', typ: 'eingabe', num: true, ph: 'd', q: 'RSA mit p = 5 und q = 11, öffentlicher Exponent e = 3. Berechne den privaten Exponenten d.', l: ['27'],
   e: 'n = 55, φ(n) = 4 · 10 = 40. Gesucht ist d mit 3 · d mod 40 = 1: 3 · 27 = 81 = 2 · 40 + 1, also d = 27.', src: 'Zusatzfrage · Sicherheit 8.9'},
  {d: 3, t: '8.9 RSA', typ: 'eingabe', num: true, ph: 'Geheimtext', q: 'Mit dem öffentlichen Schlüssel (e, n) = (3, 55) wird die Zahl m = 2 verschlüsselt. Welcher Geheimtext c entsteht?', l: ['8'],
   e: 'c = mᵉ mod n = 2³ mod 55 = 8. Entschlüsseln: 8²⁷ mod 55 = 2.', src: 'Zusatzfrage · Sicherheit 8.9'},
  {d: 3, m: true, t: '8.10 Diffie-Hellman', typ: 'eingabe', num: true, ph: 'Schlüssel', q: 'Diffie-Hellman mit p = 23 und g = 5. Alice wählt a = 6, Bob schickt B = 19. Welchen gemeinsamen Schlüssel s berechnet Alice?', l: ['2'],
   e: 's = Bᵃ mod p = 19⁶ mod 23 = 2. Bob erhält dasselbe: A = 5⁶ mod 23 = 8, und 8¹⁵ mod 23 = 2.', src: 'Zusatzfrage · Sicherheit 8.10'}
);
