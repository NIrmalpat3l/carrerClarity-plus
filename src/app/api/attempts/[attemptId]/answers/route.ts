import { NextResponse, type NextRequest } from 'next/server';
import { getCurrentParticipant } from '@/server/auth/student';
import { AttemptError, saveAnswers } from '@/server/attempts';

/**
 * Autosave endpoint. A route handler (not a Server Action) so the browser can
 * flush answers with `fetch(..., { keepalive: true })` when the tab closes.
 */
export async function POST(request: NextRequest, { params }: { params: Promise<{ attemptId: string }> }) {
  // CSRF: the cookie is SameSite=Lax, and we also require a same-origin request.
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== request.headers.get('host')) {
    return NextResponse.json({ error: 'Bad origin' }, { status: 403 });
  }

  const participant = await getCurrentParticipant();
  if (!participant) return NextResponse.json({ error: 'Not signed in' }, { status: 401 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
  if (JSON.stringify(body).length > 50_000) return NextResponse.json({ error: 'Too large' }, { status: 413 });

  const { attemptId } = await params;
  try {
    const result = await saveAnswers(participant.id, attemptId, (body as { answers?: unknown })?.answers);
    return NextResponse.json(result);
  } catch (e) {
    if (e instanceof AttemptError) return NextResponse.json({ error: e.message }, { status: 404 });
    throw e;
  }
}
