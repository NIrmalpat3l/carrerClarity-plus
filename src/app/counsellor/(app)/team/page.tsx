import type { Metadata } from 'next';
import { db } from '@/server/db';
import { requireAdmin } from '@/server/auth/counsellor';
import { Badge, Card, PageHeader } from '@/components/ui';
import { SubmitButton } from '@/components/client';
import { revokeInviteAction, setUserActiveAction } from './actions';
import { InviteForm } from './invite-form';

export const metadata: Metadata = { title: 'Team' };

export default async function TeamPage() {
  const admin = await requireAdmin();
  const [users, invites] = await Promise.all([
    db.user.findMany({ orderBy: { createdAt: 'asc' }, include: { _count: { select: { rooms: true } } } }),
    db.invite.findMany({ where: { acceptedAt: null }, orderBy: { createdAt: 'desc' } }),
  ]);
  const now = new Date();

  return (
    <>
      <PageHeader eyebrow="Administration" title="Team" description="Invite counsellors. Each counsellor sees only their own rooms; administrators see all rooms." />

      <Card className="mb-8 p-6">
        <h2 className="mb-4 font-semibold">Invite someone</h2>
        <InviteForm />
      </Card>

      {invites.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 font-semibold">Pending invites</h2>
          <Card className="divide-y divide-line">
            {invites.map((inv) => (
              <div key={inv.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
                <span className="flex-1 font-medium">{inv.email}</span>
                <Badge>{inv.role === 'ADMIN' ? 'Administrator' : 'Counsellor'}</Badge>
                {inv.expiresAt < now ? <Badge tone="danger">Expired</Badge> : <span className="text-muted">Expires {inv.expiresAt.toLocaleDateString('en-IN')}</span>}
                <form action={revokeInviteAction}>
                  <input type="hidden" name="inviteId" value={inv.id} />
                  <SubmitButton variant="ghost" size="sm">
                    Revoke
                  </SubmitButton>
                </form>
              </div>
            ))}
          </Card>
        </section>
      )}

      <section>
        <h2 className="mb-3 font-semibold">Members</h2>
        <Card className="divide-y divide-line">
          {users.map((u) => (
            <div key={u.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5 text-sm">
              <div className="min-w-48 flex-1">
                <p className="font-medium">
                  {u.name} {u.id === admin.id && <span className="text-muted">(you)</span>}
                </p>
                <p className="text-muted">{u.email}</p>
              </div>
              <span className="text-muted">{u._count.rooms} rooms</span>
              <Badge tone={u.role === 'ADMIN' ? 'navy' : 'neutral'}>{u.role === 'ADMIN' ? 'Administrator' : 'Counsellor'}</Badge>
              {!u.active && <Badge tone="danger">Deactivated</Badge>}
              {u.id !== admin.id && (
                <form action={setUserActiveAction}>
                  <input type="hidden" name="userId" value={u.id} />
                  <input type="hidden" name="active" value={String(!u.active)} />
                  <SubmitButton variant={u.active ? 'ghost' : 'secondary'} size="sm">
                    {u.active ? 'Deactivate' : 'Reactivate'}
                  </SubmitButton>
                </form>
              )}
            </div>
          ))}
        </Card>
      </section>
    </>
  );
}
