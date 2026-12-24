import { timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { baseUrl } from '@/server/base-url';
import { rateLimit } from '@/server/rate-limit';
import { startCounsellorSession } from '@/server/auth/counsellor';
import { type GoogleError, GOOGLE_STATE_COOKIE, GOOGLE_VERIFIER_COOKIE, counsellorForGoogle, googleProfile, isGoogleConfigured } from '@/server/auth/google';

const fail = (code: GoogleError) => redirect(`/counsellor/login?error=${code}`);

/** Google sends the counsellor back here. Only invited or existing counsellors get a session. */
export async function GET(request: Request) {
  if (!isGoogleConfigured()) redirect('/counsellor/login');
  if (!(await rateLimit('login', 10, 15 * 60_000))) fail('limit');

  const params = new URL(request.url).searchParams;
  const jar = await cookies();
  const state = jar.get(GOOGLE_STATE_COOKIE)?.value ?? '';
  const verifier = jar.get(GOOGLE_VERIFIER_COOKIE)?.value ?? '';
  jar.delete({ name: GOOGLE_STATE_COOKIE, path: '/counsellor/login' });
  jar.delete({ name: GOOGLE_VERIFIER_COOKIE, path: '/counsellor/login' });

  if (params.get('error')) fail('cancelled');
  const returned = params.get('state') ?? '';
  const code = params.get('code');
  // The state must match the one we set, or this could be a forged sign-in.
  if (!code || !state || !verifier || returned.length !== state.length || !timingSafeEqual(Buffer.from(returned), Buffer.from(state))) {
    fail('expired');
  }

  let userId: string | null = null;
  try {
    userId = await counsellorForGoogle(await googleProfile(await baseUrl(), code!, verifier));
  } catch {
    fail('failed');
  }
  if (!userId) fail('denied');

  await startCounsellorSession(userId!);
  redirect('/counsellor');
}
