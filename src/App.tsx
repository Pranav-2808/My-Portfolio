/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import Journey from './components/sections/Journey';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Education from './components/sections/Education';
import Mindset from './components/sections/Mindset';
import BeyondCode from './components/sections/BeyondCode';
import Contact from './components/sections/Contact';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative selection:bg-brand-blue selection:text-white overflow-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Preloader onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.main
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* Background elements */}
            <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-full bg-bg-dark" />
              <div className="absolute top-[20%] left-[-10%] w-[50%] h-[50%] bg-brand-blue/5 rounded-full blur-[120px]" />
              <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] bg-brand-purple/5 rounded-full blur-[120px]" />
            </div>

            {/* Scroll Progress Bar */}
            <motion.div
              className="fixed top-0 left-0 right-0 h-1 bg-brand-blue z-[200] origin-left"
              style={{ scaleX }}
            />

            <CustomCursor />
            <Navbar />
            
            <Hero />
            <Journey />
            <Skills />
            <Projects />
            <Education />
            <Mindset />
            <BeyondCode />
            <Contact />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
