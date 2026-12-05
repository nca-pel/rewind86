# Playtest REWIND 1986 – Persona »C64-Veteran«

- **Persona:** Mann, 50, Deutscher. Hatte in den 80ern einen C64 (LOAD"$",8, LIST, RUN, LOAD"*",8,1, POKE 53280/53281, Datasette, 1541, etwas BASIC). Mailboxen/Akustikkoppler vom Hörensagen. Heute Programmierer bei einem Telko. Mittelmäßiger Spieler, gutes Allgemeinwissen.
- **Datum:** 2026-12-05
- **Hinweis:** Simulierter Spieler (KI in Persona), Kommandozeilen-Oberfläche statt Browser.
- **Vorwissen:** Nur »Jan, 16, November 1986, Text-Adventure mit simuliertem C64«.

## Spielverlauf

1. `hilfe` – Übersicht der Oberfläche. Denke: Aha, es gibt eine Adventure-Zeile und eine C64-Zeile. Zwei Ebenen, gefällt mir schon mal.
2. 16:00 `neu` – Freitag 14.11.1986, Rheda-Wiedenbrück, Telefon klingelt. Denke: Rheda-Wiedenbrück, ausgerechnet. Akustikkoppler am Telefon mit Wählscheibe, das Bild stimmt. [SPASS]
3. 16:01 `a nimm hörer` – Ralf: hat ein unveröffentlichtes Spiel, bringt die Diskette vorbei. Nummer 47112 notiert. Denke: Raubkopie vom Stiefvater, klassisch.
4. 16:01–16:05 `a themen`, `a frage ralf nach dem spiel / der diskette / dem training / zusammen spielen` – Stiefvater hatte eine Arbeitsdiskette, Ralf hat freitags Training. Denke: Das Gesprächssystem mit THEMEN ist angenehm, kein Raten von Stichwörtern.
5. 16:05 `a lege auf` – »In zehn Minuten da«.
6. 16:06 `a schalte den computer ein` – Blauer Startbildschirm, 38911 BASIC BYTES FREE. [SPASS] Gänsehaut. Hinweis auf C64>-Modus.
7. 16:06 `c POKE 53280,0:POKE 53281,0` – Rahmen und Hintergrund schwarz. Denke: Erste Amtshandlung wie früher. Funktioniert!
8. 16:07 `c LOAD"$",8` – Keine Diskette, ?FILE NOT FOUND ERROR. Denke: Echt hätte die 1541 eher ewig gesucht bzw. DRIVE NOT READY gemeldet, aber geschenkt.
9. 16:08 `a schau dich um` – Schreibtisch mit Brandlöchern vom Lötkolben. Schöne Atmosphäre.
10. 16:09–16:17 `a lies zeitschrift`, `lies artikel`, `lies kleinanzeigen`, `lies listing`, `lies tabelle` – Akustikkoppler-Anleitung; Mailbox BIT-SCHUPPEN GT, Tel. 23586, 18–24 Uhr; Listing CODE-KNACKER (Mastermind in BASIC); Zeichentabelle 48–57 = Ziffern. Denke: Die Zeichentabelle riecht nach Rätsel. Mastermind kenne ich, »Ziffern dabei« zählt auch die richtigen mit, merke ich mir. Lesen kostet Spielzeit (1–3 Min pro Artikel), okay.
11. 16:17 Ralf klingelt, drückt mir die Diskette in die Hand und ist weg.
12. 16:18 `a untersuche diskette` – »WT-07 ARBEITSKOPIE – DISK 1«, Schreibschutz zugeklebt. Denke: Disk 1 → es gibt eine Disk 2.
13. 16:19 `a lege diskette ins laufwerk` – Klack.
14. 16:20 `c LOAD"$",8` + `c LIST` – LADER (2), SPIEL.07 (161), DATEN.07 (23, SEQ), 478 blocks free, ID »MS 2A«. Denke: MS – das sind wohl Initialen.
15. 16:22 `c LOAD"LADER",8` + `c LIST` – [AHA] Zeile 70: »REM K-SCHLUESSEL TEIL 1/3: 7302«, angeblich blau auf blau versteckt. Zeile 910 DATA 52,49,57,55,51 mit »ERSATZWAHL (NUR TEST)«. Denke: Mit der Tabelle = »41973«. Ersatzwahl = eine Telefonnummer! Kopfrechnen geht noch.
    [BUG?] Der Text sagt »Blau auf Blau – auf Seidels schwarzem Hintergrund wäre es ihm nie aufgefallen«. Ich hatte selbst den Hintergrund auf Schwarz gepoket; und blaue Schrift auf schwarzem Hintergrund sieht man ja eher. Die Logik des Satzes verstehe ich nicht. Außerdem: Wer ist Seidel? Den Namen hat mir das Spiel noch nie genannt.
16. 16:26 `c RUN` – Logo »WT-07«, dann »FERNHANDEL – Wirtschaftssimulation (Arbeitstitel)«.
17. 16:26 `k RETURN` – Credits: Programm »M.S.«. Rahmen flackert, oben links blitzt »←«.
18. 16:28 `k ARROW_LEFT` – [AHA] Intro bricht ab, »** MODUL K ** V0.7 – SCHLUESSELDISKETTE (2) IN LAUFWERK 8 EINLEGEN«. Denke: Die ←-Taste oben links auf der Tastatur, natürlich. Das ist kein Spiel, das ist irgendwas Verstecktes. Spannend. Aber Disk 2 habe ich nicht.
19. 16:28 `k RETURN` – »?SCHLUESSEL NICHT GEFUNDEN – EINGESCHRAENKTER BETRIEB? (J/N)«.
20. 16:28 `k J` – Menü: Verbindung herstellen / Kennung / Ersatzschlüssel eingeben / Ende. Kennung K-17.
21. 16:28 `k 2` – K-17, Testzugang, nur Lesen, Schlüssel fehlt (Disk 2).
22. 16:28 `k SPACE`, `k 1` – »WAHLDATEN: AUF DISK 2 – ERSATZWAHL: SIEHE LADER. Nummer am Telefon wählen, Hörer in den Koppler, dann RETURN«. [AHA] Bestätigt: 41973 ist die Ersatzwahl.
23. 16:29 `a wähle 41973` – Pfeifton, ein Modem. Kosten 0,23 DM.
24. 16:30 `a lege hörer in den koppler` – Träger-LED leuchtet.
25. 16:31 `k RETURN` – [SPASS] »VERBUNDEN – 300 BAUD – KNOTEN WEST«. Denke: Herzklopfen auch bei mir. So hat man sich das damals vorgestellt, WarGames lässt grüßen.
26. 16:32–16:35 Nachrichten gelesen: SYSTEM an K-17 (Testzugang mit Arbeitskopie WT-07 ausgeliefert, wird nach Erprobung gelöscht), K-01 an ALLE: verschlüsselte Fünfergruppen. Mutter ruft wegen Gepfeife in der Leitung. [SPASS] `k S` zum Speichern: »SCHREIBSCHUTZ – ANDERE DISK!«. Denke: Logisch, Kerbe zugeklebt. Bräuchte eine eigene Diskette. Systeminfo: K-17 war nie angemeldet. Hmm, fällt also auf.
    Wieder »Seidels Umfeld« in der automatischen Notiz. [BUG?] Ich vermute, Seidel ist Ralfs Stiefvater, aber das Spiel hat mir den Namen nie gesagt.
