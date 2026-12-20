/**
 * Instrument catalog — metadata only, safe to import from client components.
 * Item content and answer keys live in ./content and are server-only.
 */

export const INSTRUMENT_IDS = [
  'interest',
  'riasec',
  'personality',
  'pps',
  'values',
  'aptitude_verbal',
  'aptitude_numerical',
  'aptitude_abstract',
  'aptitude_spatial',
  'aptitude_mechanical',
] as const;

export type InstrumentId = (typeof INSTRUMENT_IDS)[number];
export type InstrumentFamily = 'interest' | 'riasec' | 'personality' | 'pps' | 'values' | 'aptitude';
export type AptitudeSubtest = 'verbal' | 'numerical' | 'abstract' | 'spatial' | 'mechanical';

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
  subtest?: AptitudeSubtest;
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
  aptitude_verbal: {
    id: 'aptitude_verbal',
    family: 'aptitude',
    subtest: 'verbal',
    title: 'Verbal Reasoning',
    source: 'Differential Aptitude Tests (DAT)',
    summary: 'Word analogies: how well you see relationships between ideas expressed in words.',
    instructions:
      'Each sentence has a word missing at the start and at the end. Pick the pair of words that completes it best.',
    itemCount: 20,
    timeLimitMinutes: 15,
    typicalMinutes: 15,
  },
  aptitude_numerical: {
    id: 'aptitude_numerical',
    family: 'aptitude',
    subtest: 'numerical',
    title: 'Numerical Reasoning',
    source: 'Differential Aptitude Tests (DAT)',
    summary: 'Arithmetic and number reasoning without a calculator.',
    instructions:
      'Work out each problem on scratch paper and pick the correct answer. If the right answer is not listed, pick “None of these”.',
    itemCount: 20,
    timeLimitMinutes: 20,
    typicalMinutes: 20,
  },
  aptitude_abstract: {
    id: 'aptitude_abstract',
    family: 'aptitude',
    subtest: 'abstract',
    title: 'Abstract Reasoning',
    source: 'Differential Aptitude Tests (DAT)',
    summary: 'Spotting the rule in a sequence of figures.',
    instructions: 'Study the four problem figures. Pick the answer figure that comes next in the series.',
    itemCount: 20,
    timeLimitMinutes: 15,
    typicalMinutes: 15,
  },
  aptitude_spatial: {
    id: 'aptitude_spatial',
    family: 'aptitude',
    subtest: 'spatial',
    title: 'Spatial Relations',
    source: 'Differential Aptitude Tests (DAT)',
    summary: 'Imagining how a flat pattern folds into a 3D shape.',
    instructions: 'Look at the flat pattern. Pick the shape that can be made by folding it.',
    itemCount: 25,
    timeLimitMinutes: 15,
    typicalMinutes: 15,
  },
  aptitude_mechanical: {
    id: 'aptitude_mechanical',
    family: 'aptitude',
    subtest: 'mechanical',
    title: 'Mechanical Reasoning',
    source: 'Differential Aptitude Tests (DAT)',
    summary: 'Everyday physics: gears, levers, pulleys, balance and motion.',
    instructions: 'Read each question, study the drawing, and pick the best answer.',
    itemCount: 30,
    timeLimitMinutes: 20,
    typicalMinutes: 20,
  },
};

export function isInstrumentId(value: string): value is InstrumentId {
  return (INSTRUMENT_IDS as readonly string[]).includes(value);
}

export function getMeta(id: InstrumentId): InstrumentMeta {
  return CATALOG[id];
}
