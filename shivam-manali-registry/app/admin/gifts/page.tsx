'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { GiftStatus, GiftCategory, getCategoryLabel, formatPrice, getStatusLabel, getStatusColor } from '@/lib/utils'

type Gift = {
  id: string
  title: string
  category: GiftCategory
  status: GiftStatus
  price: number | null
  priceLabel: string | null
}

export default function AdminGiftsPage() {
  const [gifts, setGifts] = useState<Gift[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchGifts() {
      const res = await fetch('/api/gifts')
      const data = await res.json()
      setGifts(data)
      setLoading(false)
    }
    fetchGifts()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this gift?')) return
    await fetch(`/api/gifts/${id}`, { method: 'DELETE' })
    setGifts(gifts.filter(g => g.id !== id))
  }

  const handleMarkGifted = async (id: string) => {
    await fetch(`/api/gifts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'GIFTED' }),
    })
    setGifts(gifts.map(g => g.id === id ? { ...g, status: 'GIFTED' } : g))
  }

  const filteredGifts = gifts.filter(g =>
    g.title.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <p>Loading...</p>

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-display text-charcoal">Gifts</h1>
        <Link href="/admin/gifts/new" className="bg-charcoal text-warm-white px-4 py-2 text-sm">
          + Add New Gift
        </Link>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border border-sand rounded-sm bg-warm-white focus:outline-none focus:border-gold w-full max-w-xs"
        />
      </div>

      <div className="bg-white rounded-sm shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-sand">
            <tr>
              <th className="py-3 px-4 text-sm text-muted font-normal">Title</th>
              <th className="py-3 px-4 text-sm text-muted font-normal">Category</th>
              <th className="py-3 px-4 text-sm text-muted font-normal">Status</th>
              <th className="py-3 px-4 text-sm text-muted font-normal">Price</th>
              <th className="py-3 px-4 text-sm text-muted font-normal text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sand">
            {filteredGifts.map(gift => (
              <tr key={gift.id}>
                <td className="py-3 px-4 text-charcoal">{gift.title}</td>
                <td className="py-3 px-4 text-muted text-sm">{getCategoryLabel(gift.category)}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 text-xs rounded-full border ${getStatusColor(gift.status)}`}>
                    {getStatusLabel(gift.status)}
                  </span>
                </td>
                <td className="py-3 px-4 text-charcoal">
                  {gift.priceLabel || (gift.price ? formatPrice(gift.price) : '-')}
                </td>
                <td className="py-3 px-4 text-right flex items-center justify-end gap-2">
                  <Link
                    href={`/admin/gifts/${gift.id}/edit`}
                    className="text-sm text-charcoal hover:text-gold"
                  >
                    Edit
                  </Link>
                  {gift.status === 'RESERVED' && (
                    <button
                      onClick={() => handleMarkGifted(gift.id)}
                      className="text-sm text-charcoal hover:text-gold"
                    >
                      Mark Gifted
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(gift.id)}
                    className="text-sm text-red-500 hover:text-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}