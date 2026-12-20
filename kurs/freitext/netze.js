'use strict';
// Freitext-Fragen (typ: 'eingabe') zu kurs/netze.js – werden vom Spiel zurzeit NICHT geladen.
// Grund: Die Prüfung vergleicht Zeichen für Zeichen; Tippfehler, Einheiten oder andere richtige Formulierungen zählen als falsch.
// Gedacht für später, wenn Antworten z. B. von einem KI-Modell inhaltlich bewertet werden können.
(window.KURS && window.KURS.netze) && window.KURS.netze.fragen.push(
  {d: 3, t: '7.6 Subnetting, CIDR, VLSM, VLANs', typ: 'eingabe', ph: 'Netzadresse', q: 'Wie lautet die Netzadresse von 192.168.10.77/26?',
   l: ['192.168.10.64'], e: '/26 → Maske 255.255.255.192, Blockgröße 64. 77 liegt im Block 64 bis 127, also Netzadresse 192.168.10.64.', src: 'Zusatzfrage · Netze 7.6'},
  {d: 3, t: '7.6 Subnetting, CIDR, VLSM, VLANs', typ: 'eingabe', ph: 'Broadcast-Adresse', q: 'Wie lautet die Broadcast-Adresse von 192.168.10.77/26?',
   l: ['192.168.10.127'], e: 'Alle 6 Hostbits auf 1: 64 + 63 = 127 → 192.168.10.127.', src: 'Zusatzfrage · Netze 7.6'},
  {d: 3, m: true, t: '7.6 Subnetting, CIDR, VLSM, VLANs', typ: 'eingabe', num: true, ph: 'Präfixlänge',
   q: 'Ein Subnetz braucht Adressen für 50 Geräte und das Gateway. Welche Präfixlänge ist die größte, die gerade noch reicht? (Zahl ohne /)', l: ['26'],
   e: 'Bedarf 50 + 1 = 51, dazu Netz- und Broadcast-Adresse → mindestens 53 Adressen. 2⁵ = 32 reicht nicht, 2⁶ = 64 schon: 6 Hostbits → /26.', src: 'Zusatzfrage · Netze 7.6'},
  {d: 2, t: '7.6 Subnetting, CIDR, VLSM, VLANs', typ: 'eingabe', num: true, ph: 'Anzahl', q: 'Wie viele Hosts kann man in einem /27-Netz adressieren?', l: ['30'],
   e: '32 − 27 = 5 Hostbits → 2⁵ = 32 Adressen, minus Netz- und Broadcast-Adresse = 30.', src: 'Zusatzfrage · Netze 7.6'}
);
