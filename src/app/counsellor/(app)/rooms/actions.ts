'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { db } from '@/server/db';
import { requireCounsellor } from '@/server/auth/counsellor';
import { createRoom, getOwnedRoom } from '@/server/rooms';
import { fieldErrors, roomSchema, type FormState } from '@/lib/validation';

export async function createRoomAction(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireCounsellor();
  const parsed = roomSchema.safeParse({
    name: form.get('name') ?? '',
    className: form.get('className') ?? '',
    school: form.get('school') ?? '',
    instruments: form.getAll('instruments'),
    capacity: form.get('capacity') ?? '',
    closesAt: form.get('closesAt') ?? '',
    showResultsToStudents: form.get('showResultsToStudents') === 'on',
  });
  if (!parsed.success) return fieldErrors(parsed.error, form);
  const room = await createRoom(user.id, parsed.data);
  redirect(`/counsellor/rooms/${room.id}?created=1`);
}

/** Loads the room named in the form, enforcing ownership. */
async function ownedRoomFromForm(form: FormData) {
  const user = await requireCounsellor();
  const room = await getOwnedRoom(user, String(form.get('roomId')));
  if (!room) redirect('/counsellor');
  return room;
}

export async function setRoomStatusAction(form: FormData): Promise<void> {
  const room = await ownedRoomFromForm(form);
  const status = form.get('status') === 'CLOSED' ? 'CLOSED' : 'OPEN';
  // Reopening also clears an expired closing time, otherwise it would stay shut.
  const clearClose = status === 'OPEN' && room.closesAt && room.closesAt < new Date();
  await db.room.update({ where: { id: room.id }, data: { status, ...(clearClose ? { closesAt: null } : {}) } });
  revalidatePath(`/counsellor/rooms/${room.id}`);
}

export async function setShowResultsAction(form: FormData): Promise<void> {
  const room = await ownedRoomFromForm(form);
  await db.room.update({ where: { id: room.id }, data: { showResultsToStudents: form.get('value') === 'true' } });
  revalidatePath(`/counsellor/rooms/${room.id}`);
}

export async function removeParticipantAction(form: FormData): Promise<void> {
  const room = await ownedRoomFromForm(form);
  await db.participant.deleteMany({ where: { id: String(form.get('participantId')), roomId: room.id } });
  revalidatePath(`/counsellor/rooms/${room.id}`);
  redirect(`/counsellor/rooms/${room.id}`);
}

/** Lets a student take one test again (e.g. after a disrupted session). */
export async function resetAttemptAction(form: FormData): Promise<void> {
  const room = await ownedRoomFromForm(form);
  const participantId = String(form.get('participantId'));
  await db.attempt.deleteMany({
    where: { id: String(form.get('attemptId')), participant: { id: participantId, roomId: room.id } },
  });
  revalidatePath(`/counsellor/rooms/${room.id}/students/${participantId}`);
}

/** Signs the student out of every device so a classmate can't keep using their seat. */
export async function signOutParticipantAction(form: FormData): Promise<void> {
  const room = await ownedRoomFromForm(form);
  const participantId = String(form.get('participantId'));
  await db.participant.updateMany({ where: { id: participantId, roomId: room.id }, data: { sessionHash: null } });
  revalidatePath(`/counsellor/rooms/${room.id}/students/${participantId}`);
}

export async function deleteRoomAction(form: FormData): Promise<void> {
  const room = await ownedRoomFromForm(form);
  await db.room.delete({ where: { id: room.id } });
  redirect('/counsellor');
}
