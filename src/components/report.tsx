import 'server-only';
import { CATALOG, isInstrumentId, type InstrumentId } from '@/instruments/catalog';
import { interestContent } from '@/instruments/content';
import type { AptitudeResult, InstrumentResult, InterestResult, PersonalityResult, ValuesResult } from '@/instruments/types';
import { bottomWithTies, topWithTies } from '@/lib/ranking';
import { Badge, Card, Meter, cx } from './ui';

type Audience = 'counsellor' | 'student';
export type ReportAttempt = { instrument: string; status: string; result: unknown; submittedAt: Date | null };

const FAMILY_ORDER = ['interest', 'personality', 'values', 'aptitude'] as const;

export function Report({ attempts, audience }: { attempts: ReportAttempt[]; audience: Audience }) {
  const submitted = attempts.filter((a) => a.status === 'SUBMITTED' && a.result && isInstrumentId(a.instrument)) as (ReportAttempt & {
    instrument: InstrumentId;
    result: InstrumentResult;
  })[];

  if (submitted.length === 0) {
    return <p className="rounded-lg border border-dashed border-line-strong p-8 text-center text-sm text-muted">No completed tests yet.</p>;
  }

  const aptitude = submitted.filter((a) => a.result.kind === 'aptitude').map((a) => a.result as AptitudeResult);
  const find = <K extends InstrumentResult['kind']>(kind: K) =>
    submitted.find((a) => a.result.kind === kind)?.result as Extract<InstrumentResult, { kind: K }> | undefined;

  return (
    <div className="space-y-6">
      {FAMILY_ORDER.map((family) => {
        if (family === 'interest') {
          const r = find('interest');
          return r && <InterestSection key={family} result={r} />;
        }
        if (family === 'personality') {
          const r = find('personality');
          return r && <PersonalitySection key={family} result={r} audience={audience} />;
        }
        if (family === 'values') {
          const r = find('values');
          return r && <ValuesSection key={family} result={r} />;
        }
        return aptitude.length > 0 && <AptitudeSection key={family} results={aptitude} audience={audience} />;
      })}
    </div>
  );
}

function Section({ title, source, children, note }: { title: string; source: string; children: React.ReactNode; note?: string }) {
  return (
    <Card className="break-inside-avoid p-6 sm:p-7">
      <div className="mb-5">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="text-xs text-muted">{source}</p>
      </div>
      {children}
      {note && <p className="mt-5 border-t border-line pt-4 text-xs text-muted">{note}</p>}
    </Card>
  );
}

function Completion({ answered, total }: { answered: number; total: number }) {
  if (answered >= total) return null;
  return (
    <p className="mb-4 rounded-md bg-warn-soft px-3 py-2 text-xs text-warn">
      {total - answered} of {total} questions were left unanswered, so these scores are less reliable.
    </p>
  );
}

