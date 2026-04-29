const pool = require('./src/config/db');

async function run() {
  try {
    const res1 = await pool.query('SELECT * FROM products');
    console.log('Products:', res1.rows);

    const res2 = await pool.query('SELECT * FROM cart_items');
    console.log('Cart Items:', res2.rows);

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    pool.end();
  }
}

run();
