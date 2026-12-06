import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { EXPERIENCES, PROJECTS, SKILLS } from '../data/portfolioData';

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

  const handleDownloadText = () => {
    const content = [
      'BARAD ARYAN — FULL-STACK MERN ENGINEER',
      'Email: hello@baradaryan.dev | Web: baradaryan.dev',
      '',
      'SUMMARY',
      'Architecting fast, accessible React & Next.js interfaces backed by resilient Node.js, Express, and MongoDB services.',
      '',
      'CORE STACK',
      SKILLS.map((s) => `${s.name} (${s.subtitle})`).join(' · '),
      '',
      'EXPERIENCE',
      ...EXPERIENCES.flatMap((exp) => [
        `${exp.role} — ${exp.companyAndLocation} (${exp.period})`,
        exp.description,
        ...exp.deliverables.map((d) => `  - ${d}`),
        '',
      ]),
      'SELECTED PROJECTS',
      ...PROJECTS.map(
        (p) => `${p.title} [${p.stack.join(', ')}] — ${p.description}`
      ),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Barad_Aryan_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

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
              Barad Aryan
            </h2>
            <p className="font-body text-sm text-[#6E6E73] mt-1">
              Full-Stack MERN Engineer · hello@baradaryan.dev · India (Remote Friendly)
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
          <div>
            <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-[#6E6E73] mb-2">
              Core Technologies
            </h3>
            <p className="font-mono text-xs text-[#1D1D1F] leading-6">
              {SKILLS.map((s) => s.name).join(' · ')}
            </p>
          </div>

          <div>
            <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-[#6E6E73] mb-3">
              Experience
            </h3>
            <div className="flex flex-col gap-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7]/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-title font-semibold text-[#1D1D1F]">{exp.role}</span>
                    <span className="font-mono text-xs text-[#6E6E73] tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-[#0066CC] mt-0.5">
                    {exp.companyAndLocation}
                  </div>
                  <p className="mt-2 text-xs leading-5 text-[#6E6E73]">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-[#6E6E73] mb-2">
              Selected Engineering Builds
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="p-3.5 rounded-2xl border border-[#D2D2D7]/60 flex flex-col gap-1"
                >
                  <div className="font-title font-semibold text-[#1D1D1F]">{project.title}</div>
                  <div className="font-mono text-[11px] text-[#6E6E73]">
                    {project.stack.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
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
            Jump to full Experience timeline
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-[#EAEAEF] text-[#1D1D1F] font-label text-sm font-medium transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-label text-sm font-medium transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
