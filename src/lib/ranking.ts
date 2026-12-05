/**
 * Report ranking that is honest about ties: the top `n` includes everyone tied at
 * the cut-off, so the report never singles out one of several equal scores.
 * Returns null when so many are tied that a "top" list would mean nothing.
 */
function pick<T>(items: T[], n: number, key: (t: T) => number, maxShown: number): T[] | null {
  if (items.length === 0) return [];
  const sorted = [...items].sort((a, b) => key(b) - key(a));
  const cutoff = key(sorted[Math.min(n, sorted.length) - 1]);
  const chosen = sorted.filter((i) => key(i) >= cutoff);
  return chosen.length > maxShown || chosen.length === items.length ? null : chosen;
}

export function topWithTies<T extends { score: number }>(items: T[], n: number, maxShown = n * 2): T[] | null {
  return pick(items, n, (i) => i.score, maxShown);
}

/** Lowest `n` (with ties), never repeating anything already listed as top. */
export function bottomWithTies<T extends { score: number }>(items: T[], n: number, exclude: T[] = [], maxShown = n * 2): T[] | null {
  return pick(items.filter((i) => !exclude.includes(i)), n, (i) => -i.score, maxShown);
}
