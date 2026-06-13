/**
 * Portfolio Model
 * Represents completed projects
 */
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/database.js';

export class Portfolio {
  static async create(data) {
    const id = uuidv4();
    const { title, description, image, category, technologies, link, client } = data;

    const result = await query(
      `INSERT INTO portfolio (id, title, description, image, category, technologies, link, client, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
       RETURNING *`,
      [
        id,
        title,
        description,
        image,
        category || null,
        technologies ? JSON.stringify(technologies) : null,
        link || null,
        client || null,
      ]
    );

    return result.rows[0];
  }

  static async findAll(category = null) {
    let sql = 'SELECT * FROM portfolio';
    const params = [];

    if (category) {
      sql += ' WHERE category = $1';
      params.push(category);
    }

    sql += ' ORDER BY created_at DESC';

    const result = await query(sql, params);
    return result.rows;
  }

  static async findById(id) {
    const result = await query('SELECT * FROM portfolio WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async update(id, data) {
    const { title, description, image, category, technologies, link, client } = data;
    const result = await query(
      `UPDATE portfolio 
       SET title = COALESCE($2, title),
           description = COALESCE($3, description),
           image = COALESCE($4, image),
           category = COALESCE($5, category),
           technologies = COALESCE($6, technologies),
           link = COALESCE($7, link),
           client = COALESCE($8, client),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [
        id,
        title,
        description,
        image,
        category || null,
        technologies ? JSON.stringify(technologies) : null,
        link || null,
        client || null,
      ]
    );

    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM portfolio WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

export default Portfolio;
