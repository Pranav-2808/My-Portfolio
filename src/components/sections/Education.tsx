import React from 'react';
import { motion } from 'motion/react';
import { EDUCATION_DATA } from '../../constants';

export default function Education() {
  return (
    <section id="education" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display mb-4"
          >
            Academic Foundation
          </motion.h2>
          <div className="w-24 h-1 bg-brand-blue mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-panel p-10 rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 relative z-10">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold font-display text-white mb-2">{edu.degree}</h3>
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded bg-brand-blue/10 text-brand-blue text-[10px] font-mono tracking-widest uppercase">
                      Engineering
                    </span>
                    <span className="text-white/40 text-sm">{edu.status}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-display font-bold text-white/30">{edu.period}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-white/30 font-mono mb-6">Core Areas of Focus</h4>
                  <div className="flex flex-wrap gap-3">
                    {edu.focus.map(f => (
                      <span key={f} className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm white/70">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-end">
                  <p className="text-white/40 italic text-lg leading-relaxed border-l border-brand-blue/30 pl-6">
                    "{edu.note}"
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
