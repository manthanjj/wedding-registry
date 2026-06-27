'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-cream/95 backdrop-blur-sm border-b border-sand'
          : 'bg-transparent'
      )}
    >
      <div className='max-w-7xl mx-auto px-10 h-[72px] flex items-center justify-between'>
        <Link
          href='/'
          className='text-3xl font-display font-light tracking-wide'
        >
          S &amp; M
        </Link>
        <Link
          href='/registry'
          className='text-sm tracking-[0.2em] uppercase text-muted hover:text-charcoal transition-colors'
        >
          Registry
        </Link>
      </div>
    </nav>
  )
}
