import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { ButtonLink, PageHeader } from '@/components/ui';
import { RoomForm } from './room-form';

export const metadata: Metadata = { title: 'New room' };

export default function NewRoomPage() {
  return (
    <>
      <ButtonLink href="/counsellor" variant="ghost" size="sm" className="mb-4 -ml-3">
        <ArrowLeft className="size-4" aria-hidden /> Rooms
      </ButtonLink>
      <PageHeader title="Create a room" description="Choose what your students will take. You’ll get a code to share as soon as you create it." />
      <RoomForm />
    </>
  );
}
