'use client';

import { useActionState } from 'react';
import { SubmitButton } from '@/components/client';
import { Alert, Field, Input } from '@/components/ui';
import { acceptInviteAction } from './actions';

export function AcceptForm({ token }: { token: string }) {
  const [state, action] = useActionState(acceptInviteAction, null);
  const err = state?.fieldErrors ?? {};
  const v = state?.values ?? {};
  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="token" value={token} />
      {state?.error && <Alert>{state.error}</Alert>}
      <Field label="Your name" error={err.name}>
        <Input name="name" defaultValue={v.name} required autoComplete="name" aria-invalid={!!err.name} />
      </Field>
      <Field label="Password" error={err.password} hint="At least 10 characters">
        <Input name="password" type="password" required autoComplete="new-password" aria-invalid={!!err.password} />
      </Field>
      <Field label="Confirm password" error={err.confirm}>
        <Input name="confirm" type="password" required autoComplete="new-password" aria-invalid={!!err.confirm} />
      </Field>
      <SubmitButton size="lg" className="w-full" pendingText="Creating account…">
        Create account
      </SubmitButton>
    </form>
  );
}
