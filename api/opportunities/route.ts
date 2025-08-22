import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const opportunity = await prisma.bridgeOpportunity.create({
    data: {
      ...body,
      createdById: session.user.id,
    },
  })

  return NextResponse.json(opportunity)
}

export async function GET() {
  const data = await prisma.bridgeOpportunity.findMany({
    where: { verified: true },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(data)
}
