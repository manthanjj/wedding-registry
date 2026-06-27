import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

// GET — public: returns all visible gifts with partial reservation info
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category')
  const status   = searchParams.get('status')
  const search   = searchParams.get('search')
  const sort     = searchParams.get('sort') // 'price_asc' | 'price_desc' | 'default'

  const gifts = await prisma.gift.findMany({
    where: {
      isVisible: true,
      ...(category && category !== 'ALL' ? { category: category as any } : {}),
      ...(status   && status   !== 'ALL' ? { status:   status   as any } : {}),
      ...(search ? { title: { contains: search, mode: 'insensitive' } } : {}),
    },
    include: {
      reservation: {
        select: { guestName: true, confirmedAt: true }, // never expose email publicly
      },
    },
    orderBy: sort === 'price_asc'  ? { price: 'asc'  }
            : sort === 'price_desc' ? { price: 'desc' }
            : { priority: 'desc' },
  })

  // Mask guest name to first name + last initial for public view
  const maskedGifts = gifts.map(g => ({
    ...g,
    reservation: g.reservation
      ? {
          guestName: maskName(g.reservation.guestName),
          confirmedAt: g.reservation.confirmedAt,
        }
      : null,
  }))

  return NextResponse.json(maskedGifts)
}

// POST — admin only: create a new gift
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const gift = await prisma.gift.create({ data: body })
  return NextResponse.json(gift, { status: 201 })
}

function maskName(name: string): string {
  const parts = name.trim().split(' ')
  if (parts.length === 1) return parts[0]
  return `${parts[0]} ${parts[parts.length - 1][0]}.`
}