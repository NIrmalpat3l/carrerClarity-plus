import 'server-only';
import { headers } from 'next/headers';
import { db } from './db';

export async function clientIp(): Promise<string> {
  const h = await headers();
  // Vercel overwrites x-forwarded-for with the real client address, so the first entry is trustworthy there.
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'local';
}

/**
 * Fixed-window limiter stored in Postgres, so it holds across serverless
 * instances. One atomic upsert per call: starts a new window when the old one
 * has expired, otherwise increments. Returns true while under the limit.
 */
export async function rateLimit(scope: string, limit: number, windowMs: number): Promise<boolean> {
  const key = `${scope}:${await clientIp()}`;
  const rows = await db.$queryRaw<{ count: number }[]>`
    INSERT INTO "RateLimit" ("key", "count", "resetAt")
    VALUES (${key}, 1, now() + make_interval(secs => ${windowMs / 1000}))
    ON CONFLICT ("key") DO UPDATE SET
      "count"   = CASE WHEN "RateLimit"."resetAt" <= now() THEN 1 ELSE "RateLimit"."count" + 1 END,
      "resetAt" = CASE WHEN "RateLimit"."resetAt" <= now() THEN now() + make_interval(secs => ${windowMs / 1000}) ELSE "RateLimit"."resetAt" END
    RETURNING "count"`;

  // Occasionally sweep expired windows so the table stays small.
  if (Math.random() < 0.01) await db.rateLimit.deleteMany({ where: { resetAt: { lt: new Date(Date.now() - 86_400_000) } } });

  return Number(rows[0]?.count ?? 0) <= limit;
}
