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

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | MD Aziz</title>
        <meta name="description" content="Privacy Policy for Branding with MD Aziz digital marketing services." />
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
                Privacy <span className="text-gradient">Policy</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="text-accent-600 text-sm">Last Updated: June 12, 2026</motion.p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="glass-effect rounded-3xl border border-white/10 p-8 md:p-12 space-y-6 text-accent-500 leading-relaxed"
            >
              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">1. Introduction</motion.h2>
              <motion.p variants={itemVariants}>
                Welcome to Branding with MD Aziz. We value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website (brandingwithmdaziz.com) and use our digital marketing, web design, or automation services.
              </motion.p>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">2. Information We Collect</motion.h2>
              <motion.p variants={itemVariants}>
                We may collect personal information that you voluntarily provide to us when you fill out contact forms, schedule consultations, or register on our platform. This may include:
              </motion.p>
              <motion.ul variants={listContainerVariants} className="list-disc pl-6 space-y-2">
                <motion.li variants={itemVariants}>Name, email address, phone number, and physical address</motion.li>
                <motion.li variants={itemVariants}>Business details, website URL, and social media handles</motion.li>
                <motion.li variants={itemVariants}>Any other information you choose to provide in your inquiries or message fields</motion.li>
              </motion.ul>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">3. How We Use Your Information</motion.h2>
              <motion.p variants={itemVariants}>
                We use the information we collect for various business purposes, including:
              </motion.p>
              <motion.ul variants={listContainerVariants} className="list-disc pl-6 space-y-2">
                <motion.li variants={itemVariants}>Providing, operating, and maintaining our services</motion.li>
                <motion.li variants={itemVariants}>Responding to your contact forms, questions, and inquiries</motion.li>
                <motion.li variants={itemVariants}>Communicating with you about updates, promotional offers, and newsletters</motion.li>
                <motion.li variants={itemVariants}>Analyzing website usage to optimize our performance and user experience</motion.li>
              </motion.ul>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">4. Data Security</motion.h2>
              <motion.p variants={itemVariants}>
                We implement robust security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, please be aware that no transmission of data over the internet can be guaranteed to be 100% secure.
              </motion.p>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">5. Third-Party Services</motion.h2>
              <motion.p variants={itemVariants}>
                We may share your information with trusted third-party service providers (such as hosting, email delivery, and analytics services) to assist in operating our website and delivering services, provided they agree to keep this information confidential and secure.
              </motion.p>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">6. Your Rights</motion.h2>
              <motion.p variants={itemVariants}>
                Depending on your location, you may have rights under local privacy regulations (such as GDPR or CCPA) to access, correct, delete, or limit the use of your personal data. To exercise these rights, please contact us directly.
              </motion.p>

              <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white border-b border-white/10 pb-2">7. Contact Us</motion.h2>
              <motion.p variants={itemVariants}>
                If you have any questions or concerns about this Privacy Policy, please contact us at:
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

export default PrivacyPolicy;
