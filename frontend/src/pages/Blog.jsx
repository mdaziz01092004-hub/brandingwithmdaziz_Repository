import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { useInViewAnimation } from '../hooks/useAnimation';
import { containerVariants, itemVariants } from '../utils/animations';
import { useBlogStore, useUIStore } from '../context/store';
import { getYouTubeEmbedUrl } from '../utils/helpers';

const Blog = () => {
  const { ref, inView } = useInViewAnimation();
  const { posts, fetchBlogPosts } = useBlogStore();
  const { blogHeroVideo, blogHeroBanner, fetchLogoSettings } = useUIStore();
  const [selectedPost, setSelectedPost] = useState(null);

  React.useEffect(() => {
    fetchBlogPosts();
    fetchLogoSettings();
  }, [fetchBlogPosts, fetchLogoSettings]);

  const displayPosts = posts || [];

  return (
    <>
      <Helmet>
        <title>Blog | MD Aziz</title>
        <meta name="description" content="Latest articles and insights on digital marketing, SEO, and web design." />
      </Helmet>

      {/* Header */}
      <section ref={ref} className="pt-32 pb-16 bg-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-3xl mx-auto"
          >
            {/* Page Hero Video/Banner Panel */}
            {(blogHeroVideo || blogHeroBanner) && (
              <motion.div
                variants={itemVariants}
                className="iframe-video-container relative h-48 md:h-80 rounded-3xl overflow-hidden shadow-2xl border border-primary-500/20 mb-8 bg-gradient-to-br from-red-950/20 via-black/80 to-black"
              >
                {blogHeroBanner && (
                  <img
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    src={blogHeroBanner}
                    alt="Blog Hero Banner Placeholder"
                  />
                )}
                {blogHeroVideo && (
                  getYouTubeEmbedUrl(blogHeroVideo) ? (
                    <iframe
                      key={blogHeroVideo}
                      src={getYouTubeEmbedUrl(blogHeroVideo)}
                      title="Blog Hero background video"
                      className="pointer-events-none"
                      frameBorder="0"
                      allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      key={blogHeroVideo}
                      className="absolute inset-0 w-full h-full object-cover z-10"
                      src={blogHeroVideo}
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
              Latest <span className="text-gradient">Insights</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="section-subtitle mx-auto">
              Industry trends, tips, and strategies to grow your business
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 md:py-32 bg-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {displayPosts.length === 0 ? (
              <div className="col-span-full glass-effect rounded-[2rem] border border-white/10 p-12 text-center text-accent-500">
                No blog posts are published yet. Add a new post from the admin panel.
              </div>
            ) : (
              displayPosts.map((post) => (
                <motion.div
                  key={post.id}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedPost(post)}
                  className="card overflow-hidden cursor-pointer p-6 transition-all duration-300"
                >
                  {/* Image */}
                  <img
                    src={post.image || post.featured_image}
                    alt={post.title}
                    className="w-full h-48 object-cover rounded-2xl mb-4"
                  />

                  {/* Category & Date */}
                  <div className="flex items-center justify-between mb-3 text-sm">
                    <span className="inline-block px-3 py-1 bg-primary-700/20 border border-primary-500/30 text-primary-500 rounded-full font-bold uppercase tracking-wider text-[10px]">{post.category || 'General'}</span>
                    <span className="text-accent-600 font-semibold text-xs">
                      {new Date(post.created_at || post.date).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 line-clamp-2 text-accent-500 font-heading">{post.title}</h3>

                  {/* Excerpt */}
                  <p className="text-accent-600 mb-4 text-sm line-clamp-2 leading-relaxed">
                    {post.excerpt || post.content?.substring(0, 100)}
                  </p>

                  {/* Read More */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPost(post);
                    }}
                    className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-600 font-bold text-sm transition-colors cursor-pointer bg-transparent border-none p-0 outline-none text-left"
                  >
                    Read More →
                  </button>
                </motion.div>
              ))
            )}
          </motion.div>
        </div>
      </section>

      {/* CSS typography overrides for blog HTML content inside modal */}
      <style dangerouslySetInnerHTML={{__html: `
        .prose-content h2 { font-size: 1.35rem; font-weight: 700; margin-top: 1.75rem; margin-bottom: 0.75rem; color: #F8FAFC; font-family: Sora, sans-serif; }
        .prose-content h3 { font-size: 1.15rem; font-weight: 700; margin-top: 1.5rem; margin-bottom: 0.5rem; color: #F8FAFC; font-family: Sora, sans-serif; }
        .prose-content p { margin-bottom: 1.25rem; color: #94A3B8; line-height: 1.75; }
        .prose-content ul { list-style-type: disc; padding-left: 1.5rem; margin-bottom: 1.25rem; color: #94A3B8; }
        .prose-content li { margin-bottom: 0.5rem; }
        .prose-content strong { color: #E2BA84; font-weight: 600; }
      `}} />

      {/* Blog Detail Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#020816]/75 backdrop-blur-xl p-6 md:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_25px_60px_rgba(0,0,0,0.85)] text-accent-500 z-10 scrollbar-thin scrollbar-track-navy-700/10 scrollbar-thumb-primary-500/20"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 text-accent-600 hover:text-primary-500 transition-colors bg-[#030712]/60 p-2.5 rounded-full border border-white/5 shadow-lg"
                title="Close modal"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Featured Image */}
              <img
                src={selectedPost.image || selectedPost.featured_image}
                alt={selectedPost.title}
                className="w-full h-60 md:h-80 object-cover rounded-2xl mb-6 border border-white/10"
              />

              {/* Meta */}
              <div className="flex items-center gap-4 mb-4 text-sm">
                <span className="px-3.5 py-1 bg-primary-700/20 border border-primary-500/30 text-primary-500 rounded-full font-bold uppercase tracking-wider text-[10px]">
                  {selectedPost.category || 'General'}
                </span>
                <span className="text-accent-600 font-semibold text-xs">
                  {new Date(selectedPost.created_at || selectedPost.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                <span className="text-accent-600 text-xs">• By {selectedPost.author || 'MD Aziz'}</span>
              </div>

              {/* Title */}
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-accent-500 mb-6 leading-tight">
                {selectedPost.title}
              </h2>

              {/* Content body with custom typography styling */}
              <div 
                className="prose-content max-w-none text-accent-600 text-sm md:text-base border-t border-primary-500/10 pt-6"
                dangerouslySetInnerHTML={{ __html: selectedPost.content }}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Blog;
