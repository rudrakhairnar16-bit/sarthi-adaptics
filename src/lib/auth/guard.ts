/**
 * Auth Guard — Sarthi
 * Session + ownership verification for API routes.
 */

import { getRepository } from '@/lib/db';
import { validateSession } from './session';
import type { Session } from './session';

export async function getRequestSession(): Promise<Session | null> {
  const { cookies } = await import('next/headers');
  const cookieStore = await cookies();
  const cookie = cookieStore.get('sarthi_session');
  return validateSession(cookie?.value);
}

/**
 * Verifies the session user has access to the given elder's data.
 * - Elders can access their own data.
 * - Caregivers/doctors can access elders they are assigned to.
 */
export async function verifyElderAccess(
  session: Session | null,
  elderId: string
): Promise<boolean> {
  if (!session) return false;

  // Elder accessing their own data
  if (session.role === 'elder' && session.userId === elderId) return true;

  // Caregiver or doctor accessing an assigned elder
  if (session.role === 'caregiver' || session.role === 'doctor') {
    const repo = await getRepository();
    const elder = await repo.getElderByCaregiver(session.userId);
    return elder?.id === elderId;
  }

  return false;
}
