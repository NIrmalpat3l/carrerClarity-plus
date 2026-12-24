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

/** The .xlsx file. Blank answers are left as truly empty cells (never 0, NA or "-"). */
export async function exportWorkbook(sheets: ExportSheets): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'Career Clarity Plus';
  const last = sheets.master.length; // header + one row per student

  const add = (name: string, rows: Cell[][], validations: [number, number, ExcelJS.DataValidation][] = []) => {
    const ws = wb.addWorksheet(name, { views: [{ state: 'frozen', xSplit: 1, ySplit: 1 }] });
    for (const row of rows) ws.addRow(row.map((v) => (v === null ? undefined : v)));
    ws.getRow(1).font = { bold: true };
    ws.getColumn(1).width = 16;
    if (last > 1) {
      const dv = (ws as unknown as { dataValidations: RangeValidations }).dataValidations;
      for (const [from, to, v] of validations) dv.add(`${col(from)}2:${col(to)}${last}`, v);
    }
    return ws;
  };
  const list = (values: string): ExcelJS.DataValidation => ({ type: 'list', allowBlank: true, formulae: [`"${values}"`] });

  const master = add('Student_Master', sheets.master);
  MASTER_COLUMNS.forEach((_, i) => (master.getColumn(i + 1).width = i === 1 ? 28 : 16));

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
