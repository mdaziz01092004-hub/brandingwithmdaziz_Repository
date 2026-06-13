/**
 * Contact Model
 * Represents contact form submissions
 */
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/database.js';

export class Contact {
  static async create(data) {
    const id = uuidv4();
    const { name, email, subject, message, phone, company } = data;

    const result = await query(
      `INSERT INTO contacts (id, name, email, subject, message, phone, company, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
       RETURNING *`,
      [id, name, email, subject, message, phone || null, company || null]
    );

    return result.rows[0];
  }

  static async findAll() {
    const result = await query('SELECT * FROM contacts ORDER BY created_at DESC');
    return result.rows;
  }

  static async findById(id) {
    const result = await query('SELECT * FROM contacts WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async markAsRead(id) {
    const result = await query(
      'UPDATE contacts SET read = true, updated_at = NOW() WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM contacts WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

export default Contact;