function InterestSection({ result }: { result: InterestResult }) {
  const top = topWithTies(result.factors, 2, 3);
  const details = new Map(interestContent.factors.map((f) => [f.symbol, f]));
  return (
    <Section
      title="Interests"
      source={CATALOG.interest.source}
      note="Raw scores: how many times each area was chosen out of 48 chances. Norm tables for converting to stanines were not in the supplied manual, so compare areas within this student rather than against other students."
    >
      <Completion answered={result.answered} total={result.total} />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <ul className="space-y-3">
          {result.factors.map((f) => (
            <li key={f.symbol}>
              <div className="mb-1 flex justify-between text-sm">
                <span className={cx(top?.includes(f) && 'font-semibold')}>{f.name}</span>
                <span className="tabular-nums text-muted">
                  {f.score}/{f.max}
                </span>
              </div>
              <Meter value={f.score} max={f.max} tone={top?.includes(f) ? 'accent' : 'muted'} label={f.name} />
            </li>
          ))}
        </ul>
        <div className="space-y-4">
          {!top && (
            <p className="rounded-lg bg-subtle p-4 text-sm text-ink-soft">
              No interest area clearly stands out — several are tied. Talk through which activities the student enjoyed most.
            </p>
          )}
          {top?.map((f) => {
            const d = details.get(f.symbol)!;
            return (
              <div key={f.symbol} className="rounded-lg bg-subtle p-4">
                <p className="font-semibold">{d.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{d.description}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted">Career directions</p>
                <p className="text-sm">{d.careers.join(' · ')}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-muted">Courses to explore</p>
                <p className="text-sm">{d.courses.join(' · ')}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function PersonalitySection({ result, audience }: { result: PersonalityResult; audience: Audience }) {
  const high = topWithTies(result.scales, 3);
  const low = bottomWithTies(result.scales, 3, high ?? []);
  return (
    <Section
      title="Personal preferences"
      source={CATALOG.personality.source}
      note="Each need scores 0–28 (how often it was preferred over the other 14). Scores are relative to each other: a high score means stronger than this student's other needs, not stronger than other people's."
    >
      <Completion answered={result.answered} total={result.total} />
      <div className="grid gap-6 lg:grid-cols-2">
        <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {result.scales.map((s) => (
            <li key={s.symbol}>
              <div className="mb-1 flex justify-between text-sm">
                <span>{s.name}</span>
                <span className="tabular-nums text-muted">{s.score}</span>
              </div>
              <Meter value={s.score} max={s.max} tone={high?.includes(s) ? 'accent' : 'muted'} label={s.name} />
            </li>
          ))}
        </ul>
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Strongest needs</p>
            {!high && <p className="text-sm text-ink-soft">No clear standouts — many needs scored the same.</p>}
            {high?.map((s) => (
              <p key={s.symbol} className="mb-2 text-sm">
                <b>{s.name}</b> — {s.description}
              </p>
            ))}
          </div>
          {low && low.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Least expressed</p>
              {low.map((s) => (
                <p key={s.symbol} className="mb-1 text-sm">
                  <b>{s.name}</b> <span className="text-muted">({s.score})</span>
                </p>
              ))}
            </div>
          )}
          {audience === 'counsellor' && result.consistency.compared > 0 && (
            <div className="rounded-lg bg-subtle p-4 text-sm">
              <p>
                <b>Consistency:</b> {result.consistency.matched} of {result.consistency.compared} repeated questions answered the same way.
              </p>
              <p className="mt-1 text-xs text-muted">Low agreement can mean the student answered hurriedly. No official cut-off was in the supplied manual.</p>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

function ValuesSection({ result }: { result: ValuesResult }) {
  const total = result.sections.reduce((n, s) => n + s.always.length, 0);
  return (
    <Section title="Work values" source={CATALOG.values.source}>
      <Completion answered={result.answered} total={result.total} />
      <p className="mb-4 text-sm text-muted">{total} values rated “always important”:</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {result.sections.map((s) => (
          <div key={s.section} className="rounded-lg border border-line p-4">
            <p className="mb-2 text-sm font-semibold">{s.title}</p>
            {s.always.length === 0 ? (
              <p className="text-sm text-muted">None marked always important.</p>
            ) : (
              <ul className="space-y-1.5">
                {s.always.map((v) => (
                  <li key={v.id} className="text-sm">
                    <b>{v.name}</b> <span className="text-muted">— {v.definition}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

const LEVEL_TONE: Record<string, 'success' | 'accent' | 'neutral' | 'warn' | 'danger'> = {
  High: 'success',
  'Above Average': 'success',
  Average: 'neutral',
  'Below Average': 'warn',
  Low: 'danger',
};

function AptitudeSection({ results, audience }: { results: AptitudeResult[]; audience: Audience }) {
  const order = ['verbal', 'numerical', 'abstract', 'spatial', 'mechanical'];
  const sorted = [...results].sort((a, b) => order.indexOf(a.subtest) - order.indexOf(b.subtest));
  return (
    <Section
      title="Aptitude"
      source="Differential Aptitude Tests (DAT)"
      note="Levels follow the bands in the supplied DAT scoring table. Two gaps in that table were filled by assumption: a raw score of 0 counts as Low, and a score on a shared boundary (e.g. 18 in Verbal) goes to the lower band."
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
              <th className="py-2 pr-4 font-semibold">Test</th>
              <th className="py-2 pr-4 font-semibold">Score</th>
              <th className="w-1/3 py-2 pr-4 font-semibold">
                <span className="sr-only">Bar</span>
              </th>
              <th className="py-2 font-semibold">Level</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr key={r.subtest} className="border-b border-line last:border-0">
                <td className="py-3 pr-4 font-medium">{CATALOG[`aptitude_${r.subtest}` as InstrumentId].title}</td>
                <td className="py-3 pr-4 tabular-nums">
                  {r.correct}/{r.total}
                </td>
                <td className="py-3 pr-4">
                  <Meter value={r.correct} max={r.total} label={`${r.subtest} score`} />
                </td>
                <td className="py-3">
                  <Badge tone={LEVEL_TONE[r.level] ?? 'neutral'}>{r.level}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {audience === 'counsellor' && (
        <details className="no-print mt-5">
          <summary className="cursor-pointer text-sm font-medium text-ink-soft hover:text-ink">Question-by-question answers</summary>
          <div className="mt-3 space-y-3">
            {sorted.map((r) => (
              <div key={r.subtest}>
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">{r.subtest}</p>
                <div className="flex flex-wrap gap-1">
                  {r.items.map((it) => (
                    <span
                      key={it.id}
                      title={`Q${it.id}: answered ${it.given ?? '—'}, correct ${it.correct}`}
                      className={cx(
                        'grid h-7 min-w-7 place-items-center rounded px-1 text-[11px] font-semibold tabular-nums',
                        it.isCorrect ? 'bg-success-soft text-success' : it.given ? 'bg-danger-soft text-danger' : 'bg-subtle text-muted',
                      )}
                    >
                      {it.id}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <p className="text-xs text-muted">Green: correct · Red: wrong · Grey: skipped. Hover a number to see the answers.</p>
          </div>
        </details>
      )}
    </Section>
  );
}
