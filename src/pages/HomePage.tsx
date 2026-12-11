import {useState} from 'react';
import {AboutSection} from '../components/AboutSection';
import {ContactSection} from '../components/ContactSection';
import {ExpertiseSection} from '../components/ExpertiseSection';
import {FounderSection} from '../components/FounderSection';
import {HeroSection} from '../components/HeroSection';
import {ProjectsSection} from '../components/ProjectsSection';
import {VisionSection} from '../components/VisionSection';

export function HomePage() {
  const [selectedSubject, setSelectedSubject] = useState<string | undefined>(undefined);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExpertiseSection onSelectExpertise={setSelectedSubject} />
      <ProjectsSection />
      <FounderSection />
      <VisionSection />
      <ContactSection prefilledSubject={selectedSubject} />
    </>
  );
}
