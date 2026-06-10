import { Project, Experience, Achievement, SkillGroup } from './types';

export const name = "Gautam Agrahari";
export const email = "agraharigautam185@gmail.com";
export const phone = "+91 96967 54339";
export const github = "https://github.com/gautam0429";
export const linkedin = "https://www.linkedin.com/in/gautam-agrahari-full-stack-ai-developer-69bba6256/";

export const bioParagraph = "Full Stack Developer specializing in building high-performance, type-safe web applications using TypeScript, React/Next.js, Node.js, and Express. Highly skilled in designing robust full-stack architectures, implementing WebSockets for high-speed synchronization, and building resilient database layers (MongoDB, SQL, Redis). Experienced in optimizing query runtimes and resource profiles within Agile sprints. Deeply passionate about bridging the gap between elegant software platforms and tactile embedded systems.";

export const projectsList: Project[] = [
  {
    id: "project-law",
    number: "01",
    title: "Surender Chauhan - Attorney At Law",
    period: "Professional Assignment | 2024",
    bullets: [
      "Designed and developed a premium digital platform for a prominent legal advocate.",
      "Engineered an elegant high-conversion frontend leveraging responsive multi-column layouts.",
      "Optimized load times and viewport paint performance, earning an exceptional Google PageSpeed score.",
      "Structured localized legal consultation scheduling and responsive interactive menus."
    ],
    techStack: "React.js, TypeScript, TailwindCSS, HTML5, CSS3, Consultation booking flow",
    url: "https://surenderchauhan.com/"
  },
  {
    id: "project-ninja",
    number: "02",
    title: "Whatsupninja Core Platform",
    period: "Collaborative Contribution | 2025",
    bullets: [
      "Contributed high-impact core module pages, data tables, and dynamic dashboard views.",
      "Worked closely with product leads to build scalable MERN-driven web layouts supporting thousand-plus interactions.",
      "Leveraged MongoDB aggregation pipelines to aggregate telemetry datasets and user behaviors.",
      "Optimized client state syncing structures reducing frontend latency by over 20%."
    ],
    techStack: "React.js, TailwindCSS, MongoDB (Aggregation, Indexing), Node.js, Express.js",
    url: "https://whatsupninja.in/"
  },
  {
    id: "project-logistics",
    number: "03",
    title: "Logistic Shipments Platform",
    period: "System Architecture | 2024",
    bullets: [
      "Engineered a core tracking dashboard for real-time logistics, shipments, and inventory states.",
      "Developed an interactive filter grid for sorting thousand-plus packages instantly.",
      "Integrated adaptive data visualizations indicating package delivery throughput.",
      "Built resilient offline-ready React states using TypeScript to protect records."
    ],
    techStack: "React.js, TypeScript, TailwindCSS, HTML5, CSS3, Shipment Tracker",
    url: "https://fantastic-biscuit-32dcfc.netlify.app/"
  },
  {
    id: "project-uber",
    number: "04",
    title: "Uber Clone Real-Time Stack",
    period: "Independent Development | June - Aug 2024",
    bullets: [
      "Developed 18+ high-speed RESTful endpoints guarded by JWT authentication.",
      "Integrated native WebSockets supporting instant driver-to-rider updates every 3 seconds.",
      "Improved database retrieval by 25% by indexing geographical coordinates.",
      "Built a seamless modern reactive mobile map viewport."
    ],
    techStack: "React.js, TypeScript, Node.js, Express.js, MongoDB, WebSockets, JWT Authentication"
  },
  {
    id: "project-rover",
    number: "05",
    title: "Autonomous Disaster Response Rover",
    period: "IoT & Wireless Communication | May 2026",
    bullets: [
      "Designed and built an all-terrain rover for disaster management scenarios.",
      "Integrated wireless long-range communication modules with thermal sensors.",
      "Implemented a control cockpit visualizer showing real-time environmental hazards."
    ],
    techStack: "Arduino, Sensor Integration (Thermal, Gas, LDR), Wireless Communication"
  }
];

