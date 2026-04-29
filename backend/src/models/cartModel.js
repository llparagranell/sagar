const pool = require('../config/db');

class CartItem {
  static async findByUserId(userId) {
    const query = `
      SELECT
        ci.product_id,
        ci.quantity,
        p.name,
        p.price,
        p.category,
        p.image,
        p.description
      FROM cart_items ci
      JOIN products p ON p.id = ci.product_id
      WHERE ci.user_id = $1
      ORDER BY ci.created_at DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  static async upsertItem(userId, productId, quantity) {
    if (quantity <= 0) {
      await this.removeItem(userId, productId);
      return;
    }

    const query = `
      INSERT INTO cart_items (user_id, product_id, quantity)
      VALUES ($1, $2, $3)
      ON CONFLICT (user_id, product_id)
      DO UPDATE SET quantity = EXCLUDED.quantity, updated_at = NOW()
    `;

    await pool.query(query, [userId, productId, quantity]);
  }

  static async removeItem(userId, productId) {
    const query = 'DELETE FROM cart_items WHERE user_id = $1 AND product_id = $2';
    await pool.query(query, [userId, productId]);
  }

  static async clearCart(userId) {
    const query = 'DELETE FROM cart_items WHERE user_id = $1';
    await pool.query(query, [userId]);
  }
}

module.exports = CartItem;
