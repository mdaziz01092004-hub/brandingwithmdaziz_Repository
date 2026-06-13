import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useInViewAnimation } from '../hooks/useAnimation';
import { containerVariants, itemVariants } from '../utils/animations';

const NotFound = () => {
  const { ref, inView } = useInViewAnimation();

  return (
    <>
      <Helmet>
        <title>Page Not Found | MD Aziz</title>
      </Helmet>

      <section ref={ref} className="min-h-screen flex items-center justify-center bg-transparent pt-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={itemVariants}
              className="text-7xl md:text-9xl font-bold text-gradient mb-4"
            >
              404
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-bold mb-4"
            >
              Page Not Found
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg text-accent-500 mb-8 max-w-md mx-auto"
            >
              Sorry, the page you're looking for doesn't exist. Let's get you back on track.
            </motion.p>

            <motion.a
              variants={itemVariants}
              href="/"
              className="btn-primary inline-block"
            >
              Return Home
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
