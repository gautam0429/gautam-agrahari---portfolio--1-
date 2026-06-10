import { Mail } from 'lucide-react';
import { name, email } from '../data';

interface HoverLinkProps {
  href: string;
  label: string;
}

function HoverLink({ href, label }: HoverLinkProps) {
  return (
    <a
      href={href}
      data-cursor="pointer"
      className="group relative overflow-hidden inline-block h-8 cursor-pointer align-bottom"
    >
      <div className="flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-1/2">
        <span className="h-8 flex items-center justify-center text-xs font-mono font-bold text-gray-400 tracking-wider">
          {label}
        </span>
        <span className="h-8 flex items-center justify-center text-xs font-mono font-bold text-primary tracking-wider">
          {label}
        </span>
      </div>
    </a>
  );
}

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 h-20 bg-bg-dark/85 backdrop-blur-md z-40 px-6 md:px-12 border-b border-border-dark/40 flex items-center justify-between">
      {/* Name / Logo - Left */}
      <a 
         href="#top" 
         data-cursor="pointer"
         className="font-sans font-black text-base md:text-lg tracking-tight text-white dark:text-white hover:text-primary transition-colors duration-300"
      >
        {name}
      </a>

      {/* Centered Email Link */}
      <div className="hidden lg:flex items-center justify-center">
        <a
          href={`mailto:${email}`}
          data-cursor="pointer"
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-primary font-mono transition-colors tracking-wide"
        >
          <Mail className="w-3.5 h-3.5 text-primary" />
          <span>{email}</span>
        </a>
      </div>

      {/* Nav List / Right */}
      <div className="flex items-center gap-4 md:gap-6">
        <nav className="flex items-center gap-4 md:gap-6">
          <HoverLink href="#about" label="ABOUT" />
          <HoverLink href="#work" label="WORK" />
          <HoverLink href="#contact" label="CONTACT" />
        </nav>

        {/* Small screen mobile mail icon */}
        <a
          href={`mailto:${email}`}
          data-cursor="pointer"
          className="lg:hidden flex items-center justify-center w-8 h-8 rounded-full border border-border-dark hover:border-primary text-gray-400 hover:text-primary transition-all duration-300"
          title="Email Me"
        >
          <Mail className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
}
