import React from 'react';
import { motion } from 'motion/react';
import { WORK_ETHIC } from '../../constants';

export default function Mindset() {
  return (
    <section className="py-32 bg-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-7xl font-bold font-display mb-12 tracking-tight leading-none"
            >
              How I <br/> <span className="text-brand-blue">Operate.</span>
            </motion.h2>
            
            <div className="space-y-6">
              {WORK_ETHIC.items.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-sm font-mono text-white/30 group-hover:border-brand-blue group-hover:text-brand-blue transition-all">
                    0{i + 1}
                  </div>
                  <span className="text-2xl md:text-3xl font-light text-white/70 group-hover:text-white transition-colors">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            {WORK_ETHIC.quotes.map((quote, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.2 }}
                className={`p-10 rounded-2xl ${quote.highlighted ? 'glass-panel bg-brand-blue/10 border-brand-blue/30' : 'bg-white/5 border border-white/5'} transition-all hover:-translate-y-2`}
              >
                <p className={`text-4xl md:text-5xl font-display font-bold tracking-tight ${quote.highlighted ? 'text-white text-glow' : 'text-white/20'}`}>
                  {quote.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
