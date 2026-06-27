import { prisma } from '@/lib/prisma'
import { formatDistanceToNow } from 'date-fns'

export default async function AdminDashboard() {
  const [gifts, reservations, suggestions] = await Promise.all([
    prisma.gift.findMany(),
    prisma.reservation.findMany({ include: { gift: true }, orderBy: { confirmedAt: 'desc' }, take: 5 }),
    prisma.suggestion.count(),
  ])

  const totalGifts = gifts.length
  const available = gifts.filter(g => g.status === 'AVAILABLE').length
  const reserved = gifts.filter(g => g.status === 'RESERVED').length
  const gifted = gifts.filter(g => g.status === 'GIFTED').length
  const progress = Math.round(((reserved + gifted) / totalGifts) * 100)

  return (
    <div>
      <h1 className="text-3xl font-display text-charcoal mb-8">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
        <StatCard label="Total" value={totalGifts} />
        <StatCard label="Available" value={available} />
        <StatCard label="Reserved" value={reserved} />
        <StatCard label="Gifted" value={gifted} />
        <StatCard label="Suggestions" value={suggestions} />
      </div>

      <div className="mb-8">
        <p className="text-muted mb-2">
          {reserved + gifted} of {totalGifts} gifts have been reserved or gifted
        </p>
        <div className="w-full bg-sand h-3 rounded-full overflow-hidden">
          <div className="h-full bg-gold" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-sm text-muted mt-2">{progress}% complete</p>
      </div>

      <div className="bg-white p-6 rounded-sm shadow-sm">
        <h2 className="text-xl font-display text-charcoal mb-4">Recent Reservations</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-sand">
                <th className="py-2 px-3 text-muted text-sm font-normal">Guest Name</th>
                <th className="py-2 px-3 text-muted text-sm font-normal">Gift</th>
                <th className="py-2 px-3 text-muted text-sm font-normal">Date</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map(r => (
                <tr key={r.id} className="border-b border-sand last:border-0">
                  <td className="py-3 px-3 text-charcoal">{r.guestName}</td>
                  <td className="py-3 px-3 text-charcoal">{r.gift.title}</td>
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

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white p-4 rounded-sm shadow-sm">
      <p className="text-sm text-muted">{label}</p>
      <p className="text-3xl font-display text-charcoal">{value}</p>
    </div>
  )
}