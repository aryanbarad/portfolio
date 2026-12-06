import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  RefreshCw,
  Send,
  X,
} from 'lucide-react';
import { type ProjectItem } from '../data/portfolioData';
import { ProjectPreviewCanvas } from './ProjectPreviewCanvas';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialMode: 'case-study' | 'live-demo';
  onClose: () => void;
  onDiscussProject: (projectTitle: string) => void;
}

function InteractiveLiveSandbox({ project }: { project: ProjectItem }) {
  // Video Streaming Platform state
  const [quality, setQuality] = useState<'480p' | '720p' | '1080p'>('1080p');
  const [tokenVersion, setTokenVersion] = useState(1);

  // E-Commerce state
  const [gateway, setGateway] = useState<'Stripe' | 'Razorpay'>('Razorpay');
  const [cartQty, setCartQty] = useState(2);

  // Real-Time Chat state
  const [room, setRoom] = useState<'#general' | '#mern-devs' | '#support'>('#mern-devs');
  const [onlineStatus, setOnlineStatus] = useState(true);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<string[]>([
    'Connected with JWT token verification.',
    'Online presence & instant notifications active.',
  ]);

  if (project.id === 'video-streaming') {
    const bitrate =
      quality === '1080p' ? '4.8 Mbps' : quality === '720p' ? '2.4 Mbps' : '1.1 Mbps';

    return (
      <div className="p-6 rounded-2xl bg-[#1C1C1E] text-[#F5F5F7] border border-white/15 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {(['480p', '720p', '1080p'] as const).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuality(q)}
                className={`px-3 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                  quality === q
                    ? 'bg-[#5E5CE6] text-white'
                    : 'bg-white/10 text-[#A1A1A6] hover:text-white'
                }`}
              >
                {q}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setTokenVersion((v) => v + 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Rotate JWT Refresh Token</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xs text-[#A1A1A6]">Cloudinary Stream</div>
            <div className="mt-1 font-mono text-lg font-semibold tabular-nums">{bitrate}</div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xs text-[#A1A1A6]">Protected Route</div>
            <div className="mt-1 font-mono text-lg font-semibold text-[#8EC5F0]">
              JWT v{tokenVersion}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xs text-[#A1A1A6]">MongoDB Lookup</div>
            <div className="mt-1 font-mono text-lg font-semibold tabular-nums">14 ms</div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'ecommerce') {
    const unitPrice = 2499;
    return (
      <div className="p-6 rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7] flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-title text-lg font-semibold text-[#1D1D1F]">
              MERN Store Cart &amp; Checkout
            </div>
            <div className="text-sm text-[#6E6E73]">
              Redux Toolkit cart state · Payment via {gateway}
            </div>
          </div>
          <div className="font-mono text-xl font-semibold text-[#1D1D1F] tabular-nums">
            ₹{(unitPrice * cartQty).toLocaleString('en-IN')}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {(['Razorpay', 'Stripe'] as const).map((provider) => (
              <button
                key={provider}
                type="button"
                onClick={() => setGateway(provider)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  gateway === provider
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-white border border-[#D2D2D7] text-[#1D1D1F]'
                }`}
              >
                {provider} Checkout
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 bg-white border border-[#D2D2D7] rounded-full px-2 py-1">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setCartQty((q) => Math.max(1, q - 1))}
              className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#F5F5F7] cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-sm font-medium px-2 tabular-nums">{cartQty}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setCartQty((q) => Math.min(8, q + 1))}
              className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#F5F5F7] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Real-Time Chat Application
  const handleSendChat = () => {
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev.slice(-3), `[${room}] You: ${trimmed}`]);
    setChatInput('');
  };

  return (
    <div className="p-6 rounded-2xl bg-[#1C1C1E] text-white border border-white/15 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(['#general', '#mern-devs', '#support'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoom(r)}
              className={`px-3 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                room === r
                  ? 'bg-[#E8E36A] text-[#1D1D1F] font-semibold'
                  : 'bg-white/10 text-[#A1A1A6] hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOnlineStatus((prev) => !prev)}
          className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-mono text-[#8EC5F0] cursor-pointer"
        >
          Status: {onlineStatus ? 'Online (Socket.io)' : 'Away'}
        </button>
      </div>

      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-1.5 font-mono text-xs">
        {messages.map((msg, i) => (
          <div key={`${msg}-${i}`} className="text-[#F5F5F7]">
            {msg}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleSendChat();
            }
          }}
          placeholder={`Send an instant message to ${room}...`}
          className="flex-1 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-sm text-white placeholder-[#A1A1A6] focus:outline-none focus:border-[#0071E3]"
        />
        <button
          type="button"
          onClick={handleSendChat}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Send</span>
        </button>
      </div>
    </div>
  );
}

export function ProjectModal({
  project,
  initialMode,
  onClose,
  onDiscussProject,
}: ProjectModalProps) {
  const [mode, setMode] = useState<'case-study' | 'live-demo'>(initialMode);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[32px] bg-white border border-[#D2D2D7] shadow-2xl p-6 sm:p-8 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#6E6E73]">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.caseStudy.timeline}</span>
              <span aria-hidden="true">·</span>
              <span>{project.domainUrl}</span>
            </div>
            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-full bg-[#F5F5F7] hover:bg-[#EAEAEF] text-[#1D1D1F] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Mode Switch */}
        <div className="inline-flex self-start p-1 rounded-full bg-[#F5F5F7] border border-[#D2D2D7]/60">
          <button
            type="button"
            onClick={() => setMode('case-study')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'case-study'
                ? 'bg-[#1D1D1F] text-white'
                : 'text-[#6E6E73] hover:text-[#1D1D1F]'
            }`}
          >
            Case Study
          </button>
          <button
            type="button"
            onClick={() => setMode('live-demo')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'live-demo'
                ? 'bg-[#1D1D1F] text-white'
                : 'text-[#6E6E73] hover:text-[#1D1D1F]'
            }`}
          >
            Interactive Demo
          </button>
        </div>

        {mode === 'live-demo' ? (
          <div className="flex flex-col gap-4">
            <InteractiveLiveSandbox project={project} />
            <div className="overflow-hidden rounded-2xl border border-[#D2D2D7]/60 bg-[#1C1C1E] aspect-video">
              <ProjectPreviewCanvas project={project} />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-2xl border border-[#D2D2D7]/60 bg-[#1C1C1E] aspect-video">
              <ProjectPreviewCanvas project={project} />
            </div>

            <div className="grid grid-cols-3 gap-4">
              {project.caseStudy.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7]/50"
                >
                  <div className="text-xs text-[#6E6E73]">{metric.label}</div>
                  <div className="mt-1 font-mono text-base sm:text-lg font-semibold text-[#1D1D1F] tabular-nums">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-sm font-semibold text-[#1D1D1F]">The Challenge</h3>
                <p className="font-body text-sm leading-6 text-[#6E6E73]">
                  {project.caseStudy.challenge}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-sm font-semibold text-[#1D1D1F]">
                  System Architecture
                </h3>
                <p className="font-body text-sm leading-6 text-[#6E6E73]">
                  {project.caseStudy.architecture}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="font-title text-sm font-semibold text-[#1D1D1F]">
                Key Resume Highlights
              </h3>
              <ul className="flex flex-col gap-2">
                {project.caseStudy.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#2E3642]">
                    <Check className="w-4 h-4 text-[#0071E3] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-[#D2D2D7]/60 flex flex-wrap items-center justify-between gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-[#0066CC] hover:underline"
          >
            View repository on GitHub ({project.githubUrl.replace('https://', '')})
          </a>
          <button
            type="button"
            onClick={() => onDiscussProject(project.title)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-label text-sm font-medium transition-colors cursor-pointer"
          >
            <span>Discuss a similar build</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
