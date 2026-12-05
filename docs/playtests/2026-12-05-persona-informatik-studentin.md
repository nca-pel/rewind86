# Spielerprotokoll REWIND 1986 - Persona Informatik-Studentin

- Persona: Lena, 26, Informatik-Masterstudentin (Muenster), kein C64-/Mailbox-/BTX-Wissen, gute moderne IT-Intuition
- Datum: 05.12.2026
- Hinweis: **Simulierter Spieler** (kein Quellcodezugriff)

## Freitag, 14.11.1986

1. 16:00 `neu`, `nimm hoerer ab`. Ralf ruft an: hat ein unveroeffentlichtes Spiel, bringt Diskette vorbei. Gut erklaert, Notizen fuellen sich automatisch. [SPASS]
2. 16:02-16:15 Zeitschrift gelesen (Akustikkoppler, Diskettenpraxis, Listing, Box, Lesertipps, Kleinanzeigen, Zeichentabelle). Fuer mich als Nicht-C64-Kennerin sehr hilfreich: alle noetigen Basics stehen im Heft. Kleinanzeige: Mailbox BIT-SCHUPPEN GT, Tel. 23586, 18-24 Uhr. Ralf kommt, uebergibt Disk 1 (WT-07 ARBEITSKOPIE), muss zum Training.
3. 16:20-16:26 Computer eingeschaltet, Diskette eingelegt (Befehl "lege diskette ein" ging direkt). `LOAD"$",8` (aus dem Artikel) -> Dateien LADER, SPIEL.07, DATEN.07. LADER geladen und LIST: Zeile 70 leere REM, am Ende DATA 52,49,57,55,51 (Zeichentabelle -> 4 1 9 7 3, Ersatzwahl-Nummer). Lesertipp -> `POKE 53281,1`: Zeile 70 zeigt "K-SCHLUESSEL TEIL 1/3: 7302". [AHA] Schoen gestaltet, Hinweise stimmig.
4. 16:30 `RUN`: Spiel FERNHANDEL (Handelssimulation). Intro/Credits: "M.S." und kurz ein Pfeil oben links. Taste ARROW_LEFT -> verstecktes MODUL K. Verlangt Schluesseldiskette (2), die ich nicht habe; "eingeschraenkter Betrieb" J -> Kennung K-17, Option 3 verlangt 12-stelligen Ersatzschluessel (wohl 3x4 Ziffern, Teil 1 = 7302). [AHA]
5. 16:33 Nummer 41973 gewaehlt (`wähle 41973`), Hoerer in Koppler stecken, RETURN: Mailbox KNOTEN WEST, Zugang eingeschraenkt. Nachricht K-01 an ALLE verschluesselt (Fuenfergruppen), Rohdaten notiert. Systemmeldung erwaehnt WT-07; K-17 noch nie angemeldet. Mutter beschwert sich ueber die Leitung. Abgemeldet, aufgelegt. Kosten 0,23 DM. Verdacht: Geheimbund / Schmuggel / Strafsache. Ende "erster Abend", Spiel laeuft weiter.
   - Anmerkung: Fuenfergruppen-Text sieht nach klassischer Chiffre (Vigenere?) aus; Schluessel fehlt.
