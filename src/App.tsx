import { useEffect, useRef, useState } from 'react';
import { AboutAndExperience } from './components/AboutAndExperience';
import { ContactAndFooter } from './components/ContactAndFooter';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
  type SkillItem,
} from './data/portfolioData';
import { usePortfolioScrollAnimations } from './hooks/usePortfolioScrollAnimations';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [modalMode, setModalMode] = useState<'case-study' | 'live-demo'>('case-study');
  const [resumeOpen, setResumeOpen] = useState(false);

  const pageRef = useRef<HTMLDivElement | null>(null);
  const contactNameRef = useRef<HTMLInputElement | null>(null);

  usePortfolioScrollAnimations(pageRef);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (id === 'contact') {
      setTimeout(() => {
        contactNameRef.current?.focus();
      }, 450);
    }
  };

  useEffect(() => {
    const sectionIds = ['home', 'projects', 'skills', 'about', 'education', 'experience', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id === 'experience' || id === 'education' ? 'about' : id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleOpenProjectModal = (
    project: ProjectItem,
    mode: 'case-study' | 'live-demo'
  ) => {
    setModalProject(project);
    setModalMode(mode);
  };

  const handleDiscussProject = () => {
    setModalProject(null);
    scrollToSection('contact');
  };

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#1D1D1F]">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          onViewProjects={() => scrollToSection('projects')}
          onOpenResume={() => setResumeOpen(true)}
          onOpenFeaturedPreview={() =>
            handleOpenProjectModal(PROJECTS[0], 'live-demo')
          }
        />

        <ProjectsSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectCaseStudy={(project) =>
            handleOpenProjectModal(project, 'case-study')
          }
          onSelectLiveDemo={(project) =>
            handleOpenProjectModal(project, 'live-demo')
          }
          highlightedSkill={selectedSkill?.name ?? null}
        />

        <SkillsSection
          selectedSkillId={selectedSkill?.id ?? null}
          onSelectSkill={setSelectedSkill}
          onOpenProject={(project) =>
            handleOpenProjectModal(project, 'case-study')
          }
        />

        <AboutAndExperience
          onViewTimeline={() => scrollToSection('experience')}
        />

        <ContactAndFooter
          nameInputRef={contactNameRef}
          onNavigate={scrollToSection}
        />
      </main>

      <ProjectModal
        project={modalProject}
        initialMode={modalMode}
        onClose={() => setModalProject(null)}
        onDiscussProject={handleDiscussProject}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onJumpToExperience={() => scrollToSection('experience')}
      />
    </div>
  );
}
