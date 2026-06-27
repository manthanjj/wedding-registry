import { motion } from 'framer-motion'
import GiftCard from './GiftCard'

export default function GiftGrid({ gifts, onReserve }) {
  if (gifts.length === 0) {
    return (
      <div className='text-center py-24'>
        <svg className='w-16 h-16 mx-auto text-muted mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
        </svg>
        <p className='text-muted text-lg'>No gifts match your filters</p>
      </div>
    )
  }

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
      {gifts.map((gift, i) => (
        <motion.div
          key={gift.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06, duration: 0.5 }}
        >
          <GiftCard gift={gift} onReserve={onReserve} />
        </motion.div>
      ))}
    </div>
  )
}
