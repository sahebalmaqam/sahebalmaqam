import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { isSecureRequest, verifyToken } from '@/shared/lib/auth-constants';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';
import { db } from '@/shared/lib/db';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rateCheck = await checkRateLimit(`auth-logout:${ip}`, 20, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get('auth-token')?.value;
    if (token) {
      const decoded = verifyToken(token);
      if (decoded && typeof decoded.userId === 'string') {
        await db.user.update({
          where: { id: decoded.userId },
          data: { tokenVersion: { increment: 1 } },
        });
      }
    }

    const secure = isSecureRequest(req.headers, req.nextUrl.protocol);
    cookieStore.set('auth-token', '', {
      httpOnly: true,
      secure,
      sameSite: 'strict',
      path: '/',
      maxAge: 0,
    });
    return NextResponse.json({ success: true }, {
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
    });
  } catch (error) {
    logger.error('[auth/logout]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'فشل تسجيل الخروج' }, { status: 500 });
  }
}
