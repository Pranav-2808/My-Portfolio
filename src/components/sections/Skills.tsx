import React from 'react';
import { motion } from 'motion/react';
import { SKILLS_DATA } from '../../constants';

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative bg-bg-dark">
      <div className="absolute inset-0 grid-pattern opacity-5 pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-32">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-blue font-mono tracking-[0.4em] uppercase text-[10px] mb-6 block"
          >
            Core Competencies
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-bold font-display text-white tracking-tighter"
          >
            Technical <span className="italic font-light text-white/20 text-glow">Mastery.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {SKILLS_DATA.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: groupIndex * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Category Header */}
              <div className="mb-10 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <h3 className="text-white text-xs font-bold uppercase tracking-[0.3em] font-display">
                  {group.category}
                </h3>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <div className="glass-panel p-10 rounded-[2.5rem] bg-white/[0.01] border-white/5 group-hover:border-brand-blue/20 transition-all duration-700 shadow-none hover:shadow-[0_0_50px_rgba(14,165,233,0.05)]">
                <div className="grid gap-8">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="flex items-center gap-5 group/skill">
                      <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center group-hover/skill:bg-brand-blue group-hover/skill:text-white transition-all duration-500 group-hover/skill:scale-110 group-hover/skill:-rotate-6">
                        {skill.icon}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[13px] font-bold text-white/50 group-hover/skill:text-white transition-colors tracking-wide">
                          {skill.name}
                        </span>
                        <div className="h-[1px] w-0 bg-brand-blue transition-all duration-500 group-hover/skill:w-full mt-1 opacity-40" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Orbit Visualization Mockups */}
        <div className="mt-32 relative h-[400px] flex items-center justify-center md:hidden lg:flex hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-96 h-96 border border-white/5 rounded-full" />
            <div className="w-[600px] h-[600px] border border-white/5 rounded-full" />
          </div>
          <div className="relative w-48 h-48 rounded-full glass-panel flex flex-col items-center justify-center text-center p-6 bg-brand-blue/10 border-brand-blue/30 shadow-[0_0_100px_rgba(14,165,233,0.2)]">
            <div className="text-brand-blue mb-2">
              <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <span className="text-xs uppercase tracking-widest font-mono text-white/60 leading-tight">System<br/>Architect</span>
          </div>
        </div>
      </div>
    </section>
  );
}
