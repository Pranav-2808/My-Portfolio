import React from 'react';
import { motion } from 'motion/react';
import { PROJECTS_DATA } from '../../constants';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative bg-bg-dark">
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-blue font-mono tracking-[0.3em] uppercase text-sm"
            >
              Exhibition
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-7xl font-bold font-display mt-4 leading-tight text-white"
            >
              Engineered <br/><span className="text-white/20 italic">for humans.</span>
            </motion.h2>
          </div>
          <div className="pb-4">
            <p className="text-white/40 max-w-xs text-sm font-light leading-relaxed font-mono uppercase tracking-widest text-[10px]">
              Scalable Java Systems <br/> Built with Precision.
            </p>
          </div>
        </div>

        <div className="space-y-40">
          {PROJECTS_DATA.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}
            >
              {/* Project Image */}
              <div className="w-full lg:w-3/5 group interactive" data-cursor-text="SHOWCASE">
                <div className="relative aspect-video overflow-hidden rounded-3xl bg-white/[0.02] border border-white/5 transition-all duration-700 hover:border-brand-blue/20">
                  <motion.img 
                    src={project.image} 
                    alt={project.title}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-70 transition-opacity duration-1000 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Tech Badges on Image */}
                  <div className="absolute top-6 left-6 flex gap-2">
                    {project.tech.slice(0, 1).map(t => (
                      <span key={t} className="px-3 py-1 rounded bg-white/10 backdrop-blur-md text-[10px] font-mono text-white/60 border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="w-full lg:w-2/5">
                <div className="text-xs font-mono text-brand-blue mb-4 uppercase tracking-[0.4em]">Project 0{index + 1}</div>
                <h3 className="text-3xl md:text-5xl font-bold font-display mb-6 text-white leading-tight">{project.title}</h3>
                
                <div className="space-y-6 mb-10">
                  <p className="text-white/60 leading-relaxed text-lg font-light">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="px-3 py-1 rounded-full border border-white/5 bg-white/[0.03] text-[9px] font-mono text-white/30 uppercase tracking-widest">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 py-8 border-y border-white/5">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-brand-blue font-mono mb-3">Context</h4>
                    <p className="text-[13px] text-white/40 leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-brand-blue font-mono mb-3">Impact</h4>
                    <p className="text-[13px] text-white/40 leading-relaxed">{project.solution}</p>
                  </div>
                </div>

                <div className="mt-10 flex gap-6">
                  <a href="#" data-cursor-text="GITHUB" className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors group interactive">
                    Source Code
                    <Github className="w-4 h-4 transition-transform group-hover:rotate-12" />
                  </a>
                  <a href="#" data-cursor-text="LIVE" className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-white transition-all group interactive">
                    Live Demo
                    <ExternalLink className="w-4 h-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
