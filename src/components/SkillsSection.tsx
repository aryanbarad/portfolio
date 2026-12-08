import {
  Box,
  ChevronRight,
  Cloud,
  Database,
  Palette,
  Server,
  ShieldCheck,
  Webhook,
  Zap,
} from 'lucide-react';
import {
  PROJECTS,
  SKILL_CATEGORIES,
  SKILLS,
  type ProjectItem,
  type SkillItem,
} from '../data/portfolioData';

interface SkillsSectionProps {
  selectedSkillId: string | null;
  onSelectSkill: (skill: SkillItem | null) => void;
  onOpenProject: (project: ProjectItem) => void;
}

function SkillIcon({ name }: { name: SkillItem['iconName'] }) {
  switch (name) {
    case 'deployed_code':
      return <Box className="w-6 h-6" aria-hidden="true" />;
    case 'bolt':
      return <Zap className="w-6 h-6" aria-hidden="true" />;
    case 'dns':
      return <Server className="w-6 h-6" aria-hidden="true" />;
    case 'api':
      return <Webhook className="w-6 h-6" aria-hidden="true" />;
    case 'database':
      return <Database className="w-6 h-6" aria-hidden="true" />;
    case 'palette':
      return <Palette className="w-6 h-6" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="w-6 h-6" aria-hidden="true" />;
    case 'cloud':
      return <Cloud className="w-6 h-6" aria-hidden="true" />;
  }
}

export function SkillsSection({
  selectedSkillId,
  onSelectSkill,
  onOpenProject,
}: SkillsSectionProps) {
  const selectedSkill = SKILLS.find((s) => s.id === selectedSkillId) ?? null;

  const relatedProjects = selectedSkill
    ? PROJECTS.filter((p) => {
        const key = selectedSkill.name.toLowerCase().split(' ')[0].replace('.js', '');
        return (
          p.stack.some((t) => t.toLowerCase().includes(key)) ||
          p.description.toLowerCase().includes(key)
        );
      })
    : [];

  return (
    <section id="skills" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div
        aria-hidden="true"
        data-gsap="parallax-orb"
        className="pointer-events-none absolute top-12 right-1/4 w-96 h-96 rounded-full bg-[#F0E6D2]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        data-gsap="parallax-orb"
        className="pointer-events-none absolute bottom-12 left-1/4 w-80 h-80 rounded-full bg-[#8EC5F0]/25 blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col gap-10">
        <div
          data-gsap="section-header"
          className="flex flex-col items-center text-center gap-4"
        >
          <span className="font-label text-xs font-semibold tracking-wider uppercase text-[#6E6E73]">
            Technical Skills
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1D1D1F] text-balance">
            Built for the modern web.
          </h2>
          <p className="font-body text-base sm:text-lg text-[#2E3642] max-w-xl text-pretty">
            Core MERN technologies, authentication systems, and developer tools I use to engineer
            full-stack applications end-to-end.
          </p>
        </div>

        {/* Interactive 8-Card Core Stack Grid */}
        <div
          data-gsap="stagger-group"
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
        >
          {SKILLS.map((skill) => {
            const isSelected = selectedSkillId === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                aria-pressed={isSelected}
                data-gsap="stagger-card"
                onClick={() => onSelectSkill(isSelected ? null : skill)}
                className={`h-full p-6 rounded-3xl backdrop-blur-xl border shadow-sm flex flex-col items-center text-center justify-center gap-3 transition-all duration-200 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] ${
                  isSelected
                    ? 'bg-white border-[#0071E3] ring-2 ring-[#0071E3]/20'
                    : 'bg-[#F5F5F7]/70 hover:bg-white/90 border-[#D2D2D7]/50'
                }`}
              >
                <span
                  className={`w-12 h-12 rounded-2xl bg-white border border-[#D2D2D7]/50 flex items-center justify-center ${skill.accentClass}`}
                >
                  <SkillIcon name={skill.iconName} />
                </span>
                <span className="font-title text-lg sm:text-xl font-semibold text-[#1D1D1F]">
                  {skill.name}
                </span>
                <span className="font-label text-xs font-semibold tracking-wide text-[#6E6E73]">
                  {skill.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {selectedSkill && (
          <div className="p-6 rounded-3xl bg-[#F5F5F7]/85 backdrop-blur-xl border border-[#D2D2D7]/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-xs font-mono text-[#6E6E73]">
                <span className="font-semibold text-[#1D1D1F]">{selectedSkill.name}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedSkill.category}</span>
              </div>
              <p className="font-body text-[15px] text-[#1D1D1F]">{selectedSkill.summary}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {relatedProjects.length > 0 ? (
                relatedProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-white border border-[#D2D2D7] hover:border-[#0071E3] text-sm font-medium text-[#0066CC] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <span>{project.title}</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ))
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectSkill(null)}
                  className="px-4 py-2 rounded-full bg-white border border-[#D2D2D7] text-sm font-medium text-[#1D1D1F] cursor-pointer"
                >
                  Clear selection
                </button>
              )}
            </div>
          </div>
        )}

        {/* Complete Categorized Technical Skills Breakdown from Resume */}
        <div
          data-gsap="stagger-group"
          className="pt-4 border-t border-[#D2D2D7]/50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILL_CATEGORIES.map((group) => (
            <div
              key={group.id}
              data-gsap="stagger-card"
              className="p-6 rounded-3xl bg-[#F5F5F7]/65 border border-[#D2D2D7]/50 flex flex-col gap-2.5"
            >
              <h3 className="font-title text-base font-semibold text-[#1D1D1F]">{group.title}</h3>
              <p className="font-body text-sm leading-6 text-[#6E6E73]">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
