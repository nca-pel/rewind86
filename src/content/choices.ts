import type { GameEffect } from '../engine/types';

/**
 * Entscheidungen im Spielverlauf. Ein Ereignis oder eine Gesprächsantwort stellt sie mit dem Effekt
 * { type: 'choice', id }. Die nächste Eingabe, die eines der Stichwörter einer Option enthält, beantwortet sie
 * (siehe engine.ts); alles andere läuft ganz normal weiter, die Frage bleibt offen, bis sie beantwortet ist oder
 * `expires` vorbei ist. Jede Option hat einen Preis und einen Nutzen.
 */
export interface ChoiceOption {
  id: string;
  /** Normalisierte Stichwörter (kleingeschrieben, Umlaute aufgelöst) */
  words: string[];
  /** Antwort des Spiels */
  text: string;
  effects: GameEffect[];
  /** Spielzeit, die die Antwort kostet */
  minutes?: number;
}

export interface ChoiceDef {
  id: string;
  /** Wird beim Stellen als Systemzeile angezeigt (nennt die möglichen Antworten) */
  prompt: string;
  /** Nur im Gespräch mit dieser Person zu beantworten; ohne Angabe überall (kurze Antworten bis vier Wörter) */
  npc?: string;
  /** Sprecher der Antwort (Standard: die Person aus `npc`) */
  speaker?: string;
  /** Die Frage verfällt zu diesem Zeitpunkt (ISO), sonst nie */
  expires?: string;
  options: ChoiceOption[];
}

export const CHOICES: ChoiceDef[] = [
  {
    id: 'ralf_plan',
    npc: 'ralf',
    prompt:
      '(Ralf wartet auf deine Antwort: Soll er in Seidels Arbeitszimmer GUCKEN, ob da eine Diskette 2 liegt, soll er ihn beim Abendbrot unauffällig FRAGEN – oder lieber LASSEN?)',
    expires: '1986-11-19T00:00',
    options: [
      {
        id: 'look',
        words: [
          'gucken',
          'guck',
          'guck mal',
          'schauen',
          'schau',
          'nachsehen',
          'suchen',
          'ja',
          'umsehen',
          'stoebern',
        ],
        text: '»Okay. Ich guck nach, wenn er weg ist.« Ralf nickt ernst. »Aber nur wenn die Luft rein ist. Ich ruf dich an.«',
        effects: [
          { type: 'setFlag', id: 'ralfPlan', value: 'look' },
          { type: 'changeRelationship', id: 'ralfTrust', delta: 3 },
          { type: 'changeRelationship', id: 'seidelSuspicion', delta: 4 },
          { type: 'scheduleEvent', id: 'ev_ralf_report', inMinutes: 24 * 60 },
        ],
        minutes: 5,
      },
      {
        id: 'ask',
        words: ['fragen', 'frag', 'ausfragen', 'vater', 'abendbrot', 'unauffaellig', 'nachfragen'],
        text: '»Na gut. Ich frag ihn beim Abendbrot, ganz harmlos – wohin er Freitag eigentlich will. Der erzählt ja sonst nie was.« Ralf grinst schief. »Wenn er misstrauisch wird, bist du schuld.«',
        effects: [
          { type: 'setFlag', id: 'ralfPlan', value: 'ask' },
          { type: 'changeRelationship', id: 'ralfTrust', delta: 5 },
          { type: 'changeRelationship', id: 'seidelSuspicion', delta: 12 },
          { type: 'scheduleEvent', id: 'ev_ralf_report', inMinutes: 24 * 60 },
        ],
        minutes: 5,
      },
      {
        id: 'leave',
        words: ['lassen', 'lass', 'lass es', 'nein', 'nichts', 'bleiben', 'vergiss', 'besser nicht', 'nicht'],
        text: '»Wie du meinst.« Ralf zuckt mit den Schultern, aber man sieht ihm die Erleichterung an. »Sag Bescheid, falls du es dir anders überlegst.«',
        effects: [
          { type: 'setFlag', id: 'ralfPlan', value: 'leave' },
          { type: 'changeRelationship', id: 'ralfTrust', delta: -2 },
        ],
        minutes: 2,
      },
    ],
  },
  {
    id: 'ralf_friday',
    npc: 'ralf',
    prompt:
      '(Ralf wartet: Soll er HEUTE ABEND Seidel im Auge behalten – oder lieber zu Hause BLEIBEN und nichts tun?)',
    expires: '1986-11-21T19:30',
    options: [
      {
        id: 'watch',
        words: [
          'beobachten',
          'beobachte',
          'auge',
          'aufpassen',
          'ja',
          'achten',
          'schau',
          'schauen',
          'nachschleichen',
        ],
        text: '»Ich bleib am Fenster und schreib auf, wann er losfährt und wohin.« Ralf flüstert. »Ruf mich nach acht an, wenn du was brauchst.«',
        effects: [
          { type: 'setFlag', id: 'ralfWatching', value: true },
          { type: 'discoverFact', id: 'ralf_friday_watch' },
          { type: 'changeRelationship', id: 'ralfTrust', delta: 4 },
          { type: 'changeRelationship', id: 'seidelSuspicion', delta: 6 },
        ],
        minutes: 3,
      },
      {
        id: 'stay',
        words: ['bleiben', 'bleib', 'nichts', 'nein', 'lassen', 'lass', 'ruhig', 'nicht'],
        text: '»Gut. Dann bin ich einfach nur zu Hause und tu so, als wüsste ich von nichts.« Man hört, dass er erleichtert ist.',
        effects: [
          { type: 'setFlag', id: 'ralfWatching', value: false },
          { type: 'changeRelationship', id: 'seidelSuspicion', delta: -3 },
        ],
        minutes: 3,
      },
    ],
  },
];

