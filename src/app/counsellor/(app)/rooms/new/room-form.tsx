'use client';

import { REPORTS_ENABLED } from '@/report/enabled';
import { useActionState, useState } from 'react';
import { Clock, Timer } from 'lucide-react';
import { APTITUDE_IDS, CATALOG, INSTRUMENT_IDS, type InstrumentId } from '@/instruments/catalog';
import { SubmitButton } from '@/components/client';
import { Alert, Card, Field, Input, cx } from '@/components/ui';
import { createRoomAction } from '../actions';

const CC_PLUS: readonly InstrumentId[] = [...APTITUDE_IDS, 'riasec', 'pps'];
const PRESETS: { label: string; ids: readonly InstrumentId[] }[] = [
  { label: 'Career Clarity Plus', ids: CC_PLUS },
  { label: 'Full battery', ids: INSTRUMENT_IDS },
  { label: 'Interests & personality', ids: ['interest', 'personality', 'values'] },
];

/** What the counsellor picks from: the five aptitude sections are one test. */
const CHOICES: { key: string; ids: readonly InstrumentId[]; title: string; items: number; minutes: number; timed: boolean }[] = [
  {
    key: 'aptitude',
    ids: APTITUDE_IDS,
    title: 'Aptitude Test (5 timed sections)',
    items: APTITUDE_IDS.reduce((n, id) => n + CATALOG[id].itemCount, 0),
    minutes: APTITUDE_IDS.reduce((n, id) => n + (CATALOG[id].timeLimitMinutes ?? 0), 0),
    timed: true,
  },
  ...INSTRUMENT_IDS.filter((id) => CATALOG[id].family !== 'aptitude').map((id) => ({
    key: id,
    ids: [id],
    title: CATALOG[id].title,
    items: CATALOG[id].itemCount,
    minutes: CATALOG[id].timeLimitMinutes ?? CATALOG[id].typicalMinutes,
    timed: !!CATALOG[id].timeLimitMinutes,
  })),
];

export function RoomForm() {
  const [state, action] = useActionState(createRoomAction, null);
  const [selected, setSelected] = useState<Set<InstrumentId>>(new Set(CC_PLUS));
  const [closesAt, setClosesAt] = useState('');
  const err = state?.fieldErrors ?? {};
  const v = state?.values ?? {};
  const totalMinutes = [...selected].reduce((n, id) => n + (CATALOG[id].timeLimitMinutes ?? CATALOG[id].typicalMinutes), 0);

  const toggle = (ids: readonly InstrumentId[]) =>
    setSelected((prev) => {
      const next = new Set(prev);
      const on = ids.every((id) => next.has(id));
      for (const id of ids) {
        if (on) next.delete(id);
        else next.add(id);
      }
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
          <Field label="School name (optional)" error={err.school} hint="Goes in the School_Name column of the Excel export.">
            <Input name="school" defaultValue={v.school} placeholder="e.g. Sunrise Public School" />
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
            {CHOICES.map((c) => {
              const on = c.ids.every((id) => selected.has(id));
              return (
                <label
                  key={c.key}
                  className={cx(
                    'flex cursor-pointer gap-3 rounded-lg border p-3.5 transition-colors',
                    on ? 'border-navy bg-subtle/60' : 'border-line hover:border-line-strong',
                  )}
                >
                  <input type="checkbox" checked={on} onChange={() => toggle(c.ids)} className="mt-0.5 size-4 accent-[var(--color-navy)]" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{c.title}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                      {c.timed ? <Timer className="size-3" aria-hidden /> : <Clock className="size-3" aria-hidden />}
                      {c.items} items · {c.timed ? `${c.minutes} min limit` : `~${c.minutes} min`}
                    </span>
                  </span>
                </label>
              );
            })}
            {/* Submitted in catalog order, which is also the order students take them in. */}
            {INSTRUMENT_IDS.filter((id) => selected.has(id)).map((id) => (
              <input key={id} type="hidden" name="instruments" value={id} />
            ))}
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
          {REPORTS_ENABLED && (
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" name="showResultsToStudents" className="mt-1 size-4 accent-[var(--color-navy)]" />
            <span>
              <span className="block text-sm font-medium">Let students see their own results</span>
              <span className="block text-sm text-muted">Off by default, so you can talk results through with each student first. You can change this later.</span>
            </span>
          </label>
          )}
        </Card>
      </div>

      <div>
        <Card className="sticky top-24 p-6">
          <h2 className="font-semibold">Summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Assessments</dt>
              <dd className="font-medium">{CHOICES.filter((c) => c.ids.every((id) => selected.has(id))).length}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Student time</dt>
              <dd className="font-medium">about {Math.round(totalMinutes / 5) * 5} min</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-muted">Students take the tests in order: each unlocks when the one before is submitted. Progress is saved as they go.</p>
          <SubmitButton size="lg" className="mt-6 w-full" pendingText="Creating…">
            Create room & get code
          </SubmitButton>
        </Card>
      </div>
    </form>
  );
}
