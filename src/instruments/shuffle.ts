import type { InstrumentId } from './catalog';
import type { PublicItem } from './types';

/**
 * Randomises the order of questions and, where it is safe, of their options.
 *
 * Only the display order changes. Answers are stored by question id and option key,
 * so scoring and the answer keys are untouched.
 *
 * The order is seeded by the attempt id: a student sees the same order every time they
 * reload, and a retake (a new attempt) gets a new order.
 */

/** Tests whose options keep their printed order. */
const FIXED_OPTIONS: ReadonlySet<InstrumentId> = new Set([
  'riasec', // a 0–4 rating scale
  'values', // a rating scale
  'aptitude_mechanical', // options name the labels in the diagram ("Hammock A", "If equal, mark C")
]);

/** Options that must stay last wherever the others move. */
const PINNED_LAST = /^none of (these|the above)$/i;

/** cyrb53-style string hash → 32-bit seed. */
function hash(text: string): number {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  return h1 >>> 0;
}

/** mulberry32: a small, fast, seeded PRNG returning [0, 1). */
function random(seed: string): () => number {
  let a = hash(seed);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(list: readonly T[], rand: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function shuffleItems(instrument: InstrumentId, items: readonly PublicItem[], seed: string): PublicItem[] {
  const order = shuffle(items, random(`${seed}:order`));
  if (FIXED_OPTIONS.has(instrument)) return order;

  return order.map((item) => {
    const rand = random(`${seed}:${item.id}`);
    const pinned = item.options.filter((o) => PINNED_LAST.test(o.text?.trim() ?? ''));
    const free = item.options.filter((o) => !pinned.includes(o));
    return { ...item, options: [...shuffle(free, rand), ...pinned] };
  });
}
