import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/server/auth/counsellor';
import { Card, Logo } from '@/components/ui';
import { LoginForm } from './login-form';

export const metadata: Metadata = { title: 'Counsellor sign in' };

export default async function LoginPage() {
  if (await getCurrentUser()) redirect('/counsellor');
  return (
    <div className="flex min-h-dvh flex-col items-center px-5 py-8">
      <Logo />
      <Card className="mt-10 w-full max-w-sm p-7 sm:p-8">
        <h1 className="text-xl font-semibold tracking-tight">Counsellor sign in</h1>
        <p className="mt-1.5 mb-6 text-sm text-muted">Accounts are created by invitation from your administrator.</p>
        <LoginForm />
      </Card>
    </div>
  );
}
