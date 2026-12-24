import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getAttempts, requireParticipant } from '@/server/auth/student';
import { loadReport } from '@/server/report';
import { studentMaySeeReport } from '@/report/release';
import { REPORTS_ENABLED } from '@/report/enabled';
import { ReportOverview } from '@/components/report-overview';
import { ButtonLink, Logo } from '@/components/ui';

export const metadata: Metadata = { title: 'Your results' };

export default async function StudentReportPage() {
  if (!REPORTS_ENABLED) redirect('/test');
  const participant = await requireParticipant();
  // Counsellors decide per room whether students see results themselves.
  if (!participant.room.showResultsToStudents) redirect('/test');
  const report = await loadReport(participant, await getAttempts(participant.id));
  const allowed = studentMaySeeReport(participant.room, report);

  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Logo compact href="/test" />
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-8">
        <ButtonLink href="/test" variant="ghost" size="sm" className="mb-4 -ml-3">
          <ArrowLeft className="size-4" aria-hidden /> Back to tests
        </ButtonLink>
        <h1 className="text-2xl font-semibold tracking-tight">{participant.name}’s results</h1>
        <p className="mt-1 mb-8 text-muted">
          {participant.room.name} · Roll no. {participant.rollNo}. These results are a starting point for a conversation with your counsellor,
          not a final verdict.
        </p>
        {allowed ? (
          <ReportOverview report={report} audience="student" pdfHref="/test/report.pdf" />
        ) : (
          <p className="rounded-lg border border-dashed border-line-strong p-8 text-center text-sm text-muted">
            {report.sections.length === 0
              ? 'Finish a test to see your results here.'
              : 'Your counsellor will go through your report with you before it is shared.'}
          </p>
        )}
      </main>
    </div>
  );
}
