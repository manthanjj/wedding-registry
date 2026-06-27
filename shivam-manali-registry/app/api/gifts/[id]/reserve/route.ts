import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendReservationConfirmation, sendAdminNotification } from '@/lib/email'
import { z } from 'zod'

const reserveSchema = z.object({
  guestName: z.string().min(2).max(100),
  guestEmail: z.string().email(),
  guestMessage: z.string().max(500).optional(),
})

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await req.json()

  // Validate input
  const parsed = reserveSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid input', details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const { guestName, guestEmail, guestMessage } = parsed.data

  try {
    // Atomic transaction: check availability + reserve
    const result = await prisma.$transaction(async (tx) => {
      const gift = await tx.gift.findUnique({ where: { id: id } })

      if (!gift) throw new Error('GIFT_NOT_FOUND')
      if (gift.status !== 'AVAILABLE') throw new Error('ALREADY_RESERVED')

      return tx.gift.update({
        where: { id: id },
        data: {
          status: 'RESERVED',
          reservation: {
            create: { guestName, guestEmail, guestMessage },
          },
        },
        include: { reservation: true },
      })
    })

    // Fire emails (don't await — don't block response)
    Promise.all([
      sendReservationConfirmation({
        guestName,
        guestEmail,
        giftTitle: result.title,
        priceLabel: result.priceLabel ?? undefined,
        storeUrl: result.storeUrl ?? undefined,
        storeName: result.storeName ?? undefined,
        cancelToken: result.reservation!.token,
      }),
      sendAdminNotification({
        guestName,
        guestEmail,
        guestMessage,
        giftTitle: result.title,
      }),
    ]).catch(console.error)

    return NextResponse.json({
      success: true,
      token: result.reservation!.token,
    })
  } catch (error: any) {
    if (error.message === 'GIFT_NOT_FOUND') {
      return NextResponse.json({ error: 'Gift not found' }, { status: 404 })
    }
    if (error.message === 'ALREADY_RESERVED') {
      return NextResponse.json(
        { error: 'Oh no! Someone else just reserved this gift. Please choose another.' },
        { status: 409 }
      )
    }
    console.error(error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}