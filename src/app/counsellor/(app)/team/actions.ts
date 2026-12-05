'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/server/db';
import { requireAdmin } from '@/server/auth/counsellor';
import { hashToken, newToken } from '@/server/auth/tokens';
import { baseUrl } from '@/server/base-url';
import { fieldErrors, inviteSchema, type FormState } from '@/lib/validation';

const INVITE_DAYS = 7;

export type InviteState = (FormState & { link?: string }) | null;

export async function createInviteAction(_prev: InviteState, form: FormData): Promise<InviteState> {
  const admin = await requireAdmin();
  const parsed = inviteSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return fieldErrors(parsed.error, form);
  const { email, role } = parsed.data;

  if (await db.user.findUnique({ where: { email } })) return { fieldErrors: { email: ['This person already has an account.'] }, values: { email, role } };

  const token = newToken();
  await db.invite.create({
    data: { email, role, tokenHash: hashToken(token), invitedById: admin.id, expiresAt: new Date(Date.now() + INVITE_DAYS * 86_400_000) },
  });
  revalidatePath('/counsellor/team');
  // Only the hash is stored, so this is the one time the link can be shown.
  const base = await baseUrl();
  return { ok: `Invite created for ${email}. Send them this link — it works once and expires in ${INVITE_DAYS} days.`, link: `${base}/invite/${token}` };
}

export async function revokeInviteAction(form: FormData): Promise<void> {
  await requireAdmin();
  await db.invite.deleteMany({ where: { id: String(form.get('inviteId')), acceptedAt: null } });
  revalidatePath('/counsellor/team');
}

export async function setUserActiveAction(form: FormData): Promise<void> {
  const admin = await requireAdmin();
  const userId = String(form.get('userId'));
  if (userId === admin.id) return; // Admins can't lock themselves out.
  const active = form.get('active') === 'true';
  await db.$transaction([
    db.user.update({ where: { id: userId }, data: { active } }),
    ...(active ? [] : [db.session.deleteMany({ where: { userId } })]),
  ]);
  revalidatePath('/counsellor/team');
}
