import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { getUserId } from '@/shared/lib/auth-constants';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rateCheck = await checkRateLimit(`auth-session:${ip}`, 60, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }

    const userId = await getUserId();

    if (!userId) {
      return NextResponse.json({ success: true, authenticated: false, user: null });
    }

    const user = await db.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        title: true,
        avatar: true,
        provider: true,
        subscriptionTier: true,
        subscriptionStatus: true,
        subscriptionExpiry: true,
        subscriptionStart: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ success: true, authenticated: false, user: null });
    }

    let subStatus = user.subscriptionStatus;
    if (user.subscriptionExpiry && user.subscriptionExpiry < new Date()) {
      if (user.subscriptionStatus !== 'expired') {
        subStatus = 'expired';
      }
    }

    return NextResponse.json({
      success: true,
      authenticated: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        title: user.title,
        avatar: user.avatar,
        provider: user.provider,
        subscriptionTier: user.subscriptionTier,
        subscriptionStatus: subStatus,
        subscriptionExpiry: user.subscriptionExpiry?.toISOString(),
        subscriptionStart: user.subscriptionStart?.toISOString(),
        createdAt: user.createdAt.toISOString(),
      },
    }, {
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate' },
    });
  } catch (error) {
    logger.error('[auth/session] failed to load user:', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم', authenticated: false, user: null }, { status: 500 });
  }
}
