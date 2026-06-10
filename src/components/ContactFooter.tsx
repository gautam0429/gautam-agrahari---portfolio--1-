import { motion } from 'motion/react';
import { email, phone, github, linkedin, name } from '../data';
import { Mail, Phone, Github, Linkedin, ExternalLink, Heart } from 'lucide-react';

export default function ContactFooter() {
  return (
    <footer id="contact" className="relative py-20 bg-bg-dark border-t border-border-dark/40 overflow-hidden grid-pattern">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col gap-3 mb-16">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-[1px] bg-primary" />
            <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">
              GET IN TOUCH
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
            Let's <span className="text-primary text-glow">Connect</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-card-dark/45 border border-border-dark rounded-2xl flex flex-col justify-between"
          >
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[9px] font-bold text-gray-500 uppercase tracking-widest block">
                  Email Address
                </span>
                <a
                  href={`mailto:${email}`}
                  data-cursor="pointer"
                  className="font-display font-bold text-base sm:text-lg text-white hover:text-primary transition-colors duration-300 flex items-center gap-2 overflow-hidden text-ellipsis break-all"
                >
                  <Mail className="w-4 h-4 text-primary shrink-0 animate-pulse" />
                  <span>{email}</span>
                </a>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-mono text-[9px] font-bold text-gray-500 uppercase tracking-widest block">
                  Phone Connect
                </span>
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  data-cursor="pointer"
                  className="font-display font-bold text-base sm:text-lg text-white hover:text-primary transition-colors duration-300 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span>{phone}</span>
                </a>
              </div>
            </div>

            <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest mt-8 font-semibold">
              Available for full-time & remote roles
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 bg-card-dark/45 border border-border-dark rounded-2xl flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col gap-6">
              <span className="font-mono text-[9px] font-bold text-gray-500 uppercase tracking-widest block">
                Social Networks
              </span>

              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                data-cursor="pointer"
                className="flex items-center justify-between p-3.5 border border-border-dark/50 hover:border-primary/30 hover:bg-primary/5 rounded-xl transition-all duration-300 text-gray-300 hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-5 h-5 text-gray-400 group-hover:text-white" />
                  <span className="font-display font-bold text-base">Github</span>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-500 shrink-0" />
              </a>

              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="pointer"
                className="flex items-center justify-between p-3.5 border border-border-dark/50 hover:border-primary/30 hover:bg-primary/5 rounded-xl transition-all duration-300 text-gray-300 hover:text-white"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5 text-[#0077b5]" />
                  <span className="font-display font-bold text-base">Linkedin</span>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-500 shrink-0" />
              </a>
            </div>

            <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest font-semibold">
              Always active on Github
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 bg-card-dark/45 border border-accent/20 rounded-2xl flex flex-col justify-between items-start"
          >
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[9px] font-bold text-accent uppercase tracking-widest block">
                Portfolio Metadata
              </span>
              <h2 className="font-display font-black text-2xl text-white leading-normal tracking-tight">
                Designed & Deployed <br />
                by <span className="text-primary text-glow">{name}</span>
              </h2>
            </div>

            <div className="flex flex-col gap-2 mt-8 w-full">
              <div className="h-[1px] bg-border-dark w-full" />
              <div className="flex items-center justify-between font-mono text-[10px] text-gray-500 font-semibold tracking-wider uppercase mt-2">
                <span>Made with React 19</span>
                <span className="flex items-center gap-1">© 2026 / 2024</span>
              </div>
            </div>
          </motion.div>

        </div>

        <div className="h-[1px] bg-border-dark/40 mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-gray-500 tracking-wider uppercase">
          <span>{name} — Portfolio</span>
          <span className="flex items-center gap-1.5 hover:text-primary transition-colors">
            Handcrafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> & Passion
          </span>
        </div>

      </div>
    </footer>
  );
}
