import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getAttempts, requireParticipant } from '@/server/auth/student';
import { finalizeIfExpired } from '@/server/attempts';
import { Report } from '@/components/report';
import { ButtonLink, Logo } from '@/components/ui';
import { PrintButton } from '@/components/client';

export const metadata: Metadata = { title: 'Your results' };

export default async function StudentReportPage() {
  const participant = await requireParticipant();
  // Counsellors decide per room whether students see results themselves.
  if (!participant.room.showResultsToStudents) redirect('/test');

  return (
    <div className="min-h-dvh">
      <header className="no-print border-b border-line bg-surface">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Logo compact href="/test" />
          <PrintButton />
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-8">
        <ButtonLink href="/test" variant="ghost" size="sm" className="no-print mb-4 -ml-3">
          <ArrowLeft className="size-4" aria-hidden /> Back to tests
        </ButtonLink>
        <h1 className="text-2xl font-semibold tracking-tight">{participant.name}’s results</h1>
        <p className="mt-1 mb-8 text-muted">
          {participant.room.name} · Roll no. {participant.rollNo}. These results are a starting point for a conversation with your counsellor,
          not a final verdict.
        </p>
        <Report attempts={await Promise.all((await getAttempts(participant.id)).map(finalizeIfExpired))} audience="student" />
      </main>
    </div>
  );
}
