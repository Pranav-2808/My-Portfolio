import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ACHIEVEMENTS_DATA } from '../../constants';
import { X } from 'lucide-react';

export default function Achievements() {
  const [selectedAchievement, setSelectedAchievement] = useState<string | null>(null);

  return (
    <section id="achievements" className="py-32 relative bg-bg-dark">
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-24">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-blue font-mono tracking-[0.3em] uppercase text-sm"
          >
            Recognition
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-bold font-display mt-4 leading-tight text-white"
          >
            My <span className="text-white/20 italic">Achievements.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {ACHIEVEMENTS_DATA.map((achievement) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, margin: "-100px" }}
              className="glass-panel p-8 rounded-3xl border border-white/5 cursor-pointer interactive"
              data-cursor-text="VIEW"
              onClick={() => setSelectedAchievement(achievement.image)}
            >
              <h3 className="text-xl font-bold font-display text-white mb-4">{achievement.title}</h3>
              <p className="text-white/60 text-sm">Click to view achievement</p>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[2000] flex items-center justify-center p-4"
            onClick={() => setSelectedAchievement(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="relative max-w-4xl max-h-[90vh] overflow-hidden rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the image itself
            >
              <img
                src={selectedAchievement}
                alt="Achievement"
                className="w-full h-full object-contain"
              />
              <button
                className="absolute top-4 right-4 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
                onClick={() => setSelectedAchievement(null)}
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}