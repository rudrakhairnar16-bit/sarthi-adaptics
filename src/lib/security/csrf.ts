/**
 * CSRF Protection — Sarthi
 * Double-submit cookie pattern.
 * Server sets XSRF-TOKEN cookie; client echoes it as X-XSRF-TOKEN header.
 */

interface CsrfConfig {
  cookieName: string;
  headerName: string;
}

const CSRF_CONFIG: CsrfConfig = {
  cookieName: 'XSRF-TOKEN',
  headerName: 'x-xsrf-token',
};

export function generateCsrfToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('');
}

export function getCsrfConfig(): CsrfConfig {
  return CSRF_CONFIG;
}

export function getCsrfTokenFromCookie(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(
    new RegExp(`(?:^|; )${CSRF_CONFIG.cookieName}=([^;]+)`)
  );
  return match ? match[1] : null;
}

export function validateCsrfRequest(
  request: Request
): { valid: true } | { valid: false; reason: string } {
  const cookieHeader = request.headers.get('cookie');
  const cookieToken = getCsrfTokenFromCookie(cookieHeader);
  const headerToken = request.headers.get(CSRF_CONFIG.headerName);

  if (!cookieToken) {
    return { valid: false, reason: 'Missing CSRF cookie' };
  }

  if (!headerToken) {
    return { valid: false, reason: 'Missing CSRF header' };
  }

  if (!timingSafeEqual(cookieToken, headerToken)) {
    return { valid: false, reason: 'CSRF token mismatch' };
  }

  return { valid: true };
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}
