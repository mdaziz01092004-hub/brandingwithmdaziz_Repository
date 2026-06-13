import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUIStore } from '../../context/store';
import { SocialIcon } from './SocialIcons';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { 
    logoText, 
    logoImage, 
    logoSize, 
    headerVideo, 
    lmsVisible,
    socialInstagram,
    socialFacebook,
    socialLinkedIn,
    socialTwitter,
    socialBehance,
    socialGithub
  } = useUIStore();

  const footerSections = [
    {
      title: 'Company',
      links: [
        { label: 'Home', path: '/' },
        { label: 'About', path: '/' },
        { label: 'Services', path: '/services' },
        { label: 'Portfolio', path: '/portfolio' },
        ...(lmsVisible ? [{ label: 'LMS', path: '/lms' }] : []),
        { label: 'Testimonials', path: '/' },
        { label: 'Contact', path: '/contact' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'LinkedIn', path: socialLinkedIn || '#' },
        { label: 'Behance', path: socialBehance || '#' },
        { label: 'Instagram', path: socialInstagram || '#' },
        { label: 'Facebook', path: socialFacebook || '#' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'Twitter', path: socialTwitter || '#' },
        { label: 'LinkedIn', path: socialLinkedIn || '#' },
        { label: 'Facebook', path: socialFacebook || '#' },
        { label: 'Instagram', path: socialInstagram || '#' },
      ],
    },
  ];

  return (
    <footer className="bg-transparent text-accent-500 border-t border-navy-500/20">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <Link
              to="/"
              className="text-2xl font-bold text-accent-500 flex items-center gap-2 mb-4"
            >
              <div 
                className="relative flex items-center" 
                style={{ height: '32px', width: `${logoSize || 32}px` }}
              >
                {headerVideo ? (
                  <video 
                    key={headerVideo} 
                    src={headerVideo} 
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                    className="rounded-lg object-cover absolute left-0 top-1/2 -translate-y-1/2" 
                    style={{ height: `${logoSize || 32}px`, width: `${logoSize || 32}px` }} 
                  />
                ) : logoImage ? (
                  <img 
                    src={logoImage} 
                    alt="Logo" 
                    className="rounded-lg object-contain absolute left-0 top-1/2 -translate-y-1/2" 
                    style={{ height: `${logoSize || 32}px`, width: `${logoSize || 32}px` }} 
                  />
                ) : (
                  <span 
                    className="rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 absolute left-0 top-1/2 -translate-y-1/2" 
                    style={{ height: `${logoSize || 32}px`, width: `${logoSize || 32}px` }}
                  ></span>
                )}
              </div>
              {logoText}
            </Link>
            <p className="text-accent-600 mb-6">
              Premium digital marketing and branding solutions to grow your business.
            </p>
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
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 text-primary-500 rounded-full hover:bg-primary-500 hover:text-white hover:border-primary-500/40 transition-colors backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_4px_12px_rgba(0,0,0,0.4)]"
                    title={social.name}
                  >
                    <SocialIcon platform={social.name} className="w-5 h-5" />
                  </motion.a>
                ))}
            </div>
          </motion.div>

          {/* Links */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <h4 className="font-bold text-lg mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.path.startsWith('http') ? (
                      <a
                        href={link.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-600 hover:text-primary-500 transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.path}
                        className="text-accent-600 hover:text-primary-500 transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-primary-500/10 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-accent-600 text-sm">
            © {currentYear} Branding with Md Aziz. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-sm text-accent-600">
            <Link to="/privacy" className="hover:text-primary-500 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-primary-500 transition-colors">
              Terms of Service
            </Link>
            <Link to="/cookies" className="hover:text-primary-500 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
