import { motion } from 'motion/react';
import { achievementsList } from '../data';
import { Trophy, Award, BookOpen, Clock, CheckCircle2 } from 'lucide-react';

export default function Certifications() {
  return (
    <section className="relative py-20 bg-[#070709] border-b border-border-dark/40 grid-pattern">
      <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col gap-3 mb-16">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-[1px] bg-primary" />
            <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">
              Credentials
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Certifications & <span className="text-primary text-glow">Achievements</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievementsList.map((ach, index) => {
            const isSIH = ach.title.includes('Smart India');
            const isAnchor = ach.title.includes('Techno-verse');

            return (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative p-6 md:p-8 bg-card-dark/45 border border-border-dark hover:border-primary/20 hover:bg-card-dark/65 transition-all duration-300 rounded-2xl flex flex-col justify-between shadow-xl"
              >
                <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent group-hover:via-accent/40 transition-all duration-500" />
                
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-gray-400 bg-black/60 border border-border-dark px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold">
                      {ach.period}
                    </span>
                    {isSIH ? (
                      <Trophy className="w-5 h-5 text-accent animate-pulse" />
                    ) : isAnchor ? (
                      <Award className="w-5 h-5 text-primary" />
                    ) : (
                      <BookOpen className="w-5 h-5 text-primary-dark" />
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-display font-black text-lg sm:text-xl text-white tracking-tight leading-snug group-hover:text-primary transition-colors duration-300">
                      {ach.title}
                    </h3>
                    <span className="font-mono text-[11px] font-bold text-primary-dark uppercase tracking-widest">
                      {ach.role}
                    </span>
                  </div>

                  <p className="font-sans text-gray-300 text-xs md:text-sm font-light leading-relaxed text-justify mt-1">
                    {ach.description}
                  </p>
                </div>

                {isSIH && (
                  <div className="mt-6 font-mono text-[9px] uppercase tracking-wider text-accent border border-accent/20 bg-accent/5 px-2.5 py-1.5 rounded-full w-fit flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Cultural Heritage Preservation focus</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
