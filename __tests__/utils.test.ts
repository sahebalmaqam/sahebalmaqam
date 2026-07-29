import { describe, it, expect } from 'vitest';
import { cn, toArabicNumeral } from '@/shared/lib/utils';

describe('cn', () => {
  it('merges class names', () => {
    const result = cn('text-red-500', 'text-blue-500');
    expect(result).toBe('text-blue-500');
  });

  it('handles conditional classes', () => {
    const result = cn('base', false && 'hidden', 'extra');
    expect(result).toContain('base');
    expect(result).toContain('extra');
    expect(result).not.toContain('hidden');
  });

  it('returns empty string for no args', () => {
    expect(cn()).toBe('');
  });
});

describe('toArabicNumeral', () => {
  it('converts digits to Arabic', () => {
    expect(toArabicNumeral(123)).toBe('١٢٣');
  });

  it('converts string digits', () => {
    expect(toArabicNumeral('456')).toBe('٤٥٦');
  });

  it('handles zero', () => {
    expect(toArabicNumeral(0)).toBe('٠');
  });

  it('preserves non-digit characters', () => {
    expect(toArabicNumeral('abc')).toBe('abc');
  });
});
