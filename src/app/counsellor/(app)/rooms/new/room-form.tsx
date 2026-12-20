'use client';

import { useActionState, useState } from 'react';
import { Clock, Timer } from 'lucide-react';
import { CATALOG, INSTRUMENT_IDS, type InstrumentId } from '@/instruments/catalog';
import { SubmitButton } from '@/components/client';
import { Alert, Card, Field, Input, cx } from '@/components/ui';
import { createRoomAction } from '../actions';

const APTITUDE = INSTRUMENT_IDS.filter((id) => CATALOG[id].family === 'aptitude');
const PRESETS: { label: string; ids: readonly InstrumentId[] }[] = [
  { label: 'Full battery', ids: INSTRUMENT_IDS },
  { label: 'Interests & personality', ids: ['interest', 'personality', 'values'] },
  { label: 'RIASEC & PPS', ids: ['riasec', 'pps'] },
  { label: 'Aptitude only', ids: APTITUDE },
];

export function RoomForm() {
  const [state, action] = useActionState(createRoomAction, null);
  const [selected, setSelected] = useState<Set<InstrumentId>>(new Set(INSTRUMENT_IDS));
  const [closesAt, setClosesAt] = useState('');
  const err = state?.fieldErrors ?? {};
  const v = state?.values ?? {};
  const totalMinutes = [...selected].reduce((n, id) => n + (CATALOG[id].timeLimitMinutes ?? CATALOG[id].typicalMinutes), 0);

  const toggle = (id: InstrumentId) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <form action={action} className="grid gap-6 lg:grid-cols-[1fr_340px]" noValidate>
      <div className="space-y-6">
        {state?.error && <Alert>{state.error}</Alert>}
        <Card className="space-y-5 p-6">
          <h2 className="font-semibold">Room details</h2>
          <Field label="Room name" error={err.name} hint="Students see this when they join.">
            <Input name="name" defaultValue={v.name} required placeholder="e.g. Grade 10 stream selection" aria-invalid={!!err.name} />
          </Field>
          <Field label="Class (optional)" error={err.className}>
            <Input name="className" defaultValue={v.className} placeholder="e.g. 10-A" />
          </Field>
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold">Assessments</h2>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setSelected(new Set(p.ids))}
                  className="rounded-full border border-line-strong px-3 py-1 text-xs font-medium text-ink-soft hover:border-ink-soft hover:text-ink"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          {err.instruments && <p className="mb-3 text-sm text-danger">{err.instruments[0]}</p>}
          <div className="grid gap-2.5 sm:grid-cols-2">
            {INSTRUMENT_IDS.map((id) => {
              const meta = CATALOG[id];
              const on = selected.has(id);
              return (
                <label
                  key={id}
                  className={cx(
                    'flex cursor-pointer gap-3 rounded-lg border p-3.5 transition-colors',
                    on ? 'border-navy bg-subtle/60' : 'border-line hover:border-line-strong',
                  )}
                >
                  <input type="checkbox" name="instruments" value={id} checked={on} onChange={() => toggle(id)} className="mt-0.5 size-4 accent-[var(--color-navy)]" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{meta.title}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                      {meta.timeLimitMinutes ? <Timer className="size-3" aria-hidden /> : <Clock className="size-3" aria-hidden />}
                      {meta.itemCount} items · {meta.timeLimitMinutes ? `${meta.timeLimitMinutes} min limit` : `~${meta.typicalMinutes} min`}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </Card>

        <Card className="space-y-5 p-6">
          <h2 className="font-semibold">Access</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Student limit (optional)" error={err.capacity} hint="Blank = no limit">
              <Input name="capacity" defaultValue={v.capacity} type="number" min={1} max={5000} inputMode="numeric" />
            </Field>
            <Field label="Close automatically (optional)" error={err.closesAt} hint="New tests can’t start after this">
              <Input type="datetime-local" value={closesAt} onChange={(e) => setClosesAt(e.target.value)} />
              {/* Send an absolute UTC time so the server's timezone doesn't shift the deadline. */}
              <input type="hidden" name="closesAt" value={closesAt ? new Date(closesAt).toISOString() : ''} />
            </Field>
          </div>
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" name="showResultsToStudents" className="mt-1 size-4 accent-[var(--color-navy)]" />
            <span>
              <span className="block text-sm font-medium">Let students see their own results</span>
              <span className="block text-sm text-muted">Off by default, so you can talk results through with each student first. You can change this later.</span>
            </span>
          </label>
        </Card>
      </div>

      <div>
        <Card className="sticky top-24 p-6">
          <h2 className="font-semibold">Summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Assessments</dt>
              <dd className="font-medium">{selected.size}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Student time</dt>
              <dd className="font-medium">about {Math.round(totalMinutes / 5) * 5} min</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-muted">Students can split this across sessions; progress is saved as they go.</p>
          <SubmitButton size="lg" className="mt-6 w-full" pendingText="Creating…">
            Create room & get code
          </SubmitButton>
        </Card>
      </div>
    </form>
  );
}
