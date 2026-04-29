const pool = require('./src/config/db');

async function migrate() {
  try {
    console.log('Drop dependent tables...');
    await pool.query('DROP TABLE IF EXISTS order_items CASCADE');
    await pool.query('DROP TABLE IF EXISTS cart_items CASCADE');
    await pool.query('DROP TABLE IF EXISTS wishlist_items CASCADE');
    await pool.query('DROP TABLE IF EXISTS products CASCADE');

    console.log('Recreating products table...');
    await pool.query(`
      CREATE TABLE products (
        id VARCHAR(255) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price NUMERIC(10, 2) NOT NULL,
        category VARCHAR(255) NOT NULL,
        image TEXT,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('Recreating cart_items table...');
    await pool.query(`
      CREATE TABLE cart_items (
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        product_id VARCHAR(255) NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        quantity INTEGER NOT NULL CHECK (quantity > 0),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (user_id, product_id)
      );
    `);

    console.log('Recreating wishlist_items table...');
    await pool.query(`
      CREATE TABLE wishlist_items (
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        product_id VARCHAR(255) NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (user_id, product_id)
      );
    `);
    
    // Check if orders exists and maybe order_items is needed
    // Usually order_items look like:
    console.log('Recreating order_items table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id SERIAL PRIMARY KEY,
        order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
        product_id VARCHAR(255) NOT NULL REFERENCES products(id) ON DELETE CASCADE,
        quantity INTEGER NOT NULL,
        price NUMERIC(10, 2) NOT NULL
      );
    `);

    console.log('Migration successful!');
  } catch (error) {
    console.error('Migration error:', error.message);
  } finally {
    pool.end();
  }
}

migrate();
