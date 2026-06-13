/**
 * Database Seeder for Default Courses
 * Seeds the default courses if the courses table is empty
 */
import { v4 as uuidv4 } from 'uuid';
import { query } from '../config/database.js';

const defaultCourses = [
  {
    title: 'Strategic Branding Masterclass',
    description: 'Learn the scientific process behind creating premium brand identities that command high prices, design visual guidelines, and build customer trust.',
    category: 'Strategy',
    level: 'Advanced',
    duration: '4.5 Hours',
    gradient: 'from-amber-600 via-red-600 to-primary-700',
    lessons: [
      { id: '1-1', title: 'Course Overview & Branding Philosophy', duration: '08:14' },
      { id: '1-2', title: 'Defining the Brand Identity & Core Pillars', duration: '15:20' },
      { id: '1-3', title: 'Positioning Strategies & Competitive Differentiation', duration: '22:45' },
      { id: '1-4', title: 'Building the Brand Tone & Communication Voice', duration: '18:30' },
      { id: '1-5', title: 'Designing Brand Visual Guidelines', duration: '24:10' },
      { id: '1-6', title: 'Brand Touchpoints & Customer Experience Design', duration: '31:15' },
      { id: '1-7', title: 'Creating High-Ticket Assets & Case Studies', duration: '14:50' },
      { id: '1-8', title: 'Interactive Client Brand Audits', duration: '19:40' }
    ],
    resources: [
      { name: 'Strategic Branding Framework Checklist (PDF)', size: '2.4 MB', fileData: 'data:application/pdf;base64,JVBERi0xLjQKJcfsj6y...[Mock PDF Data]' },
      { name: 'Brand Positioning Grid Template (XLSX)', size: '1.1 MB', fileData: 'data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,UEsDBBQAAAAIA...[Mock Spreadsheet Data]' },
      { name: 'Sample Brand Guidelines PDF Handbook', size: '5.8 MB', fileData: 'data:application/pdf;base64,JVBERi0xLjQKJcfsj6y...[Mock PDF Data]' }
    ]
  },
  {
    title: 'Performance Marketing Blueprint',
    description: 'Master high-yield customer acquisition strategies using Google Ads, Meta Ads, and advanced conversion tracking to maximize ROI.',
    category: 'Marketing',
    level: 'Intermediate',
    duration: '6.2 Hours',
    gradient: 'from-blue-600 via-indigo-600 to-cyan-500',
    lessons: [
      { id: '2-1', title: 'Introduction to Digital Lead Generation', duration: '10:45' },
      { id: '2-2', title: 'Audience Targeting & Buyer Persona Mapping', duration: '18:15' },
      { id: '2-3', title: 'Google Ads Strategy & Keyword Search Match', duration: '25:30' },
      { id: '2-4', title: 'Meta Ads Architecture & Creative Assets', duration: '28:40' },
      { id: '2-5', title: 'Dynamic Retargeting & Custom Audiences', duration: '20:10' },
      { id: '2-6', title: 'Designing High-Converting Landing Pages', duration: '26:50' },
      { id: '2-7', title: 'Analytics Tracking & UTM Parameters Setup', duration: '14:20' }
    ],
    resources: [
      { name: 'Ad Copywriting & Formula Blueprint (PDF)', size: '1.8 MB', fileData: 'data:application/pdf;base64,JVBERi0xLjQKJcfsj6y...[Mock PDF Data]' },
      { name: 'Performance Budget Calculator (XLSX)', size: '840 KB', fileData: 'data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,UEsDBBQAAAAIA...[Mock Spreadsheet Data]' }
    ]
  },
  {
    title: 'Process Automation & Workflow Systems',
    description: 'How to deploy Make.com, Zapier, and AI agents to automate business lead capturing, CRM updates, email followups, and client reporting.',
    category: 'Automation',
    level: 'Intermediate',
    duration: '5.0 Hours',
    gradient: 'from-purple-600 via-pink-600 to-indigo-600',
    lessons: [
      { id: '3-1', title: 'Automation Fundamentals & API Integrations', duration: '12:30' },
      { id: '3-2', title: 'Setting up Trigger & Action Workflows in Zapier', duration: '22:15' },
      { id: '3-3', title: 'Advanced Make.com Multi-path Router Build', duration: '28:45' },
      { id: '3-4', title: 'Auto-Capturing Leads & AI Email Generation', duration: '24:10' },
      { id: '3-5', title: 'Syncing CRM Databases Dynamically', duration: '19:50' },
      { id: '3-6', title: 'Automating Client Reporting & Performance Slates', duration: '21:05' }
    ],
    resources: [
      { name: 'Zapier Webhook API Connection Blueprint', size: '1.2 MB', fileData: 'data:application/pdf;base64,JVBERi0xLjQKJcfsj6y...[Mock PDF Data]' },
      { name: 'Make.com JSON Scenario Templates (ZIP)', size: '3.6 MB', fileData: 'data:application/zip;base64,UEsDBBQAAAAIA...[Mock Zip Data]' }
    ]
  },
  {
    title: 'UI/UX Experience Design for High-Ticket Brands',
    description: 'Create elegant digital interfaces in Figma with high conversion rates, premium typography systems, responsive layouts, and micro-interactions.',
    category: 'Design',
    level: 'All Levels',
    duration: '3.5 Hours',
    gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    lessons: [
      { id: '4-1', title: 'Designing for the Premium Audience', duration: '11:20' },
      { id: '4-2', title: 'Typography Systems & Scale Hierarchy', duration: '16:40' },
      { id: '4-3', title: 'Grid Layouts & Responsive Containers', duration: '20:15' },
      { id: '4-4', title: 'Micro-interactions & Smooth CSS Animations', duration: '24:35' },
      { id: '4-5', title: 'Interactive Prototyping & Client Reviews', duration: '18:50' },
      { id: '4-6', title: 'Transitioning Figma Designs to Production Code', duration: '22:10' }
    ],
    resources: [
      { name: 'Grid Layouts & Spacing Cheatsheet (PDF)', size: '920 KB', fileData: 'data:application/pdf;base64,JVBERi0xLjQKJcfsj6y...[Mock PDF Data]' }
    ]
  }
];

export const seedDefaultCourses = async () => {
  try {
    console.log('Starting default courses seeding...');
    
    // Check if courses already exist
    const countResult = await query('SELECT COUNT(*) FROM courses');
    const count = parseInt(countResult.rows[0].count, 10);
    
    if (count > 0) {
      console.log(`✓ Database already has ${count} courses. Seeding skipped.`);
      return;
    }

    for (const course of defaultCourses) {
      const id = uuidv4();
      await query(
        `INSERT INTO courses (id, title, description, category, level, duration, gradient, lessons, resources, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW())`,
        [
          id,
          course.title,
          course.description,
          course.category,
          course.level,
          course.duration,
          course.gradient,
          JSON.stringify(course.lessons),
          JSON.stringify(course.resources)
        ]
      );
      console.log(`Seeded course: "${course.title}"`);
    }

    console.log('✓ Seeding default courses completed successfully');
  } catch (error) {
    console.error('Seeding default courses failed:', error);
  }
};

// Auto-run if run directly
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
if (process.argv[1] && process.argv[1] === __filename) {
  seedDefaultCourses().then(() => process.exit(0));
}

export default seedDefaultCourses;
