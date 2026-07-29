import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { requireSubscription, AuthError } from '@/shared/lib/auth-constants';
import { checkRateLimit } from '@/shared/lib/rate-limiter';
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
          { success: false, error: e.code === 'UNAUTHORIZED' ? 'غير مصرح' : 'يتطلب اشتراكاً نشطاً' },
          { status: e.status }
        );
      }
      throw e;
    }

    const callRateLimit = await checkRateLimit(`sodfa-call-incoming:${userId}`, 40, 60_000);
    if (!callRateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. حاول مرة أخرى بعد قليل.' },
        { status: 429, headers: { 'Retry-After': String(callRateLimit.retryAfter) } }
      );
    }

    const session = await db.callSession.findFirst({
      where: { calleeId: userId, status: 'pending' },
      include: { caller: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
    });

    if (!session) {
      return NextResponse.json({ success: true, session: null });
    }

    return NextResponse.json({
      success: true,
      session: {
        id: session.id,
        conversationId: session.conversationId,
        callerId: session.callerId,
        callerName: session.caller?.name || 'مستخدم',
        callType: session.callType,
        status: session.status,
      },
    });
  } catch (error) {
    logger.error('[api/sodfa/call/incoming]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}
