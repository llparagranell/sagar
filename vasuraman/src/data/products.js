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
  },
  {
    id: 'p2',
    name: 'Oversized Heavyweight Tee',
    price: 1799,
    category: 'oversized',
    tags: ['trending'],
    image: productPlaceholder({ label: 'HEAVYWEIGHT', tone: 'mist' }),
  },
  {
    id: 'p3',
    name: 'Regular Fit Essential Tee',
    price: 1199,
    category: 'regular',
    tags: ['best'],
    image: productPlaceholder({ label: 'ESSENTIAL', tone: 'sand' }),
  },
  {
    id: 'p4',
    name: 'Regular Fit Pima Tee',
    price: 1599,
    category: 'regular',
    tags: ['trending'],
    image: productPlaceholder({ label: 'PIMA COTTON', tone: 'mist' }),
  },
  {
    id: 'p5',
    name: 'Full Sleeve Classic Tee',
    price: 1699,
    category: 'full-sleeve',
    tags: ['best'],
    image: productPlaceholder({ label: 'FULL SLEEVE', tone: 'ink' }),
  },
  {
    id: 'p6',
    name: 'Full Sleeve Rib Tee',
    price: 1899,
    category: 'full-sleeve',
    tags: ['trending'],
    image: productPlaceholder({ label: 'RIB', tone: 'sand' }),
  },
  {
    id: 'p7',
    name: 'Polo Tee — Minimal Collar',
    price: 2199,
    category: 'polo',
    tags: ['best'],
    image: productPlaceholder({ label: 'POLO', tone: 'mist' }),
  },
  {
    id: 'p8',
    name: 'Polo Tee — Textured Knit',
    price: 2499,
    category: 'polo',
    tags: ['trending'],
    image: productPlaceholder({ label: 'TEXTURED', tone: 'sand' }),
  },
]
