import type { Metadata } from 'next';
import { CheckCircle2, Clock, ListChecks, LogOut, Timer } from 'lucide-react';
import { CATALOG, isInstrumentId } from '@/instruments/catalog';
import { getAttempts, requireParticipant } from '@/server/auth/student';
import { finalizeIfExpired, isRoomAcceptingWork } from '@/server/attempts';
import { Alert, Badge, ButtonLink, Card, Logo, Meter } from '@/components/ui';
import { SubmitButton } from '@/components/client';
import { leaveRoomAction } from '../join/actions';
import { startTestAction } from './actions';

export const metadata: Metadata = { title: 'Your tests' };

export default async function StudentHome({ searchParams }: { searchParams: Promise<{ submitted?: string; error?: string }> }) {
  const { submitted, error } = await searchParams;
  const participant = await requireParticipant();
  const { room } = participant;
  const attempts = await Promise.all((await getAttempts(participant.id)).map(finalizeIfExpired));
  const byInstrument = new Map(attempts.map((a) => [a.instrument, a]));
  const instruments = room.instruments.filter(isInstrumentId);
  const done = instruments.filter((id) => byInstrument.get(id)?.status === 'SUBMITTED').length;
  const open = isRoomAcceptingWork(room);

  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <Logo compact href="/test" />
          <form action={leaveRoomAction}>
            <SubmitButton variant="ghost" size="sm">
              <LogOut className="size-4" aria-hidden /> Leave
            </SubmitButton>
          </form>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-8 sm:py-12">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-ink">{room.name}</p>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">Hi {participant.name.split(' ')[0]}.</h1>
        <p className="mt-1 text-muted">
          Roll no. {participant.rollNo}
          {participant.className ? ` · ${participant.className}` : ''}
        </p>

        <div className="mt-6 space-y-3">
          {submitted && <Alert tone="success">Test submitted. Your answers are saved with your counsellor.</Alert>}
          {error && <Alert>{error}</Alert>}
          {!open && <Alert tone="warn">This room is closed for new tests. You can still finish a test you’ve already started.</Alert>}
        </div>

        <Card className="mt-6 p-5">
          <div className="mb-2.5 flex items-center justify-between text-sm">
            <span className="font-medium">Your progress</span>
            <span className="text-muted">
              {done} of {instruments.length} complete
            </span>
          </div>
          <Meter value={done} max={instruments.length} tone="accent" label="Tests completed" />
          {done === instruments.length && instruments.length > 0 && (
            <p className="mt-4 text-sm text-success">
              <CheckCircle2 className="mr-1 inline size-4 align-[-3px]" aria-hidden />
              All done. Thank you! Your counsellor will go through your results with you.
            </p>
          )}
        </Card>

        <ol className="mt-6 space-y-3">
          {instruments.map((id, index) => {
            const meta = CATALOG[id];
            const attempt = byInstrument.get(id);
            const status = attempt?.status ?? 'NEW';
            return (
              <li key={id}>
                <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-subtle text-sm font-semibold text-ink-soft">
                    {status === 'SUBMITTED' ? <CheckCircle2 className="size-5 text-success" aria-label="Completed" /> : index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold">{meta.title}</h2>
                      {status === 'IN_PROGRESS' && <Badge tone="warn">In progress</Badge>}
                      {status === 'SUBMITTED' && <Badge tone="success">Submitted</Badge>}
                    </div>
                    <p className="mt-1 text-sm text-muted">{meta.summary}</p>
                    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                      <span className="inline-flex items-center gap-1">
                        <ListChecks className="size-3.5" aria-hidden /> {meta.itemCount} questions
                      </span>
                      {meta.timeLimitMinutes ? (
                        <span className="inline-flex items-center gap-1 font-medium text-warn">
                          <Timer className="size-3.5" aria-hidden /> {meta.timeLimitMinutes} min time limit
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="size-3.5" aria-hidden /> About {meta.typicalMinutes} min, untimed
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="shrink-0">
                    {status === 'IN_PROGRESS' && <ButtonLink href={`/test/${id}`}>Resume</ButtonLink>}
                    {status === 'NEW' && open && (
                      <form action={startTestAction}>
                        <input type="hidden" name="instrument" value={id} />
                        <SubmitButton variant={index === 0 || done > 0 ? 'primary' : 'secondary'} pendingText="Starting…">
                          Start
                        </SubmitButton>
                      </form>
                    )}
                  </div>
                </Card>
              </li>
            );
          })}
        </ol>

        {room.showResultsToStudents && done > 0 && (
          <div className="mt-8 text-center">
            <ButtonLink href="/test/report" variant="secondary">
              See your results
            </ButtonLink>
          </div>
        )}
      </main>
    </div>
  );
}
