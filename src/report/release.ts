import type { Report } from './build';

/** Students see their report only when the room allows it and nothing needs a counsellor's review first. */
export function studentMaySeeReport(room: { showResultsToStudents: boolean }, report: Report): boolean {
  return room.showResultsToStudents && report.sections.length > 0 && !report.counsellor.release.startsWith('HOLD');
}
