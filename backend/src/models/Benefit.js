/**
 * Benefit Model
 * Represents "Why Work With" benefit cards
 */
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/database.js';

export class Benefit {
  static async create(data) {
    const id = uuidv4();
    const { title, description } = data;

    const result = await query(
      `INSERT INTO benefits (id, title, description, created_at, updated_at)
       VALUES ($1, $2, $3, NOW(), NOW())
       RETURNING *`,
      [id, title, description]
    );

    return result.rows[0];
  }

  static async findAll() {
    const result = await query('SELECT * FROM benefits ORDER BY created_at ASC');
    return result.rows;
  }

  static async findById(id) {
    const result = await query('SELECT * FROM benefits WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async update(id, data) {
    const { title, description } = data;
    const result = await query(
      `UPDATE benefits 
       SET title = COALESCE($2, title),
           description = COALESCE($3, description),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [id, title, description]
    );

    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM benefits WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

export default Benefit;
