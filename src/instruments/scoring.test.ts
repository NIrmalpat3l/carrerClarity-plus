import { describe, expect, it } from 'vitest';
import { APTITUDE_IDS, CATALOG, INSTRUMENT_IDS } from './catalog';
import { aptitudeItems, getPublicItems, interestContent, personalityContent, ppsContent, riasecContent } from './content';
import { scoreAptitude, scoreInterest, scorePersonality, scorePps, scoreRiasec, scoreValues } from './scoring';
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
  const key = (section: Parameters<typeof aptitudeItems>[0]) => Object.fromEntries(aptitudeItems(section).map((i) => [String(i.id), i.answer]));

  it('has 71 items in five sections, in booklet order', () => {
    const ids = APTITUDE_IDS.flatMap((id) => getPublicItems(id).map((i) => i.id));
    expect(ids).toEqual(Array.from({ length: 71 }, (_, i) => i + 1));
    expect(APTITUDE_IDS.map((id) => CATALOG[id].timeLimitMinutes)).toEqual([4, 7.5, 8, 6.5, 10.5]);
  });

  it('Q1–Q16 are Same/Different; Q18–Q29 have five options; the rest four', () => {
    const items = APTITUDE_IDS.flatMap((id) => getPublicItems(id));
    const keys = (n: number) => items.find((i) => i.id === n)!.options.map((o) => o.key).join('');
    expect(keys(1)).toBe('SD');
    expect(keys(16)).toBe('SD');
    expect(keys(17)).toBe('ABCD');
    expect(keys(18)).toBe('ABCDE');
    expect(keys(29)).toBe('ABCDE');
    expect(keys(30)).toBe('ABCD');
    expect(keys(71)).toBe('ABCD');
  });

  it('the answer key scores full marks in every section', () => {
    for (const [section, max] of [['perceptual', 17], ['numerical', 12], ['verbal', 12], ['spatial', 12], ['abstract', 18]] as const) {
      const r = scoreAptitude(section, key(section));
      expect([r.score, r.max, r.answered]).toEqual([max, max, max]);
    }
  });

  it('Perceptual Speed: right minus wrong on Q1–Q16 (floor 0), plus Q17', () => {
    const answers = key('perceptual');
    const flip = (id: number) => (answers[String(id)] = answers[String(id)] === 'S' ? 'D' : 'S');
    [1, 2, 3].forEach(flip); // 13 right, 3 wrong
    delete answers['16']; // blanks don't count against
    expect(scoreAptitude('perceptual', answers).score).toBe(12 - 3 + 1);
    // All 16 wrong and Q17 right: floor at 0, then +1.
    const allWrong = Object.fromEntries(aptitudeItems('perceptual').map((i) => [String(i.id), i.id === 17 ? i.answer : i.answer === 'S' ? 'D' : 'S']));
    expect(scoreAptitude('perceptual', allWrong).score).toBe(1);
  });

  it('other sections: 1 point per correct answer, nothing off for wrong or blank', () => {
    const r = scoreAptitude('numerical', { '18': 'C', '19': 'B' });
    expect([r.score, r.correct, r.answered]).toEqual([1, 1, 2]);
  });
});

describe('fixed display order (Career Clarity Plus shuffled config)', () => {
  it('RIASEC follows the config order and stores answers by booklet number', () => {
    const shown = getPublicItems('riasec');
    expect(shown.slice(0, 6).map((i) => i.id)).toEqual([32, 18, 43, 26, 52, 1]);
    expect(new Set(shown.map((i) => i.id)).size).toBe(60);
  });

  it('PPS follows the config order; flipped pairs show booklet B first but keep its key', () => {
    const shown = getPublicItems('pps');
    expect(shown.slice(0, 3).map((i) => i.id)).toEqual([82, 49, 2]);
    // Display 2 is P49, flipped: screen option A is booklet B (Heterosexuality), so picking it stores 'B'.
    expect(shown[1].options.map((o) => o.key)).toEqual(['B', 'A']);
    expect(shown[1].options[0].text).toMatch(/both boys and girls/);
    expect(shown[0].options.map((o) => o.key)).toEqual(['A', 'B']);
    expect(shown.filter((i) => i.options[0].key === 'B')).toHaveLength(53);
  });

  it('every PPS trait is screen option A exactly 7 times', () => {
    const scaleOf = new Map(ppsContent.items.flatMap((i) => i.options.map((o) => [`${i.id}${o.key}`, o.scale] as const)));
    const first = new Map<string, number>();
    for (const item of getPublicItems('pps')) {
      const s = scaleOf.get(`${item.id}${item.options[0].key}`)!;
      first.set(s, (first.get(s) ?? 0) + 1);
    }
    expect([...first.values()]).toEqual(Array(15).fill(7));
  });

  it('QA entry from the spec: picking Achievement everywhere scores ACH 14 and stores P1–P14 as A', () => {
    const answers = Object.fromEntries(getPublicItems('pps').map((shown) => {
      const item = ppsContent.items.find((i) => i.id === shown.id)!;
      const ach = item.options.find((o) => o.scale === 'ACH');
      return [String(item.id), ach ? ach.key : item.options.find((o) => o.key !== item.options[0].key)!.key];
    }));
    expect(scorePps(answers).scales.find((x) => x.symbol === 'ACH')!.score).toBe(14);
    for (let n = 1; n <= 14; n++) expect(answers[String(n)]).toBe('A');
  });
});

describe('scoreRiasec', () => {
  it('has ten activities per type and sends only the 0–4 scale to the browser', () => {
    for (const scale of riasecContent.scales) expect(riasecContent.items.filter((i) => i.scale === scale.symbol)).toHaveLength(10);
    const item = getPublicItems('riasec')[0];
    expect(item.prompt).toBe('Support people dealing with stress, anxiety, or emotional issues'); // screen 1 = booklet Q32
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
