import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { getUserId, signToken, setAuthCookie, isSecureRequest, passwordSchema } from '@/shared/lib/auth-constants';
import { checkRateLimit } from '@/shared/lib/rate-limiter';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'كلمة المرور الحالية مطلوبة'),
  newPassword: passwordSchema,
});

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      return NextResponse.json(
        { success: false, error: 'Content-Type غير صالح' },
        { status: 415 }
      );
    }

    const userId = await getUserId();
    if (!userId) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 401 });
    }

    const rateCheck = await checkRateLimit(`password-change:${userId}`, 3, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' },
        { status: 400 }
      );
    }

    const { currentPassword, newPassword } = parsed.data;

    const user = await db.user.findUnique({ where: { id: userId }, select: { passwordHash: true, tokenVersion: true } });
    if (!user || !user.passwordHash) {
      return NextResponse.json({ success: false, error: 'الحساب لا يدعم تغيير كلمة المرور' }, { status: 400 });
    }

    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ success: false, error: 'كلمة المرور الحالية غير صحيحة' }, { status: 401 });
    }

    if (currentPassword === newPassword) {
      return NextResponse.json({ success: false, error: 'كلمة المرور الجديدة يجب أن تكون مختلفة عن الحالية' }, { status: 400 });
    }

    const newHash = await bcrypt.hash(newPassword, 12);

    const updatedUser = await db.$transaction(async (tx) => {
      const u = await tx.user.update({
        where: { id: userId },
        data: { passwordHash: newHash, tokenVersion: { increment: 1 } },
        select: { tokenVersion: true },
      });
      return u;
    });

    const isSecure = isSecureRequest(req.headers, req.nextUrl.protocol);
    const token = signToken({ userId, tv: updatedUser.tokenVersion });
    await setAuthCookie(token, isSecure);

    return NextResponse.json({ success: true, message: 'تم تغيير كلمة المرور بنجاح. سيتم تسجيل خروج الأجهزة الأخرى.' }, {
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
    });
  } catch (error) {
    logger.error('[auth/password]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'حدث خطأ أثناء تغيير كلمة المرور' }, { status: 500 });
  }
}
