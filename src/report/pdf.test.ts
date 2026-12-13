import { describe, expect, it } from 'vitest';
import { buildReport, sectionPages, type ReportInput } from './build';
import { renderReportPdf, reportFileName } from './pdf';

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
const expected = (r: ReturnType<typeof buildReport>) => 1 + r.sections.reduce((n, s) => n + sectionPages(s), 0);

describe('report PDF', () => {
  it('fits every section on the pages the cover lists', async () => {
    const r = buildReport(input);
    expect(expected(r)).toBe(13);
    expect(pages(await renderReportPdf(r))).toBe(13);
  }, 30_000);

  it('adds a page when interest ties give more than three cards', async () => {
    const r = buildReport({ ...input, interest: { A: 41, B: 41, C: 35, D: 30, E: 30, F: 30, G: 30 } });
    expect(r.sections.find((s) => s.id === 'interest')!.cards).toHaveLength(7);
    expect(pages(await renderReportPdf(r))).toBe(expected(r));
  }, 30_000);

  it('renders a partial report and a no-fit stream page', async () => {
    const partial = buildReport({ ...input, personality: null });
    expect(pages(await renderReportPdf(partial))).toBe(expected(partial));
    const weak = buildReport({
      ...input,
      aptitude: { verbal: 1, numerical: 1, abstract: 1, mechanical: 1, spatial: 1 },
      interest: { A: 5, B: 0, C: 0, D: 0, E: 0, F: 0, G: 4 },
    });
    expect(weak.stream?.status).toBe('NO CLEAR FIT');
    expect(pages(await renderReportPdf(weak))).toBe(expected(weak));
  }, 30_000);

  it('names the file after the student', () => {
    expect(reportFileName('Asha  Rao')).toBe('asha-rao-career-report.pdf');
    expect(reportFileName('???')).toBe('student-career-report.pdf');
  });
});
