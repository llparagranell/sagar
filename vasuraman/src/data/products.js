import { productPlaceholder } from './placeholders.js'

export const productFilters = [
  { id: 'all', label: 'All products' },
  { id: 'oversized', label: 'Oversized' },
  { id: 'regular', label: 'Regular' },
  { id: 'full-sleeve', label: 'Full Sleeves' },
  { id: 'polo', label: 'Polos' },
]

export const products = [
  {
    id: 'p1',
    name: 'Oversized Studio Tee',
    price: 1499,
    category: 'oversized',
    tags: ['best', 'trending'],
    image: productPlaceholder({ label: 'KNIT TEE', tone: 'sand' }),
    description:
      'A relaxed oversized staple cut from premium cotton — designed for comfort, movement, and elevated everyday style.',
    features: [
      'Relaxed oversized fit',
      'Premium cotton blend',
      'Minimal, elevated styling',
      'Built for everyday layering',
    ],
  },
  {
    id: 'p2',
    name: 'Oversized Heavyweight Tee',
    price: 1799,
    category: 'oversized',
    tags: ['trending'],
    image: productPlaceholder({ label: 'HEAVYWEIGHT', tone: 'mist' }),
    description:
      'A structured heavyweight tee with a refined drape and durable finish for a polished oversized silhouette.',
    features: [
      'Heavier cotton knit',
      'Structured yet soft feel',
      'Clean neckline finish',
      'Designed for layering and wear',
    ],
  },
  {
    id: 'p3',
    name: 'Regular Fit Essential Tee',
    price: 1199,
    category: 'regular',
    tags: ['best'],
    image: productPlaceholder({ label: 'ESSENTIAL', tone: 'sand' }),
    description:
      'A versatile regular-fit tee made to anchor your wardrobe with understated detailing and lasting comfort.',
    features: [
      'True regular fit',
      'Everyday soft fabric',
      'Clean minimal details',
      'Effortless styling piece',
    ],
  },
  {
    id: 'p4',
    name: 'Regular Fit Pima Tee',
    price: 1599,
    category: 'regular',
    tags: ['trending'],
    image: productPlaceholder({ label: 'PIMA COTTON', tone: 'mist' }),
    description:
      'A premium Pima cotton tee with a smooth handfeel and refined fit for a polished wardrobe essential.',
    features: [
      'Pima cotton blend',
      'Soft, breathable drape',
      'Minimal tailored finish',
      'Perfect for smart casual looks',
    ],
  },
  {
    id: 'p5',
    name: 'Full Sleeve Classic Tee',
    price: 1699,
    category: 'full-sleeve',
    tags: ['best'],
    image: productPlaceholder({ label: 'FULL SLEEVE', tone: 'ink' }),
    description:
      'A clean full-sleeve tee with refined proportions and a smooth finish for cool-weather layering.',
    features: [
      'Long sleeve silhouette',
      'Soft, breathable fabric',
      'Clean minimal styling',
      'Great for layering and seasonless wear',
    ],
  },
  {
    id: 'p6',
    name: 'Full Sleeve Rib Tee',
    price: 1899,
    category: 'full-sleeve',
    tags: ['trending'],
    image: productPlaceholder({ label: 'RIB', tone: 'sand' }),
    description:
      'A premium ribbed full-sleeve tee with subtle texture and structured support for a refined layered look.',
    features: [
      'Ribbed texture',
      'Structured fit',
      'Comfort stretch',
      'Modern everyday layering piece',
    ],
  },
  {
    id: 'p7',
    name: 'Polo Tee — Minimal Collar',
    price: 2199,
    category: 'polo',
    tags: ['best'],
    image: productPlaceholder({ label: 'POLO', tone: 'mist' }),
    description:
      'A refined polo with a clean minimal collar and premium finish — smart enough for the office, relaxed enough for weekends.',
    features: [
      'Minimal collar design',
      'Premium knit construction',
      'Subtle elevated look',
      'Perfect for smart-casual outfits',
    ],
  },
  {
    id: 'p8',
    name: 'Polo Tee — Textured Knit',
    price: 2499,
    category: 'polo',
    tags: ['trending'],
    image: productPlaceholder({ label: 'TEXTURED', tone: 'sand' }),
    description:
      'A textured knit polo with refined detailing and breathable comfort crafted for a polished everyday wardrobe.',
    features: [
      'Subtle textured knit',
      'Smart polo finish',
      'Breathable comfort',
      'Casual elegance for daily wear',
    ],
  },
]
