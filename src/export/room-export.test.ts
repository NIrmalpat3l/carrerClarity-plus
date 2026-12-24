import { describe, expect, it } from 'vitest';
import ExcelJS from 'exceljs';
import { APTITUDE_IDS } from '@/instruments/catalog';
import { aptitudeContent, getPublicItems, ppsContent, riasecContent } from '@/instruments/content';
import { APTITUDE_COLUMNS, INTEREST_COLUMNS, MASTER_COLUMNS, PERSONALITY_COLUMNS, buildExportSheets, exportWorkbook, type ExportAttempt, type ExportStudent } from './room-export';

const t0 = new Date('2026-12-22T04:00:00Z');
const at = (minutes: number) => new Date(t0.getTime() + minutes * 60_000);
const submitted = (instrument: string, answers: Record<string, string>, minutes = 10): ExportAttempt => ({
  instrument,
  status: 'SUBMITTED',
  answers,
  startedAt: t0,
  submittedAt: at(minutes),
});

// The spec's pre-pilot QA entry: aptitude from the answer key, Realistic rated 4 and the rest 0,
// and the Achievement statement picked wherever it appears (else the other statement: booklet B).
const key: Record<string, string> = Object.fromEntries(aptitudeContent.items.map((i) => [String(i.id), i.answer]));

const riasec = Object.fromEntries(riasecContent.items.map((i) => [String(i.id), i.scale === 'R' ? '4' : '0']));
const pps = Object.fromEntries(ppsContent.items.map((i) => [String(i.id), i.options.find((o) => o.scale === 'ACH')?.key ?? 'B']));

const room = { school: 'Sample School', instruments: [...APTITUDE_IDS, 'riasec', 'pps'] };
const qa: ExportStudent = {
  rollNo: 'QA_TEST_01',
  name: 'QA Entry',
  gender: 'Male',
  age: 16,
  className: '11',
  stream: 'Science',
  attempts: [
    ...APTITUDE_IDS.map((id) => submitted(id, Object.fromEntries(getPublicItems(id).map((i) => [String(i.id), key[String(i.id)]])))),
    submitted('riasec', riasec, 9),
    submitted('pps', pps, 14.5),
  ],
};
const partial: ExportStudent = {
  rollNo: '2',
  name: 'Partial',
  gender: 'Female',
  age: 15,
  className: '10',
  stream: 'General',
  attempts: [submitted('apt_perceptual', { '1': 'S', '2': 'D' }), { ...submitted('apt_numerical', { '18': 'C' }), status: 'IN_PROGRESS', submittedAt: null }],
};

describe('room export', () => {
  const sheets = buildExportSheets(room, [qa, partial]);

  it('uses the exact headers of the template', () => {
    expect(sheets.master[0]).toEqual([...MASTER_COLUMNS]);
    expect(sheets.aptitude[0]).toHaveLength(72);
    expect(sheets.aptitude[0].at(-1)).toBe('Q71');
    expect(sheets.interest[0]).toHaveLength(61);
    expect(sheets.personality[0]).toHaveLength(106);
    expect(sheets.personality[0].at(-1)).toBe('P105');
  });

  it('keeps the same Student_ID order on every sheet', () => {
    for (const rows of [sheets.master, sheets.aptitude, sheets.interest, sheets.personality]) expect(rows.slice(1).map((r) => r[0])).toEqual(['2', 'QA_TEST_01']);
  });

  it('QA entry: 71 answered and matching the key, R = 40, ACH = 14 with P1–P14 = A', () => {
    const [apt, interest, personality] = [sheets.aptitude[2], sheets.interest[2], sheets.personality[2]];
    expect(apt.slice(1).filter((v) => v !== null)).toHaveLength(71);
    expect(apt.slice(1)).toEqual(APTITUDE_COLUMNS.slice(1).map((c) => key[c.slice(1)]));
    expect(interest.slice(1, 11)).toEqual(Array(10).fill(4));
    expect(interest.slice(11)).toEqual(Array(50).fill(0));
    expect(personality.slice(1, 15)).toEqual(Array(14).fill('A'));
    expect(personality.slice(15)).toEqual(Array(91).fill('B'));
  });

  it('fills Student_Master, with statuses and seconds spent', () => {
    expect(sheets.master[2]).toEqual(['QA_TEST_01', 'QA Entry', 'Male', 16, '11', 'Science', 'Sample School', '2026-12-22', 'Completed', 'Completed', 'Completed', 540, 870]);
    expect(sheets.master[1].slice(8)).toEqual(['In Progress', 'Not Started', 'Not Started', null, null]);
  });

  it('leaves unanswered and unsubmitted answers blank', () => {
    const row = sheets.aptitude[1];
    expect(row.slice(1, 4)).toEqual(['S', 'D', null]);
    expect(row[18]).toBeNull(); // Q18 is only in an unsubmitted attempt
    expect(sheets.interest[1].slice(1).every((v) => v === null)).toBe(true);
  });

  it('writes a workbook Excel reads back the same, with truly blank cells', async () => {
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load((await exportWorkbook(sheets)) as unknown as ArrayBuffer);
    expect(wb.worksheets.map((w) => w.name)).toEqual(['Student_Master', 'Aptitude_Raw', 'Interest_Raw', 'Personality_Raw']);
    const apt = wb.getWorksheet('Aptitude_Raw')!;
    expect(apt.getRow(1).getCell(72).value).toBe('Q71');
    expect(apt.getRow(2).getCell(4).value).toBeNull();
    expect(apt.getRow(3).getCell(2).value).toBe('S');
    expect(wb.getWorksheet('Interest_Raw')!.getRow(3).getCell(2).value).toBe(4);
    expect(wb.getWorksheet('Student_Master')!.rowCount).toBe(3);
    expect(INTEREST_COLUMNS[1]).toBe('Q1');
    expect(PERSONALITY_COLUMNS[105]).toBe('P105');
  });
});
