/**
 * Creates the first administrator from ADMIN_EMAIL / ADMIN_PASSWORD in .env.
 * Safe to re-run: an existing account is left untouched.
 */
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';
import { pgConfig } from '../src/server/pg-config';

const db = new PrismaClient({ adapter: new PrismaPg(pgConfig(process.env.DATABASE_URL!)) });

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || 'Administrator';

  if (!email || !password) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env before seeding.');
  if (password.length < 10) throw new Error('ADMIN_PASSWORD must be at least 10 characters.');

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin ${email} already exists — nothing to do.`);
    return;
  }
  await db.user.create({ data: { email, name, role: 'ADMIN', passwordHash: await bcrypt.hash(password, 12) } });
  console.log(`Created admin ${email}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
