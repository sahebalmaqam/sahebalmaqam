import jwt from 'jsonwebtoken';
import { describe, it, expect } from 'vitest';
import { signToken, verifyToken, getAdminEmail, isSecureRequest } from '@/shared/lib/auth-constants';

describe('signToken / verifyToken', () => {
  it('signs and verifies a valid token', () => {
    const token = signToken({ userId: 'user-123' });
    const decoded = verifyToken(token);
    expect(decoded).not.toBeNull();
    expect(decoded!.userId).toBe('user-123');
  });

  it('includes exp claim (default 7 days)', () => {
    const token = signToken({ userId: 'u1' });
    const decoded = verifyToken(token);
    expect(decoded).not.toBeNull();
    expect(decoded!.exp).toBeDefined();
    const sevenDaysSec = 7 * 24 * 60 * 60;
    const nowSec = Math.floor(Date.now() / 1000);
    expect(decoded!.exp!).toBeGreaterThan(nowSec);
    expect(decoded!.exp!).toBeLessThanOrEqual(nowSec + sevenDaysSec + 10);
  });

  it('returns null for expired token', () => {
    const token = signToken({ userId: 'u1' }, -10);
    const decoded = verifyToken(token);
    expect(decoded).toBeNull();
  });

  it('returns null for tampered token', () => {
    const token = signToken({ userId: 'u1' });
    const tampered = token.slice(0, -5) + 'XXXXX';
    const decoded = verifyToken(tampered);
    expect(decoded).toBeNull();
  });

  it('returns null for token signed with wrong secret', () => {
    const badToken = jwt.sign({ userId: 'u1' }, 'wrong-secret', { algorithm: 'HS256', expiresIn: '1h' });
    const decoded = verifyToken(badToken);
    expect(decoded).toBeNull();
  });

  it('rejects non-HS256 algorithms', () => {
    const algToken = jwt.sign({ userId: 'u1' }, process.env.JWT_SECRET!, { algorithm: 'HS512', expiresIn: '1h' });
    const decoded = verifyToken(algToken);
    expect(decoded).toBeNull();
  });
});

describe('getAdminEmail', () => {
  it('returns the configured admin email', () => {
    expect(getAdminEmail()).toBe('admin@test.com');
  });
});

describe('isSecureRequest', () => {
  it('returns true when protocol is https', () => {
    const headers = new Headers();
    expect(isSecureRequest(headers, 'https:')).toBe(true);
  });

  it('returns false when protocol is http and no forwarded proto', () => {
    const headers = new Headers();
    expect(isSecureRequest(headers, 'http:')).toBe(false);
  });

  it('returns true when x-forwarded-proto is https', () => {
    const headers = new Headers();
    headers.set('x-forwarded-proto', 'https');
    expect(isSecureRequest(headers)).toBe(true);
  });

  it('does not trust x-forwarded-ssl header', () => {
    const headers = new Headers();
    headers.set('x-forwarded-ssl', 'on');
    expect(isSecureRequest(headers, 'http:')).toBe(false);
  });

  it('does not trust front-end-https header', () => {
    const headers = new Headers();
    headers.set('front-end-https', 'on');
    expect(isSecureRequest(headers, 'http:')).toBe(false);
  });
});
