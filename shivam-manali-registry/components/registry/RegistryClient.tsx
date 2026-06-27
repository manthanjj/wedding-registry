'use client'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import FilterBar from './FilterBar'
import GiftGrid from './GiftGrid'
import ReserveModal from './ReserveModal'
import SuggestModal from './SuggestModal'
import { useToast } from '@/components/ui/Toast'

export default function RegistryClient({ initialGifts }) {
  const [gifts, setGifts] = useState(initialGifts)
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [activeStatus, setActiveStatus] = useState('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGift, setSelectedGift] = useState(null)
  const { info } = useToast()
  const searchParams = useSearchParams()

  useEffect(() => {
    const cancelled = searchParams.get('cancelled')
    const giftName = searchParams.get('gift')
    if (cancelled === 'true' && giftName) {
      info(`Your reservation for "${giftName}" has been cancelled. It's now available for others.`)
      // Remove query params from URL
      const url = new URL(window.location.href)
      url.searchParams.delete('cancelled')
      url.searchParams.delete('gift')
      window.history.replaceState({}, '', url.toString())
    } else if (cancelled === 'not_found') {
      info('Reservation not found.')
      const url = new URL(window.location.href)
      url.searchParams.delete('cancelled')
      window.history.replaceState({}, '', url.toString())
    }
  }, [searchParams, info])

  const filteredGifts = gifts.filter((gift) => {
    const matchesCategory = activeCategory === 'ALL' || gift.category === activeCategory
    const matchesStatus = activeStatus === 'ALL' || gift.status === activeStatus
    const matchesSearch =
      searchQuery === '' ||
      gift.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (gift.description && gift.description.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesStatus && matchesSearch
  })

  const handleReserve = (giftId) => {
    setGifts(gifts.map((g) => g.id === giftId ? { ...g, status: 'RESERVED' } : g))
    setSelectedGift(null)
  }

  return (
    <>
      <FilterBar
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        activeStatus={activeStatus}
        setActiveStatus={setActiveStatus}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalCount={filteredGifts.length}
      />
      <div className='max-w-6xl mx-auto px-6 py-12'>
        <GiftGrid gifts={filteredGifts} onReserve={setSelectedGift} />
      </div>
      {selectedGift && (
        <ReserveModal
          isOpen={!!selectedGift}
          onClose={() => setSelectedGift(null)}
          gift={selectedGift}
          onReserve={handleReserve}
        />
      )}
      <SuggestModal />
    </>
  )
}
