/**
 * Seed Default Skills Script
 * Populates database with the default skill sets
 */
import { query } from '../config/database.js';
import { v4 as uuidv4 } from 'uuid';

const defaultSkillGroups = [
  { category: 'Marketing & Branding', items: ['Digital Marketing', 'SEO', 'Brand Strategy', 'Social Media'] },
  { category: 'Development', items: ['HTML', 'CSS', 'JavaScript', 'WordPress'] },
  { category: 'Analytics', items: ['SQL', 'Python', 'Tableau', 'Excel'] },
  { category: 'Creative', items: ['Photoshop', 'Illustrator', 'Premiere Pro', 'Figma'] },
  { category: 'Automation', items: ['Make', 'Gallabox', 'n8n'] },
];

const seedDefaultSkills = async () => {
  try {
    console.log('Clearing existing skills database table...');
    await query('DELETE FROM skills');

    console.log('Seeding default skills...');
    for (const group of defaultSkillGroups) {
      for (const skillName of group.items) {
        const id = uuidv4();
        await query(
          `INSERT INTO skills (id, category, name, created_at, updated_at)
           VALUES ($1, $2, $3, NOW(), NOW())`,
          [id, group.category, skillName]
        );
        console.log(`✓ Seeded skill: [${group.category}] ${skillName}`);
      }
    }

    console.log('✓ Seeding complete. All default skills are now dynamic in your database!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedDefaultSkills();
