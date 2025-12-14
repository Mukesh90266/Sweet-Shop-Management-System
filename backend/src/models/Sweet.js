const { pool } = require('../database/connection');

class SweetModel {
  static async create(sweetData) {
    const { name, category, price, quantity, description, image_url } = sweetData;
    
    const query = `
      INSERT INTO sweets (name, category, price, quantity, description, image_url)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    
    const result = await pool.query(query, [name, category, price, quantity, description, image_url]);
    return result.rows[0];
  }

  static async findAll() {
    const query = 'SELECT * FROM sweets ORDER BY created_at DESC';
    const result = await pool.query(query);
    return result.rows;
  }

  static async findById(id) {
    const query = 'SELECT * FROM sweets WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async update(id, updateData) {
    const fields = Object.keys(updateData).filter(key => updateData[key] !== undefined);
    
    if (fields.length === 0) {
      return this.findById(id);
    }

    const setClause = fields.map((field, index) => `${field} = $${index + 2}`).join(', ');
    const values = [id, ...fields.map(field => updateData[field])];

    const query = `
      UPDATE sweets 
      SET ${setClause}, updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;

    const result = await pool.query(query, values);
    return result.rows[0] || null;
  }

  static async delete(id) {
    const query = 'DELETE FROM sweets WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rowCount > 0;
  }

  static async search(params) {
    let query = 'SELECT * FROM sweets WHERE 1=1';
    const values = [];
    let paramIndex = 1;

    if (params.name) {
      query += ` AND name ILIKE $${paramIndex}`;
      values.push(`%${params.name}%`);
      paramIndex++;
    }

    if (params.category) {
      query += ` AND category = $${paramIndex}`;
      values.push(params.category);
      paramIndex++;
    }

    if (params.minPrice !== undefined) {
      query += ` AND price >= $${paramIndex}`;
      values.push(params.minPrice);
      paramIndex++;
    }

    if (params.maxPrice !== undefined) {
      query += ` AND price <= $${paramIndex}`;
      values.push(params.maxPrice);
      paramIndex++;
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, values);
    return result.rows;
  }

  static async updateQuantity(id, newQuantity) {
    const query = `
      UPDATE sweets 
      SET quantity = $2, updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;

    const result = await pool.query(query, [id, newQuantity]);
    return result.rows[0] || null;
  }
}

module.exports = { SweetModel };