'use client'
import { useState, useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function SuggestModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({ guestName: '', guestEmail: '', suggestion: '', link: '', priceRange: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const modalRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      const handleEscape = (e) => { if (e.key === 'Escape') setIsOpen(false) }
      document.addEventListener('keydown', handleEscape)
      return () => {
        document.removeEventListener('keydown', handleEscape)
        document.body.style.overflow = ''
      }
    }
  }, [isOpen])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!formData.guestName.trim()) newErrors.guestName = 'Name is required'
    if (!formData.suggestion.trim()) newErrors.suggestion = 'Suggestion is required'
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }

    setIsSubmitting(true)
    try {
      await fetch('/api/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      setIsSuccess(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setFormData({ guestName: '', guestEmail: '', suggestion: '', link: '', priceRange: '' })
    setErrors({})
    setIsSuccess(false)
    setIsOpen(false)
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className='fixed bottom-8 right-8 bg-charcoal text-warm-white px-6 py-3 rounded-full shadow-lg hover:scale-[1.02] transition-transform'
      >
        💌 Suggest a Gift
      </button>

      {isOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center'>
          <div
            className='absolute inset-0 bg-charcoal/60 backdrop-blur-sm'
            onClick={resetForm}
          />
          <div
            ref={modalRef}
            className='relative bg-cream max-w-md w-full mx-4 rounded-sm shadow-xl p-10'
            role='dialog'
            aria-modal='true'
          >
            <button
              onClick={resetForm}
              className='absolute top-4 right-4 text-muted hover:text-charcoal'
            >
              <X size={20} />
            </button>

            {isSuccess ? (
              <div className='text-center'>
                <div className='text-5xl mb-4'>💌</div>
                <h2 className='font-display text-2xl text-charcoal mb-4'>
                  Thank you, {formData.guestName}!
                </h2>
                <p className='text-muted mb-6'>
                  Shivam and Manali will take a look at your suggestion —
                  it means a lot that you put thought into this.
                </p>
                <button
                  onClick={resetForm}
                  className='w-full bg-charcoal text-warm-white py-3 text-sm tracking-wide'
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className='space-y-4'>
                <h2 className='font-display text-2xl text-charcoal mb-6'>
                  Suggest a Gift
                </h2>

                <div>
                  <label htmlFor='suggest-name' className='block text-sm text-muted mb-1'>
                    Your Name *
                  </label>
                  <input
                    id='suggest-name'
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
                  <label htmlFor='suggest-email' className='block text-sm text-muted mb-1'>
                    Your Email (optional)
                  </label>
                  <input
                    id='suggest-email'
                    type='email'
                    value={formData.guestEmail}
                    onChange={(e) => setFormData({ ...formData, guestEmail: e.target.value })}
                    className='w-full px-4 py-2 border border-sand rounded-sm bg-warm-white focus:outline-none focus:border-gold'
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label htmlFor='suggest-text' className='block text-sm text-muted mb-1'>
                    What would you suggest? *
                  </label>
                  <textarea
                    id='suggest-text'
                    rows={4}
                    placeholder='A link works great too...'
                    value={formData.suggestion}
                    onChange={(e) => setFormData({ ...formData, suggestion: e.target.value })}
                    className={cn(
                      'w-full px-4 py-2 border rounded-sm bg-warm-white focus:outline-none',
                      errors.suggestion ? 'border-blush' : 'border-sand focus:border-gold'
                    )}
                    disabled={isSubmitting}
                  />
                  {errors.suggestion && <p className='text-blush text-xs mt-1'>{errors.suggestion}</p>}
                </div>

                <div>
                  <label htmlFor='suggest-link' className='block text-sm text-muted mb-1'>
                    Link to the item (optional)
                  </label>
                  <input
                    id='suggest-link'
                    type='url'
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    className='w-full px-4 py-2 border border-sand rounded-sm bg-warm-white focus:outline-none focus:border-gold'
                    disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label htmlFor='suggest-price' className='block text-sm text-muted mb-1'>
                    Estimated price range (optional)
                  </label>
                  <input
                    id='suggest-price'
                    type='text'
                    placeholder='e.g. ₹5,000–10,000'
                    value={formData.priceRange}
                    onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
                    className='w-full px-4 py-2 border border-sand rounded-sm bg-warm-white focus:outline-none focus:border-gold'
                    disabled={isSubmitting}
                  />
                </div>

                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='w-full bg-charcoal text-warm-white py-3 text-sm tracking-wide disabled:opacity-50 disabled:cursor-not-allowed'
                >
                  {isSubmitting ? 'Sending...' : 'Send suggestion →'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
