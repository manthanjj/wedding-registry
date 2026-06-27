export default function WeddingDetails() {
  return (
    <section className='bg-charcoal text-warm-white py-20'>
      <div className='max-w-4xl mx-auto px-6 text-center'>
        <p className='font-mono text-gold text-[11px] tracking-[0.2em] uppercase mb-12'>
          The celebration
        </p>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-12'>
          <div className='flex flex-col'>
            <span className='font-mono text-muted text-xs tracking-[0.15em] uppercase mb-2'>
              Date
            </span>
            <span className='font-display text-2xl'>December 2025</span>
          </div>
          <div className='hidden md:block'>
            <div className='w-px h-full bg-gold/40 mx-auto' />
          </div>
          <div className='flex flex-col'>
            <span className='font-mono text-muted text-xs tracking-[0.15em] uppercase mb-2'>
              Venue
            </span>
            <span className='font-display text-2xl'>
              {process.env.NEXT_PUBLIC_WEDDING_VENUE}
            </span>
          </div>
          <div className='hidden md:block'>
            <div className='w-px h-full bg-gold/40 mx-auto' />
          </div>
          <div className='flex flex-col'>
            <span className='font-mono text-muted text-xs tracking-[0.15em] uppercase mb-2'>
              City
            </span>
            <span className='font-display text-2xl'>Udaipur</span>
          </div>
        </div>
        <p className='font-display text-xl text-warm-white/90'>
          &quot;We can&apos;t wait to celebrate with you.&quot;
        </p>
      </div>
    </section>
  )
}
