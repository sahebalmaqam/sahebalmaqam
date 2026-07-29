import { describe, it, expect, vi, afterEach } from 'vitest';

vi.mock('@/shared/lib/auth-constants', async () => {
  const actual = await vi.importActual<typeof import('@/shared/lib/auth-constants')>('@/shared/lib/auth-constants');
  return {
    ...actual,
    requireSubscription: vi.fn().mockResolvedValue('test-user-id'),
  };
});

import { POST, GET } from '@/app/api/basir/chat/route';

function createPostRequest(body: Record<string, unknown>, headers?: Record<string, string>) {
  return new Request('http://localhost/api/basir/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  }) as unknown as import('next/server').NextRequest;
}

describe('POST /api/basir/chat', () => {
  const originalEnv = process.env.GROQ_API_KEY;

  afterEach(() => {
    process.env.GROQ_API_KEY = originalEnv;
    vi.restoreAllMocks();
  });

  it('returns AI response via Groq when API succeeds', async () => {
    process.env.GROQ_API_KEY = 'gsk_test_key';

    vi.spyOn(global, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({
        choices: [{ message: { content: 'السلام عليكم، كيف يمكنني مساعدتك اليوم؟' } }],
      }), { status: 200 }),
    );

    const req = createPostRequest({ message: 'مرحبا' });
    const res = await POST(req);
    const data = await res.json();

    expect(data.success).toBe(true);
    expect(data.response).toBe('السلام عليكم، كيف يمكنني مساعدتك اليوم؟');
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('falls back to keyword matching when Groq returns non-OK', async () => {
    process.env.GROQ_API_KEY = 'gsk_test_key';

    vi.spyOn(global, 'fetch').mockResolvedValueOnce(
      new Response('error', { status: 500 }),
    );

    const req = createPostRequest({ message: 'أشعر بالقلق' });
    const res = await POST(req);
    const data = await res.json();

    expect(data.success).toBe(true);
    expect(typeof data.response).toBe('string');
    expect(data.response.length).toBeGreaterThan(0);
  });

  it('falls back when GROQ_API_KEY is missing', async () => {
    delete process.env.GROQ_API_KEY;

    const req = createPostRequest({ message: 'أريد الهدف' });
    const res = await POST(req);
    const data = await res.json();

    expect(data.success).toBe(true);
    expect(typeof data.response).toBe('string');
  });

  it('falls back when Groq fetch throws', async () => {
    process.env.GROQ_API_KEY = 'gsk_test_key';

    vi.spyOn(global, 'fetch').mockRejectedValueOnce(new Error('Network error'));

    const req = createPostRequest({ message: 'كيف أشكر الله' });
    const res = await POST(req);
    const data = await res.json();

    expect(data.success).toBe(true);
    expect(typeof data.response).toBe('string');
  });

  it('returns 400 on invalid request body', async () => {
    const req = createPostRequest({});
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.success).toBe(false);
  });

  it('returns 400 when message exceeds max length', async () => {
    const req = createPostRequest({ message: 'x'.repeat(2001) });
    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(400);
    expect(data.success).toBe(false);
  });

  it('passes history to Groq API', async () => {
    process.env.GROQ_API_KEY = 'gsk_test_key';

    const fetchMock = vi.spyOn(global, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({
        choices: [{ message: { content: 'رد ذكي' } }],
      }), { status: 200 }),
    );

    const history = [
      { role: 'user', content: 'سؤال سابق' },
      { role: 'assistant', content: 'رد سابق' },
    ];
    const req = createPostRequest({ message: 'سؤال جديد', history });
    await POST(req);

    const init = fetchMock.mock.calls[0]![1] as RequestInit;
    const body = JSON.parse(String(init.body));
    expect(body.messages).toHaveLength(4);
    expect(body.messages[0].role).toBe('system');
    expect(body.messages[1].content).toContain('سؤال سابق');
    expect(body.messages[2].content).toBe('رد سابق');
    expect(body.messages[3].content).toContain('سؤال جديد');
  });

  it('extracts content from choices[0].message.content', async () => {
    process.env.GROQ_API_KEY = 'gsk_test_key';

    vi.spyOn(global, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({
        choices: [{ message: { content: null } }],
      }), { status: 200 }),
    );

    const req = createPostRequest({ message: 'اختبار' });
    const res = await POST(req);
    const data = await res.json();

    expect(data.success).toBe(true);
    expect(typeof data.response).toBe('string');
  });
});

describe('GET /api/basir/chat', () => {
  it('returns section info', async () => {
    const res = await GET();
    const data = await res.json();

    expect(data.section).toBe('basir');
    expect(data.status).toBe('online');
    expect(data.description).toContain('بصير');
  });
});
