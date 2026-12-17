/**
 * POST /api/auth/register
 * Creates a person account for demo/hackathon purposes.
 * Body: { userId: string, role: 'elder' | 'caregiver' | 'doctor', name: string, language: 'en' | 'hi' }
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getRepository } from '@/lib/db';
import { createSession } from '@/lib/auth/session';
import { sanitizeText } from '@/lib/security';

const RegisterSchema = z.object({
  userId: z.string().min(1).max(50),
  role: z.enum(['elder', 'caregiver', 'doctor']),
  name: z.string().min(1).max(100),
  language: z.enum(['en', 'hi']),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = RegisterSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid registration details' },
        { status: 400 }
      );
    }

    const { userId, role, name, language } = result.data;

    const repo = await getRepository();

    // Prevent duplicate accounts
    const existing = await repo.getPerson(userId);
    if (existing) {
      return NextResponse.json(
        { error: 'This User ID is already taken.' },
        { status: 409 }
      );
    }

    const person = await repo.createPerson({
      id: userId,
      role,
      name: sanitizeText(name).sanitized,
      language,
      elderId: role === 'elder' ? undefined : '',
    });

    await createSession(userId, role);

    return NextResponse.json({ ok: true, person });
  } catch {
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    );
  }
}
