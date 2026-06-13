import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { containerVariants, itemVariants, cardVariants } from '../utils/animations';

const listContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

const CookiePolicy = () => {
  return (
    <>
      <Helmet>
        <title>Cookie Policy | MD Aziz</title>
        <meta name="description" content="Cookie Policy for Branding with MD Aziz digital marketing services." />
      </Helmet>

      <section className="py-20 bg-transparent min-h-screen">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto space-y-8"
          >
            <motion.div variants={itemVariants} className="text-center">
              <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-4">
                Cookie <span className="text-gradient">Policy</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="text-accent-600 text-sm">Last Updated: June 12, 2026</motion.p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="glass-effect rounded-3xl border border-white/10 p-8 md:p-12 space-y-6 text-accent-500 leading-relaxed"
            >
              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">1. What Are Cookies?</motion.h2>
              <motion.p variants={itemVariants}>
                Cookies are small text files stored on your computer or mobile device when you visit websites. They help websites recognize your device, store user preferences, and track visitor patterns to optimize performance.
              </motion.p>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">2. How We Use Cookies</motion.h2>
              <motion.p variants={itemVariants}>
                We use cookies and similar tracking technologies to:
              </motion.p>
              <motion.ul variants={listContainerVariants} className="list-disc pl-6 space-y-2">
                <motion.li variants={itemVariants}>Remember your active sessions and preferences</motion.li>
                <motion.li variants={itemVariants}>Analyze website traffic and speed to improve page performance</motion.li>
                <motion.li variants={itemVariants}>Keep track of whether you are logged in as an administrator to access panels</motion.li>
                <motion.li variants={itemVariants}>Optimize contact forms and client interfaces</motion.li>
              </motion.ul>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">3. Types of Cookies We Use</motion.h2>
              <motion.ul variants={listContainerVariants} className="list-disc pl-6 space-y-2">
                <motion.li variants={itemVariants}><strong>Essential Cookies:</strong> Strictly necessary to run security layers, handle JWT tokens, and enable user actions (such as contact submission).</motion.li>
                <motion.li variants={itemVariants}><strong>Performance/Analytics Cookies:</strong> Collect anonymous data on how users browse the website (such as Google Analytics or custom log systems).</motion.li>
                <motion.li variants={itemVariants}><strong>Functional Cookies:</strong> Allow our pages to remember choice settings (like volume configurations, theme settings, or video statuses).</motion.li>
              </motion.ul>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">4. Managing Your Cookie Choices</motion.h2>
              <motion.p variants={itemVariants}>
                Most web browsers automatically accept cookies, but you can configure your browser settings to block or delete cookies if you prefer. Please note that disabling essential cookies may impact your ability to use specific interactive features on our website.
              </motion.p>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">5. Contact Us</motion.h2>
              <motion.p variants={itemVariants}>
                For more details about our Cookie Policy, please contact us at:
              </motion.p>
              <motion.p variants={itemVariants} className="font-semibold text-white">
                Email: <a href="mailto:mdaziz01092004@gmail.com" className="text-primary-500 hover:underline">mdaziz01092004@gmail.com</a>
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default CookiePolicy;
