
import React from 'react';
import { motion } from 'framer-motion';
import { CORE_TECH } from '../constants';

const CoreTech: React.FC = () => {
  return (
    <section id="core-tech" className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black font-heading mb-6"
          >
            Core Technologies
          </motion.h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Deep specialized proficiency in the technologies that power modern distributed data systems and high-scale web platforms.
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {CORE_TECH.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-4 group"
            >
              <div className={`w-24 h-24 rounded-3xl glass flex items-center justify-center ${tech.color} shadow-lg group-hover:scale-110 group-hover:shadow-blue-500/20 transition-all duration-300 border border-white/10`}>
                {tech.icon}
              </div>
              <span className="font-bold text-sm uppercase tracking-widest text-slate-400 group-hover:text-slate-100 transition-colors">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreTech;
