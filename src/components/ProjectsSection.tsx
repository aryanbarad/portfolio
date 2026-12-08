import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import {
  FILTER_OPTIONS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectPreviewCanvas } from './ProjectPreviewCanvas';

interface ProjectsSectionProps {
  activeFilter: ProjectCategory;
  onFilterChange: (category: ProjectCategory) => void;
  onSelectCaseStudy: (project: ProjectItem) => void;
  onSelectLiveDemo: (project: ProjectItem) => void;
  highlightedSkill: string | null;
}

export function ProjectsSection({
  activeFilter,
  onFilterChange,
  onSelectCaseStudy,
  onSelectLiveDemo,
  highlightedSkill,
}: ProjectsSectionProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasMountedRef = useRef(false);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const grid = gridRef.current;

    if (!prefersReducedMotion && grid) {
      const cards = grid.querySelectorAll<HTMLElement>('[data-gsap="stagger-card"]');
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }

    ScrollTrigger.refresh();
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#F5F5F7] py-20 lg:py-28"
    >
      {/* Ambient color orbs behind light glass */}
      <div
        aria-hidden="true"
        data-gsap="parallax-orb"
        className="pointer-events-none absolute top-24 -left-24 w-96 h-96 rounded-full bg-[#8EC5F0]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        data-gsap="parallax-orb"
        className="pointer-events-none absolute bottom-16 right-0 w-96 h-96 rounded-full bg-[#F4C6D0]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        data-gsap="parallax-orb"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#5E5CE6]/20 blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col gap-8">
        <div
          data-gsap="section-header"
          className="flex flex-col items-center text-center gap-4"
        >
          <span className="font-label text-xs font-semibold tracking-wider uppercase text-[#6E6E73]">
            Selected Builds
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1D1D1F] text-balance">
            Explore my work.
          </h2>
          <p className="font-body text-base sm:text-lg text-[#6E6E73] max-w-2xl text-pretty">
            Full-stack MERN applications built from MongoDB schemas and JWT-protected REST APIs to
            responsive React.js and Socket.io experiences.
          </p>
        </div>

        {/* Color-Swatch Category Filter Controls */}
        <div
          role="group"
          aria-label="Filter projects by category"
          data-gsap="reveal-up"
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onFilterChange(option.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-label text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                  isSelected
                    ? 'bg-[#1D1D1F] text-white shadow-sm'
                    : 'bg-white/70 hover:bg-white backdrop-blur-xl border border-[#D2D2D7]/70 text-[#1D1D1F]'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full border ${option.swatchClass} ${
                    isSelected ? 'border-white/50' : 'border-[#D2D2D7]/60'
                  }`}
                  aria-hidden="true"
                />
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div
          ref={gridRef}
          data-gsap="stagger-group"
          className={`grid grid-cols-1 gap-6 items-stretch ${
            filteredProjects.length === 1
              ? 'max-w-2xl mx-auto w-full'
              : filteredProjects.length === 3
              ? 'md:grid-cols-2 lg:grid-cols-3'
              : 'md:grid-cols-2'
          }`}
        >
          {filteredProjects.map((project) => {
            const matchesHighlightedSkill =
              highlightedSkill !== null &&
              project.stack.some((tech) =>
                tech.toLowerCase().includes(highlightedSkill.toLowerCase().split(' ')[0])
              );

            return (
              <article
                key={project.id}
                data-gsap="stagger-card"
                className={`h-full p-6 rounded-[32px] bg-white/65 hover:bg-white/85 backdrop-blur-2xl border shadow-lg flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-1 ${
                  matchesHighlightedSkill
                    ? 'border-[#0071E3] ring-2 ring-[#0071E3]/20'
                    : 'border-white'
                }`}
              >
                <div className="flex flex-col gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(project)}
                    className="overflow-hidden rounded-2xl bg-[#1C1C1E] aspect-video w-full block group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] text-left"
                    aria-label={`Open ${project.title} case study`}
                  >
                    <ProjectPreviewCanvas
                      project={project}
                      className="transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="flex flex-col gap-1.5">
                    <div className="font-mono text-xs text-[#6E6E73]">{project.categoryLabel}</div>
                    <h3 className="font-title text-xl font-semibold tracking-tight text-[#1D1D1F]">
                      {project.title}
                    </h3>
                    <p className="font-body text-[15px] leading-6 text-[#6E6E73]">
                      {project.description}
                    </p>
                  </div>

                  {/* Clean unboxed typographic metadata stack */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs font-medium text-[#6E6E73]">
                    {project.stack.map((item, idx) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span className="text-[#1D1D1F]">{item}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <footer className="flex items-center justify-between gap-4 pt-3 border-t border-[#D2D2D7]/40">
                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onSelectCaseStudy(project)}
                      className="font-label text-sm font-medium text-[#0066CC] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded"
                    >
                      <span>Learn more</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectLiveDemo(project)}
                      className="font-label text-sm font-medium text-[#0066CC] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded"
                    >
                      <span>Live demo</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-[#6E6E73] hover:text-[#1D1D1F] transition-colors whitespace-nowrap shrink-0"
                  >
                    GitHub
                  </a>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
