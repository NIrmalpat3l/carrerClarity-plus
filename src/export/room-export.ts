/**
 * The per-room Excel export, in the exact 4-sheet format of
 * docs/Career_Clarity_Plus_Developer_Export_Template.xlsx and the technical rules:
 *
 *   Student_Master   one row per student: demographics, test status, time spent
 *   Aptitude_Raw     Student_ID, Q1..Q71   S/D or A–E as answered; truly blank if unanswered
 *   Interest_Raw     Student_ID, Q1..Q60   0–4 as numbers, by booklet number (not screen order)
 *   Personality_Raw  Student_ID, P1..P105  A/B in booklet terms (flipped pairs already stored that way)
 *
 * Rows start at row 2, in the same Student_ID order on every sheet. No notes or dummy rows.
 * Only submitted tests are exported; a test still in progress shows in the status column only.
 */
import ExcelJS from 'exceljs';
import { APTITUDE_IDS, type InstrumentId } from '@/instruments/catalog';

export const MASTER_COLUMNS = [
  'Student_ID',
  'Full_Name',
  'Gender',
  'Age',
  'Class_Grade',
  'Stream_If_Any',
  'School_Name',
  'Test_Date',
  'Aptitude_Status',
  'Interest_Status',
  'Personality_Status',
  'Interest_Time_Sec',
  'Personality_Time_Sec',
] as const;

const range = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => `${prefix}${i + 1}`);
export const APTITUDE_COLUMNS = ['Student_ID', ...range('Q', 71)];
export const INTEREST_COLUMNS = ['Student_ID', ...range('Q', 60)];
export const PERSONALITY_COLUMNS = ['Student_ID', ...range('P', 105)];

export type TestStatus = 'Completed' | 'In Progress' | 'Not Started' | 'Not Assigned';

export interface ExportAttempt {
  instrument: string;
  status: 'IN_PROGRESS' | 'SUBMITTED';
  answers: unknown;
  startedAt: Date;
  submittedAt: Date | null;
}

export interface ExportStudent {
  rollNo: string;
  name: string;
  gender: string | null;
  age: number | null;
  className: string | null;
  stream: string | null;
  attempts: ExportAttempt[];
}

export interface ExportRoom {
  school: string | null;
  instruments: string[];
}

type Cell = string | number | null;

export interface ExportSheets {
  master: Cell[][];
  aptitude: Cell[][];
  interest: Cell[][];
  personality: Cell[][];
}

/** YYYY-MM-DD in India time. */
const indiaDate = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

function statusOf(room: ExportRoom, attempts: ExportAttempt[], ids: readonly InstrumentId[]): TestStatus {
  const assigned = ids.filter((id) => room.instruments.includes(id));
  if (assigned.length === 0) return 'Not Assigned';
  const mine = attempts.filter((a) => assigned.includes(a.instrument as InstrumentId));
  if (mine.length === assigned.length && mine.every((a) => a.status === 'SUBMITTED')) return 'Completed';
  return mine.length ? 'In Progress' : 'Not Started';
}

function submittedAnswers(attempts: ExportAttempt[], ids: readonly string[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const a of attempts) {
    if (a.status !== 'SUBMITTED' || !ids.includes(a.instrument) || !a.answers || typeof a.answers !== 'object') continue;
    for (const [k, v] of Object.entries(a.answers as Record<string, unknown>)) if (typeof v === 'string' && v.trim()) out[k] = v.trim().toUpperCase();
  }
  return out;
}

function seconds(attempts: ExportAttempt[], id: string): number | null {
  const a = attempts.find((x) => x.instrument === id && x.status === 'SUBMITTED' && x.submittedAt);
  return a ? Math.max(0, Math.round((a.submittedAt!.getTime() - a.startedAt.getTime()) / 1000)) : null;
}

