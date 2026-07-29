import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';
import { isSecureRequest, setAuthCookie, signToken, passwordSchema } from '@/shared/lib/auth-constants';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const registerSchema = z.discriminatedUnion('mode', [
  z.object({
    mode: z.literal('oauth'),
    provider: z.enum(['email', 'phone']),
    providerId: z.string().min(1).max(255),
    email: z.string().email('البريد الإلكتروني غير صالح').max(254).optional(),
    phone: z.string().max(20).optional(),
    name: z.string().min(1).max(100).optional(),
    avatar: z.string().max(2048).optional(),
  }),
  z.object({
    mode: z.literal('email'),
    email: z.string().email('البريد الإلكتروني غير صالح').max(254),
    password: passwordSchema,
    name: z.string().min(1, 'الاسم مطلوب').max(100),
    phone: z.string().max(20).optional(),
    avatar: z.string().max(2048).optional(),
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

    const ip = getClientIp(req.headers);
    const rateLimit = await checkRateLimit(`auth-register:${ip}`, 5, 60_000);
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
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' },
        { status: 400 }
      );
    }
    const data = parsed.data;
    const isSecure = isSecureRequest(req.headers, req.nextUrl.protocol);

    // OAuth registration
    if (data.mode === 'oauth') {
      const { provider, providerId, email, phone, name, avatar } = data;
      const effectiveEmail = email || (provider === 'phone' && phone ? `${phone}@saheb.local` : null);
      if (!effectiveEmail) {
        return NextResponse.json({ success: false, error: 'البريد الإلكتروني مطلوب' }, { status: 400 });
      }

      const existing = await db.user.findFirst({
        where: { provider, providerId, email: effectiveEmail },
      });

      if (existing) {
        const token = signToken({ userId: existing.id, tv: existing.tokenVersion ?? 0 });
        await setAuthCookie(token, isSecure);
        return NextResponse.json({
          success: true,
          user: {
            id: existing.id,
            email: existing.email,
            name: existing.name,
            title: existing.title,
            avatar: existing.avatar,
            provider: existing.provider,
            subscriptionTier: existing.subscriptionTier,
            subscriptionStatus: existing.subscriptionStatus,
          },
        }, { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } });
      }

      // Check if email is already used by a different account
      const emailTaken = await db.user.findUnique({ where: { email: effectiveEmail } });
      if (emailTaken) {
        return NextResponse.json({ success: false, error: 'تعذر إنشاء الحساب' }, { status: 409 });
      }

      let user;
      try {
        user = await db.user.create({
          data: {
            email: effectiveEmail,
            name: name || (provider === 'phone' && phone ? `مستخدم ${phone.slice(-4)}` : effectiveEmail.split('@')[0]),
            phone: phone || null,
            provider,
            providerId,
            avatar: avatar || null,
            emailVerified: null,
          },
        });
      } catch (err: unknown) {
        if (err && typeof err === 'object' && 'code' in err && err.code === 'P2002') {
          return NextResponse.json({ success: false, error: 'البريد الإلكتروني مسجل مسبقاً' }, { status: 409 });
        }
        throw err;
      }

      const token = signToken({ userId: user.id, tv: 0 });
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
        },
      }, { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } });
    }

    // Email/password registration
    const { email, password, name, phone } = data;
    const passwordHash = await bcrypt.hash(password, 12);
    let user;
    try {
      user = await db.user.create({
        data: {
          email,
          name: name || email.split('@')[0],
          passwordHash,
          phone: phone || null,
          provider: 'credentials',
        },
      });
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'code' in err && err.code === 'P2002') {
        return NextResponse.json({ success: false, error: 'البريد الإلكتروني مسجل مسبقاً' }, { status: 409 });
      }
      throw err;
    }

    const token = signToken({ userId: user.id, tv: 0 });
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
      },
    }, { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } });
  } catch (error) {
    logger.error('[auth/register]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'حدث خطأ أثناء التسجيل' }, { status: 500 });
  }
}
