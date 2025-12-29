
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import TechStackSection from './components/TechStack';
import CoreTech from './components/CoreTech';
import Footer from './components/Footer';
import Background from './components/Background';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-blue-500/30 selection:text-blue-200">
      <Background />
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main className="relative z-10">
        <Hero />
        
        {/* Generous padding for section separation */}
        <section id="projects" className="py-40 md:py-64 px-6 md:px-12 lg:px-24">
          <div className="max-w-7xl mx-auto">
            <header className="mb-24 text-center">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-blue-500 font-bold tracking-[0.4em] uppercase text-xs mb-6 block"
              >
                Selected Work
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-black font-heading mb-8 leading-tight tracking-tight"
              >
                Shipped Websites
              </motion.h2>
              <motion.div 
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="h-1.5 w-40 bg-gradient-to-r from-blue-600 to-indigo-500 mx-auto rounded-full"
              />
            </header>
            <Projects />
          </div>
        </section>

        <section id="stack" className="py-40 md:py-64 px-6 md:px-12 lg:px-24 bg-slate-100/40 dark:bg-slate-900/40 backdrop-blur-2xl border-y border-white/5">
          <div className="max-w-7xl mx-auto">
             <header className="mb-24 text-center">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-indigo-500 font-bold tracking-[0.4em] uppercase text-xs mb-6 block"
              >
                Capabilities
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-black font-heading mb-8 leading-tight tracking-tight"
              >
                Technical Ecosystem
              </motion.h2>
              <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-xl font-medium">
                A robust foundation in data streaming, orchestration, and modern cloud architecture.
              </p>
            </header>
            <TechStackSection />
          </div>
        </section>

        <section className="py-40 md:py-64">
          <CoreTech />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
