import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { containerVariants, itemVariants } from '../../utils/animations';
import { useSkillsStore } from '../../context/store';

const SkillsSection = () => {
  const { skills, fetchSkills } = useSkillsStore();

  useEffect(() => {
    fetchSkills();
  }, []);

  const defaultGroups = [
    { title: 'Marketing & Branding', items: ['Digital Marketing', 'SEO', 'Brand Strategy', 'Social Media'] },
    { title: 'Development', items: ['HTML', 'CSS', 'JavaScript', 'WordPress'] },
    { title: 'Analytics', items: ['SQL', 'Python', 'Tableau', 'Excel'] },
    { title: 'Creative', items: ['Photoshop', 'Illustrator', 'Premiere Pro', 'Figma'] },
    { title: 'Automation', items: ['Make', 'Gallabox', 'n8n'] },
  ];

  const getGroupedSkills = () => {
    if (!skills || skills.length === 0) return defaultGroups;

    const grouped = {};
    skills.forEach((s) => {
      const cat = s.category || 'Other';
      if (!grouped[cat]) {
        grouped[cat] = [];
      }
      grouped[cat].push(s.name);
    });

    return Object.keys(grouped).map((cat) => ({
      title: cat,
      items: grouped[cat]
    }));
  };

  const groups = getGroupedSkills();

  return (
    <section className="py-16 md:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" className="max-w-5xl mx-auto">
          <motion.h3 variants={itemVariants} className="text-3xl font-bold mb-6 text-center text-accent-500">Professional Skills</motion.h3>
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.map((g) => (
              <div key={g.title} className="card">
                <h4 className="font-semibold mb-3 text-primary-500">{g.title}</h4>
                <ul className="text-sm text-accent-600 space-y-1.5">
                  {g.items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary-500 rounded-full"></span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
