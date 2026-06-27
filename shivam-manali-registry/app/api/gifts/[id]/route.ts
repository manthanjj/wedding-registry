import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await getServerSession(authOptions)
  const gift = await prisma.gift.findUnique({
    where: { id: id },
    include: { reservation: true },
  })
  if (!gift) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  // Only expose full reservation to admin
  if (!session && gift.reservation) {
    gift.reservation.guestEmail = '' // strip email for public
  }
  return NextResponse.json(gift)
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const gift = await prisma.gift.update({ where: { id: id }, data: body })
  return NextResponse.json(gift)
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await prisma.gift.delete({ where: { id: id } })
  return NextResponse.json({ success: true })
}