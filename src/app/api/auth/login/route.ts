/**
 * POST /api/auth/login
 * Creates a session for demo/hackathon purposes.
 * Body: { userId: string, role: 'elder' | 'caregiver' | 'doctor' }
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getRepository } from '@/lib/db';
import { createSession } from '@/lib/auth/session';

const LoginSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(['elder', 'caregiver', 'doctor']),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = LoginSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid login credentials' },
        { status: 400 }
      );
    }

    const { userId, role } = result.data;

    // Validate person exists in the repository
    const repo = await getRepository();
    const person = await repo.getPerson(userId);
    if (!person || person.role !== role) {
      return NextResponse.json(
        { error: 'Invalid login credentials' },
        { status: 401 }
      );
    }

    await createSession(userId, role);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}
