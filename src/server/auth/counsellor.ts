import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { db } from '../db';
import { COUNSELLOR_COOKIE, COUNSELLOR_SESSION_DAYS, cookieOptions } from './cookies';
import { hashToken, newToken } from './tokens';

export type CurrentUser = { id: string; email: string; name: string; role: 'ADMIN' | 'COUNSELLOR' };

/** Creates a session and sets the cookie. Call only from a Server Action or Route Handler. */
export async function startCounsellorSession(userId: string): Promise<void> {
  const token = newToken();
  await db.session.create({
    data: {
      id: hashToken(token),
      userId,
      expiresAt: new Date(Date.now() + COUNSELLOR_SESSION_DAYS * 86_400_000),
    },
  });
  (await cookies()).set(COUNSELLOR_COOKIE, token, cookieOptions(COUNSELLOR_SESSION_DAYS));
}

export async function endCounsellorSession(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(COUNSELLOR_COOKIE)?.value;
  if (token) await db.session.deleteMany({ where: { id: hashToken(token) } });
  jar.delete(COUNSELLOR_COOKIE);
}

/** The signed-in counsellor, or null. Cached per request. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const token = (await cookies()).get(COUNSELLOR_COOKIE)?.value;
  if (!token) return null;
  const session = await db.session.findUnique({
    where: { id: hashToken(token) },
    include: { user: { select: { id: true, email: true, name: true, role: true, active: true } } },
  });
  if (!session || session.expiresAt < new Date() || !session.user.active) return null;
  const { active: _active, ...user } = session.user;
  return user;
});

export async function requireCounsellor(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect('/counsellor/login');
  return user;
}

export async function requireAdmin(): Promise<CurrentUser> {
  const user = await requireCounsellor();
  if (user.role !== 'ADMIN') redirect('/counsellor');
  return user;
}
