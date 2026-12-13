import { describe, expect, it } from 'vitest';
import { aptitudeBand, buildReport, joinList, personalityBand, sectionPages, streamEngine, type ReportInput } from './build';

// Scores behind docs/sample_report.pdf (the workbooks' Score_Tester examples).
const aptitude = { verbal: 17, numerical: 19, abstract: 10, mechanical: 6, spatial: 22 };
const interest = { A: 21, B: 32, C: 34, D: 12, E: 21, F: 15, G: 23 };
const personality = {
  ACH: 26, DEF: 20, ORD: 14, EXH: 8, AUT: 21, AFF: 7, INT: 25, SUC: 3, DOM: 15, ABA: 6, NUR: 12, CHG: 13, END: 16, HET: 9, AGG: 2,
};
const student = { name: 'Asha Rao', age: 15, gender: 'Female', className: '10', testedOn: '2026-12-10' };
const full: ReportInput = { student, aptitude, interest, personality: { scores: personality, consistency: 14 } };
const section = (id: string, input = full) => buildReport(input).sections.find((s) => s.id === id)!;

describe('joinList', () => {
  it('joins like the workbooks', () => {
    expect(joinList(['A'])).toBe('A');
    expect(joinList(['A', 'B'])).toBe('A and B');
    expect(joinList(['A', 'B', 'C', 'D'])).toBe('A, B, C and D');
  });
});

describe('aptitude', () => {
  it('bands follow the scoring table, with 0 as Low', () => {
    expect(aptitudeBand('verbal', 0)).toBe('Low');
    expect(aptitudeBand('verbal', 2)).toBe('Low');
    expect(aptitudeBand('verbal', 14)).toBe('Average');
    expect(aptitudeBand('verbal', 18)).toBe('Above Average');
    expect(aptitudeBand('spatial', 23)).toBe('Above Average');
    expect(aptitudeBand('mechanical', 27)).toBe('High');
    expect(() => aptitudeBand('verbal', 21)).toThrow();
  });

  it('matches the sample report', () => {
    const s = section('aptitude');
    expect(s.profile.map((r) => `${r.name}: ${r.label}`)).toEqual([
      'Verbal Reasoning: Above Average',
      'Numerical Reasoning: High',
      'Abstract Reasoning: Average',
      'Mechanical Reasoning: Below Average',
      'Spatial Reasoning: Above Average',
    ]);
    expect(s.profile[0].bar).toBeCloseTo(0.85);
    expect(s.summary.map((l) => `${l.lead} ${l.text}`)).toEqual([
      'Your key strengths: Numerical Reasoning, Verbal Reasoning and Spatial Reasoning.',
      'Areas to build: Mechanical Reasoning. The next pages explain what each area means for you.',
    ]);
    expect(s.cards[1].forYou).toBe('Your score is high, so tasks involving numbers, data, maths and logic are likely to come very naturally to you.');
  });

  it('says so when nothing stands out', () => {
    const s = section('aptitude', { ...full, aptitude: { verbal: 10, numerical: 10, abstract: 10, mechanical: 15, spatial: 10 } });
    expect(s.summary[0].text).toMatch(/^None of the five areas is above average yet/);
    expect(s.summary[1].text).toMatch(/^None of the five areas is below average/);
  });
});

describe('interest', () => {
  it('matches the sample report', () => {
    const s = section('interest');
    expect(s.profile.map((r) => `${r.name} ${r.score} ${r.label ?? ''}`.trim())).toEqual([
      'Scientific 34 First Preference',
      'Business 32 Second Preference',
      'Outdoor 23 Third Preference',
      'Mechanical 21',
      'Social 21',
      'Clerical 15',
      'Aesthetic 12',
    ]);
    expect(`${s.summary[0].lead} ${s.summary[0].text}`).toBe(
      'Top interest areas: Scientific, Business and Outdoor. The next page explains what each of these means for you.',
    );
    expect(s.cards.map((c) => c.badge)).toEqual(['1', '2', '3']);
  });

  it('shares ranks on ties without skipping, and never prefers a 0', () => {
    const s = section('interest', { ...full, interest: { A: 41, B: 41, C: 35, D: 30, E: 30, F: 0, G: 2 } });
    expect(s.cards.map((c) => `${c.badge} ${c.title}`)).toEqual(['1 Mechanical', '1 Business', '2 Scientific', '3 Aesthetic', '3 Social']);
    expect(sectionPages(s)).toBe(3);
    expect(s.summary[0].text).toMatch(/The next pages explain/);

    const zero = section('interest', { ...full, interest: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0 } });
    expect(zero.cards).toEqual([]);
    expect(zero.summary[0].text).toMatch(/^No area has a score above 0/);
    expect(sectionPages(zero)).toBe(2);
  });
});

