import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInViewAnimation } from '../../hooks/useAnimation';
import { containerVariants, itemVariants, fadeInUpVariants, hoverScaleVariants } from '../../utils/animations';
import { useServicesStore } from '../../context/store';

// Helper to render beautiful premium SVG icons matching the new theme
const getServiceIcon = (iconName) => {
  const size = "w-10 h-10 text-primary-500 mb-4";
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
      { id: 'strategy', title: 'Brand Strategy & Consulting', description: 'Market research, competitor analysis, target audience profiling, and brand positioning frameworks.', icon: 'strategy' },
      { id: 'uiux', title: 'UI/UX Experience Design', description: 'Wireframing, high-fidelity prototypes, user journey mapping, and interactive interface design.', icon: 'uiux' },
      { id: 'graphic', title: 'Creative Graphic Design', description: 'Brand style guides, logos, pitch decks, marketing collateral, and digital asset templates.', icon: 'graphic' }
    ]
  },
  {
    title: "Digital Growth & Performance",
    subtitle: "Acquiring clients and maximizing retention through digital channels",
    services: [
      { id: 'marketing', title: 'Performance & Digital Marketing', description: 'Conversion rate optimization (CRO), paid ads management, funnel setup, and social media campaigns.', icon: 'marketing' },
      { id: 'seo', title: 'SEO Optimization', description: 'On-page SEO, technical audits, competitive keyword research, content architecture, and & link acquisition.', icon: 'seo' },
      { id: 'content', title: 'Content & Video Production', description: 'Cinematic video editing, short-form reels/ads, copy writing, and dynamic social media content.', icon: 'content' }
    ]
  },
  {
    title: "Workflow & Marketing Automation",
    subtitle: "Streamlining operations and analytics to scale with efficiency",
    services: [
      { id: 'automation', title: 'Business Process Automation', description: 'Custom workflow builds via n8n, Make.com, CRM setup, and automated WhatsApp/lead triggers.', icon: 'automation' },
      { id: 'analytics', title: 'Data Analytics & Dashboards', description: 'Tableau/Looker Studio dashboard creation, SQL analysis, tracking user behaviors, and business ROI reports.', icon: 'analytics' },
      { id: 'dev', title: 'Web & App Development', description: 'High-performance React/Vite websites, custom landing pages, API integrations, and robust CMS backend deployments.', icon: 'dev' }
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
    const t = s.title.toLowerCase();
    if (t.includes('accounting') || t.includes('tally') || t.includes('gst') || t.includes('tax')) {
      return; // Skip accounting
    }

    let iconName = s.icon;
    if (!iconName) {
      if (t.includes('strategy') || t.includes('consulting')) iconName = 'strategy';
      else if (t.includes('ui') || t.includes('ux') || t.includes('interface')) iconName = 'uiux';
      else if (t.includes('graphic') || t.includes('design') || t.includes('logo')) iconName = 'graphic';
      else if (t.includes('marketing') || t.includes('social') || t.includes('ads')) iconName = 'marketing';
      else if (t.includes('seo') || t.includes('search')) iconName = 'seo';
      else if (t.includes('video') || t.includes('content') || t.includes('editing')) iconName = 'content';
      else if (t.includes('automation') || t.includes('workflow')) iconName = 'automation';
      else if (t.includes('analytic') || t.includes('data') || t.includes('sql') || t.includes('dashboard')) iconName = 'analytics';
      else if (t.includes('dev') || t.includes('web') || t.includes('code') || t.includes('program')) iconName = 'dev';
      else iconName = 'strategy';
    }

    const serviceObj = {
      id: s.id,
      title: s.title,
      description: s.description,
      icon: iconName,
      price: s.price,
      features: s.features
    };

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

const ServicesSection = () => {
  const { ref, inView } = useInViewAnimation();
  const { services, fetchServices } = useServicesStore();

  useEffect(() => {
    fetchServices();
  }, []);

  const displayPillars = categorizeServices(services);

  return (
    <section ref={ref} className="py-20 md:py-32 bg-transparent">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-24"
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Strategic <span className="text-gradient">Capabilities</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle mx-auto max-w-2xl">
            Custom growth consulting, brand development, and technical automation engineered to scale ambitious businesses.
          </motion.p>
        </motion.div>

        {/* Pillars Rendering */}
        <div className="space-y-20">
          {displayPillars.map((pillar, pIdx) => (
            <div key={pillar.title} className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="border-l-2 border-primary-500 pl-4"
              >
                <h3 className="text-2xl md:text-3xl font-bold text-accent-500">{pillar.title}</h3>
                <p className="text-accent-600 text-sm md:text-base mt-1">{pillar.subtitle}</p>
              </motion.div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {pillar.services.map((service) => (
                  <motion.div
                    key={service.id}
                    variants={itemVariants}
                    whileHover="hover"
                    initial="initial"
                    className="group"
                  >
                    <motion.div
                      variants={hoverScaleVariants}
                      className="card h-full flex flex-col cursor-pointer transition-all duration-300"
                    >
                      {/* Icon */}
                      {getServiceIcon(service.icon)}

                      {/* Title */}
                      <h4 className="text-lg font-bold mb-3 text-accent-500 group-hover:text-primary-500 transition-colors">
                        {service.title}
                      </h4>

                      {/* Description */}
                      <p className="text-accent-600 text-sm leading-relaxed flex-grow">
                        {service.description}
                      </p>

                      {/* Features */}
                      {Array.isArray(service.features) && service.features.length > 0 && (
                        <ul className="mt-4 pt-4 border-t border-primary-500/10 space-y-1.5 text-xs text-accent-600">
                          {service.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-center gap-2">
                              <span className="w-1 h-1 bg-primary-500 rounded-full"></span>
                              {feat}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Price Tag if exists */}
                      {service.price && (
                        <div className="pt-4 mt-4 border-t border-primary-500/10 text-right">
                          <span className="text-sm font-semibold text-primary-500">
                            Starting at {typeof service.price === 'number' ? `$${service.price.toLocaleString()}` : service.price}
                          </span>
                        </div>
                      )}
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          variants={fadeInUpVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mt-24"
        >
          <p className="text-accent-600 mb-4">Want to map out a custom package for your brand?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
            onClick={() => window.location.href = '/contact'}
          >
            Send Query
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