/** The four sheets as rows of cells (header first). Pure, so it can be tested without Excel. */
export function buildExportSheets(room: ExportRoom, students: ExportStudent[]): ExportSheets {
  const sorted = [...students].sort((a, b) => a.rollNo.localeCompare(b.rollNo, 'en', { numeric: true }));
  const sheets: ExportSheets = {
    master: [[...MASTER_COLUMNS]],
    aptitude: [APTITUDE_COLUMNS],
    interest: [INTEREST_COLUMNS],
    personality: [PERSONALITY_COLUMNS],
  };

  for (const s of sorted) {
    const cc = [...APTITUDE_IDS, 'riasec', 'pps'];
    const last = s.attempts
      .filter((a) => cc.includes(a.instrument) && a.submittedAt)
      .map((a) => a.submittedAt!)
      .sort((a, b) => b.getTime() - a.getTime())[0];
    sheets.master.push([
      s.rollNo,
      s.name,
      s.gender,
      s.age,
      s.className,
      s.stream,
      room.school,
      last ? indiaDate(last) : null,
      statusOf(room, s.attempts, APTITUDE_IDS),
      statusOf(room, s.attempts, ['riasec']),
      statusOf(room, s.attempts, ['pps']),
      seconds(s.attempts, 'riasec'),
      seconds(s.attempts, 'pps'),
    ]);

    const apt = submittedAnswers(s.attempts, APTITUDE_IDS);
    sheets.aptitude.push([s.rollNo, ...APTITUDE_COLUMNS.slice(1).map((c) => apt[c.slice(1)] ?? null)]);

    const interest = submittedAnswers(s.attempts, ['riasec']);
    sheets.interest.push([s.rollNo, ...INTEREST_COLUMNS.slice(1).map((c) => (interest[c.slice(1)] !== undefined ? Number(interest[c.slice(1)]) : null))]);

    const personality = submittedAnswers(s.attempts, ['pps']);
    sheets.personality.push([s.rollNo, ...PERSONALITY_COLUMNS.slice(1).map((c) => personality[c.slice(1)] ?? null)]);
  }
  return sheets;
}

