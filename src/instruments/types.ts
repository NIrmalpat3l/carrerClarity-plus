import type { AptitudeSection, InstrumentId } from './catalog';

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

export interface RiasecResult {
  kind: 'riasec';
  answered: number;
  total: number;
  /** In RIASEC order. Each scale is the sum of ten 0–4 ratings (0–40). */
  scales: { symbol: string; name: string; score: number; max: number }[];
}

export interface PpsResult {
  kind: 'pps';
  answered: number;
  total: number;
  /** In key order. Each trait is chosen in up to 14 pairs (0–14). */
  scales: { symbol: string; name: string; score: number; max: number }[];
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
  section: AptitudeSection;
  answered: number;
  total: number;
  correct: number;
  /**
   * Raw score. Perceptual Speed: max(0, right - wrong) on the Same/Different items (Q1-Q16)
   * plus 1 for Q17. Every other section: the number of correct answers.
   */
  score: number;
  max: number;
  /** Per-item breakdown — counsellor view only. */
  items: { id: number; given: string | null; correct: string; isCorrect: boolean }[];
}

export type InstrumentResult = InterestResult | RiasecResult | PersonalityResult | PpsResult | ValuesResult | AptitudeResult;

export interface ScoredAttempt {
  instrument: InstrumentId;
  result: InstrumentResult;
  scoringVersion: string;
}
