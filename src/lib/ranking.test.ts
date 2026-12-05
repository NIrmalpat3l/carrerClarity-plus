import { describe, expect, it } from 'vitest';
import { bottomWithTies, topWithTies } from './ranking';

const s = (...scores: number[]) => scores.map((score, i) => ({ id: i, score }));

describe('topWithTies', () => {
  it('returns the top n when there are no ties', () => {
    expect(topWithTies(s(9, 7, 5, 3, 1), 2)?.map((x) => x.score)).toEqual([9, 7]);
  });
  it('includes everyone tied at the cut-off', () => {
    expect(topWithTies(s(9, 7, 7, 3, 1), 2)?.map((x) => x.score)).toEqual([9, 7, 7]);
  });
  it('gives up when the tie makes "top" meaningless', () => {
    expect(topWithTies(s(15, 15, 15, 15, 15, 15, 15, 12), 3)).toBeNull();
    expect(topWithTies(s(4, 4, 4), 1)).toBeNull();
  });
});

describe('bottomWithTies', () => {
  it('lists the lowest, excluding the top group', () => {
    const items = s(9, 7, 5, 3, 1);
    const top = topWithTies(items, 2)!;
    expect(bottomWithTies(items, 2, top)?.map((x) => x.score)).toEqual([1, 3]);
  });
});
