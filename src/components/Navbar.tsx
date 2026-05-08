import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Github, Linkedin } from 'lucide-react';
import { CONTACT_DATA } from '../constants';
import { cn } from '../lib/utils';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ['hero', 'journey', 'skills', 'projects', 'education', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const navLinks = [
    { name: 'Journey', href: '#journey', id: 'journey' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Contact', href: '#contact', id: 'contact' }
  ];

  return (
    <nav className={cn(
      'fixed top-0 inset-x-0 z-[100] transition-all duration-700 ease-in-out',
      scrolled ? 'py-4' : 'py-10'
    )}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.a 
          href="#hero"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl md:text-2xl font-display font-bold tracking-tighter text-white"
        >
          P<span className="text-brand-blue">.</span>UPASANI
        </motion.a>

        {/* Desktop Links - Floating Island Style */}
        <div className={cn(
          "hidden md:flex items-center gap-2 p-1.5 rounded-full transition-all duration-500",
          scrolled ? "glass-panel bg-white/[0.03] backdrop-blur-2xl" : "bg-transparent"
        )}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "relative px-5 py-2 text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-300 rounded-full",
                activeSection === link.id ? "text-white" : "text-white/40 hover:text-white/70"
              )}
            >
              {activeSection === link.id && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-white/10 rounded-full z-[-1]"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <div className="h-4 w-px bg-white/10 mx-2" />
          <div className="flex items-center gap-2">
            <a href={CONTACT_DATA.github} target="_blank" className="p-2.5 glass-panel rounded-full hover:bg-white/10 transition-all hover:scale-110 active:scale-95">
              <Github className="w-4 h-4 text-white/50" />
            </a>
            <a href={CONTACT_DATA.linkedin} target="_blank" className="p-2.5 glass-panel rounded-full hover:bg-white/10 transition-all hover:scale-110 active:scale-95">
              <Linkedin className="w-4 h-4 text-white/50" />
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-3 glass-panel rounded-xl text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[101] bg-bg-dark/98 backdrop-blur-3xl flex flex-col items-center justify-center gap-12 md:hidden"
          >
            <button className="absolute top-10 right-8 p-4 text-white" onClick={() => setIsOpen(false)}>
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-5xl font-display font-bold tracking-tighter transition-all",
                    activeSection === link.id ? "text-brand-blue" : "text-white/40"
                  )}
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="mt-12 flex gap-8">
               <a href={CONTACT_DATA.github} className="text-white/40 hover:text-white transition-colors">
                 <Github className="w-8 h-8" />
               </a>
               <a href={CONTACT_DATA.linkedin} className="text-white/40 hover:text-white transition-colors">
                 <Linkedin className="w-8 h-8" />
               </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
