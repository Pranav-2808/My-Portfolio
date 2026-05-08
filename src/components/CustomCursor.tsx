import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cursorType, setCursorType] = useState('default');
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest('.interactive') as HTMLElement;
      
      if (interactive) {
        setCursorType('hover');
        const text = interactive.getAttribute('data-cursor-text');
        if (text) {
          setCursorText(text);
          setCursorType('text');
        }
      } else {
        setCursorType('default');
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-brand-blue/30 pointer-events-none z-[9999] hidden md:flex items-center justify-center overflow-hidden mix-blend-difference"
        animate={{
          x: mousePos.x,
          y: mousePos.y,
          width: cursorType === 'text' ? 80 : cursorType === 'hover' ? 60 : 32,
          height: cursorType === 'text' ? 80 : cursorType === 'hover' ? 60 : 32,
          translateX: cursorType === 'text' ? -40 : cursorType === 'hover' ? -30 : -16,
          translateY: cursorType === 'text' ? -40 : cursorType === 'hover' ? -30 : -16,
          backgroundColor: cursorType === 'hover' ? 'rgba(14, 165, 233, 0.15)' : 'transparent',
          borderColor: cursorType === 'hover' ? 'rgba(14, 165, 233, 0.5)' : 'rgba(14, 165, 233, 0.3)',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.6 }}
      >
        <AnimatePresence mode="wait">
          {cursorType === 'text' && (
            <motion.span
              key={cursorText}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-[10px] font-bold text-brand-blue tracking-[0.2em] uppercase"
            >
              {cursorText}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 rounded-full bg-brand-blue pointer-events-none z-[9999] hidden md:block"
        animate={{
          x: mousePos.x - 2,
          y: mousePos.y - 2,
          scale: cursorType !== 'default' ? 0 : 1
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 1000, mass: 0.1 }}
      />
    </>
  );
}
