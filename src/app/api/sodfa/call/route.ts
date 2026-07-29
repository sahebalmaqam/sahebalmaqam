import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { requireSubscription, AuthError } from '@/shared/lib/auth-constants';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';
import { z } from 'zod';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_SDP_SIZE = 10000;
const MAX_ICE_CANDIDATE_SIZE = 2000;

const callSchema = z.object({
  conversationId: z.string().min(1, 'معرف المحادثة مطلوب'),
  callType: z.enum(['audio', 'video']).optional(),
  action: z.enum(['offer', 'answer', 'reject', 'end', 'check', 'ice-candidate']),
  offer: z.record(z.string(), z.unknown()).optional(),
  answer: z.record(z.string(), z.unknown()).optional(),
  candidate: z.record(z.string(), z.unknown()).optional(),
});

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

    const ip = getClientIp(req.headers);
    const rateCheck = await checkRateLimit(`sodfa-call:${ip}`, 10, 60_000);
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
    const parsed = callSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' },
        { status: 400 }
      );
    }

    const { conversationId, callType, action, offer, answer, candidate } = parsed.data;

    const conv = await db.conversation.findUnique({ where: { id: conversationId } });
    if (!conv || (conv.participant1 !== userId && conv.participant2 !== userId)) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 403 });
    }

    const otherUserId = conv.participant1 === userId ? conv.participant2 : conv.participant1;

    if (action === 'offer') {
      if (offer && JSON.stringify(offer).length > MAX_SDP_SIZE) {
        return NextResponse.json({ success: false, error: 'بيانات SDP كبيرة جداً' }, { status: 400 });
      }
      const session = await db.$transaction(async (tx) => {
        const activeCall = await tx.callSession.findFirst({
          where: {
            OR: [{ callerId: userId }, { calleeId: userId }],
            status: { in: ['pending', 'accepted'] },
          },
        });
        if (activeCall) return null;
        const existingPending = await tx.callSession.findFirst({
          where: { conversationId, callerId: userId, status: 'pending' },
        });
        if (existingPending) return existingPending;
        return tx.callSession.create({
          data: {
            conversationId,
            callerId: userId,
            calleeId: otherUserId,
            callType: callType || 'audio',
            status: 'pending',
            sdpOffer: offer ? JSON.stringify(offer) : null,
          },
        });
      });
      if (!session) {
        return NextResponse.json({ success: false, error: 'لديك مكالمة نشطة بالفعل' }, { status: 409 });
      }
      return NextResponse.json({ success: true, sessionId: session.id });
    }

    if (action === 'answer') {
      if (answer && JSON.stringify(answer).length > MAX_SDP_SIZE) {
        return NextResponse.json({ success: false, error: 'بيانات SDP كبيرة جداً' }, { status: 400 });
      }
      const session = await db.$transaction(async (tx) => {
        const activeCall = await tx.callSession.findFirst({
          where: {
            OR: [{ callerId: userId }, { calleeId: userId }],
            status: 'accepted',
            conversationId: { not: conversationId },
          },
        });
        if (activeCall) return 'ACTIVE_IN_OTHER';
        const pending = await tx.callSession.findFirst({
          where: { conversationId, calleeId: userId, status: 'pending' },
          orderBy: { createdAt: 'desc' },
          select: { id: true },
        });
        if (!pending) return null;
        return tx.callSession.update({
          where: { id: pending.id },
          data: { status: 'accepted', startedAt: new Date(), sdpAnswer: answer ? JSON.stringify(answer) : null },
        });
      });
      if (session === 'ACTIVE_IN_OTHER') {
        return NextResponse.json({ success: false, error: 'لديك مكالمة نشطة في محادثة أخرى' }, { status: 409 });
      }
      if (!session) {
        return NextResponse.json({ success: false, error: 'لا يوجد مكالمة معلقة' }, { status: 404 });
      }
      return NextResponse.json({ success: true, sessionId: session.id });
    }

    if (action === 'reject') {
      const result = await db.$transaction(async (tx) => {
        const pending = await tx.callSession.findFirst({
          where: { conversationId, calleeId: userId, status: 'pending' },
          select: { id: true },
        });
        if (!pending) return null;
        return tx.callSession.update({ where: { id: pending.id }, data: { status: 'rejected' } });
      });
      if (!result) {
        return NextResponse.json({ success: false, error: 'لا توجد مكالمة معلقة' }, { status: 404 });
      }
      return NextResponse.json({ success: true });
    }

    if (action === 'end') {
      const ended = await db.$transaction(async (tx) => {
        const s = await tx.callSession.findFirst({
          where: {
            conversationId,
            OR: [{ callerId: userId }, { calleeId: userId }],
            status: { in: ['pending', 'accepted'] },
          },
          orderBy: { createdAt: 'desc' },
        });
        if (!s) return null;
        const duration = s.startedAt ? Math.floor((Date.now() - s.startedAt.getTime()) / 1000) : 0;
        return tx.callSession.update({ where: { id: s.id }, data: { status: 'ended', endedAt: new Date(), duration } });
      });
      if (!ended) {
        return NextResponse.json({ success: false, error: 'لا توجد مكالمة نشطة' }, { status: 404 });
      }
      return NextResponse.json({ success: true });
    }

    if (action === 'check') {
      const STALE_CALL_MINUTES = 5;
      const staleThreshold = new Date(Date.now() - STALE_CALL_MINUTES * 60_000);
      await db.callSession.updateMany({
        where: { calleeId: userId, conversationId, status: 'pending', createdAt: { lt: staleThreshold } },
        data: { status: 'missed' },
      });

      const session = await db.callSession.findFirst({
        where: { conversationId, calleeId: userId, status: 'pending' },
        orderBy: { createdAt: 'desc' },
      });
      return NextResponse.json({
        success: true,
        session: session
          ? { id: session.id, callerId: session.callerId, callType: session.callType, status: session.status }
          : null,
      });
    }

    if (action === 'ice-candidate') {
      const MAX_ICE = 50;
      if (!candidate) return NextResponse.json({ success: false, error: 'بيانات ICE مطلوبة' }, { status: 400 });
      const serialized = JSON.stringify(candidate);
      if (serialized.length > MAX_ICE_CANDIDATE_SIZE) {
        return NextResponse.json({ success: false, error: 'بيانات ICE candidate كبيرة جداً' }, { status: 400 });
      }
      const sessionId = await db.$transaction(async (tx) => {
        const s = await tx.callSession.findFirst({
          where: {
            conversationId,
            OR: [{ callerId: userId }, { calleeId: userId }],
            status: { in: ['pending', 'accepted'] },
          },
          orderBy: { createdAt: 'desc' },
          select: { id: true },
        });
        if (!s) return null;
        // Atomic append via raw SQL to eliminate TOCTOU race on JSONB array
        await db.$executeRawUnsafe(
          `UPDATE "CallSession" SET "iceCandidates" = COALESCE("iceCandidates", '[]'::jsonb) || $1::jsonb WHERE id = $2`,
          serialized,
          s.id
        );
        // Trim if over MAX_ICE
        const updated = await db.$queryRawUnsafe<{ ice_candidates: unknown }[]>(
          `SELECT "iceCandidates" FROM "CallSession" WHERE id = $1`,
          s.id
        );
        const current = updated[0]?.ice_candidates;
        if (Array.isArray(current) && current.length > MAX_ICE) {
          const trimmed = current.slice(current.length - MAX_ICE);
          await db.$executeRawUnsafe(
            `UPDATE "CallSession" SET "iceCandidates" = $1::jsonb WHERE id = $2`,
            JSON.stringify(trimmed),
            s.id
          );
        }
        return s.id;
      });
      if (!sessionId) {
        return NextResponse.json({ success: false, error: 'لا توجد مكالمة نشطة' }, { status: 404 });
      }
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, error: 'إجراء غير معروف' }, { status: 400 });
  } catch (error) {
    logger.error('[sodfa/call]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}
