import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('next/server', () => {
  class MockNextResponse extends Response {
    constructor(body?: BodyInit | null, init?: ResponseInit) {
      const headers = new Headers(init?.headers);
      super(body, { ...init, headers });
    }

    static json(body: unknown, init?: ResponseInit) {
      return new MockNextResponse(JSON.stringify(body), {
        status: init?.status ?? 200,
        headers: { 'content-type': 'application/json', ...init?.headers },
      });
    }

    static next() {
      const res = new MockNextResponse(null, { status: 200 });
      res.headers.set('X-Request-Id', crypto.randomUUID());
      return res;
    }
  }

  return {
    NextRequest: class {},
    NextResponse: MockNextResponse,
  };
});

function makeReq(path: string, opts: { method?: string; headers?: Record<string, string> } = {}) {
  const url = new URL(path, 'http://localhost:3000');
  const method = opts.method ?? 'GET';
  const headers = new Headers(opts.headers ?? {});
  return { nextUrl: url, method, headers } as unknown as import('next/server').NextRequest;
}

let proxy: typeof import('@/proxy').default;

beforeEach(async () => {
  vi.resetModules();
  process.env.TRUSTED_HOST = 'localhost:3000';
  const mod = await import('@/proxy');
  proxy = mod.default;
});

describe('proxy – method blocking', () => {
  it('allows GET requests', () => {
    const req = makeReq('/api/test');
    const res = proxy(req);
    expect(res.status).toBe(200);
  });

  it('allows POST requests', () => {
    const req = makeReq('/api/test', { method: 'POST', headers: { origin: 'http://localhost:3000' } });
    const res = proxy(req);
    expect(res.status).toBe(200);
  });

  it('rejects TRACE method', async () => {
    const req = makeReq('/api/test', { method: 'TRACE' });
    const res = proxy(req) as Response;
    const body = JSON.parse(await res.text());
    expect(res.status).toBe(405);
    expect(body.error).toBe('Method not allowed');
  });

  it('rejects CONNECT method', () => {
    const req = makeReq('/api/test', { method: 'CONNECT' });
    const res = proxy(req) as Response;
    expect(res.status).toBe(405);
  });
});

describe('proxy – non-API passthrough', () => {
  it('skips middleware for non-/api/ paths', () => {
    const req = makeReq('/about');
    const res = proxy(req);
    expect(res.status).toBe(200);
  });

  it('skips middleware for static assets', () => {
    const req = makeReq('/favicon.ico');
    const res = proxy(req);
    expect(res.status).toBe(200);
  });
});

describe('proxy – body size limit', () => {
  it('rejects POST with content-length > 16MB', async () => {
    const req = makeReq('/api/test', {
      method: 'POST',
      headers: { origin: 'http://localhost:3000', 'content-length': '20000000' },
    });
    const res = proxy(req) as Response;
    const body = JSON.parse(await res.text());
    expect(res.status).toBe(413);
    expect(body.error).toBe('Request body too large');
  });

  it('allows POST with content-length under 16MB', () => {
    const req = makeReq('/api/test', {
      method: 'POST',
      headers: { origin: 'http://localhost:3000', 'content-length': '500' },
    });
    const res = proxy(req);
    expect(res.status).toBe(200);
  });

  it('rejects chunked transfer encoding', async () => {
    const req = makeReq('/api/test', {
      method: 'POST',
      headers: { origin: 'http://localhost:3000', 'transfer-encoding': 'chunked' },
    });
    const res = proxy(req) as Response;
    const body = JSON.parse(await res.text());
    expect(res.status).toBe(413);
    expect(body.error).toBe('Chunked transfer encoding not allowed');
  });
});

describe('proxy – origin/referer validation', () => {
  it('rejects POST with no origin and no referer', async () => {
    const req = makeReq('/api/test', { method: 'POST' });
    const res = proxy(req) as Response;
    const body = JSON.parse(await res.text());
    expect(res.status).toBe(403);
    expect(body.error).toBe('Missing security headers');
  });

  it('rejects POST with disallowed origin', async () => {
    const req = makeReq('/api/test', {
      method: 'POST',
      headers: { origin: 'http://evil.com' },
    });
    const res = proxy(req) as Response;
    const body = JSON.parse(await res.text());
    expect(res.status).toBe(403);
    expect(body.error).toBe('Origin not allowed');
  });

  it('accepts POST with allowed origin', () => {
    const req = makeReq('/api/test', {
      method: 'POST',
      headers: { origin: 'http://localhost:3000' },
    });
    const res = proxy(req);
    expect(res.status).toBe(200);
  });

  it('rejects POST with disallowed referer when no origin', async () => {
    const req = makeReq('/api/test', {
      method: 'POST',
      headers: { referer: 'http://evil.com/page' },
    });
    const res = proxy(req) as Response;
    const body = JSON.parse(await res.text());
    expect(res.status).toBe(403);
    expect(body.error).toBe('Referer not allowed');
  });

  it('accepts POST with allowed referer when no origin', () => {
    const req = makeReq('/api/test', {
      method: 'POST',
      headers: { referer: 'http://localhost:3000/page' },
    });
    const res = proxy(req);
    expect(res.status).toBe(200);
  });
});

describe('proxy – GET requests skip origin check', () => {
  it('allows GET without origin or referer', () => {
    const req = makeReq('/api/basir/chat');
    const res = proxy(req);
    expect(res.status).toBe(200);
  });

  it('allows GET with any origin (no check)', () => {
    const req = makeReq('/api/plans', {
      headers: { origin: 'http://evil.com' },
    });
    const res = proxy(req);
    expect(res.status).toBe(200);
  });
});

describe('proxy – OPTIONS/CORS', () => {
  it('returns CORS headers for OPTIONS with trusted host', () => {
    const req = makeReq('/api/test', { method: 'OPTIONS' });
    const res = proxy(req) as Response;
    expect(res.status).toBe(204);
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('https://localhost');
    expect(res.headers.get('Access-Control-Allow-Methods')).toContain('POST');
    expect(res.headers.get('Access-Control-Max-Age')).toBe('86400');
  });
});

describe('proxy – response headers', () => {
  it('sets X-Request-Id on successful requests', () => {
    const req = makeReq('/api/test');
    const res = proxy(req) as Response;
    expect(res.headers.get('X-Request-Id')).toBeTruthy();
  });

  it('sets Vary header', () => {
    const req = makeReq('/api/test');
    const res = proxy(req) as Response;
    expect(res.headers.get('Vary')).toBe('Origin');
  });

  it('sets Access-Control-Allow-Origin for allowed origins', () => {
    const req = makeReq('/api/test', {
      method: 'POST',
      headers: { origin: 'http://localhost:3000' },
    });
    const res = proxy(req) as Response;
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('http://localhost:3000');
    expect(res.headers.get('Access-Control-Expose-Headers')).toBe('X-Request-Id');
  });
});

describe('proxy – config', () => {
  it('exports matcher for /api/:path*', async () => {
    const mod = await import('@/proxy');
    expect(mod.config?.matcher).toBe('/api/:path*');
  });
});
