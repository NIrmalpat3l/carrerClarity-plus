import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { CATALOG, isInstrumentId } from '@/instruments/catalog';
import { getPublicItems } from '@/instruments/content';
import { shuffleItems } from '@/instruments/shuffle';
import { db } from '@/server/db';
import { requireParticipant } from '@/server/auth/student';
import { finalizeIfExpired, sanitizeAnswers } from '@/server/attempts';
import { Runner } from './runner';

export const metadata: Metadata = { title: 'Test in progress' };

export default async function TestPage({ params }: { params: Promise<{ instrument: string }> }) {
  const { instrument } = await params;
  if (!isInstrumentId(instrument)) notFound();

  const participant = await requireParticipant();
  const found = await db.attempt.findUnique({ where: { participantId_instrument: { participantId: participant.id, instrument } } });
  if (!found) redirect('/test'); // Tests are started from the room page, never by visiting a URL.
  const attempt = await finalizeIfExpired(found);
  if (attempt.status === 'SUBMITTED') redirect('/test');

  const meta = CATALOG[instrument];
  return (
    <Runner
      attemptId={attempt.id}
      family={meta.family}
      title={meta.title}
      instructions={meta.instructions}
      items={shuffleItems(instrument, getPublicItems(instrument), attempt.id)}
      initialAnswers={sanitizeAnswers(instrument, attempt.answers)}
      deadline={attempt.deadlineAt?.toISOString() ?? null}
    />
  );
}
