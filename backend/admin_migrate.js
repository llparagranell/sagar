const pool = require('./src/config/db');

async function run() {
  try {
    console.log('Adding role column to users table...');
    await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(50) DEFAULT 'customer'`);
    
    // Convert first user to admin to test out dashboard easily
    await pool.query(`UPDATE users SET role = 'admin' WHERE id = 1`);

    console.log('Creating categories table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Let's seed a few categories just to have some available
    const cats = ['oversized', 'regular', 'full-sleeve', 'polo'];
    for (const c of cats) {
      await pool.query(
        `INSERT INTO categories (name) VALUES ($1) ON CONFLICT (name) DO NOTHING`,
        [c]
      );
    }
    
    console.log('Admin migration successful!');
  } catch (err) {
    console.error('Migration failed:', err.message);
  } finally {
    pool.end();
  }
}

run();
