import type { Metadata } from 'next';
import Link from 'next/link';
import { findUsableInvite } from '@/server/invites';
import { Card, Logo } from '@/components/ui';
import { AcceptForm } from './accept-form';

export const metadata: Metadata = { title: 'Accept invitation' };

export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const invite = await findUsableInvite(token);

  return (
    <div className="flex min-h-dvh flex-col items-center px-5 py-8">
      <Logo />
      <Card className="mt-10 w-full max-w-sm p-7 sm:p-8">
        {invite ? (
          <>
            <h1 className="text-xl font-semibold tracking-tight">Set up your account</h1>
            <p className="mt-1.5 mb-6 text-sm text-muted">
              You’ve been invited as {invite.role === 'ADMIN' ? 'an administrator' : 'a counsellor'} with <b className="text-ink">{invite.email}</b>.
            </p>
            <AcceptForm token={token} />
          </>
        ) : (
          <>
            <h1 className="text-xl font-semibold tracking-tight">Invite not valid</h1>
            <p className="mt-2 text-sm text-muted">This link has expired or has already been used. Ask your administrator for a new invite.</p>
            <Link href="/counsellor/login" className="mt-6 inline-block text-sm font-semibold underline-offset-4 hover:underline">
              Go to sign in
            </Link>
          </>
        )}
      </Card>
    </div>
  );
}
