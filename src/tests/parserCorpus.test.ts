import { milestoneState } from '../engine/dev';
import { step } from '../engine/engine';
import { Session } from './helpers';

/**
 * Korpus natürlicher Eingaben aus der Playtest-Auswertung (Ausbauplan Punkt 8). Jede Zeile muss ohne
 * »nicht verstanden«-Protokolleintrag laufen und erwartete Wirkung zeigen. Neue Fehlschläge aus dem
 * Protokoll hier ergänzen.
 */
const CASES: Array<[string, RegExp]> = [
  ['wo bin ich', /Schreibtisch|Zimmer|Monitor/],
  ['was soll ich tun', /Hilfestellung|Hinweis|\(1\/3\)/],
  ['was kann ich tun', /Hilfestellung|Hinweis|\(1\/3\)/],
  ['was ist in der schublade', /schublade/i],
  ['was steht auf dem etikett', /Etikett|ARBEITSKOPIE|WT-07/],
  ['lies das etikett', /Etikett|ARBEITSKOPIE|WT-07/],
  ['leg dich hin', /schlaf|Müde|zu früh|noch nicht/i],
  ['befrage ralf', /Ralf|nicht hier|Telefon/],
  ['erkläre ralf alles', /Ralf|nicht hier|Telefon|Hörer/],
  ['öffne das päckchen', /Zeitschrift|Heimcomputer-Journal|ZEICHENTABELLE/i],
  ['ja', /Niemand hat dich gerade etwas gefragt/],
  // Befunde des Persona-Playtests vom 05.12.2026 (docs/playtests): Namen mit Bindestrich oder Zahl
  ['lies disketten-praxis', /DISKETTEN-PRAXIS/],
  ['lies daten aus der box', /DATEN AUS DER BOX/],
  ['lies box-artikel', /DATEN AUS DER BOX/],
  ['lies datenartikel', /DATEN AUS DER BOX/],
  ['lies download-artikel', /DATEN AUS DER BOX/],
  ['lies mailbox-artikel', /DATEN AUS DER BOX/],
  ['lies gebühren-listing', /GEBÜHREN-RECHNER/],
  ['lies listing', /LISTING DES MONATS/],
  ['nein', /Niemand hat dich gerade etwas gefragt/],
];

describe('Parser-Korpus', () => {
  test.each(CASES)('»%s« wird verstanden', (phrase, expected) => {
    const s = new Session(false);
    s.state = milestoneState('c64', step)!;
    const ui = s.ui.length;
    const out = s.a(phrase);
    const missed = s.ui.slice(ui).filter((u) => (u as { type: string }).type === 'parseMiss');
    expect(out).toMatch(expected);
    // ja/nein sind absichtlich Antworten ohne Frage, aber kein Parserfehler
    expect(missed).toEqual([]);
  });

  test('»zeige mir die dateien« zeigt am C64 das Verzeichnis', () => {
    const s = new Session(false);
    s.state = milestoneState('c64', step)!;
    s.a('zeige mir die dateien');
    expect(s.screen()).toContain('SPIEL.07');
  });
});

describe('Fünferpack neuer Disketten: Namen und Rückfragen', () => {
  const afterDrawer = () => {
    const s = new Session(false);
    s.state = milestoneState('disk', step)!;
    s.a('öffne schublade');
    return s;
  };
  const misses = (s: Session, from: number) =>
    s.ui.slice(from).filter((u) => (u as { type: string }).type === 'parseMiss');

  test.each(['lege neue diskette 1 ins laufwerk', 'lege die erste neue diskette ins laufwerk'])(
    '»%s« meint die neue Diskette, nicht Ralfs Kopie',
    (cmd) => {
      const s = afterDrawer();
      const ui = s.ui.length;
      s.a(cmd);
      expect(s.state.itemLocations.disk_new1).toBe('drive');
      expect(s.state.itemLocations.disk_game).toBe('inventory');
      expect(misses(s, ui)).toEqual([]);
    },
  );

  test('Die Antwort »neue Diskette 1« auf eine Rückfrage des Spiels wird verstanden', () => {
    const s = afterDrawer();
    expect(s.a('nimm diskette')).toMatch(/Welche Diskette/);
    const ui = s.ui.length;
    s.a('neue diskette 1');
    expect(s.state.itemLocations.disk_new1).toBe('inventory');
    expect(misses(s, ui)).toEqual([]);
  });
});
