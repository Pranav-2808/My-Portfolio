import React from 'react';
import { motion } from 'motion/react';
import { CONTACT_DATA } from '../../constants';
import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const handleContactClick = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0ea5e9', '#8b5cf6', '#ffffff']
    });
  };

  return (
    <section id="contact" className="py-32 pb-48 relative overflow-hidden bg-bg-dark">
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto glass-panel p-12 md:p-32 rounded-[4rem] relative overflow-hidden text-center border-white/5">
          {/* Animated Background Elements */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            <span className="text-brand-blue font-mono tracking-[0.5em] uppercase text-[10px] mb-8 block">The Final Link</span>
            <h2 className="text-5xl md:text-9xl font-bold font-display mb-12 tracking-tighter leading-[0.8] text-white">
              Let's craft <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-purple to-brand-blue bg-[length:200%_auto] animate-[gradient_8s_linear_infinite] italic font-light">impact.</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/30 font-light mb-20 max-w-2xl mx-auto italic leading-relaxed">
              "{CONTACT_DATA.tagline}"
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-10">
              <a 
                href={`mailto:${CONTACT_DATA.email}`}
                onClick={handleContactClick}
                data-cursor-text="SAY HI"
                className="group relative flex items-center gap-6 text-2xl md:text-3xl font-display font-bold text-white hover:text-brand-blue transition-all px-12 py-6 glass-panel rounded-full interactive overflow-hidden"
              >
                <div className="relative z-10 flex items-center gap-4">
                  <Mail className="w-8 h-8" />
                  Say Hello
                  <ArrowUpRight className="w-6 h-6 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <div className="absolute inset-0 bg-white/[0.05] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8 pt-24 mt-24 border-t border-white/5">
              <motion.a 
                href={CONTACT_DATA.linkedin} 
                target="_blank"
                whileHover={{ y: -3, color: '#fff' }}
                className="flex items-center gap-3 text-white/30 transition-all font-mono text-[10px] uppercase tracking-[0.3em]"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </motion.a>
              <motion.a 
                href={CONTACT_DATA.github} 
                target="_blank"
                whileHover={{ y: -3, color: '#fff' }}
                className="flex items-center gap-3 text-white/30 transition-all font-mono text-[10px] uppercase tracking-[0.3em]"
              >
                <Github className="w-4 h-4" />
                Github
              </motion.a>
              <div className="flex items-center gap-3 text-white/10 font-mono text-[10px] uppercase tracking-[0.3em]">
                Based in India
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-32 text-center flex flex-col items-center gap-6">
          <div className="w-px h-16 bg-gradient-to-b from-brand-blue to-transparent" />
          <div className="text-white/20 text-[9px] font-mono uppercase tracking-[0.8em]">
            PRANAV UPASANI — ARCHITECTING THE FUTURE © 2026
          </div>
        </div>
      </div>
    </section>
  );
}
