import React from 'react';
import { motion } from 'framer-motion';
import { containerVariants, itemVariants } from '../../utils/animations';
import { useUIStore } from '../../context/store';

const AboutSection = () => {
  const { aboutHeading, aboutDescription, aboutSpecialties } = useUIStore();

  return (
    <section className="py-20 md:py-32 bg-transparent">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="max-w-4xl mx-auto text-center"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl font-bold mb-4 text-accent-500"
            dangerouslySetInnerHTML={{ __html: aboutHeading }}
          />
          <motion.p
            variants={itemVariants}
            className="text-lg text-accent-600 mb-6"
            dangerouslySetInnerHTML={{ __html: aboutDescription }}
          />
 
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {aboutSpecialties.map((item) => (
              <div key={item} className="p-6 glass-effect rounded-2xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_30px_rgba(0,0,0,0.5)]">
                <p className="font-semibold text-primary-500">{item}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
