import { useState } from 'react';
import { motion } from 'motion/react';
import { skillGroups } from '../data';
import { ArrowRight, Code, Database, ChevronDown } from 'lucide-react';

export default function WhatIDo() {
  const [activeIdx, setActiveIdx] = useState<number | null>(0); // Default first one is active

  const handleToggle = (idx: number) => {
    setActiveIdx(activeIdx === idx ? null : idx);
  };

  return (
    <section className="relative py-20 bg-bg-dark border-b border-border-dark/40 grid-pattern">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col gap-3 mb-16">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-[1px] bg-primary" />
            <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">
              What I Offer
              </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            My Focus & <span className="text-primary text-glow">Engineering Core</span>
          </h2>
        </div>

        {/* Dynamic Dual Expandable Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {skillGroups.map((group, idx) => {
            const isActive = activeIdx === idx;
            const isSibling = activeIdx !== null && activeIdx !== idx;

            return (
              <motion.div
                key={group.category}
                layout
                onClick={() => handleToggle(idx)}
                data-cursor="pointer"
                className={`group relative p-8 md:p-10 rounded-2xl border cursor-pointer select-none transition-all duration-500 flex flex-col justify-between ${
                  isActive
                    ? 'border-primary/50 bg-[#111116]/80 shadow-[0_0_20px_rgba(200,191,255,0.06)]'
                    : isSibling
                    ? 'border-border-dark/40 bg-[#070709]/40 opacity-50 hover:opacity-80'
                    : 'border-border-dark bg-[#0f0f13]/60 hover:border-primary/30'
                }`}
              >
                {isActive && (
                  <>
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary rounded-tl-sm" />
                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary rounded-tr-sm" />
                    <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary rounded-bl-sm" />
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary rounded-br-sm" />
                  </>
                )}

                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-widest text-[#a194f7]/80 bg-[#111116]/90 border border-border-dark px-3 py-1 rounded">
                      {group.category}
                    </span>
                    {idx === 0 ? (
                      <Code className={`w-5 h-5 transition-transform duration-500 ${isActive ? 'text-primary scale-110 rotate-12' : 'text-gray-500'}`} />
                    ) : (
                      <Database className={`w-5 h-5 transition-transform duration-500 ${isActive ? 'text-primary scale-110 rotate-12' : 'text-gray-500'}`} />
                    )}
                  </div>

                  <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight mt-2">
                    {group.subCategory}
                  </h3>

                  <p className="font-sans text-gray-300 font-light text-sm md:text-base leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-4">
                  <div className="h-[1px] bg-gradient-to-r from-border-dark/60 via-border-dark to-transparent" />
                  <span className="font-mono text-[10px] tracking-widest text-gray-500 font-bold uppercase block">
                    Skillset & Tools
                  </span>
                  
                  <div className="flex flex-wrap gap-2">
                    {group.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`font-mono text-[11px] px-2.5 py-1 rounded-md transition-colors duration-300 ${
                          isActive
                            ? 'bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20'
                            : 'bg-card-dark border border-border-dark text-gray-400'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-end mt-4">
                    <motion.div
                      animate={{ rotate: isActive ? 180 : 0 }}
                      className={`p-1.5 rounded-full border transition-colors duration-300 ${isActive ? 'border-primary text-primary' : 'border-border-dark text-gray-500'}`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
