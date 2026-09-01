import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { useToast } from './components/ui/Toast';
import ToastContainer from './components/ui/Toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import HardwareSpotlight from './components/sections/HardwareSpotlight';
import Projects from './components/sections/Projects';
import Certifications from './components/sections/Certifications';
import Education from './components/sections/Education';
import CodingActivity from './components/sections/CodingActivity';
import Contact from './components/sections/Contact';
import ResumeModal from './components/ui/ResumeModal';

export default function App() {
  const { toasts, addToast, removeToast } = useToast();
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const openResume = () => setIsResumeOpen(true);
  const closeResume = () => setIsResumeOpen(false);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-accent-cyan/30 transition-colors duration-300">
        <Navbar onOpenResume={openResume} />
        
        <main className="space-y-6">
          {/* Section 1: Hero Portal */}
          <Hero onOpenResume={openResume} />
          <div className="container-main"><div className="section-divider" /></div>

          {/* Section 2: About & Philosophy */}
          <About />
          <div className="container-main"><div className="section-divider" /></div>

          {/* Section 3: Skills & Competencies */}
          <Skills />
          <div className="container-main"><div className="section-divider" /></div>

          {/* Section 4: Hardware Robotics Spotlight (ECE279) */}
          <HardwareSpotlight />
          <div className="container-main"><div className="section-divider" /></div>

          {/* Section 5: Software & Web Projects */}
          <Projects />
          <div className="container-main"><div className="section-divider" /></div>

          {/* Section 6: Official Verified Certifications */}
          <Certifications />
          <div className="container-main"><div className="section-divider" /></div>

          {/* Section 7: Academic Timeline & Education */}
          <Education />
          <div className="container-main"><div className="section-divider" /></div>

          {/* Section 8: Coding Activity, DSA Matrix & Achievements */}
          <CodingActivity />
          <div className="container-main"><div className="section-divider" /></div>

          {/* Section 9: Direct Contact Console & Resume Portal */}
          <Contact addToast={addToast} onOpenResume={openResume} />
        </main>

        <Footer />
        
        <ResumeModal isOpen={isResumeOpen} onClose={closeResume} />
        <ToastContainer toasts={toasts} onRemove={removeToast} />
      </div>
    </ThemeProvider>
  );
}
