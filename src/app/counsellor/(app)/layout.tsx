import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { requireCounsellor } from '@/server/auth/counsellor';
import { Logo } from '@/components/ui';
import { SubmitButton } from '@/components/client';
import { logoutAction } from '../login/actions';

export default async function CounsellorLayout({ children }: { children: React.ReactNode }) {
  const user = await requireCounsellor();
  return (
    <div className="min-h-dvh">
      <header className="no-print sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-5 py-3 sm:px-8">
          <Logo compact href="/counsellor" />
          <nav className="flex gap-1 text-sm">
            <Link href="/counsellor" className="rounded-md px-3 py-1.5 font-medium text-ink-soft hover:bg-subtle hover:text-ink">
              Rooms
            </Link>
            {user.role === 'ADMIN' && (
              <Link href="/counsellor/team" className="rounded-md px-3 py-1.5 font-medium text-ink-soft hover:bg-subtle hover:text-ink">
                Team
              </Link>
            )}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-right text-sm sm:block">
              <span className="block font-medium leading-tight">{user.name}</span>
              <span className="block text-xs text-muted">{user.role === 'ADMIN' ? 'Administrator' : 'Counsellor'}</span>
            </span>
            <form action={logoutAction}>
              <SubmitButton variant="ghost" size="sm">
                <LogOut className="size-4" aria-hidden />
                <span className="sr-only sm:not-sr-only">Sign out</span>
              </SubmitButton>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">{children}</main>
    </div>
  );
}
