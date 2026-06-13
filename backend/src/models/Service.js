/**
 * Service Model
 * Represents marketing services offered
 */
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/database.js';

export class Service {
  static async create(data) {
    const id = uuidv4();
    const { title, description, icon, features, price, duration } = data;

    const result = await query(
      `INSERT INTO services (id, title, description, icon, features, price, duration, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
       RETURNING *`,
      [id, title, description, icon, JSON.stringify(features), price, duration]
    );

    return result.rows[0];
  }

  static async findAll() {
    const result = await query('SELECT * FROM services ORDER BY created_at DESC');
    return result.rows;
  }

  static async findById(id) {
    const result = await query('SELECT * FROM services WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async update(id, data) {
    const { title, description, icon, features, price, duration } = data;
    const result = await query(
      `UPDATE services 
       SET title = COALESCE($2, title),
           description = COALESCE($3, description),
           icon = COALESCE($4, icon),
           features = COALESCE($5, features),
           price = COALESCE($6, price),
           duration = COALESCE($7, duration),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [id, title, description, icon, features ? JSON.stringify(features) : null, price, duration]
    );

    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM services WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

export default Service;
