'use client';

import { useActionState } from 'react';
import { SubmitButton } from '@/components/client';
import { Alert, Field, Input } from '@/components/ui';
import { loginAction } from './actions';

export function LoginForm() {
  const [state, action] = useActionState(loginAction, null);
  const err = state?.fieldErrors ?? {};
  const v = state?.values ?? {};
  return (
    <form action={action} className="space-y-5" noValidate>
      {state?.error && <Alert>{state.error}</Alert>}
      <Field label="Email" error={err.email}>
        <Input name="email" defaultValue={v.email} type="email" required autoComplete="email" aria-invalid={!!err.email} />
      </Field>
      <Field label="Password" error={err.password}>
        <Input name="password" type="password" required autoComplete="current-password" aria-invalid={!!err.password} />
      </Field>
      <SubmitButton size="lg" className="w-full" pendingText="Signing in…">
        Sign in
      </SubmitButton>
    </form>
  );
}
