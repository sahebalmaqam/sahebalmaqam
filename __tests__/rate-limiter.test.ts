import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';

describe('checkRateLimit', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('allows requests within the limit', async () => {
    const result = await checkRateLimit('test-user', 3, 60_000);
    expect(result.allowed).toBe(true);
    expect(result.remaining).toBe(2);
    expect(result.retryAfter).toBe(0);
  });

  it('blocks requests exceeding the limit', async () => {
    const id = 'test-block-user';
    await checkRateLimit(id, 2, 60_000);
    await checkRateLimit(id, 2, 60_000);
    const result = await checkRateLimit(id, 2, 60_000);
    expect(result.allowed).toBe(false);
    expect(result.remaining).toBe(0);
    expect(result.retryAfter).toBeGreaterThan(0);
  });

  it('resets after the window expires', async () => {
    const id = 'test-reset-user';
    await checkRateLimit(id, 1, 60_000);
    const blocked = await checkRateLimit(id, 1, 60_000);
    expect(blocked.allowed).toBe(false);

    vi.advanceTimersByTime(61_000);
    const allowed = await checkRateLimit(id, 1, 60_000);
    expect(allowed.allowed).toBe(true);
  });

  it('sanitizes long identifiers', async () => {
    const longId = 'x'.repeat(300);
    const result = await checkRateLimit(longId, 5, 60_000);
    expect(result.allowed).toBe(true);
  });

  it('tracks different identifiers independently', async () => {
    await checkRateLimit('user-a', 1, 60_000);
    const resultB = await checkRateLimit('user-b', 1, 60_000);
    expect(resultB.allowed).toBe(true);
  });
});

describe('getClientIp', () => {
  it('returns last non-private IP from x-forwarded-for', () => {
    const headers = new Headers({ 'x-forwarded-for': '10.0.0.1, 192.168.1.1, 5.6.7.8' });
    expect(getClientIp(headers)).toBe('5.6.7.8');
  });

  it('returns unknown when no headers', () => {
    const headers = new Headers();
    expect(getClientIp(headers)).toBe('unknown');
  });

  it('trims whitespace from IPs', () => {
    const headers = new Headers({ 'x-forwarded-for': '  1.2.3.4  ' });
    expect(getClientIp(headers)).toBe('1.2.3.4');
  });

  it('prefers x-forwarded-for public IP over x-real-ip (Trust-First)', () => {
    const headers = new Headers({ 'x-real-ip': '1.2.3.4', 'x-forwarded-for': '5.6.7.8' });
    expect(getClientIp(headers)).toBe('5.6.7.8');
  });

  it('returns last valid IP (prefers rightmost x-forwarded-for)', () => {
    const headers = new Headers({ 'x-forwarded-for': '5.6.7.8, 9.10.11.12' });
    expect(getClientIp(headers)).toBe('9.10.11.12');
  });
});
