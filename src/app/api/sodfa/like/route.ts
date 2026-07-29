import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { requireSubscription, AuthError } from '@/shared/lib/auth-constants';
import { z } from 'zod';
import { checkRateLimit } from '@/shared/lib/rate-limiter';
import { logger } from '@/shared/lib/logger';

class DuplicateLikeError extends Error {
  constructor() {
    super('duplicate_like');
    this.name = 'DuplicateLikeError';
  }
}

const likeSchema = z.object({ likedId: z.string().min(1, 'معرف الملف الشخصي مطلوب') });

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      return NextResponse.json({ success: false, error: 'Content-Type غير صالح' }, { status: 415 });
    }

    let userId: string;
    try {
      userId = await requireSubscription();
    } catch (e) {
      if (e instanceof AuthError) {
        return NextResponse.json(
          { success: false, error: e.code === 'UNAUTHORIZED' ? 'غير مصرح' : 'يتطلب اشتراكاً نشطاً' },
          { status: e.status }
        );
      }
      throw e;
    }

    const rateCheck = await checkRateLimit(`sodfa-like:${userId}`, 20, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'لقد تجاوزت الحد المسموح من الطلبات.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }
    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: false, error: 'صيغة الطلب غير صحيحة' }, { status: 400 });
    }
    const parsed = likeSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' }, { status: 400 });
    const { likedId } = parsed.data;

    const [myProfile, targetProfile] = await Promise.all([
      db.sodfaProfile.findUnique({ where: { userId }, select: { id: true, userId: true } }),
      db.sodfaProfile.findUnique({ where: { id: likedId }, select: { id: true, userId: true, active: true } }),
    ]);
    if (!myProfile) return NextResponse.json({ success: false, error: 'أنشئ ملفك أولاً' }, { status: 400 });

    if (likedId === myProfile.id) {
      return NextResponse.json({ success: false, error: 'لا يمكنك الإعجاب بنفسك' }, { status: 400 });
    }
    if (!targetProfile) {
      return NextResponse.json({ success: false, error: 'الملف الشخصي غير موجود' }, { status: 404 });
    }
    if (!targetProfile.active) {
      return NextResponse.json({ success: false, error: 'هذا الملف غير نشط حالياً' }, { status: 404 });
    }

    let isMatch = false;

    try {
      await db.$transaction(async (tx) => {
        const existing = await tx.sodfaLike.findUnique({ where: { likerId_likedId: { likerId: myProfile.id, likedId } } });
        if (existing) {
          throw new DuplicateLikeError();
        }

        await tx.sodfaLike.create({ data: { likerId: myProfile.id, likedId } });

        const isMutual = await tx.sodfaLike.findUnique({ where: { likerId_likedId: { likerId: likedId, likedId: myProfile.id } } });

        if (isMutual) {
          const existingConv = await tx.conversation.findFirst({
            where: {
              OR: [
                { participant1: userId, participant2: targetProfile.userId },
                { participant1: targetProfile.userId, participant2: userId },
              ],
            },
          });
          if (!existingConv) {
            try {
              await tx.conversation.create({
                data: { participant1: userId, participant2: targetProfile.userId },
              });
            } catch (err: unknown) {
              if (!(err && typeof err === 'object' && 'code' in err && err.code === 'P2002')) {
                throw err;
              }
            }
          }
          isMatch = true;
        }
      });
    } catch (err: unknown) {
      if (err instanceof DuplicateLikeError) {
        return NextResponse.json({ success: true, match: false, message: 'أعجبت سابقاً' });
      }
      if (err && typeof err === 'object' && 'code' in err && err.code === 'P2002') {
        return NextResponse.json({ success: true, match: false, message: 'أعجبت سابقاً' });
      }
      throw err;
    }

    return NextResponse.json({ success: true, match: isMatch, message: isMatch ? 'إنه تطابق!' : 'تم الإعجاب' });
  } catch (error) {
    logger.error('[api/sodfa/like POST]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      return NextResponse.json({ success: false, error: 'Content-Type غير صالح' }, { status: 415 });
    }

    let userId: string;
    try {
      userId = await requireSubscription();
    } catch (e) {
      if (e instanceof AuthError) {
        return NextResponse.json(
          { success: false, error: e.code === 'UNAUTHORIZED' ? 'غير مصرح' : 'يتطلب اشتراكاً نشطاً' },
          { status: e.status }
        );
      }
      throw e;
    }

    const rateCheck = await checkRateLimit(`sodfa-like-delete:${userId}`, 20, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. يرجى المحاولة بعد قليل' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: false, error: 'صيغة الطلب غير صحيحة' }, { status: 400 });
    }
    const parsed = likeSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' }, { status: 400 });
    const { likedId } = parsed.data;

    const [myProfile, targetProfile] = await Promise.all([
      db.sodfaProfile.findUnique({ where: { userId }, select: { id: true } }),
      db.sodfaProfile.findUnique({ where: { id: likedId }, select: { id: true } }),
    ]);
    if (!myProfile) return NextResponse.json({ success: false, error: 'أنشئ ملفك أولاً' }, { status: 400 });
    if (!targetProfile) {
      return NextResponse.json({ success: true });
    }

    await db.sodfaLike.deleteMany({ where: { likerId: myProfile.id, likedId } });
    return NextResponse.json({ success: true });
  } catch (error) {
    logger.error('[api/sodfa/like DELETE]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}
