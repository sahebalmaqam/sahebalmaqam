import { NextRequest, NextResponse } from 'next/server';
import { logger } from '@/shared/lib/logger';

const ALLOWED_METHODS = ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'];
const MAX_BODY_BYTES = 16_000_000;

function resolveTrustedHosts(): string[] {
  const raw = process.env.TRUSTED_HOST || process.env.VERCEL_URL || '';
  if (!raw) return [];
  return raw.split(',').map(entry => entry.trim()).filter(Boolean).flatMap(entry => {
    try {
      return [new URL(entry.startsWith('http') ? entry : `https://${entry}`).hostname];
    } catch {
      if (process.env.NODE_ENV !== 'production') logger.warn('[proxy] failed to parse TRUSTED_HOST entry:', entry);
      const fallback = entry.split('/')[0] || '';
      return fallback ? [fallback] : [];
    }
  });
}

const TRUSTED_HOSTS = resolveTrustedHosts();

function isHostTrusted(hostname: string): boolean {
  return TRUSTED_HOSTS.some(h => h === hostname);
}

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  if (!TRUSTED_HOSTS.length) {
    if (process.env.NODE_ENV !== 'production') {
      try {
        const hostname = new URL(origin).hostname;
        return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '0.0.0.0';
      } catch {
        return false;
      }
    }
    return false;
  }
  try {
    const hostname = new URL(origin).hostname;
    if (isHostTrusted(hostname)) return true;
    if (process.env.NODE_ENV !== 'production' && (hostname === 'localhost' || hostname === '127.0.0.1')) return true;
    return false;
  } catch {
    if (process.env.NODE_ENV !== 'production') logger.warn('[proxy] failed to parse origin:', origin);
    return false;
  }
}

function isAllowedReferer(referer: string | null): boolean {
  if (!referer) return false;
  if (!TRUSTED_HOSTS.length) {
    if (process.env.NODE_ENV !== 'production') {
      try {
        const hostname = new URL(referer).hostname;
        return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '0.0.0.0';
      } catch {
        return false;
      }
    }
    return false;
  }
  try {
    const hostname = new URL(referer).hostname;
    if (isHostTrusted(hostname)) return true;
    if (process.env.NODE_ENV !== 'production' && (hostname === 'localhost' || hostname === '127.0.0.1')) return true;
    return false;
  } catch {
    if (process.env.NODE_ENV !== 'production') logger.warn('[proxy] failed to parse referer:', referer);
    return false;
  }
}

export default function proxy(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  const method = req.method.toUpperCase();
  if (!ALLOWED_METHODS.includes(method)) {
    return NextResponse.json(
      { success: false, error: 'Method not allowed' },
      { status: 405 }
    );
  }

  if (method === 'OPTIONS') {
    if (!TRUSTED_HOSTS.length) {
      if (process.env.NODE_ENV !== 'production') {
        const devOrigin = req.headers.get('origin') || '';
        try {
          const hostname = new URL(devOrigin).hostname;
          if (hostname !== 'localhost' && hostname !== '127.0.0.1' && hostname !== '0.0.0.0') {
            return NextResponse.json(
              { success: false, error: 'CORS not configured' },
              { status: 403 }
            );
          }
        } catch {
          return NextResponse.json(
            { success: false, error: 'CORS not configured' },
            { status: 403 }
          );
        }
        return new NextResponse(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': devOrigin,
            'Access-Control-Allow-Methods': ALLOWED_METHODS.join(', '),
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
            'Access-Control-Allow-Credentials': 'true',
            'Access-Control-Max-Age': '86400',
          },
        });
      }
      return NextResponse.json(
        { success: false, error: 'CORS not configured' },
        { status: 403 }
      );
    }
    const reqOrigin = req.headers.get('origin');
    const allowedOrigin = reqOrigin && isAllowedOrigin(reqOrigin) ? reqOrigin : `https://${TRUSTED_HOSTS[0]}`;
    return new NextResponse(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': allowedOrigin,
        'Access-Control-Allow-Methods': ALLOWED_METHODS.join(', '),
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Allow-Credentials': 'true',
        'Access-Control-Max-Age': '86400',
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set('X-Request-Id', crypto.randomUUID());
  response.headers.set('Vary', 'Origin');

  if (method !== 'GET' && method !== 'HEAD') {
    const contentLength = Number(req.headers.get('content-length') || '0');
    const transferEncoding = req.headers.get('transfer-encoding');
    if (!Number.isFinite(contentLength) || contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, error: 'Request body too large' },
        { status: 413 }
      );
    }
    if (transferEncoding && transferEncoding.toLowerCase().includes('chunked')) {
      return NextResponse.json(
        { success: false, error: 'Chunked transfer encoding not allowed' },
        { status: 413 }
      );
    }

    const origin = req.headers.get('origin');
    const referer = req.headers.get('referer');

    if (!origin && !referer) {
      return NextResponse.json(
        { success: false, error: 'Missing security headers' },
        { status: 403 }
      );
    }
    if (origin && !isAllowedOrigin(origin)) {
      return NextResponse.json(
        { success: false, error: 'Origin not allowed' },
        { status: 403 }
      );
    }
    if (!origin && referer && !isAllowedReferer(referer)) {
      return NextResponse.json(
        { success: false, error: 'Referer not allowed' },
        { status: 403 }
      );
    }
  }

  const reqOrigin = req.headers.get('origin');
  if (reqOrigin && isAllowedOrigin(reqOrigin)) {
    response.headers.set('Access-Control-Allow-Origin', reqOrigin);
    response.headers.set('Access-Control-Allow-Credentials', 'true');
    response.headers.set('Access-Control-Expose-Headers', 'X-Request-Id');
  }

  return response;
}

export const config = {
  matcher: '/api/:path*',
};
