import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const FROM = process.env.EMAIL_FROM!
const ADMIN = process.env.ADMIN_EMAIL_NOTIFY!
const REGISTRY_URL = process.env.NEXT_PUBLIC_REGISTRY_URL!

// ── Guest: Reservation Confirmation ────────────────────────
export async function sendReservationConfirmation(data: {
  guestName: string
  guestEmail: string
  giftTitle: string
  priceLabel?: string
  storeUrl?: string
  storeName?: string
  cancelToken: string
}) {
  const cancelUrl = `${REGISTRY_URL.replace('/registry', '')}/api/cancel/${data.cancelToken}`

  await resend.emails.send({
    from: FROM,
    to: data.guestEmail,
    subject: `You've reserved "${data.giftTitle}" for Shivam & Manali 🎁`,
    html: `
      <div style="font-family: Georgia, serif; max-width: 520px; margin: 0 auto; padding: 40px 20px; color: #2C2C2C; background: #F7F3EE;">
        <p style="color: #B8965A; font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; margin-bottom: 32px;">SHIVAM & MANALI · GIFT REGISTRY</p>
        
        <h1 style="font-size: 32px; font-weight: 300; margin-bottom: 8px;">Thank you, ${data.guestName}!</h1>
        <p style="font-size: 18px; color: #8C7B6E; margin-bottom: 32px;">Your reservation has been confirmed.</p>
        
        <div style="background: #E8DDD0; padding: 24px; border-left: 3px solid #B8965A; margin-bottom: 32px;">
          <p style="margin: 0 0 4px; font-size: 12px; color: #8C7B6E; text-transform: uppercase; letter-spacing: 0.1em;">RESERVED GIFT</p>
          <p style="margin: 0; font-size: 20px; font-weight: 500;">${data.giftTitle}</p>
          ${data.priceLabel ? `<p style="margin: 4px 0 0; color: #8C7B6E; font-size: 14px;">${data.priceLabel}${data.storeName ? ` · ${data.storeName}` : ''}</p>` : ''}
        </div>
        
        ${data.storeUrl ? `
        <a href="${data.storeUrl}" style="display: inline-block; background: #2C2C2C; color: #F7F3EE; padding: 14px 32px; text-decoration: none; font-size: 14px; letter-spacing: 0.05em; margin-bottom: 32px;">
          Buy this gift →
        </a>
        ` : ''}
        
        <p style="font-size: 16px; line-height: 1.7; color: #2C2C2C; margin-bottom: 32px; font-style: italic;">
          Shivam and Manali will be so happy to know this is coming from you.
          Your presence — and your thoughtfulness — means everything.
        </p>
        
        <hr style="border: none; border-top: 1px solid #E8DDD0; margin: 32px 0;" />
        
        <p style="font-size: 13px; color: #8C7B6E;">
          If your plans change, you can
          <a href="${cancelUrl}" style="color: #B8965A;">cancel this reservation</a>
          and it'll be available for someone else.
        </p>
        
        <p style="font-size: 12px; color: #B8965A; margin-top: 40px; letter-spacing: 0.1em;">WITH LOVE · SHIVAM & MANALI</p>
      </div>
    `,
  })
}

// ── Admin: New Reservation Notification ─────────────────────
export async function sendAdminNotification(data: {
  guestName: string
  guestEmail: string
  guestMessage?: string
  giftTitle: string
}) {
  await resend.emails.send({
    from: FROM,
    to: ADMIN,
    subject: `🎁 ${data.guestName} reserved "${data.giftTitle}"`,
    html: `
      <div style="font-family: sans-serif; max-width: 480px; padding: 32px; background: #F7F3EE; color: #2C2C2C;">
        <h2 style="margin-top: 0;">New reservation</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #8C7B6E; width: 100px;">Guest</td><td>${data.guestName}</td></tr>
          <tr><td style="padding: 8px 0; color: #8C7B6E;">Email</td><td><a href="mailto:${data.guestEmail}">${data.guestEmail}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #8C7B6E;">Gift</td><td>${data.giftTitle}</td></tr>
          ${data.guestMessage ? `<tr><td style="padding: 8px 0; color: #8C7B6E; vertical-align: top;">Message</td><td style="font-style: italic;">"${data.guestMessage}"</td></tr>` : ''}
        </table>
        <p style="margin-top: 24px; font-size: 13px; color: #8C7B6E;">View all reservations in the admin dashboard.</p>
      </div>
    `,
  })
}

// ── Admin: New Suggestion Notification ──────────────────────
export async function sendSuggestionNotification(data: {
  guestName: string
  guestEmail?: string
  suggestion: string
  link?: string
  priceRange?: string
}) {
  await resend.emails.send({
    from: FROM,
    to: ADMIN,
    subject: `💌 Gift suggestion from ${data.guestName}`,
    html: `
      <div style="font-family: sans-serif; max-width: 480px; padding: 32px; background: #F7F3EE; color: #2C2C2C;">
        <h2 style="margin-top: 0;">New gift suggestion</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #8C7B6E; width: 120px;">From</td><td>${data.guestName}${data.guestEmail ? ` (${data.guestEmail})` : ''}</td></tr>
          <tr><td style="padding: 8px 0; color: #8C7B6E; vertical-align: top;">Suggestion</td><td>${data.suggestion}</td></tr>
          ${data.link ? `<tr><td style="padding: 8px 0; color: #8C7B6E;">Link</td><td><a href="${data.link}">${data.link}</a></td></tr>` : ''}
          ${data.priceRange ? `<tr><td style="padding: 8px 0; color: #8C7B6E;">Price range</td><td>${data.priceRange}</td></tr>` : ''}
        </table>
      </div>
    `,
  })
}