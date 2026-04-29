const pool = require('./src/config/db');

const products = [
  {
    id: 'p1',
    name: 'Oversized Studio Tee',
    price: 1499,
    category: 'oversized',
    tags: ['best', 'trending'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    description: 'A relaxed oversized staple cut from premium cotton.',
  },
  {
    id: 'p2',
    name: 'Oversized Heavyweight Tee',
    price: 1799,
    category: 'oversized',
    tags: ['trending'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    description: 'A structured heavyweight tee.',
  },
  {
    id: 'p3',
    name: 'Regular Fit Essential Tee',
    price: 1199,
    category: 'regular',
    tags: ['best'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    description: 'A versatile regular-fit tee.',
  },
  {
    id: 'p4',
    name: 'Regular Fit Pima Tee',
    price: 1599,
    category: 'regular',
    tags: ['trending'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    description: 'A premium Pima cotton tee.',
  },
  {
    id: 'p5',
    name: 'Full Sleeve Classic Tee',
    price: 1699,
    category: 'full-sleeve',
    tags: ['best'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    description: 'A clean full-sleeve tee.',
  },
  {
    id: 'p6',
    name: 'Full Sleeve Rib Tee',
    price: 1899,
    category: 'full-sleeve',
    tags: ['trending'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    description: 'A premium ribbed full-sleeve tee.',
  },
  {
    id: 'p7',
    name: 'Polo Tee — Minimal Collar',
    price: 2199,
    category: 'polo',
    tags: ['best'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    description: 'A refined polo with a clean minimal collar.',
  },
  {
    id: 'p8',
    name: 'Polo Tee — Textured Knit',
    price: 2499,
    category: 'polo',
    tags: ['trending'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    description: 'A textured knit polo with refined detailing.',
  },
];

async function seed() {
  try {
    for (const p of products) {
      await pool.query(
        `INSERT INTO products (id, name, price, category, image, description)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (id) DO UPDATE SET 
           name = EXCLUDED.name,
           price = EXCLUDED.price,
           category = EXCLUDED.category,
           image = EXCLUDED.image,
           description = EXCLUDED.description
        `,
        [p.id, p.name, p.price, p.category, p.image, p.description]
      );
    }
    console.log('Successfully seeded database with products!');
  } catch (error) {
    if (error.code === '42703') { // undefined column
       // Let's check table schema
       console.log('Error, maybe schema does not have id?');
       const res = await pool.query("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'products'");
       console.log('Schema:', res.rows);
    } else {
       console.error('Error:', error);
    }
  } finally {
    pool.end();
  }
}

seed();
