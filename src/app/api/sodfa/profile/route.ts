import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { getUserId } from '@/shared/lib/auth-constants';
import { checkRateLimit } from '@/shared/lib/rate-limiter';
import { cleanupUserConversations } from '@/shared/lib/conversation-cleanup';
import { logger } from '@/shared/lib/logger';
import { z } from 'zod';

const profileUpdateSchema = z.object({
  id: z.string().optional(),
  avatar: z.string().max(2048).optional(),
  name: z.string().min(1).max(100).optional(),
  age: z.number().int().min(18).max(100).optional(),
  gender: z.enum(['male', 'female']).optional(),
  country: z.string().min(1).max(100).optional(),
  city: z.string().max(100).optional(),
  bio: z.string().max(2000).optional(),
  zodiac: z.string().max(50).optional(),
  photos: z.array(
    z.string()
      .max(2048)
      .refine(
        (s) => /^https?:\/\/.+/.test(s),
        'رابط الصورة يجب أن يكون URL صالح (http/https)'
      )
  ).max(5).optional(),
  interests: z.array(z.string().max(50)).max(20).optional(),
  lookingFor: z.string().max(500).optional(),
  maritalStatus: z.string().max(50).optional(),
  education: z.string().max(100).optional(),
  job: z.string().max(100).optional(),
  height: z.number().int().min(50).max(250).optional(),
  weight: z.number().int().min(30).max(300).optional(),
  religion: z.string().max(50).optional(),
  sect: z.string().max(50).optional(),
  prayer: z.string().max(50).optional(),
  hijab: z.string().max(50).optional(),
  smoking: z.string().max(50).optional(),
  personality: z.string().max(100).optional(),
  children: z.string().max(50).optional(),
  workWith: z.string().max(50).optional(),
}).strict();

