'use client';

import { useActionState } from 'react';
import { SubmitButton } from '@/components/client';
import { Alert, Field, Input } from '@/components/ui';
import { joinRoomAction } from './actions';

export function JoinForm({ code }: { code: string }) {
  const [state, action] = useActionState(joinRoomAction, null);
  const err = state?.fieldErrors ?? {};
  const v = state?.values ?? {};
  return (
    <form action={action} className="space-y-5" noValidate>
      {state?.error && <Alert>{state.error}</Alert>}
      <Field label="Room code" error={err.code}>
        <Input
          name="code"
          defaultValue={v.code ?? code}
          required
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          aria-invalid={!!err.code}
          className="font-mono uppercase tracking-[0.2em]"
        />
      </Field>
      <Field label="Full name" error={err.name}>
        <Input name="name" defaultValue={v.name} required autoComplete="name" aria-invalid={!!err.name} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Roll number" error={err.rollNo} hint="Use the same one if you rejoin">
          <Input name="rollNo" defaultValue={v.rollNo} required autoComplete="off" aria-invalid={!!err.rollNo} />
        </Field>
        <Field label="Class (optional)" error={err.className}>
          <Input name="className" defaultValue={v.className} placeholder="e.g. 10-A" autoComplete="off" />
        </Field>
      </div>
      <SubmitButton size="lg" className="w-full" pendingText="Joining…">
        Join room
      </SubmitButton>
    </form>
  );
}
