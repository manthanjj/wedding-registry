import { Suspense } from 'react'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import RegistryPageHeader from '@/components/registry/RegistryPageHeader'
import RegistryClient from '@/components/registry/RegistryClient'
// import { prisma } from '@/lib/prisma'

// Temporarily use mock data
const mockGifts = [
  {
    id: '1',
    title: 'Hand-Painted Ceramic Dinner Set',
    description: 'Stunning 12-piece ceramic dinner set with hand-painted floral motifs.',
    imageUrl: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600&q=80',
    price: 18000,
    priceLabel: '₹18,000',
    storeName: 'Good Earth',
    storeUrl: 'https://www.goodearth.in',
    category: 'HOME',
    status: 'AVAILABLE',
    priority: 10,
    isVisible: true,
  },
  {
    id: '2',
    title: 'KitchenAid Artisan Stand Mixer',
    description: 'The one we\'ve been dreaming about. Empire Red. 4.8L bowl.',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    price: 35000,
    priceLabel: '₹35,000',
    storeName: 'Amazon',
    storeUrl: 'https://www.amazon.in',
    category: 'KITCHEN',
    status: 'AVAILABLE',
    priority: 10,
    isVisible: true,
  },
  {
    id: '3',
    title: 'Spa Day for Two – 5 Star',
    description: 'A full day at any Oberoi or Taj spa: couples massage, steam, lunch included.',
    imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
    price: 12000,
    priceLabel: '₹12,000',
    storeName: 'Gift Card',
    category: 'EXPERIENCES',
    status: 'RESERVED',
    priority: 9,
    isVisible: true,
  },
  {
    id: '4',
    title: 'Kindle Paperwhite – 16GB',
    description: 'Waterproof, backlit, and holds 10,000 books.',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80',
    price: 14000,
    priceLabel: '₹14,000',
    storeName: 'Amazon',
    storeUrl: 'https://www.amazon.in',
    category: 'ELECTRONICS',
    status: 'AVAILABLE',
    priority: 9,
    isVisible: true,
  },
]

export default async function RegistryPage() {
  // Uncomment once prisma DB connected
  // const gifts = await prisma.gift.findMany({
  //   where: { isVisible: true },
  //   orderBy: { priority: 'desc' },
  // })

  return (
    <main>
      <Nav />
      <RegistryPageHeader totalGifts={mockGifts.length} />
      <Suspense fallback={<p className="text-center py-24">Loading...</p>}>
        <RegistryClient initialGifts={mockGifts} />
      </Suspense>
      <Footer />
    </main>
  )
}
