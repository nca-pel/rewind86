import { GAME_CONFIG } from '../content/config';
import { Session } from './helpers';

const dev = (s: Session, text: string) => s.do({ type: 'dev', text });

/** Spielstand ab einem Zeitpunkt, an dem nur das genannte Ereignis ansteht (kein Vorgeplänkel der Woche) */
function at(clock: string, ...events: Array<[string, string]>): Session {
  const s = new Session();
  s.state.flags.ralfDelivered = true;
  s.state.relationships.ralfTrust = 90;
  s.state.knownFacts.push('needs_disk2');
  s.state.gameClock = clock;
  s.state.telecom.ringing = null;
  s.state.scheduledEvents = events.map(([id, when]) => ({ id, at: when, status: 'pending' as const }));
  return s;
}

/** Ralf ist als Sonntagsgast da */
function sundayVisit(): Session {
  const s = at('1986-11-16T15:40', ['ev_sun_ralf_arrive', '1986-11-16T15:45']);
  s.a('warte 10');
  return s;
}

describe('Sonntagsbesuch ist interaktiv', () => {
  test('Ralf kommt, der Besuch läuft als Gespräch', () => {
    const s = sundayVisit();
    expect(s.state.flags.ralfVisit).toBe(true);
    expect(s.state.conversation?.npc).toBe('ralf');
  });

  test('WARTE im Besuch spielt eine Runde und lässt den Besuch nicht stillschweigend auslaufen', () => {
    const s = sundayVisit();
    const out = s.a('warte');
    expect(out).toMatch(/Runde|Ralf/);
    expect(s.state.flags.ralfVisit).toBe(true);
  });

  test('Ralfs Angebot ist eine Entscheidung: GUCKEN löst Montagsmeldung mit Fakt aus', () => {
    const s = sundayVisit();
    s.a('frage ralf nach dem modul');
    expect(s.state.parser.choice).toBe('ralf_plan');
    const suspicion = s.state.relationships.seidelSuspicion;
    s.a('gucken');
    expect(s.state.flags.ralfPlan).toBe('look');
    expect(s.state.parser.choice).toBeNull();
    expect(s.state.relationships.seidelSuspicion).toBe(suspicion + 4);
    s.a('verabschiede dich');
    const due = s.state.scheduledEvents.find((e) => e.id === 'ev_ralf_report' && e.status === 'pending')!;
    dev(s, `zeit ${due.at}`);
    s.a('warte 1');
    expect(s.state.telecom.ringing).toBeTruthy();
    s.a('nimm hörer');
    expect(s.has('ralf_schrank')).toBe(true);
  });

  test('FRAGEN kostet mehr Verdacht, liefert aber das Alibi als Beweis', () => {
    const s = sundayVisit();
    s.a('frage ralf nach dem modul');
    const suspicion = s.state.relationships.seidelSuspicion;
    s.a('ihn beim abendbrot fragen');
    expect(s.state.flags.ralfPlan).toBe('ask');
    expect(s.state.relationships.seidelSuspicion).toBe(suspicion + 12);
    s.a('verabschiede dich');
    const due = s.state.scheduledEvents.find((e) => e.id === 'ev_ralf_report' && e.status === 'pending')!;
    dev(s, `zeit ${due.at}`);
    s.a('warte 1');
    s.a('nimm hörer');
    expect(s.has('seidel_alibi')).toBe(true);
  });

  test('LASSEN verzichtet auf alles; nach Ablauf bleibt die Frage nicht offen', () => {
    const s = sundayVisit();
    s.a('frage ralf nach dem modul');
    s.a('lieber nicht');
    expect(s.state.flags.ralfPlan).toBe('leave');
    expect(s.state.parser.choice).toBeNull();
  });
});

describe('Freitagnachmittag: Ralf ruft an', () => {
  test('Anruf um 15:45, Entscheidung beobachten/bleiben', () => {
    const s = at('1986-11-21T15:40', ['ev_fri_ralf_call', '1986-11-21T15:45']);
    s.a('warte 10');
    expect(s.state.telecom.ringing).toBeTruthy();
    s.a('nimm hörer');
    expect(s.state.parser.choice).toBe('ralf_friday');
    s.a('beobachten');
    expect(s.state.flags.ralfWatching).toBe(true);
    expect(s.has('ralf_friday_watch')).toBe(true);
  });
});

describe('Zeitraffer: WARTE BIS', () => {
  test.each([
    ['warte bis 18 uhr', '18:00'],
    ['warte bis 17:30', '17:30'],
    ['warte bis zum abend', '19:00'],
  ])('%s', (cmd, hhmm) => {
    const s = new Session();
    s.a('nimm hörer');
    s.a('lege auf');
    dev(s, 'zeit 1986-11-15T13:30');
    s.a(cmd);
    expect(s.state.gameClock.slice(11, 16) <= hhmm).toBe(true);
    expect(s.state.gameClock.slice(0, 10)).toBe('1986-11-15');
  });

  test('Der Hinweis auf den Zeitraffer erscheint einmal nach mehrfachem leerem Warten', () => {
    const s = new Session();
    s.a('nimm hörer');
    s.a('lege auf');
    dev(s, 'zeit 1986-11-15T13:30');
    const outs = [1, 2, 3, 4].map(() => s.a('warte 5'));
    expect(outs.filter((o) => /WARTE BIS/.test(o))).toHaveLength(1);
    expect(GAME_CONFIG.startDate).toBeTruthy();
  });
});