27. 16:36 `k 4` abmelden, `a lege auf` – »Ende des Prologs. Fortsetzung folgt …«, Knopf »Weiterspielen«. Denke: Ach, schon? Na gut, es geht weiter.
28. `notiere …` – Chiffretext abgeschrieben (Notizblock), weil ich nicht speichern konnte. Gedanke: Fünfergruppen, Buchstaben – könnte Vigenère sein. Schlüssel 3-teilig, Teil 1 = 7302? Mal sehen.
29. 16:36 `k 3` im Modul K – »ERSATZSCHLUESSEL 12 ZIFFERN, WIRD NICHT GEPRUEFT«. Denke: 3 × 4 Ziffern, Teil 1 = 7302. Fehlen zwei Teile. `k RUNSTOP`, `k 4` → READY.
30. 16:36 DATEN.07 lesen: Kleines OPEN/GET#-Programm getippt und `c RUN` – [FRUST, aber eigene Schuld] Statt meines Programms startet das Intro wieder: Ich hatte vergessen NEW zu tippen, meine Zeilen 10–30 haben sich mit dem Rest vom LADER vermischt, Zeile 50 hat SPIEL.07 nachgeladen. Genau wie früher! [SPASS] `k RUNSTOP` bricht ab. Dann `c NEW`, Programm neu, `c RUN`: »DATEN VERSCHLUESSELT – ZUGRIFF NUR MIT SCHLUESSELDISKETTE«. Denke: Toll, dass GET#/ST überhaupt verstanden wird.
31. `notizen` – Das Spiel sortiert alles in Personen/Orte/Codes/Verdacht/Gegenstände. Sehr übersichtlich.
32. 16:41 `a öffne schublade` – Diskette »1001«, Archivdiskette, fünf neue Disketten. Denke: Neue Disketten = unformatiert vermutlich. Damit kann ich die Rohdaten speichern.
33. 16:43 Disketten untersucht: »1001« = Demo INTRUDER by 1001 FIGHTERS (schöne Anspielung, 1001 Crew gab es ja wirklich), Archiv = selbstgeschriebenes Programm.
34. 16:45 Disketten getauscht, `c LOAD"$",8` – JANS ARCHIV: ARCHIV, ARCHIV.DAT, TERMINAL, HALLO, 598 blocks free. Denke: 598 + 66 = 664. Die Blockzahlen stimmen. Hier hat jemand aufgepasst. [SPASS]
35. 16:49 ARCHIV gestartet: Personen (Ralf, Einstein-Gym. Rheda), Telefon (Ralf), Mailboxen leer. Neuer Eintrag »KNOTEN WEST« angelegt, die 1541 rattert. Nett.
    Kleinigkeit: Beim Untersuchen der Archivdiskette hieß es »drei Wochenenden und ein halbes Dutzend Nächte«, beim Starten »zwei Wochenenden Arbeit«. [BUG?] (Text-Inkonsistenz)
