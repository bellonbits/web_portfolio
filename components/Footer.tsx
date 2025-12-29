
import React from 'react';
import { Github, Linkedin, Twitter, Mail, ArrowUpCircle } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-20 border-t border-slate-200 dark:border-slate-800 px-6 md:px-12 lg:px-24 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="text-center md:text-left">
          <h3 className="text-3xl font-black font-heading mb-2">
            Peter Gatitu<span className="text-blue-500">.</span>
          </h3>
          <p className="text-slate-500 text-sm font-medium tracking-widest uppercase">
            Web Developer & Systems Architect
          </p>
        </div>

        <div className="flex gap-6">
          <a 
            href="https://github.com/bellonbits" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-4 rounded-2xl glass text-slate-400 hover:text-blue-500 hover:scale-110 transition-all border border-white/10" 
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a 
            href="https://ke.linkedin.com/in/petergat2" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-4 rounded-2xl glass text-slate-400 hover:text-blue-500 hover:scale-110 transition-all border border-white/10" 
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a 
            href="https://x.com/gatitu_mwangi" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-4 rounded-2xl glass text-slate-400 hover:text-blue-500 hover:scale-110 transition-all border border-white/10" 
            aria-label="X"
          >
            <Twitter size={24} />
          </a>
          <a 
            href="mailto:petergatitu61@gmail.com" 
            className="p-4 rounded-2xl glass text-slate-400 hover:text-blue-500 hover:scale-110 transition-all border border-white/10" 
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </div>

        <div className="flex flex-col items-center md:items-end gap-6">
          <div className="flex items-center gap-4">
             <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-500 hover:text-blue-400 transition-colors"
            >
              Back to Top
              <ArrowUpCircle size={28} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em] font-bold opacity-60">
            &copy; {currentYear} Peter Gatitu. Built with React & Three.js.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
