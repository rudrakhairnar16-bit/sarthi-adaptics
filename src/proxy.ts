/**
 * Middleware — Sarthi
 * Rate limiting, auth protection, and security headers.
 *
 * Protects /elder, /caregiver, and /api/elder/* routes by requiring
 * the sarthi_session cookie. Public paths (/login, /api/auth/login,
 * /api/health) are accessible without a session.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import {
  getClientIP,
  checkRateLimit,
  getDefaultRateLimitMax,
  generateNonce,
  getCsrfConfig,
  getCsrfTokenFromCookie,
  validateCsrfRequest,
  generateCsrfToken,
} from '@/lib/security';

const PUBLIC_PATHS = ['/login', '/register', '/api/auth/login', '/api/auth/register', '/api/health'];
const PROTECTED_PREFIXES = ['/elder', '/caregiver', '/doctor', '/api/elder', '/api/caregiver'];
// Role-based path restrictions: path prefix -> roles allowed to access
const ROLE_RESTRICTED_PREFIXES: Record<string, string[]> = {
  '/caregiver': ['caregiver', 'doctor'],
  '/doctor': ['doctor'],
};
const STATE_CHANGING_METHODS = ['POST', 'PUT', 'DELETE', 'PATCH'];
const CSRF_EXEMPT_PATHS = ['/api/auth/login'];
// Paths exempt from rate limiting (test/util endpoints)
const RATE_LIMIT_EXEMPT_PATHS = ['/api/test-reset-rate-limit'];

export async function proxy(request: NextRequest) {
  const ip = getClientIP(request);
  const pathname = request.nextUrl.pathname;
  const method = request.method;

  // HTTPS enforcement in production: redirect http:// to https://
  if (
    process.env.NODE_ENV === 'production' &&
    request.nextUrl.protocol === 'http:'
  ) {
    const httpsUrl = new URL(request.url);
    httpsUrl.protocol = 'https:';
    return NextResponse.redirect(httpsUrl);
  }

  const isApiRoute = pathname.startsWith('/api/');
  const isRateLimitExempt = !isApiRoute || RATE_LIMIT_EXEMPT_PATHS.some(p => pathname.startsWith(p));
  const rateLimitMax = getDefaultRateLimitMax();
  // Rate limiting is a production concern. In development it breaks normal
  // page navigation (each load hits CSRF + schedule APIs, quickly exhausting
  // the shared 'unknown' IP bucket on localhost). Production keeps its limits.
  const isDev = process.env.NODE_ENV !== 'production';
  let allowed = true;
  let remaining = rateLimitMax;
  let resetAt = Date.now() + 60_000;
  if (!isRateLimitExempt && !isDev) {
    const result = await checkRateLimit(ip);
    allowed = result.allowed;
    remaining = result.remaining;
    resetAt = result.resetAt;
  }

  const isPublic = PUBLIC_PATHS.includes(pathname);
  const isProtected = PROTECTED_PREFIXES.some(prefix => pathname.startsWith(prefix));

  const nonce = generateNonce();

  const headers: Record<string, string> = {
    'X-RateLimit-Limit': String(rateLimitMax),
    'X-RateLimit-Remaining': String(remaining),
    'X-RateLimit-Reset': String(Math.ceil(resetAt / 1000)),
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(self), geolocation=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
    'Content-Security-Policy': [
      `default-src 'self'`,
      `script-src 'self' 'nonce-${nonce}' 'unsafe-inline' 'unsafe-eval' https://apis.google.com`,
      `style-src 'self' 'unsafe-inline'`,
      `img-src 'self' data: https:`,
      `font-src 'self'`,
      `connect-src 'self' https://*.supabase.co https://generativelanguage.googleapis.com`,
      `media-src 'self'`,
      `object-src 'none'`,
      `base-uri 'self'`,
      `form-action 'self'`,
    ].join('; '),
  };

  // Attach nonce to request for downstream use (e.g., server components)
  (request as NextRequest & { cspNonce?: string }).cspNonce = nonce;

  // CSRF validation for state-changing requests to API routes
  if (
    STATE_CHANGING_METHODS.includes(method) &&
    pathname.startsWith('/api/') &&
    !CSRF_EXEMPT_PATHS.includes(pathname)
  ) {
    const csrfResult = validateCsrfRequest(request);
    if (!csrfResult.valid) {
      return new NextResponse(
        JSON.stringify({ error: 'csrf_failed', message: csrfResult.reason }),
        {
          status: 403,
          headers: { 'Content-Type': 'application/json', ...headers },
        }
      );
    }
  }

  // Rate limit exceeded — apply to every path
  if (!allowed) {
    return new NextResponse(
      JSON.stringify({ error: 'Too Many Requests', message: 'Rate limit exceeded' }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(Math.ceil((resetAt - Date.now()) / 1000)),
          ...headers,
        },
      }
    );
  }

  // Parse session for role-based restrictions and auth redirects
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('sarthi_session');
  let sessionRole: string | null = null;
  if (sessionCookie) {
    try {
      sessionRole = JSON.parse(sessionCookie.value).role;
    } catch {
      sessionRole = null;
    }
  }

  // Public paths: no session required. Redirect authenticated users to their dashboard
  // unless they are explicitly switching accounts (?switch=1) or targeting a route their role cannot access.
  if (isPublic) {
    if (sessionRole && (pathname === '/login' || pathname === '/register')) {
      const switchRequested = request.nextUrl.searchParams.get('switch') === '1';
      const redirectTarget = request.nextUrl.searchParams.get('redirect') || '';
      const targetBlockedForRole = Object.entries(ROLE_RESTRICTED_PREFIXES).some(
        ([prefix, allowedRoles]) =>
          redirectTarget.startsWith(prefix) && !allowedRoles.includes(sessionRole)
      );
      if (!switchRequested && !targetBlockedForRole) {
        const dashboardUrl =
          sessionRole === 'caregiver' || sessionRole === 'doctor' ? '/caregiver' : '/elder';
        return NextResponse.redirect(new URL(dashboardUrl, request.url));
      }
    }
    const response = NextResponse.next({ headers });
    const cookieToken = getCsrfTokenFromCookie(request.headers.get('cookie'));
    if (!cookieToken) {
      response.headers.set(
        'Set-Cookie',
        `${getCsrfConfig().cookieName}=${generateCsrfToken()}; Path=/; SameSite=Lax; Max-Age=604800`
      );
    }
    return response;
  }

  // Protected paths: require session cookie
  if (isProtected) {
    if (!sessionCookie) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Role-based path restrictions
    for (const [prefix, allowedRoles] of Object.entries(ROLE_RESTRICTED_PREFIXES)) {
      if (pathname.startsWith(prefix) && sessionRole && !allowedRoles.includes(sessionRole)) {
        const allowedUrl = sessionRole === 'elder' ? '/elder' : '/caregiver';
        return NextResponse.redirect(new URL(allowedUrl, request.url));
      }
    }
  }

  const response = NextResponse.next({ headers });
  const cookieToken = getCsrfTokenFromCookie(request.headers.get('cookie'));
  if (!cookieToken) {
    response.headers.set(
      'Set-Cookie',
      `${getCsrfConfig().cookieName}=${generateCsrfToken()}; Path=/; SameSite=Lax; Max-Age=604800`
    );
  }
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except static assets.
     * API routes are included so /api/elder/* can be protected.
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};