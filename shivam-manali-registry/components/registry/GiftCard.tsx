import Image from 'next/image'
import { cn, getCategoryLabel, getStatusColor, getStatusLabel } from '@/lib/utils'

export default function GiftCard({
  gift,
  onReserve,
  preview = false,
}) {
  const isAvailable = gift.status === 'AVAILABLE'
  const isReserved = gift.status === 'RESERVED'
  const isGifted = gift.status === 'GIFTED'

  return (
    <div className={cn(
      'bg-warm-white border border-sand rounded-sm overflow-hidden transition-all duration-200',
      !isGifted && 'hover:-translate-y-1 hover:shadow-md'
    )}>
      <div className='relative aspect-[16/9]'>
        {gift.imageUrl ? (
          <Image
            src={gift.imageUrl}
            alt={gift.title}
            fill
            className={cn('object-cover', isGifted ? 'grayscale' : '')}
          />
        ) : (
          <div className='w-full h-full bg-cream flex items-center justify-center'>
            <svg className='w-12 h-12 text-muted' viewBox='0 0 24 24' fill='currentColor'>
              <path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' />
            </svg>
          </div>
        )}

        {!isAvailable && (
          <div className='absolute top-4 right-4'>
            <span className={cn(
              'px-3 py-1 text-xs font-mono border rounded-sm',
              getStatusColor(gift.status)
            )}>
              {isReserved ? 'Reserved ✓' : 'Gifted 🎁'}
            </span>
          </div>
        )}
      </div>

      <div className='p-6'>
        <span className='font-mono text-gold text-[10px] tracking-[0.15em] uppercase mb-3 inline-block'>
          {getCategoryLabel(gift.category)}
        </span>
        <h3 className='font-display text-2xl text-charcoal mb-3'>
          {gift.title}
        </h3>
        {gift.description && (
          <p className='text-muted text-sm line-clamp-2 mb-4'>
            {gift.description}
          </p>
        )}
        <div className='flex items-center gap-4 mb-6 text-sm'>
          {gift.storeName && (
            <span className='text-muted'>{gift.storeName}</span>
          )}
          {gift.priceLabel && (
            <span className='font-mono text-charcoal'>{gift.priceLabel}</span>
          )}
        </div>

        {!preview && !isGifted && (
          <div className='flex gap-3'>
            <button
            className='flex-1 bg-blush text-warm-white py-3 px-4 text-sm tracking-wide hover:opacity-90 transition-opacity disabled:bg-muted disabled:cursor-not-allowed'
              disabled={!isAvailable}
              onClick={() => isAvailable ? onReserve(gift) : null}
            >
              {isAvailable ? 'Reserve This Gift' : 'Reserved'}
            </button>
            {gift.storeUrl && (
              <a
                href={gift.storeUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='flex-1 border border-charcoal text-charcoal py-3 px-4 text-sm tracking-wide text-center hover:bg-charcoal hover:text-warm-white transition-colors'
              >
                View Item ↗
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
