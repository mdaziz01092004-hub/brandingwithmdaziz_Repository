import React from 'react';

/**
 * Global Tailwind CSS and animations
 */
const GlobalStyles = () => {
  return (
    <style>{`
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      html {
        scroll-behavior: smooth;
      }

      body {
        font-family: 'Inter var', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        background: linear-gradient(135deg, #021C4F 0%, #020816 55%, #30010E 100%) fixed;
        color: #ffffff;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      h1, h2, h3, h4, h5, h6 {
        font-family: 'Sora', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        font-weight: 700;
        line-height: 1.2;
      }

      button {
        cursor: pointer;
        border: none;
        background: none;
      }

      a {
        color: inherit;
        text-decoration: none;
      }

      /* Custom scrollbar */
      ::-webkit-scrollbar {
        width: 10px;
      }

      ::-webkit-scrollbar-track {
        background: #050506;
      }

      ::-webkit-scrollbar-thumb {
        background: #c50337;
        border-radius: 5px;
      }

      ::-webkit-scrollbar-thumb:hover {
        background: #a3022b;
      }

      /* Selection styles */
      ::selection {
        background-color: #c50337;
        color: #ffffff;
      }

      ::-moz-selection {
        background-color: #c50337;
        color: #ffffff;
      }

      /* Animations */
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes fadeInDown {
        from {
          opacity: 0;
          transform: translateY(-30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes fadeInLeft {
        from {
          opacity: 0;
          transform: translateX(-30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes fadeInRight {
        from {
          opacity: 0;
          transform: translateX(30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes pulse {
        0%, 100% {
          opacity: 1;
        }
        50% {
          opacity: 0.5;
        }
      }

      @keyframes shimmer {
        0% {
          background-position: -1000px 0;
        }
        100% {
          background-position: 1000px 0;
        }
      }

      /* Smooth transitions */
      * {
        transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
      }

      button, a {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      /* Loading states */
      .loading {
        animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
      }

      /* Text selection */
      .select-none {
        user-select: none;
      }

      /* Responsive utilities */
      @media (max-width: 640px) {
        body {
          font-size: 0.95rem;
        }
      }
    `}</style>
  );
};

export default GlobalStyles;
