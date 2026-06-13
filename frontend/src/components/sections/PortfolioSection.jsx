import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useInViewAnimation } from '../../hooks/useAnimation';
import { containerVariants, itemVariants } from '../../utils/animations';
import { usePortfolioStore } from '../../context/store';

const PortfolioSection = () => {
  const { ref, inView } = useInViewAnimation();
  const { portfolio, loading, error, fetchPortfolio } = usePortfolioStore();
  const placeholderImage = 'https://via.placeholder.com/800x600?text=No+Image';

  React.useEffect(() => {
    fetchPortfolio();
  }, []);

  const featuredProjects = portfolio.slice(0, 4);

  return (
    <section ref={ref} className="py-20 md:py-28 bg-transparent">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle mx-auto">
            Discover our latest high-impact work across web design, branding, SEO and growth marketing.
          </motion.p>
        </motion.div>

        {loading ? (
          <div className="glass-effect rounded-[2rem] border border-white/10 p-12 text-center text-accent-500">
            Loading featured projects...
          </div>
        ) : error ? (
          <div className="glass-effect rounded-[2rem] border border-white/10 p-12 text-center text-red-400">
            {error}
          </div>
        ) : featuredProjects.length === 0 ? (
          <div className="glass-effect rounded-[2rem] border border-white/10 p-12 text-center text-accent-500">
            No featured projects are available yet.
          </div>
        ) : (
          <div className="flex flex-wrap justify-center gap-8">
            {featuredProjects.map((project) => {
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
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className="inline-flex rounded-full bg-primary-500/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary-300">
                      {project.category || 'Featured'}
                    </span>
                    <h3 className="mt-4 text-3xl font-bold text-accent-500 sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-sm leading-6 text-accent-500/80 line-clamp-3">
                      {project.description}
                    </p>
                    {Array.isArray(project.technologies) && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="rounded-full border border-navy-500/30 bg-[#030712]/50 px-3 py-1 text-xs text-accent-500">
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
                    className="group overflow-hidden rounded-[30px] border border-white/10 bg-[#020816]/45 backdrop-blur-xl hover:border-primary-500/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_30px_60px_rgba(0,0,0,0.85)] block cursor-pointer transition-all duration-300 w-full max-w-[600px]"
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
                  className="group overflow-hidden rounded-[30px] border border-white/10 bg-[#020816]/45 backdrop-blur-xl hover:border-primary-500/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_30px_60px_rgba(0,0,0,0.85)] block transition-all duration-300 w-full max-w-[600px]"
                >
                  {CardContent}
                </motion.article>
              );
            })}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center justify-center rounded-full border border-primary-500 px-8 py-4 text-sm font-semibold text-accent-500 transition-all hover:border-primary-600 hover:bg-primary-500/10"
          >
            Explore the full portfolio
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
