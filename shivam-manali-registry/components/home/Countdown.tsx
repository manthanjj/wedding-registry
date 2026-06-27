'use client'
import { useEffect, useState } from 'react'
import { getTimeLeft } from '@/lib/utils'

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(null)

  useEffect(() => {
    const update = () => {
      setTimeLeft(getTimeLeft(process.env.NEXT_PUBLIC_WEDDING_DATE!))
    }
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [])

  if (!timeLeft) {
    return (
      <section className='bg-sand py-20 text-center'>
        <p className='text-2xl font-display text-charcoal'>
          We&apos;re married! ✨ Thank you for celebrating with us.
        </p>
      </section>
    )
  }

  const { days, hours, minutes, seconds } = timeLeft

  return (
    <section className='bg-sand py-20'>
      <div className='max-w-4xl mx-auto px-6 text-center'>
        <p className='font-mono text-muted text-[11px] tracking-[0.2em] uppercase mb-12'>
          Until we say I do
        </p>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0'>
          <div className='flex flex-col items-center'>
            <span
              className='font-display font-light text-charcoal'
              style={{ fontSize: 'clamp(56px, 8vw, 96px)' }}
            >
              {String(days).padStart(2, '0')}
            </span>
            <span className='font-mono text-muted text-[10px] tracking-[0.2em] uppercase mt-2'>
              Days
            </span>
          </div>
          <div className='hidden md:flex items-center'>
            <div className='h-24 w-px bg-muted/30' />
          </div>
          <div className='flex flex-col items-center'>
            <span
              className='font-display font-light text-charcoal'
              style={{ fontSize: 'clamp(56px, 8vw, 96px)' }}
            >
              {String(hours).padStart(2, '0')}
            </span>
            <span className='font-mono text-muted text-[10px] tracking-[0.2em] uppercase mt-2'>
              Hours
            </span>
          </div>
          <div className='hidden md:flex items-center'>
            <div className='h-24 w-px bg-muted/30' />
          </div>
          <div className='flex flex-col items-center'>
            <span
              className='font-display font-light text-charcoal'
              style={{ fontSize: 'clamp(56px, 8vw, 96px)' }}
            >
              {String(minutes).padStart(2, '0')}
            </span>
            <span className='font-mono text-muted text-[10px] tracking-[0.2em] uppercase mt-2'>
              Minutes
            </span>
          </div>
          <div className='hidden md:flex items-center'>
            <div className='h-24 w-px bg-muted/30' />
          </div>
          <div className='flex flex-col items-center'>
            <span
              className='font-display font-light text-charcoal'
              style={{ fontSize: 'clamp(56px, 8vw, 96px)' }}
            >
              {String(seconds).padStart(2, '0')}
            </span>
            <span className='font-mono text-muted text-[10px] tracking-[0.2em] uppercase mt-2'>
              Seconds
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
