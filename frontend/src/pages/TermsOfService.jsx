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

const TermsOfService = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service | MD Aziz</title>
        <meta name="description" content="Terms of Service for Branding with MD Aziz digital marketing services." />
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
                Terms of <span className="text-gradient">Service</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="text-accent-600 text-sm">Last Updated: June 12, 2026</motion.p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="glass-effect rounded-3xl border border-white/10 p-8 md:p-12 space-y-6 text-accent-500 leading-relaxed"
            >
              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">1. Acceptance of Terms</motion.h2>
              <motion.p variants={itemVariants}>
                By accessing or using our website and services, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our site or hire us for services.
              </motion.p>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">2. Services and Projects</motion.h2>
              <motion.p variants={itemVariants}>
                We offer brand strategy, web design, automation, performance marketing, and branding services. Each project is governed by a separate statement of work (SOW) or service agreement that outlines deliverables, timelines, milestones, and payment schedules.
              </motion.p>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">3. User Conduct</motion.h2>
              <motion.p variants={itemVariants}>
                You agree to use our website and services only for lawful purposes. You must not:
              </motion.p>
              <motion.ul variants={listContainerVariants} className="list-disc pl-6 space-y-2">
                <motion.li variants={itemVariants}>Attempt to gain unauthorized access to any part of our site or database systems</motion.li>
                <motion.li variants={itemVariants}>Transmit harmful files, viruses, or disruptive malware</motion.li>
                <motion.li variants={itemVariants}>Scrape, copy, or redistribute any media, layout, or content without our express permission</motion.li>
              </motion.ul>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">4. Intellectual Property</motion.h2>
              <motion.p variants={itemVariants}>
                Unless stated otherwise in a custom agreement, all website designs, text, custom codes, assets, and branding frameworks created by MD Aziz remain our intellectual property until all outstanding payments are settled, at which point ownership of specified deliverables will be transferred.
              </motion.p>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">5. Limitation of Liability</motion.h2>
              <motion.p variants={itemVariants}>
                In no event shall MD Aziz or partners be liable for any indirect, incidental, special, or consequential damages (including loss of profits, data, or business opportunities) arising out of or in connection with the use of our services or website.
              </motion.p>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">6. Changes to Terms</motion.h2>
              <motion.p variants={itemVariants}>
                We reserve the right to revise and modify these Terms of Service at any time. Any changes will be posted directly to this page, and your continued use of our site represents acceptance of the updated terms.
              </motion.p>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">7. Contact Us</motion.h2>
              <motion.p variants={itemVariants}>
                For any questions regarding these Terms of Service, please contact us at:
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

export default TermsOfService;
