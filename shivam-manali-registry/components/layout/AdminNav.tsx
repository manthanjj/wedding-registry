'use client'
import { signOut } from 'next-auth/react'
import Link from 'next/link'

export default function AdminNav() {
  return (
    <nav className="bg-cream border-b border-sand px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <Link href="/" className="text-xl font-display text-charcoal">
          Shivam & Manali
        </Link>
        <div className="flex gap-4">
          <Link href="/admin" className="text-muted hover:text-charcoal">
            Dashboard
          </Link>
          <Link href="/admin/gifts" className="text-muted hover:text-charcoal">
            Gifts
          </Link>
          <Link href="/admin/reservations" className="text-muted hover:text-charcoal">
            Reservations
          </Link>
          <Link href="/admin/suggestions" className="text-muted hover:text-charcoal">
            Suggestions
          </Link>
        </div>
      </div>
      <button
        onClick={() => signOut({ callbackUrl: '/admin/login' })}
        className="text-sm text-muted hover:text-charcoal"
      >
        Sign Out
      </button>
    </nav>
  )
}