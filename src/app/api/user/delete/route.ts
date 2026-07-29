import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { getUserId, getAdminEmail, isSecureRequest, verifyToken } from '@/shared/lib/auth-constants';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';
import { cleanupUserConversations } from '@/shared/lib/conversation-cleanup';
import { access, unlink } from 'fs/promises';
import path from 'path';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { logger } from '@/shared/lib/logger';

const deleteSchema = z.object({
  password: z.string().min(1).max(128).optional(),
});

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function DELETE(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      return NextResponse.json({ success: false, error: 'Content-Type غير صالح' }, { status: 415 });
    }

    const userId = await getUserId();
    if (!userId) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 401 });
    }

    const ip = getClientIp(req.headers);
    const rateCheck = await checkRateLimit(`user-delete:${ip}`, 3, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. يرجى المحاولة بعد قليل' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }
    const rawBody = await req.json().catch(() => null);
    const parsed = deleteSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' }, { status: 400 });
    }
    const { password } = parsed.data;

    const [user, sodfaProfile] = await Promise.all([
      db.user.findUnique({ where: { id: userId }, select: { email: true, avatar: true, passwordHash: true } }),
      db.sodfaProfile.findUnique({ where: { userId }, select: { id: true } }),
    ]);
    const adminEmail = getAdminEmail();
    if (adminEmail && user?.email === adminEmail) {
      return NextResponse.json({ success: false, error: 'لا يمكن حذف حساب المدير' }, { status: 403 });
    }

    if (user?.passwordHash) {
      if (!password) {
        return NextResponse.json({ success: false, error: 'تأكيد كلمة المرور مطلوب لحذف الحساب' }, { status: 400 });
      }
      const valid = await bcrypt.compare(password, user.passwordHash);
      if (!valid) {
        return NextResponse.json({ success: false, error: 'كلمة المرور غير صحيحة' }, { status: 400 });
      }
    } else {
      // OAuth users: require a valid token issued within last 5 minutes
      const cookieStore = await import('next/headers').then(m => m.cookies());
      const token = (await cookieStore).get('auth-token')?.value;
      if (!token) {
        return NextResponse.json({ success: false, error: 'يجب إعادة تسجيل الدخول لحذف الحساب. سجل الدخول مرة أخرى وحاول.' }, { status: 401 });
      }
      const decoded = verifyToken(token);
      if (!decoded || typeof decoded.iat !== 'number' || Date.now() / 1000 - decoded.iat > 300) {
        return NextResponse.json({ success: false, error: 'يجب إعادة تسجيل الدخول لحذف الحساب. سجل الدخول مرة أخرى وحاول.' }, { status: 401 });
      }
    }

    await db.$transaction(async (tx) => {
      await cleanupUserConversations(tx, userId);

      if (sodfaProfile) {
        await tx.sodfaLike.deleteMany({ where: { likerId: sodfaProfile.id } });
        await tx.sodfaLike.deleteMany({ where: { likedId: sodfaProfile.id } });
        await tx.sodfaVisit.deleteMany({ where: { visitorId: sodfaProfile.id } });
        await tx.sodfaVisit.deleteMany({ where: { visitedId: sodfaProfile.id } });
      }
      await tx.sodfaProfile.deleteMany({ where: { userId } });
      await tx.chatMessage.deleteMany({ where: { userId } });
      await tx.tarotReading.deleteMany({ where: { userId } });
      await tx.dreamReading.deleteMany({ where: { userId } });
      await tx.palmReading.deleteMany({ where: { userId } });
      await tx.coffeeReading.deleteMany({ where: { userId } });
      await tx.treasureReading.deleteMany({ where: { userId } });
      await tx.wheelSpin.deleteMany({ where: { userId } });
      await tx.payment.deleteMany({ where: { userId } });
      await tx.user.delete({ where: { id: userId } });
    });

    if (user?.avatar && user.avatar.startsWith('/avatars/')) {
      try {
        const resolved = path.resolve(path.join(process.cwd(), 'public', user.avatar));
        const avatarsDir = path.resolve(path.join(process.cwd(), 'public', 'avatars'));
        if (resolved.startsWith(avatarsDir + path.sep) || resolved === avatarsDir) {
          await access(resolved);
          await unlink(resolved);
        }
      } catch { /* best effort */ }
    }

    const secure = isSecureRequest(req.headers, req.nextUrl.protocol);
    const response = NextResponse.json({ success: true });
    response.cookies.set('auth-token', '', {
      httpOnly: true,
      secure,
      sameSite: 'strict',
      path: '/',
      maxAge: 0,
    });

    return response;
  } catch (error) {
    logger.error('[user/delete]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'فشل حذف الحساب' }, { status: 500 });
  }
}
