
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
      {PROJECTS.map((project, index) => (
        <ProjectCard key={project.name} project={project} index={index} />
      ))}
    </div>
  );
};

const ProjectCard: React.FC<{ project: typeof PROJECTS[0], index: number }> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10 }}
      className="group relative flex flex-col glass rounded-3xl overflow-hidden p-8 transition-all hover:shadow-2xl hover:shadow-blue-500/10 border border-white/5 dark:border-white/5"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex justify-between items-start mb-6">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-blue-500">
          <ExternalLink size={24} />
        </div>
        <a 
          href={project.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-2 rounded-full hover:bg-blue-500 hover:text-white transition-colors"
        >
          <ArrowUpRight size={24} />
        </a>
      </div>

      <h3 className="text-2xl font-bold font-heading mb-3 transition-colors group-hover:text-blue-500">
        {project.name}
      </h3>
      
      <p className="text-slate-600 dark:text-slate-400 mb-8 flex-grow leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {project.tags.map(tag => (
          <span 
            key={tag} 
            className="px-3 py-1 rounded-full bg-slate-200/50 dark:bg-slate-800/50 text-xs font-medium border border-slate-300/30 dark:border-slate-700/30"
          >
            {tag}
          </span>
        ))}
      </div>

      <a 
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-4 text-center font-bold text-sm uppercase tracking-widest border border-blue-500/20 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all group-hover:border-blue-600"
      >
        Explore Live Site
      </a>
    </motion.div>
  );
};

export default Projects;
