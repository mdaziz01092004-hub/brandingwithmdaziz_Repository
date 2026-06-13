import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navigation from '../components/common/Navigation';
import Footer from '../components/common/Footer';
import { useUIStore } from '../context/store';
import { motion } from 'framer-motion';

const MainLayout = () => {
  const { isMobileMenuOpen, fetchLogoSettings } = useUIStore();

  useEffect(() => {
    fetchLogoSettings();
  }, []);

  return (
    <div className={`flex flex-col min-h-screen relative overflow-hidden bg-transparent ${isMobileMenuOpen ? 'overflow-hidden' : ''}`}>
      {/* Premium background glowing orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Orb 1: Top Right */}
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute w-[500px] h-[500px] rounded-full bg-primary-500/6 blur-[120px]"
          style={{ top: '5%', right: '-10%' }}
        />
        {/* Orb 2: Mid Left */}
        <motion.div
          animate={{
            x: [0, -30, 40, 0],
            y: [0, 40, -30, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute w-[600px] h-[600px] rounded-full bg-[#021C4F]/25 blur-[130px]"
          style={{ top: '35%', left: '-15%' }}
        />
        {/* Orb 3: Bottom Right */}
        <motion.div
          animate={{
            x: [0, 50, -40, 0],
            y: [0, -30, 50, 0],
            scale: [1, 1.08, 0.92, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute w-[550px] h-[550px] rounded-full bg-primary-600/5 blur-[125px]"
          style={{ bottom: '10%', right: '-5%' }}
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow pt-20">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
