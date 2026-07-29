import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/shared/lib/db';
import { writeFile, mkdir, readdir, unlink } from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import { getUserId } from '@/shared/lib/auth-constants';
import { checkRateLimit } from '@/shared/lib/rate-limiter';
import { logger } from '@/shared/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type');
    if (!contentType?.includes('multipart/form-data')) {
      return NextResponse.json(
        { success: false, error: 'Content-Type غير صالح' },
        { status: 415 }
      );
    }

    const userId = await getUserId();
    if (!userId) {
      return NextResponse.json({ success: false, error: 'غير مصرح' }, { status: 401 });
    }

    const rateCheck = await checkRateLimit(`avatar-upload:${userId}`, 5, 60_000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { success: false, error: 'لقد تجاوزت الحد المسموح من الرفع.' },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfter) } }
      );
    }
    const formData = await request.formData();
    const file = formData.get('avatar') as File | null;
    if (!file) {
      return NextResponse.json({ success: false, error: 'الملف مطلوب' }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ success: false, error: 'نوع الملف غير مدعوم. يرجى رفع JPG, PNG, WebP أو GIF' }, { status: 400 });
    }

    // Validate size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ success: false, error: 'حجم الصورة يجب أن لا يتجاوز 5MB' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Double-check actual size (Content-Length can be spoofed)
    if (buffer.length > 5 * 1024 * 1024) {
      return NextResponse.json({ success: false, error: 'حجم الصورة يجب أن لا يتجاوز 5MB' }, { status: 400 });
    }

    // Verify magic bytes to prevent file type spoofing (OWASP ASVS 6.5.3)
    const magicBytes: Record<string, number[][]> = {
      'image/jpeg': [[0xff, 0xd8, 0xff]],
      'image/png':  [[0x89, 0x50, 0x4e, 0x47]],
      'image/webp': [[0x52, 0x49, 0x46, 0x46]],
      'image/gif':  [[0x47, 0x49, 0x46, 0x38]],
    };
    const expectedMagic = magicBytes[file.type];
    if (!expectedMagic || !expectedMagic.some(magic => magic.every((byte, i) => buffer[i] === byte))) {
      return NextResponse.json({ success: false, error: 'الملف ليس صورة حقيقية' }, { status: 400 });
    }

    // Process through sharp to validate, strip metadata, and normalize
    let processed: Buffer;
    try {
      processed = await sharp(buffer)
        .resize(400, 400, { fit: 'cover' })
        .jpeg({ quality: 85 })
        .toBuffer();
    } catch {
      return NextResponse.json({ success: false, error: 'الملف ليس صورة صالحة' }, { status: 400 });
    }

    const ext = 'jpg';
    const safeUserId = userId.replace(/[^a-zA-Z0-9_-]/g, '_');
    const filename = `avatar_${safeUserId}_${Date.now()}.${ext}`;
    const avatarsDir = path.join(process.cwd(), 'public', 'avatars');

    try {
      await mkdir(avatarsDir, { recursive: true });
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'code' in err && (err as { code: string }).code !== 'EEXIST') {
        throw err;
      }
    }

    // Clean up old avatars for this user
    try {
      const existingFiles = await readdir(avatarsDir);
      const oldFiles = existingFiles.filter(
        (f) => f.startsWith(`avatar_${safeUserId}_`) && f !== filename
      );
      await Promise.all(oldFiles.map((f) => unlink(path.join(avatarsDir, f)).catch((err: unknown) => {
        logger.error('[api/user/avatar] cleanup unlink failed:', f, err instanceof Error ? err.message : 'unknown');
      })));
    } catch {
      // ignore cleanup errors
    }

    await writeFile(path.join(avatarsDir, filename), processed);
    const avatarUrl = `/avatars/${filename}`;

    try {
      await db.user.update({ where: { id: userId }, data: { avatar: avatarUrl } });
    } catch (dbErr) {
      try { await unlink(path.join(avatarsDir, filename)); } catch { /* cleanup best effort */ }
      throw dbErr;
    }

    return NextResponse.json({ success: true, avatarUrl }, {
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
    });
  } catch (error) {
    logger.error('[api/user/avatar]', error instanceof Error ? error.message : 'unknown');
    return NextResponse.json({ success: false, error: 'فشل رفع الصورة' }, { status: 500 });
  }
}
