import { describe, expect, it } from 'vitest';
import { buildReport, type ReportInput } from './build';
import { layoutReport, reportFileName } from './pdf';

const input: ReportInput = {
  student: { name: 'Asha Rao', age: 15, gender: 'Female', className: '10', testedOn: '2026-12-10' },
  aptitude: { verbal: 17, numerical: 19, abstract: 10, mechanical: 6, spatial: 22 },
  interest: { A: 21, B: 32, C: 34, D: 12, E: 21, F: 15, G: 23 },
  personality: {
    scores: { ACH: 28, DEF: 20, ORD: 14, EXH: 8, AUT: 21, AFF: 7, INT: 25, SUC: 0, DOM: 15, ABA: 6, NUR: 12, CHG: 13, END: 16, HET: 9, AGG: 2 },
    consistency: 14,
  },
};

const pages = (pdf: Buffer) => pdf.toString('latin1').match(/\/Type \/Page\b/g)?.length ?? 0;

/** Each section starts on a later page than the one before it, the review page comes last, and the contents match the PDF. */
async function checkLayout(r: ReturnType<typeof buildReport>) {
  const { pdf, starts } = await layoutReport(r);
  const order = [...r.sections.map((s) => s.id), 'review'];
  const at = order.map((id) => starts.get(id));
  expect(at.every((p) => typeof p === 'number')).toBe(true);
  expect(at[0]).toBe(2);
  for (let i = 1; i < at.length; i++) expect(at[i]!).toBeGreaterThan(at[i - 1]!);
  const total = pages(pdf);
  expect(total).toBeGreaterThanOrEqual(at[at.length - 1]!);
  expect(total).toBeLessThanOrEqual(at[at.length - 1]! + 1);
  return total;
}

describe('report PDF', () => {
  it('lays out the sample report with a cover, four sections and the review page', async () => {
    const r = buildReport(input);
    expect(r.sections).toHaveLength(4);
    expect(await checkLayout(r)).toBe(12);
  }, 30_000);

  it('makes room when interest ties give more than three cards', async () => {
    const r = buildReport({ ...input, interest: { A: 41, B: 41, C: 35, D: 30, E: 30, F: 30, G: 30 } });
    expect(r.sections.find((s) => s.id === 'interest')!.cards).toHaveLength(7);
    await checkLayout(r);
  }, 30_000);

  it('renders a partial report and a no-fit stream page', async () => {
    await checkLayout(buildReport({ ...input, personality: null }));
    const weak = buildReport({
      ...input,
      aptitude: { verbal: 1, numerical: 1, abstract: 1, mechanical: 1, spatial: 1 },
      interest: { A: 5, B: 0, C: 0, D: 0, E: 0, F: 0, G: 4 },
    });
    expect(weak.stream?.status).toBe('NO CLEAR FIT');
    await checkLayout(weak);
  }, 30_000);

  it('names the file after the student', () => {
    expect(reportFileName('Asha  Rao')).toBe('asha-rao-career-report.pdf');
    expect(reportFileName('???')).toBe('student-career-report.pdf');
  });
});
