import { describe, expect, it } from 'vitest';
import { CATALOG, INSTRUMENT_IDS } from './catalog';
import { aptitudeItems, getPublicItems, interestContent, personalityContent, ppsContent, riasecContent } from './content';
import { aptitudeLevel, scoreAptitude, scoreInterest, scorePersonality, scorePps, scoreRiasec, scoreValues } from './scoring';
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

describe('scoreRiasec', () => {
  it('has ten activities per type and sends only the 0–4 scale to the browser', () => {
    for (const scale of riasecContent.scales) expect(riasecContent.items.filter((i) => i.scale === scale.symbol)).toHaveLength(10);
    const item = getPublicItems('riasec')[0];
    expect(item.prompt).toBe('Build or repair a drone, robot, or electronic gadget');
    expect(item.options.map((o) => `${o.key} ${o.text}`)).toEqual(['0 Strongly Dislike', '1 Dislike', '2 Unsure', '3 Like', '4 Strongly Like']);
  });

  it('sums the ratings per type, out of 40', () => {
    // Items 1–10 are Realistic, 11–20 Investigative, … 51–60 Conventional (the key's order).
    const r = scoreRiasec(answerAll(riasecContent.items.map((i) => i.id), (id) => String(Math.floor((id - 1) / 10) % 5)));
    expect(r.answered).toBe(60);
    expect(r.scales.map((x) => `${x.symbol}${x.score}/${x.max}`)).toEqual(['R0/40', 'I10/40', 'A20/40', 'S30/40', 'E40/40', 'C0/40']);
  });

  it('ignores missing and out-of-range ratings', () => {
    const r = scoreRiasec({ '1': '4', '2': '9', '11': '' });
    expect(r.answered).toBe(1);
    expect(r.scales[0].score).toBe(4);
  });
});

describe('scorePps', () => {
  it('pairs every trait with every other exactly once', () => {
    const seen = new Set(ppsContent.items.map((i) => i.options.map((o) => o.scale).sort().join('-')));
    expect(seen.size).toBe(105);
    for (const s of ppsContent.scales) expect(ppsContent.items.filter((i) => i.options.some((o) => o.scale === s.symbol))).toHaveLength(14);
  });

  it('counts each choice once; the scores add up to the answers given', () => {
    const all = scorePps(answerAll(ppsContent.items.map((i) => i.id), () => 'A'));
    expect(all.scales.reduce((n, x) => n + x.score, 0)).toBe(105);
    // Choosing A every time: ACH wins all 14 of its pairs, ASS (always option B) none.
    expect(all.scales.find((x) => x.symbol === 'ACH')!.score).toBe(14);
    expect(all.scales.find((x) => x.symbol === 'ASS')!.score).toBe(0);
    expect(all.scales.every((x) => x.max === 14)).toBe(true);
    // Item 32: A = Order, B = Succorance.
    expect(scorePps({ '32': 'B' }).scales.find((x) => x.symbol === 'SUC')!.score).toBe(1);
  });
});
