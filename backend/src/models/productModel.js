const pool = require('../config/db');

class Product {
  static async findAll() {
    const query = 'SELECT * FROM products ORDER BY created_at DESC';
    const result = await pool.query(query);
    return result.rows;
  }

  static async findById(id) {
    const query = 'SELECT * FROM products WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async create(name, price, category, image, description) {
    // Auto-generate string ID
    const id = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
    const query = `
      INSERT INTO products (id, name, price, category, image, description)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const values = [id, name, price, category, image, description];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async update(id, data) {
    const { name, price, category, image, description } = data;
    const query = `
      UPDATE products 
      SET name = $1, price = $2, category = $3, image = $4, description = $5
      WHERE id = $6 RETURNING *
    `;
    const result = await pool.query(query, [name, price, category, image, description, id]);
    return result.rows[0];
  }

  static async delete(id) {
    await pool.query('DELETE FROM products WHERE id = $1', [id]);
  }
}

module.exports = Product;