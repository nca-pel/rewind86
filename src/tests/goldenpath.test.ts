import { GAME_CONFIG } from '../content/config';
import { milestoneState } from '../engine/dev';
import { step } from '../engine/engine';
import { visibleMessages } from '../sim/apps/modk';
import { Session } from './helpers';

/**
 * Durchgehender Lösungsweg (docs/WALKTHROUGH.md) vom Spielbeginn bis zum Ende »Enttarnt« – nur mit Eingaben, die
 * auch ein Mensch macht: Adventure-Zeile, C64-Zeile, C64-Tasten. Keine Entwicklerbefehle, kein Zeitsprung, kein
 * gesetzter Fakt. Die Zeit vergeht ausschließlich über WARTE und SCHLAFE; klingelt das Telefon, nimmt Jan ab.
 * Bricht eine Content-Änderung irgendwo in der Kette (Netzmeldung, Kassette, Schlüssel, Senden, Treffpunkt,
 * Finale), schlägt dieser Test fehl.
 */

const NUMBER = GAME_CONFIG.secretNetwork.phoneNumber;
const K = GAME_CONFIG.keyStrand;
const KEY = K.parts.join('');
const evidence = (s: Session) => s.state.knownFacts.filter((f) => GAME_CONFIG.finale.evidence.includes(f));

/** Zeit vergehen lassen wie ein Spieler: WARTE in Stundenschritten, abends SCHLAFE, Anrufe annehmen. */
function playUntil(s: Session, iso: string): void {
  for (let i = 0; i < 400 && s.state.gameClock < iso && !s.state.flags.gameOver; i++) {
    if (s.state.telecom.ringing) {
      s.a('nimm hörer');
      s.a('lege auf');
      continue;
    }
    const hour = Number(s.state.gameClock.slice(11, 13));
    const left = Math.round((Date.parse(iso) - Date.parse(s.state.gameClock)) / 60_000);
    s.a(hour >= 21 || hour < 2 ? 'schlafe' : `warte ${Math.min(60, Math.max(1, left))}`);
  }
  expect(s.state.gameClock >= iso).toBe(true);
}

/** Ralfs Diskette starten, in den Credits ← drücken, ohne Diskette 2 weiter: Modulmenü */
function moduleMenu(s: Session): string {
  if (s.state.computer.app) s.key('4');
  if (!s.state.computer.powerOn) s.a('schalte computer ein');
  if (s.state.itemLocations.disk_game !== 'drive') {
    s.a('nimm diskette aus dem laufwerk');
    s.a('lege ralfs diskette ins laufwerk');
  }
  s.c('LOAD"*",8');
  s.c('RUN');
  s.key('RETURN');
  s.key('RETURN');
  s.key('ARROW_LEFT');
  s.key('RETURN');
  return s.key('J');
}

function login(s: Session): void {
  s.key('1');
  s.a(`wähle ${NUMBER}`);
  s.a('lege hörer in den koppler');
  s.key('RETURN');
  expect(s.state.telecom.connectedSystemId).toBe('secret');
}

/** Nachricht öffnen (die Nummer steht so auch in der Liste auf dem Bildschirm), dann zurück ins Onlinemenü */
function read(s: Session, id: string): string {
  s.key('1');
  const n = visibleMessages(s.state).findIndex((m) => m.id === id);
  expect(n, `Nachricht ${id} fehlt in der Liste`).toBeGreaterThanOrEqual(0);
  const screen = s.key(String(n + 1));
  s.key('RETURN');
  s.key('RETURN');
  return screen;
}

function logoff(s: Session): void {
  s.key('4');
  s.a('nimm hörer');
  s.a('lege auf');
}

