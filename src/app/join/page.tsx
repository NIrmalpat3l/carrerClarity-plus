import type { Metadata } from 'next';
import Link from 'next/link';
import { getCurrentParticipant } from '@/server/auth/student';
import { formatRoomCode, normalizeRoomCode } from '@/lib/room-code';
import { Card, Logo, buttonClass } from '@/components/ui';
import { JoinForm } from './join-form';

export const metadata: Metadata = { title: 'Join a room' };

export default async function JoinPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code = '' } = await searchParams;
  const normalized = normalizeRoomCode(code);
  const current = await getCurrentParticipant();

  return (
    <div className="flex min-h-dvh flex-col items-center px-5 py-8">
      <Logo />
      <Card className="mt-10 w-full max-w-md p-7 sm:p-8">
        <h1 className="text-xl font-semibold tracking-tight">Join your test room</h1>
        <p className="mt-1.5 mb-6 text-sm text-muted">Your counsellor will see your answers under this name and roll number.</p>

        {current && (
          <div className="mb-6 rounded-lg border border-line bg-subtle p-4 text-sm">
            <p>
              You’re already in <b>{current.room.name}</b> as <b>{current.name}</b>.
            </p>
            <Link href="/test" className={buttonClass('secondary', 'sm', 'mt-3')}>
              Continue there
            </Link>
          </div>
        )}

        <JoinForm code={normalized ? formatRoomCode(normalized) : ''} />
      </Card>
    </div>
  );
}
