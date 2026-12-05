import Image from 'next/image';
import Link from 'next/link';
import clsx, { type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';
import type { ComponentProps, ReactNode } from 'react';

// Later classes win over a component's defaults (e.g. <Card className="bg-navy">).
// Teach tailwind-merge our custom shadow/radius tokens so they also dedupe.
const merge = extendTailwindMerge({
  extend: { classGroups: { shadow: [{ shadow: [(v: string) => v.startsWith('[var(--shadow')] }] } },
});
export const cx = (...inputs: ClassValue[]) => merge(clsx(inputs));

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap';
const buttonVariants: Record<Variant, string> = {
  primary: 'bg-navy text-white hover:bg-navy-deep shadow-sm',
  secondary: 'bg-surface text-ink border border-line-strong hover:border-ink-soft hover:bg-subtle',
  ghost: 'text-ink-soft hover:text-ink hover:bg-subtle',
  danger: 'bg-surface text-danger border border-danger/30 hover:bg-danger-soft',
};
const buttonSizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
};

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cx(buttonBase, buttonVariants[variant], buttonSizes[size], className);
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ComponentProps<'button'> & { variant?: Variant; size?: Size }) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}

export function Card({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cx('rounded-[var(--radius-card)] border border-line bg-surface shadow-[var(--shadow-card)]', className)} {...props} />;
}

export function Badge({
  tone = 'neutral',
  className,
  ...props
}: ComponentProps<'span'> & { tone?: 'neutral' | 'accent' | 'success' | 'warn' | 'danger' | 'navy' }) {
  const tones = {
    neutral: 'bg-subtle text-ink-soft',
    accent: 'bg-accent-soft text-accent-ink',
    success: 'bg-success-soft text-success',
    warn: 'bg-warn-soft text-warn',
    danger: 'bg-danger-soft text-danger',
    navy: 'bg-navy text-white',
  };
  return <span className={cx('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold', tones[tone], className)} {...props} />;
}

export function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string[] | string;
  children: ReactNode;
}) {
  const message = Array.isArray(error) ? error[0] : error;
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
      {message ? (
        <span className="mt-1.5 block text-sm text-danger">{message}</span>
      ) : hint ? (
        <span className="mt-1.5 block text-sm text-muted">{hint}</span>
      ) : null}
    </label>
  );
}

export const inputClass =
  'block w-full h-11 rounded-lg border border-line-strong bg-surface px-3.5 text-[15px] text-ink placeholder:text-muted/70 focus:border-navy focus:outline-none focus:ring-3 focus:ring-navy/10 aria-invalid:border-danger';

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input className={cx(inputClass, className)} {...props} />;
}

export function Alert({ tone = 'danger', children }: { tone?: 'danger' | 'success' | 'warn' | 'info'; children: ReactNode }) {
  const tones = {
    danger: 'bg-danger-soft text-danger border-danger/20',
    success: 'bg-success-soft text-success border-success/20',
    warn: 'bg-warn-soft text-warn border-warn/20',
    info: 'bg-subtle text-ink-soft border-line',
  };
  return (
    <div role={tone === 'danger' ? 'alert' : 'status'} className={cx('rounded-lg border px-4 py-3 text-sm', tones[tone])}>
      {children}
    </div>
  );
}

export function Logo({ href = '/', compact = false }: { href?: string; compact?: boolean }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5 text-ink" aria-label="Career Clarity home">
      <Image src="/logo/career-clarity-mark-square-128.png" alt="" width={compact ? 28 : 34} height={compact ? 28 : 34} className="rounded-md" priority />
      <span className={cx('tracking-tight', compact ? 'text-base' : 'text-lg')}>
        Career <b className="font-bold text-accent-ink">Clarity</b>
      </span>
    </Link>
  );
}

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: ReactNode; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.14em] text-accent-ink">{eyebrow}</p>}
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-[15px] text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function EmptyState({ icon, title, children, action }: { icon?: ReactNode; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <Card className="flex flex-col items-center px-6 py-14 text-center">
      {icon && <div className="mb-4 grid size-12 place-items-center rounded-full bg-subtle text-ink-soft">{icon}</div>}
      <h2 className="text-lg font-semibold">{title}</h2>
      {children && <p className="mt-1.5 max-w-md text-sm text-muted">{children}</p>}
      {action && <div className="mt-6">{action}</div>}
    </Card>
  );
}

export function Meter({ value, max, tone = 'navy', label }: { value: number; max: number; tone?: 'navy' | 'accent' | 'muted'; label?: string }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  const tones = { navy: 'bg-navy', accent: 'bg-accent', muted: 'bg-line-strong' };
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-subtle" role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={label}>
      <div className={cx('h-full rounded-full', tones[tone])} style={{ width: `${pct}%` }} />
    </div>
  );
}
