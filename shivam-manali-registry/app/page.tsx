import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/home/Hero'
import Countdown from '@/components/home/Countdown'
import CouplesNote from '@/components/home/CouplesNote'
import RegistryPreview from '@/components/home/RegistryPreview'
import WeddingDetails from '@/components/home/WeddingDetails'
// import { prisma } from '@/lib/prisma'

// We'll temporarily mock data for now since no DB connected
const mockFeaturedGifts = [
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
    status: 'AVAILABLE',
    priority: 9,
    isVisible: true,
  },
]

export default async function Home() {
  // Uncomment once prisma DB is connected
  // const featuredGifts = await prisma.gift.findMany({
  //   where: { isVisible: true, status: 'AVAILABLE' },
  //   orderBy: { priority: 'desc' },
  //   take: 3,
  // })

  return (
    <main>
      <Nav />
      <Hero />
      <Countdown />
      <CouplesNote />
      <RegistryPreview gifts={mockFeaturedGifts} />
      <WeddingDetails />
      <Footer />
    </main>
  )
}
