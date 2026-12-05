'use server';

import { redirect } from 'next/navigation';
import { db } from '@/server/db';
import { rateLimit } from '@/server/rate-limit';
import { hashPassword } from '@/server/auth/password';
import { findUsableInvite } from '@/server/invites';
import { startCounsellorSession } from '@/server/auth/counsellor';
import { acceptInviteSchema, fieldErrors, type FormState } from '@/lib/validation';

export async function acceptInviteAction(_prev: FormState, form: FormData): Promise<FormState> {
  if (!(await rateLimit('invite', 10, 15 * 60_000))) return { error: 'Too many attempts. Try again later.' };
  const parsed = acceptInviteSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return fieldErrors(parsed.error, form);

  const invite = await findUsableInvite(parsed.data.token);
  if (!invite) return { error: 'This invite link is no longer valid. Ask your administrator for a new one.' };

  const passwordHash = await hashPassword(parsed.data.password);
  let userId: string;
  try {
    userId = await db.$transaction(async (tx) => {
      // Claim the invite first so a double-submit can't create two accounts.
      const claimed = await tx.invite.updateMany({ where: { id: invite.id, acceptedAt: null }, data: { acceptedAt: new Date() } });
      if (claimed.count === 0) throw new Error('used');
      const user = await tx.user.create({ data: { email: invite.email, name: parsed.data.name, role: invite.role, passwordHash } });
      return user.id;
    });
  } catch {
    return { error: 'This invite has already been used, or an account with this email exists. Try signing in.' };
  }

  await startCounsellorSession(userId);
  redirect('/counsellor');
}
