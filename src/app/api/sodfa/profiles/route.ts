import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { requireSubscription, AuthError } from '@/shared/lib/auth-constants';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';
import type { Prisma } from '@prisma/client';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rateLimit = await checkRateLimit(`sodfa-profiles:${ip}`, 30, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. حاول مرة أخرى بعد قليل.' },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfter) } }
      );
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
    const myProfile = await db.sodfaProfile.findUnique({ where: { userId: userId } });
    if (!myProfile) return NextResponse.json({ success: false, error: 'أنشئ ملفك الشخصي أولاً' }, { status: 400 });

    const { searchParams } = new URL(req.url);
    const genderParam = searchParams.get('gender');
    const gender = (genderParam === 'male' || genderParam === 'female')
      ? genderParam
      : (myProfile.gender === 'male' ? 'female' : 'male');
    const minAge = Math.max(18, Math.min(100, parseInt(searchParams.get('minAge') || '18', 10) || 18));
    const maxAge = Math.max(18, Math.min(100, parseInt(searchParams.get('maxAge') || '99', 10) || 99));
    const effectiveMinAge = Math.min(minAge, maxAge);
    const effectiveMaxAge = Math.max(minAge, maxAge);
    const country = searchParams.get('country') || '';
    const maritalStatus = searchParams.get('maritalStatus') || '';
    const education = searchParams.get('education') || '';
    const religion = searchParams.get('religion') || '';
    const smoking = searchParams.get('smoking') || '';
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20));
    const search = (searchParams.get('search') || '').slice(0, 100);

    const where: Prisma.SodfaProfileWhereInput = {
      userId: { not: userId },
      gender,
      age: { gte: effectiveMinAge, lte: effectiveMaxAge },
      active: true,
    };
    if (country) where.country = country;
    if (maritalStatus) where.maritalStatus = maritalStatus;
    if (education) where.education = education;
    if (religion) where.religion = religion;
    if (smoking) where.smoking = smoking;
    if (search) where.name = { contains: search, mode: 'insensitive' };

    const [profiles, total] = await Promise.all([
      db.sodfaProfile.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: [{ lastActive: { sort: 'desc', nulls: 'last' } }, { id: 'desc' }],
        select: {
          id: true,
          name: true,
          age: true,
          gender: true,
          country: true,
          city: true,
          bio: true,
          zodiac: true,
          avatar: true,
          interests: true,
          lookingFor: true,
          maritalStatus: true,
          education: true,
          religion: true,
          sect: true,
          prayer: true,
          hijab: true,
          smoking: true,
          lastActive: true,
        },
      }),
      db.sodfaProfile.count({ where }),
    ]);

    const profileIds = profiles.map((p) => p.id);
    const likedRows = profileIds.length > 0
      ? await db.sodfaLike.findMany({ where: { likerId: myProfile.id, likedId: { in: profileIds } }, select: { likedId: true } })
      : [];
    const likedIds = likedRows.map((l) => l.likedId);

    return NextResponse.json(
      { success: true, profiles, total, page, totalPages: Math.ceil(total / limit), likedIds },
      { headers: { 'Cache-Control': 'private, no-store, no-cache, must-revalidate' } }
    );
  } catch (error) {
    logger.error('[api/sodfa/profiles]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}
