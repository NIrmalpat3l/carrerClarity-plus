import { describe, expect, it } from 'vitest';
import { CODE_ALPHABET, formatRoomCode, generateRoomCode, normalizeRoomCode } from './room-code';

describe('room codes', () => {
  it('generates 6 characters from the unambiguous alphabet', () => {
    for (let i = 0; i < 500; i++) {
      const code = generateRoomCode();
      expect(code).toMatch(new RegExp(`^[${CODE_ALPHABET}]{6}$`));
      expect(code).not.toMatch(/[01OIL]/);
    }
  });

  it('skips biased bytes instead of wrapping them', () => {
    // 248+ would bias toward the first letters if taken modulo 31; they must be rejected.
    const bytes = [255, 250, 248, 0, 1, 2, 3, 4, 5];
    const code = generateRoomCode(() => Uint8Array.from(bytes));
    expect(code).toBe('ABCDEF');
  });

  it('normalises typed input and formats for display', () => {
    expect(normalizeRoomCode(' abc-def ')).toBe('ABCDEF');
    expect(formatRoomCode('ABCDEF')).toBe('ABC-DEF');
  });
});
