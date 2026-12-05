import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MathText } from './math-text';

const html = (text: string) => renderToStaticMarkup(<MathText text={text} />);
const fractions = (text: string) => html(text).match(/role="math" aria-label="[^"]*\/[^"]*"/g)?.length ?? 0;

describe('MathText', () => {
  it('leaves prose alone', () => {
    expect(html('Which is GREATER than one?')).toBe('Which is GREATER than one?');
    expect(html('and/or 2,480,739 divided by 20')).not.toContain('role="math"');
  });

  it('stacks simple fractions', () => {
    expect(fractions('1/5 + 3/4')).toBe(2);
    expect(fractions('(4/L = L/36)')).toBe(2);
    expect(fractions('−5/4')).toBe(1);
  });

  it('nests fractions under a main fraction bar', () => {
    const out = html('(1/2 + 1/4) / (1/2 + 1/2) =');
    expect(out).toContain('aria-label="(1/2 + 1/4) / (1/2 + 1/2)"');
    expect(fractions('(1/2 + 1/4) / (1/2 + 1/2) =')).toBe(5);
    expect(html('(84.189 × 1.99) / 6.889 rounded')).toContain('aria-label="(84.189 × 1.99) / 6.889"');
  });

  it('draws radicals and keeps decimals intact', () => {
    expect(html('√36')).toContain('aria-label="square root of 36"');
    expect(html('0.6')).toBe('0.6');
  });

  it('sets column sums in a monospace block without the fences', () => {
    const out = html('What number?\n\n```\n  24J4\n+ 2JJ7\n------\n  54J1\n```');
    expect(out).toContain('font-mono');
    expect(out).not.toContain('```');
    expect(out).toContain('──────');
  });

  it('drops inline backticks', () => {
    expect(html('`√100   9   √64   7   ?`')).not.toContain('`');
  });
});
