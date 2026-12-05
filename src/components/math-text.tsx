import { Fragment, type ReactNode } from 'react';
import { cx } from './ui';

/**
 * Renders question text with light math typesetting:
 *   ```…```            column sums (addition / subtraction set out in rows)
 *   `…`                inline sequences, spaced out
 *   (a + b) / (c + d)  a stacked fraction whose parts can hold fractions
 *   3/4, L/36          small stacked fractions
 *   √64                a radical with a bar over the number
 * Plain prose passes through unchanged. Pure rendering: safe in server and client components.
 */
export function MathText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const blocks = text.split(/```\n?([\s\S]*?)\n?```/);
  blocks.forEach((chunk, i) => {
    if (i % 2 === 1) {
      parts.push(
        <span
          key={i}
          className="my-3 block w-fit whitespace-pre rounded-lg border border-line bg-subtle px-5 py-3 font-mono text-lg font-semibold leading-relaxed tracking-[0.15em]"
        >
          {chunk.replace(/^-+$/gm, (d) => '─'.repeat(d.length))}
        </span>,
      );
      return;
    }
    const trimmed = chunk.replace(/^\n+|\n+$/g, '');
    if (trimmed) parts.push(<Fragment key={i}>{inlineCode(trimmed)}</Fragment>);
  });
  return <>{parts}</>;
}

function inlineCode(text: string): ReactNode[] {
  return text.split(/`([^`]+)`/).map((chunk, i) =>
    i % 2 === 1 ? (
      <span key={i} className="my-2 block font-semibold [word-spacing:0.6em]">
        {formula(chunk)}
      </span>
    ) : (
      <Fragment key={i}>{formula(chunk)}</Fragment>
    ),
  );
}

const unwrap = (s: string) => (/^\(([^()]*)\)$/.test(s) ? s.slice(1, -1) : s);

// A spaced slash between two groups/numbers is a main fraction bar: "(1/2 + 1/4) / (1/2 + 1/2)".
const BIG_FRACTION = /(\([^()]*\)|\d+(?:\.\d+)?)\s+\/\s+(\([^()]*\)|\d+(?:\.\d+)?)/;
// An unspaced slash between single numbers or letters: "3/4", "L/36", "−5/4".
const SMALL_FRACTION = /(?<![\w.])(\d+|[A-Za-z])\/(\d+|[A-Za-z])(?![\w.])/;
const ROOT = /√(\d+(?:\.\d+)?)/;

function formula(text: string): ReactNode[] {
  for (const [re, render] of [
    [BIG_FRACTION, (m: RegExpExecArray) => <Fraction num={formula(unwrap(m[1]))} den={formula(unwrap(m[2]))} label={m[0]} big />],
    [SMALL_FRACTION, (m: RegExpExecArray) => <Fraction num={m[1]} den={m[2]} label={m[0]} />],
    [ROOT, (m: RegExpExecArray) => <Root value={m[1]} />],
  ] as const) {
    const m = re.exec(text);
    if (m) {
      return [
        ...formula(text.slice(0, m.index)),
        <Fragment key={`${m.index}-${m[0]}`}>{render(m)}</Fragment>,
        ...formula(text.slice(m.index + m[0].length)),
      ];
    }
  }
  return text ? [text] : [];
}

function Fraction({ num, den, label, big }: { num: ReactNode; den: ReactNode; label: string; big?: boolean }) {
  return (
    <span role="math" aria-label={label} className={cx('mx-0.5 inline-flex flex-col items-center align-middle leading-tight', big ? 'text-[1em]' : 'text-[0.88em]')}>
      <span aria-hidden className={cx('border-b-[1.5px] border-current px-1 text-center', big ? 'pb-1' : 'pb-px')}>
        {num}
      </span>
      <span aria-hidden className={cx('px-1 text-center', big ? 'pt-1' : 'pt-px')}>
        {den}
      </span>
    </span>
  );
}

function Root({ value }: { value: string }) {
  return (
    <span role="math" aria-label={`square root of ${value}`} className="inline-flex items-baseline whitespace-nowrap">
      <span aria-hidden>√</span>
      <span aria-hidden className="border-t-[1.5px] border-current pl-px">
        {value}
      </span>
    </span>
  );
}
