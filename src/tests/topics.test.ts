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