describe('Durchgehender Lösungsweg ohne Entwicklerbefehle', () => {
  test.each([
    ['mit Clubabend', true],
    ['ohne Clubabend (verpasst)', false],
  ])('Prolog bis »Enttarnt« (%s)', (_label, withClub) => {
    // Fr 14.11.: Prolog über den Meilenstein – er entsteht selbst aus echten Spielbefehlen
    const s = new Session(false);
    s.state = milestoneState('end', step)!;
    expect(s.state.flags.sliceEnded).toBe(true);

    // Fr abends: Schlüsselteil 1 steht unsichtbar im LADER (P08a)
    if (s.state.computer.app) s.key('4');
    s.c('LOAD"LADER",8');
    s.c('POKE 53281,1');
    expect(s.c('LIST')).toContain(K.parts[0]);
    expect(s.has('key_part_1')).toBe(true);

    // Sa 15.11.: Die Post bringt den Rundbrief des Computerclubs (Termin des Clubabends)
    playUntil(s, '1986-11-15T13:30');
    expect(s.a('lies rundbrief')).toMatch(/Clubabend am Donnerstag/);
    expect(s.has('club_evening')).toBe(true);

    // Mo 17.11.: Systemmeldung mit Schlüsselteil 2 im KNOTEN WEST (P07)
    playUntil(s, '1986-11-17T14:30');
    moduleMenu(s);
    login(s);
    expect(read(s, 'msg_key_leak')).toContain(`TEIL 2/3: ${K.parts[1]}`);
    logoff(s);
    expect(s.has('key_part_2')).toBe(true);

    // Mi 19.11.: Ralf bringt die Kassette, Teil 3 von der Datasette (P08)
    playUntil(s, '1986-11-19T15:30');
    expect(s.state.itemLocations.cassette).toBe('inventory');
    if (s.state.computer.app) s.key('4');
    s.a('lege kassette in die datasette');
    s.c('LOAD');
    expect(s.c('RUN')).toContain(`TEIL 3/3: ${K.parts[2]}`);
    expect(s.has('key_complete')).toBe(true);
    s.a('nimm kassette heraus');

    // Ersatzschlüssel im Modul, Rundschreiben im Klartext (P09)
    moduleMenu(s);
    s.key('3');
    for (const d of KEY) s.key(d);
    s.key('RETURN');
    login(s);
    expect(read(s, 'msg_k01_all')).toContain('OPERATION REWIND BEGINNT');
    logoff(s);
    expect(s.has('k01_decrypted')).toBe(true);
    expect(s.state.puzzles.P09).toBe('solved');

    // Do 20.11.: Clubabend mit Herrn Brandt (zeitgebunden, verpassbar)
    if (withClub) {
      playUntil(s, `${GAME_CONFIG.club.eveningDate}T${GAME_CONFIG.club.leaveFrom}`);
      s.a('gehe zum club');
      expect(s.state.flags.atClub).toBe(true);
      s.a('frage brandt nach ghost');
      s.a('verabschiede dich');
      expect(s.state.flags.clubAttended).toBe(true);
      expect(s.state.itemLocations.btx_kit).toBe('inventory');
    }

    // Fr 21.11.: Quittung an K-01, Anfrage Treffpunkt, Antwort lesen
    playUntil(s, '1986-11-21T19:00');
    moduleMenu(s);
    login(s);
    s.key('2');
    expect(s.key('1')).toContain('GESENDET AN K-01');
    s.key('2');
    expect(s.key('1')).toContain('GESENDET AN SYSTEM');
    logoff(s);
    playUntil(s, '1986-11-21T19:30');
    moduleMenu(s);
    login(s);
    expect(read(s, 'msg_sys_meeting')).toContain('RASTSTAETTE');
    logoff(s);
    expect(s.has('net_meeting_point')).toBe(true);

    // Finale ab 20:00: Polizei mit genug Beweisen
    playUntil(s, GAME_CONFIG.ghost.actTwoEndsAt);
    expect(s.state.flags.finaleOpen).toBe(true);
    expect(evidence(s).length).toBeGreaterThanOrEqual(GAME_CONFIG.finale.strongEvidence);
    s.a('nimm hörer');
    expect(s.a('wähle 110')).toMatch(/Polizei/);
    s.a('warte 10');
    expect(s.state.flags.gameOver).toBe('end_exposed');

    // Kein Eingriff außer dem Meilenstein-Vermerk; Seidel hat Jan nie erwischt
    expect(s.state.debugLog.filter((l) => / dev /.test(l) && !/dev milestone end/.test(l))).toEqual([]);
    expect(s.state.relationships.seidelSuspicion).toBeLessThan(
      GAME_CONFIG.thresholds.seidelSuspicion.dangerous,
    );
  });
});
