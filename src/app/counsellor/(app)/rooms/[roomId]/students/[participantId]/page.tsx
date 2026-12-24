import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { CATALOG, isInstrumentId } from '@/instruments/catalog';
import { db } from '@/server/db';
import { requireCounsellor } from '@/server/auth/counsellor';
import { getOwnedRoom } from '@/server/rooms';
import { finalizeIfExpired } from '@/server/attempts';
import { ReportOverview } from '@/components/report-overview';
import { loadReport } from '@/server/report';
import { REPORTS_ENABLED } from '@/report/enabled';
import { Badge, ButtonLink, Card } from '@/components/ui';
import { ConfirmSubmit } from '@/components/client';
import { removeParticipantAction, resetAttemptAction, signOutParticipantAction } from '../../../actions';

export const metadata: Metadata = { title: 'Student' };

export default async function StudentReport({ params }: { params: Promise<{ roomId: string; participantId: string }> }) {
  const { roomId, participantId } = await params;
  const user = await requireCounsellor();
  const room = await getOwnedRoom(user, roomId);
  if (!room) notFound();
  const participant = await db.participant.findFirst({ where: { id: participantId, roomId }, include: { attempts: true } });
  if (!participant) notFound();

  const attempts = await Promise.all(participant.attempts.map(finalizeIfExpired));
  const instruments = room.instruments.filter(isInstrumentId);
  const report = REPORTS_ENABLED ? await loadReport(participant, attempts) : null;
  const details = [participant.age ? `${participant.age} years` : null, participant.gender, participant.className ? `Class ${participant.className}` : null]
    .filter(Boolean)
    .join(' · ');

  return (
    <>
      <div className="no-print mb-4 flex items-center justify-between">
        <ButtonLink href={`/counsellor/rooms/${room.id}`} variant="ghost" size="sm" className="-ml-3">
          <ArrowLeft className="size-4" aria-hidden /> {room.name}
        </ButtonLink>
      </div>

      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-ink">{report ? 'Career Clarity report' : 'Student'}</p>
        <h1 className="mt-1.5 text-3xl font-semibold tracking-tight">{participant.name}</h1>
        <p className="mt-1 text-muted">
          Roll no. {participant.rollNo}
          {details ? ` · ${details}` : ''} · {room.name}
        </p>
      </div>

      <Card className="no-print mb-6 p-5">
        <p className="mb-3 text-sm font-semibold">Tests</p>
        <ul className="divide-y divide-line">
          {instruments.map((id) => {
            const a = attempts.find((x) => x.instrument === id);
            return (
              <li key={id} className="flex flex-wrap items-center gap-3 py-2.5 text-sm">
                <span className="min-w-40 flex-1 font-medium">{CATALOG[id].title}</span>
                {a?.status === 'SUBMITTED' ? (
                  <Badge tone="success">Submitted {a.submittedAt?.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</Badge>
                ) : a ? (
                  <Badge tone="warn">In progress</Badge>
                ) : (
                  <Badge>Not started</Badge>
                )}
                {a && (
                  <form action={resetAttemptAction}>
                    <input type="hidden" name="roomId" value={room.id} />
                    <input type="hidden" name="participantId" value={participant.id} />
                    <input type="hidden" name="attemptId" value={a.id} />
                    <ConfirmSubmit variant="ghost" message={`Let ${participant.name} take ${CATALOG[id].title} again? Their current answers for it will be deleted.`}>
                      <RotateCcw className="size-3.5" aria-hidden /> Allow retake
                    </ConfirmSubmit>
                  </form>
                )}
              </li>
            );
          })}
        </ul>
      </Card>

      {report && <ReportOverview report={report} audience="counsellor" pdfHref={`/counsellor/rooms/${room.id}/students/${participant.id}/report.pdf`} />}

      <section className="no-print mt-12 flex flex-wrap gap-3 border-t border-line pt-6">
        <form action={signOutParticipantAction}>
          <input type="hidden" name="roomId" value={room.id} />
          <input type="hidden" name="participantId" value={participant.id} />
          <ConfirmSubmit variant="secondary" message={`Sign ${participant.name} out on every device? They can rejoin with their name and roll number.`}>
            Sign out of all devices
          </ConfirmSubmit>
        </form>
        <form action={removeParticipantAction}>
          <input type="hidden" name="roomId" value={room.id} />
          <input type="hidden" name="participantId" value={participant.id} />
          <ConfirmSubmit message={`Remove ${participant.name} and delete all their results? This cannot be undone.`}>Remove student</ConfirmSubmit>
        </form>
      </section>
    </>
  );
}
