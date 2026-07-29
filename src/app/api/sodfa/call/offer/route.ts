import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { requireSubscription, AuthError } from '@/shared/lib/auth-constants';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rateCheck = await checkRateLimit(`call-offer:${ip}`, 60, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. يرجى المحاولة بعد قليل' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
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

    const { searchParams } = new URL(req.url);
    const conversationId = searchParams.get('conversationId');
    if (!conversationId) return NextResponse.json({ success: false, error: 'معرف المحادثة مطلوب' }, { status: 400 });

    // Verify the user is a participant of this conversation
    const conv = await db.conversation.findUnique({ where: { id: conversationId } });
    if (!conv || (conv.participant1 !== userId && conv.participant2 !== userId)) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 403 });
    }

    const session = await db.callSession.findFirst({
      where: { conversationId, calleeId: userId, status: 'pending' },
      orderBy: { createdAt: 'desc' },
    });

    if (!session) {
      return NextResponse.json({ success: true, offer: null });
    }

    let offer: unknown = null;
    if (session.sdpOffer) {
      try {
        offer = JSON.parse(session.sdpOffer);
      } catch {
        logger.warn('[api/sodfa/call/offer] SDP data corrupted for session', session.id);
      }
    }
    return NextResponse.json({ success: true, offer });
  } catch (error) {
    logger.error('[api/sodfa/call/offer]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}
