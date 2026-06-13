import { query } from '../config/database.js';

const run = async () => {
  try {
    console.log('Altering testimonials table to add client_social_link column...');
    await query('ALTER TABLE testimonials ADD COLUMN IF NOT EXISTS client_social_link VARCHAR(255);');
    console.log('✓ Testimonials table altered successfully');
    process.exit(0);
  } catch (error) {
    console.error('Failed to alter testimonials table:', error);
    process.exit(1);
  }
};

run();
