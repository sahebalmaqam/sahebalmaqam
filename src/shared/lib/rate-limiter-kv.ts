/**
 * KV-backed rate limiter using Vercel KV REST API.
 * Falls back gracefully if KV_REST_API_URL / KV_REST_API_TOKEN are not set.
 * No additional dependencies required — uses native fetch.
 *
 * Uses fixed-window counting via Redis INCR (atomic) to avoid read-modify-write races.
 */

const KV_URL = process.env.KV_REST_API_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN;
const KV_AVAILABLE = Boolean(KV_URL && KV_TOKEN);
const MAX_KV_IDENTIFIER_LENGTH = 200;

function sanitizeKvIdentifier(identifier: string): string {
  return identifier.length > MAX_KV_IDENTIFIER_LENGTH
    ? identifier.slice(0, MAX_KV_IDENTIFIER_LENGTH)
    : identifier;
}

async function kvPipeline(commands: Array<{ cmd: string; args: (string | number)[] }>): Promise<unknown[] | null> {
  if (!KV_URL || !KV_TOKEN) return null;
  try {
    const res = await fetch(`${KV_URL}/pipeline`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${KV_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(commands.map(({ cmd, args }) => ({ command: cmd, args }))),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    const data = await res.json() as { results: unknown[] };
    return data.results;
  } catch {
    return null;
  }
}

export function isKVAvailable(): boolean {
  return KV_AVAILABLE;
}

/**
 * Atomic fixed-window rate limit check using KV.
 * Uses INCR + EXPIRE in a single pipeline to avoid TTL race conditions.
 */
export async function kvCheckRateLimit(
  identifier: string,
  limit: number,
  windowMs: number,
): Promise<{ allowed: boolean; remaining: number; retryAfter: number } | null> {
  const key = `rl:${sanitizeKvIdentifier(identifier)}`;
  const ttlSec = Math.ceil(windowMs / 1000);

  const results = await kvPipeline([
    { cmd: 'incr', args: [key] },
    { cmd: 'expire', args: [key, ttlSec] },
    { cmd: 'ttl', args: [key] },
  ]);

  if (!results || results.length < 3) return null;

  const count = typeof results[0] === 'object' && results[0] !== null && 'result' in (results[0] as Record<string, unknown>)
    ? Number((results[0] as { result: unknown }).result)
    : Number(results[0]);

  const ttl = typeof results[2] === 'object' && results[2] !== null && 'result' in (results[2] as Record<string, unknown>)
    ? Number((results[2] as { result: unknown }).result)
    : Number(results[2]);

  if (Number.isNaN(count) || Number.isNaN(ttl)) return null;

  if (count > limit) {
    const retryAfter = ttl > 0 ? ttl : ttlSec;
    return { allowed: false, remaining: 0, retryAfter: Math.max(retryAfter, 1) };
  }

  return { allowed: true, remaining: Math.max(0, limit - count), retryAfter: 0 };
}
