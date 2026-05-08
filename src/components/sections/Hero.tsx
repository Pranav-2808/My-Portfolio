import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { HERO_CONTENT } from '../../constants';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-bg-dark">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute inset-0 noise-overlay opacity-[0.03]" />
        
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <motion.div 
        style={{ y: y1, opacity }}
        className="container mx-auto px-6 relative z-10 text-center pt-24 md:pt-32"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md text-[10px] uppercase tracking-[0.3em] text-white/40 mb-10"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
          </span>
          Pranav Upasani — 2026 Developer
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-[9rem] font-bold font-display tracking-tight leading-[0.85] mb-10 text-white"
        >
          <span className="block italic font-light opacity-50 text-4xl md:text-5xl mb-4 tracking-normal">Engineering Excellence</span>
          I build scalable <br className="hidden md:block"/> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-purple to-brand-blue bg-[length:200%_auto] animate-[gradient_8s_linear_infinite] text-glow">systems,</span> 
          <br className="hidden md:block"/>
          not just <span className="italic font-light text-white/30">websites.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="max-w-xl mx-auto text-lg md:text-xl text-white/40 font-light leading-relaxed mb-16"
        >
          {HERO_CONTENT.subtext}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a 
            href="#projects"
            data-cursor-text="EXPLORE"
            className="group relative px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-[10px] rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 interactive"
          >
            <div className="relative z-10 flex items-center gap-3">
              View Showcase
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </div>
            <div className="absolute inset-0 bg-brand-blue scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 transition-timing-[cubic-bezier(0.19,1,0.22,1)]" />
          </a>
          
          <a 
            href="#contact"
            data-cursor-text="CHAT"
            className="px-10 py-5 border border-white/10 hover:border-white/30 glass-panel transition-all hover:scale-105 active:scale-95 rounded-full uppercase tracking-widest text-[10px] text-white/60 hover:text-white interactive"
          >
            Initiate Contact
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/30 font-mono">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-blue to-transparent" />
      </motion.div>
    </section>
  );
}
