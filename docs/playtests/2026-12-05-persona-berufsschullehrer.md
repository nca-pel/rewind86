# Spielerprotokoll REWIND 1986 – Persona Markus (Berufsschullehrer)

- Persona: Markus, 38, Berufsschullehrer Elektrotechnik, Bielefeld, Jg. 1988, kein C64-Wissen, kennt Python und Lötkolben, mag Monkey Island, ungeduldig bei Leerlauf, loyal gegenüber Freunden, vorsichtig gegenüber Autoritäten.
- Datum: 05.12.2026
- Hinweis: **Simulierter Spieler** (kein Quellcodezugriff, nur Spiel + Protokoll)

## Freitag 14.11.

1. 16:00 `nimm hörer` – Ralf ruft an, hat ein unveröffentlichtes Spiel kopiert. `themen`, `frage ralf nach dem spiel`, `lege auf`. Klarer Einstieg, Themenliste hilft. [SPASS]
2. 16:03 `untersuche zeitschrift`, `schalte computer ein`, `warte` – Ralf kommt, drückt mir die Diskette in die Hand, ist sofort weg. Dass ich mit WARTE den Besuch auslöse, war mir nicht sofort klar, aber ok.
3. 16:30 `lege diskette ins laufwerk`, `c LOAD"$",8`: LADER, SPIEL.07, DATEN.07. Als Elektrolehrer reizt mich das sofort. Bedienung C64 vs Adventure (c / a) war nach der Hilfe klar.
4. 16:35 `LOAD"LADER"`/`RUN` – Titel »FERNHANDEL« (Wirtschaftssim). Spielt wirklich, Kaffee in Hamburg kaufen, in Köln für 3747 verkaufen. [SPASS] Kurzer Ausflug, 2 Handelsrunden.
5. 16:45 Journal gelesen (alle Artikel). Tipp „Unsichtbare Zeilen" + Zeichentabelle (48-57 = Ziffern) merkwürdig passend. [AHA] vermutet Rätsel.
6. 16:55 `LOAD"LADER"`, `LIST`: Zeile 70 REM leer, DATA 52,49,57,55,51 (=41973). `POKE 53281,0` + `LIST` – Zeile 70: »K-SCHLUESSEL TEIL 1/3: 7302«. [AHA] Sehr schön gelöst, Lesertipp führt direkt hin. Wirklich gutes Rätseldesign.
7. 17:00 `wähle 41973` (Ersatzwahl aus DATA, selbst per Zeichentabelle entziffert): Modem pfeift. Mit TERMINAL von meiner Archivdiskette: »UNBEKANNTES PROTOKOLL – ABBRUCH«. [STECKE FEST] kurz – ich merke: normales Terminal reicht nicht, Rätsel wird später gebraucht. Kein Frust, es fühlt sich wie ein Hinweis an.
8. 18:00–19:30 Mailboxen: BIT-SCHUPPEN GT (Gast lesen; als »JAN« angemeldet, Freischaltung folgt), FLUX-HQ, STARDUST BBS (Chat mit RASTAR, antwortet auf Stichworte). Viele Texte, Atmosphäre toll [SPASS]. Clubtermin Do 20.11., 19 Uhr, GHOST wirkt verdächtig altmodisch (FUERWAHR) [AHA]. Vater stört wegen der Leitung. Zwischendurch WARTE BIS 19 UHR (Abendbrot-Ereignis) – ok.
   - Unklar: Navigation in der Box (RETURN = zurück, mehrfach nötig) war anfangs fummelig; im Chat hat man den Eindruck, es gäbe ein Ziel, aber RASTAR schwafelt.
9. 21:00 Anruf bei Ralf – Stiefvater Seidel geht ran, Ralf: Spiel ist nur eine Wirtschaftssim, enttäuscht. Seidel arbeitet bei Ariolasoft-Umfeld in Gütersloh. Themenliste (THEMEN) zeigt klar, was ich fragen kann.
   - Entscheidungen Freitag: keine echte Weichenstellung, Antworten (z. B. »Pass bloß auf«) nur Info.

