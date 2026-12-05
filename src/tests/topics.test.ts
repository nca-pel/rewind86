import { milestoneState } from '../engine/dev';
import { step } from '../engine/engine';
import { FH_CITIES, FH_TELEX } from '../content/fernhandel';
import { MAILBOXES } from '../content/networks';
import { GAME_CONFIG } from '../content/config';
import { Session } from './helpers';

const dev = (s: Session, text: string) => s.do({ type: 'dev', text });

describe('THEMEN zeigt nur, worauf der Gesprächspartner antworten kann', () => {
  test('Bei Ralf: keine Themen von Herrn Brandt; Überschrift nennt Ralf', () => {
    const s = new Session();
    s.state.knownTopics.push('kaffee', 'btx', 'ghost');
    s.a('nimm hörer');
    expect(s.a('themen')).toMatch(/Themen für das Gespräch mit Ralf: /);
    const out = s.a('themen');
    expect(out).not.toMatch(/Thermoskanne|Bildschirmtext|BTX|GHOST/i);
    expect(out).toMatch(/das Spiel/);
  });

  test('Bei Herrn Brandt: Überschrift nennt ihn, Ralfs Themen fehlen', () => {
    const s = new Session();
    s.a('nimm hörer');
    s.a('lege auf');
    s.a('warte');
    dev(s, 'fakt club_evening');
    dev(s, `zeit ${GAME_CONFIG.club.eveningDate}T18:45`);
    s.a('gehe zum club');
    expect(s.state.flags.atClub).toBe(true);
    const out = s.a('themen');
    expect(out).toMatch(/Themen für das Gespräch mit Herrn Brandt/);
    expect(out).not.toMatch(/das Training|Seidels Arbeit/);
  });

  test('Ohne Gespräch bleibt die ganze Liste sichtbar', () => {
    const s = new Session();
    s.a('nimm hörer');
    s.a('lege auf');
    expect(s.a('themen')).toMatch(/Gerade sprichst du mit niemandem\. Bekannte Themen: /);
  });

  test('Der erste Denkanstoß zu Diskette 2 nennt die Zeit als Weg (WARTE/SCHLAFE)', () => {
    const s = new Session();
    const out = s
      .do({ type: 'hint', puzzleId: 'P07' })
      .map((l) => l.text)
      .join('\n');
    expect(out).toMatch(/Denkanstoß \(1\/3\)/);
    expect(out).toMatch(/Lass die Zeit vergehen \(WARTE, SCHLAFE\)/);
  });
});

describe('Zustimmung auf Ralfs Angebot (Diskette 2)', () => {
  test.each(['ja', 'ja bitte', 'sage ralf ja', 'bitte guck nach', 'mach das mal'])(
    '»%s« wird beantwortet, nicht als Verständnisfehler',
    (text) => {
      const s = new Session();
      s.state.flags.ralfKnowsModule = true;
      s.a('nimm hörer');
      expect(s.state.conversation?.npc).toBe('ralf');
      const out = s.a(text);
      expect(out).toMatch(/ich guck mal nach/);
    },
  );

  test('Ohne Angebot bleibt es bei der ratlosen Antwort', () => {
    const s = new Session();
    s.a('nimm hörer');
    expect(s.a('ja')).not.toMatch(/ich guck mal nach/);
  });
});

describe('Journal-Text nach Wochentag', () => {
  test('Freitag: »heute mit der Post gekommen«, danach nicht mehr', () => {
    const s = new Session();
    expect(s.a('untersuche journal')).toMatch(/heute mit der Post gekommen/);
    dev(s, 'zeit 1986-11-15T13:00');
    const out = s.a('untersuche journal');
    expect(out).not.toMatch(/heute mit der Post/);
    expect(out).toMatch(/seit Freitag da/);
  });
});

describe('Denkhilfe kennt den Stand', () => {
  test('Mit Schlüsselteil 1 sagt P07 das nicht mehr, was schon da ist', () => {
    const s = new Session();
    s.state.knownFacts.push('key_part_1');
    const out = s
      .do({ type: 'hint', puzzleId: 'P07' })
      .map((l) => l.text)
      .join('\n');
    expect(out).toMatch(/Ein Stück des Schlüssels hast du schon/);
  });
});

describe('Telex-Auftrag zeigt eine Nummer', () => {
  test('Jeder Auftrag nennt die Telex-Nummer des Handelspartners', () => {
    expect(FH_TELEX).toHaveLength(FH_CITIES.length);
  });
});

describe('Clubtermin und Warten', () => {
  test('Die Termin-Hinweise im Netz (Ghost, Andi) verbuchen den Clubabend als Wissen', () => {
    const msgs = MAILBOXES.bitschuppen.boards.flatMap((b) => b.messages);
    for (const id of ['gh_1', 'bs_andi_club'])
      expect(JSON.stringify(msgs.find((m) => m.id === id)?.effects)).toContain('club_evening');
  });

  test('WARTE hält zur Abfahrtszeit an, auch wenn man lange wartet', () => {
    const s = new Session();
    s.a('nimm hörer');
    s.a('lege auf');
    s.a('warte');
    dev(s, 'fakt club_evening');
    dev(s, `zeit ${GAME_CONFIG.club.eveningDate}T18:00`);
    const out = s.a('warte 120');
    expect(out).toMatch(/Computerclub/);
    expect(s.state.gameClock.slice(11, 16)).toBe(GAME_CONFIG.club.leaveFrom);
  });
});

describe('Notruf im Finale', () => {
  test('Ein freier Satz während des Notrufs wird vom Beamten beantwortet; das Ende folgt', () => {
    const s = new Session(false);
    s.state = milestoneState('end', step)!;
    s.state.flags.finaleOpen = true;
    s.state.knownFacts.push(...GAME_CONFIG.finale.evidence);
    s.a('nimm hörer');
    s.a('wähle 110');
    const out = s.a('sage der polizei, dass ich beweise habe');
    expect(out).toMatch(/Streife ist unterwegs/);
    expect(out).not.toMatch(/Mit wem möchtest du sprechen/);
    s.a('warte 10');
    expect(s.state.flags.gameOver).toBeTruthy();
  });
});

describe('Gesprächsthemen wiederholen sich nicht', () => {
  test('Dieselbe Frage an Ralf bekommt beim zweiten Mal eine Rückverweis-Antwort ohne neue Wirkung', () => {
    const s = new Session();
    s.a('nimm hörer');
    const first = s.a('frage ralf nach der diskette');
    const trust = s.state.relationships.ralfTrust;
    const second = s.a('frage ralf nach der diskette');
    expect(second).not.toBe(first);
    expect(second).toMatch(/schon gesagt/);
    expect(s.state.relationships.ralfTrust).toBe(trust);
  });
});
