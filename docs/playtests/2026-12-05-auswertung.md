# Auswertung: Persona-Playtest »C64-Veteran« (05.12.2026)

Rohprotokoll des Spielers: [2026-12-05-persona-c64-veteran.md](2026-12-05-persona-c64-veteran.md). Maschinenmitschnitt aller
Engine-Befehle: [2026-12-05-persona-c64-veteran.transcript.jsonl](2026-12-05-persona-c64-veteran.transcript.jsonl).

## Versuchsaufbau und Grenzen

- Spieler: KI-Agent ohne Vorwissen in der Rolle eines 50-jährigen Programmierers mit C64-Vergangenheit (mittelmäßig in Spielen,
  gutes Allgemeinwissen). Er schrieb sein Denkprotokoll selbst.
- Oberfläche: Kommandozeilen-Treiber über die Engine (Adventure-Text, C64-Bildschirm als Text, Statuszeile, Echtzeit-Takt für
  C64-Programme). **Ohne** Schreibtischbild, Klickflächen, Ton, Detailansicht und Dialogfenster (Speichern/Laden).
- Regeln: keine Spieldateien, keine Websuche, Hilfe nur über DENKE NACH und Notizblock. Die Prüfung der Werkzeugaufrufe ergab
  keinen Zugriff auf verbotene Pfade; der Mitschnitt stimmt mit dem Protokoll überein (5 Hilfen, 4 Parser-Fehlschläge).
- Einschränkungen: Der Spieler sah im Startkontext zufällig einen Commit-Titel mit dem Wort »Enttarnt« (vermerkt, nicht
  genutzt). Eine KI-Persona ersetzt keine Menschen: Sie liest gründlich und gleichmäßig, wird weder müde noch abgelenkt.
- Abbruch bei ca. 350 Einzelbefehlen (Vorgabe): **Do 20.11., 21:55**, einen Tag vor dem Finale. **Das Spielende wurde nicht
  erreicht.** Aussagen zu Freitag und den Enden fehlen.

## Ergebnis

| Kennzahl                    | Wert                                                                  |
| --------------------------- | --------------------------------------------------------------------- |
| Spielzeit im Spiel          | Fr 14.11. 16:00 bis Do 20.11. 21:55                                   |
| Werkzeugaufrufe / Befehle   | ca. 230 / ca. 350 (Mitschnitt: 640 Engine-Schritte)                   |
| Hilfen (DENKE NACH)         | 5 (Sa, So, Mi 2×, Do)                                                 |
| Parser-Fehlschläge (Engine) | 4 (`unknownWord` ×3, `bare` ×1)                                       |
| Rätsel gelöst               | Prolog, LADER, Schlüsselteile 1–3, Entschlüsselung, Club, BTX-Leihset |
| Note des Spielers           | 2 (gut)                                                               |

Der Spieler hat das Spiel über seine Rätsel gut durchlaufen und fand die C64-Simulation und das Zeitkolorit besonders stark.
Er würde weiterspielen und es C64-Bekannten empfehlen, Laien eher nicht.

## Befunde (nach Dringlichkeit)

Bewertung: **bestätigt** = im Code geprüft; **Eindruck** = nur Aussage des Spielers.

### A. Spielbarkeit

1. **Kein erkennbares Ziel in der Wochenmitte (Sa–Mi).** Bestätigter Eindruck des Spielers, deckt sich mit
   `PLAYTEST_REPORT.md` (Leerlauf). Ohne DENKE NACH wäre er nicht auf »Tage verstreichen lassen« gekommen. Er nutzte die Hilfe
   dreimal genau dafür. _Eindruck, bestätigt durch frühere Befunde._
2. **Parser bei nummerierten und gebindestrichten Namen.** _Bestätigt._ »neue diskette 1« wird als Antwort auf die Rückfrage
   des Spiels selbst nicht verstanden (`bare`). `lies box-artikel` und `lies datenartikel` scheitern (`unknownWord`).
   `untersuche kassettenhalter` scheitert, aber das Wort stammt aus der Bildbeschreibung meines Treibers; das Spiel nennt den
   Gegenstand »Kassettenrekorder«. **Messartefakt, kein Spielfehler.** Das Spiel schlägt Namen vor, die es dann
   nicht akzeptiert (»neue Diskette 1«): schlechteste Art von Parserfehler.
3. **Der Weg ins MODUL K ist bei jedem Besuch gleich lang** (LADER, RUN, RETURN, ←, RETURN, J), und der Ersatzschlüssel geht
   nach Neustart verloren, obwohl das Spiel `modkKey` speichert. _Eindruck._ Authentisch, aber ab dem fünften Besuch zäh.
4. **DENKE NACH kennt den Spielstand nicht genug.** Am Samstag spricht sie von der fehlenden Diskette 2, obwohl der Spieler
   schon entschlüsselt hatte. _Eindruck, wahrscheinlich bestätigt durch Hilfestufen pro Rätsel._
