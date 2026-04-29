const pool = require('../config/db');

class Category {
  static async findAll() {
    const query = 'SELECT * FROM categories ORDER BY created_at DESC';
    const result = await pool.query(query);
    return result.rows;
  }

  static async create(name, description) {
    const query = 'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *';
    const result = await pool.query(query, [name, description]);
    return result.rows[0];
  }

  static async update(id, name, description) {
    const query = 'UPDATE categories SET name = $1, description = $2 WHERE id = $3 RETURNING *';
    const result = await pool.query(query, [name, description, id]);
    return result.rows[0];
  }

  static async delete(id) {
    const query = 'DELETE FROM categories WHERE id = $1';
    await pool.query(query, [id]);
  }
}

module.exports = Category;
