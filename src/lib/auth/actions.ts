/**
 * Auth Actions — Sarthi
 * Server actions for authentication.
 */

'use server';

import { z } from 'zod';
import { getRepository } from '@/lib/db';
import { createSession } from './session';
import { redirect } from 'next/navigation';

const LoginSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(['elder', 'caregiver', 'doctor']),
});

export async function loginAction(formData: FormData) {
  const userId = formData.get('userId');
  const role = formData.get('role');

  const result = LoginSchema.safeParse({ userId, role });
  if (!result.success) {
    return { error: 'Invalid login credentials' };
  }

  const { userId: id, role: userRole } = result.data;

  // Validate person exists in the repository
  const repo = await getRepository();
  const person = await repo.getPerson(id);
  if (!person || person.role !== userRole) {
    return { error: 'Invalid login credentials' };
  }

  await createSession(id, userRole);
  redirect(userRole === 'caregiver' ? '/caregiver' : '/elder');
}

export async function logoutAction() {
  const { clearSession } = await import('./session');
  await clearSession();
  redirect('/login');
}
