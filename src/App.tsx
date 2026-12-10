import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import About from './components/About';
import AllProjectsModal from './components/AllProjectsModal';
import CertificateModal from './components/CertificateModal';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import ContactModal from './components/ContactModal';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import Projects from './components/Projects';
import ResumeModal from './components/ResumeModal';
import Skills from './components/Skills';
import type { CertificationItem, ProjectItem } from './data/portfolioData';

const SCROLL_SECTIONS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'certifications',
  'contact',
];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [allProjectsOpen, setAllProjectsOpen] = useState<boolean>(false);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificationItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [contactOpen, setContactOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);

      if (y < 120) {
        setActiveSection('home');
        return;
      }

      const probeY = y + window.innerHeight * 0.35;
      let current = 'home';
      for (const id of SCROLL_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (probeY >= top) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col relative overflow-x-clip bg-[#F3EDFF] text-[#17142F]">
        {/* Sticky Navigation Header with Scroll Progress Indicator */}
        <Navbar
          activeSection={activeSection}
          isScrolled={isScrolled}
          onNavigate={scrollToSection}
        />

        {/* 7 Clearly Separated, Full-Width Website Sections */}
        <main className="flex-1">
          <Hero onExploreWork={() => scrollToSection('projects')} />
          <About onKnowMore={() => setResumeOpen(true)} />
          <Skills />
          <Projects
            onSelectProject={(project) => setSelectedProject(project)}
            onViewAllProjects={() => setAllProjectsOpen(true)}
          />
          <Experience />
          <Certifications
            onSelectCertificate={(cert) => setSelectedCertificate(cert)}
          />
          <Contact onOpenContactModal={() => setContactOpen(true)} />
        </main>

        {/* Full-Width Dark Navy & Deep Purple Footer */}
        <Footer />

        {/* Interactive Modals */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <AllProjectsModal
          isOpen={allProjectsOpen}
          onClose={() => setAllProjectsOpen(false)}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
