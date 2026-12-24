import 'server-only';
import { MANDATORY, getMeta, orderedInstruments, type InstrumentId } from '@/instruments/catalog';
import { getValidAnswerKeys } from '@/instruments/content';
import { scoreAttempt } from '@/instruments/scoring';
import type { Answers } from '@/instruments/types';
import type { Attempt, Room } from '@/generated/prisma/client';
import { db } from './db';

/** Network slack after the deadline before answers are refused. */
const GRACE_MS = 30_000;

export class AttemptError extends Error {}

export function isRoomAcceptingWork(room: Pick<Room, 'status' | 'closesAt'>, now = new Date()): boolean {
  return room.status === 'OPEN' && (!room.closesAt || room.closesAt > now);
}

/** Drops unknown items and invalid option keys. Never trust the browser's answers map. */
export function sanitizeAnswers(instrument: InstrumentId, raw: unknown): Answers {
  if (!raw || typeof raw !== 'object') return {};
  const valid = getValidAnswerKeys(instrument);
  const clean: Answers = {};
  for (const [itemId, value] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof value === 'string' && valid.get(itemId)?.has(value)) clean[itemId] = value;
  }
  return clean;
}

function isPastDeadline(attempt: Pick<Attempt, 'deadlineAt'>, now = Date.now()): boolean {
  return !!attempt.deadlineAt && now > attempt.deadlineAt.getTime() + GRACE_MS;
}

/** Scores and closes an attempt with the answers given. No-op if already submitted. */
async function finalize(attemptId: string, instrument: InstrumentId, answers: Answers): Promise<void> {
  const { result, scoringVersion } = scoreAttempt(instrument, answers);
  await db.attempt.updateMany({
    where: { id: attemptId, status: 'IN_PROGRESS' },
    data: {
      answers,
      result: JSON.parse(JSON.stringify(result)),
      scoringVersion,
      status: 'SUBMITTED',
      submittedAt: new Date(),
    },
  });
}

/** If the time limit ran out while the student was away, submit what was saved. */
export async function finalizeIfExpired(attempt: Attempt): Promise<Attempt> {
  if (attempt.status !== 'IN_PROGRESS' || !isPastDeadline(attempt)) return attempt;
  const instrument = attempt.instrument as InstrumentId;
  await finalize(attempt.id, instrument, sanitizeAnswers(instrument, attempt.answers));
  return db.attempt.findUniqueOrThrow({ where: { id: attempt.id } });
}

export async function startOrResumeAttempt(participantId: string, room: Room, instrument: InstrumentId): Promise<Attempt> {
  if (!room.instruments.includes(instrument)) throw new AttemptError('This test is not part of your room.');

  const existing = await db.attempt.findUnique({ where: { participantId_instrument: { participantId, instrument } } });
  if (existing) return finalizeIfExpired(existing);

  if (!isRoomAcceptingWork(room)) throw new AttemptError('This room is closed. Ask your counsellor to reopen it.');

  // Tests are taken in order: each one unlocks when every test before it is submitted.
  const order = orderedInstruments(room.instruments);
  const earlier = order.slice(0, order.indexOf(instrument));
  if (earlier.length) {
    const attempts = await Promise.all(
      (await db.attempt.findMany({ where: { participantId, instrument: { in: earlier } } })).map(finalizeIfExpired),
    );
    const blocking = earlier.find((id) => !attempts.some((a) => a.instrument === id && a.status === 'SUBMITTED'));
    if (blocking) throw new AttemptError(`Finish “${getMeta(blocking).title}” first.`);
  }

  const limit = getMeta(instrument).timeLimitMinutes;
  try {
    return await db.attempt.create({
      data: {
        participantId,
        instrument,
        deadlineAt: limit ? new Date(Date.now() + limit * 60_000) : null,
      },
    });
  } catch {
    // Two tabs raced to start the same test: the unique constraint picked a winner.
    return db.attempt.findUniqueOrThrow({ where: { participantId_instrument: { participantId, instrument } } });
  }
}

async function loadOwnAttempt(participantId: string, attemptId: string): Promise<Attempt> {
  const attempt = await db.attempt.findFirst({ where: { id: attemptId, participantId } });
  if (!attempt) throw new AttemptError('Test not found.');
  return attempt;
}

/** Autosave. The browser sends its whole answer map; last write wins. */
export async function saveAnswers(participantId: string, attemptId: string, raw: unknown): Promise<{ status: 'saved' | 'closed' }> {
  const attempt = await loadOwnAttempt(participantId, attemptId);
  if (attempt.status !== 'IN_PROGRESS') return { status: 'closed' };
  if (isPastDeadline(attempt)) {
    await finalizeIfExpired(attempt);
    return { status: 'closed' };
  }
  const answers = sanitizeAnswers(attempt.instrument as InstrumentId, raw);
  const { count } = await db.attempt.updateMany({
    where: { id: attempt.id, status: 'IN_PROGRESS' },
    data: { answers },
  });
  return { status: count ? 'saved' : 'closed' };
}

/** Submits the attempt and returns its instrument. */
export async function submitAttempt(participantId: string, attemptId: string, raw: unknown): Promise<InstrumentId> {
  const attempt = await loadOwnAttempt(participantId, attemptId);
  const instrument = attempt.instrument as InstrumentId;
  if (attempt.status !== 'IN_PROGRESS') return instrument;
  // After the deadline only what was saved in time counts.
  const late = isPastDeadline(attempt);
  const answers = late ? sanitizeAnswers(instrument, attempt.answers) : sanitizeAnswers(instrument, raw);
  if (MANDATORY.has(instrument) && !late) {
    const left = getValidAnswerKeys(instrument).size - Object.keys(answers).length;
    if (left > 0) {
      // Keep what they've done, but don't close the test.
      await db.attempt.updateMany({ where: { id: attempt.id, status: 'IN_PROGRESS' }, data: { answers } });
      throw new AttemptError(`Answer every question before submitting: ${left} still ${left === 1 ? 'needs' : 'need'} an answer.`);
    }
  }
  await finalize(attempt.id, instrument, answers);
  return instrument;
}

/** True when every test in the participant's room is submitted. */
export async function hasFinishedRoom(participantId: string, room: Pick<Room, 'instruments'>): Promise<boolean> {
  const ids = orderedInstruments(room.instruments);
  const done = await db.attempt.count({ where: { participantId, instrument: { in: ids }, status: 'SUBMITTED' } });
  return ids.length > 0 && done === ids.length;
}
