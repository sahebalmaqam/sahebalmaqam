import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { getUserId } from '@/shared/lib/auth-constants';
import { PLANS } from '@/shared/lib/plans';
import { z } from 'zod';
import { checkRateLimit, getClientIp } from '@/shared/lib/rate-limiter';
import crypto from 'crypto';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const subscribeSchema = z.object({
  planId: z.string().min(1, 'الباقة مطلوبة'),
  billingCycle: z.enum(['monthly', 'yearly'], { message: 'دورة الفوترة غير صحيحة' }),
  paymentMethod: z.enum(['card', 'paypal', 'crypto'], { message: 'طريقة الدفع غير صحيحة' }),
});

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      return NextResponse.json(
        { success: false, error: 'Content-Type غير صالح' },
        { status: 415 }
      );
    }

    const ip = getClientIp(req.headers);
    const rateCheck = await checkRateLimit(`subscribe:${ip}`, 5, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. يرجى المحاولة بعد قليل' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: false, error: 'صيغة الطلب غير صحيحة' }, { status: 400 });
    }
    if (Buffer.byteLength(JSON.stringify(body), 'utf8') > 1024) {
      return NextResponse.json(
        { success: false, error: 'حجم الطلب كبير جداً.' },
        { status: 413 }
      );
    }
    const parsed = subscribeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' },
        { status: 400 }
      );
    }

    const userId = await getUserId();
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'يجب تسجيل الدخول أولا' },
        { status: 401 }
      );
    }

    const { planId, billingCycle, paymentMethod } = parsed.data;

    const plan = PLANS.find((p) => p.id === planId);
    if (!plan) {
      return NextResponse.json(
        { success: false, error: 'الباقة غير صحيحة' },
        { status: 400 }
      );
    }

    const amount = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
    const now = new Date();
    const expiry = new Date();
    if (billingCycle === 'monthly') {
      expiry.setMonth(expiry.getMonth() + 1);
      if (expiry.getDate() < now.getDate()) expiry.setDate(0);
    } else {
      expiry.setFullYear(expiry.getFullYear() + 1);
      if (expiry.getDate() < now.getDate()) expiry.setDate(0);
    }

    const payment = await db.$transaction(async (tx) => {
      const recheck = await tx.user.findUnique({
        where: { id: userId },
        select: { subscriptionStatus: true, subscriptionExpiry: true },
      });
      if (recheck?.subscriptionStatus === 'active' && recheck.subscriptionExpiry && recheck.subscriptionExpiry > new Date()) {
        return null;
      }
      return tx.payment.create({
        data: {
          userId,
          amount,
          currency: 'USD',
          plan: planId,
          billingCycle,
          paymentMethod,
          status: 'pending',
          transactionId: `txn_${crypto.randomUUID()}`,
        },
      });
    });

    if (!payment) {
      return NextResponse.json(
        { success: false, error: 'لديك اشتراك نشط بالفعل' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      payment: {
        id: payment.id,
        amount: payment.amount,
        transactionId: payment.transactionId,
      },
      subscription: {
        tier: planId,
        status: 'pending',
        expiry: expiry.toISOString(),
        start: now.toISOString(),
      },
      message: 'تم استلام طلب الاشتراك. سيتم تفعيله بعد تأكيد الدفع.',
    }, {
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
    });
  } catch (error) {
    logger.error('[api/subscription/subscribe]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json(
      { success: false, error: 'حدث خطأ أثناء معالجة الاشتراك' },
      { status: 500 }
    );
  }
}
