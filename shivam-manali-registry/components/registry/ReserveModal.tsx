'use client'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useToast } from '@/components/ui/Toast'

export default function ReserveModal({ isOpen, onClose, gift, onReserve }) {
  const { success, error } = useToast()
  const [formData, setFormData] = useState({ guestName: '', guestEmail: '', guestMessage: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const modalRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      const handleEscape = (e) => { if (e.key === 'Escape') onClose() }
      document.addEventListener('keydown', handleEscape)
      return () => {
        document.removeEventListener('keydown', handleEscape)
        document.body.style.overflow = ''
      }
    }
  }, [isOpen, onClose])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors: any = {}
    if (!formData.guestName.trim()) newErrors.guestName = 'Name is required'
    if (!formData.guestEmail.trim()) newErrors.guestEmail = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(formData.guestEmail)) newErrors.guestEmail = 'Please enter a valid email'

    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const res = await fetch(`/api/gifts/${gift.id}/reserve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Something went wrong')
      }
      setIsSuccess(true)
      onReserve(gift.id)
      success(`Reserved "${gift.title}"! Confirmation email sent.`)
    } catch (err: any) {
      setErrorMessage(err.message)
      error(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center'>
      <div
        className='absolute inset-0 bg-charcoal/60 backdrop-blur-sm'
        onClick={onClose}
      />
      <div
        ref={modalRef}
        className='relative bg-cream max-w-md w-full mx-4 rounded-sm shadow-xl p-10'
        role='dialog'
        aria-modal='true'
        aria-labelledby='modal-title'
      >
        <button
          onClick={onClose}
          className='absolute top-4 right-4 text-muted hover:text-charcoal'
        >
          <X size={20} />
        </button>

        {isSuccess ? (
          <div className='text-center'>
            <svg className='w-12 h-12 mx-auto text-forest mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
            </svg>
            <h2 className='font-display text-2xl text-charcoal mb-4' id='modal-title'>
              Reserved!
            </h2>
            <p className='text-muted mb-6'>
              You&apos;ve reserved <span className='text-charcoal'>{gift.title}</span> for Shivam &amp; Manali. A confirmation has been sent to <span className='text-charcoal'>{formData.guestEmail}</span>.
            </p>
            <button
              onClick={onClose}
              className='w-full bg-charcoal text-warm-white py-3 text-sm tracking-wide'
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className='flex gap-4 mb-6'>
              {gift.imageUrl ? (
                <Image
                  src={gift.imageUrl}
                  alt={gift.title}
                  width={80}
                  height={60}
                  className='w-20 h-16 object-cover rounded-sm'
                />
              ) : (
                <div className='w-20 h-16 bg-sand rounded-sm flex items-center justify-center'>
                  <svg className='w-8 h-8 text-muted' viewBox='0 0 24 24' fill='currentColor'>
                    <path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' />
                  </svg>
                </div>
              )}
              <div>
                <h2 className='font-display text-xl text-charcoal' id='modal-title'>
                  {gift.title}
                </h2>
                <p className='font-mono text-muted text-sm'>
                  {gift.priceLabel} · {gift.storeName}
                </p>
              </div>
            </div>

            {errorMessage && (
              <div className='bg-blush/10 text-blush border border-blush/30 rounded-sm p-3 mb-4 text-sm'>
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className='space-y-4'>
              <div>
                <label htmlFor='name' className='block text-sm text-muted mb-1'>
                  Your Name *
                </label>
                <input
                  id='name'
                  type='text'
                  value={formData.guestName}
                  onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                  className={cn(
                    'w-full px-4 py-2 border rounded-sm bg-warm-white focus:outline-none',
                    errors.guestName ? 'border-blush' : 'border-sand focus:border-gold'
                  )}
                  disabled={isSubmitting}
                />
                {errors.guestName && <p className='text-blush text-xs mt-1'>{errors.guestName}</p>}
              </div>

              <div>
                <label htmlFor='email' className='block text-sm text-muted mb-1'>
                  Your Email *
                </label>
                <input
                  id='email'
                  type='email'
                  value={formData.guestEmail}
                  onChange={(e) => setFormData({ ...formData, guestEmail: e.target.value })}
                  className={cn(
                    'w-full px-4 py-2 border rounded-sm bg-warm-white focus:outline-none',
                    errors.guestEmail ? 'border-blush' : 'border-sand focus:border-gold'
                  )}
                  disabled={isSubmitting}
                />
                {errors.guestEmail && <p className='text-blush text-xs mt-1'>{errors.guestEmail}</p>}
              </div>

              <div>
                <label htmlFor='message' className='block text-sm text-muted mb-1'>
                  A message for Shivam &amp; Manali (optional)
                </label>
                <textarea
                  id='message'
                  rows={3}
                  value={formData.guestMessage}
                  onChange={(e) => setFormData({ ...formData, guestMessage: e.target.value })}
                  className='w-full px-4 py-2 border border-sand rounded-sm bg-warm-white focus:outline-none focus:border-gold'
                  disabled={isSubmitting}
                />
              </div>

              <button
                type='submit'
                disabled={isSubmitting}
                className='w-full bg-charcoal text-warm-white py-3 text-sm tracking-wide disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {isSubmitting ? 'Reserving...' : 'Reserve this gift →'}
              </button>

              <p className='text-xs text-muted text-center'>
                You&apos;ll receive a confirmation email with a cancellation link.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
