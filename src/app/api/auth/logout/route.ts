/**
 * POST /api/auth/logout
 * Clears the session cookie.
 */

import { NextRequest, NextResponse } from 'next/server';

const SESSION_COOKIE = 'sarthi_session';

async function clearSession() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });
  return response;
}

export async function GET() {
  return clearSession();
}

export async function POST(request: NextRequest) {
  return clearSession();
}
