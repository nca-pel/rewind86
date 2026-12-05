# Auswertung: Persona-Playtest »Lehrerin ohne C64-Wissen« (05.12.2026)

Rohprotokoll: [2026-12-05-persona-ohne-c64.md](2026-12-05-persona-ohne-c64.md). Vergleichslauf mit Vorwissen:
[2026-12-05-auswertung.md](2026-12-05-auswertung.md). Der Mitschnitt dieses Laufs liegt als
[2026-12-05-persona-ohne-c64.transcript.jsonl](2026-12-05-persona-ohne-c64.transcript.jsonl) bei.

## Versuchsaufbau und Grenzen

- Spieler: KI-Agent in der Rolle einer 42-jährigen Grundschullehrerin (Krimi-/Rätselspiele mittel, **kein C64-Wissen**). Die
  Spielstand-Version ist der Stand nach den Parser-Korrekturen (`add5795`).
- Oberfläche wie beim ersten Lauf: Kommandozeile, ohne Schreibtischbild, Ton und Dialogfenster. Mein Treiber zeigt bei
  Spielende nur die Kennung (`end_cover`), **nicht** Titel und Text des Endes. Die Spielerin sah das Ende deshalb nicht.
- Regeltreue: Die Werkzeugaufrufe enthalten keinen Zugriff auf Spieldateien; geschrieben wurde nur das eigene Protokoll.
  Eingeblendete Hook-Hinweise (Dateinamen unter `src/`) und Commit-Titel im Startkontext hat sie nach eigener Angabe nicht
  genutzt.
- Eine KI-Persona liest gründlich und gleichmäßig; sie ermüdet nicht und verliert kein Interesse. Das macht den Lauf
  tendenziell leichter als ein echter Mensch.

## Ergebnis

| Kennzahl                      | Wert                                                                    |
| ----------------------------- | ----------------------------------------------------------------------- |
| Spielende                     | **erreicht:** `end_cover` am Fr 21.11., 21:27 (GHOST informiert)        |
| Engine-Schritte im Mitschnitt | 1200 (ca. 340 Einzelbefehle der Spielerin, Rest Takt des Treibers)      |
| Hilfen (DENKE NACH)           | 4                                                                       |
| Parser-Fehlschläge (Engine)   | 3 (`untersuche greetings`, `stecke btx-modul in den computer`, `hand?`) |
| Note der Spielerin            | 3 (befriedigend)                                                        |
| Kaufen / Empfehlen            | eher nein zum Vollpreis / mit Einschränkung                             |

**Kernaussage:** Auch ohne C64-Wissen ist das Spiel bis zu einem Ende durchspielbar. Die Zeitschrift und die Hinweise
erklären die nötigen Befehle ausreichend (nach Aussage der Spielerin »erstaunlich gut«). Das ist die wichtigste Bestätigung
für die Spielbarkeit. Es blieb aber bei einem einzigen Ende, ob das beste, ist offen.

## Befunde

Bewertung: **bestätigt** = im Code geprüft; **Eindruck** = Aussage der Spielerin.

### A. Spielbarkeit

1. **Themenliste in Gesprächen ist falsch.** _Bestätigt._ `THEMEN` meldet immer »Themen für das Gespräch mit Ralf«
   (`actions.ts`, `case 'topics'`), auch bei Brandt oder Seidel, und zeigt **alle** bekannten Themen, darunter Brandts Themen
   Thermoskanne und BTX. Die Spielerin tippte sie bei Ralf und bekam nur Ausweichsätze (»Hä? Keine Ahnung«). Das kostete sie
   viele Befehle. Die Liste muss nach Gesprächspartner filtern.
2. **Zustimmung wird nicht verstanden** (»ja«, »bitte guck nach«, »sage Ralf ja, schau bitte nach einer zweiten Diskette«).
   Beim Antworten auf Ralfs Frage greift der Parser nicht. _Eindruck; »ja« ohne Frage ist beabsichtigt (Korpustest)._
