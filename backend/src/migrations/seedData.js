/**
 * Seed Data Script
 * Populates database with dummy data
 */
import { query } from '../config/database.js';
import { v4 as uuidv4 } from 'uuid';

const seedData = async () => {
  try {
    console.log('Starting data seeding...');

    // Seed Services
    const services = [
      {
        id: uuidv4(),
        title: 'Digital Marketing Strategy',
        description: 'Comprehensive digital marketing strategies tailored to your business needs',
        icon: '🎯',
        features: JSON.stringify(['Market Analysis', 'Competitor Research', 'Strategy Development', 'ROI Optimization']),
        price: 2500,
        duration: 'Custom'
      },
      {
        id: uuidv4(),
        title: 'Social Media Management',
        description: 'Professional social media content creation and community management',
        icon: '📱',
        features: JSON.stringify(['Content Creation', 'Community Management', 'Analytics', 'Campaign Management']),
        price: 1500,
        duration: 'Monthly'
      },
      {
        id: uuidv4(),
        title: 'SEO Optimization',
        description: 'Boost your online visibility with advanced SEO techniques',
        icon: '🔍',
        features: JSON.stringify(['Technical SEO', 'Content Optimization', 'Link Building', 'Keyword Research']),
        price: 2000,
        duration: '3 Months'
      },
      {
        id: uuidv4(),
        title: 'Web Design & Development',
        description: 'Custom web design and development services for modern businesses',
        icon: '💻',
        features: JSON.stringify(['Responsive Design', 'Performance Optimization', 'User Experience', 'Mobile First']),
        price: 5000,
        duration: 'Project'
      },
      {
        id: uuidv4(),
        title: 'Content Marketing',
        description: 'Engaging and SEO-optimized content for your target audience',
        icon: '📝',
        features: JSON.stringify(['Blog Posts', 'Video Scripts', 'Email Campaigns', 'Infographics']),
        price: 1800,
        duration: 'Monthly'
      }
    ];

    for (const service of services) {
      await query(
        'INSERT INTO services (id, title, description, icon, features, price, duration) VALUES ($1, $2, $3, $4, $5, $6, $7)',
        [service.id, service.title, service.description, service.icon, service.features, service.price, service.duration]
      );
    }

    console.log('✓ Services seeded');

    // Seed Portfolio
    const portfolio = [
      {
        id: uuidv4(),
        title: 'E-commerce Platform Redesign',
        description: 'Complete redesign and optimization of a leading e-commerce platform resulting in 40% increase in conversions',
        image: 'https://via.placeholder.com/400x300?text=E-commerce+Platform',
        category: 'Web Design',
        technologies: JSON.stringify(['React', 'Node.js', 'PostgreSQL']),
        link: 'https://example.com',
        client: 'TechStore Inc.'
      },
      {
        id: uuidv4(),
        title: 'Social Media Campaign',
        description: 'Award-winning social media campaign for a lifestyle brand targeting millennials',
        image: 'https://via.placeholder.com/400x300?text=Social+Campaign',
        category: 'Social Media',
        technologies: JSON.stringify(['Instagram', 'TikTok', 'Facebook']),
        link: 'https://example.com',
        client: 'Lifestyle Brand Co.'
      },
      {
        id: uuidv4(),
        title: 'SEO Campaign - 300% Traffic Growth',
        description: 'Implemented comprehensive SEO strategy resulting in 300% organic traffic increase',
        image: 'https://via.placeholder.com/400x300?text=SEO+Campaign',
        category: 'SEO',
        technologies: JSON.stringify(['Keyword Research', 'Technical SEO', 'Content']),
        link: 'https://example.com',
        client: 'Digital Marketing Agency'
      },
      {
        id: uuidv4(),
        title: 'Mobile App Marketing',
        description: 'End-to-end marketing campaign for a mobile fitness application',
        image: 'https://via.placeholder.com/400x300?text=Mobile+App',
        category: 'Marketing',
        technologies: JSON.stringify(['App Store', 'Google Play', 'Influencer']),
        link: 'https://example.com',
        client: 'Fitness Tech Startup'
      },
      {
        id: uuidv4(),
        title: 'Brand Repositioning Campaign',
        description: 'Successful brand repositioning campaign for a traditional retail company',
        image: 'https://via.placeholder.com/400x300?text=Brand+Campaign',
        category: 'Branding',
        technologies: JSON.stringify(['Logo Design', 'Messaging', 'Visual Identity']),
        link: 'https://example.com',
        client: 'Retail Corporation'
      }
    ];

    for (const item of portfolio) {
      await query(
        'INSERT INTO portfolio (id, title, description, image, category, technologies, link, client) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
        [item.id, item.title, item.description, item.image, item.category, item.technologies, item.link, item.client]
      );
    }

    console.log('✓ Portfolio items seeded');

    // Seed Testimonials
    const testimonials = [
      {
        id: uuidv4(),
        client_name: 'John Smith',
        client_role: 'CEO',
        client_company: 'Tech Solutions Ltd',
        content: 'Outstanding service and results. Their digital marketing expertise transformed our online presence and increased our revenue by 250%.',
        rating: 5,
        image: 'https://via.placeholder.com/100x100?text=John'
      },
      {
        id: uuidv4(),
        client_name: 'Sarah Johnson',
        client_role: 'Marketing Director',
        client_company: 'Fashion Retail Inc',
        content: 'Professional team with excellent communication. They delivered beyond our expectations and I would highly recommend them.',
        rating: 5,
        image: 'https://via.placeholder.com/100x100?text=Sarah'
      },
      {
        id: uuidv4(),
        client_name: 'Michael Chen',
        client_role: 'Founder',
        client_company: 'StartUp Ventures',
        content: 'Great strategic insights and implementation. They helped us achieve our marketing goals while maintaining our budget constraints.',
        rating: 4,
        image: 'https://via.placeholder.com/100x100?text=Michael'
      },
      {
        id: uuidv4(),
        client_name: 'Emily Roberts',
        client_role: 'Operations Manager',
        client_company: 'E-commerce Solutions',
        content: 'Fantastic results with their SEO campaign. Our organic traffic increased significantly and the quality of leads improved.',
        rating: 5,
        image: 'https://via.placeholder.com/100x100?text=Emily'
      },
      {
        id: uuidv4(),
        client_name: 'David Williams',
        client_role: 'Business Owner',
        client_company: 'Local Business Group',
        content: 'Excellent customer support and regular communication. They took time to understand our business and provided customized solutions.',
        rating: 5,
        image: 'https://via.placeholder.com/100x100?text=David'
      }
    ];

    for (const testimonial of testimonials) {
      await query(
        'INSERT INTO testimonials (id, client_name, client_role, client_company, content, rating, image) VALUES ($1, $2, $3, $4, $5, $6, $7)',
        [testimonial.id, testimonial.client_name, testimonial.client_role, testimonial.client_company, testimonial.content, testimonial.rating, testimonial.image]
      );
    }

    console.log('✓ Testimonials seeded');

    // Seed Blog Posts
    const blogPosts = [
      {
        id: uuidv4(),
        title: 'The Future of Digital Marketing in 2024',
        slug: 'future-of-digital-marketing-2024',
        content: 'Explore the emerging trends and technologies that will shape digital marketing in 2024...',
        excerpt: 'Discover what\'s next in digital marketing and how to prepare your business for the future.',
        author: 'Marketing Team',
        category: 'Digital Marketing',
        tags: JSON.stringify(['Marketing', 'Trends', '2024']),
        featured_image: 'https://via.placeholder.com/600x400?text=Digital+Marketing',
        published: true
      },
      {
        id: uuidv4(),
        title: '10 SEO Tips to Boost Your Rankings',
        slug: 'seo-tips-boost-rankings',
        content: 'Master these 10 essential SEO techniques to improve your search engine rankings...',
        excerpt: 'Practical SEO strategies that actually work for improving your website visibility.',
        author: 'SEO Expert',
        category: 'SEO',
        tags: JSON.stringify(['SEO', 'Tips', 'Optimization']),
        featured_image: 'https://via.placeholder.com/600x400?text=SEO+Tips',
        published: true
      },
      {
        id: uuidv4(),
        title: 'Social Media Marketing Strategies That Work',
        slug: 'social-media-strategies',
        content: 'Proven social media marketing strategies to increase engagement and followers...',
        excerpt: 'Learn effective social media tactics that drive real business results.',
        author: 'Social Expert',
        category: 'Social Media',
        tags: JSON.stringify(['Social Media', 'Marketing', 'Strategy']),
        featured_image: 'https://via.placeholder.com/600x400?text=Social+Media',
        published: true
      },
      {
        id: uuidv4(),
        title: 'Building a Strong Brand Identity',
        slug: 'strong-brand-identity',
        content: 'Comprehensive guide to creating a memorable and distinctive brand identity...',
        excerpt: 'Step-by-step guide to building a brand that resonates with your audience.',
        author: 'Branding Expert',
        category: 'Branding',
        tags: JSON.stringify(['Branding', 'Identity', 'Marketing']),
        featured_image: 'https://via.placeholder.com/600x400?text=Branding',
        published: true
      }
    ];

    for (const post of blogPosts) {
      await query(
        'INSERT INTO blog_posts (id, title, slug, content, excerpt, author, category, tags, featured_image, published) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
        [post.id, post.title, post.slug, post.content, post.excerpt, post.author, post.category, post.tags, post.featured_image, post.published]
      );
    }

    console.log('✓ Blog posts seeded');

    // Seed Settings
    await query(
      'INSERT INTO settings (setting_key, setting_value) VALUES ($1, $2) ON CONFLICT (setting_key) DO NOTHING',
      ['instagramPostUrl', 'https://www.instagram.com/p/CgV6Gv1oH8s/']
    );
    console.log('✓ Settings seeded');

    console.log('✓ All data seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

if (import.meta.url === `file://${process.argv[1]}`) {
  seedData();
}

export default seedData;
