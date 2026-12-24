import { notFound } from 'next/navigation';
import { db } from '@/server/db';
import { requireCounsellor } from '@/server/auth/counsellor';
import { getOwnedRoom } from '@/server/rooms';
import { loadReport } from '@/server/report';
import { pdfResponse } from '@/server/report-response';
import { REPORTS_ENABLED } from '@/report/enabled';

export async function GET(request: Request, { params }: { params: Promise<{ roomId: string; participantId: string }> }) {
  if (!REPORTS_ENABLED) notFound();
  const { roomId, participantId } = await params;
  const user = await requireCounsellor();
  const room = await getOwnedRoom(user, roomId);
  if (!room) notFound();
  const participant = await db.participant.findFirst({ where: { id: participantId, roomId }, include: { attempts: true } });
  if (!participant) notFound();
  return pdfResponse(await loadReport(participant, participant.attempts), request);
}
