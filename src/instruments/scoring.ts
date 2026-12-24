import 'server-only';
import { getMeta, type AptitudeSection, type InstrumentId } from './catalog';
import { aptitudeItems, interestContent, personalityContent, ppsContent, riasecContent, valuesContent } from './content';
import type {
  Answers,
  AptitudeResult,
  InstrumentResult,
  InterestResult,
  PersonalityResult,
  PpsResult,
  RiasecResult,
  ScoredAttempt,
  ValuesResult,
} from './types';

/**
 * Bump when scoring logic or keys change, so stored results can be traced
 * back to the rules that produced them.
 */
export const SCORING_VERSION = '2026.12.4';

export function scoreInterest(answers: Answers): InterestResult {
  const { factors, items } = interestContent;
  const counts = new Map(factors.map((f) => [f.symbol, 0]));
  const max = new Map(factors.map((f) => [f.symbol, 0]));
  let answered = 0;

  for (const item of items) {
    for (const o of item.options) max.set(o.factor, (max.get(o.factor) ?? 0) + 1);
    const chosen = item.options.find((o) => o.key === answers[String(item.id)]);
    if (!chosen) continue;
    answered++;
    counts.set(chosen.factor, (counts.get(chosen.factor) ?? 0) + 1);
  }

  return {
    kind: 'interest',
    answered,
    total: items.length,
    factors: factors
      .map((f) => ({ symbol: f.symbol, name: f.name, title: f.title, score: counts.get(f.symbol) ?? 0, max: max.get(f.symbol) ?? 0 }))
      .sort((a, b) => b.score - a.score),
  };
}

export function scorePersonality(answers: Answers): PersonalityResult {
  const { scales, items, consistencyPairs } = personalityContent;
  const counts = new Map(scales.map((s) => [s.symbol, 0]));
  const max = new Map(scales.map((s) => [s.symbol, 0]));
  let answered = 0;

  for (const item of items) {
    const given = answers[String(item.id)];
    if (given) answered++;
    // Repeated items only feed the consistency check, never the need scores.
    if (!item.scored) continue;
    for (const o of item.options) max.set(o.scale, (max.get(o.scale) ?? 0) + 1);
    const chosen = item.options.find((o) => o.key === given);
    if (chosen) counts.set(chosen.scale, (counts.get(chosen.scale) ?? 0) + 1);
  }

  let matched = 0;
  let compared = 0;
  for (const [a, b] of consistencyPairs) {
    const x = answers[String(a)];
    const y = answers[String(b)];
    if (!x || !y) continue;
    compared++;
    if (x === y) matched++;
  }

  return {
    kind: 'personality',
    answered,
    total: items.length,
    scales: scales
      .map((s) => ({ symbol: s.symbol, name: s.name, description: s.description, score: counts.get(s.symbol) ?? 0, max: max.get(s.symbol) ?? 0 }))
      .sort((a, b) => b.score - a.score),
    consistency: { matched, compared },
  };
}

/** Sums the 0–4 rating given to each activity into its RIASEC scale (0–40 each). */
export function scoreRiasec(answers: Answers): RiasecResult {
  const { scales, items, ratings } = riasecContent;
  const valid = new Set(ratings.map((r) => r.key));
  const sums = new Map(scales.map((s) => [s.symbol, 0]));
  const max = new Map(scales.map((s) => [s.symbol, 0]));
  const top = Math.max(...ratings.map((r) => Number(r.key)));
  let answered = 0;
  for (const item of items) {
    max.set(item.scale, (max.get(item.scale) ?? 0) + top);
    const given = answers[String(item.id)];
    if (!given || !valid.has(given)) continue;
    answered++;
    sums.set(item.scale, (sums.get(item.scale) ?? 0) + Number(given));
  }
  return {
    kind: 'riasec',
    answered,
    total: items.length,
    scales: scales.map((s) => ({ symbol: s.symbol, name: s.name, score: sums.get(s.symbol) ?? 0, max: max.get(s.symbol) ?? 0 })),
  };
}

/** One point to the trait behind each chosen statement (0–14 each; the 15 scores add up to the answers given). */
export function scorePps(answers: Answers): PpsResult {
  const { scales, items } = ppsContent;
  const counts = new Map(scales.map((s) => [s.symbol, 0]));
  const max = new Map(scales.map((s) => [s.symbol, 0]));
  let answered = 0;
  for (const item of items) {
    for (const o of item.options) max.set(o.scale, (max.get(o.scale) ?? 0) + 1);
    const chosen = item.options.find((o) => o.key === answers[String(item.id)]);
    if (!chosen) continue;
    answered++;
    counts.set(chosen.scale, (counts.get(chosen.scale) ?? 0) + 1);
  }
  return {
    kind: 'pps',
    answered,
    total: items.length,
    scales: scales.map((s) => ({ symbol: s.symbol, name: s.name, score: counts.get(s.symbol) ?? 0, max: max.get(s.symbol) ?? 0 })),
  };
}

export function scoreValues(answers: Answers): ValuesResult {
  const sections = new Map<number, ValuesResult['sections'][number]>();
  let answered = 0;
  for (const item of valuesContent.items) {
    let section = sections.get(item.section);
    if (!section) {
      section = { section: item.section, title: item.sectionTitle, always: [], sometimes: 0, not: 0 };
      sections.set(item.section, section);
    }
    const rating = answers[String(item.id)];
    if (!rating) continue;
    answered++;
    if (rating === 'ALWAYS') section.always.push({ id: item.id, name: item.name, definition: item.definition });
    else if (rating === 'SOMETIMES') section.sometimes++;
    else if (rating === 'NOT') section.not++;
  }
  return {
    kind: 'values',
    answered,
    total: valuesContent.items.length,
    sections: [...sections.values()].sort((a, b) => a.section - b.section),
  };
}

/** Same/Different items of Perceptual Speed, scored right minus wrong so blind guessing doesn't pay. */
const RIGHT_MINUS_WRONG = (id: number) => id >= 1 && id <= 16;

export function scoreAptitude(section: AptitudeSection, answers: Answers): AptitudeResult {
  const items = aptitudeItems(section);
  let correct = 0;
  let answered = 0;
  let right = 0;
  let wrong = 0;
  let points = 0;
  const breakdown = items.map((item) => {
    const given = answers[String(item.id)] ?? null;
    const isCorrect = given === item.answer;
    if (given) answered++;
    if (isCorrect) correct++;
    if (RIGHT_MINUS_WRONG(item.id)) {
      if (isCorrect) right++;
      else if (given) wrong++;
    } else if (isCorrect) {
      points++;
    }
    return { id: item.id, given, correct: item.answer, isCorrect };
  });
  return {
    kind: 'aptitude',
    section,
    answered,
    total: items.length,
    correct,
    score: Math.max(0, right - wrong) + points,
    max: items.length,
    items: breakdown,
  };
}

export function scoreAttempt(instrument: InstrumentId, answers: Answers): ScoredAttempt {
  const meta = getMeta(instrument);
  let result: InstrumentResult;
  switch (meta.family) {
    case 'interest':
      result = scoreInterest(answers);
      break;
    case 'personality':
      result = scorePersonality(answers);
      break;
    case 'riasec':
      result = scoreRiasec(answers);
      break;
    case 'pps':
      result = scorePps(answers);
      break;
    case 'values':
      result = scoreValues(answers);
      break;
    case 'aptitude':
      result = scoreAptitude(meta.section!, answers);
      break;
  }
  return { instrument, result, scoringVersion: SCORING_VERSION };
}
