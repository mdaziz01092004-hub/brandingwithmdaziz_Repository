import React from 'react';

// Premium inline SVG icons for social media platforms
export const icons = {
  instagram: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  facebook: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  linkedin: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  twitter: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  behance: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M8.2 5.062c2.07 0 3.328 1.057 3.328 2.822 0 1.229-.636 2.152-1.748 2.557v.081c1.474.372 2.296 1.455 2.296 3.013 0 2.203-1.636 3.403-4.148 3.403H2.5V5.062h5.7zm-.92 5.378c1.096 0 1.748-.501 1.748-1.277 0-.749-.652-1.254-1.748-1.254H4.856v2.531H7.28zm.222 4.908c1.236 0 1.954-.539 1.954-1.391 0-.847-.718-1.383-1.954-1.383H4.856v2.774h2.646zm14 0h-7.616c.162 1.344 1.144 2.146 2.65 2.146 1.157 0 1.905-.512 2.261-1.348h2.392c-.615 2.188-2.518 3.518-4.653 3.518-3.178 0-5.18-2.222-5.18-5.328 0-3.262 2.106-5.462 5.093-5.462 3.061 0 4.901 2.113 4.901 5.031a5.617 5.617 0 0 1-.035.795l-.013.048zm-2.483-1.616c-.081-1.144-.891-1.895-2.269-1.895-1.328 0-2.147.747-2.316 1.895h4.585zM15 7.188h5v1.25h-5v-1.25z" />
    </svg>
  ),
  github: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
};

export const SocialIcon = ({ platform, className = 'w-6 h-6', ...props }) => {
  const normalizedPlatform = platform?.toLowerCase()?.trim();
  const IconComponent = icons[normalizedPlatform];
  
  if (!IconComponent) return null;
  
  return <IconComponent className={className} {...props} />;
};

export default SocialIcon;
