'use client';

import { Check, Copy, Loader2, Printer } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import { buttonClass } from './ui';

export function SubmitButton({
  children,
  pendingText,
  variant = 'primary',
  size = 'md',
  className,
}: {
  children: ReactNode;
  pendingText?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={buttonClass(variant, size, className)}>
      {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {pending && pendingText ? pendingText : children}
    </button>
  );
}

export function CopyButton({ value, label = 'Copy', className }: { value: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={buttonClass('secondary', 'sm', className)}
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
    >
      {copied ? <Check className="size-4 text-success" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  );
}

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className={buttonClass('secondary', 'md', 'no-print')}>
      <Printer className="size-4" aria-hidden /> Print / save PDF
    </button>
  );
}

/** Asks before running a destructive form action. */
export function ConfirmSubmit({ message, children, variant = 'danger', size = 'sm' }: { message: string; children: ReactNode; variant?: 'danger' | 'secondary' | 'ghost'; size?: 'sm' | 'md' }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={buttonClass(variant, size)}
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
    >
      {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
