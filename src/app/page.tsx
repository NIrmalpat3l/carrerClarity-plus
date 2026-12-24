import Link from 'next/link';
import { ArrowRight, ClipboardList, KeyRound, LineChart } from 'lucide-react';
import { Card, Logo, buttonClass, inputClass } from '@/components/ui';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Logo />
        <Link href="/counsellor/login" className={buttonClass('ghost', 'md')}>
          Counsellor sign in
        </Link>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-5 pb-16 pt-6 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-12">
        <section>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-accent-ink">Career assessments for schools</p>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-navy-deep sm:text-5xl lg:text-6xl">
            One room code.
            <br />
            <em className="font-display font-medium text-accent-ink">Clear</em> direction for every student.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Counsellors set up a test room in a minute. Students join from any device with the code. Interest, personality,
            values and aptitude answers are saved as they go, ready to export.
          </p>

          <ol className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              { icon: ClipboardList, title: 'Create a room', text: 'Pick the assessments for your class.' },
              { icon: KeyRound, title: 'Share the code', text: 'Students join with no account needed.' },
              { icon: LineChart, title: 'Export results', text: 'Every answer in one Excel file per room.' },
            ].map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface text-navy shadow-[var(--shadow-card)] ring-1 ring-line">
                  <Icon className="size-4.5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold">
                    <span className="text-muted">{i + 1}.</span> {title}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <Card className="p-7 sm:p-9 shadow-[var(--shadow-lift)]">
          <h2 className="text-xl font-semibold tracking-tight">Taking a test?</h2>
          <p className="mt-1.5 text-sm text-muted">Enter the room code your counsellor gave you.</p>
          <form action="/join" method="get" className="mt-6 space-y-4">
            <label className="block">
              <span className="sr-only">Room code</span>
              <input
                name="code"
                required
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                placeholder="ABC-DEF"
                className={`${inputClass} h-14 text-center font-mono text-2xl uppercase tracking-[0.3em] placeholder:tracking-[0.3em]`}
              />
            </label>
            <button type="submit" className={buttonClass('primary', 'lg', 'w-full')}>
              Continue <ArrowRight className="size-4" aria-hidden />
            </button>
          </form>
          <p className="mt-6 border-t border-line pt-5 text-sm text-muted">
            Counsellor?{' '}
            <Link href="/counsellor/login" className="font-semibold text-ink underline-offset-4 hover:underline">
              Sign in to manage rooms
            </Link>
          </p>
        </Card>
      </main>

      <footer className="border-t border-line py-6 text-center text-xs text-muted">© {new Date().getFullYear()} Career Clarity</footer>
    </div>
  );
}
