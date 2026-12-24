import { notFound } from 'next/navigation';
import { db } from '@/server/db';
import { requireCounsellor } from '@/server/auth/counsellor';
import { getOwnedRoom } from '@/server/rooms';
import { finalizeIfExpired } from '@/server/attempts';
import { buildExportSheets, exportWorkbook } from '@/export/room-export';

/** The room's raw responses in the Career Clarity Plus 4-sheet export format. */
export async function GET(_request: Request, { params }: { params: Promise<{ roomId: string }> }) {
  const { roomId } = await params;
  const user = await requireCounsellor();
  const room = await getOwnedRoom(user, roomId);
  if (!room) notFound();

  const participants = await db.participant.findMany({ where: { roomId }, include: { attempts: true } });
  // Score any section whose time ran out while the student was away, so its answers are included.
  const students = await Promise.all(participants.map(async (p) => ({ ...p, attempts: await Promise.all(p.attempts.map(finalizeIfExpired)) })));

  const file = await exportWorkbook(buildExportSheets(room, students));
  const name = `${room.name.replace(/[^\w-]+/g, '_').replace(/^_+|_+$/g, '') || 'room'}_export.xlsx`;
  return new Response(new Uint8Array(file), {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="${name}"`,
      'Cache-Control': 'no-store',
    },
  });
}
