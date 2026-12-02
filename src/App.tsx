import { MotionConfig } from 'framer-motion';
import { ScrollProgress } from './components/ScrollProgress';
import { SideDecorations } from './components/SideDecorations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { TechnicalSkills } from './components/TechnicalSkills';
import { WhatIBring } from './components/WhatIBring';
import { Experience } from './components/Experience';
import { LearningGoals } from './components/LearningGoals';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FDFBF6] text-[#202D1F]">
        <ScrollProgress />
        <SideDecorations />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <TechnicalSkills />
          <WhatIBring />
          <Experience />
          <LearningGoals />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
