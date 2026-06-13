import { query } from '../config/database.js';

/**
 * Settings Model
 * Stores key/value pairs for site configuration
 */
export class Setting {
  static async findByKey(key) {
    const result = await query('SELECT * FROM settings WHERE setting_key = $1', [key]);
    return result.rows[0];
  }

  static async upsert(key, value) {
    const existing = await this.findByKey(key);
    if (existing) {
      const result = await query(
        `UPDATE settings
         SET setting_value = $2,
             updated_at = NOW()
         WHERE setting_key = $1
         RETURNING *`,
        [key, value]
      );
      return result.rows[0];
    }

    const result = await query(
      `INSERT INTO settings (setting_key, setting_value, created_at, updated_at)
       VALUES ($1, $2, NOW(), NOW())
       RETURNING *`,
      [key, value]
    );
    return result.rows[0];
  }
}

export default Setting;