36. 16:52 `LOAD"HALLO"` + LIST – »HALLO RALF! C64 RULEZ«. Schmunzeln.
37. 16:54 TERMINAL geladen + LIST – nur »10 SYS2061«. Maschinensprache, klar.
38. 16:54 `a lies disketten-praxis` – [BUG?] Parser fragt »Welche Diskette meinst du: Ralfs …, 1001, … oder Diskettenartikel?« – obwohl der Umschlag genau »DISKETTEN-PRAXIS« nennt. Mit `lies diskettenartikel` ging es: Formatieren mit OPEN 15,8,15,"N0:NAME,ID":CLOSE 15. Denke: Kenne ich, gut erklärt.
39. 16:56 `a lies daten aus der box` – [BUG?] Spiel zeigt mir stattdessen die Beschreibung der Archivdiskette! `lies box-artikel` → »Das Wort box kenne ich nicht«, `lies mailbox-artikel` → wieder DFÜ-Artikel, `lies datenartikel` → unbekannt. [FRUST] Den Artikel »DATEN AUS DER BOX« bekomme ich nicht zu lesen.
40. 16:56 `a hilfe` – Befehlsübersicht: WARTE, SCHLAFE ab 21 Uhr, SPEICHERN, VERKNÜPFE A MIT B, DENKE NACH. Gut zu wissen.
41. 16:57 `a speichern 1` – keinerlei Rückmeldung. [BUG?] Hat es gespeichert?
42. 16:57 `a lies lesertipps` – [AHA] Unsichtbare REM-Zeilen durch Farbcodes, POKE 53281. Denke: Ha, das Rätsel hatte ich durch meinen Nostalgie-POKE schon vorher unabsichtlich gelöst. Das erklärt den Text von vorhin teilweise.
43. 16:57 `a lies gebühren-listing` → »Welche Listing meinst du: Listing des Monats oder Gebühren-Listing?« [BUG?] (Bindestrich-Wörter werden nicht erkannt; außerdem »Welche Listing« grammatisch falsch.) `lies gebührenlisting` geht: 8-Minuten-Takt zu 23 Pf.
44. 17:03 Disketten umräumen: `lege neue diskette 1 ins laufwerk`, `lege die erste neue diskette ins laufwerk`, `nimm neue diskette 1` → jedes Mal »Welche Diskette meinst du: Ralfs Spielediskette oder neue Diskette 1?« [FRUST][BUG?] Das Spiel schlägt mir »neue Diskette 1« vor, versteht es dann aber selbst nicht. `a neue diskette 1` als Antwort geht auch nicht. Erst `nimm leere diskette 1` klappt. Vier verschwendete Züge.
45. 17:06 `lege diskette ins laufwerk`, `c OPEN 15,8,15,"N0:JANS DATEN,JK":CLOSE 15` – Die 1541 knattert zwei Minuten, formatiert. [SPASS] Das Geräusch hört man förmlich.
46. 17:11–17:19 Ralfs Diskette rein, LADER, RUN, RETURN (zu früh – war noch im Logo, musste nochmal), ←, RETURN, J. Wieder im Modul K.
47. 17:21 Während Modul K läuft, Diskette gegen meine formatierte getauscht. Dann 1, wählen, Koppler, RETURN, Nachricht 1, `k S`. – [AHA] »GESPEICHERT: K01.ROH (SEQ)«. Das Spiel sagt: »Ein eigenes BASIC-Programm könnte sie mit OPEN und INPUT# lesen – und rechnen.« Denke: Aha, also wird man selbst ein Entschlüsselungsprogramm schreiben müssen. Ich bin Programmierer, das gefällt mir! Kosten jetzt 0,46 DM.
48. 17:28 Abgemeldet, aufgelegt, Modul beendet.
    Gedanke zur Chiffre: Fünfergruppen, Schlüssel 12 Ziffern, wahrscheinlich Ziffer = Verschiebung pro Buchstabe (Vigenère-Art, mit Zahlen wie beim »Gronsfeld«-Verfahren). Probe mit Teil 1 = 7302 rückwärts verschoben: H-7=A, Q-3=N, X-0=X, C-2=A → »ANXA…«. [AHA] X als Worttrenner wie bei Funksprüchen – »AN X ALLE«? Dann wären die nächsten drei Schlüsselziffern M→L=1, U→L=9, J→E=5. Ehrlich: Das ist ein Glückstreffer aus dem Funker-Wissen (X als Trenner kennt man aus Kriegsfilmen). Ich lasse das erst mal als Vermutung stehen und suche die echten Schlüsselteile im Spiel.
49. 17:29–17:32 Radio: Popwelle, BFBS (»Soldatensender«, das kenne ich aus Ostwestfalen), UKW 2 mit Nachrichten: Reagan und Iran-Waffen, Kronzeugenregelung, Sandoz-Chemieunfall bei Basel. [SPASS] Zeitkolorit stimmt genau für November '86.
50. 17:32 `a untersuche kassettenhalter` – »Das Wort kassettenhalter kenne ich hier nicht«, obwohl das Bild ihn beschreibt. [BUG?] `untersuche kassettenrekorder` geht.
51. 17:34 `untersuche tür` – Aufkleber »Computer-Zone – Eltern bitte klopfen«. Herrlich.
52. 17:34 `a warte 30` – Vater kommt nach Hause. 18:04.
53. 18:07 Disketten umgeräumt, Archivdiskette rein, TERMINAL geladen und gestartet. Wählen 23586, Koppler, RETURN.
54. 18:14 [SPASS] »BIT-SCHUPPEN GT, Sysop ANDI, 300 Baud 8N1, max. 30 Minuten«. Name `c JAN`, als neuer Benutzer angemeldet: nur lesen bis zur Freischaltung.
55. 18:15–18:21 Bretter gelesen: Regeln (keine Raubkopien, echter Name beim Sysop), Kalle mit 38 Mark Telefonrechnung (köstlich, kenne ich), Zappo: INTRUDER von 1001 schreibt Text in den Rahmen; Zappo: Cracker-Box FLUX-HQ Tel. 58331 ab 17 Uhr, Effekte zum Nachtippen; Andi: Koppler steigt aus → Tür zu. Brett CLUB: GHOST, »FUERWAHR, der Donnerstag lohnt sich: 19 Uhr im Jugendzentrum. Bringt Disketten mit. WEITER SO.« Denke: GHOST ist verdächtig väterlich. Club donnerstags im Jugendzentrum – vielleicht die »ALLE« von K-01? Dateien: BIORHYTHMUS, ZAHLENRATEN (Download erst nach Freischaltung vermutlich).
56. 18:22 Abgemeldet. Telefonkosten 0,92 DM.
57. 18:22–18:25 Aufgelegt, FLUX-HQ (58331) angewählt, als GAST rein. »THE CRACKING CREW FLUX, Sysop KRAKEN«.
58. 18:26–18:32 Bretter: Uridium-Intro mit 3 Scrollern, Hubbard/Commando-Musik (»Mein Vater bittet um Ruhe. Er bittet auch um mehr Lautstärke.« [SPASS] herrlich), Box-Tipp STARDUST BBS 61877 ab 19 Uhr, Chat mit Cracker RASTAR. Szene-Tratsch »Rot gegen Grün«, 38 Mark sind Kunst. Vater klopft: »Hängst du schon wieder an der Leitung?« Dateien: STERNE, BALKEN, FLUX-INTRO. Nichts geladen.
    Denke: Die Atmosphäre ist großartig. Aber so richtig weiß ich noch nicht, wo das Spiel mich hinhaben will. Schlüsselteile 2 und 3 fehlen. Plan: 19 Uhr STARDUST, RASTAR fragen.
