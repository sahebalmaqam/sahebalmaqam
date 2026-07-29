import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rateLimit = await checkRateLimit(`health:${ip}`, 120, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, status: 'rate-limited' },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfter) } }
      );
    }

    return NextResponse.json({
      success: true,
      status: 'ok',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error('[health]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json(
      { success: false, status: 'error', error: 'خطأ في الخادم' },
      { status: 500 }
    );
  }
}
