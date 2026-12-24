'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, CloudOff, Grid3x3, Loader2, Timer, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from 'react';
import type { InstrumentFamily } from '@/instruments/catalog';
import type { PublicItem } from '@/instruments/types';
import { Button, buttonClass, cx } from '@/components/ui';
import { MathText } from '@/components/math-text';
import { submitTestAction } from '../actions';

type Answers = Record<string, string>;
type SaveState = 'idle' | 'saving' | 'saved' | 'offline';

const AUTOSAVE_DELAY_MS = 1200;
// Long enough to see the choice register, short enough not to feel like waiting.
/** Pause after choosing before the next question appears, so the choice is seen to register. */
const AUTO_ADVANCE_MS = 90;
/** Aptitude questions take longer to answer; a slightly longer pause shows which option was picked. */
const APTITUDE_ADVANCE_MS = 250;

export function Runner({
  attemptId,
  family,
  title,
  instructions,
  items,
  initialAnswers,
  deadline,
  mandatory = false,
}: {
  attemptId: string;
  family: InstrumentFamily;
  title: string;
  instructions: string;
  items: PublicItem[];
  initialAnswers: Answers;
  deadline: string | null;
  /** Every question must be answered before the test can be submitted. */
  mandatory?: boolean;
}) {
  const backupKey = `cc-attempt-${attemptId}`;
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [index, setIndex] = useState(() => {
    const firstOpen = items.findIndex((it) => !initialAnswers[String(it.id)]);
    return firstOpen === -1 ? 0 : firstOpen;
  });
  // Timed sections showed their directions before the timer started, so they skip this.
  const [showIntro, setShowIntro] = useState(!deadline && Object.keys(initialAnswers).length === 0);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [submitting, startSubmit] = useTransition();
  const answersRef = useRef(answers);
  const dirty = useRef(false);
  // Once submitting, autosave stops; a late 'closed' reply must not navigate away and hide the confirmation.
  const submittingRef = useRef(false);
  const advanceMs = family === 'aptitude' ? APTITUDE_ADVANCE_MS : AUTO_ADVANCE_MS;

  const item = items[index];

  // Fetch this and the next two questions' figures in the background so they appear instantly.
  useEffect(() => {
    for (const next of items.slice(index, index + 3)) {
      for (const src of [next.image, ...next.options.map((o) => o.image)]) {
        if (src) new window.Image().src = src;
      }
    }
  }, [index, items]);
  const answeredCount = useMemo(() => items.filter((it) => answers[String(it.id)]).length, [answers, items]);
  const unanswered = items.length - answeredCount;

  // Recover answers made while offline (kept in localStorage) on first load.
  useEffect(() => {
    try {
      const backup = JSON.parse(localStorage.getItem(backupKey) ?? 'null') as Answers | null;
      if (backup && Object.keys(backup).length > Object.keys(initialAnswers).length) {
        setAnswers({ ...initialAnswers, ...backup });
        dirty.current = true;
      }
    } catch {
      /* ignore corrupt backup */
    }
  }, [backupKey, initialAnswers]);

  const save = useCallback(
    async (keepalive = false) => {
      if (!dirty.current || submittingRef.current) return;
      dirty.current = false;
      setSaveState('saving');
      try {
        const res = await fetch(`/api/attempts/${attemptId}/answers`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answers: answersRef.current }),
          keepalive,
        });
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as { status: 'saved' | 'closed' };
        if (submittingRef.current) return;
        if (data.status === 'closed') {
          window.location.assign('/test'); // Time ran out or the test was already submitted.
          return;
        }
        setSaveState('saved');
      } catch {
        dirty.current = true;
        setSaveState('offline');
      }
    },
    [attemptId],
  );

  // Debounced autosave + local backup on every change.
  useEffect(() => {
    answersRef.current = answers;
    try {
      localStorage.setItem(backupKey, JSON.stringify(answers));
    } catch {
      /* storage full or disabled */
    }
    if (!dirty.current) return;
    const t = setTimeout(() => void save(), AUTOSAVE_DELAY_MS);
    return () => clearTimeout(t);
  }, [answers, backupKey, save]);

  // Retry while offline, and flush when the tab is hidden or closed.
  useEffect(() => {
    const retry = setInterval(() => dirty.current && void save(), 10_000);
    const onHide = () => document.visibilityState === 'hidden' && void save(true);
    const onOnline = () => void save();
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('online', onOnline);
    return () => {
      clearInterval(retry);
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('online', onOnline);
    };
  }, [save]);

  const submit = useCallback(() => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitError(null);
    startSubmit(async () => {
      const result = await submitTestAction(attemptId, answersRef.current);
      // Only reached when the server refused (e.g. unanswered questions); success redirects.
      if (result?.error) {
        submittingRef.current = false;
        setSubmitError(result.error);
        setConfirming(true);
        return;
      }
      localStorage.removeItem(backupKey);
    });
  }, [attemptId, backupKey]);

  const choose = useCallback(
    (key: string) => {
      if (!item) return;
      dirty.current = true;
      setAnswers((prev) => ({ ...prev, [String(item.id)]: key }));
      // Move on from the question that was answered; a second quick click must not skip a question.
      if (index < items.length - 1) setTimeout(() => setIndex((i) => (i === index ? i + 1 : i)), advanceMs);
    },
    [advanceMs, index, item, items.length],
  );

  // Keyboard: 1–5 or A–E pick an option, arrows move.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (showIntro || confirming || showMap || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(i + 1, items.length - 1));
      else if (e.key === 'ArrowLeft') setIndex((i) => Math.max(i - 1, 0));
      else if (item) {
        // The 0–4 rating scale is chosen with the matching digit, Same/Different with S or D; other tests use 1–5 or A–E.
        const n =
          family === 'riasec' || isSameDifferent(item)
            ? item.options.findIndex((o) => o.key === e.key.toUpperCase())
            : /^[1-9]$/.test(e.key)
              ? Number(e.key) - 1
              : 'abcde'.indexOf(e.key.toLowerCase());
        const option = item.options[n];
        if (n >= 0 && option) choose(option.key);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [choose, confirming, item, items.length, showIntro, showMap]);

  if (!item) return null;
  const selected = answers[String(item.id)];
  const isLast = index === items.length - 1;
  const firstUnanswered = items.findIndex((it) => !answers[String(it.id)]);
  const blocked = mandatory && unanswered > 0;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          <Link href="/test" className={buttonClass('ghost', 'sm', 'px-2')} aria-label="Back to your tests (progress is saved)">
            <X className="size-5" aria-hidden />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{title}</p>
            <p className="text-xs text-muted">
              Question {index + 1} of {items.length} · {answeredCount} answered
            </p>
          </div>
          <SaveIndicator state={saveState} />
          {deadline && <Countdown deadline={deadline} onExpire={submit} />}
          <Button variant="secondary" size="sm" onClick={() => setShowMap(true)} aria-label="Question map">
            <Grid3x3 className="size-4" aria-hidden />
          </Button>
        </div>
        <div className="h-1 bg-subtle">
          <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${(answeredCount / items.length) * 100}%` }} />
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:py-10">
        <Question item={item} family={family} selected={selected} onChoose={choose} />
      </main>

      <footer className="sticky bottom-0 border-t border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <Button variant="secondary" onClick={() => setIndex((i) => Math.max(i - 1, 0))} disabled={index === 0}>
            <ArrowLeft className="size-4" aria-hidden /> Back
          </Button>
          {isLast || answeredCount === items.length ? (
            <Button onClick={() => setConfirming(true)}>
              Finish test <Check className="size-4" aria-hidden />
            </Button>
          ) : (
            <Button variant={selected ? 'primary' : 'secondary'} onClick={() => setIndex((i) => Math.min(i + 1, items.length - 1))}>
              {selected ? 'Next' : 'Skip'} <ArrowRight className="size-4" aria-hidden />
            </Button>
          )}
        </div>
      </footer>

      {showIntro && (
        <Dialog title={title} onClose={() => setShowIntro(false)}>
          <p className="text-[15px] leading-relaxed text-ink-soft">{instructions}</p>
          <ul className="mt-4 space-y-1.5 text-sm text-muted">
            <li>• Choosing an answer takes you to the next question. Use Back to change an answer.</li>
            <li>• Your answers save automatically. You can close this page and come back.</li>
            {deadline && <li>• The timer keeps running even if you leave.</li>}
            {mandatory && <li>• Every question must be answered before you can submit.</li>}
            <li className="hidden sm:list-item">• Keyboard: press {family === 'riasec' ? '0–4' : '1–5'} to choose, ← → to move.</li>
          </ul>
          <Button size="lg" className="mt-6 w-full" onClick={() => setShowIntro(false)}>
            Begin
          </Button>
        </Dialog>
      )}

      {showMap && (
        <Dialog title="Question map" onClose={() => setShowMap(false)}>
          <p className="mb-4 text-sm text-muted">
            {answeredCount} answered · {unanswered} left. Tap a number to jump to it.
          </p>
          <div className="grid max-h-[50vh] grid-cols-8 gap-1.5 overflow-y-auto sm:grid-cols-10">
            {items.map((it, i) => (
              <button
                key={it.id}
                type="button"
                onClick={() => {
                  setIndex(i);
                  setShowMap(false);
                }}
                className={cx(
                  'aspect-square rounded-md text-xs font-semibold transition-colors',
                  i === index && 'ring-2 ring-accent ring-offset-1',
                  answers[String(it.id)] ? 'bg-navy text-white' : 'bg-subtle text-ink-soft hover:bg-line',
                )}
                aria-label={`Question ${i + 1}${answers[String(it.id)] ? ', answered' : ', not answered'}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </Dialog>
      )}

      {confirming && (
        <Dialog title="Submit this test?" onClose={() => !submitting && setConfirming(false)}>
          {submitError && <p className="mb-3 text-[15px] font-medium text-danger">{submitError}</p>}
          {blocked ? (
            <p className="text-[15px] text-ink-soft">
              Every question needs an answer before you can submit. <b className="text-warn">{unanswered} still to answer</b>: they are grey in the
              question map.
            </p>
          ) : unanswered > 0 ? (
            <p className="text-[15px] text-ink-soft">
              You have <b className="text-warn">{unanswered} unanswered</b> {unanswered === 1 ? 'question' : 'questions'}. You can’t change
              answers after submitting.
            </p>
          ) : (
            <p className="text-[15px] text-ink-soft">All questions answered. You can’t change answers after submitting.</p>
          )}
          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={() => setConfirming(false)} disabled={submitting}>
              Keep working
            </Button>
            {blocked ? (
              <Button
                onClick={() => {
                  setConfirming(false);
                  setSubmitError(null);
                  setIndex(firstUnanswered);
                }}
              >
                Go to first unanswered
              </Button>
            ) : (
              <Button onClick={submit} disabled={submitting}>
                {submitting && <Loader2 className="size-4 animate-spin" aria-hidden />} Submit
              </Button>
            )}
          </div>
        </Dialog>
      )}
    </div>
  );
}

