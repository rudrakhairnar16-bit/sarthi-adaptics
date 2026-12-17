/**
 * GET /api/elder/[id]/doctor-notes
 * Returns visit notes for a given elder.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getRepository } from '@/lib/db';
import { getRequestSession, verifyElderAccess } from '@/lib/auth/guard';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: elderId } = await params;

    const session = await getRequestSession();
    const hasAccess = await verifyElderAccess(session, elderId);
    if (!hasAccess) {
      return NextResponse.json(
        { error: 'forbidden', message: 'Access denied' },
        { status: 403 }
      );
    }

    const repo = await getRepository();
    const notes = await repo.getVisitNotesByElder(elderId);

    return NextResponse.json({ visitNotes: notes });
  } catch (error) {
    console.error('[API] /elder/[id]/doctor-notes error:', error);
    return NextResponse.json(
      { error: 'internal_error', message: 'Something went wrong' },
      { status: 500 }
    );
  }
}
