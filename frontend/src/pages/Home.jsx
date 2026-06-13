import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import ServicesSection from '../components/sections/ServicesSection';
import SkillsSection from '../components/sections/SkillsSection';
import PortfolioSection from '../components/sections/PortfolioSection';
import SocialFeedSection from '../components/sections/SocialFeedSection';
import WhyChooseSection from '../components/sections/WhyChooseSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import { motion } from 'framer-motion';
import { useInViewAnimation } from '../hooks/useAnimation';
import { containerVariants, itemVariants } from '../utils/animations';

const Home = () => {
  const { ref, inView } = useInViewAnimation();

  return (
    <>
      <Helmet>
        <title>Home | Branding With MD Aziz</title>
        <meta name="description" content="Premium digital marketing services to elevate your brand online." />
      </Helmet>

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <AboutSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Skills Section */}
      <SkillsSection />

      {/* Portfolio Section */}
      <PortfolioSection />

      {/* Social Feeds */}
      <SocialFeedSection />

      {/* Why Choose Me Section */}
      <WhyChooseSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* CTA Section */}
      <section
        ref={ref}
        className="py-20 md:py-32 bg-gradient-to-b from-transparent via-[#021C4F]/15 to-transparent border-t border-navy-500/20 text-accent-500 relative overflow-hidden"
      >
        {/* Background Animation */}
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            backgroundSize: '200% 200%',
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-6 text-accent-500">
              Ready to Transform Your Business?
            </motion.h2>

            <motion.p variants={itemVariants} className="text-lg md:text-xl mb-8 text-accent-500/90">
              Join hundreds of successful brands that have partnered with us to achieve their digital goals.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-primary-500 text-white font-bold rounded-lg hover:bg-primary-600 hover:shadow-xl transition-all"
                onClick={() => window.location.href = '/contact'}
              >
                Send Query
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
