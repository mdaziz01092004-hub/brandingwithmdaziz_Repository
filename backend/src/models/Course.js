/**
 * Course Model
 * Represents LMS courses with nested lessons and study resources (JSONB)
 */
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/database.js';

export class Course {
  static async create(data) {
    const id = uuidv4();
    const { title, description, category, level, duration, gradient, lessons, resources } = data;

    // Convert arrays/objects to JSON strings for pg driver if they are arrays, or let it handle it
    const lessonsJson = JSON.stringify(lessons || []);
    const resourcesJson = JSON.stringify(resources || []);

    const result = await query(
      `INSERT INTO courses (id, title, description, category, level, duration, gradient, lessons, resources, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW())
       RETURNING *`,
      [id, title, description, category, level || 'All Levels', duration || '', gradient || 'from-primary-500 to-accent-500', lessonsJson, resourcesJson]
    );

    return result.rows[0];
  }

  static async findAll() {
    const result = await query('SELECT * FROM courses ORDER BY created_at DESC');
    return result.rows;
  }

  static async findById(id) {
    const result = await query('SELECT * FROM courses WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async update(id, data) {
    const { title, description, category, level, duration, gradient, lessons, resources } = data;
    
    // Build update parameters dynamically or handle all fields directly
    const lessonsJson = lessons ? JSON.stringify(lessons) : undefined;
    const resourcesJson = resources ? JSON.stringify(resources) : undefined;

    const result = await query(
      `UPDATE courses 
       SET title = COALESCE($2, title),
           description = COALESCE($3, description),
           category = COALESCE($4, category),
           level = COALESCE($5, level),
           duration = COALESCE($6, duration),
           gradient = COALESCE($7, gradient),
           lessons = COALESCE($8, lessons),
           resources = COALESCE($9, resources),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [id, title, description, category, level, duration, gradient, lessonsJson, resourcesJson]
    );

    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM courses WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

export default Course;
