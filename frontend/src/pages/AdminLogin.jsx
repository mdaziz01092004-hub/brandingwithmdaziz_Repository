import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { authApi } from '../services/api';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (localStorage.getItem('adminToken')) {
      navigate('/admin/projects');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Email and password are required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await authApi.login(email, password);
      if (response.data?.success && response.data?.data?.token) {
        localStorage.setItem('adminToken', response.data.data.token);
        navigate('/admin/projects');
      } else {
        setError('Failed to authenticate. Please check credentials.');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Authentication error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Admin Login | MD Aziz</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* Global overrides for browser autocomplete / autofill to match black & gold aesthetic */}
      <style dangerouslySetInnerHTML={{__html: `
        input:-webkit-autofill,
        input:-webkit-autofill:hover, 
        input:-webkit-autofill:focus, 
        input:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 30px #020816 inset !important;
          -webkit-text-fill-color: #ffffff !important;
          caret-color: #ffffff !important;
          transition: background-color 5000s ease-in-out 0s;
        }
      `}} />

      <section className="min-h-screen flex items-center justify-center bg-transparent px-4 relative overflow-hidden">
        {/* Dynamic decorative backdrop orbs */}
        <motion.div 
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 40, 0],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute w-[450px] h-[450px] bg-primary-500/10 rounded-full blur-[110px] -top-32 -left-32 pointer-events-none" 
        />
        <motion.div 
          animate={{
            x: [0, -30, 50, 0],
            y: [0, 40, -35, 0],
            scale: [1, 0.95, 1.15, 1]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute w-[450px] h-[450px] bg-red-500/5 rounded-full blur-[120px] -bottom-32 -right-32 pointer-events-none" 
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md bg-[#020816]/45 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_25px_60px_rgba(0,0,0,0.85)] relative z-10 hover:border-primary-500/40 transition-all duration-300"
        >
          {/* Header Section */}
          <div className="flex flex-col items-center mb-8 text-center">
            {/* Animated Lock Icon */}
            <div className="relative w-18 h-18 mb-4 flex items-center justify-center">
              {/* Outer pulsing ring */}
              <motion.div 
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-2xl bg-primary-500/5 border border-primary-500/20"
              />
              <div className="w-14 h-14 rounded-2xl bg-black border border-primary-500/20 flex items-center justify-center text-primary-500 shadow-[inset_0_2px_10px_rgba(226,186,132,0.08)]">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  {/* Shackle (locked ring) with animated lift transition */}
                  <motion.path 
                    initial={{ y: 0 }}
                    animate={{ y: loading ? -1.5 : 0 }}
                    transition={{ repeat: loading ? Infinity : 0, duration: 0.8, yoyo: true }}
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    d="M8.25 10.5V6.75a3.75 3.75 0 117.5 0v3.75" 
                  />
                  {/* Lock Body */}
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5H7.5A2.25 2.25 0 005.25 12.75v6a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-6a2.25 2.25 0 00-2.25-2.25z" />
                  {/* Keyhole */}
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2.25" />
                </svg>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-accent-500 font-heading tracking-wide">Security Access</h1>
            <p className="text-accent-600 text-xs mt-2 max-w-[280px] leading-relaxed">Enter your credentials below to unlock the administrative portal.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-accent-600 font-bold mb-2.5 pl-1">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@brandingwithmdaziz.com"
                  disabled={loading}
                  className="w-full glass-input text-center font-sans"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-accent-600 font-bold mb-2.5 pl-1">
                Access Key / Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  disabled={loading}
                  className="w-full glass-input text-center tracking-widest font-mono"
                  required
                />
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="p-4 bg-red-950/20 border border-red-500/30 rounded-xl text-red-400 text-xs text-center font-medium"
                >
                  <p>{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              type="submit"
              disabled={loading}
              className="w-full relative overflow-hidden group bg-gradient-to-r from-primary-700 via-primary-600 to-primary-500 hover:from-primary-600 hover:via-primary-500 hover:to-primary-600 text-black py-3.5 rounded-xl font-bold transition-all duration-300 text-sm tracking-wide shadow-[0_4px_20px_rgba(226,186,132,0.15)] flex items-center justify-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <span className="flex items-center gap-2">
                  Unlock Panel
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              )}
            </motion.button>
          </form>

          {/* Back button */}
          <div className="mt-8 text-center">
            <button
              onClick={() => navigate('/')}
              className="text-xs text-accent-700 hover:text-primary-500 flex items-center gap-1.5 justify-center mx-auto transition-colors duration-300"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              Return to website
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default AdminLogin;
