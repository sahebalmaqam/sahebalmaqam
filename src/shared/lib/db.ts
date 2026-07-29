import { PrismaClient } from '@prisma/client'
import { logger } from '@/shared/lib/logger'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

function buildDatabaseUrl(): string {
  const base = process.env.DATABASE_URL
  if (!base) throw new Error('DATABASE_URL is not set')

  const url = new URL(base)

  // Neon pooler requires pgbouncer=true for transaction-mode pooling
  if (!url.searchParams.has('pgbouncer')) url.searchParams.set('pgbouncer', 'true')

  // channel_binding is incompatible with PgBouncer transaction mode
  url.searchParams.delete('channel_binding')

  if (!url.searchParams.has('connection_limit')) url.searchParams.set('connection_limit', '10')
  if (!url.searchParams.has('pool_timeout')) url.searchParams.set('pool_timeout', '15')
  if (!url.searchParams.has('connect_timeout')) url.searchParams.set('connect_timeout', '15')
  // Close idle connections before PgBouncer drops them (Neon default idle: ~600s)
  if (!url.searchParams.has('idle_timeout')) url.searchParams.set('idle_timeout', '30')
  return url.toString()
}

function createClient(): PrismaClient {
  const isDev = process.env.NODE_ENV === 'development';
  return new PrismaClient({
    datasources: { db: { url: buildDatabaseUrl() } },
    log: [
      { emit: 'event', level: 'error' },
      ...(isDev ? (['warn'] as const) : []),
    ],
  });
}

export const db = globalForPrisma.prisma ?? createClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const emitter = db as any;
if (typeof emitter.$on === 'function') {
  emitter.$on('error', (event: { message: string; target?: string }) => {
    logger.error('[Prisma]', event.message, event.target ? { target: event.target } : undefined);
  });
}

if (typeof process !== 'undefined') {
  let disconnected = false;
  const onExit = async () => {
    if (disconnected) return;
    disconnected = true;
    try { await db.$disconnect() } catch { /* ignore */ }
  };
  process.once('beforeExit', () => { void onExit() });
  process.once('SIGINT', async () => { await onExit(); process.exit(130) });
  process.once('SIGTERM', async () => { await onExit(); process.exit(128 + 15) });
}