export const experiencesList: Experience[] = [
  {
    role: "Full Stack Developer Intern",
    company: "Whatsupninja",
    period: "2025-2026",
    description: "Spearheaded development of scalable web applications using the MERN stack, improving system architecture efficiency by 35%. Designed and deployed 15+ secure RESTful endpoints and optimized MongoDB aggregation pipelines for high-traffic modules."
  },
  {
    role: "Web Development Intern",
    company: "JinnieTech Solutions",
    period: "2024",
    description: "Built 15+ UI modules using React.js, improving rendering performance by 18%. Delivered 8+ feature releases within Agile sprint cycles and fixed 30+ production issues improving stability."
  },
  {
    role: "B.Tech in Electronics and Communication Engineering",
    company: "KIET Group of Institutions",
    period: "2022-2026",
    description: "Currently pursuing Bachelor of Technology. CGPA: 7.0. Gained strong foundation in OOPs, DSA, and DBMS."
  },
  {
    role: "Secondary & Senior Secondary Education",
    company: "PN National Public School",
    period: "2019-2021",
    description: "Completed Class 12th (79.6%) and Class 10th (88.4%) under CBSE board."
  }
];

export const achievementsList: Achievement[] = [
  {
    title: "Become a Full-Stack Web Developer",
    role: "Linkedin Learning (30hr 58 min)",
    period: "06 October 2024",
    description: "Comprehensive multi-course path certification validating mastery over full-stack engineering, databases, state engines, and modern clean-code architecture paradigms."
  },
  {
    title: "Learning Java",
    role: "Linkedin Learning (11hr 36 min)",
    period: "01 October 2024",
    description: "Gained high-competency certification covering object-oriented Java semantics, JVM garbage collection profiling, relational JDBC, and solid enterprise backend structures."
  },
  {
    title: "CSS and JavaScript Crash Course",
    role: "Proper Dot Institute (1hr)",
    period: "29 September 2024",
    description: "Specialized deep crash course verifying state management in vanilla JS, advanced CSS layout systems, responsive variables, and rendering optimizations."
  },
  {
    title: "Mastering React: React Crash Course",
    role: "Proper Dot Institute (1hr)",
    period: "29 September 2024",
    description: "Intensive training focusing on optimized custom hooks, state transitions, render batching, virtual DOM reconciliation, and standard design principles."
  },
  {
    title: "Smart India Hackathon 2024",
    role: "Finalist & Lead Developer",
    period: "2024",
    description: "Engineered an immersive user experience system to showcase high-fidelity 3D models with historical records for cultural heritage preservation."
  },
  {
    title: "Techno-verse & Endeavour 2024",
    role: "Head Coordinator & Lead Anchor",
    period: "2024",
    description: "Masterfully coordinated 10+ major tech events with over 300+ active participants, ensuring seamless operations through executive planning and team communication."
  },
  {
    title: "Full-stack Web Development Certification",
    role: "LinkedIn Learning & Advanced Training",
    period: "2024",
    description: "Acquired rigorous certification verifying expert credentials in core React patterns, backend system safety, Node/Express REST architectures, and system efficiency."
  }
];

export const skillGroups: SkillGroup[] = [
  {
    category: "FRONTEND",
    subCategory: "Client & State Architecture",
    description: "Building production-grade client applications with React and Next.js, implementing predictable state flow, performant linear-interpolation parallax systems, and fluid modern viewports.",
    tags: ["React.js", "Next.js", "TypeScript", "Redux Toolkit", "WebSockets", "TailwindCSS", "CSS3 / HTML5", "Custom Animations"]
  },
  {
    category: "BACKEND",
    subCategory: "System Design & Cloud Storage",
    description: "Architecting high-speed RESTful JSON channels using Node.js and Express, implementing geographic query indexing in MongoDB, and operating automated virtual machine and container hosts.",
    tags: ["Node.js", "Express.js", "RESTful APIs", "MongoDB Indexing", "MySQL", "Redis Cloud", "Docker Containers", "AWS (EC2, S3)", "Git/GitHub", "Embedded Systems (Arduino)"]
  }
];