59. 18:33 Abgemeldet, aufgelegt. Telefonkosten 1,38 DM.
60. 18:35 Terminal beendet, meine formatierte Diskette rein, K01.ROH mit kleinem GET#-Programm ausgegeben: Die Fünfergruppen stehen 1:1 in der Datei.
61. 18:35–18:36 [SPASS] Eigenes Entschlüsselungsprogramm getippt (10 Zeilen: INPUT Schlüssel, OPEN, GET#, ASC, Ziffer abziehen, mod 26, PRINT CHR$) und mit `SAVE"ENTSCHLUESSLER",8` gespeichert. »SAVING ENTSCHLUESSLER« – herrlich. Der BASIC-Interpreter kann ASC, VAL, MID$, CHR$, GET#, ST. Respekt.
62. 18:36 Test mit Schlüssel 7302195 + 00000 (meine Vermutung von Eintrag 48): »ANXALLEFWXQVXOPERATQSRZXEWIND…«. [AHA] Bestätigt: Ziffer abziehen ist richtig, X ist der Worttrenner. Auf dem Notizzettel weitergeraten: »XOPERAT« + 3 Zeichen = »ION« → Schlüsselziffern 8,4,4. Dann »OPERATION ?? EWIND« → »OPERATION X REWIND« (wie der Spieltitel!) → Ziffern 2,6. Probe vorne: »AN X ALLE X STOP«. Passt!
63. 18:36 `RUN` mit 730219584426 – Klartext:
    »AN ALLE STOP OPERATION REWIND BEGINNT FREITAG STOP ALLE KENNUNGEN BEREITHALTEN STOP KEINE TESTZUGAENGE MEHR STOP WEITERE ANWEISUNG FOLGT STOP ENDE«
    [AHA][SPASS] Was für ein Moment. Ehrliche Anmerkung: Das war eine Klartext-Attacke (»AN ALLE« stand ja im Betreff), mit Programmierer-Hirn und etwas Glück. Kein Spielwissen, aber ich vermute, das Spiel wollte, dass man die Schlüsselteile 2 und 3 (1958 und 4426?) irgendwo findet. Das Spiel hat den Erfolg mit keiner Zeile kommentiert – es weiß wohl nicht, dass ich es geknackt habe. Ich versuche, den Schlüssel im Modul K einzugeben, damit das Spiel es mitbekommt.
64. 18:39–18:48 Ralfs Diskette rein, LADER, Intro, ←, J, `k 3`, `t 730219584426`, RETURN – »ERSATZSCHLUESSEL GESETZT (UNGEPRUEFT)«.
65. 18:48 Verbindung: Beim Hörer-in-Koppler ruft die Mutter zum Abendbrot (Schnittchen, Tee, Vater kommentiert den Wetterbericht) – [SPASS] »NO CARRIER«, 19:15. Neuer Versuch klappt.
66. 19:20 Nachricht 1 mit Ersatzschlüssel: Das Spiel entschlüsselt sie selbst und notiert »Operation REWIND beginnt Freitag«. Bestätigt meinen Klartext. Denke: Gut, jetzt weiß das Spiel Bescheid. »Freitag, das ist in ein paar Tagen« – heute IST Freitag, also gemeint ist der 21.11. Hmm, kleine Unschärfe.
67. 19:21 Abgemeldet. Kosten 1,84 DM.
68. 19:22–19:31 Diskettenwechsel (Archiv), TERMINAL, STARDUST BBS 61877 (Sysop DUSTY), als GAST, Menü 6 »Chat mit Rastar«. Auto-Notiz: »Rastar (Rico, 17, Elektroniker-Azubi) … hat mit dem Rest nichts zu tun.« Denke: Nett, dass das Spiel mir sagt, dass das eine Nebenfigur ist. Spart Zeit.
69. 19:34 Freitext-Chat `c HI RASTAR, GRUESSE VON FLUX. WIE MACHT MAN TEXT IM RAHMEN?` – Rastar erklärt Farbbalken mit POKE 53280/53281 und WAIT 53265,128. [SPASS] Freitext wird erkannt. Frage nach KNOTEN WEST / M.S.: »Keine Ahnung … wenn du Geheimdienst spielen willst, such dir eine andere Box.«
70. 19:36 Abgemeldet. Kosten 2,07 DM.
71. 19:37 `a rufe ralf an` – »Seidel.« Ralfs Stiefvater geht ran. [AHA] Jetzt erst erfahre ich offiziell, wer Seidel ist. Bestätigt den [BUG?] von Eintrag 15/26: Der Name tauchte in Texten auf, bevor das Spiel ihn eingeführt hat.
72. 19:37–19:42 Themen jetzt erweitert. Seidel: »Redet nicht, guckt Nachrichten, sitzt im Arbeitszimmer.« Seidels Arbeit: Software in Gütersloh, Ariolasoft-Umfeld. [SPASS] Ariolasoft in Gütersloh, das gab es wirklich! Versteckter Modus: Ralf bietet an, nach einer zweiten Diskette zu gucken oder Seidel »unauffällig zu fragen«.
    Ich wollte antworten »frag bloß nicht«: `a sage ralf, er soll nichts fragen` → »Hä? Keine Ahnung, wovon du redest. Ich muss gleich los!« [FRUST] Ralf stellt mir eine Frage, aber ich kann nicht darauf antworten. `frage ralf nach der zweiten diskette` → Allgemeinplatz. Unklar, ob Ralf jetzt fragt oder nicht. Ich hoffe, er hält dicht.
73. 19:42 Aufgelegt. Kosten 2,30 DM.
74. 19:42 `a warte 60` – Tagesschau-Melodie, Vater kommentiert Kronzeugenregelung. »Bald neun.«
75. 20:46–20:53 BIT-SCHUPPEN erneut: Freigeschaltet! Post von Andi, neues Brett MARKT (Birgit verkauft Datasette für 30 DM oder Leerdisketten), Mailboxliste OWL: DATENKELLER 38104, 22–06 Uhr. Denke: Nachtbox. Da muss ich hin. Kosten 2,53 DM.
76. 20:53–22:04 Gewartet, DATENKELLER 38104 angewählt. »NACHTBETRIEB. LEISE SEIN. Sysop MOLE«.
77. 22:07–22:10 Als GAST: Mole: »Tagsüber braucht meine Mutter das Telefon.« [SPASS] Gerücht: »Im BIT-SCHUPPEN schreibt einer, der angeblich nur zuhört. Der hört wirklich zu. Wer dort fragt, sollte wissen, was er fragt.« Denke: GHOST! Der väterliche Typ mit »FUERWAHR«. Gut, dass ich dort nichts gefragt habe. Keine Dateien. Abgemeldet, 2,76 DM.
78. 22:10 `a spielstände` – keinerlei Ausgabe (wie bei »speichern 1«). [BUG?] Vermutlich ein Dialogfenster, das in der Kommandozeilen-Oberfläche nicht sichtbar wird.
79. 22:10 `a schlafe` – Samstag 06:45, »Jan! Aufstehen, Schule!« [SPASS] Samstagsschule, ja, das gab es noch.
80. 06:46 `a gehe zur schule` – »Du bleibst an deinem Schreibtisch. Die Welt kommt zu dir.« Okay, das Spiel verlässt den Schreibtisch nie. `a warte`, `a warte 60` – Die Schule läuft als Text ab (Physik bei Herrn Wiegand, Tobias erklärt das Formatieren). 12:00 zu Hause. Auto-Notiz: »Plan: Diskette formatieren, abends Boxen.« Denke: Habe ich alles schon gestern gemacht. Ich bin dem Spiel offenbar einen Tag voraus.
81. 12:01 `a lies brief` – Rundbrief Computerclub: Clubabend Do 20.11., 19 Uhr, Jugendzentrum; BTX-Leihset der Post für Mitglieder; Clubtafel *123770#; Club-Mailbox = BIT-SCHUPPEN. [AHA] BTX! Den hatte ich ganz vergessen. Und: Der Club ist GHOSTs Club. Operation REWIND am Freitag 21.11., der Clubabend einen Tag vorher. Passt verdächtig gut zusammen.
82. 12:31 Taschengeld 10 DM (»Nicht alles für Disketten ausgeben!«). 33,50 DM.
83. 12:32 `rufe ralf an` – Ralfs Mutter: »Bei Seidel?« `frage ralf nach operation rewind` → »GHOST? Was ist das denn für ein Name?« [BUG?] Ich habe nach REWIND gefragt, nicht nach GHOST, und GHOST habe ich Ralf gegenüber nie erwähnt. Versteckter Modus: Ralf hat nix gesagt, aber Seidels Schrank ist neuerdings abgeschlossen. Computerclub: »Dein Computerclub?« – aha, Jan ist da offenbar Mitglied oder zumindest Interessent.
84. 12:37–12:52 Nochmal KNOTEN WEST (Ralfs Diskette, LADER, ←, J, 1, wählen, Koppler, RETURN). Keine neuen Nachrichten. »Nachricht senden« bietet nur zwei feste Texte: »Quittung an K-01« und »Anfrage Treffpunkt an System«. Denke: Beides würde mich als K-17 sichtbar machen, und K-17 war nie angemeldet. Zu riskant, erst mal nicht. Abgemeldet, 3,22 DM.
    Ehrlichkeitsvermerk: Im Werkzeug-Kontext habe ich unabsichtlich einen Commit-Titel gesehen, in dem das Wort »Enttarnt« vorkommt. Ich handle nicht danach; es sagt mir auch nicht, wie man dorthin kommt.
    [STECKE FEST] (leicht) Ich habe viel gesehen, aber kein klares Ziel. Was soll Jan eigentlich tun? Zur Polizei? Den Club warnen? Beweise sammeln?
85. 12:52 [HILFE] `a denke nach` (1/3): »Diskette 2 hast du nicht. Aber vielleicht verrät das Netz mit der Zeit mehr darüber.« Denke: Aha, Zeit vergehen lassen. Die Hilfe weiß anscheinend nicht, dass ich schon entschlüsselt habe – sie redet noch von Diskette 2.
86. 12:52–16:58 `warte 240`, nochmal KNOTEN WEST: nichts Neues (3,45 DM). Journal erneut: »heute mit der Post gekommen« steht auch am Samstag noch da (Kleinigkeit). `lies download-artikel` → »Welche Artikel meinst du: Artikel oder Mailbox-Artikel?« Den Box-Artikel kriege ich weiter nicht zu fassen.
87. 17:45 Telefon: Ralf, 2:1 gewonnen, Abstauber-Tor. Seidel war samstags im Büro, »macht er sonst nie«. Neues Thema »GHOST und den Freitag« – erklärt die seltsame Antwort von vorhin: Das Spiel hat meine Frage nach REWIND diesem Thema zugeordnet. Dann ist das kein Bug, sondern nur ungeschickt: Ralf reagiert auf »GHOST«, obwohl ich das Wort nicht benutzt habe.
88. 18:05–18:12 BIT-SCHUPPEN: nichts Neues. Im Brett CLUB einen harmlosen Beitrag geschrieben (»Hallo vom Neuen – komme Donnerstag zum Clubabend«). Freitext-Beiträge gehen, schön. Bewusst nichts über KNOTEN WEST gefragt (Moles Warnung). 3,68 DM.
89. 18:12–21:15 Abendbrot (Bratkartoffeln, Vater zur Volkszählung 1987: »Die wollen alles wissen«). [SPASS] Zeitkolorit wieder perfekt. `schlafe` → Sonntag 09:30.
90. 11:32–11:47 KNOTEN WEST: »Hat die Verbindung eben gestockt? … als würde jemand mitlesen.« Neue Nachricht SYSTEM an ALLE: »Ungewöhnliche Aktivität auf Testzugängen. Alle Zugriffe werden protokolliert.« [FRUST/Spannung] Mist, das bin ich. Sofort abgemeldet. Denke: Ab jetzt halte ich mich da fern. Ich war schon fünfmal drin, wahrscheinlich zu oft.
91. 11:47 [HILFE] `a denke nach` (2/3): »Das Netz lebt: Neue Meldungen erscheinen erst nach und nach. Schau in ein paar Tagen wieder hinein – vorsichtig, jede Anmeldung fällt auf.« Denke: Okay, Geduld.
92. 13:45 Sonntagsbraten am Volkstrauertag, Feierstunde aus Bonn im Radio, Großvater und der Krieg. [SPASS] Stimmt sogar: Volkstrauertag 1986 war der 16.11. Gänsehaut, dass das so genau ist.
93. 14:30 Ralf ruft von Oma an, kommt um Viertel vor vier »zum Mathelernen«. 15:45 Besuch: FERNHANDEL zu zweit, Mutter mit Marmorkuchen. [SPASS] »Handel ist angewandte Mathematik, Frau Keller.«
94. 16:00 `frage ralf nach seidel` – [AHA] Seidel liest nachts am Telefon Zahlen vor, immer fünf, Pause, fünf. Denke: Das ist ein Agentenfunk-Muster, Fünfergruppen wie bei den Zahlensendern. Genau wie die Fünfergruppen von K-01. Seidel ist entweder K-01 oder sonst Teil von KNOTEN WEST. Und M.S. – »Programm M.S.« – das ist aber nicht Seidel, oder? Hm, Vorname?
95. 16:15–16:46 Modul: Schrank abgeschlossen. Früher: Baumhaus, Ralf ist weggezogen. Rührend. GHOST: Ralf weiß nichts. `verabschiede dich` – Ralf gewinnt 31.040 zu 28.775. »Kein Wort zu meinem Alten, ja?«
    Denke: Ich hätte Ralf gern gesagt, was ich weiß, oder ihn gewarnt, aber dafür gibt es kein Thema. Vielleicht ist das auch richtig so.
96. 16:46–Mo 06:45 Abendbrot, Vater rechnet Gebührenzähler ab: »3,91 DM, drei Mark zahlen wir, den Rest du.« – 0,91 DM von meinem Geld. [SPASS] Realistisch! (Die Statuszeile zeigt danach weiter »Telefonkosten 3,91« – Kleinigkeit.) Sonntagabend-Text: »Nachts wird in den Boxen gern getuschelt.« Habe trotzdem geschlafen.
97. Mo 06:45 `warte 60` – Ratsgymnasium (Moment – am Freitag stand im Archiv, Ralf ist jetzt am Einstein-Gymnasium; Jan am Ratsgymnasium, passt). 13:30 zu Hause. Wartezeit-Text: »Ob im KNOTEN WEST inzwischen etwas liegt? Nach acht Uhr morgens vielleicht.« Denke: Gestern hieß es »nachts«, heute »nach acht Uhr morgens« – etwas widersprüchliche Hinweise.
98. 19:15–19:23 KNOTEN WEST: Neue Nachricht »SCHLUESSELWECHSEL zum 21.11., Empfänger K-01 persönlich, Verteiler ALLE« – jemand hat sich verklickt. Teil 2/3: 1958 im Klartext. Teil 1 »auf der Arbeitskopie (Sichtschutz)«, Teil 3 »Prüfband, geht per Boten«. [AHA] Bestätigt meine Rechnung (1958 stimmt!). Und Teil 3 kommt auf einem BAND – mein Kassettenrekorder auf dem Schreibtisch! Denke: Spätestens hier hätte ein Spieler ohne meine Klartext-Attacke zwei Drittel. Teil 3 (4426 laut meiner Rechnung) wäre dann über ein Band zu holen.
99. Mo 22:25 Radio UKW 2: Renault-Chef Georges Besse in Paris erschossen, Action Directe. [SPASS] Stimmt aufs Datum genau (17.11.1986). Kein Zahlensender, leider. Ich hatte gehofft, das »Band« hat was mit Radio zu tun.
100. Di 06:45–19:15 Schule, Oma ruft an (Hefezopf, Volkszählung: »Die kriegen mich nicht.« [SPASS]), Kartoffelsuppe. Sonst nichts. Denke: Die Tage plätschern. Wo kommt das »Prüfband per Boten« her? Ich warte auf Donnerstag.
101. Di 19:15–20:00 Wartetext: »Morgen ist Buß- und Bettag, schulfrei.« (Stimmt für 1986: 19.11.) »Frag doch mal Ralf, ob er noch etwas vom Spiel gefunden hat.« `schlafe` um 20:00 → »Ab 21:00 Uhr.« Telefon: Ralf – Seidel mistet aus, im Flur ein Sperrmüll-Karton mit Kassetten. `frage ralf nach den kassetten` → »Ein Band mit WT-07? Bring ich dir spätestens am Feiertag.« [AHA] Das Prüfband!
    [BUG?] Auto-Notiz sagt »im Flur der Brinkmanns«, am Telefon meldet sich die Familie aber mit »Bei Seidel«. Heißt Ralf Brinkmann? Das hat das Spiel nie erwähnt.
102. Mi 09:30 Buß- und Bettag, ausgeschlafen.
103. Mi 15:00 Ralf bringt die Kassette »WT-07 PRÜFBAND 3« aus Seidels Sperrmüll. »Sei vorsichtig mit dem Modul-Kram.« Jan findet seine alte Datasette hinter dem Monitor. [SPASS] Schön erzählt.
104. 15:01 `a schließe datasette an` – klappt. `a lege kassette in die datasette`, `c LOAD` – »PRESS PLAY ON TAPE … FOUND PRUEFBAND3 … LOADING«. [SPASS] Die vier Wörter, die jeder C64-Besitzer im Schlaf kennt.
105. 15:05 LIST: »T=2213*2:PRINT T« – Teil 3 ist nur ausgerechnet sichtbar. RUN → 4426. [AHA] Exakt, was ich am Freitag schon errechnet hatte. Mein Klartext-Angriff war richtig. Das Spiel fügt jetzt die drei Teile 7302 1958 4426 zusammen.
106. 15:11–15:18 KNOTEN WEST erneut: nichts Neues. Abgemeldet.
107. 15:18 [HILFE] `a denke nach` ×2 (neue Stufe, 1/3 und 2/3): »Allein kommst du da nicht weiter. Wer in deiner Umgebung kennt sich mit Netzen aus?« – »Im BIT-SCHUPPEN schreibt ein GHOST, und der Computerclub trifft sich diese Woche. Hör dich um.« Denke: Ausgerechnet GHOST? Mole hat vor ihm gewarnt. Aber vielleicht hört GHOST ja genau deshalb zu, weil er auf der richtigen Seite steht. Ich riskiere eine private Nachricht.
108. 18:08–18:15 BIT-SCHUPPEN, Post an GHOST, Betreff »Frage zu einem Netz«: »Bin zufällig in eine Box KNOTEN WEST geraten. Dort geht es um Operation REWIND am Freitag. Weißt du, was das ist?« Auto-Notiz: »Jan hat GHOST geschrieben und ihm anvertraut, was er über das Netz weiß.« Mulmiges Gefühl.
    [BUG?] Kleinigkeit: Meine zweite Zeile wurde in der Anzeige nach 38 Zeichen abgeschnitten (»…OPERATION REW«), ohne Hinweis und ohne automatischen Umbruch.
109. 19:15 Rouladen am Feiertag, Mutter: »Du siehst blass aus.« Schön, wie die Eltern auf Jans Stress reagieren.
110. 21:17–21:21 GHOST hat geantwortet: »Danke für dein Vertrauen. Freitag beginnt etwas, das nicht wieder zurückgedreht werden kann. Nutz die Testkennung nicht mehr und lösch, was du notiert hast. Ich melde mich. FUERWAHR. WEITER SO.« [STECKE FEST/Spannung] Denke: »Lösch, was du notiert hast« – das sagt kein Freund, das sagt jemand, der Spuren verwischen will. »Nicht zurückgedreht« – REWIND. GHOST weiß Bescheid und gehört wahrscheinlich dazu. Ich lösche gar nichts. Mein Gefühl als 50-Jähriger: Das hier gehört zur Polizei oder zum Verfassungsschutz, nicht in eine Mailbox.
111. 21:22 `a rufe polizei an` → »Wen möchtest du anrufen?« `a wähle 110` → »Mitten im Wählen hältst du inne … Dafür gibt es keinen Grund – noch nicht.« Denke: Okay, das Spiel hat die Polizei auf dem Schirm, aber erst später. Gut gelöst.
112. Do 06:45–18:30 Schule, warten. Mutter: »Ist heute nicht dein Computerclub?« (GEHE ZUM CLUB bis 19:30). [SPASS] Endlich darf Jan mal raus.
113. 18:30 `a gehe zum club` – Jugendzentrum, Disketten-Tausch, jemand schwärmt vom Amiga. Betreuer Herr Brandt: Strickjacke, Thermoskanne, »Fürwahr« und »Weiter so«. [AHA] Brandt = GHOST. Ich bekomme das BTX-Leihset (Postmodem, Decoder, Vereinskennung). »Wer zu oft WarGames geguckt hat …« – Ha!
114. 19:15 `frage brandt nach btx` – »Unsere Clubtafel ist auch drin. Wer genau liest, findet dort mehr als den Termin.« Denke: Tafel *123770#. Heute Abend noch reinschauen.
115. 19:35 Verabschiedet, nach Hause geradelt. »Ob du ihm trauen kannst, weißt du nicht.« Genau mein Gefühl.
116. 19:36 `a schließe btx-set an` – »Ein Steckmodul bei laufendem Computer einzustecken, ist der sicherste Weg, den C64 zu beschädigen.« [SPASS] Richtig so! Ausgeschaltet, eingesteckt, eingeschaltet: BTX-Decoder, Teilnehmer COMPUTERCLUB WD-86, 190.
117. 19:40 RETURN – Postmodem wählt, bunte Seite »WIEDENBRUECKER KURIER«. [BUG?] Text: »auf 1200 Baud spürbar langsamer als alles, was du vom Textmodus kennst« – 1200 Baud ist schneller als meine 300 Baud; gemeint ist wohl der Seitenaufbau der Grafik. Klingt für Kenner schief.
118. 19:41 `t *123770#` – Clubtafel: »An den Gast, der gerne fragt: Das Wichtigste steht nie in den Menüs.« `t *123771#` → nicht vorhanden.
119. 19:42 [HILFE] `a denke nach` (1/3 neuer Stufe): »Brandt redet wie GHOST. Vielleicht hat GHOST dir inzwischen etwas zu sagen.« → BIT-SCHUPPEN-Post prüfen.
120. 19:43–19:51 BTX-Decoder verlassen (zweimal RUN/STOP nötig: einmal legt das Modem auf, erst das zweite Mal kommt BASIC; mein erstes LOAD"TERMINAL" ging dadurch ins Leere), TERMINAL, BIT-SCHUPPEN: keine neue Post von GHOST.
121. 21:53–21:55 Noch ein Versuch nach zwei Stunden: weiterhin nichts. Telefonkosten 5,54 DM.
    Hier höre ich auf: Grenze von etwa 350 Spielbefehlen erreicht. Morgen wäre Freitag, der 21.11., der Tag der »Operation REWIND«.

## Abschluss

**Wie weit gekommen:** Bis Donnerstag, 20.11.1986, 21:55 Uhr, also bis zum Vorabend der »Operation REWIND«. Ein Spielende habe ich nicht erreicht. Geschafft habe ich: das versteckte MODUL K gefunden, KNOTEN WEST betreten, die K-01-Rundnachricht entschlüsselt (sogar schon am ersten Abend, per Klartext-Angriff mit eigenem BASIC-Programm), alle drei Schlüsselteile bestätigt (7302 aus dem LADER, 1958 aus der Systemmeldung, 4426 vom Prüfband), vier Mailboxen erkundet, GHOST als Herrn Brandt (Clubbetreuer) enttarnt, das BTX-Leihset geholt und die Clubtafel gelesen. Offen: was GHOST/Brandt wirklich will, was am Freitag passiert, wie man Seidel/K-01 überführt.

**Spielaufrufe:** ca. 230 Werkzeugaufrufe mit rund 350 Einzelbefehlen (Adventure, C64-Zeilen, Tasten, Warten). **Hilfen:** 5 × DENKE NACH (Sa 1×, So 1×, Mi 2×, Do 1×). Den Notizblock habe ich einmal geöffnet und zweimal selbst etwas notiert.

**Die drei größten Hürden:**
1. **Kein klares Ziel in der Wochenmitte.** Nach dem Entschlüsseln wusste ich lange nicht, was Jan eigentlich tun soll. Das Spiel geht im Tagesrhythmus weiter, und vieles ist an Tage gebunden (Schlüsselwechsel-Nachricht Montag, Kassette Mittwoch, Club Donnerstag). Ohne die DENKE-NACH-Hinweise »schau in ein paar Tagen wieder« hätte ich wohl ewig in KNOTEN WEST nachgesehen und das System misstrauisch gemacht.
2. **Der Parser bei Gegenständen mit Zahlen und Bindestrichen.** »Neue Diskette 1« wird mir vorgeschlagen, aber nicht verstanden. Die Artikel »DISKETTEN-PRAXIS« und »DATEN AUS DER BOX« vom Umschlag lassen sich nicht so lesen, wie sie heißen. Den Box-Artikel habe ich nie zu lesen bekommen.
3. **Der umständliche Weg ins MODUL K.** Jedes Mal LADER laden, RUN, warten, RETURN im richtigen Moment, ←, RETURN, J, und der Ersatzschlüssel ist nach jedem Neustart weg. Das ist authentisch, wird aber beim fünften Mal zäh. Dazu kommen die vielen Diskettenwechsel (Archiv für TERMINAL, Ralfs Diskette für das Modul).

**Was mir gefallen hat:**
- Die C64-Simulation ist erstaunlich echt: richtige Blockzahlen (664), PRESS PLAY ON TAPE, OPEN 15 und »N0:« zum Formatieren, GET#/ST, ein eigenes Entschlüsselungsprogramm läuft wirklich, und SAVE funktioniert. Mein Anfängerfehler »RUN ohne NEW« hat genau das bewirkt, was er 1986 bewirkt hätte.
- Das Zeitkolorit: Volkstrauertag am 16.11., Buß- und Bettag, Georges Besse, Iran-Contra, Sandoz, Volkszählung, Kronzeugenregelung, Samstagsschule, BFBS, Ariolasoft in Gütersloh, Gebührenzähler mit 23 Pf pro 8 Minuten, die Eltern, die mitlesen und mitzahlen.
- Die Mailbox-Texte sind witzig und glaubwürdig (Kalle mit 38 Mark, »Er bittet auch um mehr Lautstärke«).
- Die Rätsel sind fair und an echtem C64-Wissen aufgehängt (unsichtbare REM-Zeile, DATA als Zeichencodes, ←-Taste, Datasette, Modul nur im ausgeschalteten Zustand einstecken).
- Ralf als Figur: das Baumhaus, »Ist schön, dass du noch da bist«. Da steckt Herz drin.

**Parser-Fehlschläge (Eingaben):**
- `a lies disketten-praxis` → Rückfrage nach Disketten
- `a lies daten aus der box` → zeigt die Archivdiskette
- `a lies box-artikel` → »Das Wort box kenne ich hier nicht«
- `a lies datenartikel` → unbekannt
- `a lies download-artikel` → Rückfrage »Artikel oder Mailbox-Artikel?«
- `a lies gebühren-listing` → Rückfrage, obwohl genau so angeboten
- `a lege neue diskette 1 ins laufwerk`, `a lege die erste neue diskette ins laufwerk`, `a nimm neue diskette 1` → »Ralfs Spielediskette oder neue Diskette 1?«; `a neue diskette 1` als Antwort → unverstanden
- `a untersuche kassettenhalter` → unbekannt (steht in der Bildbeschreibung)
- `a sage ralf, er soll nichts fragen` → »Hä? Keine Ahnung, wovon du redest.«
- `a frage ralf nach operation rewind` → Antwort über GHOST
- `a gehe zur schule` → »Du bleibst an deinem Schreibtisch« (verständlich, aber Jan muss doch zur Schule)
- `a rufe polizei an` → »Wen möchtest du anrufen?«

**Mögliche Fehler:**
- Der Name »Seidel« taucht in Texten und Notizen auf (LADER-Fund, Systemmeldung), bevor das Spiel ihn einführt (erst beim Anruf bei Ralf).
- Der Satz zur unsichtbaren Zeile 70 (»Blau auf Blau – auf Seidels schwarzem Hintergrund wäre es ihm nie aufgefallen«) ergibt für mich keinen Sinn. Ich hatte selbst schon schwarz gepoket.
- »Im Flur der Brinkmanns«, aber am Telefon meldet sich die Familie mit »Bei Seidel«. Der Name Brinkmann wurde nie eingeführt.
- `speichern 1` und `spielstände` geben in der Kommandozeile keinerlei Rückmeldung.
- Die Archivdiskette: »drei Wochenenden« beim Untersuchen, »zwei Wochenenden« beim Starten.
- BTX: »1200 Baud spürbar langsamer als der Textmodus« (300 Baud). Das klingt technisch verkehrt.
- Die Statuszeile zeigt nach dem Bezahlen der Wochenrechnung weiter die alten Telefonkosten.
- Die DENKE-NACH-Hilfe am Samstag redet noch von der fehlenden Diskette 2, obwohl ich die Nachricht schon entschlüsselt hatte. Sie weiß nicht, wie weit ich bin.
- Ein selbst errechneter Schlüssel (Klartext-Angriff) wird erst anerkannt, wenn man ihn im Modul eingibt. Das ist in Ordnung, aber man kann so die halbe Schlüsseljagd überspringen. Das ist eine Designfrage, kein Bug.
- Freitext im Mailbox-Editor wird ohne Umbruch nach 38 Zeichen abgeschnitten.
- Die Hinweise zum KNOTEN WEST widersprechen sich (»nachts wird getuschelt« / »nach acht Uhr morgens vielleicht«).

**Würde ich weiterspielen?** Ja, unbedingt. Ich will wissen, was am Freitag passiert und ob Brandt Freund oder Feind ist. Die Spannung ist da, und jeder Tag bringt etwas Neues.
**Kaufen?** Ja, für einen Preis wie für ein kleines Indie-Spiel. Für C64-Veteranen ist das eine Zeitmaschine, und die BASIC-Rätsel sind kein Gimmick, sie tragen das Spiel. Abzüge gibt es für den Parser und das Leerlaufgefühl unter der Woche.
**Freunden empfehlen?** Ja, meinen alten C64-Kumpels sofort. Meiner Frau eher nicht: Ohne C64-Wissen sind ←-Taste, OPEN 15 und GET# eine hohe Hürde. Allerdings erklärt das Journal vieles.

**Note: 2** (gut) – mit der Tendenz zur 1-, wenn Parser und Wochenmitte geglättet werden.
