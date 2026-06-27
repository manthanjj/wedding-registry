import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendSuggestionNotification } from '@/lib/email'
import { z } from 'zod'

const suggestionSchema = z.object({
  guestName:  z.string().min(2).max(100),
  guestEmail: z.string().email().optional().or(z.literal('')),
  suggestion: z.string().min(5).max(500),
  link:       z.string().url().optional().or(z.literal('')),
  priceRange: z.string().max(50).optional(),
})

export async function POST(req: NextRequest) {
  const body = await req.json()
  const parsed = suggestionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }

  const saved = await prisma.suggestion.create({
    data: {
      guestName:  parsed.data.guestName,
      guestEmail: parsed.data.guestEmail || null,
      suggestion: parsed.data.suggestion,
      link:       parsed.data.link || null,
      priceRange: parsed.data.priceRange || null,
    },
  })

  sendSuggestionNotification(parsed.data).catch(console.error)
  return NextResponse.json({ success: true, id: saved.id })
}