import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import AboutMe from './components/AboutMe';
import WhatIDo from './components/WhatIDo';
import Projects from './components/Projects';
import ExperienceTimeline from './components/ExperienceTimeline';
import Certifications from './components/Certifications';
import ContactFooter from './components/ContactFooter';
import CustomCursor from './components/CustomCursor';

export default function App() {
  return (
    <div id="top" className="relative min-h-screen bg-bg-dark text-gray-300 font-sans selection:bg-primary/30 selection:text-white">
      <CustomCursor />
      <Navbar />
      <Hero />
      <MarqueeTicker />
      <AboutMe />
      <WhatIDo />
      <Projects />
      <ExperienceTimeline />
      <Certifications />
      <ContactFooter />
    </div>
  );
}

