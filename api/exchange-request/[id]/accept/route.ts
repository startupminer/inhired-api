import { prisma } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  await prisma.exchangeRequest.update({
    where: { id },
    data: { status: 'accepted' },
  });
  return NextResponse.json({ success: true });
}
