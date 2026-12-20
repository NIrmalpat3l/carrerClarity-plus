import { AlertTriangle, CheckCircle2, Download, ExternalLink, Info } from 'lucide-react';
import type { Report } from '@/report/build';
import { Badge, buttonClass, Card, cx } from './ui';

/**
 * On-screen view of the combined report: the same profiles and summary lines
 * as the PDF, plus (for counsellors) the review notes that never reach the student.
 */
export function ReportOverview({ report, pdfHref, audience }: { report: Report; pdfHref: string; audience: 'counsellor' | 'student' }) {
  if (report.sections.length === 0) {
    return <p className="rounded-lg border border-dashed border-line-strong p-8 text-center text-sm text-muted">No completed tests yet.</p>;
  }
  const hold = report.counsellor.release.startsWith('HOLD');

  return (
    <div className="space-y-6">
      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-ink">Career Assessment Report</p>
            <p className="mt-1 text-sm text-muted">
              {report.sections.length} {report.sections.length === 1 ? 'part' : 'parts'} ready
              {report.missing.length > 0 && <> · still to finish: {report.missing.join(', ')}</>}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {/* Plain links: the PDF comes from a route handler, not a page. */}
            <a href={pdfHref} target="_blank" rel="noopener" className={buttonClass('secondary', 'sm')}>
              <ExternalLink className="size-4" aria-hidden /> Open PDF
            </a>
            <a href={`${pdfHref}?download`} className={buttonClass('primary', 'sm')}>
              <Download className="size-4" aria-hidden /> Download PDF
            </a>
          </div>
        </div>

        {audience === 'counsellor' && (
          <div className="mt-5 border-t border-line pt-4">
            <div className="mb-3 flex items-center gap-2">
              <span className="text-sm font-semibold">Release status</span>
              <Badge tone={hold ? 'danger' : report.counsellor.release.includes('note') ? 'warn' : 'success'}>{report.counsellor.release}</Badge>
            </div>
            <ul className="space-y-1.5 text-sm">
              {report.counsellor.notes.map((n) => (
                <li key={n.text} className="flex gap-2">
                  {n.level === 'hold' ? (
                    <AlertTriangle className="mt-0.5 size-4 shrink-0 text-danger" aria-label="Needs review" />
                  ) : n.level === 'note' ? (
                    <Info className="mt-0.5 size-4 shrink-0 text-warn" aria-label="Note" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-label="OK" />
                  )}
                  <span>{n.text}</span>
                </li>
              ))}
            </ul>
            {hold && <p className="mt-3 text-xs text-muted">Students can't open a held report, even when the room shows results to them.</p>}
          </div>
        )}
      </Card>

      {report.sections.map((section) => (
        <Card key={section.id} className="p-5 sm:p-6">
          <h2 className="text-lg font-semibold tracking-tight">{section.title}</h2>
          <dl className="mt-4 space-y-2.5">
            {section.profile.map((row) => (
              <div key={row.name} className="grid grid-cols-[minmax(7rem,11rem)_1fr_auto] items-center gap-3 text-sm">
                <dt className="font-medium">{row.name}</dt>
                <dd className="h-2 overflow-hidden rounded-full bg-subtle" aria-hidden>
                  <div
                    className={cx('h-full rounded-full', row.highlight ? 'bg-gradient-to-r from-[#2a62c0] to-[#f39c1f]' : 'bg-gradient-to-r from-[#2a62c0] to-[#4a8ae0]')}
                    style={{ width: `${Math.round(row.bar * 100)}%` }}
                  />
                </dd>
                <dd className={cx('min-w-28 text-right text-xs font-semibold', row.highlight ? 'text-accent-ink' : 'text-muted')}>
                  {row.score !== undefined && <span className="mr-2 text-ink">{row.score}</span>}
                  {row.label}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 space-y-1.5 rounded-lg bg-subtle px-4 py-3 text-sm">
            {section.summary.map((line, i) => (
              <p key={i}>
                {line.lead && <strong>{line.lead} </strong>}
                {line.text}
              </p>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
