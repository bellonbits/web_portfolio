
import React from 'react';
import { motion } from 'framer-motion';
import { TECH_STACK, TECH_ICONS } from '../constants';
import { TechCategory } from '../types';

const TechStackSection: React.FC = () => {
  const categories = Object.keys(TECH_STACK) as TechCategory[];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {categories.map((cat, index) => (
        <motion.div
          key={cat}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.05 }}
          className="glass rounded-3xl p-6 border border-white/5 hover:border-indigo-500/30 transition-all group"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform">
              {TECH_ICONS[cat]}
            </div>
            <h4 className="font-heading font-bold capitalize text-sm tracking-widest text-slate-500 dark:text-slate-400">
              {cat.replace(/_/g, ' ')}
            </h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK[cat].map(tech => (
              <span 
                key={tech}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-sm font-medium transition-colors hover:text-indigo-500 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TechStackSection;
