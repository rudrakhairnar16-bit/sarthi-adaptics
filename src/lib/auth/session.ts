/**
 * Session Management — Sarthi
 * Cookie-based session for demo/hackathon purposes.
 * Production should replace with NextAuth, Clerk, or similar provider.
 */

import { cookies } from 'next/headers';
import { z } from 'zod';

const SESSION_COOKIE = 'sarthi_session';

export const SessionSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(['elder', 'caregiver', 'doctor']),
});

export type Session = z.infer<typeof SessionSchema>;

export async function createSession(userId: string, role: Session['role']): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, JSON.stringify({ userId, role }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

export async function validateSession(value: string | undefined): Promise<Session | null> {
  if (!value) return null;
  try {
    return SessionSchema.parse(JSON.parse(value));
  } catch {
    return null;
  }
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(SESSION_COOKIE);
  return validateSession(cookie?.value);
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
