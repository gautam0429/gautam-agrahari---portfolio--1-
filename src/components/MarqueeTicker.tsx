import { Cpu, Terminal, Layers, Database, Cloud, Cog } from 'lucide-react';

export default function MarqueeTicker() {
  const skillsList = [
    {
      category: "Programming Languages",
      skills: "JavaScript (ES6+), TypeScript, Java, C, SQL",
      icon: <Terminal className="w-4 h-4 text-primary" />
    },
    {
      category: "Frontend Development",
      skills: "React.js, Next.js, Redux Toolkit, TailwindCSS, HTML5, CSS3",
      icon: <Layers className="w-4 h-4 text-primary animate-pulse" />
    },
    {
      category: "Backend & Distributed Systems",
      skills: "Node.js, Express.js, WebSockets (Socket.io), RESTful APIs, MVC",
      icon: <Cpu className="w-4 h-4 text-[#ffd1ff]" />
    },
    {
      category: "Databases & Caching",
      skills: "MongoDB (Aggregation, Indexing), MySQL, Redis",
      icon: <Database className="w-4 h-4 text-primary" />
    },
    {
      category: "Cloud & DevOps",
      skills: "Docker, AWS (EC2, S3), Git, GitHub, CI/CD, Postman, Jest, Cypress",
      icon: <Cloud className="w-4 h-4 text-primary animate-pulse" />
    },
    {
      category: "Hardware & IoT",
      skills: "Arduino, Sensor Integration (Thermal/Gas/LDR), Wireless Modules",
      icon: <Cog className="w-4 h-4 text-[#ffd1ff]" />
    }
  ];

  return (
    <div className="relative py-4 md:py-6 bg-[#09080e] border-y border-border-dark/60 overflow-hidden flex select-none">
      {/* Scrollable Container */}
      <div className="flex gap-10 whitespace-nowrap animate-marquee-loop">
        {/* Double items for seamless marquee loop */}
        {[...skillsList, ...skillsList, ...skillsList].map((item, i) => (
          <div 
            key={i} 
            className="flex items-center gap-4 bg-card-dark/40 px-5 py-2.5 border border-border-dark/50 hover:border-primary/20 transition-all duration-300 rounded-lg group"
          >
            {item.icon}
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold text-primary tracking-wider uppercase opacity-85">
                {item.category}:
              </span>
              <span className="font-sans text-xs text-gray-300 font-medium group-hover:text-white transition-colors">
                {item.skills}
              </span>
            </div>
            {/* Elegant tiny glowing divider bead */}
            <span className="ml-2 w-1.5 h-1.5 rounded-full bg-primary/40 shadow-[0_0_8px_rgba(200,191,255,0.8)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
