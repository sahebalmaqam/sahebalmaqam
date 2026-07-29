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

    const rateLimit = await checkRateLimit(`sodfa-matches:${userId}`, 20, 60_000);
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

    const myLikes = await db.sodfaLike.findMany({
      where: { likerId: myProfile.id },
      select: { likedId: true },
    });
    const myLikedIds = myLikes.map((l) => l.likedId);
    if (myLikedIds.length === 0) {
      return NextResponse.json({ success: true, data: [], total: 0, page: 1, totalPages: 0 });
    }

    const where = { likedId: myProfile.id, likerId: { in: myLikedIds } };

    const [likesOnMe, total] = await Promise.all([
      db.sodfaLike.findMany({
        where,
        include: {
          liker: {
            select: { id: true, name: true, age: true, avatar: true, country: true, zodiac: true, bio: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.sodfaLike.count({ where }),
    ]);

    const data = likesOnMe.map((l) => ({
      id: l.id,
      profileId: l.liker.id,
      name: l.liker.name,
      age: l.liker.age,
      avatar: l.liker.avatar || '',
      country: l.liker.country,
      zodiac: l.liker.zodiac || '',
      bio: l.liker.bio || '',
      mutual: true,
    }));

    return NextResponse.json(
      { success: true, data, total, page, totalPages: Math.ceil(total / limit) },
      { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } }
    );
  } catch (error) {
    logger.error('[api/sodfa/matches]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}
