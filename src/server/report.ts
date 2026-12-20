import 'server-only';
import type { Attempt, Participant } from '@/generated/prisma/client';
import { db } from './db';
import { isInstrumentId } from '@/instruments/catalog';
import { scoreAttempt } from '@/instruments/scoring';
import type { Answers } from '@/instruments/types';
import { buildReport, type Report, type ReportInput } from '@/report/build';
import { finalizeIfExpired } from './attempts';

/**
 * Builds the combined report from a student's submitted attempts.
 * Answers are rescored with the current keys rather than read from the stored
 * result, so a change to the scoring rules reaches every report.
 */
export async function loadReport(participant: Participant, attempts: Attempt[]): Promise<Report> {
  const finished = (await Promise.all(attempts.map(finalizeIfExpired))).filter((a) => a.status === 'SUBMITTED' && isInstrumentId(a.instrument));

  const room = await db.room.findUnique({ where: { id: participant.roomId }, select: { name: true, counsellor: { select: { name: true } } } });
  const input: ReportInput = {
    student: {
      name: participant.name,
      age: participant.age,
      gender: participant.gender,
      className: participant.className,
      testedOn: testedOn(finished.map((a) => a.submittedAt)),
      rollNo: participant.rollNo,
      centre: room?.name,
      counsellor: room?.counsellor.name,
      reportId: `CC-${participant.id.slice(-8).toUpperCase()}`,
      reportDate: indiaDate(new Date()),
    },
    aptitude: {},
    interest: null,
    personality: null,
  };

  for (const attempt of finished) {
    if (!isInstrumentId(attempt.instrument)) continue;
    const { result } = scoreAttempt(attempt.instrument, (attempt.answers ?? {}) as Answers);
    if (result.kind === 'aptitude') input.aptitude[result.subtest] = result.correct;
    if (result.kind === 'interest') input.interest = Object.fromEntries(result.factors.map((f) => [f.symbol, f.score]));
    if (result.kind === 'riasec') input.riasec = Object.fromEntries(result.scales.map((x) => [x.symbol, x.score]));
    if (result.kind === 'pps') input.pps = Object.fromEntries(result.scales.map((x) => [x.symbol, x.score]));
    if (result.kind === 'personality') {
      input.personality = {
        scores: Object.fromEntries(result.scales.map((s) => [s.symbol, s.score])),
        consistency: result.consistency.matched,
      };
    }
  }
  return buildReport(input);
}

/** Date of the latest submission, as YYYY-MM-DD in India time. */
function testedOn(dates: (Date | null)[]): string | null {
  const last = dates.filter((d): d is Date => !!d).sort((a, b) => b.getTime() - a.getTime())[0];
  return last ? indiaDate(last) : null;
}

const indiaDate = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
