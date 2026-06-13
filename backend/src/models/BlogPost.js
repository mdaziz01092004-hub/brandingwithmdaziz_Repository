/**
 * Blog Post Model
 * Represents blog articles
 */
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/database.js';

export class BlogPost {
  static async create(data) {
    const id = uuidv4();
    const { title, slug, content, excerpt, author, category, tags, featured_image, published } = data;

    const result = await query(
      `INSERT INTO blog_posts (id, title, slug, content, excerpt, author, category, tags, featured_image, published, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), NOW())
       RETURNING *`,
      [id, title, slug, content, excerpt, author, category, JSON.stringify(tags), featured_image, published !== false]
    );

    return result.rows[0];
  }

  static async findAll(published = true) {
    const result = await query(
      'SELECT * FROM blog_posts WHERE published = $1 ORDER BY created_at DESC',
      [published]
    );
    return result.rows;
  }

  static async findBySlug(slug) {
    const result = await query('SELECT * FROM blog_posts WHERE slug = $1', [slug]);
    return result.rows[0];
  }

  static async findById(id) {
    const result = await query('SELECT * FROM blog_posts WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async update(id, data) {
    const { title, slug, content, excerpt, author, category, tags, featured_image, published } = data;
    const result = await query(
      `UPDATE blog_posts 
       SET title = COALESCE($2, title),
           slug = COALESCE($3, slug),
           content = COALESCE($4, content),
           excerpt = COALESCE($5, excerpt),
           author = COALESCE($6, author),
           category = COALESCE($7, category),
           tags = COALESCE($8, tags),
           featured_image = COALESCE($9, featured_image),
           published = COALESCE($10, published),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [id, title, slug, content, excerpt, author, category, tags ? JSON.stringify(tags) : null, featured_image, published]
    );

    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM blog_posts WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

export default BlogPost;
