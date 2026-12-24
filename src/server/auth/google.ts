import 'server-only';
import { createHash } from 'node:crypto';
import { db } from '../db';
import { hashPassword } from './password';
import { newToken } from './tokens';

/**
 * "Sign in with Google" for counsellors: OAuth 2.0 authorization code flow with PKCE.
 * Google only proves who someone is. Whether they get in is still decided here: only an
 * active counsellor with that email, or a pending invite for it, is let in. No open sign-up.
 *
 * Needs GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET (Google Cloud console, OAuth client of type
 * "Web application", redirect URI <site>/counsellor/login/google/callback). Without them the
 * button is hidden.
 */

const AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const USERINFO_URL = 'https://openidconnect.googleapis.com/v1/userinfo';

export const GOOGLE_STATE_COOKIE = 'cc_google_state';
export const GOOGLE_VERIFIER_COOKIE = 'cc_google_verifier';
export const GOOGLE_CALLBACK_PATH = '/counsellor/login/google/callback';

/** Messages for ?error= on the login page. Codes only, so the URL can't put arbitrary text on the page. */
export const GOOGLE_ERRORS = {
  limit: 'Too many sign-in attempts. Try again in 15 minutes.',
  cancelled: 'Google sign-in was cancelled.',
  expired: 'Google sign-in expired. Please try again.',
  failed: 'Google sign-in failed. Please try again.',
  denied: 'This Google account has no counsellor access. Ask your administrator to invite this email address.',
} as const;
export type GoogleError = keyof typeof GOOGLE_ERRORS;

export function isGoogleConfigured(): boolean {
  return !!process.env.GOOGLE_CLIENT_ID && !!process.env.GOOGLE_CLIENT_SECRET;
}

/** The URL to send the counsellor to, plus the state and PKCE verifier to keep in short-lived cookies. */
export function googleAuthRequest(origin: string): { url: string; state: string; verifier: string } {
  const state = newToken();
  const verifier = newToken();
  const challenge = createHash('sha256').update(verifier).digest('base64url');
  const url = new URL(AUTH_URL);
  url.search = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!,
    redirect_uri: origin + GOOGLE_CALLBACK_PATH,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
    prompt: 'select_account',
  }).toString();
  return { url: url.toString(), state, verifier };
}

export interface GoogleProfile {
  email: string;
  name: string;
}

/** Exchanges the code for tokens and reads the verified email. Throws if anything is off. */
export async function googleProfile(origin: string, code: string, verifier: string): Promise<GoogleProfile> {
  const tokenRes = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      code,
      code_verifier: verifier,
      grant_type: 'authorization_code',
      redirect_uri: origin + GOOGLE_CALLBACK_PATH,
    }),
  });
  if (!tokenRes.ok) throw new Error(`token exchange failed (${tokenRes.status})`);
  const { access_token } = (await tokenRes.json()) as { access_token?: string };
  if (!access_token) throw new Error('no access token');

  // Read the profile straight from Google over TLS, so the ID token needs no local verification.
  const infoRes = await fetch(USERINFO_URL, { headers: { Authorization: `Bearer ${access_token}` } });
  if (!infoRes.ok) throw new Error(`userinfo failed (${infoRes.status})`);
  const info = (await infoRes.json()) as { email?: string; email_verified?: boolean; name?: string };
  if (!info.email || info.email_verified !== true) throw new Error('email not verified');
  return { email: info.email.trim().toLowerCase(), name: info.name?.trim() || info.email.split('@')[0] };
}

/**
 * The counsellor this Google account may sign in as: an active user with the same email, or a
 * new account created from a pending invite (which is then used up). Null if neither exists.
 */
export async function counsellorForGoogle(profile: GoogleProfile): Promise<string | null> {
  const existing = await db.user.findUnique({ where: { email: profile.email } });
  if (existing) return existing.active ? existing.id : null;

  const invite = await db.invite.findFirst({
    where: { email: profile.email, acceptedAt: null, expiresAt: { gt: new Date() } },
    orderBy: { createdAt: 'desc' },
  });
  if (!invite) return null;

  // No password: the account signs in with Google (a random, never-shown password fills the column).
  const passwordHash = await hashPassword(newToken());
  try {
    return await db.$transaction(async (tx) => {
      const claimed = await tx.invite.updateMany({ where: { id: invite.id, acceptedAt: null }, data: { acceptedAt: new Date() } });
      if (claimed.count === 0) throw new Error('used');
      const user = await tx.user.create({ data: { email: profile.email, name: profile.name, role: invite.role, passwordHash } });
      return user.id;
    });
  } catch {
    // A parallel sign-in claimed the invite first; it created the account.
    const user = await db.user.findUnique({ where: { email: profile.email } });
    return user?.active ? user.id : null;
  }
}
