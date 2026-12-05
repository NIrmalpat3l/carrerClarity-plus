'use server';

import { redirect } from 'next/navigation';
import { db } from '@/server/db';
import { rateLimit } from '@/server/rate-limit';
import { burnPasswordCheck, verifyPassword } from '@/server/auth/password';
import { endCounsellorSession, startCounsellorSession } from '@/server/auth/counsellor';
import { echo, fieldErrors, loginSchema, type FormState } from '@/lib/validation';

export async function loginAction(_prev: FormState, form: FormData): Promise<FormState> {
  if (!(await rateLimit('login', 10, 15 * 60_000))) {
    return { error: 'Too many sign-in attempts. Try again in 15 minutes.' };
  }
  const parsed = loginSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return fieldErrors(parsed.error, form);

  const user = await db.user.findUnique({ where: { email: parsed.data.email } });
  if (!user) {
    await burnPasswordCheck(parsed.data.password);
    return { error: 'Email or password is incorrect.', values: echo(form) };
  }
  if (!(await verifyPassword(parsed.data.password, user.passwordHash)) || !user.active) {
    return { error: 'Email or password is incorrect.', values: echo(form) };
  }

  await startCounsellorSession(user.id);
  redirect('/counsellor');
}

export async function logoutAction(): Promise<void> {
  await endCounsellorSession();
  redirect('/counsellor/login');
}
