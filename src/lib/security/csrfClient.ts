/**
 * Client-side CSRF helpers — Sarthi
 * Reads the XSRF-TOKEN cookie (set by middleware, non-HttpOnly so JS can read it)
 * and echoes it as the x-xsrf-token header on state-changing requests.
 * Double-submit cookie pattern: a cross-origin site cannot set a custom header.
 */

const COOKIE_NAME = 'XSRF-TOKEN';
const HEADER_NAME = 'x-xsrf-token';

export function getCsrfToken(): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]+)`)
  );
  return match ? match[1] : null;
}

export function csrfHeaders(): HeadersInit {
  const token = getCsrfToken();
  return token ? { [HEADER_NAME]: token } : {};
}
