import { prisma } from '@/lib/prisma'
import { formatDistanceToNow } from 'date-fns'

export default async function AdminReservationsPage() {
  const reservations = await prisma.reservation.findMany({
    include: { gift: true },
    orderBy: { confirmedAt: 'desc' },
  })

  return (
    <div>
      <h1 className="text-3xl font-display text-charcoal mb-8">Reservations</h1>
      <div className="bg-white p-6 rounded-sm shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-sand">
                <th className="py-2 px-3 text-muted text-sm font-normal">Guest Name</th>
                <th className="py-2 px-3 text-muted text-sm font-normal">Guest Email</th>
                <th className="py-2 px-3 text-muted text-sm font-normal">Gift</th>
                <th className="py-2 px-3 text-muted text-sm font-normal">Message</th>
                <th className="py-2 px-3 text-muted text-sm font-normal">Date</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map(r => (
                <tr key={r.id} className="border-b border-sand last:border-0">
                  <td className="py-3 px-3 text-charcoal">{r.guestName}</td>
                  <td className="py-3 px-3 text-muted text-sm">{r.guestEmail}</td>
                  <td className="py-3 px-3 text-charcoal">{r.gift.title}</td>
                  <td className="py-3 px-3 text-muted text-sm max-w-xs truncate">
                    {r.guestMessage || '-'}
                  </td>
                  <td className="py-3 px-3 text-muted text-sm">
                    {formatDistanceToNow(new Date(r.confirmedAt), { addSuffix: true })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}