const deleteProfileSchema = z.object({
  confirmDelete: z.literal(true),
});

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const userId = await getUserId();
    if (!userId) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 401 });
    }

    const rateCheck = await checkRateLimit(`sodfa-profile-get:${userId}`, 60, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }

    const profile = await db.sodfaProfile.findUnique({ where: { userId: userId } });
    if (!profile) return NextResponse.json({ success: true, profile: null });
    return NextResponse.json({
      success: true,
      profile: {
        id: profile.id,
        name: profile.name,
        age: profile.age,
        gender: profile.gender,
        country: profile.country,
        city: profile.city,
        bio: profile.bio,
        zodiac: profile.zodiac,
        avatar: profile.avatar,
        photos: profile.photos,
        interests: profile.interests,
        lookingFor: profile.lookingFor,
        maritalStatus: profile.maritalStatus,
        education: profile.education,
        job: profile.job,
        height: profile.height,
        weight: profile.weight,
        religion: profile.religion,
        sect: profile.sect,
        prayer: profile.prayer,
        hijab: profile.hijab,
        smoking: profile.smoking,
        personality: profile.personality,
        children: profile.children,
        workWith: profile.workWith,
        active: profile.active,
        verified: profile.verified,
        createdAt: profile.createdAt.toISOString(),
      },
    }, { headers: { 'Cache-Control': 'private, no-store, no-cache, must-revalidate' } });
  } catch (error) {
    logger.error('[api/sodfa/profile GET]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      return NextResponse.json({ success: false, error: 'Content-Type غير صالح' }, { status: 415 });
    }

    const userId = await getUserId();
    if (!userId) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 401 });
    }

    const rateLimit = await checkRateLimit(`sodfa-profile-put:${userId}`, 20, 60_000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح. حاول مرة أخرى بعد قليل.' },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfter) } }
      );
    }

    const rawLength = parseInt(req.headers.get('content-length') || '0', 10);
    if (!Number.isFinite(rawLength) || rawLength > 65536) {
      return NextResponse.json({ success: false, error: 'حجم الطلب كبير جداً' }, { status: 413 });
    }
    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ success: false, error: 'صيغة الطلب غير صحيحة' }, { status: 400 });
    }
    const parsed = profileUpdateSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' }, { status: 400 });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- intentionally strip id to prevent PK mutation
    const { id: _ignored, ...clean } = parsed.data;
    if (!clean.name || clean.age === undefined || !clean.gender) {
      const existing = await db.sodfaProfile.findUnique({ where: { userId }, select: { id: true } });
      if (!existing) {
        return NextResponse.json({ success: false, error: 'الاسم والعمر والجنس مطلوبة عند إنشاء الملف' }, { status: 400 });
      }
    }
    const nullableFields = ['city', 'bio', 'zodiac', 'lookingFor', 'maritalStatus', 'education', 'job', 'religion', 'sect', 'prayer', 'hijab', 'smoking', 'personality', 'children', 'workWith'] as const;
    const normalizedUpdate = { ...clean };
    for (const f of nullableFields) {
      if (f in normalizedUpdate && !normalizedUpdate[f]) {
        (normalizedUpdate as Record<string, unknown>)[f] = null;
      }
    }
    const profile = await db.sodfaProfile.upsert({
      where: { userId },
      create: {
        userId,
        name: clean.name || '',
        age: clean.age ?? 18,
        gender: (clean.gender as 'male' | 'female') || 'male',
        country: clean.country || '',
        city: clean.city || null,
        bio: clean.bio || null,
        zodiac: clean.zodiac || null,
        photos: clean.photos ?? undefined,
        interests: clean.interests || [],
        lookingFor: clean.lookingFor || null,
        maritalStatus: clean.maritalStatus || null,
        education: clean.education || null,
        job: clean.job || null,
        height: clean.height || null,
        weight: clean.weight || null,
        religion: clean.religion || null,
        sect: clean.sect || null,
        prayer: clean.prayer || null,
        hijab: clean.hijab || null,
        smoking: clean.smoking || null,
        personality: clean.personality || null,
        children: clean.children || null,
        workWith: clean.workWith || null,
      },
      update: normalizedUpdate,
    });
    return NextResponse.json({
      success: true,
      profile: {
        id: profile.id,
        name: profile.name,
        age: profile.age,
        gender: profile.gender,
        country: profile.country,
        city: profile.city,
        bio: profile.bio,
        zodiac: profile.zodiac,
        avatar: profile.avatar,
        photos: profile.photos,
        interests: profile.interests,
        lookingFor: profile.lookingFor,
        maritalStatus: profile.maritalStatus,
        education: profile.education,
        job: profile.job,
        height: profile.height,
        weight: profile.weight,
        religion: profile.religion,
        sect: profile.sect,
        prayer: profile.prayer,
        hijab: profile.hijab,
        smoking: profile.smoking,
        personality: profile.personality,
        children: profile.children,
        workWith: profile.workWith,
        active: profile.active,
        verified: profile.verified,
        createdAt: profile.createdAt.toISOString(),
      },
    }, { headers: { 'Cache-Control': 'private, no-store, no-cache, must-revalidate' } });
  } catch (error) {
    logger.error('[api/sodfa/profile PUT]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      return NextResponse.json({ success: false, error: 'Content-Type غير صالح' }, { status: 415 });
    }

    const userId = await getUserId();
    if (!userId) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 401 });
    }

    const rateCheck = await checkRateLimit(`sodfa-profile-delete:${userId}`, 3, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'تم تجاوز الحد المسموح' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }

    const body = await req.json().catch(() => null);
    const parsed = deleteProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: 'يجب تأكيد الحذف بتمرير confirmDelete: true' },
        { status: 400 }
      );
    }

    const profile = await db.sodfaProfile.findUnique({ where: { userId: userId }, select: { id: true } });
    if (profile) {
      await db.$transaction(async (tx) => {
        await cleanupUserConversations(tx, userId);

        await tx.sodfaLike.deleteMany({ where: { likerId: profile.id } });
        await tx.sodfaLike.deleteMany({ where: { likedId: profile.id } });
        await tx.sodfaVisit.deleteMany({ where: { visitorId: profile.id } });
        await tx.sodfaVisit.deleteMany({ where: { visitedId: profile.id } });
        await tx.sodfaProfile.deleteMany({ where: { userId: userId } });
      });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    logger.error('[api/sodfa/profile DELETE]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'خطأ في الخادم' }, { status: 500 });
  }
}