/** Spreadsheet column letters: 1 -> A, 27 -> AA. */
function col(n: number): string {
  let s = '';
  for (; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
}

type RangeValidations = { add(range: string, validation: ExcelJS.DataValidation): void };

// ----------------------------------------------------------------------------- styling (copied from the template)

const argb = (hex: string) => ({ argb: `FF${hex}` });
const fill = (hex: string): ExcelJS.Fill => ({ type: 'pattern', pattern: 'solid', fgColor: argb(hex) });
const thin = { style: 'thin' as const, color: argb('CBD5E1') };
const BORDER: Partial<ExcelJS.Borders> = { top: thin, left: thin, bottom: thin, right: thin };
const NAVY = '1E3A5F';
const INK = '1F2937';

/** Header colour of each column (1-based), per sheet, as in the template. */
const HEADER_FILL: Record<string, (column: number) => string> = {
  Student_Master: () => NAVY,
  // By section: Perceptual (Q1–Q17), Numerical (Q18–Q29), Verbal (Q30–Q41), Spatial (Q42–Q53), Abstract (Q54–Q71).
  Aptitude_Raw: (c) => (c === 1 ? NAVY : c <= 18 ? '2B5B6C' : c <= 30 ? '2E5D4B' : c <= 42 ? '3D4A7A' : c <= 54 ? '6B4F3B' : '5B3F66'),
  // By RIASEC type, ten items each: R, I, A, S, E, C.
  Interest_Raw: (c) => (c === 1 ? NAVY : ['2B5B6C', '2E5D4B', '7A3E48', '6B5B2E', '5B3F66', '3D4A7A'][Math.floor((c - 2) / 10)]),
  // Alternating, so neighbouring pairs are easy to tell apart.
  Personality_Raw: (c) => (c % 2 === 0 ? '334E68' : NAVY),
};

/** Student_Master column widths from the template; the two time columns get the status width. */
const MASTER_WIDTHS = [21, 32, 10, 8, 12, 14, 23, 13, 15, 15, 17, 17, 19];
/** Student_Master columns that are left-aligned (name, school). */
const MASTER_LEFT = new Set([2, 7]);
/** Student_Master status columns (Aptitude/Interest/Personality_Status). */
const MASTER_STATUS = new Set([9, 10, 11]);

function styleSheet(ws: ExcelJS.Worksheet, name: string, columns: number) {
  const master = name === 'Student_Master';
  ws.properties.defaultRowHeight = master ? 22 : 20;
  for (let c = 1; c <= columns; c++) ws.getColumn(c).width = master ? MASTER_WIDTHS[c - 1] : c === 1 ? 21 : 5.5;

  ws.eachRow({ includeEmpty: true }, (row, r) => {
    row.height = r === 1 ? (master ? 26 : 24) : master ? 22 : 20;
    for (let c = 1; c <= columns; c++) {
      const cell = row.getCell(c);
      cell.border = BORDER;
      if (r === 1) {
        cell.font = { name: 'Calibri', size: 10, bold: true, color: argb('FFFFFF') };
        cell.fill = fill(HEADER_FILL[name](c));
        cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: master };
        continue;
      }
      if (c === 1) {
        cell.font = { name: 'Consolas', size: 10, bold: true, color: argb('9A3412') };
        cell.fill = fill('FEF3C7');
        cell.alignment = { horizontal: 'center', vertical: 'middle' };
        continue;
      }
      const zebra = r % 2 === 0 ? 'F7F9FC' : 'FFFFFF';
      if (master && MASTER_STATUS.has(c)) {
        const done = cell.value === 'Completed';
        cell.font = { name: 'Calibri', size: 10, bold: true, color: argb(done ? '137333' : '9A3412') };
        cell.fill = fill(done ? 'E6F4EA' : 'FFF4E5');
      } else {
        // Aptitude answers are bold in the template.
        cell.font = { name: 'Calibri', size: 10, bold: name === 'Aptitude_Raw' && cell.value != null, color: argb(INK) };
        cell.fill = fill(zebra);
      }
      cell.alignment = { horizontal: master && MASTER_LEFT.has(c) ? 'left' : 'center', vertical: 'middle' };
      if (name === 'Interest_Raw') cell.numFmt = '0';
    }
  });
}

/** The .xlsx file, styled like the template. Blank answers are left as truly empty cells (never 0, NA or "-"). */
export async function exportWorkbook(sheets: ExportSheets): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Career Clarity Plus';
  const last = sheets.master.length; // header + one row per student

  const add = (name: string, rows: Cell[][], validations: [number, number, ExcelJS.DataValidation][] = []) => {
    const ws = wb.addWorksheet(name, { views: [{ state: 'frozen', xSplit: 1, ySplit: 1 }] });
    for (const row of rows) ws.addRow(row.map((v) => (v === null ? undefined : v)));
    styleSheet(ws, name, rows[0].length);
    if (last > 1) {
      const dv = (ws as unknown as { dataValidations: RangeValidations }).dataValidations;
      for (const [from, to, v] of validations) dv.add(`${col(from)}2:${col(to)}${last}`, v);
    }
    return ws;
  };
  const list = (values: string): ExcelJS.DataValidation => ({ type: 'list', allowBlank: true, formulae: [`"${values}"`] });

  add('Student_Master', sheets.master);

  // Same ranges as the template: Q1–Q16 S/D, Q17 and Q30–Q71 A–D, Q18–Q29 A–E.
  add('Aptitude_Raw', sheets.aptitude, [
    [2, 17, list('S,D')],
    [18, 18, list('A,B,C,D')],
    [19, 30, list('A,B,C,D,E')],
    [31, 72, list('A,B,C,D')],
  ]);
  add('Interest_Raw', sheets.interest, [[2, 61, { type: 'whole', operator: 'between', allowBlank: true, formulae: [0, 4] }]]);
  add('Personality_Raw', sheets.personality, [[2, 106, list('A,B')]]);

  return Buffer.from(await wb.xlsx.writeBuffer());
}
