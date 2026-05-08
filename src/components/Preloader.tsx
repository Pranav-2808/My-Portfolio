import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return 100;
        }
        return prev + Math.floor(Math.random() * 5) + 1;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] bg-bg-dark flex flex-col items-center justify-center overflow-hidden"
      exit={{ y: '-100%' }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute inset-0 grid-pattern opacity-10" />
      <div className="absolute inset-0 noise-overlay opacity-5" />
      
      <div className="relative">
        <motion.div 
          className="text-[12rem] md:text-[20rem] font-display font-bold text-white tracking-tighter opacity-[0.02]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.02 }}
        >
          P
        </motion.div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <motion.div 
              className="text-4xl md:text-6xl font-display font-bold text-white tracking-tighter mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              PRANAV<span className="text-brand-blue">.</span>
            </motion.div>
            <div className="w-64 h-[1px] bg-white/5 relative overflow-hidden">
              <motion.div 
                className="absolute inset-0 bg-brand-blue shadow-[0_0_15px_rgba(14,165,233,0.5)]"
                style={{ scaleX: percent / 100, transformOrigin: 'left' }}
              />
            </div>
            <div className="mt-4 font-mono text-[10px] text-white/20 tracking-[0.4em] uppercase">
              System Loading • {percent}%
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
