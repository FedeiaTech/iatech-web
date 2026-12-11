import { NextRequest, NextResponse } from "next/server";
import { LRUCache } from "lru-cache";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// ─── Rate limiter ───────────────────────────────────────────────────────────

const rateLimitCache = new LRUCache<string, { tokens: number; last: number }>({
  max: 5000,
  ttl: 60_000,
});

const SENTINEL_MAX = 10;
const SENTINEL_BURST = 3;
const REFILL_RATE = SENTINEL_MAX / 60;

function checkRateLimit(ip: string): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  const bucket = rateLimitCache.get(ip) ?? { tokens: SENTINEL_BURST, last: now };
  const elapsed = (now - bucket.last) / 1000;
  const refilled = Math.min(SENTINEL_MAX, bucket.tokens + elapsed * REFILL_RATE);
  bucket.last = now;

  if (refilled < 1) {
    const retryAfter = Math.ceil((1 - refilled) / REFILL_RATE);
    rateLimitCache.set(ip, bucket);
    return { allowed: false, retryAfter };
  }
  bucket.tokens = refilled - 1;
  rateLimitCache.set(ip, bucket);
  return { allowed: true, retryAfter: 0 };
}

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

// ─── Intl middleware ─────────────────────────────────────────────────────────

const intlMiddleware = createIntlMiddleware(routing);

// ─── Main middleware ─────────────────────────────────────────────────────────

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Rate limit + CORS for Sentinel API
  if (pathname.startsWith("/api/sentinel")) {
    const ip = getClientIp(request);
    const { allowed, retryAfter } = checkRateLimit(ip);

    if (!allowed) {
      return new NextResponse(
        JSON.stringify({ error: "rate_limit", retryAfter }),
        {
          status: 429,
          headers: {
            "Content-Type": "application/json",
            "Retry-After": String(retryAfter),
          },
        }
      );
    }

    const origin = request.headers.get("origin");
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    const allowedOrigins = [siteUrl, "http://localhost:3000"];

    if (origin && !allowedOrigins.includes(origin)) {
      return new NextResponse(JSON.stringify({ error: "forbidden" }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }
  }

  // Run intl middleware for page routes
  const response = pathname.startsWith("/api/")
    ? NextResponse.next()
    : intlMiddleware(request);

  // Security headers on all responses
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");

  const csp = [
    `default-src 'self'`,
    `script-src 'self' 'nonce-${nonce}' 'unsafe-eval'`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob: https:`,
    `font-src 'self' https://fonts.gstatic.com`,
    `connect-src 'self' https://*.supabase.co https://api.anthropic.com`,
    `frame-src https://cal.com`,
    `media-src 'none'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
    `upgrade-insecure-requests`,
  ].join("; ");

  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("X-Nonce", nonce);
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  );
  response.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload"
  );

  if (pathname.startsWith("/api/sentinel")) {
    const origin = request.headers.get("origin");
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
    response.headers.set(
      "Access-Control-Allow-Origin",
      origin ?? siteUrl
    );
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
