import type { AptitudeSubtest, InstrumentId } from './catalog';

/** Answers as stored on an Attempt: item id (as string) -> chosen option key. */
export type Answers = Record<string, string>;

/** Item as sent to the browser. Never contains keys, scales or explanations. */
export interface PublicItem {
  id: number;
  prompt: string | null;
  detail: string | null;
  image: string | null;
  options: { key: string; text: string | null; image: string | null }[];
}

export interface InterestResult {
  kind: 'interest';
  answered: number;
  total: number;
  /** Sorted by score, highest first. */
  factors: { symbol: string; name: string; title: string; score: number; max: number }[];
}

export interface PersonalityResult {
  kind: 'personality';
  answered: number;
  total: number;
  /** Sorted by score, highest first. Each scale ranges 0–28. */
  scales: { symbol: string; name: string; description: string; score: number; max: number }[];
  /** Number of the 15 repeated items answered the same way both times (0–15). */
  consistency: { matched: number; compared: number };
}

export type ValueRating = 'ALWAYS' | 'SOMETIMES' | 'NOT';

export interface ValuesResult {
  kind: 'values';
  answered: number;
  total: number;
  sections: {
    section: number;
    title: string;
    always: { id: number; name: string; definition: string }[];
    sometimes: number;
    not: number;
  }[];
}

export interface AptitudeResult {
  kind: 'aptitude';
  subtest: AptitudeSubtest;
  answered: number;
  total: number;
  correct: number;
  level: string;
  /** Per-item breakdown — counsellor view only. */
  items: { id: number; given: string | null; correct: string; isCorrect: boolean }[];
}

export type InstrumentResult = InterestResult | PersonalityResult | ValuesResult | AptitudeResult;

export interface ScoredAttempt {
  instrument: InstrumentId;
  result: InstrumentResult;
  scoringVersion: string;
}
