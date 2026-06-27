import { cn, getCategoryLabel } from '@/lib/utils'

const categories = ['ALL', 'HOME', 'KITCHEN', 'EXPERIENCES', 'TRAVEL', 'ELECTRONICS', 'BOOKS_ART', 'CASH_FUND']
const statuses = ['ALL', 'AVAILABLE', 'RESERVED', 'GIFTED']

export default function FilterBar({
  activeCategory,
  setActiveCategory,
  activeStatus,
  setActiveStatus,
  searchQuery,
  setSearchQuery,
  totalCount,
}) {
  return (
    <div className='sticky top-[72px] z-40 bg-cream/95 backdrop-blur-sm border-b border-sand'>
      <div className='max-w-6xl mx-auto px-6 py-4'>
        <div className='flex flex-wrap gap-3 overflow-x-auto pb-2 scrollbar-hide mb-4'>
          {categories.map((cat) => (
            <button
              key={cat}
              className={cn(
                'px-4 py-2 text-sm border rounded-sm whitespace-nowrap transition-colors',
                activeCategory === cat
                  ? 'bg-charcoal text-warm-white border-charcoal'
                  : 'text-muted border-sand hover:border-charcoal hover:text-charcoal'
              )}
              onClick={() => setActiveCategory(cat)}
            >
              {cat === 'ALL' ? 'All' : getCategoryLabel(cat)}
            </button>
          ))}
        </div>

        <div className='flex flex-wrap items-center gap-4 justify-between'>
          <div className='flex flex-wrap items-center gap-3'>
            <div className='flex gap-2'>
              {statuses.map((status) => (
                <button
                  key={status}
                  className={cn(
                    'px-3 py-1 text-xs border rounded-sm transition-colors',
                    activeStatus === status
                      ? 'bg-charcoal text-warm-white border-charcoal'
                      : 'text-muted border-sand hover:border-charcoal hover:text-charcoal'
                  )}
                  onClick={() => setActiveStatus(status)}
                >
                  {status === 'ALL' ? 'All' : status.charAt(0) + status.slice(1).toLowerCase()}
                </button>
              ))}
            </div>

            <div className='relative'>
              <svg className='w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' />
              </svg>
              <input
                type='text'
                placeholder='Search...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='pl-9 pr-4 py-2 border border-sand rounded-sm text-sm bg-warm-white focus:outline-none focus:border-gold'
              />
            </div>
          </div>

          <div className='font-mono text-muted text-xs tracking-[0.15em] uppercase'>
            Showing {totalCount}
          </div>
        </div>
      </div>
    </div>
  )
}