**Tagesbilanz Freitag: Langeweile 2.** Eigene Recherche trägt, Rätsel sind greifbar, ich wusste immer was als Nächstes (Mailboxen, Nummer anrufen). Einzig 2–3 WARTE-Pausen (WARTE BIS 18/19/21 UHR), die aber nötig waren.

## Samstag 15.11.

10. 06:45 `schlafe` -> Wecker, Schule. `warte bis zum nächsten ereignis` überspringt die Schule bis 12:00, Taschengeld (10 DM). Tobias erwähnt formatierte Disketten. Rundbrief (Clubabend Do 19 Uhr, BTX-Clubtafel *123770#) von der Mutter.
11. 12:08 Diskette formatiert (`OPEN 15,8,15,"N0:KOPIE,01":CLOSE 15`) – Journal-Artikel war eindeutig. [AHA] Die Hinweise greifen sauber ineinander.
12. 15:20 **Entscheidung:** Tobias will gegen 8 DM + 2 Demos eine Kopie von Ralfs Spiel (TAUSCHEN oder ABWIMMELN). Ich habe aus Loyalität zu Ralf ABWIMMELN gewählt (Reaktion: Tobias zuckt mit den Schultern). Klar, wie zu antworten (Hinweis in Klammern).
   - [BUG?] `frage tobias nach ...` / `rede mit tobias` geht nicht, THEMEN kennt Tobias nicht; `wimmle tobias ab` wird nicht verstanden, nur das nackte `abwimmeln`. Ich wollte erst nachfragen, woher er das weiß, ging nicht.
13. 17:40 Ralf ruft zurück (2:1 gewonnen, Seidel war samstags im Büro – ungewöhnlich). Nachfragen zu Seidel/Büro liefern nur Standardsätze („Wie immer. Redet nicht..."). Ich hätte gern mehr herausbekommen. [LANGWEILE] kurz
14. 18:05 BIT-SCHUPPEN: freigeschaltet, Mail von Andi, Mailboxliste: DATENKELLER 38104 nur 22:00-06:00. Beitrag im Brett CLUB geschrieben (Bedienung: nur `c ` mit leerer Zeile sendet; `k RETURN` sendet nicht) [BUG?].
   - FLUX-HQ: als JAN angemeldet, aber »NOCH NICHT FREIGESCHALTET«, Download nicht möglich.
15. 18:30 `warte bis zum nächsten ereignis` -> Abendbrot 19:15, dann gleich noch einmal -> **ich schlafe vor dem Bildschirm ein, es ist Sonntag 09:30**. Der Abend (inkl. DATENKELLER ab 22:00) ist weg, ohne dass ich es wollte. [FRUST] Ich wusste nicht, dass »nächstes Ereignis« 14 Stunden überspringt.

**Tagesbilanz Samstag: Langeweile 3.** Wichtige Entscheidung (Tobias) ok, aber danach viel Warten auf Boxen/Freischaltung, Ralfs Gespräche wiederholen sich, und mir war nach der Freischaltung nicht klar, welches Ziel gerade ist (Datenkeller? Spiel? Seidel?). 4 WARTE-Eingaben in Folge.

## Sonntag 16.11.
16. 09:30 Sonntag, Mutter wartet auf Besuch. `warte bis zum nächsten ereignis` -> Mittagessen (Volkstrauertag-Szene, schöne Stimmung [SPASS]), Anruf von Ralf: er kommt gegen 15:45 vorbei, ich soll den Computer anmachen. Ralfs Diskette eingelegt.
17. 15:45 **Ralf-Besuch**: wir spielen FERNHANDEL zu zweit (Kuchen, Mutter, Mathe-Ausrede) – hübsch. Themenliste mit FRÜHER, DEM MODUL (Modul: unbekannt, »Was für ein Modus?«). Ralf erzählt: nachts liest sein Stiefvater am Telefon Zahlen vor (immer 5 auf einmal), und in FERNHANDEL stehen echte Telexnummern, die Kölner steht auf Seidels Zettel. [AHA] Verdacht: Seidel hängt in etwas drin. Ralf bleibt beim Thema Seidel still, ich als Freund frage vorsichtig nach. Das war der erste Moment, wo mich die Story packt.
   - Anschließend FERNHANDEL gespielt, um den Telex-Auftrag zu finden: »KEIN TELEX-AUFTRAG OFFEN« – ich habe mehrere Tage gehandelt, ohne Auftrag zu sehen. Unklar, wie man ihn bekommt. [STECKE FEST] [LANGWEILE] (ich verstehe nicht, ob man das Handelsspiel vertieft spielen soll oder ob der Auftrag von außen kommt)
18. 22:00 Datenkeller (38104, nur nachts): als JAN registriert, nicht freigeschaltet. Mole schreibt von Testkennungen im »Knoten West« (K-17), Nachrichten dort montags; Gerücht, im BIT-SCHUPPEN höre einer »mehr als dir lieb ist« zu (GHOST?). 41973 nachts nochmal gewählt: weiterhin Modem, Terminal bricht ab. Ich notiere es im Notizblock.
   - Entscheidungen Sonntag: Gesprächsthemen bei Ralf (Seidel ansprechen oder lassen). Klar bedienbar über THEMEN/FRAGE.

**Tagesbilanz Sonntag: Langeweile 2.** Ralf-Besuch ist der stärkste Teil bisher; vorher/nachher viel WARTE (3x), aber nachvollziehbar. Unklar nur das FERNHANDEL-Telex-Ziel.

## Montag 17.11.
19. 06:45 Montag. `warte bis zum nächsten ereignis` -> Schule, 13:30 zu Hause (Schultag in zwei Zeilen erledigt, nichts passiert). [LANGWEILE] Ein Hinweis kommt mit: »Ob im KNOTEN WEST inzwischen etwas liegt? ... Mit dem Modul kommst du hinein« – schiebt mich an, aber ich wusste nicht, was »Modul« ist.
20. 16:34 Oma ruft an (reine Atmosphäre, nette Szene) [SPASS]. THEMEN zeigt jetzt »den versteckten Modus«.
21. 16:45 LADER starten, in den Credits die Taste ← gedrückt (die Credits zeigen ein ←, und Ralf hatte »Modus« gesagt) -> **MODUL K** (versteckt!). [AHA] Kennung K-17 (passt zu Moles Hinweis im Datenkeller). Disk 2 fehlt, »eingeschränkter Betrieb« mit J. »Verbindung herstellen«: Nummer 41973 wählen, Hörer in den Koppler, RETURN: ich bin in **KNOTEN WEST**. Gänsehaut, richtig gutes Kapitel [SPASS].
22. 17:00 In Knoten West: verschlüsselte Rundnachricht von K-01 (5er-Gruppen = wie Seidels Zahlen!), Systemmeldung mit Schlüsselteil 2/3 = 1958 (1/3 = 7302 aus dem Lader, 3/3 auf einem Prüfband, per Boten). Speichern ging nicht (Archivdiskette schreibgeschützt). Mutter stört wegen Pfeifton in der Leitung.
   - Entscheidungen Montag: Nachricht senden / nicht senden (Knoten West bietet »Nachricht senden« an) – ich lasse es vorsichtig. Es wird im Spiel nicht erklärt, was das Risiko wäre.
   - [AHA] Die Story zieht ab hier an. Ich wusste durchgehend, was als Nächstes zu tun ist (Hinweise: Modus, Mole, Journal).
23. 19:15 Abendbrot-Szene, dann Anruf bei Ralf: ich erzähle vom versteckten Modus. **Entscheidung angeboten**: Ralf soll in Seidels Arbeitszimmer GUCKEN, Seidel beim Abendbrot FRAGEN oder LASSEN. Ich (als loyaler Freund) wollte LASSEN, damit Ralf keinen Ärger kriegt. [BUG?] `lassen`, `lass es`, `sage ralf er soll es lassen` -> nur »Hä? Keine Ahnung...«; die Entscheidung wurde offenbar nicht erkannt (später meinte Ralf: Schrank sei abgeschlossen, »hab nix gesagt«). Ich weiß nicht, ob meine Wahl zählte. [FRUST]
24. 19:30 `warte bis zum nächsten ereignis` -> Schlafengehen, 11 Stunden weg, Dienstag 06:45.

**Tagesbilanz Montag: Langeweile 3.** Vormittag leer (Schule übersprungen), Nachmittag Knoten West = Höhepunkt (Spannung 1), Abend eine Entscheidung mit unklarer Eingabe. Ich wusste, was als Nächstes zu tun war, bis ich in Knoten West war; danach unklar (Teil 3/3 »per Boten«?).

## Dienstag 18.11.
25. 06:45–13:30 Schule per WARTE übersprungen (wieder nichts passiert) [LANGWEILE].
26. 16:20 Mutter ruft von der Treppe: Seidel hat angerufen, ob Ralf am Sonntag bei mir war. **Entscheidung:** WAHRHEIT oder NICHT da. Ich wählte WAHRHEIT (Mutter hat Ralf ja gesehen, Lüge wäre dumm); »Ob das klug war, weißt du nicht.« Klare Eingabe (Hinweis in Klammern), Folge aber unklar. [SPASS] spannende Mini-Entscheidung.
27. 17:00–19:15 `warte bis zum nächsten ereignis` (Kartoffelsuppe) [LANGWEILE], dann Rundgang durch Boxen: BIT-SCHUPPEN neu: GHOST warnt »Testzugänge hinterlassen Spuren – am Anschluss« [AHA, unheimlich]; ZAPPO fragt öffentlich nach 41973 (»geht nur mit Spezialmodul«), Andi bittet: Nummer für sich behalten. Stardust-Chat mit RASTAR bringt nichts zu Verschlüsselung [FRUST] (hatte kein Thema dafür).
28. 20:00 Ralf ruft an: Seidel hat Arbeitszimmer ausgemistet, Karton mit alten Kassetten im Flur (Sperrmüll). THEMEN zeigt jetzt »das Prüfband«. Ralf will am Feiertag (Mi) nachsehen und mir etwas bringen. [AHA] Also das Prüfband (Teil 3/3). 
29. 20:07 Knoten West nochmal: keine neuen Nachrichten, Anruf umsonst, Geld/Gebühren. [LANGWEILE]
   - Entscheidungen Dienstag: Mutter (Wahrheit/Lüge). Danach nur Warten.

**Tagesbilanz Dienstag: Langeweile 3.** Vormittag leer, Nachmittag eine gute Entscheidung und ein klarer neuer Hinweis (Kassetten). Wartezeiten dazwischen mit 3x `warte`. Ich wusste, was zu tun ist (auf Ralf warten), aber das ist passiv: ich konnte nichts aktiv beschleunigen. Chat/Boxen als Zeitvertreib trägt nicht.

## Mittwoch 19.11. (Feiertag)
30. 09:30 Feiertag. `warte bis zum nächsten ereignis` -> 15:00: Ralf kommt vorbei, bringt die Kassette »WT-07 PRÜFBAND 3«. Datasette hervorgekramt (Spiel baut das selbst auf: LEGE KASSETTE IN DATASETTE), `LOAD`, `LIST`: Teil 3/3 = 2213*2 = 4426 (ein bisschen Rechnen, schön für einen Elektroniker). [AHA] [SPASS]
31. 15:10 Modul K, Menü 3 »Ersatzschlüssel« – 12 Ziffern 7302 1958 4426. Knoten West: K-01-Nachricht entschlüsselt: »OPERATION REWIND BEGINNT FREITAG. ALLE KENNUNGEN BEREITHALTEN. KEINE TESTZUGÄNGE MEHR.« [AHA] Das Spiel heißt so! Außerdem neue Systemmeldung: Testzugänge werden protokolliert. Einmal brach die Verbindung ab ([BUG?] vermutlich Absicht: »Gegenstelle legt auf«, wirkte aber wie ein Fehler).
   - Das war ein richtiger Höhepunkt, das Rätsel mit 3 Teilen (Lader, Netz, Band) ist toll gebaut. Notiere: keine Wiederholung nötig, alle Hinweise im Notizblock.
32. 19:15 Abendessen-Szene (Mutter fragt, ob ich schlecht schlafe – nette Reaktion auf meine Aktivität). BIT-SCHUPPEN: nichts Neues. Unsicher, wem ich jetzt erzählen soll: Ralf, Ghost (Club Do 19 Uhr), Polizei? Es wurde nichts angeboten; ich entscheide mich, erst zum Clubabend zu gehen.
   - Entscheidungen Mittwoch: keine.

**Tagesbilanz Mittwoch: Langeweile 2.** Ralf bringt das Band, Datasette-Moment und Entschlüsselung sind starke 90 Minuten, dazwischen ein zäher Vormittag/Abend (3x WARTE). Ich wusste immer, was ich tun muss (Teil 3 holen, Schlüssel eintippen).

## Donnerstag 20.11.
33. 06:45 Schule per WARTE (zum x-ten Mal ohne Inhalt) [LANGWEILE]. Mutter erinnert um 18:30 an den Club, `gehe zum club`.
34. 19:00 **Clubabend**: Herr Brandt (Betreuer) sagt »Fürwahr«, »Weiter so«, schwarzer Kaffee -> er ist GHOST [AHA]. Er leiht mir das BTX-Set. Gespräch über THEMEN (das Spiel, Seidel, Ralf): sehr schöne, ausweichende Antworten (»manche Namen spricht man abends nicht laut aus«). Kein Entscheidungsdruck, aber ich spüre, dass er mir helfen will, auch wenn ich ihm nicht ganz traue (Markus misstraut Menschen mit Macht ein bisschen) [SPASS].
35. 20:40 BTX: Modul einbauen. Erst `stecke btx-modul...` -> »Wort modul kenne ich nicht«, danach `schalte computer aus` war schon passiert; `stecke btx-set in den modulschacht` ging. Clubtafel *123770# (»Das Wichtigste steht nie in den Menüs«). Ich probiere ~8 Seiten durch (Wetter, TV, Kino, Kleinanzeigen...) und rate Seitennummern (*123700#, *123771#, *123777#, *123780#, *123800# nicht vorhanden). [STECKE FEST] [LANGWEILE] Man hat den Eindruck, es gäbe versteckte Seiten, ich fand keine.
36. 21:00 [HILFE] `denke nach` (Stufe 1): »Vielleicht hat GHOST dir inzwischen etwas zu sagen.« -> BIT-SCHUPPEN: Beitrag »WER GERNE FRAGT« von GHOST (will, dass ich ihm schreibe, »nur mir«). **Entscheidung:** ich schreibe ins Brett CLUB: »AN GHOST: WAS IST FREITAG? ICH WEISS VON OPERATION REWIND. RALF IST NUR EIN JUNGE. BITTE HELFT.« (Nachricht ging raus.) Telefonkosten 7,77 DM – Vater wird meckern.
   - Entscheidungen Donnerstag: Ghost anschreiben ja/nein (frei formulierte Nachricht, klar). Ob ich Brandt direkt ansprechen soll (»Sind Sie GHOST?«) wurde nicht angeboten.

**Tagesbilanz Donnerstag: Langeweile 2.** Der Clubabend ist stark (neue Figur, Verdacht bestätigt), BTX-Suche nach versteckten Seiten ohne Anhaltspunkt zäh. Wusste zuletzt, was zu tun ist, dank Denkhilfe.

## Freitag 21.11. (Finale)
37. 13:30 Schule per WARTE (zum 5. Mal). 15:45 Ralf ruft an: Seidel packt Tasche + Telefonbuch. **Entscheidung:** Ralf soll Seidel heute Abend im Auge behalten (BEOBACHTEN) oder zu Hause BLEIBEN. Ich wählte BLEIBEN (Ralf schützen, loyal). `bleiben` wurde diesmal sofort erkannt. [SPASS]
38. 18:00 `warte bis 18 uhr` – Stimmungstext »Wem traust du?«. BIT-SCHUPPEN: keine Antwort von GHOST (nur eine Sturmwarnung: »wer etwas zu sagen hat, sagt es bevor es dunkel wird«). Knoten West: neue Meldung »Testzugänge ab 20:00 gesperrt, Anschluss offen bis 23:30«.
39. 19:15 `warte bis zum nächsten ereignis` -> Abendbrot; dann nochmal -> **20:00 Ereignistext mit den drei Wegen (110 / GHOST / Ralf / nichts)**, danach sind 1h45 vergangen und es ist 21:00, das Telefon klingelt. Der Text sagt, was ich tun kann, aber ich hatte da schon 1h45 Zeit verloren – ich habe es als »Spiel wartet nicht auf mich« empfunden. [FRUST]
40. 21:00 Anruf von Seidel (Ralfs Stiefvater): verlangt die Diskette Montag zurück, verplappert sich: »Halb zwölf an der Raststätte, dann ist alles erledigt« (Raststätte bei Gütersloh). Sehr gute Szene mit drei Fragen; klar, wie zu antworten [SPASS] [AHA].
41. 21:10 Ich gehe in den BIT-SCHUPPEN, schreibe GHOST: Seidel, Raststätte 23:30, »110 RUFEN?«. Keine Antwort (Mitleser in der Box, aber die Antwort kommt nicht in meiner Spielzeit). `warte 30` -> 21:47. Dann `warte bis zum nächsten ereignis` – **das springt über die gesamte Nacht**, ohne dass ich 23:30 oder die 110 gewählt habe.
42. **Ende: »Der Freitag vergeht«** (Spielende, Eingabe gesperrt, Sa 22.11. 06:45). Ich habe also nichts getan, ohne es zu wollen. [FRUST] Ich hatte eigentlich vor, bis 23:00 auf Antwort zu warten und dann ggf. die 110 oder Ralf anzurufen. `WARTE BIS ZUM NÄCHSTEN EREIGNIS` ist an dieser Stelle eine Falle – nirgends gewarnt, dass es hier das Finale überspringt. Als Spieler fühlt sich das unfair an.

**Tagesbilanz Freitag (Finale): Langeweile 3** (Spannung 1 beim Anruf Seidel / Raststätte, aber Frust über das verpasste Finale, zwei Mal längeres Warten auf Ereignisse, ein Schultag leer).

---

## Tabelle Langeweile (1 = sehr spannend, 5 = sehr zäh)

| Tag | Wertung | Begründung (kurz) |
|---|---|---|
| Fr 14.11. | 2 | Ralf-Anruf, Diskette, Lader-Rätsel, drei Mailboxen; wenig reines Warten, klare Ziele |
| Sa 15.11. | 3 | Tobias-Entscheidung (ABWIMMELN/TAUSCHEN) gut, sonst Taschengeld/Warten, FLUX nicht freigeschaltet, Abend wegen WARTE ungewollt übersprungen (Datenkeller verpasst) |
| So 16.11. | 2 | Ralf-Besuch (FERNHANDEL zu zweit) ist stark, Seidel-Andeutung; FERNHANDEL-Telexauftrag blieb unklar |
| Mo 17.11. | 3 | Vormittag leer (Schule per WARTE), Nachmittag Modul K und Knoten West = Höhepunkt, Abend Entscheidung (Ralf: GUCKEN/FRAGEN/LASSEN) mit unklarer Eingabe |
| Di 18.11. | 3 | Mutter/Seidel-Entscheidung (WAHRHEIT/NICHT), Ralfs Kassetten-Hinweis; viel WARTE, Boxen ohne Neues |
| Mi 19.11. | 2 | Prüfband + Datasette + Entschlüsselung (OPERATION REWIND) = sehr spannend, davor/danach Warten |
| Do 20.11. | 2 | Clubabend mit Brandt/GHOST sehr gut; BTX-Seitenraten zäh |
| Fr 21.11. | 3 | Ereignisse dicht (Ralf, Seidel), aber Finale durch WARTE-Sprung verpasst |

**Ergebnis zum Spielleiter-Fokus (Mitte Sa–Di):** Die Mitte ist *nicht* langweilig, aber *durchwachsen*. Highlights (Ralf-Besuch So, Modul K Mo) sind überragend. Die Schultage Mo/Di/(Do/Fr) sind je ein einzelner WARTE-Befehl ohne Inhalt; Abendessen-Texte wiederholen sich. Pro Tag etwa 3–5 reine WARTE-Eingaben. Entscheidungen mit Folgen in der Mitte: Tobias (Sa), Ralf gucken/fragen/lassen (Mo), Mutter Wahrheit/Lüge (Di) – das sind 3 in 4 Tagen, gut. Aber 2 davon waren für mich fühlbar folgenlos (Ralf: meine Eingabe wurde nicht erkannt; Mutter: »ob das klug war, weißt du nicht«).

## Gesamteindruck

Die Geschichte (Ralfs Diskette -> Lader -> Modul K -> Knoten West -> Prüfband -> OPERATION REWIND) ist für einen Elektrotechniker ein Fest: Rätsel greifen sauber ineinander, die Journal-Artikel liefern die Mittel, die Figuren (Ralf, Brandt/Ghost, Seidel) haben Profil. Die Zeitsteuerung ist problematisch: `WARTE BIS ZUM NÄCHSTEN EREIGNIS` überspringt ganze Abende (Sa Nacht, Fr Finale), ohne zu warnen. Ich habe dadurch das Datenkeller-Fenster am Samstag und das Finale am Freitag nicht aktiv gespielt. Die Telex/FERNHANDEL-Spur (»KEIN TELEX-AUFTRAG OFFEN«) blieb ohne Auflösung.

**Note: 3+ (2,7)** – tolle Inhalte, aber Pacing/Finale-Falle trüben stark.

## Wichtigste Probleme

1. `WARTE BIS ZUM NÄCHSTEN EREIGNIS` kann das Finale (Fr 21:47 -> Sa 06:45) und Nachtfenster (Sa 19:15 -> So 09:30) überspringen; Ende »Der Freitag vergeht« wirkt wie Strafe für ein harmloses Warten. Am Abend des Finales sollte WARTE zeitlich an 23:30 gebunden sein, und »Schlafe« nicht vor 23:30 gehen.
2. Schultage (Mo–Fr) kosten je ein WARTE ohne jedes Ereignis; Vorschlag: pro Schultag eine kleine Szene/Gespräch (Tobias, Wiegand, Klassenkameraden).
3. Entscheidungsworte werden nicht immer erkannt (`lassen`, `lass es`, `wimmle tobias ab`; Ralf-Gespräch vom Mo). Erwartung: auch im Telefonat entscheiden zu können. `k RETURN` sendet keine BBS-Nachricht, `c ` (leer) schon.
4. THEMEN kennt Tobias nicht, `frage tobias...` geht nicht.
5. FLUX-HQ/STARDUST: Freischaltung ohne Folgen; Chat mit RASTAR liefert Keyword-Antworten, die zu nichts führen. FERNHANDEL Telex-Auftrag bleibt ohne Weg (»KEIN TELEX-AUFTRAG OFFEN«).
6. BTX-Clubtafel verspricht »mehr als den Termin«, aber ich fand keine versteckte Seite; [HILFE] Stufe 1 (»Vielleicht hat GHOST dir etwas zu sagen«) war nötig. Seitenraten (*123xxx#) ist zäh.
7. Telefonkosten laufen (8,46 DM bei 33,50 DM Taschengeld): Konsequenz (Vater) spürte ich nicht, außer 2-3 Kommentaren.

## Zusammenfassung

- Erreichtes Ende: **»Der Freitag vergeht«**
- Spielzeit: Fr 14.11. 16:00 bis Sa 22.11. 06:45 (Spielende)
- [HILFE]-Einsätze: **1** (`a denke nach` Stufe 1 am Do 21:00)
- Langeweile je Tag: Fr 2, Sa 3, So 2, Mo 3, Di 3, Mi 2, Do 2, Fr 3
