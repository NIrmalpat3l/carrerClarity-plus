import { describe, expect, it } from 'vitest';
import { CATALOG, INSTRUMENT_IDS } from './catalog';
import { aptitudeItems, getPublicItems, interestContent, personalityContent } from './content';
import { aptitudeLevel, scoreAptitude, scoreInterest, scorePersonality, scoreValues } from './scoring';
import type { Answers } from './types';

const answerAll = (ids: number[], pick: (id: number) => string): Answers =>
  Object.fromEntries(ids.map((id) => [String(id), pick(id)]));

describe('content integrity', () => {
  it('item counts match the catalog', () => {
    for (const id of INSTRUMENT_IDS) expect(getPublicItems(id)).toHaveLength(CATALOG[id].itemCount);
  });

  it('public items never expose answers, scales or factors', () => {
    for (const id of INSTRUMENT_IDS) {
      const json = JSON.stringify(getPublicItems(id));
      expect(json).not.toMatch(/"(answer|scale|factor|explanation|scored)"/);
    }
  });

  it('interest: 7 factors, each offered 48 times, each factor pair 8 times', () => {
    const offered = new Map<string, number>();
    const pairs = new Map<string, number>();
    for (const item of interestContent.items) {
      for (const o of item.options) offered.set(o.factor, (offered.get(o.factor) ?? 0) + 1);
      const key = item.options.map((o) => o.factor).sort().join('');
      pairs.set(key, (pairs.get(key) ?? 0) + 1);
    }
    expect([...offered.values()]).toEqual(Array(7).fill(48));
    expect(pairs.size).toBe(21);
    expect(new Set(pairs.values())).toEqual(new Set([8]));
  });

  it('EPPS: 210 scored items cover every ordered scale pair exactly once', () => {
    const scored = personalityContent.items.filter((i) => i.scored);
    expect(scored).toHaveLength(210);
    const ordered = new Set(scored.map((i) => `${i.options[0].scale}>${i.options[1].scale}`));
    expect(ordered.size).toBe(210);
    for (const i of scored) expect(i.options[0].scale).not.toBe(i.options[1].scale);
  });

  it('EPPS: consistency pairs are verbatim repeats', () => {
    const byId = new Map(personalityContent.items.map((i) => [i.id, i]));
    expect(personalityContent.consistencyPairs).toHaveLength(15);
    for (const [a, b] of personalityContent.consistencyPairs) {
      expect(byId.get(a)!.options.map((o) => o.text)).toEqual(byId.get(b)!.options.map((o) => o.text));
    }
  });
});

describe('scoreInterest', () => {
  it('counts choices per factor and totals to items answered', () => {
    const r = scoreInterest(answerAll(interestContent.items.map((i) => i.id), () => 'A'));
    expect(r.answered).toBe(168);
    expect(r.factors.reduce((s, f) => s + f.score, 0)).toBe(168);
    for (const f of r.factors) expect(f.max).toBe(48);
  });

  it('ignores invalid and missing answers', () => {
    const r = scoreInterest({ '1': 'Z', '2': 'A' });
    expect(r.answered).toBe(1);
  });
});

describe('scorePersonality', () => {
  it('scale scores sum to 210 and each scale max is 28', () => {
    const r = scorePersonality(answerAll(personalityContent.items.map((i) => i.id), (id) => (id % 2 ? 'A' : 'B')));
    expect(r.scales.reduce((s, x) => s + x.score, 0)).toBe(210);
    for (const s of r.scales) expect(s.max).toBe(28);
  });

  it('reports consistency across repeated items', () => {
    const all = answerAll(personalityContent.items.map((i) => i.id), () => 'A');
    expect(scorePersonality(all).consistency).toEqual({ matched: 15, compared: 15 });
    const [a] = personalityContent.consistencyPairs[0];
    expect(scorePersonality({ ...all, [String(a)]: 'B' }).consistency.matched).toBe(14);
  });

  it('item 1 (A: help friends / B: do my best) scores NUR / ACH via its repeat', () => {
    const item151 = personalityContent.items.find((i) => i.id === 151)!;
    expect(item151.options.map((o) => o.scale)).toEqual(['NUR', 'ACH']);
  });
});

describe('scoreValues', () => {
  it('groups always-important values by section', () => {
    const r = scoreValues({ '1': 'ALWAYS', '2': 'NOT', '3': 'SOMETIMES' });
    expect(r.answered).toBe(3);
    expect(r.sections[0].always.map((v) => v.id)).toEqual([1]);
    expect(r.sections[0].not).toBe(1);
    expect(r.sections[0].sometimes).toBe(1);
  });
});

describe('scoreAptitude', () => {
  it('perfect answers score full marks and High', () => {
    const items = aptitudeItems('verbal');
    const r = scoreAptitude('verbal', Object.fromEntries(items.map((i) => [String(i.id), i.answer])));
    expect(r.correct).toBe(20);
    expect(r.level).toBe('High');
  });

  it('bands cover every raw score without gaps or overlaps', () => {
    for (const [sub, n] of [['verbal', 20], ['numerical', 20], ['abstract', 20], ['spatial', 25], ['mechanical', 30]] as const) {
      for (let raw = 0; raw <= n; raw++) expect(aptitudeLevel(sub, raw)).not.toBe('Unrated');
    }
    expect(aptitudeLevel('verbal', 18)).toBe('Above Average');
    expect(aptitudeLevel('verbal', 0)).toBe('Low');
  });
});
