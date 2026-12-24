import { notFound, redirect } from 'next/navigation';
import { getAttempts, requireParticipant } from '@/server/auth/student';
import { loadReport } from '@/server/report';
import { pdfResponse } from '@/server/report-response';
import { studentMaySeeReport } from '@/report/release';
import { REPORTS_ENABLED } from '@/report/enabled';

export async function GET(request: Request) {
  if (!REPORTS_ENABLED) notFound();
  const participant = await requireParticipant();
  const report = await loadReport(participant, await getAttempts(participant.id));
  // Counsellors decide per room whether students see results, and a held report waits for review.
  if (!studentMaySeeReport(participant.room, report)) redirect('/test');
  return pdfResponse(report, request);
}
