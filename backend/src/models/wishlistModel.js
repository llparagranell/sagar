const pool = require('../config/db');

class WishlistItem {
  static async findByUserId(userId) {
    const query = 'SELECT product_id FROM wishlist_items WHERE user_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [userId]);
    return result.rows.map((row) => row.product_id);
  }

  static async addItem(userId, productId) {
    const query = `
      INSERT INTO wishlist_items (user_id, product_id)
      VALUES ($1, $2)
      ON CONFLICT (user_id, product_id) DO NOTHING
    `;
    await pool.query(query, [userId, productId]);
  }

  static async removeItem(userId, productId) {
    const query = 'DELETE FROM wishlist_items WHERE user_id = $1 AND product_id = $2';
    await pool.query(query, [userId, productId]);
  }

  static async clear(userId) {
    const query = 'DELETE FROM wishlist_items WHERE user_id = $1';
    await pool.query(query, [userId]);
  }
}

module.exports = WishlistItem;
