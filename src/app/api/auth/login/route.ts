import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';
import { isSecureRequest, setAuthCookie, signToken } from '@/shared/lib/auth-constants';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const loginSchema = z.discriminatedUnion('mode', [
  z.object({
    mode: z.literal('oauth'),
    provider: z.enum(['email', 'phone']),
    providerId: z.string().min(1, 'معرف المزود مطلوب').max(255),
    email: z.string().email('البريد الإلكتروني غير صالح').max(254).optional(),
  }),
  z.object({
    mode: z.literal('email'),
    email: z.string().email('البريد الإلكتروني غير صالح').max(254),
    password: z.string().min(1, 'كلمة المرور مطلوبة').max(128),
  }),
]);

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      return NextResponse.json(
        { success: false, error: 'Content-Type غير صالح' },
        { status: 415 }
      );
    }

    const isSecure = isSecureRequest(req.headers, req.nextUrl.protocol);
    const ip = getClientIp(req.headers);
    const rateLimit = await checkRateLimit(`auth-login:${ip}`, 5, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. يرجى المحاولة بعد قليل' },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfter) } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: false, error: 'صيغة الطلب غير صحيحة' }, { status: 400 });
    }
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' },
        { status: 400 }
      );
    }
    const { mode } = parsed.data;

    // OAuth login
    if (mode === 'oauth') {
      const { provider, providerId, email } = parsed.data;
      const effectiveEmail = email || null;
      const user = await db.user.findFirst({
        where: {
          provider,
          providerId,
          ...(effectiveEmail ? { email: effectiveEmail } : {}),
        },
      });

      if (!user) {
        return NextResponse.json({ success: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, { status: 401 });
      }

      const token = signToken({ userId: user.id, tv: user.tokenVersion ?? 0 });
      await setAuthCookie(token, isSecure);
      return NextResponse.json({
        success: true,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          title: user.title,
          avatar: user.avatar,
          provider: user.provider,
          subscriptionTier: user.subscriptionTier,
          subscriptionStatus: user.subscriptionStatus,
          subscriptionExpiry: user.subscriptionExpiry?.toISOString(),
        },
      }, { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } });
    }

    // Email/password login (mode === 'email' guaranteed by Zod discriminated union)
    const { email, password } = parsed.data;

    const user = await db.user.findUnique({ where: { email } });
    if (!user || !user.passwordHash) {
      await bcrypt.hash('dummy', 12);
      // Apply per-email rate limit even for non-existent users to prevent enumeration
      const emailRateLimit = await checkRateLimit(`auth-login-email:${email.toLowerCase()}`, 10, 900_000);
      if (!emailRateLimit.allowed) {
        return NextResponse.json(
          { success: false, error: 'تم قفل الحساب مؤقتاً بسبب محاولات كثيرة. يرجى المحاولة بعد 15 دقيقة' },
          { status: 429, headers: { 'Retry-After': String(emailRateLimit.retryAfter) } }
        );
      }
      return NextResponse.json({ success: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, { status: 401 });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      const emailRateLimit = await checkRateLimit(`auth-login-email:${email.toLowerCase()}`, 10, 900_000);
      if (!emailRateLimit.allowed) {
        return NextResponse.json(
          { success: false, error: 'تم قفل الحساب مؤقتاً بسبب محاولات كثيرة. يرجى المحاولة بعد 15 دقيقة' },
          { status: 429, headers: { 'Retry-After': String(emailRateLimit.retryAfter) } }
        );
      }
      return NextResponse.json({ success: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }, { status: 401 });
    }

    const token = signToken({ userId: user.id, tv: user.tokenVersion ?? 0 });
    await setAuthCookie(token, isSecure);
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        title: user.title,
        avatar: user.avatar,
        provider: user.provider,
        subscriptionTier: user.subscriptionTier,
        subscriptionStatus: user.subscriptionStatus,
        subscriptionExpiry: user.subscriptionExpiry?.toISOString(),
      },
    }, { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } });
  } catch (error) {
    logger.error('[auth/login]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'حدث خطأ أثناء تسجيل الدخول' }, { status: 500 });
  }
}