3. **Erster Denkanstoß nach dem Prolog ist zu vage**, die Spielerin kam erst durch Hinweise der Mailbox-Figuren darauf, Tage
   verstreichen zu lassen. Deckt sich mit dem Befund aus Lauf 1 (Leerlauf Sa–Mi). _Eindruck, zweimal bestätigt._
4. **Tasten kosten Spielzeit**; dadurch verpasste die Spielerin Ralfs Sonntagsbesuch (Ralfs Besuch ist zeitgebunden).
   _Eindruck, im Protokoll nachzusehen._
5. **Ein unbeabsichtigter Fehler in einer Frage an Seidel** (»frage seidel nach freitag«) verriet Brandt, ohne dass das Spiel
   zuvor warnte. Das ist als Konsequenz gedacht, nur nicht vorhersehbar. _Eindruck, Designfrage._
6. **Wiederholter Hardware-Aufwand** (Disketten wechseln, MODUL K neu starten, Hörer in den Koppler) ab dem fünften Mal zäh,
   wie in Lauf 1. _Eindruck, zweimal bestätigt._

### B. Fehler und Auffälligkeiten

7. **Intro: Pfeiltaste ←** nicht ohne Notizzettel zu erraten; das Fenster ist gewollt kurz (P03). Der Notizzettel half, die
   Spielerin kam durch. _Eindruck, gelöst._
8. **Ghosts »RE: FREITAG«** antwortet auf eine Nachricht, die die Spielerin so nicht geschrieben hatte. _Eindruck, nicht
   geprüft (Betreff-Zuordnung der Antworten in `networks.ts` ansehen)._
9. **Mailbox-Post:** nur die leere Zeile `c ` sendet; Texte werden bei ca. 38 Zeichen abgeschnitten (auch in Lauf 1).
   _Eindruck, zweimal bestätigt; Bedienungshinweis fehlt wahrscheinlich._
10. **Telex-Aufträge im Handelsspiel zeigen keine Rufnummer**, obwohl Ralf davon spricht. _Eindruck, nicht geprüft._
11. **»Ende des Prologs. Fortsetzung folgt«** erscheint mitten im Spiel. _Eindruck._ Das Fenster ist der Ausschnittsabschluss
    (`sliceEnd`) und lässt sich mit »Weiterspielen« schließen; für Spielende wirkt es irreführend. Entscheidung offen, ob der
    Text im Vollspiel entfallen soll.

### C. Messartefakte (kein Spielfehler)

- Spielende ohne Endtext: mein Treiber druckt nur die Kennung.
- `themen` mit »Gespräch mit Ralf« ist **kein** Artefakt, siehe Befund 1.

## Vergleich mit Lauf 1 (C64-Veteran)

| Aspekt       | Veteran (Lauf 1)                | Ohne C64-Wissen (Lauf 2)           |
| ------------ | ------------------------------- | ---------------------------------- |
| Erreicht     | Do 20.11., kein Ende            | Fr 21.11., Ende `end_cover`        |
| Befehle      | ca. 350, abgebrochen            | ca. 340, bis Spielende             |
| Hilfen       | 5                               | 4                                  |
| Note         | 2                               | 3                                  |
| Größte Hürde | Ziel in der Wochenmitte, Parser | Ziel in der Wochenmitte, Gespräche |

Die Hürde »Wochenmitte« tritt bei beiden Personas auf und ist damit der wichtigste gemeinsame Befund. Unterschiede liegen bei
der Note (Veteran lobt die Simulation, Laiin die Erzählung) und dem Parser in Gesprächen.

## Empfohlene Folgeschritte

1. `THEMEN` nach Gesprächspartner filtern und die richtige Überschrift setzen; Test ergänzen.
2. Ersten Denkanstoß nach dem Prolog konkreter fassen (»Ralf bringt die Kassette erst in ein paar Tagen …«).
3. Hinweis zum Absenden von Mailbox-Post (leere Zeile) im Editor einblenden.
4. Mailbox-Antworten (`RE: FREITAG`) und die Telex-Rufnummer im Handelsspiel prüfen.
5. Treiber um Endtext und Titel ergänzen und mindestens ein weiteres Ende durch eine dritte Persona spielen lassen.
