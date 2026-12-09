import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { EndorsementsSection } from './components/EndorsementsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroFlashlight } from './components/HeroFlashlight';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import type { CaseStudy } from './data/portfolioData';

export default function App() {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState('');

  const handleRequestVerification = (referenceName: string) => {
    setPrefilledSubject(`Reference Verification Request — ${referenceName}`);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0D12] text-[#F8F7F4] selection:bg-[#D4AF37]/30 selection:text-[#F8F7F4]">
      <Navbar />

      <main>
        <HeroFlashlight />
        <AboutSection />
        <CaseStudiesSection onSelectStudy={setActiveStudy} />
        <ExperienceSection />
        <SkillsSection />
        <EndorsementsSection onRequestVerification={handleRequestVerification} />
        <ContactSection prefilledSubject={prefilledSubject} />
      </main>

      <Footer />

      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
    </div>
  );
}
