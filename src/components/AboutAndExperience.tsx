import { useState } from 'react';
import {
  Award,
  Briefcase,
  ChevronDown,
  ChevronRight,
  Code2,
  Gauge,
  GraduationCap,
  MapPin,
  Network,
  Smartphone,
  Users,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  ADVANTAGE_CARDS,
  EDUCATION,
  EXPERIENCES,
  type AdvantageCard,
} from '../data/portfolioData';

interface AboutAndExperienceProps {
  onViewTimeline: () => void;
}

function AdvantageIcon({ name }: { name: AdvantageCard['iconName'] }) {
  switch (name) {
    case 'code_blocks':
      return <Code2 className="w-5 h-5" aria-hidden="true" />;
    case 'devices':
      return <Smartphone className="w-5 h-5" aria-hidden="true" />;
    case 'speed':
      return <Gauge className="w-5 h-5" aria-hidden="true" />;
    case 'hub':
      return <Network className="w-5 h-5" aria-hidden="true" />;
    case 'groups':
      return <Users className="w-5 h-5" aria-hidden="true" />;
    case 'work_history':
      return <Briefcase className="w-5 h-5" aria-hidden="true" />;
  }
}

export function AboutAndExperience({ onViewTimeline }: AboutAndExperienceProps) {
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>('mern-personal-projects');

  return (
    <>
      {/* 5. Why Work With Me (6-card Bento Grid on #F5F5F7) */}
      <section id="about" className="relative overflow-hidden bg-[#F5F5F7] py-20 lg:py-28">
        <div
          aria-hidden="true"
          data-gsap="parallax-orb"
          className="pointer-events-none absolute top-16 left-1/3 w-96 h-96 rounded-full bg-[#5E5CE6]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          data-gsap="parallax-orb"
          className="pointer-events-none absolute bottom-12 right-1/4 w-96 h-96 rounded-full bg-[#E8E36A]/25 blur-3xl"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col gap-8">
          <div
            data-gsap="section-header"
            className="flex flex-col items-center text-center gap-4"
          >
            <span className="font-label text-xs font-semibold tracking-wider uppercase text-[#2E3642]">
              Engineering Craft
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1D1D1F] text-balance">
              Why work with me.
            </h2>
          </div>

          <div
            data-gsap="stagger-group"
            className="grid grid-cols-12 gap-6 items-stretch"
          >
            {ADVANTAGE_CARDS.map((card) => {
              if (card.isWide) {
                return (
                  <article
                    key={card.id}
                    data-gsap="stagger-card"
                    className={`${card.colSpan} h-full p-8 rounded-[32px] bg-white/65 hover:bg-white/85 backdrop-blur-2xl border border-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-200 hover:-translate-y-1`}
                  >
                    <div className="flex items-start sm:items-center gap-5">
                      <span
                        className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${card.iconWrapperClass}`}
                      >
                        <GraduationCap className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3 className="font-title text-xl font-semibold text-[#1D1D1F]">
                          {card.title}
                        </h3>
                        <p className="font-body text-[15px] leading-6 text-[#6E6E73] max-w-3xl">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onViewTimeline}
                      className="shrink-0 self-start md:self-center font-label text-sm font-medium text-[#0066CC] hover:underline inline-flex items-center gap-1 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded"
                    >
                      <span>View education &amp; journey</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </article>
                );
              }

              return (
                <article
                  key={card.id}
                  data-gsap="stagger-card"
                  className={`${card.colSpan} h-full p-8 rounded-[32px] bg-white/65 hover:bg-white/85 backdrop-blur-2xl border border-white shadow-lg flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-1`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${card.iconWrapperClass}`}
                    >
                      <AdvantageIcon name={card.iconName} />
                    </span>
                    <h3 className="font-title text-xl font-semibold text-[#1D1D1F]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="font-body text-[15px] leading-6 text-[#6E6E73] max-w-prose">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Education, Experience & Achievements (#FFFFFF) */}
      <section id="experience" className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div
          aria-hidden="true"
          data-gsap="parallax-orb"
          className="pointer-events-none absolute top-20 right-1/3 w-96 h-96 rounded-full bg-[#8EC5F0]/20 blur-3xl"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col gap-12">
          {/* Education Block */}
          <div id="education" className="flex flex-col gap-6">
            <div
              data-gsap="section-header"
              className="flex flex-col items-center text-center gap-3"
            >
              <span className="font-label text-xs font-semibold tracking-wider uppercase text-[#6E6E73]">
                Academic Background
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1D1D1F] text-balance">
                Education.
              </h2>
            </div>

            {EDUCATION.map((edu) => (
              <article
                key={edu.id}
                data-gsap="reveal-up"
                className="p-7 sm:p-8 rounded-[32px] bg-[#F5F5F7]/80 hover:bg-white/95 backdrop-blur-xl border border-[#D2D2D7]/60 shadow-sm flex flex-col gap-4 transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-4">
                    <span className="w-12 h-12 rounded-2xl bg-[#1D1D1F] text-white flex items-center justify-center shrink-0">
                      <GraduationCap className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-xl font-semibold text-[#1D1D1F]">
                        {edu.degree}
                      </h3>
                      <p className="font-label text-sm font-medium text-[#0066CC]">
                        {edu.institution}, {edu.university}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 shrink-0">
                    <span className="font-mono text-xs font-semibold text-[#1D1D1F] tabular-nums">
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#6E6E73]">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#D2D2D7]/50 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#6E6E73]">
                  {edu.focusAreas.map((area, idx) => (
                    <span key={area} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span className="text-[#2E3642]">{area}</span>
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Experience Timeline */}
          <div className="flex flex-col gap-6">
            <div
              data-gsap="section-header"
              className="flex flex-col items-center text-center gap-3"
            >
              <span className="font-label text-xs font-semibold tracking-wider uppercase text-[#6E6E73]">
                Journey
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1D1D1F] text-balance">
                Experience.
              </h2>
            </div>

            <div className="relative pl-8 border-l border-[#D2D2D7] flex flex-col gap-6">
              {EXPERIENCES.map((item) => {
                const isExpanded = expandedRoleId === item.id;
                return (
                  <article
                    key={item.id}
                    data-gsap="reveal-up"
                    className="relative p-7 sm:p-8 rounded-[32px] bg-[#F5F5F7]/70 hover:bg-white/90 backdrop-blur-xl border border-[#D2D2D7]/50 shadow-sm flex flex-col gap-2 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span
                      className={`absolute -left-[41px] top-8 w-4 h-4 rounded-full border-4 border-white ${item.dotColorClass}`}
                      aria-hidden="true"
                    />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h3 className="font-title text-xl font-semibold text-[#1D1D1F]">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs font-medium text-[#6E6E73] tabular-nums whitespace-nowrap shrink-0">
                        {item.period}
                      </span>
                    </div>

                    <p className="font-label text-sm font-medium text-[#0066CC]">
                      {item.companyAndLocation}
                    </p>

                    <p className="font-body text-[15px] leading-6 text-[#6E6E73]">
                      {item.description}
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedRoleId(isExpanded ? null : item.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D1D1F] hover:text-[#0066CC] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded"
                      >
                        <span>
                          {isExpanded ? 'Hide key responsibilities' : 'View key responsibilities'}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isExpanded && (
                        <ul className="mt-3 pt-3 border-t border-[#D2D2D7]/50 flex flex-col gap-1.5 text-sm text-[#2E3642]">
                          {item.deliverables.map((deliverable) => (
                            <li key={deliverable} className="flex items-start gap-2">
                              <span className="text-[#0071E3] font-semibold" aria-hidden="true">
                                ·
                              </span>
                              <span>{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Achievements Grid from Resume */}
          <div className="flex flex-col gap-6 pt-2">
            <div
              data-gsap="section-header"
              className="flex flex-col items-center text-center gap-2"
            >
              <span className="font-label text-xs font-semibold tracking-wider uppercase text-[#6E6E73]">
                Recognition &amp; Certifications
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
                Achievements.
              </h3>
            </div>

            <div data-gsap="stagger-group" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ACHIEVEMENTS.map((achievement) => (
                <div
                  key={achievement.id}
                  data-gsap="stagger-card"
                  className="p-5 rounded-3xl bg-[#F5F5F7]/70 border border-[#D2D2D7]/50 flex items-start gap-3.5"
                >
                  <span className="w-10 h-10 rounded-2xl bg-white border border-[#D2D2D7]/50 text-[#0071E3] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#6E6E73] tabular-nums">
                      <span className="font-semibold text-[#1D1D1F] font-sans text-sm">
                        {achievement.title}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{achievement.year}</span>
                    </div>
                    <p className="text-xs leading-5 text-[#6E6E73]">{achievement.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
