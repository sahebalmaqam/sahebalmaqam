import { NextRequest, NextResponse } from 'next/server';
import { PLANS } from '@/shared/lib/plans';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export type { Plan } from '@/shared/lib/plans';

export async function GET(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rateCheck = await checkRateLimit(`subscription-plans:${ip}`, 60, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }

    return NextResponse.json({ success: true, plans: PLANS });
  } catch (error) {
    logger.error('[subscription/plans]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json(
      { success: false, error: 'خطأ في الخادم' },
      { status: 500 }
    );
  }
}
