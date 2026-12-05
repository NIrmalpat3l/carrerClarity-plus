import 'server-only';

export const COUNSELLOR_COOKIE = 'cc_session';
export const STUDENT_COOKIE = 'cc_student';

export const COUNSELLOR_SESSION_DAYS = 30;
export const STUDENT_SESSION_DAYS = 7;

export function cookieOptions(days: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: days * 24 * 60 * 60,
  };
}
