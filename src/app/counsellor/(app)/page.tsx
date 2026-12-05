import type { Metadata } from 'next';
import Link from 'next/link';
import { DoorOpen, Plus, Users } from 'lucide-react';
import { requireCounsellor } from '@/server/auth/counsellor';
import { listRooms } from '@/server/rooms';
import { isRoomAcceptingWork } from '@/server/attempts';
import { formatRoomCode } from '@/lib/room-code';
import { Badge, ButtonLink, Card, EmptyState, PageHeader } from '@/components/ui';

export const metadata: Metadata = { title: 'Rooms' };

export default async function RoomsPage() {
  const user = await requireCounsellor();
  const rooms = await listRooms(user);

  return (
    <>
      <PageHeader
        eyebrow="Workspace"
        title="Your rooms"
        description="Each room has its own code and set of assessments. Share the code with a class to let them start."
        actions={
          <ButtonLink href="/counsellor/rooms/new">
            <Plus className="size-4" aria-hidden /> New room
          </ButtonLink>
        }
      />

      {rooms.length === 0 ? (
        <EmptyState
          icon={<DoorOpen className="size-5" aria-hidden />}
          title="No rooms yet"
          action={
            <ButtonLink href="/counsellor/rooms/new">
              <Plus className="size-4" aria-hidden /> Create your first room
            </ButtonLink>
          }
        >
          Create a room, choose which assessments to include, and you’ll get a code for your students.
        </EmptyState>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => {
            const open = isRoomAcceptingWork(room);
            const submissions = room.participants.reduce((n, p) => n + p.attempts.length, 0);
            const expected = room._count.participants * room.instruments.length;
            return (
              <Link key={room.id} href={`/counsellor/rooms/${room.id}`} className="group">
                <Card className="flex h-full flex-col p-5 transition-shadow group-hover:shadow-[var(--shadow-lift)]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="truncate font-semibold group-hover:underline group-hover:underline-offset-4">{room.name}</h2>
                      <p className="text-sm text-muted">{room.className ?? 'No class set'}</p>
                    </div>
                    <Badge tone={open ? 'success' : 'neutral'}>{open ? 'Open' : 'Closed'}</Badge>
                  </div>
                  <p className="mt-5 font-mono text-2xl font-semibold tracking-[0.15em] text-navy">{formatRoomCode(room.code)}</p>
                  <div className="mt-auto flex items-center justify-between pt-5 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="size-4" aria-hidden /> {room._count.participants} students
                    </span>
                    <span>
                      {submissions}/{expected || 0} tests done
                    </span>
                  </div>
                  {user.role === 'ADMIN' && <p className="mt-2 text-xs text-muted">Owner: {room.counsellor.name}</p>}
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
