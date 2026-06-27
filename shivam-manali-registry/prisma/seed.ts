import { PrismaClient, GiftCategory } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // ── Admin User ─────────────────────────────────────────────
  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || 'admin123',
    12
  )
  await prisma.adminUser.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@example.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@example.com',
      password: hashedPassword,
    },
  })
  console.log('✅ Admin user created')

  // ── Gifts ──────────────────────────────────────────────────
  const gifts = [
    // HOME
    {
      title: 'Hand-Painted Ceramic Dinner Set',
      description: 'Stunning 12-piece ceramic dinner set with hand-painted floral motifs. Each piece is unique — no two exactly alike.',
      price: 18000,
      priceLabel: '₹18,000',
      storeName: 'Good Earth',
      storeUrl: 'https://www.goodearth.in',
      category: GiftCategory.HOME,
      priority: 10,
      imageUrl: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600&q=80',
    },
    {
      title: 'Pure Copper Water Vessel Set',
      description: 'Set of 3 handcrafted copper vessels — a jug, a glass, and a small bowl. Ayurvedic living at its most beautiful.',
      price: 4500,
      priceLabel: '₹4,500',
      storeName: 'Nicobar',
      storeUrl: 'https://www.nicobar.com',
      category: GiftCategory.HOME,
      priority: 8,
      imageUrl: 'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=600&q=80',
    },
    {
      title: 'Handcrafted Brass Pooja Thali Set',
      description: 'Intricately engraved brass thali with matching diyas, incense holder, and bell. Crafted by artisans in Moradabad.',
      price: 6000,
      priceLabel: '₹6,000',
      storeName: 'FabIndia',
      storeUrl: 'https://www.fabindia.com',
      category: GiftCategory.HOME,
      priority: 9,
      imageUrl: 'https://images.unsplash.com/photo-1605000797498-6f2d4d5e0af9?w=600&q=80',
    },
    {
      title: 'Reed Diffuser + Soy Candle Set',
      description: 'Forest & Amber scent — warm, grounding, and perfect for a new home. 200ml diffuser + two 180g candles.',
      price: 2800,
      priceLabel: '₹2,800',
      storeName: 'Isak Fragrances',
      storeUrl: 'https://www.isakfragrances.com',
      category: GiftCategory.HOME,
      priority: 6,
      imageUrl: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=600&q=80',
    },
    {
      title: 'Indoor Plant Set with Ceramic Pots',
      description: 'Three low-maintenance plants — a monstera, a pothos, and a snake plant — each in a handmade ceramic pot.',
      price: 3500,
      priceLabel: '₹3,500',
      storeName: 'Ugaoo',
      storeUrl: 'https://www.ugaoo.com',
      category: GiftCategory.HOME,
      priority: 5,
      imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80',
    },
    {
      title: 'Premium Linen Bedsheet Set – 400TC',
      description: '100% long-staple cotton, 400 thread count. Breathable, soft, and gets better with every wash. King size.',
      price: 8000,
      priceLabel: '₹8,000',
      storeName: 'The Label Home',
      storeUrl: 'https://www.thelabelhome.com',
      category: GiftCategory.BEDROOM,
      priority: 7,
      imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
    },
    {
      title: 'Wall Art – Botanical Watercolour Print Set',
      description: 'Set of 3 A3 watercolour botanical prints, unframed. Deep greens and blush tones that feel made for a living room.',
      price: 5500,
      priceLabel: '₹5,500',
      storeName: 'Jaypore',
      storeUrl: 'https://www.jaypore.com',
      category: GiftCategory.HOME,
      priority: 4,
      imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600&q=80',
    },

    // KITCHEN
    {
      title: 'KitchenAid Artisan Stand Mixer',
      description: 'The one we\'ve been dreaming about. Empire Red. 4.8L bowl. For Sunday baking, always.',
      price: 35000,
      priceLabel: '₹35,000',
      storeName: 'Amazon',
      storeUrl: 'https://www.amazon.in',
      category: GiftCategory.KITCHEN,
      priority: 10,
      imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    },
    {
      title: 'Nespresso Vertuo Pop Coffee Machine',
      description: 'Because mornings together deserve good coffee. Compact, fast, and makes everything from espresso to a large mug.',
      price: 10000,
      priceLabel: '₹10,000',
      storeName: 'Nespresso',
      storeUrl: 'https://www.nespresso.com/in',
      category: GiftCategory.KITCHEN,
      priority: 9,
      imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    },
    {
      title: 'Premium Non-Stick Cookware Set – 5 Piece',
      description: 'Granite-coated non-stick. Includes 20cm & 24cm fry pans, 24cm sauté pan, 20cm & 24cm saucepans.',
      price: 14000,
      priceLabel: '₹14,000',
      storeName: 'Amazon',
      storeUrl: 'https://www.amazon.in',
      category: GiftCategory.KITCHEN,
      priority: 8,
      imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    },
    {
      title: 'Lodge Cast Iron Kadhai + Tawa Set',
      description: 'Pre-seasoned cast iron — gets better with every cook. A kadhai and a tawa, built to last decades.',
      price: 4800,
      priceLabel: '₹4,800',
      storeName: 'Amazon',
      storeUrl: 'https://www.amazon.in',
      category: GiftCategory.KITCHEN,
      priority: 6,
      imageUrl: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=600&q=80',
    },
    {
      title: 'Borosil Premium Glassware Set – 18 Pieces',
      description: 'Microwave-safe, borosilicate glass. Includes serving bowls, casseroles, and mixing bowls. Functional and beautiful.',
      price: 3200,
      priceLabel: '₹3,200',
      storeName: 'Borosil',
      storeUrl: 'https://www.borosil.com',
      category: GiftCategory.KITCHEN,
      priority: 5,
      imageUrl: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&q=80',
    },
    {
      title: 'Brass Spice Box – 12 Compartments',
      description: 'A traditional masala dabba, elevated. Hand-engraved brass with individual spoon for each compartment.',
      price: 2400,
      priceLabel: '₹2,400',
      storeName: 'FabIndia',
      storeUrl: 'https://www.fabindia.com',
      category: GiftCategory.KITCHEN,
      priority: 4,
      imageUrl: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80',
    },

    // EXPERIENCES
    {
      title: 'Spa Day for Two – 5 Star',
      description: 'A full day at any Oberoi or Taj spa: couples massage, steam, lunch included. Redeemable within 1 year.',
      price: 12000,
      priceLabel: '₹12,000',
      storeName: 'Gift Card',
      category: GiftCategory.EXPERIENCES,
      priority: 9,
      imageUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
    },
    {
      title: 'Fine Dining Dinner for Two',
      description: 'A proper date night — tasting menu, wine pairing, the works. At whichever restaurant we fall in love with first.',
      price: 8000,
      priceLabel: '₹8,000',
      storeName: 'Gift Card',
      category: GiftCategory.EXPERIENCES,
      priority: 7,
      imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    },
    {
      title: 'Pottery Class for Two',
      description: 'A 3-hour wheel-throwing session for both of us, with a professional potter. We keep whatever we make.',
      price: 3500,
      priceLabel: '₹3,500',
      storeName: 'Local Studio',
      category: GiftCategory.EXPERIENCES,
      priority: 5,
      imageUrl: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80',
    },
    {
      title: 'Couple\'s Cooking Class',
      description: 'A hands-on session learning a cuisine we\'ve never cooked before — probably Thai or Italian. 3–4 hours.',
      price: 4000,
      priceLabel: '₹4,000',
      storeName: 'Local Studio',
      category: GiftCategory.EXPERIENCES,
      priority: 4,
      imageUrl: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600&q=80',
    },

    // TRAVEL
    {
      title: 'Honeymoon Fund Contribution',
      description: 'We\'re planning something far away and wonderful. Any contribution goes directly to making it happen.',
      price: 5000,
      priceLabel: 'Any amount',
      storeName: 'UPI',
      category: GiftCategory.CASH_FUND,
      priority: 10,
      imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
    },
    {
      title: 'Weekend Getaway Contribution',
      description: 'For those spontaneous trips we\'ll take once we\'re married and realize weekends are precious.',
      price: 3000,
      priceLabel: 'Any amount',
      storeName: 'UPI',
      category: GiftCategory.CASH_FUND,
      priority: 8,
      imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=80',
    },
    {
      title: 'American Tourister Luggage Set – 2 Piece',
      description: 'Spinner wheels, TSA lock, expandable. A cabin bag and a check-in bag — everything we need for every trip.',
      price: 12000,
      priceLabel: '₹12,000',
      storeName: 'Amazon',
      storeUrl: 'https://www.amazon.in',
      category: GiftCategory.TRAVEL,
      priority: 7,
      imageUrl: 'https://images.unsplash.com/photo-1581553673739-c4906b5d0de8?w=600&q=80',
    },

    // ELECTRONICS
    {
      title: 'Kindle Paperwhite – 16GB',
      description: 'Waterproof, backlit, and holds 10,000 books. The only way to read on the beach without ruining your phone.',
      price: 14000,
      priceLabel: '₹14,000',
      storeName: 'Amazon',
      storeUrl: 'https://www.amazon.in',
      category: GiftCategory.ELECTRONICS,
      priority: 9,
      imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80',
    },
    {
      title: 'Fujifilm Instax Mini 41 – Instant Camera',
      description: 'For candid moments that deserve to live on a fridge and not just a phone. Includes a starter pack of film.',
      price: 10500,
      priceLabel: '₹10,500',
      storeName: 'Amazon',
      storeUrl: 'https://www.amazon.in',
      category: GiftCategory.ELECTRONICS,
      priority: 8,
      imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80',
    },
    {
      title: 'Digital Photo Frame – WiFi Enabled',
      description: 'Family and friends can beam photos directly to our home. It\'ll sit on our shelf and cycle through memories.',
      price: 6000,
      priceLabel: '₹6,000',
      storeName: 'Amazon',
      storeUrl: 'https://www.amazon.in',
      category: GiftCategory.ELECTRONICS,
      priority: 6,
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    {
      title: 'Bose SoundLink Flex Speaker',
      description: 'Waterproof, drop-proof, and sounds incredible. For the kitchen, the balcony, and every road trip.',
      price: 11000,
      priceLabel: '₹11,000',
      storeName: 'Bose',
      storeUrl: 'https://www.bose.in',
      category: GiftCategory.ELECTRONICS,
      priority: 5,
      imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
    },

    // BOOKS & ART
    {
      title: 'Coffee Table Book Collection – Design & Travel',
      description: 'Three books: India: The Cook and Her Cuisine, Taschen Architecture Now, and a city photography book of their choice.',
      price: 4500,
      priceLabel: '₹4,500',
      storeName: 'Kitab Khana',
      storeUrl: 'https://www.kitabkhaana.com',
      category: GiftCategory.BOOKS_ART,
      priority: 4,
      imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80',
    },
    {
      title: 'Premium Watercolour Art Set – 48 Piece',
      description: 'Professional-grade watercolours, brushes, and paper. For whoever discovers they want to paint once they\'re settled.',
      price: 3800,
      priceLabel: '₹3,800',
      storeName: 'Amazon',
      storeUrl: 'https://www.amazon.in',
      category: GiftCategory.BOOKS_ART,
      priority: 3,
      imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&q=80',
    },

    // WELLNESS
    {
      title: 'Yoga Mat Set – Non-Slip Cork',
      description: 'Natural cork top, rubber base. Includes mat, strap, and a cork block. For the morning routines we keep promising ourselves.',
      price: 4200,
      priceLabel: '₹4,200',
      storeName: 'Decathlon',
      storeUrl: 'https://www.decathlon.in',
      category: GiftCategory.WELLNESS,
      priority: 4,
      imageUrl: 'https://images.unsplash.com/photo-1601925260947-5c1827e40c3d?w=600&q=80',
    },
    {
      title: 'New Home Fund',
      description: 'We\'re saving for our first place together. Any contribution — big or small — gets us one step closer.',
      price: 5000,
      priceLabel: 'Any amount',
      storeName: 'UPI',
      category: GiftCategory.CASH_FUND,
      priority: 10,
      imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
    },
  ]

  for (const gift of gifts) {
    await prisma.gift.create({ data: gift })
  }

  console.log(`✅ Seeded ${gifts.length} gifts`)
  console.log('✅ Step 1 complete. Run Step 2 next.')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
