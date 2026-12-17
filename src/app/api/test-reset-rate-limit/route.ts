/**
 * GET /api/test-reset-rate-limit
 * Test-only endpoint that resets the in-memory rate limiter stores so E2E
 * tests don't exhaust the per-minute quota when run sequentially.
 * Not exposed in production.
 */

import { NextResponse } from 'next/server';
import { resetRateLimitStores } from '@/lib/security/rateLimit';

export async function GET() {
  if (process.env.NODE_ENV === 'production') {
    return new NextResponse(JSON.stringify({ error: 'not_found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  resetRateLimitStores();
  return NextResponse.json({ ok: true });
}
