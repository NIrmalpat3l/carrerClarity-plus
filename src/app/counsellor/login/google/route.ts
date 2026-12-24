import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { baseUrl } from '@/server/base-url';
import { GOOGLE_STATE_COOKIE, GOOGLE_VERIFIER_COOKIE, googleAuthRequest, isGoogleConfigured } from '@/server/auth/google';

/** Starts "Sign in with Google": remembers state and PKCE verifier for 10 minutes, then goes to Google. */
export async function GET() {
  if (!isGoogleConfigured()) redirect('/counsellor/login');
  const { url, state, verifier } = googleAuthRequest(await baseUrl());
  const jar = await cookies();
  const options = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' as const, path: '/counsellor/login', maxAge: 600 };
  jar.set(GOOGLE_STATE_COOKIE, state, options);
  jar.set(GOOGLE_VERIFIER_COOKIE, verifier, options);
  redirect(url);
}
