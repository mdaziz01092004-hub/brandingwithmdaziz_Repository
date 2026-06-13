import BlogPost from '../models/BlogPost.js';

const run = async () => {
  try {
    const demoPost = {
      title: 'How to Build a High-Converting Brand Identity in 2026',
      slug: 'high-converting-brand-identity-2026',
      content: `
<h2>The Shift in Branding for 2026</h2>
<p>Branding is no longer just about pretty logos and catchy color schemes. In 2026, building a high-converting brand requires a deep alignment of design system aesthetics, interactive layouts, automation workflows, and personalized storytelling.</p>

<h3>Key Pillars of Modern Branding</h3>
<ul>
  <li><strong>Emotional Connection:</strong> Your audience must feel a direct connection within the first 3 seconds of visiting your portal.</li>
  <li><strong>Optimized Performance:</strong> A slow website ruins a premium brand. Sites must load in under 1.5 seconds.</li>
  <li><strong>Brand Consistency:</strong> Cohesion across Instagram, LinkedIn, and your main web portal establishes trust.</li>
</ul>

<p>By implementing custom video overlays, clean SVG indicators, and responsive grids, you can elevate your business perception and automate growth seamlessly.</p>
      `,
      excerpt: 'Discover the essential pillars to align your branding strategy, web UI design, and workflow automations to scale your brand in 2026.',
      author: 'Md Aziz',
      category: 'Branding & Strategy',
      tags: ['Branding', 'Strategy', 'UI/UX', 'Marketing'],
      featured_image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      published: true
    };

    console.log('Inserting demo blog post...');
    const result = await BlogPost.create(demoPost);
    console.log('✓ Demo blog post created successfully:', result.title);
    process.exit(0);
  } catch (err) {
    console.error('Error creating demo blog post:', err);
    process.exit(1);
  }
};

run();
