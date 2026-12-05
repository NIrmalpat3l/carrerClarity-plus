import { describe, expect, it } from 'vitest';
import { cx } from './ui';

describe('cx', () => {
  it('lets a caller override component defaults', () => {
    expect(cx('bg-surface border', 'bg-navy')).toBe('border bg-navy');
    expect(cx('shadow-[var(--shadow-card)]', 'shadow-[var(--shadow-lift)]')).toBe('shadow-[var(--shadow-lift)]');
    expect(cx('h-10 px-4', 'h-12')).toBe('px-4 h-12');
  });
});
