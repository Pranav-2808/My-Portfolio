import React from 'react';
import { motion } from 'motion/react';
import { BEYOND_CODE } from '../../constants';

export default function BeyondCode() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-display mb-6">Beyond Code</h2>
          <p className="text-white/40 max-w-xl mx-auto">Staying active, inspired, and creative outside the terminal.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BEYOND_CODE.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              data-cursor-text={item.title === 'Table Tennis' ? 'SMASH' : item.title === 'Tabla' ? 'RHYTHM' : item.title === 'Sports' ? 'PLAY' : 'ROAM'}
              className="glass-panel p-10 rounded-3xl text-center flex flex-col items-center group interactive"
            >
              <div className="text-6xl mb-8 group-hover:scale-125 transition-transform duration-500">{item.icon}</div>
              <h3 className="text-2xl font-display font-bold mb-2">{item.title}</h3>
              {item.desc && <p className="text-white/40 text-sm font-mono tracking-widest uppercase">{item.desc}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
