import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import bcrypt from 'bcryptjs';
import { getUserId, signToken, setAuthCookie, isSecureRequest, passwordSchema } from '@/shared/lib/auth-constants';
import { checkRateLimit } from '@/shared/lib/rate-limiter';
import { z } from 'zod';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const profileUpdateSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  title: z.string().max(100).optional(),
  dateOfBirth: z.string().max(30).optional(),
  bio: z.string().max(1000).optional(),
  paypalEmail: z.string().email().max(254).optional().or(z.literal('')),
  phone: z.string().max(20).optional(),
}).strict();

export async function GET() {
  try {
    const userId = await getUserId();
    if (!userId) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 401 });
    }

    const rateCheck = await checkRateLimit(`profile-read:${userId}`, 60, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. يرجى المحاولة بعد قليل' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }

    const user = await db.user.findUnique({
      where: { id: userId },
      select: {
        name: true,
        email: true,
        phone: true,
        title: true,
        dateOfBirth: true,
        bio: true,
        avatar: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ success: false, error: 'المستخدم غير موجود' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      profile: {
        ...user,
        dateOfBirth: user.dateOfBirth?.toISOString() || null,
        createdAt: user.createdAt.toISOString(),
      },
    }, { headers: { 'Cache-Control': 'private, no-store, no-cache, must-revalidate' } });
  } catch (error) {
    logger.error('[api/user/profile GET]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'فشل تحميل الملف الشخصي' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      return NextResponse.json({ success: false, error: 'Content-Type غير صالح' }, { status: 415 });
    }

    const userId = await getUserId();
    if (!userId) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 401 });
    }

    const rateCheck = await checkRateLimit(`profile-update:${userId}`, 30, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. يرجى المحاولة بعد قليل' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: false, error: 'صيغة الطلب غير صحيحة' }, { status: 400 });
    }
    const { currentPassword, newPassword, ...profileData } = body;

    let passwordHash: string | undefined;
    if (currentPassword && newPassword) {
      if (typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
        return NextResponse.json({ success: false, error: 'كلمة المرور يجب أن تكون نصاً' }, { status: 400 });
      }
      if (currentPassword.length > 128 || newPassword.length > 128) {
        return NextResponse.json({ success: false, error: 'كلمة المرور طويلة جداً' }, { status: 400 });
      }
      const passwordRateCheck = await checkRateLimit(`password-change:${userId}`, 3, 60_000);
      if (!passwordRateCheck.allowed) {
        return NextResponse.json(
          { success: false, error: 'تم تجاوز الحد المسموح. يرجى المحاولة بعد قليل' },
          { status: 429, headers: { 'Retry-After': String(passwordRateCheck.retryAfter) } }
        );
      }

      const passwordValidation = passwordSchema.safeParse(newPassword);
      if (!passwordValidation.success) {
        return NextResponse.json(
          { success: false, error: passwordValidation.error.issues[0]?.message || 'كلمة المرور غير صالحة' },
          { status: 400 }
        );
      }
      const user = await db.user.findUnique({ where: { id: userId }, select: { passwordHash: true } });
      if (!user?.passwordHash) {
        return NextResponse.json({ success: false, error: 'لا يمكن تغيير كلمة المرور لحسابات التواصل الاجتماعي' }, { status: 400 });
      }
      const valid = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!valid) {
        return NextResponse.json({ success: false, error: 'كلمة المرور الحالية غير صحيحة' }, { status: 401 });
      }
      passwordHash = await bcrypt.hash(newPassword, 12);
    }

    const validated = profileUpdateSchema.safeParse(profileData);
    if (!validated.success) {
      return NextResponse.json(
        { success: false, error: validated.error.issues[0]?.message || 'بيانات غير صالحة' },
        { status: 400 }
      );
    }

    const { name, title, dateOfBirth, bio, paypalEmail, phone } = validated.data;
    const updateData: Record<string, unknown> = {};
    const needsPasswordChange = !!passwordHash;
    if (needsPasswordChange) {
      updateData.passwordHash = passwordHash;
    }
    if (name !== undefined) updateData.name = name;
    if (title !== undefined) updateData.title = title;
    if (dateOfBirth !== undefined) {
      if (dateOfBirth) {
        const parsedDate = new Date(dateOfBirth);
        if (isNaN(parsedDate.getTime())) {
          return NextResponse.json({ success: false, error: 'تاريخ الميلاد غير صالح' }, { status: 400 });
        }
        updateData.dateOfBirth = parsedDate;
      } else {
        updateData.dateOfBirth = null;
      }
    }
    if (bio !== undefined) updateData.bio = bio;
    if (paypalEmail !== undefined) updateData.paypalEmail = paypalEmail || null;
    if (phone !== undefined) updateData.phone = phone;

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json({ success: true });
    }

    let newTokenVersion: number | undefined;
    if (needsPasswordChange) {
      const result = await db.$transaction(async (tx) => {
        const updated = await tx.user.update({
          where: { id: userId },
          data: { ...updateData, tokenVersion: { increment: 1 } },
          select: { tokenVersion: true },
        });
        return updated.tokenVersion;
      });
      newTokenVersion = result;
    } else {
      await db.user.update({ where: { id: userId }, data: updateData });
    }

    if (needsPasswordChange && newTokenVersion !== undefined) {
      const isSecure = isSecureRequest(request.headers, request.nextUrl.protocol);
      const token = signToken({ userId, tv: newTokenVersion });
      await setAuthCookie(token, isSecure);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    logger.error('[api/user/profile]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'فشل تحديث الملف الشخصي' }, { status: 500 });
  }
}
