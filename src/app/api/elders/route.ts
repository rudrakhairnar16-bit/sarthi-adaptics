/**
 * GET /api/elders
 * List all elders (for caregiver elder selector).
 */

import { NextResponse } from 'next/server';
import { getRequestSession } from '@/lib/auth/guard';

export async function GET() {
  try {
    const session = await getRequestSession();
    if (!session) {
      return NextResponse.json(
        { error: 'unauthorized', message: 'Session required' },
        { status: 401 }
      );
    }

    // Seeded elders — matches seed data in src/lib/db/memory.ts
    const elders = [
      { id: 'elder1', name: 'Kamla Ben', language: 'hi', caregiverId: 'caregiver1' },
      { id: 'elder2', name: 'Suresh Kumar', language: 'hi', caregiverId: 'caregiver2' },
    ];

    return NextResponse.json({ elders });
  } catch (error) {
    console.error('[API] /api/elders error:', error);
    return NextResponse.json(
      { error: 'internal_error', message: 'Failed to load elders' },
      { status: 500 }
    );
  }
}
