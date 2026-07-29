import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { requireSubscription, AuthError } from '@/shared/lib/auth-constants';
import { z } from 'zod';
import { checkRateLimit } from '@/shared/lib/rate-limiter';
import { logger } from '@/shared/lib/logger';

const messageSchema = z.object({
  conversationId: z.string().min(1, 'معرف المحادثة مطلوب'),
  content: z.string().min(1, 'المحتوى مطلوب').max(5000, 'المحتوى طويل جداً')
});

function sanitizeContent(input: string): string {
  return input
    .replace(/<[^>]*>/g, '')
    .replace(/&[a-zA-Z]+;/g, '')
    .replace(/&#x?[0-9a-fA-F]+;/g, '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim();
}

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

    const { searchParams } = new URL(req.url);
    const conversationId = searchParams.get('conversationId');
    if (!conversationId) return NextResponse.json({ success: false, error: 'معرف المحادثة مطلوب' }, { status: 400 });

    const msgRateLimit = await checkRateLimit(`sodfa-msg-get:${userId}`, 40, 60_000);
    if (!msgRateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. حاول مرة أخرى بعد قليل.' },
        { status: 429, headers: { 'Retry-After': String(msgRateLimit.retryAfter) } }
      );
    }

    const conv = await db.conversation.findUnique({ where: { id: conversationId } });
    if (!conv || (conv.participant1 !== userId && conv.participant2 !== userId)) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 403 });
    }

    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '50', 10) || 50));
    const skip = (page - 1) * limit;

    const [messages, total] = await Promise.all([
      db.message.findMany({
        where: { conversationId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: { sender: { select: { id: true, name: true, avatar: true } } },
      }),
      db.message.count({ where: { conversationId } }),
    ]);

    await db.message.updateMany({
      where: { conversationId, senderId: { not: userId }, readAt: null },
      data: { readAt: new Date() },
    });

    return NextResponse.json(
      { success: true, messages, total, page, totalPages: Math.ceil(total / limit) },
      { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } }
    );
  } catch (error) {
    logger.error('[api/sodfa/messages GET]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      return NextResponse.json({ success: false, error: 'Content-Type غير صالح' }, { status: 415 });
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

    const rateCheck = await checkRateLimit(`sodfa-msg:${userId}`, 30, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'لقد تجاوزت الحد المسموح من الطلبات.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: false, error: 'صيغة الطلب غير صحيحة' }, { status: 400 });
    }
    const parsed = messageSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' }, { status: 400 });
    const { conversationId, content: rawContent } = parsed.data;
    const content = sanitizeContent(rawContent);
    if (!content) {
      return NextResponse.json({ success: false, error: 'المحتوى مطلوب' }, { status: 400 });
    }

    const conv = await db.conversation.findUnique({ where: { id: conversationId } });
    if (!conv || (conv.participant1 !== userId && conv.participant2 !== userId)) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 403 });
    }

    const [message] = await db.$transaction([
      db.message.create({
        data: { conversationId: conv.id, senderId: userId, content },
        include: { sender: { select: { id: true, name: true, avatar: true } } },
      }),
      db.conversation.update({ where: { id: conv.id }, data: { lastMessageAt: new Date() } }),
    ]);

    return NextResponse.json({ success: true, message }, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    logger.error('[api/sodfa/messages POST]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}
