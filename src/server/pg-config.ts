import type { PoolConfig } from 'pg';
import { SUPABASE_ROOT_CA } from './supabase-ca';

/**
 * pg pool settings for a DATABASE_URL. For Supabase, TLS is verified against
 * the pinned Supabase root CA. (Any sslmode in the URL is dropped, because pg
 * would let it override this `ssl` object.)
 * No `server-only` import: prisma/seed.ts uses this too.
 */
export function pgConfig(databaseUrl: string): PoolConfig {
  const url = new URL(databaseUrl);
  if (!url.hostname.endsWith('.supabase.com') && !url.hostname.endsWith('.supabase.co')) {
    return { connectionString: databaseUrl };
  }
  for (const p of ['sslmode', 'sslrootcert', 'uselibpqcompat']) url.searchParams.delete(p);
  return {
    connectionString: url.toString(),
    ssl: { ca: SUPABASE_ROOT_CA, rejectUnauthorized: true },
    // Serverless: keep each instance's pool tiny; Supavisor does the real pooling.
    max: 3,
  };
}
