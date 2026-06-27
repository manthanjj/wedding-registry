'use client'
import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { GiftCategory, getCategoryLabel, ALL_CATEGORIES } from '@/lib/utils'

type Gift = {
  id: string
  title: string
  description: string | null
  imageUrl: string | null
  price: number | null
  priceLabel: string | null
  storeUrl: string | null
  storeName: string | null
  category: GiftCategory
  priority: number
  isVisible: boolean
  notes: string | null
}

export default function EditGiftPage() {
  const { id } = useParams()
  const router = useRouter()
  const [formData, setFormData] = useState<Partial<Gift>>({})
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    async function fetchGift() {
      const res = await fetch(`/api/gifts/${id}`)
      const data = await res.json()
      setFormData(data)
      setLoading(false)
    }
    if (id) fetchGift()
  }, [id])

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', body: formData })
    const data = await res.json()
    if (data.url) {
      setFormData(prev => ({ ...prev, imageUrl: data.url }))
    }
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const data = {
      ...formData,
      price: formData.price ? parseFloat(formData.price as unknown as string) : null,
      priority: parseInt(formData.priority as unknown as string) || 0,
    }
    await fetch(`/api/gifts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    router.push('/admin/gifts')
  }

  if (loading) return <p>Loading...</p>

  return (
    <div>
      <h1 className="text-3xl font-display text-charcoal mb-8">Edit Gift</h1>
      <form onSubmit={handleSubmit} className="max-w-2xl bg-white p-6 rounded-sm shadow-sm space-y-4">
        <div>
          <label className="block text-sm text-muted mb-1">Title *</label>
          <input
            type="text"
            value={formData.title || ''}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 border border-sand rounded-sm"
            required
          />
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">Description</label>
          <textarea
            value={formData.description || ''}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2 border border-sand rounded-sm"
            rows={3}
          />
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="mb-2"
          />
          <input
            type="text"
            placeholder="Or paste image URL here"
            value={formData.imageUrl || ''}
            onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
            className="w-full px-4 py-2 border border-sand rounded-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-muted mb-1">Price (Number)</label>
            <input
              type="number"
              step="0.01"
              value={formData.price || ''}
              onChange={e => setFormData({ ...formData, price: e.target.value === '' ? null : parseFloat(e.target.value) })}
              className="w-full px-4 py-2 border border-sand rounded-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Price Label</label>
            <input
              type="text"
              placeholder="e.g. ₹18,000"
              value={formData.priceLabel || ''}
              onChange={e => setFormData({ ...formData, priceLabel: e.target.value })}
              className="w-full px-4 py-2 border border-sand rounded-sm"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-muted mb-1">Store Name</label>
            <input
              type="text"
              value={formData.storeName || ''}
              onChange={e => setFormData({ ...formData, storeName: e.target.value })}
              className="w-full px-4 py-2 border border-sand rounded-sm"
            />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Store URL</label>
            <input
              type="url"
              value={formData.storeUrl || ''}
              onChange={e => setFormData({ ...formData, storeUrl: e.target.value })}
              className="w-full px-4 py-2 border border-sand rounded-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">Category *</label>
          <select
            value={formData.category || GiftCategory.HOME}
            onChange={e => setFormData({ ...formData, category: e.target.value as GiftCategory })}
            className="w-full px-4 py-2 border border-sand rounded-sm"
          >
            {ALL_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{getCategoryLabel(cat)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">Priority</label>
          <input
            type="number"
            value={formData.priority || 0}
            onChange={e => setFormData({ ...formData, priority: parseInt(e.target.value) || 0 })}
            className="w-full px-4 py-2 border border-sand rounded-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isVisible"
            checked={formData.isVisible ?? true}
            onChange={e => setFormData({ ...formData, isVisible: e.target.checked })}
          />
          <label htmlFor="isVisible" className="text-sm text-muted">Visible</label>
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">Notes (Private)</label>
          <textarea
            value={formData.notes || ''}
            onChange={e => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-4 py-2 border border-sand rounded-sm"
            rows={2}
          />
        </div>
        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            className="bg-charcoal text-warm-white px-6 py-2 text-sm"
            disabled={uploading}
          >
            {uploading ? 'Uploading...' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/gifts')}
            className="text-muted text-sm"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}