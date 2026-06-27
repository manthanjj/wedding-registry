import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const reservation = await prisma.reservation.findUnique({
    where: { token: token },
    include: { gift: true },
  })

  if (!reservation) {
    return NextResponse.redirect(new URL('/registry?cancelled=not_found', req.url))
  }

  await prisma.$transaction([
    prisma.reservation.delete({ where: { token: token } }),
    prisma.gift.update({
      where: { id: reservation.giftId },
      data: { status: 'AVAILABLE' },
    }),
  ])

  return NextResponse.redirect(
    new URL(`/registry?cancelled=true&gift=${encodeURIComponent(reservation.gift.title)}`, req.url)
  )
}