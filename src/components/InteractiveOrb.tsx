import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { Cpu, Layers, Terminal, Code2 } from 'lucide-react';

export default function InteractiveOrb() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Spring configurations for smooth 3D tilting effect
  const rotateX = useSpring(useMotionValue(0), { damping: 40, stiffness: 200 });
  const rotateY = useSpring(useMotionValue(0), { damping: 40, stiffness: 200 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const mouseX = e.clientX - rect.left - width / 2;
      const mouseY = e.clientY - rect.top - height / 2;
      
      // Calculate angles (max 20 degrees tilt)
      const rY = (mouseX / (width / 2)) * 18;
      const rX = -(mouseY / (height / 2)) * 18;
      
      rotateX.set(rX);
      rotateY.set(rY);
    };

    const handleMouseLeave = () => {
      rotateX.set(0);
      rotateY.set(0);
    };

    const element = containerRef.current;
    if (element) {
      element.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (element) {
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [rotateX, rotateY]);

  return (
    <div 
      className="relative flex items-center justify-center w-full h-[400px] select-none"
      style={{ perspective: 1000 }}
    >
      {/* Outer Glow Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-primary/10 blur-[80px]" />
      
      <motion.div
        ref={containerRef}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative w-80 h-80 flex items-center justify-center cursor-pointer transition-transform duration-300"
      >
        {/* Outer Ring Rotation */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border border-dashed border-primary/20 rounded-full flex items-center justify-center"
        >
          <div className="absolute top-0 w-3 h-3 rounded-full bg-accent/80 shadow-[0_0_10px_#ffbfff]" />
          <div className="absolute bottom-0 w-2 h-2 rounded-full bg-primary/80 shadow-[0_0_8px_#c8bfff]" />
        </motion.div>

        {/* Mid Ring Rotation */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute w-[80%] h-[80%] border-2 border-double border-primary/40 rounded-full flex items-center justify-center"
        >
          {/* Internal grid guides */}
          <div className="absolute left-0 right-0 h-[1px] bg-primary/10" />
          <div className="absolute top-0 bottom-0 w-[1px] bg-primary/10" />
        </motion.div>

        {/* Inner Core container */}
        <motion.div
          animate={{ rotate: 180, scale: hovered ? 1.05 : 1 }}
          className="absolute w-[60%] h-[60%] border border-accent/20 rounded-full flex items-center justify-center p-4 bg-bg-dark/80 backdrop-blur-md shadow-[inset_0_0_20px_rgba(200,191,255,0.08)]"
        >
          {/* Pulsing Core Sphere */}
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              boxShadow: hovered 
                ? [
                    "0 0 20px rgba(200,191,255,0.3)", 
                    "0 0 45px rgba(255,191,255,0.5)", 
                    "0 0 20px rgba(200,191,255,0.3)"
                  ]
                : [
                    "0 0 15px rgba(200,191,255,0.2)", 
                    "0 0 30px rgba(200,191,255,0.4)", 
                    "0 0 15px rgba(200,191,255,0.2)"
                  ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary/30 to-accent/20 border border-primary/60 flex flex-col items-center justify-center text-primary"
          >
            <Code2 className="w-8 h-8 animate-bounce mb-1" />
            <span className="font-mono text-[9px] tracking-widest text-accent text-glow font-bold uppercase animate-pulse">
              MERN
            </span>
          </motion.div>
        </motion.div>

        {/* Small floating developer badges */}
        <motion.div 
          animate={{ y: hovered ? [-40, -45, -40] : [-30, -35, -30] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-6 flex items-center gap-1.5 px-2.5 py-1 bg-[#121216]/90 border border-primary/30 rounded-md shadow-lg"
        >
          <Cpu className="w-3.5 h-3.5 text-primary" />
          <span className="font-mono text-[9px] uppercase tracking-wider text-gray-400">
            {hovered ? 'Stack Active' : 'Architect'}
          </span>
        </motion.div>

        <motion.div 
          animate={{ y: hovered ? [40, 45, 40] : [30, 35, 30] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-6 flex items-center gap-1.5 px-2.5 py-1 bg-[#121216]/90 border border-accent/30 rounded-md shadow-lg"
        >
          <Terminal className="w-3.5 h-3.5 text-accent animate-pulse" />
          <span className="font-mono text-[9px] uppercase tracking-wider text-gray-400">
            MERN STACK
          </span>
        </motion.div>

        {/* Surrounding orbital items */}
        <div className="absolute -left-12 top-1/2 -translate-y-1/2 p-2 bg-[#121216]/80 border border-border-dark rounded-full shadow-lg">
          <Layers className="w-4 h-4 text-primary" />
        </div>
      </motion.div>
    </div>
  );
}
