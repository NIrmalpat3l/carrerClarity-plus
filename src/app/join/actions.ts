'use server';

import { redirect } from 'next/navigation';
import { db } from '@/server/db';
import { rateLimit } from '@/server/rate-limit';
import { isRoomAcceptingWork } from '@/server/attempts';
import { normalizeRollNo, sameName } from '@/server/rooms';
import { endStudentSession, startStudentSession } from '@/server/auth/student';
import { normalizeRoomCode } from '@/lib/room-code';
import { echo, fieldErrors, joinSchema, type FormState } from '@/lib/validation';

export async function joinRoomAction(_prev: FormState, form: FormData): Promise<FormState> {
  // Slows down anyone trying to guess room codes. Keyed by IP, and a school lab shares one
  // public IP, so the limit must cover a whole class (100+ students) joining at once.
  if (!(await rateLimit('join', 300, 10 * 60_000))) {
    return { error: 'Too many attempts. Wait a few minutes and try again.' };
  }

  const parsed = joinSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return fieldErrors(parsed.error, form);
  const values = echo(form);
  const { name, className, age, gender, stream } = parsed.data;
  const rollNo = normalizeRollNo(parsed.data.rollNo);

  const room = await db.room.findUnique({ where: { code: normalizeRoomCode(parsed.data.code) } });
  if (!room) return { values, fieldErrors: { code: ['No room has that code. Check it with your counsellor.'] } };
  if (!isRoomAcceptingWork(room)) return { values, error: 'This room is closed. Ask your counsellor to reopen it.' };

  const existing = await db.participant.findUnique({ where: { roomId_rollNo: { roomId: room.id, rollNo } } });
  let participantId: string;

  if (existing) {
    if (!sameName(existing.name, name)) {
      return {
        values,
        fieldErrors: { rollNo: ['This roll number is already taken in this room. Check it, or ask your counsellor.'] },
      };
    }
    participantId = existing.id; // Same student on a new device or after clearing cookies: resume.
    await db.participant.update({ where: { id: existing.id }, data: { className, age, gender, stream } });
  } else {
    if (room.capacity) {
      const count = await db.participant.count({ where: { roomId: room.id } });
      if (count >= room.capacity) return { values, error: 'This room is full. Ask your counsellor for help.' };
    }
    const created = await db.participant.create({ data: { roomId: room.id, name, rollNo, className, age, gender, stream } });
    participantId = created.id;
  }

  await startStudentSession(participantId);
  redirect('/test');
}

export async function leaveRoomAction(): Promise<void> {
  await endStudentSession();
  redirect('/');
}
