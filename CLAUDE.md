# Career Clarity — notes for Claude

Read README.md first for the architecture.

- **Next.js 16 and Prisma 7 are newer than most training data.** Before using a Next API, check the bundled docs in `node_modules/next/dist/docs/` (index: `llms.txt`). Middleware is now `proxy.ts`, and `params`/`searchParams`/`cookies()` are async. Use the Prisma skills in `.claude/skills/` (Prisma 7 needs the `@prisma/adapter-pg` driver adapter, `prisma.config.ts`, and a client generated into `src/generated/prisma`).
- **Never send answer keys to the browser.** Items reach client components only through `getPublicItems()`. Scoring happens only in `src/instruments/scoring.ts`, called from the server.
- **Don't put attempts in the per-request `cache()`** (`getCurrentParticipant`). A Server Action and the page it redirects to share that cache, so the data would be stale. Use `getAttempts()`.
- **Forms** use `useActionState`. Return `values` (see `echo()` in `src/lib/validation.ts`) on error, or React's post-action form reset wipes what the user typed.
- **Class overrides:** `cx()` runs tailwind-merge, so `<Card className="bg-navy">` replaces the card's default background. Always use `cx`, never string concatenation.
- **Colour:** brand orange `accent` (#f86000) fails contrast as text. Use `text-accent-ink` for orange text, and navy for primary buttons.
- **Tests:** `npm test` goes through `scripts/vitest.mjs`, which uppercases the Windows drive letter. Calling `vitest` directly from a lowercase `d:\` path breaks with "failed to find the current suite".
- `docs/` holds copyrighted test manuals: never commit it.
