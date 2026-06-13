/**
 * Database Migration Script
 * Creates all necessary tables for the application
 */
import { query } from '../config/database.js';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const migrations = [
  // Services table
  `
    CREATE TABLE IF NOT EXISTS services (
      id UUID PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      icon VARCHAR(255),
      features JSONB,
      price DECIMAL(10, 2),
      duration VARCHAR(50),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_services_created_at ON services(created_at DESC);
  `,
  
  // Portfolio table
  `
    CREATE TABLE IF NOT EXISTS portfolio (
      id UUID PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      image TEXT NOT NULL,
      category VARCHAR(100),
      technologies JSONB,
      link VARCHAR(255),
      client VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_portfolio_category ON portfolio(category);
    CREATE INDEX IF NOT EXISTS idx_portfolio_created_at ON portfolio(created_at DESC);
  `,

  // Settings table
  `
    CREATE TABLE IF NOT EXISTS settings (
      setting_key VARCHAR(100) PRIMARY KEY,
      setting_value TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `,
  
  // Testimonials table
  `
    CREATE TABLE IF NOT EXISTS testimonials (
      id UUID PRIMARY KEY,
      client_name VARCHAR(255) NOT NULL,
      client_role VARCHAR(255),
      client_company VARCHAR(255),
      content TEXT NOT NULL,
      rating INTEGER CHECK (rating >= 1 AND rating <= 5),
      image VARCHAR(255),
      client_social_link VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_testimonials_rating ON testimonials(rating DESC);
    CREATE INDEX IF NOT EXISTS idx_testimonials_created_at ON testimonials(created_at DESC);
  `,
  
  // Blog Posts table
  `
    CREATE TABLE IF NOT EXISTS blog_posts (
      id UUID PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      slug VARCHAR(255) NOT NULL UNIQUE,
      content TEXT NOT NULL,
      excerpt VARCHAR(500),
      author VARCHAR(255),
      category VARCHAR(100),
      tags JSONB,
      featured_image VARCHAR(255),
      published BOOLEAN DEFAULT true,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_blog_slug ON blog_posts(slug);
    CREATE INDEX IF NOT EXISTS idx_blog_category ON blog_posts(category);
    CREATE INDEX IF NOT EXISTS idx_blog_published ON blog_posts(published);
    CREATE INDEX IF NOT EXISTS idx_blog_created_at ON blog_posts(created_at DESC);
  `,
  
  // Contacts table
  `
    CREATE TABLE IF NOT EXISTS contacts (
      id UUID PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      subject VARCHAR(255),
      message TEXT NOT NULL,
      phone VARCHAR(20),
      company VARCHAR(255),
      read BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);
    CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at DESC);
  `,
  
  // Skills table
  `
    CREATE TABLE IF NOT EXISTS skills (
      id UUID PRIMARY KEY,
      category VARCHAR(255) NOT NULL,
      name VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
  `,
  
  // Courses table
  `
    CREATE TABLE IF NOT EXISTS courses (
      id UUID PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      category VARCHAR(100) NOT NULL,
      level VARCHAR(100),
      duration VARCHAR(50),
      gradient VARCHAR(255),
      lessons JSONB,
      resources JSONB,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_courses_category ON courses(category);
  `,
  
  // Live Classes table
  `
    CREATE TABLE IF NOT EXISTS live_classes (
      id UUID PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      meeting_link VARCHAR(500) NOT NULL,
      scheduled_time TIMESTAMPTZ NOT NULL,
      duration VARCHAR(50),
      status VARCHAR(50) DEFAULT 'upcoming',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_live_classes_scheduled_time ON live_classes(scheduled_time DESC);
  `,

  // Project Categories table
  `
    CREATE TABLE IF NOT EXISTS project_categories (
      id UUID PRIMARY KEY,
      name VARCHAR(255) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_project_categories_name ON project_categories(name);
  `,

  // Benefits table
  `
    CREATE TABLE IF NOT EXISTS benefits (
      id UUID PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `,
];

/**
 * Run all migrations
 */
