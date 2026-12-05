'use server';

import { redirect } from 'next/navigation';
import { isInstrumentId } from '@/instruments/catalog';
import { requireParticipant } from '@/server/auth/student';
import { AttemptError, startOrResumeAttempt, submitAttempt } from '@/server/attempts';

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

export async function submitTestAction(attemptId: string, answers: Record<string, string>): Promise<void> {
  const participant = await requireParticipant();
  await submitAttempt(participant.id, attemptId, answers);
  redirect('/test?submitted=1');
}