6. 16:42-20:45 Versuch, DATEN.07 per BASIC (OPEN/INPUT#) zu lesen: "DATEN VERSCHLUESSELT - nur mit Schluesseldiskette". Gewartet bis zum Abend (WARTE 30 x8; Familienereignisse). Gut, dass die Zeit sinnvoll vergeht. [SPASS]
7. 20:49-21:10 Archivdiskette eingelegt: ARCHIV (Adressbuch, nur Ralf), TERMINAL (Terminalprogramm). TERMINAL geladen, BIT-SCHUPPEN GT (23586) angerufen. Als GAST nur lesen: Bretter ALLGEMEIN (Regeln: Freischaltung dauert, echter Name beim Sysop), C64-ECKE (Hinweis: Cracker-Mailbox FLUX-HQ, 58331, ab 17 Uhr), CLUB (GHOST: Donnerstag 19 Uhr Jugendzentrum Clubabend, "FUERWAHR", "WEITER SO"). Beim zweiten Anruf Name JAN, neuer Benutzer, Freischaltung folgt spaeter. [AHA] Clubabend Donnerstag 19 Uhr.
   - [BUG?] Die Bedienung der Menues (RETURN = zurueck) ist verwirrend; ich bin mehrfach versehentlich in Unterbretter geraten, weil meine Tastenfolge asynchron lief. Eher Spielerfehler.
8. 21:10 SCHLAFE -> Samstag 15.11. 06:45, Schule. Telefonkosten 0,92 DM.

## Samstag, 15.11.1986

9. 13:00 Ralf ruft an (Anruf habe ich im Textfluss fast verpasst, weil die Ausgabe lang war). Ich frage nach Diskette, "versteckter Modus", Seidel, Arbeit: Seidel entwickelt Software in Guetersloh (Ariolasoft-Umfeld); Ralf sieht nach Diskette 2, "liegt wenn im abgeschlossenen Schrank". Er soll "unauffaellig" fragen - ich bin skeptisch, das koennte ihn verraten (aber ich habe ja selbst gefragt...).
10. 17:10 FLUX-HQ (58331, Cracker-Crew): Gast darf lesen; Hinweis auf Stardust BBS 61877 ab 19 Uhr, Rastar im Chat. Nichts Relevantes zum Fall. Telefonkosten steigen (1,38 DM).
11. 19:18 Stardust BBS: Chat mit Rastar (Menue 6): erklaert Rahmenfarb-Trick in BASIC (Zeilen 10-30 mit POKE 53280, WAIT 53265). Auf WT-07/Knoten West: "keine Ahnung, such dir eine andere Box". [FRUST] leicht, Sackgasse; wahrscheinlich nur Nebenstrang (Demo-Effekt im Rahmen, "Intruder" erwaehnt Text im Rahmen).

## Sonntag, 16.11.1986

12. 09:30-18:15 Bei Warten (WARTE 30 in Schleife) ist Ralf zu Besuch gekommen; der Besuch lief automatisch ab (Kuchen, FERNHANDEL zu zweit, Gespraech, Abgang), ich konnte danach noch Fragen stellen ("Schrank im Arbeitszimmer abgeschlossen. Keine Chance"). [BUG?] Ich habe den Besuch beim Warten beinahe verpasst, weil nur die Textmenge erschlaegt; die Hinweise waren aber vorhanden.
13. 18:16 Bit-Schuppen: Status MITGLIED (Post von Andi: freigeschaltet). Neue Boxliste: DATENKELLER 38104 (22-06 Uhr). Zappo fragt oeffentlich nach 41973 (Knoten West). Ich schreibe im Brett CLUB (an Ghost) eine Frage nach dem Clubabend (Donnerstag). Editor: max. 8 Zeilen, 38 Zeichen, Senden nur ueber leere Zeile - Bedienhinweis half, sonst haette ich es nicht gefunden.
14. 22:15 Datenkeller (Sysop Mole, Nachtbetrieb): Hinweise: "im Bit-Schuppen schreibt einer, der angeblich nur zuhoert. Der hoert wirklich zu." Und: "Im Knoten West gibt es Testkennungen, K-17 soll noch frei sein ... Nachrichten dort meist montags." [AHA] Verdacht auf Ghost als Zuhoerer/Mentor; als Informatikerin misstraue ich anonymen "Mentoren".

## Montag, 17.11.1986

15. Schule bis 13:30 (automatisch, WARTE). Spiel weist selbst darauf hin, jetzt Knoten West zu pruefen. Gut. Dafuer musste ich die Disketten umstecken (Archivdisk raus, Ralfs rein; Hand muss frei sein - das hat mich eine Minute aufgehalten, "Nimm sie zuerst heraus").
16. 19:52 SPIEL.07 per LOAD"..",8,1 geladen (startet von selbst), Intro -> Credits -> ARROW_LEFT -> MODUL K -> J -> 1 -> Nummer 41973. Knoten West: neue Systemnachricht "SCHLUESSELWECHSEL ZUM 21.11.": K-SCHLUESSEL TEIL 2/3: 1958; Teil 1 liegt "auf der Arbeitskopie (Sichtschutz)" = meine 7302; Teil 3 = Pruefband, geht per Boten. [AHA] Der Schluesselwechsel passiert am Freitag 21.11. - das ist mein Zeitlimit! Notiz angelegt.
17. Montag 20:04: Ralf angerufen (RUFE RALF AN geht). Antwort passte nicht zur Zeit (er spricht von "Viertel vor vier", obwohl es 20 Uhr ist), Themenantworten wiederholen sich ("Pass bloss drauf auf"). [BUG?] Gesprächsskript wirkt nicht situationsabhängig. Dann Schlaf.

## Dienstag, 18.11.1986

18. Schule bis 13:30 (automatisch). Abends Hinweis des Spiels: morgen Buss- und Bettag, Schluessel jagen; "Frag Ralf". Ralf ruft 20:00 an: Seidel hat Arbeitszimmer ausgemistet, Karton mit alten Kassetten im Flur fuer den Sperrmuell. Ich bitte Ralf, nach Kassette/Pruefband mit WT-07 zu suchen. Er sagt "spaetestens am Feiertag" Bescheid. [AHA] Pruefband = Kassette (Datasette!). Ich habe keine Ahnung, wie ich Kassetten am C64 lese; der Kassettenrekorder steht auf dem Tisch.

## Mittwoch, 19.11.1986 (Buss- und Bettag)

19. 15:00 Ralf bringt Kassette "WT-07 PRUEFBAND 3" aus dem Sperrmuell. Datasette hinter dem Monitor gefunden ("LEGE KASSETTE IN DATASETTE" - Hinweis steht in der UNTERSUCHE-Beschreibung, sonst haette ich lange gesucht). LOAD (ohne Namen, Geraet 1 ist Standard) -> LIST: Zeile 40 T=2213*2 -> Teil 3/3 = 4426. [AHA] Kleine Rechenaufgabe, schoen.
20. Gesamtschluessel 7302 1958 4426. SPIEL.07 per LOAD"...",8,1 neu geladen (diesmal startete es nicht von selbst - SYS 2064 aus dem LADER war noetig; Inkonsistenz zum ersten Mal, wo RUN reichte). MODUL K, Option 3: 12 Ziffern eingegeben. Knoten West: K-01-Nachricht jetzt entschluesselt: "AN ALLE STOP OPERATION REWIND BEGINNT FREITAG STOP ALLE KENNUNGEN BEREITHALTEN STOP KEINE TESTZUGAENGE MEHR". [AHA] Operation REWIND beginnt Freitag - meine Deadline. Speichern der Rohdaten scheiterte: "SCHREIBSCHUTZ - ANDERE DISK!" (Ralfs Disk hat zugeklebte Kerbe). Ich muss eine formatierte eigene Diskette nehmen.
21. 15:56-16:20 Neue Diskette formatiert (`OPEN 15,8,15,"N0:BEWEISE,01":CLOSE 15`, ca. 2 Min Spielzeit), dann wieder SPIEL.07 + Modul K geladen, Disketten im Betrieb getauscht (Modul laeuft im RAM), erneut Knoten West angerufen, K-01-Nachricht gelesen, S gedrueckt: "GESPEICHERT: K01.ROH (SEQ)" auf Diskette BEWEISE. Beweis gesichert. [AHA] Viel Disketten-Hin-und-Her - umstaendlich, aber atmosphaerisch (wie in der Realitaet).
22. 18:30 Bit-Schuppen: GHOST antwortet nicht direkt auf meine Frage, schreibt aber im Club-Brett "NACHTSCHICHT": "wer auf fremden Testzugaengen herumturnt, sollte wissen: jeder Anruf hinterlaesst eine Spur. Nicht im Netz - am Anschluss." Er scheint mich zu beobachten. Mir wird mulmig; Ghost weiss offenbar von meinen Anrufen bei Knoten West. [FRUST] leicht, aber auch Spannung. Als Informatikerin: anonym im Netz, kennt meine Aktivitaet -> misstrauisch.

## Donnerstag, 20.11.1986

23. Schule, abends 19:45 (ich habe in WARTE-30-Schritten bis 19:45 durchgewartet, weil ich dachte, 19 Uhr sei Beginn und ich koenne dann ja noch hingehen). `GEHE ZUM CLUBABEND` -> "Zum Computerclub? Wann der sich das naechste Mal trifft, weisst du gerade gar nicht." [STECKE FEST] obwohl ich die Ghost-Nachricht ("Donnerstag 19 Uhr Jugendzentrum") im Brett CLUB mehrfach gelesen hatte (auch als Mitglied). Das Spiel hat das Wissen nicht verbucht.
24. [HILFE] `a denke nach` x3 (ca. 12 erfolglose Versuche vorher: gehe zum club/computerclub/jugendzentrum/treffen, verknuepfe...). Stufe 3: "Lies den Rundbrief: Clubabend am Donnerstag, 20.11. Zwischen 18:30 und 19:30 Uhr: GEHE ZUM CLUB." Auf dem Tisch lag ein RUNDBRIEF, den ich nie bemerkt habe (in der Eingangsbeschreibung nicht erwaehnt, Ankunftsmeldung ging in meiner Textmenge unter). `LIES RUNDBRIEF` -> Clubabend 19 Uhr + BTX-Leihset der Post fuer Mitglieder, Clubtafel *123770#. Zu spaet: es ist 19:59, Fenster 18:30-19:30 verpasst; "Losgehen solltest du zwischen 18:30 und 19:30". [FRUST] Kein Hinweis im Spiel, dass das Zeitfenster eng ist; bei WARTE 30 gibt es keinen Zeitwarner. [BUG?] Ghost-Beitrag im Brett wurde nicht als Wissen gewertet (Clubabend-Termin).
   - Pech fuer die Persona: wahrscheinlich ist das BTX-Leihset jetzt nicht mehr erreichbar. Ich spiele weiter und schaue, was Freitag geht.

## Freitag, 21.11.1986

25. 13:30-20:00 Knoten West erneut besucht (Modul K, Ersatzschluessel 730219584426): neue Systemmeldungen: ABSCHALTUNG (alle Testzugaenge 20:00 gesperrt, Anschluss fuer Anweisungen offen bis 23:30) und PROTOKOLLIERUNG (ungewoehnliche Aktivitaet auf Testzugaengen, alles wird protokolliert). Hinweistext: "Um acht laeuft das ab, was seit Tagen auf dich zukommt". Bit-Schuppen: Ghost "STURMWARNUNG" ("wer etwas zu sagen hat, sagt es bevor es dunkel wird; Leitungen offen bis Mitternacht") - klingt wie ein Lockruf des "Mentors". Ich vertraue ihm nicht. Es kam keine Kontaktaufnahme per Telefon.
26. 20:31 Notruf 110 gewaehlt: "Notruf Polizei Guetersloh, was ist passiert?" Beim ersten Versuch tippte ich einen Satz ("erzaehle der polizei ...") und legte danach versehentlich auf; es kam nur "Mit wem moechtest du sprechen? Gerade ist niemand bei dir." [BUG?/FRUST] Nach dem Anruf passiert das Gespraech automatisch; ein WARTE genuegte. Spielende: 

**SPIELENDE - Ende: Enttarnt** (20:47 Uhr Spielzeit, Freitag 21.11.1986). Polizei kommt, Treffen an der Raststaette platzt, K-01 (Offizier aus Ost-Berlin) wird gestellt; Ralf grüßt nicht mehr, bleibt aber bei seiner Mutter.

## Gesamteindruck

Sehr stimmungsvoll und fuer eine C64-Unkundige machbar: das Journal erklaert fast alle Techniken (Diskette, Koppler, Zeichencodes, REM-Trick). Die Raetselkette (unsichtbare REM-Zeile, ASCII-DATA = Telefonnummer, Pfeiltaste im Intro, Ersatzschluessel aus drei Teilen, Pruefband per Datasette, Klartext-Anzeige) ist stimmig und fair. Die Atmosphaere (Mutter am Telefon, Gebuehren, Schule) ist gelungen. Das Medienbruch-Gefuehl (Adventure-Eingabe vs. C64-Tasten) funktioniert nach kurzer Eingewoehnung.

Note Spielbarkeit: **2-** (3 wegen der Zeitfenster-Falle)

## Wichtigste Probleme

1. [STECKE FEST] Clubabend: Ich habe die Ghost-Nachricht (Donnerstag 19 Uhr, Jugendzentrum) gelesen; das Spiel buchte das Wissen nicht, `GEHE ZUM CLUB` sagte "weisst du gerade gar nicht". Der Rundbrief lag unbemerkt auf dem Tisch; Fenster 18:30-19:30 durch WARTE 30 verpasst. [HILFE] x3 noetig. Dort verpasste ich vermutlich das BTX-Leihset.
2. WARTE 30 ueberspringt beliebig lang (z. B. "405 Minuten") und Ereignisse/Zeitfenster; keine Warnung vor Terminen. Auch Ralfs Besuch am Sonntag lief automatisch durch.
3. Gespraeche mit Ralf per Telefon wirken teils kontextblind (Antworten aus anderer Situation, Wiederholungen).
4. Disketten-Handling umstaendlich (Hand muss frei sein, Schublade, Archiv/Ralfs/neue Diskette); Modul laeuft im RAM, was gut ist, aber SPIEL.07 startete beim zweiten Laden nicht von selbst (SYS 2064 noetig).
5. Notruf: ein freier Satz fuehrt nicht zum Gespraech, man muss nur WARTEN. Unklar fuer Spieler.
6. Menuenavigation in den Boxen (RETURN = eine Ebene zurueck, Tasten werden asynchron abgearbeitet) verleitet zu Fehleingaben.

## Erreichtes Ende
**Enttarnt** (Spielende Freitag 21.11.1986, ca. 20:47 Uhr Spielzeit). [HILFE]-Einsaetze: 3 (alle Denkhilfe-Stufen 1-3 am Donnerstag).
