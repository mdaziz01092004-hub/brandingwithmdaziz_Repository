import React from 'react';
import { motion } from 'framer-motion';
import { useInViewAnimation } from '../../hooks/useAnimation';
import { containerVariants, itemVariants } from '../../utils/animations';
import { useTestimonialsStore } from '../../context/store';

const getSocialIcon = (url) => {
  if (!url) return null;
  const lowerUrl = url.toLowerCase();
  
  if (lowerUrl.includes('linkedin.com')) {
    return (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    );
  }
  
  if (lowerUrl.includes('instagram.com')) {
    return (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    );
  }
  
  if (lowerUrl.includes('facebook.com') || lowerUrl.includes('fb.com')) {
    return (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
      </svg>
    );
  }
  
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
};

const TestimonialsSection = () => {
  const { ref, inView } = useInViewAnimation();
  const { testimonials, fetchTestimonials } = useTestimonialsStore();

  React.useEffect(() => {
    fetchTestimonials();
  }, []);

  const defaultTestimonials = [
    {
      id: '1',
      clientName: 'Priya Kapoor',
      clientRole: 'Founder',
      clientCompany: 'Glow Media',
      content: 'Professional work quality and great communication. Highly recommended for branding and website projects.',
      rating: 5,
      image: 'https://via.placeholder.com/100x100?text=P',
    },
    {
      id: '2',
      clientName: 'Rahul Sen',
      clientRole: 'Marketing Lead',
      clientCompany: 'Creative Studio',
      content: 'Delivered our website and marketing setup perfectly. Very creative and skilled.',
      rating: 5,
      image: 'https://via.placeholder.com/100x100?text=R',
    },
    {
      id: '3',
      clientName: 'Ananya Bose',
      clientRole: 'Operations Head',
      clientCompany: 'Business Flow',
      content: 'Excellent understanding of branding and automation systems.',
      rating: 5,
      image: 'https://via.placeholder.com/100x100?text=A',
    },
  ];

  const displayTestimonials = (testimonials.length > 0 ? testimonials : defaultTestimonials).map(t => ({
    id: t.id,
    clientName: t.clientName || t.client_name,
    clientRole: t.clientRole || t.client_role,
    clientCompany: t.clientCompany || t.client_company,
    content: t.content,
    rating: parseInt(t.rating) || 5,
    image: t.image,
    clientSocialLink: t.clientSocialLink || t.client_social_link,
  }));

  // Duplicate list to guarantee enough items for a seamless loop
  const firstSet = [...displayTestimonials, ...displayTestimonials];
  const marqueeItems = [...firstSet, ...firstSet];

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-transparent overflow-hidden"
    >
      <div className="max-w-[100vw] overflow-hidden">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16 container mx-auto px-4"
        >
          <motion.h2 variants={itemVariants} className="section-title">
            What Clients <span className="text-gradient">Say</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle mx-auto">
            Real success stories from businesses we've helped transform
          </motion.p>
        </motion.div>

        {/* Infinite slidable reviews moving left to right */}
        <div className="relative w-full py-4 mt-8">
          {/* Edge gradients for sleek overlay look */}
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[#020816] via-[#020816]/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[#020816] via-[#020816]/80 to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee-right hover:[animation-play-state:paused] gap-8 px-4">
            {marqueeItems.map((testimonial, idx) => (
              <div
                key={`${testimonial.id}-${idx}`}
                className="w-[350px] md:w-[420px] flex-shrink-0 card flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-red-500 text-xl">★</span>
                    ))}
                    {[...Array(5 - testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-red-500/40 text-xl">★</span>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-accent-500 mb-6 italic min-h-[72px]">"{testimonial.content}"</p>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-red-500/20">
                  <img
                    src={testimonial.image}
                    alt={testimonial.clientName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-accent-500">{testimonial.clientName}</p>
                      {testimonial.clientSocialLink && (
                        <a
                          href={testimonial.clientSocialLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-red-500 hover:text-red-400 transition-colors inline-flex items-center justify-center p-0.5 hover:scale-110 duration-200"
                          title="View Client Profile"
                        >
                          {getSocialIcon(testimonial.clientSocialLink)}
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-accent-600">
                      {testimonial.clientRole || ''}
                      {testimonial.clientRole && testimonial.clientCompany ? ' at ' : ''}
                      {testimonial.clientCompany || ''}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
