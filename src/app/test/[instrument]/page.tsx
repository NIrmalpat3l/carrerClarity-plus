import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { Timer } from 'lucide-react';
import { CATALOG, MANDATORY, isInstrumentId } from '@/instruments/catalog';
import { aptitudeSection, getPublicItems } from '@/instruments/content';
import { db } from '@/server/db';
import { requireParticipant } from '@/server/auth/student';
import { finalizeIfExpired, sanitizeAnswers } from '@/server/attempts';
import { Card, Logo } from '@/components/ui';
import { SubmitButton } from '@/components/client';
import { startTestAction } from '../actions';
import { Runner } from './runner';

export const metadata: Metadata = { title: 'Test in progress' };

export default async function TestPage({ params }: { params: Promise<{ instrument: string }> }) {
  const { instrument } = await params;
  if (!isInstrumentId(instrument)) notFound();

  const participant = await requireParticipant();
  const meta = CATALOG[instrument];
  const found = await db.attempt.findUnique({ where: { participantId_instrument: { participantId: participant.id, instrument } } });
  if (!found) {
    // A timed section shows its directions and examples first; the timer starts on "Start section".
    // Untimed tests are started from the room page, never by visiting a URL.
    if (meta.section && participant.room.instruments.includes(instrument)) return <Directions instrument={instrument} />;
    redirect('/test');
  }
  const attempt = await finalizeIfExpired(found);
  if (attempt.status === 'SUBMITTED') redirect('/test');

  return (
    <Runner
      attemptId={attempt.id}
      family={meta.family}
      title={meta.title}
      instructions={meta.instructions}
      items={getPublicItems(instrument)}
      initialAnswers={sanitizeAnswers(instrument, attempt.answers)}
      deadline={attempt.deadlineAt?.toISOString() ?? null}
      mandatory={MANDATORY.has(instrument)}
    />
  );
}

function Directions({ instrument }: { instrument: keyof typeof CATALOG }) {
  const meta = CATALOG[instrument];
  const section = aptitudeSection(meta.section!);
  return (
    <div className="flex min-h-dvh flex-col items-center px-5 py-8">
      <Logo compact href="/test" />
      <Card className="mt-8 w-full max-w-2xl p-7 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-ink">
          Aptitude Test · Section {meta.sectionNumber} of 5
        </p>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tight">{section.title}</h1>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-warn">
          <Timer className="size-4" aria-hidden /> {meta.itemCount} questions · {meta.timeLimitMinutes} minutes
        </p>

        <h2 className="mt-6 text-sm font-semibold">Directions</h2>
        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{section.directions}</p>

        {section.examples.map((lines, i) => (
          <div key={i} className="mt-4 rounded-lg border border-line bg-subtle/60 p-4 text-sm">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Example {i + 1}</p>
            {lines.map((line, j) => (
              <p key={j} className={j === lines.length - 1 ? 'mt-2 font-medium text-ink' : 'mt-1 text-ink-soft'}>
                {line}
              </p>
            ))}
          </div>
        ))}

        <ul className="mt-6 space-y-1.5 text-sm text-muted">
          <li>• The timer starts when you press Start section, and keeps running even if you leave the page.</li>
          <li>• When time runs out, the section is submitted automatically. Unanswered questions stay blank.</li>
          <li>• Once a section ends you can’t go back to it.</li>
        </ul>

        <form action={startTestAction} className="mt-7">
          <input type="hidden" name="instrument" value={instrument} />
          <SubmitButton size="lg" className="w-full" pendingText="Starting…">
            Start section
          </SubmitButton>
        </form>
      </Card>
    </div>
  );
}
