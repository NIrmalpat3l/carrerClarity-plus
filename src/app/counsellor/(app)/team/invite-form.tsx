'use client';

import { useActionState } from 'react';
import { CopyButton, SubmitButton } from '@/components/client';
import { Alert, Field, Input, inputClass } from '@/components/ui';
import { createInviteAction } from './actions';

export function InviteForm() {
  const [state, action] = useActionState(createInviteAction, null);
  const err = state?.fieldErrors ?? {};
  const v = state?.values ?? {};
  return (
    <form action={action} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-[1fr_180px_auto] sm:items-start">
        <Field label="Email" error={err.email}>
          <Input name="email" defaultValue={v.email} type="email" required placeholder="counsellor@school.edu" aria-invalid={!!err.email} />
        </Field>
        <Field label="Role">
          <select name="role" className={inputClass} key={v.role} defaultValue={v.role ?? "COUNSELLOR"}>
            <option value="COUNSELLOR">Counsellor</option>
            <option value="ADMIN">Administrator</option>
          </select>
        </Field>
        <div className="sm:pt-[26px]">
          <SubmitButton pendingText="Creating…">Create invite</SubmitButton>
        </div>
      </div>
      {state?.error && <Alert>{state.error}</Alert>}
      {state?.ok && state.link && (
        <Alert tone="success">
          <p>{state.ok}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <code className="min-w-0 flex-1 truncate rounded bg-white px-2 py-1.5 font-mono text-xs text-ink">{state.link}</code>
            <CopyButton value={state.link} label="Copy link" />
          </div>
        </Alert>
      )}
    </form>
  );
}
