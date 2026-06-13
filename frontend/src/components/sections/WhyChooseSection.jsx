import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInViewAnimation } from '../../hooks/useAnimation';
import { containerVariants, itemVariants } from '../../utils/animations';
import { useBenefitsStore, useUIStore } from '../../context/store';

const WhyChooseSection = () => {
  const { ref, inView } = useInViewAnimation();
  const { benefits, fetchBenefits } = useBenefitsStore();
  const { whyWorkTitle, whyWorkSubtitle, fetchLogoSettings } = useUIStore();

  useEffect(() => {
    fetchBenefits();
    fetchLogoSettings();
  }, [fetchBenefits, fetchLogoSettings]);

  return (
    <section ref={ref} className="py-20 md:py-32 bg-transparent text-accent-500">
      <div className="container mx-auto px-4">
        <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="text-center mb-16">
          <motion.h2
            variants={itemVariants}
            className="text-4xl font-bold mb-4"
            dangerouslySetInnerHTML={{ __html: whyWorkTitle }}
          />
          <motion.p
            variants={itemVariants}
            className="max-w-3xl mx-auto text-accent-600"
            dangerouslySetInnerHTML={{ __html: whyWorkSubtitle }}
          />
        </motion.div>
 
        <motion.div variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <motion.div key={benefit.id || benefit.title} variants={itemVariants} className="card">
              <h3 className="text-xl font-semibold mb-3 text-primary-500">{benefit.title}</h3>
              <p className="text-accent-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
