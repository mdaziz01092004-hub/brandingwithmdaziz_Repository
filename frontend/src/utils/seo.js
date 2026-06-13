/**
 * SEO Configuration
 * Meta tags and structured data for better search engine visibility
 */

export const seoConfig = {
  siteName: 'Branding With MD Aziz',
  description: 'Premium digital marketing services to elevate your brand online',
  url: 'https://brandingwithmdaziz.com',
  logo: '/logo.png',
  socialMedia: {
    twitter: '@mdaziz',
    linkedin: '/company/md-aziz',
    facebook: '/mdaziz',
  },
};

export const generateMetaTags = (page) => {
  const defaultMeta = {
    title: 'Branding With MD Aziz - Digital Marketing Excellence',
    description: 'Premium digital marketing services to elevate your brand online',
    keywords: 'digital marketing, web design, SEO, social media, branding',
  };

  return { ...defaultMeta, ...page };
};

export const structuredData = {
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'MD Aziz',
    url: seoConfig.url,
    logo: seoConfig.logo,
    description: seoConfig.description,
    sameAs: Object.values(seoConfig.socialMedia),
  },
  service: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Digital Marketing Services',
    provider: {
      '@type': 'Organization',
      name: 'MD Aziz',
    },
    areaServed: 'US',
    availableLanguage: ['en'],
  },
};

export default {
  seoConfig,
  generateMetaTags,
  structuredData,
};
