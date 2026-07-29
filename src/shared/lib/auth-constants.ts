import jwt from 'jsonwebtoken';
import type { JwtPayload } from 'jsonwebtoken';
import { z } from 'zod';
import { logger } from '@/shared/lib/logger';

export const passwordSchema = z
  .string()
  .min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل')
  .max(128, 'كلمة المرور يجب أن لا تتجاوز 128 حرفاً')
  .regex(/[A-Z]/, 'كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل')
  .regex(/[a-z]/, 'كلمة المرور يجب أن تحتوي على حرف صغير واحد على الأقل')
  .regex(/[0-9]/, 'كلمة المرور يجب أن تحتوي على رقم واحد على الأقل');

const ALLOWED_ALGORITHM = 'HS256' as const;

const MIN_JWT_SECRET_BYTES = 32;

export function getJWTSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is required');
  }
  if (Buffer.byteLength(secret, 'utf8') < MIN_JWT_SECRET_BYTES) {
    throw new Error(
      `JWT_SECRET must be at least ${MIN_JWT_SECRET_BYTES} bytes (got ${Buffer.byteLength(secret, 'utf8')})`
    );
  }
  return secret;
}

export function signToken(payload: Record<string, unknown>, expiresInSec: number = 7 * 24 * 60 * 60): string {
  return jwt.sign(payload, getJWTSecret(), { expiresIn: expiresInSec, algorithm: ALLOWED_ALGORITHM });
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    const decoded = jwt.verify(token, getJWTSecret(), {
      algorithms: [ALLOWED_ALGORITHM],
    }) as JwtPayload;
    return decoded;
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) return null;
    if (err instanceof jwt.NotBeforeError) return null;
    logger.warn('[auth-constants] verifyToken failed');
    return null;
  }
}

// صلاحيات المدير: أي حساب يطابق هذا البريد يُمنح تلقائياً اشتراك premium عند
// تسجيل الدخول (انظر auth/login و auth/register). يجب تعريف ADMIN_EMAIL في
// متغيرات البيئة (.env) على الخادم؛ لا توجد قيمة افتراضية لمنع التسلل.
export function getAdminEmail(): string | null {
  const email = process.env.ADMIN_EMAIL;
  if (!email) {
    logger.warn('[auth-constants] ADMIN_EMAIL is not set in environment variables');
    return null;
  }
  return email;
}

export function isSecureRequest(headers: Headers, protocol?: string): boolean {
  if (protocol === 'https:' || headers.get('x-forwarded-proto') === 'https') {
    return true;
  }
  return false;
}

export async function getAuthUserId(): Promise<string | null> {
  try {
    const { cookies } = await import('next/headers');
    const cookieStore = await cookies();
    const token = cookieStore.get('auth-token')?.value;
    if (!token) return null;
    const decoded = verifyToken(token);
    if (!decoded || typeof decoded.userId !== 'string') return null;
    if (typeof decoded.tv === 'number') {
      const { db } = await import('@/shared/lib/db');
      const user = await db.user.findUnique({ where: { id: decoded.userId }, select: { tokenVersion: true } });
      if (!user || user.tokenVersion !== decoded.tv) return null;
    }
    return decoded.userId;
  } catch { return null; }
}

export async function getUserId(): Promise<string | null> {
  return getAuthUserId();
}

export async function setAuthCookie(token: string, secure: boolean): Promise<void> {
  const { cookies } = await import('next/headers');
  const cookieStore = await cookies();
  cookieStore.set('auth-token', token, {
    httpOnly: true,
    secure,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60,
    path: '/',
  });
}

export async function requireAuth(): Promise<string> {
  const userId = await getAuthUserId();
  if (!userId) throw new AuthError('UNAUTHORIZED', 401);
  return userId;
}

export async function requireSubscription(): Promise<string> {
  const userId = await requireAuth();
  const { db } = await import('@/shared/lib/db');
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { subscriptionStatus: true, subscriptionTier: true, subscriptionExpiry: true },
  });
  if (!user || user.subscriptionStatus !== 'active' || !user.subscriptionTier) {
    throw new AuthError('SUBSCRIPTION_REQUIRED', 403);
  }
  if (user.subscriptionExpiry && user.subscriptionExpiry < new Date()) {
    throw new AuthError('SUBSCRIPTION_EXPIRED', 403);
  }
  return userId;
}

export class AuthError extends Error {
  code: string;
  status: number;
  constructor(code: string, status: number) {
    super(code);
    this.name = 'AuthError';
    this.code = code;
    this.status = status;
  }
}
