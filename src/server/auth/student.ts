import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { db } from '../db';
import { STUDENT_COOKIE, STUDENT_SESSION_DAYS, cookieOptions } from './cookies';
import { hashToken, newToken } from './tokens';

/**
 * Gives a participant a fresh device session. Rotating the hash signs out any
 * other device that was using this participant. Server Action / Route Handler only.
 */
export async function startStudentSession(participantId: string): Promise<void> {
  const token = newToken();
  await db.participant.update({
    where: { id: participantId },
    data: { sessionHash: hashToken(token), lastSeenAt: new Date() },
  });
  (await cookies()).set(STUDENT_COOKIE, token, cookieOptions(STUDENT_SESSION_DAYS));
}

export async function endStudentSession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(STUDENT_COOKIE)?.value;
  if (token) await db.participant.updateMany({ where: { sessionHash: hashToken(token) }, data: { sessionHash: null } });
  jar.delete(STUDENT_COOKIE);
}

/**
 * The participant for this device, with their room. Cached per request.
 * Attempts are deliberately NOT included: a Server Action and the page it
 * redirects to share this cache, so attempts would be stale right after
 * starting or submitting a test. Query them with getAttempts() instead.
 */
export const getCurrentParticipant = cache(async () => {
  const token = (await cookies()).get(STUDENT_COOKIE)?.value;
  if (!token) return null;
  return db.participant.findUnique({
    where: { sessionHash: hashToken(token) },
    include: { room: true },
  });
});

/** Fresh (uncached) attempts for a participant. */
export function getAttempts(participantId: string) {
  return db.attempt.findMany({ where: { participantId } });
}

export async function requireParticipant() {
  const participant = await getCurrentParticipant();
  if (!participant) redirect('/join');
  return participant;
}
