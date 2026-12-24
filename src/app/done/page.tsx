import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import { ButtonLink, Card, Logo } from '@/components/ui';

export const metadata: Metadata = { title: 'All done' };

/** Shown after a student submits their last test. They have already been signed out. */
export default function DonePage() {
  return (
    <div className="flex min-h-dvh flex-col items-center px-5 py-8">
      <Logo />
      <Card className="mt-10 w-full max-w-md p-7 text-center sm:p-8">
        <CheckCircle2 className="mx-auto size-10 text-success" aria-hidden />
        <h1 className="mt-4 text-xl font-semibold tracking-tight">All tests submitted. Thank you!</h1>
        <p className="mt-2 text-sm text-muted">
          Your answers are saved with your counsellor, who will go through your results with you. You have been signed out, so this computer is ready for
          the next student.
        </p>
        <ButtonLink href="/" variant="secondary" className="mt-6">
          Back to the start
        </ButtonLink>
      </Card>
    </div>
  );
}
