import 'server-only';
import interest from './content/interest.json';
import personality from './content/personality.json';
import values from './content/values.json';
import riasec from './content/riasec.json';
import pps from './content/pps.json';
import aptitude from './content/aptitude.json';
import type { AptitudeSection, InstrumentId } from './catalog';
import { getMeta } from './catalog';
import type { PublicItem, ValueRating } from './types';

export const VALUE_RATINGS: { key: ValueRating; text: string }[] = [
  { key: 'ALWAYS', text: 'Always important' },
  { key: 'SOMETIMES', text: 'Sometimes important' },
  { key: 'NOT', text: 'Not important' },
];

export type AptitudeItem = (typeof aptitude)['items'][number];
export type AptitudeSectionContent = (typeof aptitude)['sections'][number];

export const interestContent = interest;
export const personalityContent = personality;
export const valuesContent = values;
export const riasecContent = riasec;
export const ppsContent = pps;

export const aptitudeContent = aptitude;

export function aptitudeSection(section: AptitudeSection): AptitudeSectionContent {
  return aptitude.sections.find((s) => s.id === section)!;
}

/** The items of one section, in booklet order (the Aptitude Test is never shuffled). */
export function aptitudeItems(section: AptitudeSection): AptitudeItem[] {
  const { first, last } = aptitudeSection(section);
  return aptitude.items.filter((item) => item.id >= first && item.id <= last);
}

/**
 * RIASEC and PPS are shown in the fixed order from the Career Clarity Plus shuffled config
 * (the same for every student). Answers stay keyed by booklet item number and booklet A/B.
 */
const riasecById = new Map(riasec.items.map((item) => [item.id, item]));
const ppsById = new Map(pps.items.map((item) => [item.id, item]));

/** Items for an instrument in the shape the browser is allowed to see. */
export function getPublicItems(id: InstrumentId): PublicItem[] {
  const meta = getMeta(id);
  switch (meta.family) {
    case 'interest':
      return interest.items.map((item) => ({
        id: item.id,
        prompt: null,
        detail: null,
        image: null,
        options: item.options.map((o) => ({ key: o.key, text: o.text, image: null })),
      }));
    case 'personality':
      return personality.items.map((item) => ({
        id: item.id,
        prompt: null,
        detail: null,
        image: null,
        options: item.options.map((o) => ({ key: o.key, text: o.text, image: null })),
      }));
    case 'riasec':
      // Only the activity and the 0–4 scale: the scale each item counts towards stays on the server.
      return riasec.displayOrder.map((id) => riasecById.get(id)!).map((item) => ({
        id: item.id,
        prompt: item.text,
        detail: null,
        image: null,
        options: riasec.ratings.map((r) => ({ key: r.key, text: r.text, image: null })),
      }));
    case 'pps':
      // A flipped pair shows booklet B first; its key stays 'B', so the stored answer is in booklet terms.
      return pps.displayOrder.map(({ id, flip }) => {
        const item = ppsById.get(id)!;
        const options = item.options.map((o) => ({ key: o.key, text: o.text, image: null }));
        return { id: item.id, prompt: null, detail: null, image: null, options: flip ? options.reverse() : options };
      });
    case 'values':
      return values.items.map((item) => ({
        id: item.id,
        prompt: item.name,
        detail: item.definition,
        image: null,
        options: VALUE_RATINGS.map((r) => ({ key: r.key, text: r.text, image: null })),
      }));
    case 'aptitude':
      return aptitudeItems(meta.section!).map((item) => ({
        id: item.id,
        prompt: item.prompt,
        detail: null,
        image: item.image,
        options: item.options.map((o) => ({ key: o.key, text: o.text, image: o.image })),
      }));
  }
}

const validKeysCache = new Map<InstrumentId, Map<string, Set<string>>>();

/** item id -> allowed option keys, used to validate every submitted answer. */
export function getValidAnswerKeys(id: InstrumentId): Map<string, Set<string>> {
  let cached = validKeysCache.get(id);
  if (!cached) {
    cached = new Map(getPublicItems(id).map((item) => [String(item.id), new Set(item.options.map((o) => o.key))]));
    validKeysCache.set(id, cached);
  }
  return cached;
}
