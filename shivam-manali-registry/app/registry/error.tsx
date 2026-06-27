'use client'

import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'

export default function RegistryError({ error, reset }) {
  return (
    <main>
      <Nav />
      <div className="bg-cream min-h-[70vh] flex flex-col items-center justify-center p-6">
        <div className="bg-white rounded-sm shadow-sm p-8 max-w-md w-full">
          <h2 className="font-display text-2xl text-charcoal mb-4">Something went wrong</h2>
          <p className="text-muted mb-6">Oops! There was an error loading the registry.</p>
          <button
            onClick={() => reset()}
            className="bg-charcoal text-warm-white px-4 py-2 text-sm"
          >
            Try again
          </button>
        </div>
      </div>
      <Footer />
    </main>
  )
}