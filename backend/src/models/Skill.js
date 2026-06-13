/**
 * Skill Model
 * Represents professional skills of the business/agency
 */
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/database.js';

export class Skill {
  static async create(data) {
    const id = uuidv4();
    const { category, name } = data;

    const result = await query(
      `INSERT INTO skills (id, category, name, created_at, updated_at)
       VALUES ($1, $2, $3, NOW(), NOW())
       RETURNING *`,
      [id, category, name]
    );

    return result.rows[0];
  }

  static async findAll() {
    const result = await query('SELECT * FROM skills ORDER BY category ASC, name ASC');
    return result.rows;
  }

  static async findById(id) {
    const result = await query('SELECT * FROM skills WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async update(id, data) {
    const { category, name } = data;
    const result = await query(
      `UPDATE skills 
       SET category = COALESCE($2, category),
           name = COALESCE($3, name),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [id, category, name]
    );

    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM skills WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

export default Skill;
