import { prisma } from '@/lib/prisma'
import { formatDistanceToNow } from 'date-fns'

export default async function AdminSuggestionsPage() {
  const suggestions = await prisma.suggestion.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <h1 className="text-3xl font-display text-charcoal mb-8">Suggestions</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suggestions.map(s => (
          <div key={s.id} className="bg-white p-5 rounded-sm shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <p className="text-charcoal font-medium">{s.guestName}</p>
              <span className="text-xs text-muted">
                {formatDistanceToNow(new Date(s.createdAt), { addSuffix: true })}
              </span>
            </div>
            {s.guestEmail && <p className="text-muted text-sm mb-2">{s.guestEmail}</p>}
            <p className="text-charcoal mb-3">{s.suggestion}</p>
            <div className="flex flex-wrap gap-3 text-sm">
              {s.link && (
                <a href={s.link} target="_blank" rel="noopener noreferrer" className="text-gold">
                  Link →
                </a>
              )}
              {s.priceRange && <span className="text-muted">Price: {s.priceRange}</span>}
              <span className={s.isReviewed ? 'text-forest' : 'text-muted'}>
                {s.isReviewed ? 'Reviewed' : 'New'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}