import Link from 'next/link'

export default function Footer() {
  return (
    <footer className='bg-charcoal text-warm-white/70 py-16 text-center'>
      <div className='max-w-3xl mx-auto px-6'>
        <div className='text-5xl font-display font-light mb-6 text-warm-white'>
          S &amp; M
        </div>
        <p className='text-lg mb-8'>
          &quot;Thank you for being part of our story.&quot;
        </p>
        <div className='flex justify-center gap-6 mb-10 text-sm tracking-wide'>
          <Link href='/registry' className='hover:text-warm-white transition-colors'>
            Registry
          </Link>
          <Link href='/' className='hover:text-warm-white transition-colors'>
            Home
          </Link>
        </div>
        <p className='text-xs font-mono'>
          Made with love for Shivam &amp; Manali
        </p>
        <p className='text-xs font-mono mt-2'>
          © 2025
        </p>
      </div>
    </footer>
  )
}
