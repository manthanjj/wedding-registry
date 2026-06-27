export default function RegistryPageHeader({ totalGifts }) {
  return (
    <div className='pt-32 pb-16 bg-cream text-center'>
      <div className='max-w-2xl mx-auto px-6'>
        <h1 className='font-display font-light text-5xl text-charcoal mb-4'>
          Shivam &amp; Manali&apos;s Registry
        </h1>
        <p className='text-muted text-lg mb-2'>
          Things we&apos;d genuinely love. Reserve something to make sure no one doubles up.
        </p>
        <p className='font-mono text-muted text-xs tracking-[0.15em] uppercase'>
          {totalGifts} gifts · Updated monthly
        </p>
      </div>
    </div>
  )
}
