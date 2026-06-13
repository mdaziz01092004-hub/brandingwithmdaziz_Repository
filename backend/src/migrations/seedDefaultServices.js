/**
 * Seed Default Services Script
 * Populates database with the 9 default capability services
 */
import { query } from '../config/database.js';
import { v4 as uuidv4 } from 'uuid';

const defaultServices = [
  // Pillar 1: Brand Strategy & Design
  {
    title: 'Brand Strategy & Consulting',
    description: 'Market research, competitor analysis, target audience profiling, and brand positioning frameworks.',
    icon: 'strategy',
    features: ['Market Analysis', 'Competitor Research', 'Strategy Development', 'ROI Optimization']
  },
  {
    title: 'UI/UX Experience Design',
    description: 'Wireframing, high-fidelity prototypes, user journey mapping, and interactive interface design.',
    icon: 'uiux',
    features: ['Responsive Design', 'Performance Optimization', 'User Experience', 'Mobile First']
  },
  {
    title: 'Creative Graphic Design',
    description: 'Brand style guides, logos, pitch decks, marketing collateral, and digital asset templates.',
    icon: 'graphic',
    features: ['Social Media Creatives', 'Branding Design', 'Logo Design', 'Posters & Ads']
  },

  // Pillar 2: Digital Growth & Performance
  {
    title: 'Performance & Digital Marketing',
    description: 'Conversion rate optimization (CRO), paid ads management, funnel setup, and social media campaigns.',
    icon: 'marketing',
    features: ['Paid Ads Management', 'Conversion Optimization', 'Funnel Architecture', 'Retargeting Campaigns']
  },
  {
    title: 'SEO Optimization',
    description: 'On-page SEO, technical audits, competitive keyword research, content architecture, and & link acquisition.',
    icon: 'seo',
    features: ['Technical Audit', 'Keyword Strategy', 'On-Page SEO', 'Backlink Acquisition']
  },
  {
    title: 'Content & Video Production',
    description: 'Cinematic video editing, short-form reels/ads, copy writing, and dynamic social media content.',
    icon: 'content',
    features: ['Video Editing', 'Short-form Reels', 'Copywriting', 'Content Calendar']
  },

  // Pillar 3: Workflow & Marketing Automation
  {
    title: 'Business Process Automation',
    description: 'Custom workflow builds via n8n, Make.com, CRM setup, and automated WhatsApp/lead triggers.',
    icon: 'automation',
    features: ['CRM Integrations', 'n8n & Make Workflows', 'Lead Triggers', 'WhatsApp Automation']
  },
  {
    title: 'Data Analytics & Dashboards',
    description: 'Tableau/Looker Studio dashboard creation, SQL analysis, tracking user behaviors, and business ROI reports.',
    icon: 'analytics',
    features: ['Looker Studio / Tableau', 'SQL Data Pipeline', 'User Behavior Tracking', 'ROI Reporting']
  },
  {
    title: 'Web & App Development',
    description: 'High-performance React/Vite websites, custom landing pages, API integrations, and robust CMS backend deployments.',
    icon: 'dev',
    features: ['React & Vite Apps', 'Custom Landing Pages', 'API Development', 'CMS Deployments']
  }
];

const seedDefaultServices = async () => {
  try {
    console.log('Clearing existing services database table...');
    await query('DELETE FROM services');

    console.log('Seeding default services...');
    for (const service of defaultServices) {
      const id = uuidv4();
      await query(
        `INSERT INTO services (id, title, description, icon, features, price, duration, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, NULL, NULL, NOW(), NOW())`,
        [id, service.title, service.description, service.icon, JSON.stringify(service.features)]
      );
      console.log(`✓ Seeded service: ${service.title}`);
    }

    console.log('✓ Seeding complete. All 9 default capability services are now dynamic in your database!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedDefaultServices();
