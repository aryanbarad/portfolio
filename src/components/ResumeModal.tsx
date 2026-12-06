import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToExperience: () => void;
}

export function ResumeModal({ open, onClose, onJumpToExperience }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[32px] bg-white border border-[#D2D2D7] shadow-2xl p-6 sm:p-8 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D2D2D7]/60 pb-5">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]"
            >
              {PROFILE.name}
            </h2>
            <p className="font-body text-xs sm:text-sm text-[#6E6E73] mt-1">
              {PROFILE.email} · {PROFILE.phone} · {PROFILE.linkedinLabel} · {PROFILE.githubLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="w-10 h-10 rounded-full bg-[#F5F5F7] hover:bg-[#EAEAEF] text-[#1D1D1F] flex items-center justify-center shrink-0 cursor-pointer no-print"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-5 text-sm text-[#2E3642]">
          {/* Education */}
          <div>
            <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-[#6E6E73] mb-2">
              Education
            </h3>
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7]/40 flex flex-col gap-0.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-title font-semibold text-[#1D1D1F]">
                    {edu.institution}, {edu.university}
                  </span>
                  <span className="font-mono text-xs text-[#6E6E73] tabular-nums">
                    {edu.location}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6E73]">
                  <span className="font-medium text-[#0066CC]">{edu.degree}</span>
                  <span className="font-mono tabular-nums">{edu.period}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-[#6E6E73] mb-2">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SKILL_CATEGORIES.map((group) => (
                <div
                  key={group.id}
                  className="p-3 rounded-2xl border border-[#D2D2D7]/60 text-xs leading-5"
                >
                  <span className="font-semibold text-[#1D1D1F]">{group.title}: </span>
                  <span className="text-[#6E6E73]">{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-[#6E6E73] mb-2">
              Experience
            </h3>
            <div className="flex flex-col gap-3">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7]/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-title font-semibold text-[#1D1D1F]">{exp.role}</span>
                    <span className="font-mono text-xs text-[#6E6E73] tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-[#0066CC] mt-0.5">
                    {exp.companyAndLocation}
                  </div>
                  <ul className="mt-2 space-y-1 text-xs leading-5 text-[#6E6E73]">
                    {exp.deliverables.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-[#6E6E73] mb-2">
              Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="p-3.5 rounded-2xl border border-[#D2D2D7]/60 flex flex-col gap-1"
                >
                  <div className="font-title text-xs font-semibold text-[#1D1D1F]">
                    {project.title}
                  </div>
                  <div className="font-mono text-[11px] text-[#6E6E73]">
                    {project.stack.slice(0, 3).join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-[#6E6E73] mb-2">
              Achievements
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#2E3642]">
              {ACHIEVEMENTS.map((item) => (
                <li
                  key={item.id}
                  className="p-3 rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7]/40"
                >
                  {item.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-[#D2D2D7]/60 flex flex-wrap items-center justify-between gap-3 no-print">
          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpToExperience();
            }}
            className="text-sm font-medium text-[#0066CC] hover:underline cursor-pointer"
          >
            Jump to Education &amp; Experience
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-[#EAEAEF] text-[#1D1D1F] font-label text-sm font-medium transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print</span>
            </button>
            <a
              href={PROFILE.resumePdfUrl}
              download="Aryan_Barad_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-label text-sm font-medium transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download PDF Resume</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
