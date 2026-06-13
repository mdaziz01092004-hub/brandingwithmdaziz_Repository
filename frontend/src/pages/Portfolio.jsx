import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useInViewAnimation } from '../hooks/useAnimation';
import { containerVariants, itemVariants } from '../utils/animations';
import { usePortfolioStore, useProjectCategoriesStore, useUIStore } from '../context/store';
import { getYouTubeEmbedUrl } from '../utils/helpers';

const Portfolio = () => {
  const { ref, inView } = useInViewAnimation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { portfolio, loading, error, fetchPortfolio } = usePortfolioStore();
  const { categories: dbCategories, fetchCategories } = useProjectCategoriesStore();
  const placeholderImage = 'https://via.placeholder.com/600x400?text=No+Image';

  const categoryNames = dbCategories.map((c) => c.name);
  const projectCategories = Array.from(new Set(portfolio.map((p) => p.category?.trim()).filter(Boolean)));
  const categories = [
    'all',
    ...Array.from(new Set([...categoryNames, ...projectCategories])),
  ];

  const filteredProjects = selectedCategory === 'all'
    ? portfolio
    : portfolio.filter((p) => p.category?.toLowerCase().includes(selectedCategory.toLowerCase()));

  const { portfolioHeroVideo, portfolioHeroBanner, fetchLogoSettings } = useUIStore();

  useEffect(() => {
    fetchPortfolio();
    fetchCategories();
    fetchLogoSettings();
  }, [fetchPortfolio, fetchCategories, fetchLogoSettings]);

  return (
    <>
      <Helmet>
        <title>Portfolio | MD Aziz</title>
        <meta name="description" content="View our portfolio of successful digital marketing and web design projects." />
      </Helmet>

      <section ref={ref} className="pt-32 pb-16 bg-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-3xl mx-auto"
          >
            {/* Page Hero Video/Banner Panel */}
            {(portfolioHeroVideo || portfolioHeroBanner) && (
              <motion.div
                variants={itemVariants}
                className="iframe-video-container relative h-48 md:h-80 rounded-3xl overflow-hidden shadow-2xl border border-primary-500/20 mb-8 bg-gradient-to-br from-red-950/20 via-black/80 to-black"
              >
                {portfolioHeroBanner && (
                  <img
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    src={portfolioHeroBanner}
                    alt="Portfolio Hero Banner Placeholder"
                  />
                )}
                {portfolioHeroVideo && (
                  getYouTubeEmbedUrl(portfolioHeroVideo) ? (
                    <iframe
                      key={portfolioHeroVideo}
                      src={getYouTubeEmbedUrl(portfolioHeroVideo)}
                      title="Portfolio Hero background video"
                      className="pointer-events-none"
                      frameBorder="0"
                      allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      key={portfolioHeroVideo}
                      className="absolute inset-0 w-full h-full object-cover z-10"
                      src={portfolioHeroVideo}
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
              Featured <span className="text-gradient">Work</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="section-subtitle mx-auto">
              Explore our recent projects and see how we've helped businesses succeed.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-transparent border-b border-primary-500/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'bg-transparent text-accent-500 border border-navy-500/30 hover:bg-primary-500 hover:text-white'
                }`}
              >
                {cat === 'all' ? 'All' : cat}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-transparent">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="glass-effect rounded-[2rem] border border-white/10 p-12 text-center text-accent-500">
              Loading projects...
            </div>
          ) : error ? (
            <div className="glass-effect rounded-[2rem] border border-white/10 p-12 text-center text-red-400">
              {error}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="glass-effect rounded-[2rem] border border-white/10 p-12 text-center text-accent-500">
              No featured projects available yet.
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-8">
              {filteredProjects.map((project) => {
                const cleanLink = project.link ? project.link.trim().replace(/^["']|["']$/g, '') : '';
                const isClickable = cleanLink.startsWith('http://') || cleanLink.startsWith('https://') || cleanLink.startsWith('/');

                const CardContent = (
                  <div className="relative h-[450px] overflow-hidden">
                    <img
                      src={project.image || placeholderImage}
                      alt={project.title}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = placeholderImage;
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-xs uppercase tracking-[0.2em] text-red-300">
                        {project.category || 'Featured'}
                      </p>
                      <h3 className="mt-3 text-2xl font-bold text-accent-500">{project.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-accent-500/80 line-clamp-3">
                        {project.description}
                      </p>
                      {Array.isArray(project.technologies) && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {project.technologies.map((tech) => (
                            <span key={tech} className="rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-3 py-1 text-xs text-accent-500">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );

                if (isClickable) {
                  return (
                    <motion.a
                      key={project.id}
                      href={cleanLink}
                      target="_blank"
                      rel="noreferrer"
                      variants={itemVariants}
                      whileHover={{ y: -10 }}
                      className="group overflow-hidden rounded-[28px] border border-white/10 bg-[#020816]/45 backdrop-blur-xl hover:border-primary-500/40 shadow-[0_20px_50px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] block cursor-pointer transition-all duration-300 w-full max-w-[600px]"
                    >
                      {CardContent}
                    </motion.a>
                  );
                }

                return (
                  <motion.article
                    key={project.id}
                    variants={itemVariants}
                    whileHover={{ y: -10 }}
                    className="group overflow-hidden rounded-[28px] border border-white/10 bg-[#020816]/45 backdrop-blur-xl hover:border-primary-500/40 shadow-[0_20px_50px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] block transition-all duration-300 w-full max-w-[600px]"
                  >
                    {CardContent}
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Portfolio;
