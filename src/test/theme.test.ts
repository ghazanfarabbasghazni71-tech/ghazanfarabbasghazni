import { describe, expect, it } from 'vitest';
import { resolveTheme } from '@/lib/theme';

describe('Portfolio theme preference', () => {
  it('defaults to dark without a saved preference', () => {
    expect(resolveTheme(null)).toBe('dark');
    expect(resolveTheme('system')).toBe('dark');
  });
  it('honors the chosen light or dark theme', () => {
    expect(resolveTheme('light')).toBe('light');
    expect(resolveTheme('dark')).toBe('dark');
  });
});