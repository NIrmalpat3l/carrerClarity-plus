import 'server-only';
import { db } from './db';
import { hashToken } from './auth/tokens';

/** An invite that exists, hasn't been used and hasn't expired. */
export async function findUsableInvite(token: string) {
  const invite = await db.invite.findUnique({ where: { tokenHash: hashToken(token) } });
  if (!invite || invite.acceptedAt || invite.expiresAt < new Date()) return null;
  return invite;
}
