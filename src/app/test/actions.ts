'use server';

import { redirect } from 'next/navigation';
import { isInstrumentId } from '@/instruments/catalog';
import { endStudentSession, requireParticipant } from '@/server/auth/student';
import { AttemptError, hasFinishedRoom, startOrResumeAttempt, submitAttempt } from '@/server/attempts';

export async function startTestAction(form: FormData): Promise<void> {
  const participant = await requireParticipant();
  const instrument = String(form.get('instrument'));
  if (!isInstrumentId(instrument)) redirect('/test');
  try {
    await startOrResumeAttempt(participant.id, participant.room, instrument);
  } catch (e) {
    if (e instanceof AttemptError) redirect(`/test?error=${encodeURIComponent(e.message)}`);
    throw e;
  }
  redirect(`/test/${instrument}`);
}

/**
 * Submits a test. Returns an error (e.g. unanswered questions on a mandatory test) instead
 * of redirecting. After the last test in the room the student is signed out, so the next
 * student on a shared lab computer starts clean.
 */
export async function submitTestAction(attemptId: string, answers: Record<string, string>): Promise<{ error: string }> {
  const participant = await requireParticipant();
  try {
    await submitAttempt(participant.id, attemptId, answers);
  } catch (e) {
    if (e instanceof AttemptError) return { error: e.message };
    throw e;
  }
  if (await hasFinishedRoom(participant.id, participant.room)) {
    await endStudentSession();
    redirect('/done');
  }
  redirect('/test?submitted=1');
}
