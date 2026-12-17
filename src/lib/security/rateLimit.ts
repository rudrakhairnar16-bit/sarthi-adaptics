/**
 * Rate Limiter — Sarthi
 * Supports in-memory (default) and Upstash Redis (production) adapters.
 * Falls back to in-memory when Redis is not configured.
 */

interface RateLimitRecord {
  count: number;
  resetAt: number;
}

interface RateLimiter {
  check: (identifier: string) => RateLimitResult | Promise<RateLimitResult>;
  store?: Map<string, RateLimitRecord>;
}

export interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
  retryAfter?: number;
}

const IS_PROD = process.env.NODE_ENV === 'production';

const DEFAULT_CONFIG: RateLimitConfig = {
  windowMs: 60_000, // 1 minute
  maxRequests: IS_PROD ? 60 : 300,
};

const AI_ROUTE_CONFIG: RateLimitConfig = {
  windowMs: 60_000, // 1 minute
  maxRequests: IS_PROD ? 10 : 60,
};

export function getDefaultRateLimitMax(): number {
  return DEFAULT_CONFIG.maxRequests;
}

function createInMemoryLimiter(config: RateLimitConfig): RateLimiter {
  const store = new Map<string, RateLimitRecord>();

  function checkRateLimit(identifier: string): RateLimitResult {
    const now = Date.now();
    const record = store.get(identifier);

    if (!record || now > record.resetAt) {
      store.set(identifier, { count: 1, resetAt: now + config.windowMs });
      return {
        allowed: true,
        remaining: config.maxRequests - 1,
        resetAt: now + config.windowMs,
      };
    }

    if (record.count >= config.maxRequests) {
      const retryAfter = Math.ceil((record.resetAt - now) / 1000);
      return {
        allowed: false,
        remaining: 0,
        resetAt: record.resetAt,
        retryAfter,
      };
    }

    record.count++;
    return {
      allowed: true,
      remaining: config.maxRequests - record.count,
      resetAt: record.resetAt,
    };
  }

  return { check: checkRateLimit, store };
}

function hasUpstashConfig(): boolean {
  return !!(
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN
  );
}

let redisLimiter: RateLimiter | null = null;
let redisInit = false;

async function getRedisLimiter(config: RateLimitConfig): Promise<RateLimiter | null> {
  if (redisInit) return redisLimiter;
  redisInit = true;

  if (!hasUpstashConfig()) {
    redisLimiter = null;
    return null;
  }

  try {
    // Dynamic import so the package is optional
    const { Redis } = await import('@upstash/redis');
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    });

    function makeKey(identifier: string): string {
      return `ratelimit:${identifier}`;
    }

    redisLimiter = {
      check: async (identifier: string): Promise<RateLimitResult> => {
        const key = makeKey(identifier);
        const now = Date.now();
        const windowStart = now - (now % config.windowMs);
        const windowEnd = windowStart + config.windowMs;

        const count = (await redis.incr(key)) as number;
        await redis.expireat(key, Math.ceil(windowEnd / 1000));

        if (count > config.maxRequests) {
          return {
            allowed: false,
            remaining: 0,
            resetAt: windowEnd,
            retryAfter: Math.ceil((windowEnd - now) / 1000),
          };
        }

        return {
          allowed: true,
          remaining: config.maxRequests - count,
          resetAt: windowEnd,
        };
      },
    };
    return redisLimiter;
  } catch {
    redisLimiter = null;
    return null;
  }
}

// Global rate limiter instances (in-memory default)
const memoryGlobal = createInMemoryLimiter(DEFAULT_CONFIG);
const memoryAI = createInMemoryLimiter(AI_ROUTE_CONFIG);

export async function checkRateLimit(
  identifier: string,
  config: RateLimitConfig = DEFAULT_CONFIG
): Promise<RateLimitResult> {
  const redis = await getRedisLimiter(config);
  if (redis) {
    return redis.check(identifier);
  }
  return memoryGlobal.check(identifier);
}

export async function aiRateLimiterCheck(
  identifier: string
): Promise<RateLimitResult> {
  const redis = await getRedisLimiter(AI_ROUTE_CONFIG);
  if (redis) {
    return redis.check(identifier);
  }
  return memoryAI.check(identifier);
}

// Test-only helper: resets in-memory rate limiter stores so E2E tests
// don't exhaust the per-minute quota when run sequentially.
export function resetRateLimitStores(): void {
  memoryGlobal.store?.clear();
  memoryAI.store?.clear();
}

// Backward-compatible sync exports (in-memory only, for non-async callers)
export const globalRateLimiter = {
  check: (identifier: string): RateLimitResult | Promise<RateLimitResult> =>
    memoryGlobal.check(identifier),
};

export const aiRateLimiter = {
  check: (identifier: string): RateLimitResult | Promise<RateLimitResult> =>
    memoryAI.check(identifier),
};

// Helper to get client IP from request
export function getClientIP(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIP = request.headers.get('x-real-ip');
  if (realIP) return realIP;
  return 'unknown';
}

// Cleanup old in-memory entries periodically (every 5 minutes)
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now();
    // Redis handles its own TTL via expireat; in-memory store is small and short-lived
  }, 5 * 60 * 1000);
}