CHOICES.push(
  {
    id: 'tobias_trade',
    speaker: 'TOBIAS',
    prompt: '(Tobias wartet an der Tür. Du kannst ihm eine Kopie TAUSCHEN – oder ihn ABWIMMELN.)',
    expires: '1986-11-15T18:30',
    options: [
      {
        id: 'trade',
        words: ['tauschen', 'tausch', 'kopieren', 'kopie', 'ja', 'okay', 'ok', 'machen', 'abgeben'],
        text: '»Super!« Tobias strahlt, kramt acht Mark aus der Jackentasche und verschwindet mit deiner Kopie unter dem Arm. »Aber kein Wort, von wem du die hast. Du kennst mich nicht.« Du hast ein ungutes Gefühl: So etwas spricht sich herum.',
        effects: [
          { type: 'changeMoney', deltaDm: 8 },
          { type: 'changeRelationship', id: 'networkCredibility', delta: 5 },
          { type: 'changeRelationship', id: 'seidelSuspicion', delta: 6 },
          { type: 'setFlag', id: 'tobiasTraded', value: true },
        ],
        minutes: 15,
      },
      {
        id: 'refuse',
        words: ['abwimmeln', 'wimmle', 'wegschicken', 'schick', 'nein', 'nicht', 'ablehnen', 'lass', 'lassen', 'vergiss', 'sorry'],
        text: '»Echt jetzt? Na gut, dann eben nicht.« Tobias zuckt mit den Schultern. »Ist ja nicht so, als würde ich dir was verraten.« Er schwingt sich auf sein Fahrrad.',
        effects: [{ type: 'setFlag', id: 'tobiasTraded', value: false }],
        minutes: 3,
      },
    ],
  },
  {
    id: 'seidel_asks',
    speaker: 'MUTTER',
    prompt:
      '(Deine Mutter steht auf der Treppe und wartet. Sagst du ihr die WAHRHEIT – dass Ralf bei dir war – oder war er NICHT da?)',
    expires: '1986-11-18T21:00',
    options: [
      {
        id: 'truth',
        words: ['wahrheit', 'ehrlich', 'ja', 'war', 'sagen', 'stimmt', 'besuch', 'zugeben'],
        text: '»Ja, Ralf war am Sonntag da. Wir haben Mathe gemacht – mit dem Computer.« Deine Mutter nickt. »Dann sag ich Herrn Seidel das. Er klang nur so seltsam.« Sie geht zum Telefon zurück. Ob das klug war, weißt du nicht.',
        effects: [
          { type: 'changeRelationship', id: 'seidelSuspicion', delta: 8 },
          { type: 'changeRelationship', id: 'ralfTrust', delta: -3 },
          { type: 'setFlag', id: 'toldSeidelAboutVisit', value: true },
        ],
        minutes: 2,
      },
      {
        id: 'deny',
        words: ['nicht', 'nein', 'luege', 'luegen', 'verneinen', 'nie', 'keiner', 'niemand'],
        text: '»Nein, wieso? Hier war niemand.« Deine Mutter mustert dich einen Moment zu lange. »Na gut.« Sie sagt es Herrn Seidel so weiter. Du hast Ralf gedeckt – und eine Lüge in die Welt gesetzt.',
        effects: [
          { type: 'changeRelationship', id: 'seidelSuspicion', delta: 3 },
          { type: 'changeRelationship', id: 'ralfTrust', delta: 4 },
          { type: 'setFlag', id: 'lieToSeidel', value: true },
        ],
        minutes: 2,
      },
    ],
  },
);

export const CHOICE_BY_ID: Record<string, ChoiceDef> = Object.fromEntries(CHOICES.map((c) => [c.id, c]));
