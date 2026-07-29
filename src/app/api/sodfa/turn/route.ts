import { NextRequest, NextResponse } from 'next/server';
import { requireSubscription, AuthError } from '@/shared/lib/auth-constants';
import { checkRateLimit } from '@/shared/lib/rate-limiter';
import crypto from 'crypto';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(_req: NextRequest) {
  try {
    let userId: string;
    try {
      userId = await requireSubscription();
    } catch (e) {
      if (e instanceof AuthError) {
        return NextResponse.json(
          { success: false, error: e.code === 'UNAUTHORIZED' ? 'غير مصرح. سجل الدخول أولاً.' : 'يتطلب اشتراكاً نشطاً للوصول إلى خدمة المكالمات' },
          { status: e.status }
        );
      }
      throw e;
    }

    const rateCheck = await checkRateLimit(`turn:${userId}`, 10, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'لقد تجاوزت الحد المسموح. حاول مرة أخرى بعد قليل.' },
        { status: 429, headers: { 'X-RateLimit-Remaining': '0', 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }

    const url = process.env.TURN_URL;
    const username = process.env.TURN_USERNAME;
    const secret = process.env.TURN_SECRET;
    const staticCredential = process.env.TURN_CREDENTIAL;

    if (!url || !username || (!secret && !staticCredential)) {
      return NextResponse.json(
        { success: false, error: 'خدمة المكالمات غير متوفرة حالياً.' },
        { status: 503 }
      );
    }

    const ttlSeconds = 3600;
    const now = Math.floor(Date.now() / 1000);
    const expiry = now + ttlSeconds;
    const turnUsername = `${expiry}:${username}`;

    // Prefer HMAC-based time-limited credentials (coturn standard) over static credentials
    const credential = secret
      ? crypto.createHmac('sha1', secret).update(turnUsername).digest('base64')
      : staticCredential;

    return NextResponse.json(
      { success: true, url, username: turnUsername, credential, expiresIn: ttlSeconds },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate',
          'Pragma': 'no-cache',
        },
      }
    );
  } catch (error) {
    logger.error('[api/sodfa/turn]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json(
      { success: false, error: 'تعذر جلب بيانات الاتصال.' },
      { status: 500 }
    );
  }
}
