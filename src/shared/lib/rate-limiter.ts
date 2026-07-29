import { isKVAvailable, kvCheckRateLimit } from './rate-limiter-kv';

interface RateLimitEntry {
  timestamps: number[];
  maxWindowMs: number;
  lastAccess: number;
}

const store = new Map<string, RateLimitEntry>();

let lastCleanup = Date.now();
const CLEANUP_INTERVAL = 30_000;
const MAX_STORE_SIZE = 5_000;
const MAX_IDENTIFIER_LENGTH = 200;

function sanitizeIdentifier(identifier: string): string {
  return identifier.length > MAX_IDENTIFIER_LENGTH
    ? identifier.slice(0, MAX_IDENTIFIER_LENGTH)
    : identifier;
}

function cleanup() {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL) {
    if (store.size > MAX_STORE_SIZE) {
      const entries = Array.from(store.entries());
      entries.sort((a, b) => a[1].lastAccess - b[1].lastAccess);
      const toDelete = entries.length - MAX_STORE_SIZE;
      for (let i = 0; i < toDelete; i++) {
        store.delete(entries[i]![0]);
      }
    }
    return;
  }
  lastCleanup = now;
  if (store.size === 0) return;
  for (const [key, entry] of store) {
    const cutoff = now - entry.maxWindowMs;
    entry.timestamps = entry.timestamps.filter((t) => t > cutoff);
    if (entry.timestamps.length === 0) store.delete(key);
  }
  if (store.size > MAX_STORE_SIZE) {
    const entries = Array.from(store.entries());
    entries.sort((a, b) => a[1].lastAccess - b[1].lastAccess);
    const toDelete = entries.length - MAX_STORE_SIZE;
    for (let i = 0; i < toDelete; i++) {
      store.delete(entries[i]![0]);
    }
  }
}

export async function checkRateLimit(
  identifier: string,
  limit: number,
  windowMs: number
): Promise<{ allowed: boolean; remaining: number; retryAfter: number }> {
  if (isKVAvailable()) {
    const kvResult = await kvCheckRateLimit(identifier, limit, windowMs);
    if (kvResult) return kvResult;
  }

  const id = sanitizeIdentifier(identifier);
  cleanup();

  const now = Date.now();
  const cutoff = now - windowMs;

  let entry = store.get(id);
  if (!entry) {
    entry = { timestamps: [], maxWindowMs: windowMs, lastAccess: now };
    store.set(id, entry);
  }

  entry.lastAccess = now;
  entry.maxWindowMs = Math.max(entry.maxWindowMs, windowMs);
  if (windowMs < entry.maxWindowMs) entry.timestamps = entry.timestamps.filter((t) => t > now - windowMs);

  entry.timestamps = entry.timestamps.filter((t) => t > cutoff);

  if (entry.timestamps.length >= limit) {
    const oldest = entry.timestamps[0]!;
    const retryAfter = Math.ceil((oldest + windowMs - now) / 1000);
    return { allowed: false, remaining: 0, retryAfter: Math.max(retryAfter, 1) };
  }

  entry.timestamps.push(now);
  return { allowed: true, remaining: limit - entry.timestamps.length, retryAfter: 0 };
}

const IPV4_RE = /^\d{1,3}(\.\d{1,3}){3}$/;
const IPV6_RE = /^[0-9a-fA-F:]+$/;

function isValidIp(ip: string): boolean {
  return IPV4_RE.test(ip) || IPV6_RE.test(ip);
}

function isPrivateIp(ip: string): boolean {
  return /^10\.|^172\.(1[6-9]|2\d|3[01])\.|^192\.168\.|^127\.|^0\.|^100\.(6[4-9]|[7-9]\d|1[0-1]\d|12[0-7])\.|^169\.254\.|^::1$|^::ffff:|^fc|^fd/i.test(ip);
}

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const parts = forwarded.split(',').map(p => p.trim()).filter(Boolean);
    for (let i = parts.length - 1; i >= 0; i--) {
      const ip = parts[i]!;
      if (isValidIp(ip) && !isPrivateIp(ip)) return ip;
    }
    const anyIp = parts.find(p => isValidIp(p));
    if (anyIp) return anyIp;
  }
  const realIp = headers.get('x-real-ip');
  if (realIp && isValidIp(realIp.trim()) && !isPrivateIp(realIp.trim())) return realIp.trim();

  return 'unknown';
}
