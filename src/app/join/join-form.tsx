'use client';

import { useActionState } from 'react';
import { SubmitButton } from '@/components/client';
import { Alert, Field, Input, inputClass } from '@/components/ui';
import { GENDERS } from '@/lib/genders';
import { STREAMS } from '@/lib/streams';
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
        <Field label="Class" error={err.className}>
          <Input name="className" defaultValue={v.className} placeholder="e.g. 10" required autoComplete="off" aria-invalid={!!err.className} />
        </Field>
        <Field label="Age" error={err.age}>
          <Input name="age" type="number" inputMode="numeric" min={8} max={40} defaultValue={v.age} required aria-invalid={!!err.age} />
        </Field>
        <Field label="Gender" error={err.gender}>
          <select name="gender" defaultValue={v.gender ?? ''} required aria-invalid={!!err.gender} className={inputClass}>
            <option value="" disabled>
              Choose
            </option>
            {GENDERS.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </Field>
        <Field label="Stream" error={err.stream} hint="Pick None if you haven't chosen a stream yet.">
          <select name="stream" defaultValue={v.stream ?? ''} required aria-invalid={!!err.stream} className={inputClass}>
            <option value="" disabled>
              Choose
            </option>
            {STREAMS.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </Field>
      </div>
      <SubmitButton size="lg" className="w-full" pendingText="Joining…">
        Join room
      </SubmitButton>
    </form>
  );
}
