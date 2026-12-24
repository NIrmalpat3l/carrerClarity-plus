import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Circle, CircleDashed, Download, Lock, Unlock, Users } from 'lucide-react';
import { CATALOG, orderedInstruments } from '@/instruments/catalog';
import { requireCounsellor } from '@/server/auth/counsellor';
import { getOwnedRoom, getRoomWithProgress } from '@/server/rooms';
import { baseUrl } from '@/server/base-url';
import { isRoomAcceptingWork } from '@/server/attempts';
import { formatRoomCode } from '@/lib/room-code';
import { Alert, Badge, ButtonLink, Card, EmptyState, PageHeader, buttonClass } from '@/components/ui';
import { ConfirmSubmit, CopyButton, SubmitButton } from '@/components/client';
import { AutoRefresh } from '@/components/auto-refresh';
import { REPORTS_ENABLED } from '@/report/enabled';
import { deleteRoomAction, setRoomStatusAction, setShowResultsAction } from '../actions';

export const metadata: Metadata = { title: 'Room' };

export default async function RoomPage({ params, searchParams }: { params: Promise<{ roomId: string }>; searchParams: Promise<{ created?: string }> }) {
  const [{ roomId }, { created }] = await Promise.all([params, searchParams]);
  const user = await requireCounsellor();
  if (!(await getOwnedRoom(user, roomId))) notFound();
  const room = (await getRoomWithProgress(roomId))!;

  const instruments = orderedInstruments(room.instruments);
  const open = isRoomAcceptingWork(room);
  const code = formatRoomCode(room.code);
  const joinUrl = `${await baseUrl()}/join?code=${room.code}`;
  const expired = room.status === 'OPEN' && room.closesAt && room.closesAt <= new Date();
  const finished = room.participants.filter((p) => instruments.every((id) => p.attempts.some((a) => a.instrument === id && a.status === 'SUBMITTED'))).length;

  return (
    <>
      <ButtonLink href="/counsellor" variant="ghost" size="sm" className="mb-4 -ml-3">
        <ArrowLeft className="size-4" aria-hidden /> Rooms
      </ButtonLink>
      <PageHeader eyebrow={room.className ?? 'Room'} title={room.name} actions={<Badge tone={open ? 'success' : 'neutral'}>{open ? 'Open for students' : 'Closed'}</Badge>} />

      {created && (
        <div className="mb-6">
          <Alert tone="success">Room created. Share the code below with your students — they join at the home page.</Alert>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="flex flex-col items-center justify-center bg-navy px-6 py-10 text-center text-white">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">Room code</p>
          <p className="mt-3 font-mono text-5xl font-semibold tracking-[0.18em] sm:text-6xl">{code}</p>
          <p className="mt-4 text-sm text-white/70">
            Students go to <b className="text-white">{joinUrl.split('/join')[0].replace(/^https?:\/\//, '')}</b> and enter this code.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <CopyButton value={code} label="Copy code" />
            <CopyButton value={joinUrl} label="Copy join link" />
          </div>
        </Card>

        <Card className="space-y-5 p-6">
          <div>
            <p className="text-sm font-semibold">Status</p>
            <p className="mt-1 text-sm text-muted">
              {open
                ? room.closesAt
                  ? `Closes automatically ${room.closesAt.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}.`
                  : 'Students can join and start tests.'
                : expired
                  ? 'The closing time has passed.'
                  : 'No new joins or test starts. Tests already started can still be finished.'}
            </p>
            <form action={setRoomStatusAction} className="mt-3">
              <input type="hidden" name="roomId" value={room.id} />
              <input type="hidden" name="status" value={open ? 'CLOSED' : 'OPEN'} />
              <SubmitButton variant="secondary" size="sm">
                {open ? <Lock className="size-4" aria-hidden /> : <Unlock className="size-4" aria-hidden />}
                {open ? 'Close room' : 'Reopen room'}
              </SubmitButton>
            </form>
          </div>
          {REPORTS_ENABLED && (
          <div className="border-t border-line pt-5">
            <p className="text-sm font-semibold">Student results</p>
            <p className="mt-1 text-sm text-muted">
              {room.showResultsToStudents ? 'Students can see their own results.' : 'Only you can see results.'}
            </p>
            <form action={setShowResultsAction} className="mt-3">
              <input type="hidden" name="roomId" value={room.id} />
              <input type="hidden" name="value" value={String(!room.showResultsToStudents)} />
              <SubmitButton variant="secondary" size="sm">
                {room.showResultsToStudents ? 'Hide from students' : 'Show to students'}
              </SubmitButton>
            </form>
          </div>
          )}
          <div className="border-t border-line pt-5 text-sm text-muted">
            <p className="font-semibold text-ink">Assessments</p>
            <p className="mt-1">{instruments.map((id) => CATALOG[id].title).join(', ')}</p>
            {room.school && <p className="mt-2">School: {room.school}</p>}
          </div>
          <div className="border-t border-line pt-5">
            <p className="text-sm font-semibold">Export</p>
            <p className="mt-1 text-sm text-muted">Raw answers for every student, in the Career Clarity Plus 4-sheet Excel format.</p>
            <a href={`/counsellor/rooms/${room.id}/export.xlsx`} className={buttonClass('secondary', 'sm', 'mt-3')} download>
              <Download className="size-4" aria-hidden /> Download Excel
            </a>
          </div>
        </Card>
      </div>

      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold">Students</h2>
            <AutoRefresh />
          </div>
          <p className="text-sm text-muted">
            {room.participants.length} joined · {finished} finished everything
          </p>
        </div>

        {room.participants.length === 0 ? (
          <EmptyState icon={<Users className="size-5" aria-hidden />} title="Waiting for students">
            Students appear here as soon as they join with code <b className="font-mono">{code}</b>.
          </EmptyState>
        ) : (
          <Card className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
                  <th className="px-5 py-3 font-semibold">Roll no.</th>
                  <th className="px-3 py-3 font-semibold">Name</th>
                  {instruments.map((id) => (
                    <th key={id} className="px-2 py-3 text-center font-semibold" title={CATALOG[id].title}>
                      {CATALOG[id].sectionNumber ? `Apt ${CATALOG[id].sectionNumber}` : CATALOG[id].title.split(' ')[0]}
                    </th>
                  ))}
                  <th className="px-5 py-3">
                    <span className="sr-only">Details</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {room.participants.map((p) => (
                  <tr key={p.id} className="border-b border-line last:border-0 hover:bg-subtle/50">
                    <td className="px-5 py-3 font-mono text-xs">{p.rollNo}</td>
                    <td className="px-3 py-3">
                      <span className="font-medium">{p.name}</span>
                      {p.className && <span className="ml-2 text-xs text-muted">{p.className}</span>}
                    </td>
                    {instruments.map((id) => {
                      const a = p.attempts.find((x) => x.instrument === id);
                      return (
                        <td key={id} className="px-2 py-3 text-center">
                          {a?.status === 'SUBMITTED' ? (
                            <CheckCircle2 className="mx-auto size-4.5 text-success" aria-label="Submitted" />
                          ) : a ? (
                            <CircleDashed className="mx-auto size-4.5 text-warn" aria-label="In progress" />
                          ) : (
                            <Circle className="mx-auto size-4.5 text-line-strong" aria-label="Not started" />
                          )}
                        </td>
                      );
                    })}
                    <td className="px-5 py-3 text-right">
                      <Link href={`/counsellor/rooms/${room.id}/students/${p.id}`} className="font-medium text-navy underline-offset-4 hover:underline">
                        {REPORTS_ENABLED ? 'Report' : 'Details'}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
        <p className="mt-3 flex flex-wrap gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="size-3.5 text-success" aria-hidden /> Submitted</span>
          <span className="inline-flex items-center gap-1"><CircleDashed className="size-3.5 text-warn" aria-hidden /> In progress</span>
          <span className="inline-flex items-center gap-1"><Circle className="size-3.5 text-line-strong" aria-hidden /> Not started</span>
        </p>
      </section>

      <section className="mt-12 rounded-[var(--radius-card)] border border-danger/20 p-6">
        <h2 className="font-semibold text-danger">Delete room</h2>
        <p className="mt-1 text-sm text-muted">Permanently removes the room, every student in it and all their results.</p>
        <form action={deleteRoomAction} className="mt-4">
          <input type="hidden" name="roomId" value={room.id} />
          <ConfirmSubmit message={`Delete “${room.name}” and all ${room.participants.length} students’ results? This cannot be undone.`}>Delete room</ConfirmSubmit>
        </form>
      </section>
    </>
  );
}
