# Career Clarity

Counsellor-run career assessments. A counsellor creates a **room**, picks the assessments, and gets a **room code**. Students join from any device with the code plus their name and roll number. No student accounts are needed. Answers are saved as they go and scored on the server. The counsellor gets one combined PDF report per student: aptitude, interest and personality profiles, plus a stream recommendation for after Class 10.

Assessments: the Career Clarity Plus battery (Aptitude Test in 5 timed sections, Career Interest Schedule RIASEC-60, Personal Preference Schedule PPS-105), plus Interest Record (R. P. Singh), EPPS personal preferences and Work Values. A counsellor can download each room's raw answers as an Excel file in the Career Clarity Plus 4-sheet export format.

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

**Sign in with Google (optional).** Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` (see `.env.example`) and the login page shows a Google button. It only admits a Google account whose verified email belongs to an active counsellor, or has a pending invite (the invite is then used up and the account created with no usable password). Anyone else is refused. In the Google Cloud console, create an OAuth client of type *Web application* with the redirect URI `<site>/counsellor/login/google/callback`, for production and for `http://localhost:3000`.

**Reports are switched off** (`REPORTS_ENABLED` in `src/report/enabled.ts`) for the norm study: no report screen or PDF for students or counsellors. Counsellors see progress per student and download the room's Excel export. Set it to `true` to bring reports back.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` / `build` / `start` | Next.js |
| `npm test` | Vitest: content integrity, scoring, room codes, ranking |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:migrate` / `db:deploy` / `db:seed` / `db:studio` | Prisma |
| `node scripts/simulate-students.mjs "<join link>" --students 50` | Load test: simulated students join a room and take every test (first option each time), then print response times. Needs `npx playwright install chromium` once. Delete the room afterwards. |

## How it fits together

```
src/
  instruments/          the assessments
    catalog.ts          metadata only, safe for the browser
    content/*.json      items + answer keys + EPPS scale key (server-only)
    content.ts          strips keys before anything reaches the browser
    scoring.ts          pure scoring functions (unit-tested)
    SCORING-SOURCES.md  where each key/norm came from, and what's missing
  report/               the combined report
    config/*.json       rules and wording, generated from the counsellor's workbooks
    build.ts            scores -> report model, including the stream engine (unit-tested)
    pdf.tsx             the A4 PDF (react-pdf); fonts and logo in assets/
  export/room-export.ts the per-room 4-sheet Excel export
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
- **Nothing is randomised.** RIASEC-60 and PPS-105 are shown in the fixed order from the Career Clarity Plus shuffled config (the same for every student); every other test is in booklet order. Answers are stored by booklet item number and booklet option, so a flipped PPS pair (booklet B shown as screen option A) is stored and exported in booklet A/B terms. Options are labelled by position on screen.
- **Tests are taken in order** (`INSTRUMENT_IDS` in `catalog.ts`): Aptitude sections 1–5, RIASEC-60, PPS-105, then the older tests. Each unlocks when the one before it is submitted, so a finished aptitude section can't be reopened. A timed section shows its directions and examples first; its timer starts on **Start section**. RIASEC-60 and PPS-105 can't be submitted until every question is answered. After the last test in the room the student is signed out (`/done`), ready for the next student on a lab computer.
- **Excel export** (`src/export/room-export.ts`, room page → Download Excel): `Student_Master`, `Aptitude_Raw` (Q1–Q71), `Interest_Raw` (Q1–Q60), `Personality_Raw` (P1–P105), headers exactly as in the template, one row per student sorted by roll number (= `Student_ID`). Only submitted tests are exported; unanswered items are truly blank cells.
- **The server is the source of truth.** Rooms, answers, deadlines and scores all live in Postgres. The browser keeps a localStorage backup only to survive network drops.
- **Time limits are enforced on the server.** A timed attempt is refused after its deadline plus 30 s of grace, and is automatically scored from its saved answers.
- **Students are identified by roll number within a room.** Rejoining with the same name and roll number resumes, and signs out the old device. A different name with a taken roll number is refused.
- **Counsellors see only their own rooms.** Admins see all rooms. Every room action re-checks ownership.
- Sessions and invite tokens are stored as SHA-256 hashes. Passwords use bcrypt. Login, join and invite acceptance are rate-limited in Postgres, so the limits hold across serverless instances.

## Scoring and the report

The counsellor's Excel workbooks in `docs/` define the scoring, the report wording and the stream engine. `scripts/import-report-config.py` copies them into `src/report/config/` (`pip install openpyxl`, then `python scripts/import-report-config.py`). Rerun it whenever a workbook changes, then `npm test`. The Career Clarity Plus tests come from Word files instead: `python scripts/import-cc-tests.py` (RIASEC and PPS, with the fixed order from the shuffled config) and `python scripts/import-cc-aptitude.py` (`pip install python-docx`). Details and open items are in [src/instruments/SCORING-SOURCES.md](src/instruments/SCORING-SOURCES.md).

- Reports are rebuilt from the stored answers each time they're opened, so rule changes reach every student.
- A report is **held** when the personality consistency score is below 10/15. The counsellor still sees it, but the student can't open it, even if the room shows results to students.
- The aptitude page shows raw scores without bands, and the stream recommendation is switched off, until there are norms for the Career Clarity Plus Aptitude Test (see SCORING-SOURCES.md).
- `node --import tsx scripts/render-sample-report.tsx out.pdf` renders a report from the sample scores, to check the layout.

Bump `SCORING_VERSION` in `scoring.ts` whenever item keys change.

## Deployment

Production runs on Vercel (region `bom1`) with Supabase Postgres in Mumbai. Production secrets live in `.env.supabase` (git-ignored). Don't name it `.env.production.local`: `next start` loads that file, and a local server would then talk to the production database.

To migrate production, run `npx prisma migrate deploy` with `DATABASE_URL` set to the `MIGRATE_URL` value from `.env.supabase` (the session pooler, port 5432). Then deploy with `npx vercel deploy --prod`.

## Not in the repo

`docs/` holds the original test manuals. They are copyrighted, so they're git-ignored and stay local.
