# Career Clarity

Counsellor-run career assessments. A counsellor creates a **room**, picks the assessments, and gets a **room code**. Students join from any device with the code plus their name and roll number. No student accounts are needed. Answers are saved as they go, scored on the server, and shown to the counsellor as a printable report.

Assessments: Interest Record (R. P. Singh), EPPS personal preferences, Work Values, and five DAT aptitude subtests (verbal, numerical, abstract, spatial, mechanical).

## Stack

Next.js 16 (App Router, Server Actions) · React 19 · Prisma 7 + PostgreSQL · Tailwind CSS 4 · Zod · Vitest

## Getting started

```bash
npm install
cp .env.example .env          # then set ADMIN_EMAIL / ADMIN_PASSWORD
npm run db:up                 # Postgres in Docker on :5433  (or: npx prisma dev, see below)
npm run db:migrate            # create tables
npm run db:seed               # create the first admin from .env
npm run dev                   # http://localhost:3000
```

**No Docker?** Run `npx prisma dev --name careerclarity --detach`. It starts a local Postgres and prints a `DATABASE_URL` to put in `.env`.

Sign in at `/counsellor/login` with the admin account. To add counsellors, go to **Team → Invite**: you get a single-use link to send them (there's no email service yet).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` / `build` / `start` | Next.js |
| `npm test` | Vitest: content integrity, scoring, room codes, ranking |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:migrate` / `db:deploy` / `db:seed` / `db:studio` | Prisma |

## How it fits together

```
src/
  instruments/          the assessments
    catalog.ts          metadata only, safe for the browser
    content/*.json      items + answer keys + EPPS scale key (server-only)
    content.ts          strips keys before anything reaches the browser
    scoring.ts          pure scoring functions (unit-tested)
    SCORING-SOURCES.md  where each key/norm came from, and what's missing
  server/               server-only domain logic
    auth/               counsellor sessions, student device sessions, tokens
    attempts.ts         start / autosave / submit, deadlines, expiry
    rooms.ts            room codes, ownership, progress
  app/
    page.tsx            landing: enter a room code
    join/               student joins a room
    test/               student home, test runner, own results
    counsellor/         sign in, rooms, live progress, reports, team (admin)
    invite/[token]/     accept a counsellor invite
    api/attempts/…      autosave endpoint (works with keepalive on tab close)
  components/           UI primitives and the shared report
prisma/schema.prisma    User, Session, Invite, Room, Participant, Attempt
```

### Rules the design depends on

- **Answer keys never leave the server.** `getPublicItems()` is the only way items reach the browser, and a test asserts it never contains `answer`, `scale`, `factor` or `explanation`.
- **The server is the source of truth.** Rooms, answers, deadlines and scores all live in Postgres. The browser keeps a localStorage backup only to survive network drops.
- **Time limits are enforced on the server.** A timed attempt is refused after its deadline plus 30 s of grace, and is automatically scored from its saved answers.
- **Students are identified by roll number within a room.** Rejoining with the same name and roll number resumes, and signs out the old device. A different name with a taken roll number is refused.
- **Counsellors see only their own rooms.** Admins see all rooms. Every room action re-checks ownership.
- Sessions and invite tokens are stored as SHA-256 hashes. Passwords use bcrypt. Login, join and invite acceptance are rate-limited in Postgres, so the limits hold across serverless instances.

## Scoring: known limits

See [src/instruments/SCORING-SOURCES.md](src/instruments/SCORING-SOURCES.md). In short:

- **EPPS:** the scale key was rebuilt from item content and the test's design: every ordered pair of scales appears exactly once, with 15 consistency repeats. All of it is verified by tests. Items 8 and 23 differ from the standard answer-sheet layout and are scored by content. No norms were supplied, so scores are shown relative to the student's other needs.
- **Interest Record:** raw scores out of 48 per area. The stanine conversion table was missing from the supplied manual.
- **DAT:** levels come from the supplied 5-band scoring table. A raw score of 0 counts as Low, and the overlapping boundary (18) goes to the lower band.
- **Work Values:** lists the values rated "always important". The instrument has no numeric scoring.

Bump `SCORING_VERSION` in `scoring.ts` whenever keys or rules change. Every stored result records the version that produced it.

## Deployment

Production runs on Vercel (region `bom1`) with Supabase Postgres in Mumbai. Production secrets live in `.env.supabase` (git-ignored). Don't name it `.env.production.local`: `next start` loads that file, and a local server would then talk to the production database.

To migrate production, run `npx prisma migrate deploy` with `DATABASE_URL` set to the `MIGRATE_URL` value from `.env.supabase` (the session pooler, port 5432). Then deploy with `npx vercel deploy --prod`.

## Not in the repo

`docs/` holds the original test manuals. They are copyrighted, so they're git-ignored and stay local.