5. **Widersprüchliche Hinweise zum KNOTEN WEST** (»nachts« gegenüber »nach acht Uhr morgens«). _Eindruck._

### B. Inhaltliche Fehler

6. **»Im Flur der Brinkmanns«** (`facts.ts:207`), aber Ralfs Familie meldet sich mit »Bei Seidel« (`phone.ts`), und der Name
   Brinkmann wird dem Spieler nie vorgestellt. _Bestätigt._
7. **BTX »1200 Baud spürbar langsamer als der Textmodus«** (`sim/apps/btx.ts:72`). _Bestätigt._ Der Textmodus läuft mit
   300 Baud, BTX empfängt mit 1200 und ist schneller. Der Satz ist sachlich falsch; wahrscheinlich ist die Seitenaufbau-Dauer
   gemeint.
8. **Name »Seidel« taucht vor seiner Einführung auf** (LADER-Fund, Systemmeldung). _Eindruck, nicht geprüft._
9. **Unsichtbare Zeile 70: Erklärung ergibt keinen Sinn** (»Blau auf Blau – auf Seidels schwarzem Hintergrund wäre es ihm nie
   aufgefallen«). Der Spieler fand die Zeile zufällig, weil er schon vorher schwarz gepoket hatte. _Eindruck, Text prüfen._
10. **Kleinigkeiten:** Journal »heute mit der Post gekommen« noch am Samstag; Archivdiskette »drei« gegenüber »zwei Wochenenden«;
    Statuszeile zeigt nach Bezahlen der Rechnung weiter die alten Telefonkosten; Mailbox-Freitext bricht nach 38 Zeichen ab.
    _Eindruck, nicht geprüft._

### C. Kein Fehler des Spiels (Messartefakte)

- `speichern 1` und `spielstände` zeigten im Treiber keine Rückmeldung: sie öffnen in der App ein Dialogfenster.
- `frage ralf nach operation rewind` führt zu »GHOST?«: Das Thema »GHOST und den Freitag« fängt den Begriff REWIND ab. Wirkt
  verwirrend, ist aber beabsichtigt; ein eigener Satz zu REWIND würde es klarer machen.
- Der Spieler überspringt die halbe Schlüsseljagd durch einen Klartext-Angriff (»AN X ALLE«). Das ist eine Designfrage (ein
  Expertenweg ist laut Doku gewollt), kein Fehler.

## Was gut funktioniert hat

- C64-Simulation (Blockzahlen, PRESS PLAY ON TAPE, `N0:`, `GET#`/`ST`, eigenes BASIC-Programm), Zeitkolorit mit echten Daten,
  Mailbox-Texte, Ralf als Figur.
- Kein Soft-Lock, keine Engine-Fehler, keine Abstürze in 640 Schritten.
- Die Rätsel sind für einen C64-Kenner fair; die Lösung ist an echtem Wissen aufgehängt.

## Empfohlene Folgeschritte

1. Parser-Korpus erweitern (`src/tests/parserCorpus.test.ts`) um: `neue diskette 1` als Rückfrageantwort, `box-artikel`,
   `datenartikel`, `disketten-praxis`, `gebühren-listing`, `untersuche kassettenhalter`. Die Rückfragen müssen die Namen
   akzeptieren, die sie vorschlagen.
2. Texte korrigieren: Brinkmann/Seidel (Fakt `seidel_cleanout`), BTX-Baudrate, Erklärung der Zeile 70.
3. Hinweis am Mittwoch/Donnerstag stärken: Ziel nach dem Entschlüsseln (Club, GHOST) deutlicher ansprechen.
4. Den Versuch mit **Persona-Spielern ohne C64-Wissen** und einem Lauf **bis zum Spielende** wiederholen. Dieser Lauf zeigt nur
   die Sicht eines C64-Kenners bis Donnerstag.

## Nachtrag: umgesetzte Korrekturen (05.12.2026)

- Parser: Ralfs Diskette trug fälschlich die Adjektive `neue`/`erste`/`1` und stand damit gleichauf mit der neuen Diskette 1
  (dadurch `bare`-Fehlschlag bei der Antwort und falsche Diskette bei »lege neue diskette 1 ins laufwerk«, weil Ralfs Kopie
  im Inventar bevorzugt wurde). `neue` entfernt. Artikelnamen mit Bindestrich ergänzt (`disketten`, `box`, `daten`,
  `datenartikel`, `boxartikel`, `downloadartikel`); ein Treffer nur über Adjektive verliert gegen einen Substantivtreffer
  (`resolve.ts`), dadurch lösen sich »LISTING« und »GEBÜHREN-LISTING« sauber auf. Neue Fälle in `parserCorpus.test.ts`.
- Texte: »Im Flur der Brinkmanns« → »Im Flur bei Ralf zu Hause«; BTX-Seitenaufbau ohne falschen Vergleich mit dem Textmodus.
