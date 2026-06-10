import { motion } from 'motion/react';
import { ArrowDown, Mail, Award } from 'lucide-react';
import { name, email } from '../data';
import InteractiveCharacter from './InteractiveCharacter';

export default function Hero() {
  const firstName = name.split(' ')[0].toUpperCase();
  const lastName = name.split(' ')[1].toUpperCase();

  return (
    <section className="relative min-h-screen pt-24 pb-12 flex flex-col justify-between overflow-hidden bg-bg-dark grid-pattern">
      <div className="absolute top-1/4 left-10 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-[450px] h-[450px] rounded-full bg-primary-dark/5 blur-[140px] pointer-events-none" />
      
      <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-border-dark/60 to-transparent" />

      <div className="container mx-auto px-6 md:px-12 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center justify-center">
          
          {/* LEFT COLUMN: Large name greeting */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-4 flex flex-col gap-2 z-10"
          >
            <span className="font-mono text-xs sm:text-sm tracking-[0.25em] text-[#9182f9] text-glow font-bold uppercase">
              Hello! I'm
            </span>
            <h1 className="font-sans font-black text-4xl sm:text-5xl xl:text-7xl text-white leading-none tracking-tighter">
              {firstName}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-dark to-accent hover:opacity-90 transition-opacity">
                {lastName}
              </span>
            </h1>
          </motion.div>

          {/* CENTER COLUMN: Interactive 3D Character */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
            className="lg:col-span-4 flex justify-center items-center z-20"
          >
            <InteractiveCharacter />
          </motion.div>

          {/* RIGHT COLUMN: Stack titles & Physics orb */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-4 flex flex-col justify-center items-start lg:items-end lg:text-right gap-4 z-10"
          >
            <div className="flex flex-col lg:items-end">
              <span className="font-mono text-xs tracking-[0.2em] text-gray-400 font-bold uppercase mb-1">
                A Creative
              </span>
              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl xl:text-5xl text-white tracking-tighter uppercase leading-none">
                <span className="text-primary text-glow font-black">FULL STACK WEB</span>
                <br />
                <span className="text-gray-300 font-bold">Developer</span>
              </h2>
            </div>

            <div className="relative w-full lg:w-48 h-20 bg-card-dark/40 border border-border-dark rounded-xl flex items-center justify-between px-4 overflow-hidden group hover:border-primary/20 transition-all duration-300">
               <div className="flex flex-col text-left">
                <span className="font-mono text-[9px] text-[#9182f9] font-bold tracking-widest uppercase">CORE EXPERTISE</span>
                <span className="font-sans text-[11px] text-gray-400">MERN Stack & Systems</span>
              </div>
              
              <motion.div 
                animate={{
                  y: [-8, 8, -8],
                  boxShadow: [
                    "0 0 12px #c8bfff",
                    "0 0 24px #ffd1ff",
                    "0 0 12px #c8bfff"
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="w-5 h-5 rounded-full bg-gradient-to-tr from-primary to-accent cursor-pointer self-center"
              />
            </div>
          </motion.div>

        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between mt-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-[#9182f9] font-bold"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Active & pursuing B.Tech</span>
        </motion.div>

        <motion.a
          href="#about"
          data-cursor="pointer"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-gray-400 hover:text-primary transition-colors cursor-pointer"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3 h-3 text-primary" />
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="hidden md:block font-mono text-[9px] uppercase tracking-widest text-gray-500 font-bold"
        >
          <span>UP-TO-DATE | 2026</span>
        </motion.div>
      </div>
    </section>
  );
}
