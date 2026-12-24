/**
 * Instrument catalog — metadata only, safe to import from client components.
 * Item content and answer keys live in ./content and are server-only.
 */

/**
 * Every test, in the order students must take them: a room's tests unlock one after
 * another in this order. The Career Clarity Plus battery comes first (Aptitude, then
 * RIASEC-60, then PPS-105), as its administration rules require.
 */
export const INSTRUMENT_IDS = [
  'apt_perceptual',
  'apt_numerical',
  'apt_verbal',
  'apt_spatial',
  'apt_abstract',
  'riasec',
  'pps',
  'interest',
  'personality',
  'values',
] as const;

export type InstrumentId = (typeof INSTRUMENT_IDS)[number];
export type InstrumentFamily = 'interest' | 'riasec' | 'personality' | 'pps' | 'values' | 'aptitude';
/** The five timed sections of the Career Clarity Plus Aptitude Test. */
export type AptitudeSection = 'perceptual' | 'numerical' | 'verbal' | 'spatial' | 'abstract';

export const APTITUDE_IDS = INSTRUMENT_IDS.filter((id) => id.startsWith('apt_'));

/** Tests that can't be submitted until every question is answered. */
export const MANDATORY: ReadonlySet<InstrumentId> = new Set(['riasec', 'pps']);

export interface InstrumentMeta {
  id: InstrumentId;
  family: InstrumentFamily;
  title: string;
  source: string;
  summary: string;
  instructions: string;
  itemCount: number;
  /** Hard time limit enforced by the server; null = untimed. */
  timeLimitMinutes: number | null;
  /** Typical completion time shown to students for untimed instruments. */
  typicalMinutes: number;
  /** Aptitude section, and its number (1-5) in the test. */
  section?: AptitudeSection;
  sectionNumber?: number;
}

export const CATALOG: Record<InstrumentId, InstrumentMeta> = {
  interest: {
    id: 'interest',
    family: 'interest',
    title: 'Interest Inventory',
    source: 'Interest Record (R. P. Singh)',
    summary: 'Which kinds of activity draw you in, across seven career areas. There are no right or wrong answers.',
    instructions:
      'Each question shows two activities. Pick the one you would rather do. If you like both, pick the one you like more. If you dislike both, pick the one you dislike less.',
    itemCount: 168,
    timeLimitMinutes: null,
    typicalMinutes: 20,
  },
  personality: {
    id: 'personality',
    family: 'personality',
    title: 'Personal Preferences',
    source: 'Edwards Personal Preference Schedule (EPPS)',
    summary: 'What motivates you and how you like to work with other people, measured across 15 needs.',
    instructions:
      'Each question has two statements. Pick the one that is more like you right now, even if neither fits perfectly. Answer quickly — your first reaction is usually the most accurate.',
    itemCount: 225,
    timeLimitMinutes: null,
    typicalMinutes: 30,
  },
  riasec: {
    id: 'riasec',
    family: 'riasec',
    title: 'Career Interest Schedule',
    source: 'Career Clarity Plus RIASEC-60',
    summary: 'How much you would enjoy 60 work activities, across six interest types. There are no right or wrong answers.',
    instructions:
      'Rate each activity from 0 (Strongly dislike) to 4 (Strongly like). Think only about how enjoyable it sounds, not whether you have the skills, training or money to do it.',
    itemCount: 60,
    timeLimitMinutes: null,
    typicalMinutes: 10,
  },
  pps: {
    id: 'pps',
    family: 'pps',
    title: 'Personal Preference Schedule',
    source: 'Career Clarity Plus PPS-105',
    summary: 'How you like to study, work and get along with others, measured across 15 needs.',
    instructions:
      'Each question has two statements. Pick the one that better describes what you like or how you feel right now. If you like both, pick the one you like more; if neither fits, pick the one that fits better.',
    itemCount: 105,
    timeLimitMinutes: null,
    typicalMinutes: 15,
  },
  values: {
    id: 'values',
    family: 'values',
    title: 'Work Values',
    source: 'Work Values Inventory',
    summary: 'What matters most to you in life and at work.',
    instructions:
      'Rate how important each value is to you: Always important, Sometimes important, or Not important.',
    itemCount: 40,
    timeLimitMinutes: null,
    typicalMinutes: 10,
  },
  apt_perceptual: {
    id: 'apt_perceptual',
    family: 'aptitude',
    section: 'perceptual',
    sectionNumber: 1,
    title: 'Aptitude 1: Perceptual Speed',
    source: 'Career Clarity Plus Aptitude Test',
    summary: 'Spotting small differences in names, numbers and codes quickly and accurately.',
    instructions: 'Read the directions and examples, then start the section. The timer starts only when you press Start section.',
    itemCount: 17,
    timeLimitMinutes: 4,
    typicalMinutes: 4,
  },
  apt_numerical: {
    id: 'apt_numerical',
    family: 'aptitude',
    section: 'numerical',
    sectionNumber: 2,
    title: 'Aptitude 2: Numerical Ability',
    source: 'Career Clarity Plus Aptitude Test',
    summary: 'Fast arithmetic and everyday maths word problems, without a calculator.',
    instructions: 'Read the directions and examples, then start the section. The timer starts only when you press Start section.',
    itemCount: 12,
    timeLimitMinutes: 7.5,
    typicalMinutes: 7.5,
  },
  apt_verbal: {
    id: 'apt_verbal',
    family: 'aptitude',
    section: 'verbal',
    sectionNumber: 3,
    title: 'Aptitude 3: Verbal Ability',
    source: 'Career Clarity Plus Aptitude Test',
    summary: 'Vocabulary, reading and grammar.',
    instructions: 'Read the directions and examples, then start the section. The timer starts only when you press Start section.',
    itemCount: 12,
    timeLimitMinutes: 8,
    typicalMinutes: 8,
  },
  apt_spatial: {
    id: 'apt_spatial',
    family: 'aptitude',
    section: 'spatial',
    sectionNumber: 4,
    title: 'Aptitude 4: Spatial Ability',
    source: 'Career Clarity Plus Aptitude Test',
    summary: 'Picturing folded shapes, rotations, views from above, maps and directions.',
    instructions: 'Read the directions and examples, then start the section. The timer starts only when you press Start section.',
    itemCount: 12,
    timeLimitMinutes: 6.5,
    typicalMinutes: 6.5,
  },
  apt_abstract: {
    id: 'apt_abstract',
    family: 'aptitude',
    section: 'abstract',
    sectionNumber: 5,
    title: 'Aptitude 5: Abstract Reasoning',
    source: 'Career Clarity Plus Aptitude Test',
    summary: 'Logic, number and letter patterns, ordering by rules, and re-sorting by new rules.',
    instructions: 'Read the directions and examples, then start the section. The timer starts only when you press Start section.',
    itemCount: 18,
    timeLimitMinutes: 10.5,
    typicalMinutes: 10.5,
  },
};

/** A room's tests in the order students take them (catalog order), dropping ids no longer in the catalog. */
export function orderedInstruments(ids: readonly string[]): InstrumentId[] {
  return INSTRUMENT_IDS.filter((id) => ids.includes(id));
}

export function isInstrumentId(value: string): value is InstrumentId {
  return (INSTRUMENT_IDS as readonly string[]).includes(value);
}

export function getMeta(id: InstrumentId): InstrumentMeta {
  return CATALOG[id];
}
