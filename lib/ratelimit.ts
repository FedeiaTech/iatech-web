// In-memory rate limiter using token bucket algorithm.
// Shared via globalThis to persist across hot reloads in dev.
import { LRUCache } from "lru-cache";

type Bucket = { tokens: number; last: number };

const WINDOW_MS = 60_000;
const MAX_TOKENS = 10;
const BURST = 3;
const REFILL_RATE = MAX_TOKENS / (WINDOW_MS / 1000);

declare global {
  // eslint-disable-next-line no-var
  var __rateLimitCache: LRUCache<string, Bucket> | undefined;
}

const cache: LRUCache<string, Bucket> =
  globalThis.__rateLimitCache ??
  new LRUCache<string, Bucket>({ max: 5000, ttl: WINDOW_MS });

globalThis.__rateLimitCache = cache;

export function rateLimit(key: string): {
  success: boolean;
  retryAfter: number;
} {
  const now = Date.now();
  const bucket = cache.get(key) ?? { tokens: BURST, last: now };

  const elapsed = (now - bucket.last) / 1000;
  const refilled = Math.min(MAX_TOKENS, bucket.tokens + elapsed * REFILL_RATE);
  bucket.last = now;

  if (refilled < 1) {
    const retryAfter = Math.ceil((1 - refilled) / REFILL_RATE);
    cache.set(key, bucket);
    return { success: false, retryAfter };
  }

  bucket.tokens = refilled - 1;
  cache.set(key, bucket);
  return { success: true, retryAfter: 0 };
}
