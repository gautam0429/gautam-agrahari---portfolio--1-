import { useRef } from 'react';
import { motion } from 'motion/react';
import { projectsList } from '../data';
import { Layers, ArrowRight, Shield, Award, ExternalLink } from 'lucide-react';

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <motion.section 
      id="work" 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative py-20 bg-[#070709] border-b border-border-dark/40 overflow-hidden grid-pattern"
    >
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col gap-3 mb-16">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-[1px] bg-primary" />
            <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">
              My Works
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-none">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-dark to-accent">Projects</span>
            </h2>
            <p className="font-mono text-[10px] uppercase text-gray-500 tracking-widest hidden sm:block">
              Desktop slider available →
            </p>
          </div>
        </div>

        <div 
          ref={containerRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x scrollbar-thin scrollbar-thumb-primary/20 scroll-smooth pr-4"
          style={{ scrollbarWidth: 'thin' }}
        >
          {projectsList.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="min-w-[290px] sm:min-w-[420px] max-w-[460px] snap-center bg-card-dark/45 border border-border-dark/80 rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-primary/35 transition-all duration-300 relative group shadow-2xl"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-display font-black text-4xl text-primary/10 group-hover:text-primary/20 transition-colors duration-300">
                    {project.number}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    {project.url && (
                      <a 
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="pointer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-bold bg-primary/15 hover:bg-primary/25 text-primary border border-primary/20 hover:border-primary/40 rounded-full transition-all duration-300"
                      >
                        <span>LIVE</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    )}
                    <span className="font-mono text-[10px] text-gray-400 bg-black/60 border border-border-dark px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {project.period.includes('|') ? project.period.split('|')[1].trim() : project.period}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight group-hover:text-primary transition-colors duration-300 leading-snug">
                    {project.title}
                  </h3>
                  
                  <span className="font-mono text-[10.5px] font-bold text-accent tracking-widest uppercase">
                    {project.period.includes('|') ? project.period.split('|')[0].trim() : 'Project'}
                  </span>
                </div>

                {project.role && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-primary/20 bg-primary/5 text-primary text-xs font-mono rounded-md w-fit mt-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>{project.role}</span>
                  </div>
                )}

                <div className="flex flex-col gap-2.5 mt-4">
                  {project.bullets.map((bullet, i) => (
                    <p key={i} className="font-sans text-gray-300 leading-relaxed text-[13px] font-light text-justify">
                      {bullet}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <div className="h-[1px] bg-border-dark/40 mb-4" />
                <span className="font-mono text-[9px] font-bold text-gray-500 uppercase tracking-widest block mb-1.5">
                  Tech Stack Used
                </span>
                <span className="font-mono text-xs text-[#a194f7]/90 leading-tight">
                  {project.techStack}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}
