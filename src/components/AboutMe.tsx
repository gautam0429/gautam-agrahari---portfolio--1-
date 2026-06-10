import { motion } from 'motion/react';
import InteractiveOrb from './InteractiveOrb';
import { bioParagraph } from '../data';
import { Sparkles } from 'lucide-react';

export default function AboutMe() {
  return (
    <motion.section 
      id="about" 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative py-20 bg-[#070709] overflow-hidden border-b border-border-dark/40 grid-pattern"
    >
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-[1px] bg-primary" />
              <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">
                My Biography
              </span>
            </div>
            
            <h2 className="font-display font-black text-3xl sm:text-4xl xl:text-5xl text-white tracking-tight leading-tight">
              Crafting Digital Experiences, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">
                Solving Complex Challenges
              </span>
            </h2>

            <div className="relative p-6 md:p-8 bg-card-dark/60 border border-border-dark/80 rounded-2xl backdrop-blur-sm shadow-xl">
              <div className="absolute top-0 left-6 w-12 h-[2px] bg-gradient-to-r from-primary to-accent" />
              <div className="absolute bottom-5 right-5 text-primary/10">
                <Sparkles className="w-16 h-16" />
              </div>
              
              <p className="font-sans text-gray-300 leading-relaxed text-sm sm:text-base font-light text-justify">
                {bioParagraph}
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,191,255,0.02),transparent)] pointer-events-none" />
            <InteractiveOrb />
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}
