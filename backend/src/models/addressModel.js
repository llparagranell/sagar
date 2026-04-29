const pool = require('../config/db');

class Address {
  static async findByUserId(userId) {
    const query = 'SELECT * FROM user_addresses WHERE user_id = $1 ORDER BY created_at DESC';
    const result = await pool.query(query, [userId]);
    return result.rows;
  }

  static async create(userId, data) {
    const { first_name, last_name, address, city, pincode, phone } = data;
    const query = `
      INSERT INTO user_addresses (user_id, first_name, last_name, address, city, pincode, phone)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;
    const result = await pool.query(query, [userId, first_name, last_name, address, city, pincode, phone]);
    return result.rows[0];
  }

  static async delete(userId, addressId) {
    const query = 'DELETE FROM user_addresses WHERE id = $1 AND user_id = $2';
    await pool.query(query, [addressId, userId]);
  }
}

module.exports = Address;
