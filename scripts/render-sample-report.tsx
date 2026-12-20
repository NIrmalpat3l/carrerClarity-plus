/**
 * Renders a report with the sample scores, for checking the layout.
 *   node --import tsx scripts/render-sample-report.tsx out.pdf
 * Add --all to include the Career Interest Schedule and Personal Preference Schedule.
 */
import { writeFileSync } from 'node:fs';
import { buildReport } from '../src/report/build';
import { renderReportPdf } from '../src/report/pdf';

const report = buildReport({
  student: { name: 'Asha Rao', age: 15, gender: 'Female', className: '10', testedOn: '2026-12-10', rollNo: '17', centre: 'Delhi Public School, Class 10 batch', counsellor: 'Priya Mehta', reportId: 'CC-8F3K2Q7M', reportDate: '2026-12-13' },
  aptitude: { verbal: 17, numerical: 19, abstract: 10, mechanical: 6, spatial: 22 },
  interest: { A: 21, B: 32, C: 34, D: 12, E: 21, F: 15, G: 23 },
  personality: {
    scores: { ACH: 26, DEF: 20, ORD: 14, EXH: 8, AUT: 21, AFF: 7, INT: 25, SUC: 3, DOM: 15, ABA: 6, NUR: 12, CHG: 13, END: 16, HET: 9, AGG: 2 },
    consistency: 14,
  },
  ...(process.argv.includes('--all') && {
    riasec: { R: 18, I: 36, A: 29, S: 12, E: 25, C: 8 },
    pps: { ACH: 13, DEF: 7, ORD: 9, EXH: 4, AUT: 10, AFF: 3, INT: 11, SUC: 2, DOM: 8, ABA: 6, NUR: 7, CHG: 5, END: 9, HET: 1, ASS: 10 },
  }),
});
const out = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? 'sample-report.pdf';
writeFileSync(out, await renderReportPdf(report));
console.log(`wrote ${out}`);
