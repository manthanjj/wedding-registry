'use client'
import { motion } from 'framer-motion'

export default function CouplesNote() {
  return (
    <section className='bg-cream py-32'>
      <div className='max-w-5xl mx-auto px-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
          <div className='relative flex items-start'>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className='text-[180px] leading-none text-gold/20 font-display'
            >
              “
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className='font-display italic text-[22px] leading-[1.8] text-charcoal mb-6'>
              Your presence on our day is the greatest gift of all.
            </p>
            <p className='font-display italic text-[22px] leading-[1.8] text-charcoal mb-6'>
              But if you&apos;d like to celebrate with something more,
              we&apos;ve put together a little list of things that would
              truly make our home and life together special.
            </p>
            <p className='font-display italic text-[22px] leading-[1.8] text-charcoal mb-6'>
              Each item can be reserved — so no one doubles up —
              and we&apos;ve left room for your own suggestions too.
            </p>
            <p className='font-display italic text-[22px] leading-[1.8] text-charcoal mb-8'>
              With all our love,
            </p>
            <p className='font-display text-[28px] text-gold'>
              — Shivam &amp; Manali
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
