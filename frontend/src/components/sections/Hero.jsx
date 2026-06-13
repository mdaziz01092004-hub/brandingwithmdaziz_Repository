import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInViewAnimation, useMousePosition } from '../../hooks/useAnimation';
import { containerVariants, itemVariants, fadeInUpVariants, buttonHoverVariants } from '../../utils/animations';
import { useUIStore } from '../../context/store';
import { getYouTubeEmbedUrl } from '../../utils/helpers';

const Hero = () => {
  const { heroVideo } = useUIStore();
  const { ref, inView } = useInViewAnimation();
  const mousePosition = useMousePosition();
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });

  useEffect(() => {
    setOffset({
      x: (mousePosition.x - window.innerWidth / 2) * 0.05,
      y: (mousePosition.y - window.innerHeight / 2) * 0.05,
    });
  }, [mousePosition]);

  return (
    <>
      <Helmet>
        <title>Premium Digital Marketing Services | MD Aziz</title>
        <meta name="description" content="Elevate your brand with cutting-edge digital marketing strategies and premium web design services." />
        <meta property="og:title" content="Digital Marketing Excellence | MD Aziz" />
        <meta property="og:description" content="Boost your online presence with our premium digital marketing solutions." />
      </Helmet>

      <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent pt-4">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute w-96 h-96 bg-gradient-to-br from-primary-700/20 via-primary-600/10 to-transparent rounded-full blur-3xl"
            animate={{
              x: offset.x,
              y: offset.y,
            }}
            transition={{ type: 'spring', stiffness: 50 }}
            style={{ top: '-100px', right: '-100px' }}
          />
          <motion.div
            className="absolute w-96 h-96 bg-gradient-to-br from-navy-500/20 to-transparent rounded-full blur-3xl"
            animate={{
              x: -offset.x,
              y: -offset.y,
            }}
            transition={{ type: 'spring', stiffness: 50 }}
            style={{ bottom: '-100px', left: '-100px' }}
          />
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4 py-8">
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            {/* Hero Video Panel */}
            <motion.div
              variants={itemVariants}
              className="iframe-video-container relative h-96 md:h-[560px] rounded-3xl overflow-hidden shadow-2xl border border-primary-500/20 bg-gradient-to-br from-primary-950 via-black to-navy-950"
            >
              {getYouTubeEmbedUrl(heroVideo) ? (
                <iframe
                  key={heroVideo}
                  src={getYouTubeEmbedUrl(heroVideo)}
                  title="Hero background video"
                  className="pointer-events-none"
                  frameBorder="0"
                  allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  key={heroVideo}
                  className="absolute inset-0 w-full h-full object-cover z-10"
                  src={heroVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Hero background video"
                />
              )}
              <div className="absolute inset-0 bg-black/40 z-20" />
            </motion.div>

            {/* Text Content Below Video */}
            <motion.div variants={itemVariants} className="space-y-8 pt-6 md:pt-10 text-center max-w-4xl mx-auto">
              <motion.h1
                variants={fadeInUpVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 120, damping: 14 }}
                className="text-5xl md:text-7xl font-bold leading-tight text-accent-500 animate-float text-center"
              >
                Build Your Brand. <span className="text-gradient">Scale Your Business.</span> <br /> Automate Your Growth.
              </motion.h1>

              <motion.p
                variants={fadeInUpVariants}
                className="text-lg md:text-xl text-accent-600 leading-relaxed max-w-3xl text-center mx-auto"
              >
                I help businesses grow through Digital Marketing, SEO, Web Development, Automation, Data Analytics, Creative Design, and Branding Solutions.
              </motion.p>

              <motion.div
                variants={fadeInUpVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <Link
                  to="/contact"
                  className="btn-primary inline-flex items-center justify-center"
                >
                  Contact Me
                </Link>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-10 flex justify-center"
              >
                <div className="flex flex-col items-center gap-2">
                  <p className="text-sm text-accent-600">Scroll to explore</p>
                  <div className="w-6 h-10 border-2 border-primary-500/30 rounded-full flex items-start justify-center p-2">
                    <motion.div
                      animate={{ y: [0, 6, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-1 h-2 bg-primary-500 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Hero;
