import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useInViewAnimation } from '../hooks/useAnimation';
import { containerVariants, itemVariants } from '../utils/animations';
import { contactApi } from '../services/api';
import { useUIStore } from '../context/store';
import { getYouTubeEmbedUrl } from '../utils/helpers';
import { SocialIcon } from '../components/common/SocialIcons';

const Contact = () => {
  const headerAnimation = useInViewAnimation();
  const contentAnimation = useInViewAnimation();
  const { 
    socialInstagram,
    socialFacebook,
    socialLinkedIn,
    socialTwitter,
    socialBehance,
    socialGithub,
    contactHeroVideo,
    contactHeroBanner,
    fetchLogoSettings
  } = useUIStore();

  useEffect(() => {
    fetchLogoSettings();
  }, [fetchLogoSettings]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePhone = (phone) => {
    if (!phone) return true;
    const regex = /^[\d\s\-+()]+$/;
    return regex.test(phone) && phone.replace(/\D/g, '').length >= 10;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    setSubmitted(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { name, email, message, phone } = formData;
    if (!name || !email || !message) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!validatePhone(phone)) {
      setError('Please enter a valid phone number with at least 10 digits.');
      return;
    }

    setLoading(true);

    try {
      const response = await contactApi.submit(formData);
      if (response?.data?.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '', phone: '' });
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        setError(response?.data?.error?.message || 'Unable to send your message. Please try again later.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setError(error?.response?.data?.error?.message || 'Unable to send your message. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | MD Aziz</title>
        <meta name="description" content="Get in touch with us for a free consultation about your digital marketing needs." />
      </Helmet>

      {/* Header */}
      <section ref={headerAnimation.ref} className="pt-32 pb-16 bg-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-3xl mx-auto"
          >
            {/* Page Hero Video/Banner Panel */}
            {(contactHeroVideo || contactHeroBanner) && (
              <motion.div
                variants={itemVariants}
                className="iframe-video-container relative h-48 md:h-80 rounded-3xl overflow-hidden shadow-2xl border border-primary-500/20 mb-8 bg-gradient-to-br from-red-950/20 via-black/80 to-black"
              >
                {contactHeroBanner && (
                  <img
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    src={contactHeroBanner}
                    alt="Contact Hero Banner Placeholder"
                  />
                )}
                {contactHeroVideo && (
                  getYouTubeEmbedUrl(contactHeroVideo) ? (
                    <iframe
                      key={contactHeroVideo}
                      src={getYouTubeEmbedUrl(contactHeroVideo)}
                      title="Contact Hero background video"
                      className="pointer-events-none"
                      frameBorder="0"
                      allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      key={contactHeroVideo}
                      className="absolute inset-0 w-full h-full object-cover z-10"
                      src={contactHeroVideo}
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
              Get In <span className="text-gradient">Touch</span>
            </motion.h1>
            <motion.p variants={itemVariants} className="section-subtitle text-center mx-auto">
              Have a project in mind? Let's discuss how we can help you achieve your goals.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 md:py-32 bg-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            ref={contentAnimation.ref}
            variants={containerVariants}
            initial="hidden"
            animate={contentAnimation.inView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            {/* Contact Info */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
                <p className="text-accent-500 mb-6">Get in touch for a free consultation about your branding, web, or automation needs.</p>

                <div className="space-y-4">
                  <div>
                    <p className="font-semibold">Name</p>
                    <p>Md Aziz</p>
                  </div>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p>9593874131</p>
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p>
                      <a href="mailto:mdaziz01092004@gmail.com" className="text-primary-600">mdaziz01092004@gmail.com</a>
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold">Address</p>
                    <p>Village: Bazitpur, PO: Andharia,PS: Dalkhola, Dis: Uttar Dinajpur, state: West Bengal, country: India — pin: 733201</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4">Send a Message</h2>
                <p className="text-accent-500 mb-6">Fill out the form and I'll get back to you within 24 hours.</p>
              </div>

              {/* Social Links */}
              <motion.div variants={itemVariants} className="mt-12 pt-8 border-t border-navy-500/20">
                <h3 className="font-bold text-lg mb-4">Follow Us</h3>
                <div className="flex flex-wrap gap-4">
                  {[
                    { name: 'Instagram', url: socialInstagram },
                    { name: 'Facebook', url: socialFacebook },
                    { name: 'LinkedIn', url: socialLinkedIn },
                    { name: 'Twitter', url: socialTwitter },
                    { name: 'Behance', url: socialBehance },
                    { name: 'Github', url: socialGithub }
                  ]
                    .filter((item) => item.url && item.url !== '#' && item.url.trim() !== '')
                    .map((social) => (
                      <motion.a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2 }}
                        className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-full hover:bg-primary-600 hover:text-white transition-all text-accent-500 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                        title={social.name}
                      >
                        <SocialIcon platform={social.name} className="w-6 h-6" />
                      </motion.a>
                    ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-effect p-8 rounded-[2rem]">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full glass-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full glass-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full glass-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full glass-input resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary w-full disabled:opacity-50"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </motion.button>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-600/15 text-red-500 rounded-lg text-center font-semibold"
                    role="alert"
                    aria-live="assertive"
                  >
                    {error}
                  </motion.div>
                )}

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-accent-600/15 text-accent-500 rounded-lg text-center font-semibold"
                    role="status"
                    aria-live="polite"
                  >
                    ✓ Message sent successfully! We'll get back to you soon.
                  </motion.div>
                )}
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Contact;
