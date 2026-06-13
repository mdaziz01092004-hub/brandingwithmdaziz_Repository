/**
 * LiveClass Model
 * Represents dynamic live classes/workshops in the database
 */
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/database.js';

export class LiveClass {
  static async create(data) {
    const id = uuidv4();
    const { title, description, meeting_link, scheduled_time, duration, status } = data;

    const result = await query(
      `INSERT INTO live_classes (id, title, description, meeting_link, scheduled_time, duration, status, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
       RETURNING *`,
      [id, title, description || '', meeting_link, scheduled_time, duration || '', status || 'upcoming']
    );

    return result.rows[0];
  }

  static async findAll() {
    const result = await query('SELECT * FROM live_classes ORDER BY scheduled_time ASC');
    return result.rows;
  }

  static async findById(id) {
    const result = await query('SELECT * FROM live_classes WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async update(id, data) {
    const { title, description, meeting_link, scheduled_time, duration, status } = data;

    const result = await query(
      `UPDATE live_classes 
       SET title = COALESCE($2, title),
           description = COALESCE($3, description),
           meeting_link = COALESCE($4, meeting_link),
           scheduled_time = COALESCE($5, scheduled_time),
           duration = COALESCE($6, duration),
           status = COALESCE($7, status),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [id, title, description, meeting_link, scheduled_time, duration, status]
    );

    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM live_classes WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

export default LiveClass;
