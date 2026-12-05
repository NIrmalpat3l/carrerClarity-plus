import 'server-only';
import { headers } from 'next/headers';

/** Public origin for links people share (join links, invites). APP_URL wins; else the request's host. */
export async function baseUrl(): Promise<string> {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, '');
  const h = await headers();
  return `${h.get('x-forwarded-proto') ?? 'http'}://${h.get('host')}`;
}
