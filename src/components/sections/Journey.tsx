import React from 'react';
import { motion } from 'motion/react';
import { JOURNEY_CONTENT } from '../../constants';

export default function Journey() {
  return (
    <section id="journey" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold font-display mb-12 flex flex-col">
              <span className="text-brand-blue text-sm uppercase tracking-[0.3em] font-mono mb-4">The Story</span>
              Building With Intent
            </h2>
            
            <div className="space-y-8 text-xl md:text-2xl text-white/70 leading-relaxed font-light">
              <p>{JOURNEY_CONTENT.text}</p>
              <p className="text-white font-medium border-l-2 border-brand-blue pl-6 py-2 bg-brand-blue/5">
                {JOURNEY_CONTENT.approach}
              </p>
              <p>{JOURNEY_CONTENT.philosophy}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative"
          >
            <div className="aspect-square relative flex items-center justify-center">
              {/* Abstract Visual Representing Discipline/Structure */}
              <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-8 border border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute inset-20 border border-brand-blue/20 rounded-full animate-[spin_25s_linear_infinite]" />
              
              <div className="relative z-10 glass-panel p-12 rounded-2xl max-w-sm text-center">
                <div className="text-5xl font-display font-bold mb-4 text-glow">2026</div>
                <div className="text-white/40 text-sm uppercase tracking-widest font-mono">Passing Year</div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-lg">
                    <div className="text-xl font-bold">15+</div>
                    <div className="text-[10px] text-white/30 uppercase">Projects</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <div className="text-xl font-bold">1000+</div>
                    <div className="text-[10px] text-white/30 uppercase">Commit hours</div>
                  </div>
                </div>
              </div>

              {/* Floating accents */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute top-10 right-10 w-20 h-20 glass-panel rotate-12 rounded-xl flex items-center justify-center text-2xl"
              >
                ☕
              </motion.div>
              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ repeat: Infinity, duration: 5 }}
                className="absolute bottom-10 left-10 w-16 h-16 glass-panel -rotate-12 rounded-xl flex items-center justify-center text-xl"
              >
                💻
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
