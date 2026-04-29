const pool = require('../config/db');

class Order {
  static async findByUserId(userId) {
    const query = `
      SELECT
        o.id,
        o.total,
        o.status,
        o.created_at,
        json_agg(
          json_build_object(
            'productId', oi.product_id,
            'name', oi.name,
            'category', oi.category,
            'image', oi.image,
            'quantity', oi.quantity,
            'price', oi.price
          ) ORDER BY oi.id
        ) AS items
      FROM orders o
      JOIN order_items oi ON oi.order_id = o.id
      WHERE o.user_id = $1
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `;
    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  static async findAll() {
    const query = `
      SELECT
        o.id,
        o.total,
        o.status,
        o.created_at,
        u.name as user_name,
        u.email as user_email,
        json_agg(
          json_build_object(
            'productId', oi.product_id,
            'name', oi.name,
            'quantity', oi.quantity,
            'price', oi.price
          ) ORDER BY oi.id
        ) AS items
      FROM orders o
      JOIN order_items oi ON oi.order_id = o.id
      JOIN users u ON o.user_id = u.id
      GROUP BY o.id, u.id
      ORDER BY o.created_at DESC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  static async createFromCart(userId) {
    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      const cartQuery = `
        SELECT
          ci.product_id,
          ci.quantity,
          p.name,
          p.price,
          p.category,
          p.image
        FROM cart_items ci
        JOIN products p ON p.id = ci.product_id
        WHERE ci.user_id = $1
      `;
      const cartResult = await client.query(cartQuery, [userId]);
      const cartItems = cartResult.rows;

      if (cartItems.length === 0) {
        throw new Error('Cart is empty');
      }

      const total = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

      const orderResult = await client.query(
        'INSERT INTO orders (user_id, total, status) VALUES ($1, $2, $3) RETURNING *',
        [userId, total, 'Pending'],
      );
      const order = orderResult.rows[0];

      const insertPromises = cartItems.map((item) => {
        return client.query(
          `INSERT INTO order_items (order_id, product_id, quantity, price, name, category, image)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [order.id, item.product_id, item.quantity, item.price, item.name, item.category, item.image],
        );
      });

      await Promise.all(insertPromises);
      await client.query('DELETE FROM cart_items WHERE user_id = $1', [userId]);
      await client.query('COMMIT');

      return {
        id: order.id,
        userId: order.user_id,
        total: order.total,
        status: order.status,
        created_at: order.created_at,
        items: cartItems.map((item) => ({
          productId: item.product_id,
          name: item.name,
          category: item.category,
          image: item.image,
          quantity: item.quantity,
          price: item.price,
        })),
      };
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}

module.exports = Order;
