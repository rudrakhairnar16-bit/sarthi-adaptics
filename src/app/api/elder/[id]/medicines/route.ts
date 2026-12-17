/**
 * GET /api/elder/[id]/medicines
 * Returns medicines for a given elder, optionally filtered by status.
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
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get('status');

    const session = await getRequestSession();
    const hasAccess = await verifyElderAccess(session, elderId);
    if (!hasAccess) {
      return NextResponse.json(
        { error: 'forbidden', message: 'Access denied' },
        { status: 403 }
      );
    }

    const repo = await getRepository();
    const medicines = await repo.getMedicinesByElder(elderId);

    const filtered = statusFilter
      ? medicines.filter(m => m.status === statusFilter)
      : medicines;

    return NextResponse.json({ medicines: filtered });
  } catch (error) {
    console.error('[API] /elder/[id]/medicines error:', error);
    return NextResponse.json(
      { error: 'internal_error', message: 'Something went wrong' },
      { status: 500 }
    );
  }
}