function Question({
  item,
  family,
  selected,
  onChoose,
}: {
  item: PublicItem;
  family: InstrumentFamily;
  selected: string | undefined;
  onChoose: (key: string) => void;
}) {
  const imageOptions = item.options.some((o) => o.image);
  // Options of a diagram question are drawn in the diagram, so the buttons carry only their letter.
  const letterOnly = item.options.every((o) => !o.text && !o.image);
  const sameDifferent = isSameDifferent(item);
  const heading =
    family === 'interest'
      ? 'Which would you rather do?'
      : family === 'personality' || family === 'pps'
        ? 'Which is more like you?'
        : family === 'riasec'
          ? 'How much would you enjoy this activity?'
          : null;

  return (
    <fieldset key={item.id} className="animate-[fadein_.12s_ease-out]">
      <legend className="mb-6 w-full">
        {heading && <span className="block text-sm font-medium text-muted">{heading}</span>}
        {item.prompt && (
          // pre-wrap: some prompts run over several lines, and in Same/Different items spacing can be the difference.
          <span className="mt-1 block whitespace-pre-wrap text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
            <MathText text={item.prompt} />
          </span>
        )}
        {item.detail && <span className="mt-1.5 block text-[15px] text-muted">{item.detail}</span>}
      </legend>

      {item.image && (
        <div className="mb-6 overflow-hidden rounded-xl border border-line bg-white p-3">
          <Image src={item.image} alt="Question figure" width={1260} height={405} className="mx-auto h-auto max-h-[50vh] w-full object-contain" unoptimized />
        </div>
      )}

      <div className={cx('grid gap-3', imageOptions ? 'grid-cols-2 sm:grid-cols-5' : letterOnly ? 'grid-cols-4' : sameDifferent ? 'grid-cols-2' : family === 'values' ? 'sm:grid-cols-3' : family === 'riasec' ? 'sm:grid-cols-5' : '')}>
        {item.options.map((o, i) => {
          const active = selected === o.key;
          // Label by position, not by the stored key: a flipped PPS pair shows booklet B as option A.
          const label = family === 'values' ? String(i + 1) : family === 'riasec' || sameDifferent ? o.key : 'ABCDEFGH'[i];
          return (
            <label
              key={o.key}
              className={cx(
                'group relative flex cursor-pointer gap-3.5 rounded-xl border bg-surface p-4 transition-all sm:p-5',
                (imageOptions || letterOnly) && 'flex-col items-center p-3',
                active ? 'border-navy ring-2 ring-navy/15 shadow-sm' : 'border-line-strong hover:border-ink-soft hover:bg-subtle/50',
              )}
            >
              <input type="radio" name={`q-${item.id}`} value={o.key} checked={active} onChange={() => onChoose(o.key)} className="sr-only" />
              <span
                className={cx(
                  'grid size-7 shrink-0 place-items-center rounded-full border text-xs font-bold transition-colors',
                  active ? 'border-navy bg-navy text-white' : 'border-line-strong text-ink-soft group-hover:border-ink-soft',
                )}
                aria-hidden
              >
                {label}
              </span>
              {o.image ? (
                <Image src={o.image} alt={`Option ${label}`} width={160} height={160} className="h-auto max-h-28 w-auto object-contain" unoptimized />
              ) : letterOnly ? (
                <span className="sr-only">Option {label}</span>
              ) : (
                <span className="self-center text-[15px] leading-relaxed sm:text-base"><MathText text={o.text ?? ''} /></span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Perceptual Speed items 1–16: answered S (Same) or D (Different). */
function isSameDifferent(item: PublicItem): boolean {
  return item.options.map((o) => o.key).join('') === 'SD';
}

function SaveIndicator({ state }: { state: SaveState }) {
  if (state === 'idle') return null;
  // Icon-only on phones (where most students are); the offline warning always keeps its text.
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted" role="status" aria-live="polite">
      {state === 'saving' && (
        <>
          <Loader2 className="size-3.5 animate-spin" aria-hidden /> <span className="sr-only sm:not-sr-only">Saving</span>
        </>
      )}
      {state === 'saved' && (
        <>
          <Check className="size-3.5 text-success" aria-hidden /> <span className="sr-only sm:not-sr-only">Saved</span>
        </>
      )}
      {state === 'offline' && (
        <span className="inline-flex items-center gap-1.5 font-medium text-warn">
          <CloudOff className="size-3.5" aria-hidden /> Offline<span className="hidden sm:inline">, retrying</span>
        </span>
      )}
    </span>
  );
}

function Countdown({ deadline, onExpire }: { deadline: string; onExpire: () => void }) {
  const end = useMemo(() => new Date(deadline).getTime(), [deadline]);
  const [now, setNow] = useState(() => Date.now());
  const fired = useRef(false);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const left = Math.max(0, Math.round((end - now) / 1000));
  useEffect(() => {
    if (left === 0 && !fired.current) {
      fired.current = true;
      onExpire();
    }
  }, [left, onExpire]);

  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, '0');
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-sm font-semibold tabular-nums',
        left <= 60 ? 'bg-danger-soft text-danger' : left <= 300 ? 'bg-warn-soft text-warn' : 'bg-subtle text-ink',
      )}
      role="timer"
      aria-label={`${mm} minutes ${ss} seconds left`}
    >
      <Timer className="size-3.5" aria-hidden /> {mm}:{ss}
    </span>
  );
}

function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 grid place-items-end bg-navy-deep/40 p-0 backdrop-blur-[2px] sm:place-items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-lg rounded-t-2xl bg-surface p-6 shadow-[var(--shadow-lift)] sm:rounded-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-3 text-lg font-semibold tracking-tight">{title}</h2>
        {children}
      </div>
    </div>
  );
}
