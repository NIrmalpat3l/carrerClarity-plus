import { describe, expect, it } from 'vitest';
import { INSTRUMENT_IDS } from './catalog';
import { getPublicItems } from './content';
import { shuffleItems } from './shuffle';

const ids = (items: { id: number }[]) => items.map((i) => i.id);
const keys = (item: { options: { key: string }[] }) => item.options.map((o) => o.key).join('');

describe('shuffleItems', () => {
  it.each(INSTRUMENT_IDS)('%s keeps every question and option, only reordered', (id) => {
    const original = getPublicItems(id);
    const shuffled = shuffleItems(id, original, 'attempt-1');
    expect([...ids(shuffled)].sort((a, b) => a - b)).toEqual([...ids(original)].sort((a, b) => a - b));
    for (const item of shuffled) {
      const source = original.find((o) => o.id === item.id)!;
      expect({ ...item, options: [] }).toEqual({ ...source, options: [] });
      const byKey = (list: typeof item.options) => [...list].sort((a, b) => a.key.localeCompare(b.key));
      expect(byKey(item.options)).toEqual(byKey(source.options));
    }
  });

  it('gives the same order for the same attempt, and a different one for another', () => {
    const items = getPublicItems('aptitude_verbal');
    const a = shuffleItems('aptitude_verbal', items, 'attempt-1');
    expect(shuffleItems('aptitude_verbal', items, 'attempt-1')).toEqual(a);
    const b = shuffleItems('aptitude_verbal', items, 'attempt-2');
    expect(ids(b)).not.toEqual(ids(a));
    expect(ids(a)).not.toEqual(ids(items));
  });

  it('shuffles the options of most questions', () => {
    const items = getPublicItems('aptitude_verbal');
    const moved = shuffleItems('aptitude_verbal', items, 'attempt-1').filter((i) => keys(i) !== 'ABCDE');
    expect(moved.length).toBeGreaterThan(items.length / 2);
  });

  it('keeps "None of these" as the last option', () => {
    for (const seed of ['a', 'b', 'c']) {
      for (const item of shuffleItems('aptitude_numerical', getPublicItems('aptitude_numerical'), seed)) {
        expect(item.options.at(-1)!.text).toBe('None of these');
      }
    }
  });

  it.each(['riasec', 'values', 'aptitude_mechanical'] as const)('keeps the option order of %s', (id) => {
    const original = getPublicItems(id);
    for (const item of shuffleItems(id, original, 'attempt-1')) {
      expect(keys(item)).toBe(keys(original.find((o) => o.id === item.id)!));
    }
  });
});
