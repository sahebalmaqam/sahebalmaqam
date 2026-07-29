import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { requireSubscription, AuthError } from '@/shared/lib/auth-constants';
import { checkRateLimit } from '@/shared/lib/rate-limiter';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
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

    const rateLimit = await checkRateLimit(`sodfa-likes-received:${userId}`, 20, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. حاول مرة أخرى بعد قليل.' },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfter) } }
      );
    }

    const myProfile = await db.sodfaProfile.findUnique({ where: { userId } });
    if (!myProfile) return NextResponse.json({ success: false, error: 'أنشئ ملفك أولاً' }, { status: 400 });

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20));

    const [likes, total] = await Promise.all([
      db.sodfaLike.findMany({
        where: { likedId: myProfile.id },
        include: {
          liker: {
            select: { id: true, name: true, age: true, avatar: true, country: true, zodiac: true, bio: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.sodfaLike.count({ where: { likedId: myProfile.id } }),
    ]);

    const likerIds = likes.map((l) => l.liker.id);
    const mutualLikes = likerIds.length > 0
      ? await db.sodfaLike.findMany({
          where: { likerId: myProfile.id, likedId: { in: likerIds } },
          select: { likedId: true },
        })
      : [];
    const mutualSet = new Set(mutualLikes.map((l) => l.likedId));

    const data = likes.map((l) => ({
      id: l.id,
      profileId: l.liker.id,
      name: l.liker.name,
      age: l.liker.age,
      avatar: l.liker.avatar || '',
      country: l.liker.country,
      zodiac: l.liker.zodiac || '',
      bio: l.liker.bio || '',
      mutual: mutualSet.has(l.liker.id),
    }));

    return NextResponse.json(
      { success: true, data, total, page, totalPages: Math.ceil(total / limit) },
      { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } }
    );
  } catch (error) {
    logger.error('[api/sodfa/likes/received]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}