export const runMigrations = async () => {
  try {
    console.log('Starting database migrations...');

    for (const migration of migrations) {
      await query(migration);
      console.log('Migration executed successfully');
    }

    // Ensure portfolio image storage supports base64 uploads
    await query(`
      ALTER TABLE portfolio
      ALTER COLUMN image TYPE TEXT;
    `);
    console.log('Portfolio image column altered to TEXT');

    // Ensure live_classes scheduled_time supports timezone offsets
    await query(`
      ALTER TABLE live_classes
      ALTER COLUMN scheduled_time TYPE TIMESTAMPTZ;
    `);
    console.log('Live classes scheduled_time column altered to TIMESTAMPTZ');

    // Pre-populate default project categories if table is empty
    const catCheck = await query('SELECT COUNT(*) FROM project_categories');
    if (parseInt(catCheck.rows[0].count, 10) === 0) {
      const defaultCategories = ['Web Design', 'Social Media', 'SEO', 'Marketing', 'Branding'];
      for (const cat of defaultCategories) {
        await query(`
          INSERT INTO project_categories (id, name, created_at, updated_at)
          VALUES ($1, $2, NOW(), NOW())
          ON CONFLICT (name) DO NOTHING
        `, [uuidv4(), cat]);
      }
      console.log('Default project categories pre-populated');
    }

    // Pre-populate default benefits if table is empty
    const benefitCheck = await query('SELECT COUNT(*) FROM benefits');
    if (parseInt(benefitCheck.rows[0].count, 10) === 0) {
      const defaultBenefits = [
        {
          title: 'Multi-Skilled Professional',
          description: 'Marketing, development, analytics, design, automation and accounting support — all under one roof.'
        },
        {
          title: 'Creative + Technical Expertise',
          description: 'Modern branding backed by technical execution for measurable business growth.'
        },
        {
          title: 'Complete Digital Solutions',
          description: 'From website builds to automation and analytics, your digital journey is covered end-to-end.'
        },
        {
          title: 'Fast Communication',
          description: 'Responsive support and clear project coordination keep every engagement on track.'
        },
        {
          title: 'Affordable & Scalable Services',
          description: 'Flexible service packages designed to grow with your business needs.'
        }
      ];
      for (const benefit of defaultBenefits) {
        await query(`
          INSERT INTO benefits (id, title, description, created_at, updated_at)
          VALUES ($1, $2, $3, NOW(), NOW())
        `, [uuidv4(), benefit.title, benefit.description]);
      }
      console.log('Default benefits pre-populated');
    }

    // Pre-populate title and subtitle settings for Why Choose Me section
    const titleCheck = await query("SELECT * FROM settings WHERE setting_key = 'whyWorkTitle'");
    if (titleCheck.rows.length === 0) {
      await query(`
        INSERT INTO settings (setting_key, setting_value, created_at, updated_at)
        VALUES ('whyWorkTitle', 'Why Work With <span class="text-gradient">Md Aziz</span>', NOW(), NOW())
      `);
    }
    
    const subtitleCheck = await query("SELECT * FROM settings WHERE setting_key = 'whyWorkSubtitle'");
    if (subtitleCheck.rows.length === 0) {
      await query(`
        INSERT INTO settings (setting_key, setting_value, created_at, updated_at)
        VALUES ('whyWorkSubtitle', 'Choose a partner who combines creative vision, technical skill, and business strategy to turn your ideas into a powerful brand presence.', NOW(), NOW())
      `);
    }

    // Pre-populate default social media profile settings if not set
    const defaultSocials = [
      { key: 'socialInstagram', value: 'https://instagram.com/' },
      { key: 'socialFacebook', value: 'https://facebook.com/' },
      { key: 'socialLinkedIn', value: 'https://linkedin.com/' },
      { key: 'socialTwitter', value: 'https://twitter.com/' },
      { key: 'socialBehance', value: 'https://behance.net/' },
      { key: 'socialGithub', value: 'https://github.com/' }
    ];
    for (const s of defaultSocials) {
      const check = await query("SELECT * FROM settings WHERE setting_key = $1", [s.key]);
      if (check.rows.length === 0) {
        await query(`
          INSERT INTO settings (setting_key, setting_value, created_at, updated_at)
          VALUES ($1, $2, NOW(), NOW())
        `, [s.key, s.value]);
      }
    }

    // Pre-populate default sub-page hero video & banner settings if not set
    const defaultHeros = [
      { key: 'servicesHeroVideo', value: '' },
      { key: 'servicesHeroBanner', value: '' },
      { key: 'portfolioHeroVideo', value: '' },
      { key: 'portfolioHeroBanner', value: '' },
      { key: 'lmsHeroVideo', value: '' },
      { key: 'lmsHeroBanner', value: '' },
      { key: 'blogHeroVideo', value: '' },
      { key: 'blogHeroBanner', value: '' },
      { key: 'contactHeroVideo', value: '' },
      { key: 'contactHeroBanner', value: '' }
    ];
    for (const h of defaultHeros) {
      const check = await query("SELECT * FROM settings WHERE setting_key = $1", [h.key]);
      if (check.rows.length === 0) {
        await query(`
          INSERT INTO settings (setting_key, setting_value, created_at, updated_at)
          VALUES ($1, $2, NOW(), NOW())
        `, [h.key, h.value]);
      }
    }

    console.log('✓ All migrations completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
};

const __filename = fileURLToPath(import.meta.url);

if (process.argv[1] && process.argv[1] === __filename) {
  runMigrations();
}

export default runMigrations;
