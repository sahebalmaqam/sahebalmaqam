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

    const rateLimit = await checkRateLimit(`sodfa-conversations:${userId}`, 30, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. حاول مرة أخرى بعد قليل.' },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfter) } }
      );
    }

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '20', 10) || 20));
    const skip = (page - 1) * limit;

    const conversations = await db.conversation.findMany({
      where: { OR: [{ participant1: userId }, { participant2: userId }] },
      include: {
        messages: { orderBy: { createdAt: 'desc' }, take: 1 },
        participant1User: { select: { id: true, name: true, avatar: true } },
        participant2User: { select: { id: true, name: true, avatar: true } },
        _count: { select: { messages: { where: { senderId: { not: userId }, readAt: null } } } },
      },
      orderBy: { lastMessageAt: { sort: 'desc', nulls: 'last' } },
      skip,
      take: limit,
    });

    const mapped = conversations
      .map((c) => {
        const otherUser = c.participant1 === userId ? c.participant2User : c.participant1User;
        if (!otherUser) return null;
        return {
          id: c.id,
          otherUserId: otherUser.id,
          otherUserName: otherUser.name || 'مستخدم',
          otherUserAvatar: otherUser.avatar || '',
          lastMessage: c.messages[0]?.content || '',
          lastMessageTime: c.messages[0]?.createdAt?.toISOString() || c.createdAt.toISOString(),
          unreadCount: c._count.messages,
        };
      })
      .filter(Boolean);

    const total = await db.conversation.count({
      where: { OR: [{ participant1: userId }, { participant2: userId }] },
    });

    return NextResponse.json({ success: true, conversations: mapped, total, page, totalPages: Math.ceil(total / limit) }, {
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
    });
  } catch (error) {
    logger.error('[api/sodfa/conversations]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}
