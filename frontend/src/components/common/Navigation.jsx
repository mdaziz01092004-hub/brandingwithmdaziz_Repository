import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUIStore } from '../../context/store';
import { useScrollToTop } from '../../hooks/useAnimation';
import { contactApi } from '../../services/api.js';

const parseJwt = (token) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
};

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu, logoText, logoImage, logoSize, headerPadding, headerVideo, lmsVisible } = useUIStore();
  const isAtTop = useScrollToTop();
  const [unreadContacts, setUnreadContacts] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const previousUnread = useRef(0);
  const initialLoad = useRef(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      const decoded = parseJwt(token);
      if (decoded && decoded.role === 'admin' && decoded.email) {
        setIsAdmin(true);
        return;
      }
    }
    setIsAdmin(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAdmin(false);
    navigate('/');
  };

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Portfolio', path: '/portfolio' },
    ...(lmsVisible || isAdmin ? [{ label: 'LMS', path: '/lms' }] : []),
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
    ...(isAdmin ? [
      { label: 'Admin Panel', path: '/admin/projects' }
    ] : []),
  ];

  useEffect(() => {
    closeMobileMenu();
  }, [location, closeMobileMenu]);

  useEffect(() => {
    let isMounted = true;
    let intervalId;
    const shouldPoll = location.pathname.startsWith('/admin');

    const fetchUnreadContacts = async () => {
      try {
        const response = await contactApi.getAll();
        if (!isMounted) return;
        const unread = (response.data?.data || []).filter((contact) => contact.read === false).length;
        setUnreadContacts((current) => {
          if (!initialLoad.current && unread > current) {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.18, audioContext.currentTime);
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.14);
          }
          return unread;
        });
      } catch (error) {
        console.error('Failed to load unread contacts', error);
      } finally {
        initialLoad.current = false;
      }
    };

    fetchUnreadContacts();
    if (shouldPoll) {
      intervalId = setInterval(fetchUnreadContacts, 60000);
    }

    return () => {
      isMounted = false;
      if (intervalId) clearInterval(intervalId);
    };
  }, [location.pathname]);

  return (
    <motion.nav
      initial={false}
      animate={{
        backgroundColor: 'rgba(2, 6, 18, 0.65)',
        boxShadow: isAtTop ? '0 18px 40px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255,255,255,0.08)' : '0 20px 48px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.08)',
      }}
      className="fixed top-4 left-4 right-4 z-50 rounded-[2rem] border border-white/10 backdrop-blur-xl transition-all duration-300"
    >
      <div 
        className="mx-auto max-w-[calc(100%-2rem)] px-4"
        style={{ 
          paddingTop: `${headerPadding !== undefined ? headerPadding : 16}px`, 
          paddingBottom: `${headerPadding !== undefined ? headerPadding : 16}px` 
        }}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-accent-500 flex items-center gap-2"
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

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              if (item.action) {
                return (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className="font-semibold text-accent-600 hover:text-primary-500 transition-colors duration-300"
                  >
                    {item.label}
                  </button>
                );
              }
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-semibold transition-colors duration-300 ${
                    location.pathname === item.path
                      ? 'text-primary-500'
                      : 'text-accent-600 hover:text-primary-500'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Hidden Admin Entry via direct URL */}

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden flex flex-col gap-1.5"
          >
            <span
              className={`block h-0.5 w-6 bg-accent-500 transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            ></span>
            <span
              className={`block h-0.5 w-6 bg-accent-500 transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}
            ></span>
            <span
              className={`block h-0.5 w-6 bg-accent-500 transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            ></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isMobileMenuOpen ? 1 : 0,
            height: isMobileMenuOpen ? 'auto' : 0,
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="flex flex-col gap-4 pt-4 pb-4">
            {navItems.map((item) => {
              if (item.action) {
                return (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className="font-semibold text-accent-600 hover:text-primary-500 transition-colors duration-300 text-left"
                  >
                    {item.label}
                  </button>
                );
              }
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-semibold transition-colors duration-300 ${
                    location.pathname === item.path
                      ? 'text-primary-500'
                      : 'text-accent-600 hover:text-primary-500'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