describe('personality', () => {
  it('bands follow the 28-point table', () => {
    expect([0, 4, 5, 10, 11, 18, 19, 24, 25, 28].map(personalityBand)).toEqual([
      'Low', 'Low', 'Below Average', 'Below Average', 'Average', 'Average', 'Above Average', 'Above Average', 'High', 'High',
    ]);
  });

  it('matches the sample report', () => {
    const s = section('personality');
    expect(s.summary.map((l) => `${l.lead} ${l.text}`)).toEqual([
      'Your strongest styles: Achievement, Intraception, Deference and Autonomy.',
      'Your quieter styles: Succorance, Aggression, Exhibition, Affiliation, Abasement and Heterosexuality. The next pages explain what each style means for you.',
    ]);
    expect(s.cards[0]).toMatchObject({ badge: '26', title: 'Achievement', label: 'High' });
    expect(sectionPages(s)).toBe(5);
  });
});

describe('stream engine', () => {
  const r = streamEngine({ aptitude, interest, personality });
  const fit = (name: string) => r.fits.find((f) => f.name === name)!;

  it('computes fit scores by hand-checked arithmetic', () => {
    // Science with Maths: aptitude (10·75 + 35·100 + 25·50 + 15·75 + 15·25) / 100 = 70;
    // interest 100 · 65·3 / (3·65 + 2·35) = 73.58; fit 0.6·70 + 0.4·73.58 = 71.4.
    expect(fit('Science with Maths')).toMatchObject({ aptitudeScore: 70, finalFit: 71.4, band: 'Good Fit', eligible: true });
    expect(fit('Science with Biology')).toMatchObject({ finalFit: 70.3, band: 'Good Fit' });
    expect(fit('Commerce with Maths')).toMatchObject({ aptitudeScore: 80, finalFit: 67.6 });
    expect(fit('Commerce without Maths')).toMatchObject({ finalFit: 60.9, eligible: false });
    expect(fit('Humanities & Arts')).toMatchObject({ interestScore: 0, finalFit: 41.3, band: 'Low Fit' });
    expect(r.fits.map((f) => f.name)).toEqual(['Science with Maths', 'Science with Biology', 'Commerce with Maths', 'Commerce without Maths', 'Humanities & Arts']);
    expect(r.chosen.map((f) => f.name)).toEqual(['Science with Maths', 'Science with Biology']);
    expect(r.sentence).toBe('Your best-fit streams: Science with Maths and Science with Biology.');
    expect(r.flags.commerceWithoutMathsHeldBack).toBe(true);
    expect(r.interestGap).toBe(2);
  });

  it('picks the report lines', () => {
    expect(fit('Science with Maths').forYou).toBe(
      'Your top interests (Scientific) match this stream. Your number skills are strong. You set high goals and like doing hard things well.',
    );
    expect(fit('Science with Maths').keepInMind).toBe(
      'Your mechanical reasoning is below average, so practical and lab work may need extra hands-on practice.',
    );
    expect(fit('Humanities & Arts').keepInMind).toMatch(/None of your top 3 interests is directly linked to this stream/);
  });

  it('applies the numerical gate', () => {
    // Numerical Low caps both Maths streams at Moderate (59).
    const g = streamEngine({ aptitude: { ...aptitude, numerical: 1 }, interest, personality });
    const sm = g.fits.find((f) => f.name === 'Science with Maths')!;
    expect(sm.finalFit).toBeLessThanOrEqual(59);
    expect(sm.capApplied || sm.rawFit <= 59).toBe(true);
  });

  it('reports no clear fit when every stream is weak', () => {
    const weak = streamEngine({
      aptitude: { verbal: 1, numerical: 1, abstract: 1, mechanical: 1, spatial: 1 },
      interest: { A: 5, B: 0, C: 0, D: 0, E: 0, F: 0, G: 4 },
      personality,
    });
    expect(weak.status).toBe('NO CLEAR FIT');
    expect(weak.chosen).toEqual([]);
  });
});

describe('whole report', () => {
  it('holds the report when personality answers are inconsistent', () => {
    const r = buildReport({ ...full, personality: { scores: personality, consistency: 9 } });
    expect(r.counsellor.release).toBe('HOLD - counsellor review needed');
  });

  it('notes borderline interests and leaves out the stream until every test is done', () => {
    expect(buildReport(full).counsellor.release).toBe('OK to release, with counsellor note');
    const partial = buildReport({ ...full, interest: null });
    expect(partial.sections.map((s) => s.id)).toEqual(['aptitude', 'personality']);
    expect(partial.stream).toBeNull();
    expect(partial.missing).toEqual(['Interest Inventory']);
  });
});
