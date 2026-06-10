import { motion } from 'motion/react';
import { experiencesList } from '../data';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

export default function ExperienceTimeline() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative py-20 bg-bg-dark border-b border-border-dark/40 grid-pattern"
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col gap-3 mb-16">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-[1px] bg-primary" />
            <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">
              My Journey
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Career & <span className="text-primary text-glow">Experience</span>
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 max-w-4xl mx-auto flex flex-col gap-12">
          <div className="absolute top-1 bottom-1 left-[11px] sm:left-[15px] w-[2px] bg-gradient-to-b from-primary via-border-dark to-border-dark/30" />

          {experiencesList.map((exp, index) => {
            const isEducation = exp.company.includes('Institutions') || exp.company.includes('School');
            return (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative flex flex-col gap-2 group"
              >
                <div className="absolute -left-[30px] sm:-left-[34px] top-1.5 w-6 h-6 rounded-full border border-primary bg-bg-dark flex items-center justify-center group-hover:border-accent transition-colors duration-300 z-10">
                  {isEducation ? (
                    <GraduationCap className="w-3 h-3 text-primary group-hover:text-accent transition-colors" />
                  ) : (
                    <Briefcase className="w-3 h-3 text-primary group-hover:text-accent transition-colors" />
                  )}
                </div>

                <div className="p-6 md:p-8 bg-card-dark/40 border border-border-dark rounded-2xl hover:border-primary/20 hover:bg-card-dark/65 transition-all duration-300 shadow-xl relative ml-2 sm:ml-4">
                  <div className="absolute top-0 left-0 w-8 h-[1.5px] bg-primary" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
                    <div className="flex flex-col">
                      <h4 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight">
                        {exp.role}
                      </h4>
                      <span className="font-mono text-xs text-primary font-medium">
                        {exp.company}
                      </span>
                    </div>

                    <span className="font-mono text-xs text-gray-400 bg-[#121216] border border-border-dark px-3 py-1 rounded-full flex items-center gap-1.5 w-fit h-fit font-semibold uppercase tracking-wider">
                      <Calendar className="w-3 h-3 text-primary" />
                      {exp.period}
                    </span>
                  </div>

                  <p className="font-sans text-gray-300 font-light text-sm leading-relaxed text-justify">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </motion.section>
  );
}
