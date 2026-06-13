/**
 * ProjectCategory Model
 * Represents dynamic portfolio categories
 */
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/database.js';

export class ProjectCategory {
  static async create(data) {
    const id = uuidv4();
    const { name } = data;

    const result = await query(
      `INSERT INTO project_categories (id, name, created_at, updated_at)
       VALUES ($1, $2, NOW(), NOW())
       RETURNING *`,
      [id, name]
    );

    return result.rows[0];
  }

  static async findAll() {
    const result = await query('SELECT * FROM project_categories ORDER BY name ASC');
    return result.rows;
  }

  static async findById(id) {
    const result = await query('SELECT * FROM project_categories WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async update(id, data) {
    const { name } = data;
    const result = await query(
      `UPDATE project_categories 
       SET name = COALESCE($2, name),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [id, name]
    );

    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM project_categories WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

export default ProjectCategory;
