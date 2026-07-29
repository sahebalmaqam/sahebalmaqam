import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { requireSubscription, AuthError } from '@/shared/lib/auth-constants';
import { checkRateLimit } from '@/shared/lib/rate-limiter';
import { z } from 'zod';
import { logger } from '@/shared/lib/logger';

class NoIncomingLikeError extends Error {
  constructor() {
    super('no_incoming_like');
    this.name = 'NoIncomingLikeError';
  }
}

const acceptSchema = z.object({ profileId: z.string().min(1, 'معرف الملف الشخصي مطلوب') });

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

    const rateCheck = await checkRateLimit(`sodfa-accept:${userId}`, 20, 60_000);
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
    const parsed = acceptSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' }, { status: 400 });
    const { profileId } = parsed.data;

    const [myProfile, theirProfile] = await Promise.all([
      db.sodfaProfile.findUnique({ where: { userId }, select: { id: true } }),
      db.sodfaProfile.findUnique({ where: { id: profileId }, select: { id: true, userId: true } }),
    ]);
    if (!myProfile) return NextResponse.json({ success: false, error: 'أنشئ ملفك أولاً' }, { status: 400 });
    if (!theirProfile) return NextResponse.json({ success: false, error: 'الملف غير موجود' }, { status: 404 });

    await db.$transaction(async (tx) => {
      // Row lock via FOR UPDATE to prevent TOCTOU race between accept and reject
      const locked = await tx.$queryRawUnsafe<{ liker_id: string }[]>(
        `SELECT "likerId" FROM "SodfaLike" WHERE "likerId" = $1 AND "likedId" = $2 FOR UPDATE`,
        theirProfile.id, myProfile.id
      );
      if (locked.length === 0) {
        throw new NoIncomingLikeError();
      }

      await tx.sodfaLike.upsert({
        where: { likerId_likedId: { likerId: myProfile.id, likedId: theirProfile.id } },
        create: { likerId: myProfile.id, likedId: theirProfile.id },
        update: {},
      });

      const existing = await tx.conversation.findFirst({
        where: {
          OR: [
            { participant1: userId, participant2: theirProfile.userId },
            { participant1: theirProfile.userId, participant2: userId },
          ],
        },
      });

      if (!existing) {
        try {
          await tx.conversation.create({ data: { participant1: userId, participant2: theirProfile.userId } });
        } catch (err: unknown) {
          if (!(err && typeof err === 'object' && 'code' in err && err.code === 'P2002')) {
            throw err;
          }
        }
      }
    });

    return NextResponse.json({ success: true, message: 'تم إنشاء التوافق' });
  } catch (error) {
    if (error instanceof NoIncomingLikeError) {
      logger.warn('[api/sodfa/like/accept] rejected accept without incoming like');
      return NextResponse.json({ success: false, error: 'لا يوجد إعجاب وارد من هذا المستخدم' }, { status: 403 });
    }
    logger.error('[api/sodfa/like/accept]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}
