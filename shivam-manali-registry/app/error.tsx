'use client'

export default function Error({ error, reset }) {
  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-sm shadow-sm p-8 max-w-md w-full">
        <h2 className="font-display text-2xl text-charcoal mb-4">Something went wrong</h2>
        <p className="text-muted mb-6">Please try again</p>
        <button
          onClick={() => reset()}
          className="bg-charcoal text-warm-white px-4 py-2 text-sm"
        >
          Try again
        </button>
      </div>
    </div>
  )
}