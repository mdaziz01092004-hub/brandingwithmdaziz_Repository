import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useInViewAnimation } from '../hooks/useAnimation';
import { containerVariants, itemVariants, fadeInUpVariants } from '../utils/animations';
import { useServicesStore, useUIStore } from '../context/store';
import { getYouTubeEmbedUrl } from '../utils/helpers';

// Same vector icons helper
const getServiceIcon = (iconName) => {
  const size = "w-12 h-12 text-primary-500 mb-6";
  switch (iconName) {
    case 'strategy':
      return (
        <svg className={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      );
    case 'uiux':
      return (
        <svg className={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      );
    case 'graphic':
      return (
        <svg className={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      );
    case 'marketing':
      return (
        <svg className={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      );
    case 'seo':
      return (
        <svg className={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      );
    case 'content':
      return (
        <svg className={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      );
    case 'automation':
      return (
        <svg className={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      );
    case 'analytics':
      return (
        <svg className={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 00-2-2zm6 0v-8a2 2 0 012-2h2a2 2 0 012 2v8a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      );
    case 'dev':
      return (
        <svg className={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );
    default:
      return (
        <svg className={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
  }
};

const defaultPillars = [
  {
    title: "Brand Strategy & Design",
    subtitle: "Positioning and identity assets that define your market presence",
    services: [
      { id: 'strategy', title: 'Brand Strategy & Consulting', description: 'Market research, competitor analysis, target audience profiling, and brand positioning frameworks.', icon: 'strategy', features: ['Market Analysis', 'Competitor Research', 'Strategy Development', 'ROI Optimization'] },
      { id: 'uiux', title: 'UI/UX Experience Design', description: 'Wireframing, high-fidelity prototypes, user journey mapping, and interactive interface design.', icon: 'uiux', features: ['Responsive Design', 'Performance Optimization', 'User Experience', 'Mobile First'] },
      { id: 'graphic', title: 'Creative Graphic Design', description: 'Brand style guides, logos, pitch decks, marketing collateral, and digital asset templates.', icon: 'graphic', features: ['Social Media Creatives', 'Branding Design', 'Logo Design', 'Posters & Ads'] }
    ]
  },
  {
    title: "Digital Growth & Performance",
    subtitle: "Acquiring clients and maximizing retention through digital channels",
    services: [
      { id: 'marketing', title: 'Performance & Digital Marketing', description: 'Conversion rate optimization (CRO), paid ads management, funnel setup, and social media campaigns.', icon: 'marketing', features: ['Lead Generation', 'Funnel Optimization', 'Ad Management', 'Growth Frameworks'] },
      { id: 'seo', title: 'SEO Optimization', description: 'On-page SEO, technical audits, competitive keyword research, content architecture, and link acquisition.', icon: 'seo', features: ['Technical SEO', 'Content Optimization', 'Link Building', 'Keyword Research'] },
      { id: 'content', title: 'Content & Video Production', description: 'Cinematic video editing, short-form reels/ads, copy writing, and dynamic social media content.', icon: 'content', features: ['Reels & TikToks', 'YouTube Editing', 'Cinematic Sound Design', 'Ad Creatives'] }
    ]
  },
  {
    title: "Workflow & Marketing Automation",
    subtitle: "Streamlining operations and analytics to scale with efficiency",
    services: [
      { id: 'automation', title: 'Business Process Automation', description: 'Custom workflow builds via n8n, Make.com, CRM setup, and automated WhatsApp/lead triggers.', icon: 'automation', features: ['Workflow Automation', 'CRM Integration', 'WhatsApp Automation', 'Lead Nurturing'] },
      { id: 'analytics', title: 'Data Analytics & Dashboards', description: 'Tableau/Looker Studio dashboard creation, SQL analysis, tracking user behaviors, and business ROI reports.', icon: 'analytics', features: ['Data Visualization', 'Dashboard Creation', 'Business Analytics', 'SQL & Python Analysis'] },
      { id: 'dev', title: 'Web & App Development', description: 'High-performance React/Vite websites, custom landing pages, API integrations, and robust CMS backend deployments.', icon: 'dev', features: ['React/NextJS', 'Vite/NodeJS', 'Database Architecture', 'Serverless APIs'] }
    ]
  }
];

const categorizeServices = (dbServices) => {
  if (!dbServices || dbServices.length === 0) return defaultPillars;
  
  const pillars = [
    { title: "Brand Strategy & Design", subtitle: "Positioning and identity assets that define your market presence", services: [] },
    { title: "Digital Growth & Performance", subtitle: "Acquiring clients and maximizing retention through digital channels", services: [] },
    { title: "Workflow & Marketing Automation", subtitle: "Streamlining operations and analytics to scale with efficiency", services: [] }
  ];

  dbServices.forEach((s) => {
    let iconName = 'strategy';
    const t = s.title.toLowerCase();
    
    if (t.includes('strategy') || t.includes('consulting')) iconName = 'strategy';
    else if (t.includes('ui') || t.includes('ux') || t.includes('interface')) iconName = 'uiux';
    else if (t.includes('graphic') || t.includes('design') || t.includes('logo')) iconName = 'graphic';
    else if (t.includes('marketing') || t.includes('social') || t.includes('ads')) iconName = 'marketing';
    else if (t.includes('seo') || t.includes('search')) iconName = 'seo';
    else if (t.includes('video') || t.includes('content') || t.includes('editing')) iconName = 'content';
    else if (t.includes('automation') || t.includes('workflow')) iconName = 'automation';
    else if (t.includes('analytic') || t.includes('data') || t.includes('sql') || t.includes('dashboard')) iconName = 'analytics';
    else if (t.includes('dev') || t.includes('web') || t.includes('code') || t.includes('program')) iconName = 'dev';

    let featuresArray = [];
    if (s.features) {
      featuresArray = typeof s.features === 'string' ? JSON.parse(s.features) : s.features;
    }

    const serviceObj = {
      id: s.id,
      title: s.title,
      description: s.description,
      icon: iconName,
      price: s.price,
      features: featuresArray
    };

    if (t.includes('accounting') || t.includes('tally') || t.includes('gst') || t.includes('tax')) {
      return; // Skip accounting
    }

    if (iconName === 'strategy' || iconName === 'uiux' || iconName === 'graphic') {
      pillars[0].services.push(serviceObj);
    } else if (iconName === 'marketing' || iconName === 'seo' || iconName === 'content') {
      pillars[1].services.push(serviceObj);
    } else {
      pillars[2].services.push(serviceObj);
    }
  });

  for (let i = 0; i < 3; i++) {
    if (pillars[i].services.length === 0) {
      pillars[i].services = defaultPillars[i].services;
    }
  }

  return pillars;
};

const Services = () => {
  const { ref, inView } = useInViewAnimation();
  const { services, fetchServices } = useServicesStore();
  const { servicesHeroVideo, servicesHeroBanner, logoImage, fetchLogoSettings } = useUIStore();

  useEffect(() => {
    fetchServices();
    fetchLogoSettings();
  }, []);

  const displayPillars = categorizeServices(services);

  return (
    <>
      <Helmet>
        <title>Services | MD Aziz</title>
        <meta name="description" content="Explore our premium branding, digital growth marketing, and workflow automation services." />
      </Helmet>

      {/* Header */}
      <section ref={ref} className="pt-40 pb-20 bg-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-3xl mx-auto"
          >
            {/* Page Hero Video/Banner Panel */}
            {(servicesHeroVideo || servicesHeroBanner) && (
              <motion.div
                variants={itemVariants}
                className="iframe-video-container relative h-48 md:h-80 rounded-3xl overflow-hidden shadow-2xl border border-primary-500/20 mb-8 bg-gradient-to-br from-red-950/20 via-black/80 to-black"
              >
                {servicesHeroBanner && (
                  <img
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    src={servicesHeroBanner}
                    alt="Services Hero Banner Placeholder"
                  />
                )}
                {servicesHeroVideo && (
                  getYouTubeEmbedUrl(servicesHeroVideo) ? (
                    <iframe
                      key={servicesHeroVideo}
                      src={getYouTubeEmbedUrl(servicesHeroVideo)}
                      title="Services Hero background video"
                      className="pointer-events-none"
                      frameBorder="0"
                      allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      key={servicesHeroVideo}
                      className="absolute inset-0 w-full h-full object-cover z-10"
                      src={servicesHeroVideo}
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  )
                )}
                <div className="absolute inset-0 bg-black/40 z-20" />
              </motion.div>
            )}

            <motion.h1 variants={itemVariants} className="section-title">
              Strategic <span className="text-gradient">Services</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="section-subtitle mx-auto">
              Engineered branding and marketing execution designed to establish authority and accelerate growth.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services list grouped by Pillar */}
      <section className="py-20 bg-transparent border-t border-primary-500/10">
        <div className="container mx-auto px-4">
          <div className="space-y-32">
            {displayPillars.map((pillar, pillarIdx) => (
              <div key={pillar.title} className="space-y-16">
                {/* Pillar Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="max-w-3xl">
                    <span className="text-xs uppercase tracking-[0.25em] text-primary-500 font-semibold">Pillar 0{pillarIdx + 1}</span>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2 text-accent-500">{pillar.title}</h2>
                    <p className="text-accent-600 mt-2 text-base md:text-lg">{pillar.subtitle}</p>
                  </div>
                  {pillarIdx === 0 && logoImage && (
                    <div className="flex-shrink-0 mt-6 lg:mt-0 lg:ml-8 flex justify-center">
                      <img 
                        src={logoImage} 
                        alt="Logo" 
                        className="w-[500px] h-[500px] max-w-full max-h-[500px] object-contain"
                        style={{ filter: 'drop-shadow(0px 20px 40px rgba(239, 68, 68, 0.4))' }}
                      />
                    </div>
                  )}
                </div>

                {/* Services Grid within Pillar */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {pillar.services.map((service, index) => (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="card flex flex-col p-8 transition-all duration-300"
                    >
                      {getServiceIcon(service.icon)}

                      <h3 className="text-2xl font-bold mb-4 text-accent-500">{service.title}</h3>
                      <p className="text-accent-600 text-sm leading-relaxed mb-6 flex-grow">{service.description}</p>

                      {service.features && service.features.length > 0 && (
                        <div className="space-y-3 mb-8 pt-6 border-t border-primary-500/10">
                          <h4 className="text-xs uppercase tracking-[0.1em] text-accent-600 font-bold">Key Inclusions:</h4>
                          <ul className="space-y-2.5">
                            {service.features.map((feature, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-xs text-accent-600">
                                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5"></span>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {service.price && (
                        <div className="pt-4 mt-auto border-t border-primary-500/10 flex items-center justify-between">
                          <span className="text-xs text-accent-600 font-medium">Investment</span>
                          <span className="text-lg font-bold text-primary-500">
                            Starting at {typeof service.price === 'number' ? `$${service.price.toLocaleString()}` : service.price}
                          </span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-transparent border-t border-primary-500/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-accent-500">
              Ready to Align Your Brand?
            </h2>
            <p className="text-accent-600 text-base md:text-lg mb-10 leading-relaxed">
              Reach out to audit your current brand presence and map out a custom digital strategy roadmap.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2.5 px-10 py-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-extrabold rounded-full transition-all duration-300 shadow-xl shadow-black/40"
              onClick={() => window.location.href = '/contact'}
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Message me
            </motion.button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Services;
