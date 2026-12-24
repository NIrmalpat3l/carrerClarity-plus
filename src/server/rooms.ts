import 'server-only';
import { generateRoomCode } from '@/lib/room-code';
import type { InstrumentId } from '@/instruments/catalog';
import { Prisma } from '@/generated/prisma/client';
import { db } from './db';

export interface RoomInput {
  name: string;
  className: string | null;
  school: string | null;
  instruments: InstrumentId[];
  capacity: number | null;
  closesAt: Date | null;
  showResultsToStudents: boolean;
}

export async function createRoom(counsellorId: string, input: RoomInput) {
  // Collisions are astronomically rare, but the unique index is the source of truth.
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await db.room.create({ data: { ...input, code: generateRoomCode(), counsellorId } });
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') continue;
      throw e;
    }
  }
  throw new Error('Could not generate a unique room code.');
}

/** A room the counsellor owns (admins can see every room). */
export async function getOwnedRoom(user: { id: string; role: string }, roomId: string) {
  return db.room.findFirst({
    where: { id: roomId, ...(user.role === 'ADMIN' ? {} : { counsellorId: user.id }) },
  });
}

export async function listRooms(user: { id: string; role: string }) {
  return db.room.findMany({
    where: user.role === 'ADMIN' ? {} : { counsellorId: user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      counsellor: { select: { name: true } },
      _count: { select: { participants: true } },
      participants: { select: { attempts: { where: { status: 'SUBMITTED' }, select: { id: true } } } },
    },
  });
}

export async function getRoomWithProgress(roomId: string) {
  return db.room.findUnique({
    where: { id: roomId },
    include: {
      participants: {
        orderBy: [{ rollNo: 'asc' }],
        include: {
          attempts: { select: { id: true, instrument: true, status: true, startedAt: true, submittedAt: true, deadlineAt: true } },
        },
      },
    },
  });
}

/** Normalises roll numbers and names so "12a " and "12A" are the same student. */
export function normalizeRollNo(rollNo: string): string {
  return rollNo.trim().toUpperCase().replace(/\s+/g, '');
}

export function sameName(a: string, b: string): boolean {
  const clean = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');
  return clean(a) === clean(b);
}