describe('Samstag: Tobias und Dienstag: Seidels Rückfrage', () => {
  test('Tobias bietet den Tausch an; TAUSCHEN bringt Geld, Ansehen und Verdacht', () => {
    const s = at('1986-11-15T15:15', ['ev_sat_tobias', '1986-11-15T15:20']);
    s.a('warte 10');
    expect(s.state.parser.choice).toBe('tobias_trade');
    const money = s.state.moneyDm;
    const suspicion = s.state.relationships.seidelSuspicion;
    s.a('tauschen');
    expect(s.state.moneyDm).toBe(money + 8);
    expect(s.state.relationships.seidelSuspicion).toBe(suspicion + 6);
    expect(s.state.flags.tobiasTraded).toBe(true);
  });

  test('Tobias ABWIMMELN kostet nichts', () => {
    const s = at('1986-11-15T15:15', ['ev_sat_tobias', '1986-11-15T15:20']);
    s.a('warte 10');
    const money = s.state.moneyDm;
    s.a('nein danke');
    expect(s.state.moneyDm).toBe(money);
    expect(s.state.parser.choice).toBeNull();
  });

  test('Dienstag: die Mutter fragt nach dem Besuch; Wahrheit und Lüge haben verschiedenen Preis', () => {
    const truth = at('1986-11-18T16:15', ['ev_tue_seidel_asks', '1986-11-18T16:20']);
    truth.state.flags.ralfVisited = true;
    truth.a('warte 10');
    expect(truth.state.parser.choice).toBe('seidel_asks');
    const base = truth.state.relationships.seidelSuspicion;
    truth.a('ich sage die wahrheit');
    expect(truth.state.relationships.seidelSuspicion).toBe(base + 8);

    const lie = at('1986-11-18T16:15', ['ev_tue_seidel_asks', '1986-11-18T16:20']);
    lie.state.flags.ralfVisited = true;
    lie.a('warte 10');
    const base2 = lie.state.relationships.seidelSuspicion;
    lie.a('er war nicht da');
    expect(lie.state.relationships.seidelSuspicion).toBe(base2 + 3);
    expect(lie.state.flags.lieToSeidel).toBe(true);
  });

  test('Ohne Besuch am Sonntag fragt niemand', () => {
    const s = at('1986-11-18T16:15', ['ev_tue_seidel_asks', '1986-11-18T16:20']);
    s.a('warte 10');
    expect(s.state.parser.choice).toBeFalsy();
  });
});

describe('Besuch merkt sich seinen Abschluss', () => {
  test('Nach dem Sonntagsbesuch gilt ralfVisited', () => {
    const s = sundayVisit();
    s.a('verabschiede dich');
    expect(s.state.flags.ralfVisited).toBe(true);
  });
});

describe('Zeitraffer hält an Meilensteinen', () => {
  test('WARTE BIS ZUM NÄCHSTEN EREIGNIS überspringt weder 23:30 noch die Nacht', () => {
    const s = at('1986-11-21T21:47');
    s.a('warte bis zum nächsten ereignis');
    expect(s.state.flags.gameOver).toBeFalsy();
    expect(s.state.gameClock <= '1986-11-22T00:47').toBe(true);
  });

  test('Lange Wartezeit hält zur Abfahrt zum Clubabend', () => {
    const s = at('1986-11-20T16:00');
    s.a('warte bis 22 uhr');
    expect(s.state.gameClock.slice(11, 16) <= '18:30').toBe(true);
  });

  test('Unverstandene Antwort bei offener Entscheidung erinnert an die Frage', () => {
    const s = sundayVisit();
    s.a('frage ralf nach dem modul');
    const out = s.a('hmm keine ahnung');
    expect(out).toMatch(/Ralf wartet auf deine Antwort/);
    expect(s.state.parser.choice).toBe('ralf_plan');
  });
});

describe('Samstagabend: Hinweise auf die Mailboxen', () => {
  test('Mit Notiz zum Samstagsplan erinnert das Spiel an die Öffnung von FLUX-HQ (17:00)', () => {
    const s = at('1986-11-15T16:50', ['ev_sat_flux_open', '1986-11-15T17:00']);
    s.state.knownFacts.push('plan_saturday');
    expect(s.a('warte 15')).toMatch(/FLUX-HQ hat jetzt geöffnet/);
  });

  test('Ohne Notiz kein Hinweis', () => {
    const s = at('1986-11-15T16:50', ['ev_sat_flux_open', '1986-11-15T17:00']);
    expect(s.a('warte 15')).not.toMatch(/FLUX-HQ/);
  });

  test('Ein ereignisloser Zeitraffer verweist auf den Notizblock', () => {
    const s = at('1986-11-15T19:30');
    expect(s.a('warte bis zum nächsten ereignis')).toMatch(/NOTIZBLOCK/);
  });
});

describe('Offenes Finale lässt sich nicht verschlafen', () => {
  test('Zeitraffer im Finale: höchstens 30 Minuten pro Eingabe, kein Schlaf', () => {
    const s = at('1986-11-21T21:35');
    s.state.flags.finaleOpen = true;
    s.a('warte bis zum nächsten ereignis');
    expect(s.state.gameClock <= '1986-11-21T22:05').toBe(true);
    expect(s.a('schlafe')).toMatch(/Schlafen\? Jetzt\?/);
    expect(s.state.flags.gameOver).toBeFalsy();
  });

  test('Kurz vor Schluss hält das Warten vor 23:30 an', () => {
    const s = at('1986-11-21T23:10');
    s.state.flags.finaleOpen = true;
    s.a('warte 30');
    s.a('warte 30');
    expect(s.state.gameClock <= '1986-11-21T23:20').toBe(true);
    expect(s.state.flags.gameOver).toBeFalsy();
  });
});
