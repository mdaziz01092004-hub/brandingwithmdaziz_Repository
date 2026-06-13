/**
 * Testimonial Model
 * Represents client testimonials and reviews
 */
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/database.js';

export class Testimonial {
  static async create(data) {
    const id = uuidv4();
    const { clientName, clientRole, clientCompany, content, rating, image, clientSocialLink } = data;

    const result = await query(
      `INSERT INTO testimonials (id, client_name, client_role, client_company, content, rating, image, client_social_link, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
       RETURNING *`,
      [id, clientName, clientRole, clientCompany, content, rating, image, clientSocialLink || null]
    );

    return result.rows[0];
  }

  static async findAll() {
    const result = await query('SELECT * FROM testimonials ORDER BY created_at DESC');
    return result.rows;
  }

  static async findById(id) {
    const result = await query('SELECT * FROM testimonials WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async update(id, data) {
    const { clientName, clientRole, clientCompany, content, rating, image, clientSocialLink } = data;
    const result = await query(
      `UPDATE testimonials 
       SET client_name = COALESCE($2, client_name),
           client_role = COALESCE($3, client_role),
           client_company = COALESCE($4, client_company),
           content = COALESCE($5, content),
           rating = COALESCE($6, rating),
           image = COALESCE($7, image),
           client_social_link = COALESCE($8, client_social_link),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [id, clientName, clientRole, clientCompany, content, rating, image, clientSocialLink || null]
    );

    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM testimonials WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

export default Testimonial;
