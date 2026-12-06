import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Minus, Plus, RefreshCw, X } from 'lucide-react';
import { type ProjectItem } from '../data/portfolioData';
import { SmartImage } from './SmartImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialMode: 'case-study' | 'live-demo';
  onClose: () => void;
  onDiscussProject: (projectTitle: string) => void;
}

function InteractiveLiveSandbox({ project }: { project: ProjectItem }) {
  // CloudPulse state
  const [region, setRegion] = useState<'us-east' | 'eu-west' | 'ap-south'>('ap-south');
  const [burstMode, setBurstMode] = useState(false);

  // Veloce state
  const [finish, setFinish] = useState<'Silver' | 'Space Black' | 'Starlight'>('Silver');
  const [cartQty, setCartQty] = useState(1);

  // Orbit state
  const [orbitPreset, setOrbitPreset] = useState<'Front' | 'Isometric' | 'Exploded'>('Isometric');
  const [material, setMaterial] = useState<'Anodized' | 'Glass' | 'Matte'>('Anodized');

  // Monarch state
  const [endpoint, setEndpoint] = useState<'/v1/telemetry' | '/v1/auth/rotate' | '/v1/orders'>('/v1/telemetry');
  const [tokensLeft, setTokensLeft] = useState(48);
  const [lastLatency, setLastLatency] = useState(11);
  const [cacheStatus, setCacheStatus] = useState<'HIT' | 'MISS'>('HIT');

  if (project.id === 'cloudpulse') {
    const baseEvents = region === 'us-east' ? 14820 : region === 'eu-west' ? 11450 : 15310;
    const eventsPerMin = burstMode ? Math.round(baseEvents * 1.42) : baseEvents;
    const p95 = burstMode ? 245 : region === 'ap-south' ? 162 : 184;

    return (
      <div className="p-6 rounded-2xl bg-[#1C1C1E] text-[#F5F5F7] border border-white/15 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {(['ap-south', 'us-east', 'eu-west'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`px-3 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                  region === r
                    ? 'bg-[#0071E3] text-white'
                    : 'bg-white/10 text-[#A1A1A6] hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setBurstMode((prev) => !prev)}
            className={`px-3.5 py-1.5 rounded-full font-label text-xs font-medium transition-colors cursor-pointer ${
              burstMode ? 'bg-[#E8E36A] text-[#1D1D1F]' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {burstMode ? 'Burst Load Active' : 'Simulate Traffic Burst'}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xs text-[#A1A1A6]">Events / min</div>
            <div className="mt-1 font-mono text-xl font-semibold tabular-nums">
              {eventsPerMin.toLocaleString()}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xs text-[#A1A1A6]">Stream p95</div>
            <div className="mt-1 font-mono text-xl font-semibold tabular-nums">{p95} ms</div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-xs text-[#A1A1A6]">MongoDB Buffers</div>
            <div className="mt-1 font-mono text-xl font-semibold tabular-nums">
              {burstMode ? '99.4% flush' : '100% flush'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'veloce') {
    const unitPrice = 249;
    return (
      <div className="p-6 rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7] flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-title text-lg font-semibold text-[#1D1D1F]">
              Veloce Studio Monitor Arm
            </div>
            <div className="text-sm text-[#6E6E73]">
              Machined aluminum · {finish} finish
            </div>
          </div>
          <div className="font-mono text-xl font-semibold text-[#1D1D1F] tabular-nums">
            ${(unitPrice * cartQty).toLocaleString()}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {(['Silver', 'Space Black', 'Starlight'] as const).map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setFinish(color)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  finish === color
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-white border border-[#D2D2D7] text-[#1D1D1F]'
                }`}
              >
                {color}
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

  if (project.id === 'orbit') {
    const rotation =
      orbitPreset === 'Front'
        ? 'rotate-0 scale-100'
        : orbitPreset === 'Isometric'
        ? 'rotate-12 scale-105'
        : '-rotate-12 scale-110';
    const boxSurface =
      material === 'Anodized'
        ? 'from-[#D2D2D7] to-[#6E6E73]'
        : material === 'Glass'
        ? 'from-[#8EC5F0]/80 to-[#5E5CE6]/70'
        : 'from-[#2E3642] to-[#1C1C1E]';

    return (
      <div className="p-6 rounded-2xl bg-[#1C1C1E] text-white border border-white/15 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {(['Front', 'Isometric', 'Exploded'] as const).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setOrbitPreset(preset)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  orbitPreset === preset
                    ? 'bg-[#E8E36A] text-[#1D1D1F]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {(['Anodized', 'Glass', 'Matte'] as const).map((mat) => (
              <button
                key={mat}
                type="button"
                onClick={() => setMaterial(mat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  material === mat
                    ? 'bg-[#0071E3] text-white'
                    : 'bg-white/10 text-[#A1A1A6] hover:text-white'
                }`}
              >
                {mat}
              </button>
            ))}
          </div>
        </div>

        <div className="h-36 rounded-xl bg-black/50 border border-white/10 flex items-center justify-center overflow-hidden">
          <div
            className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${boxSurface} border border-white/30 shadow-2xl transition-all duration-300 ${rotation}`}
          />
        </div>
      </div>
    );
  }

  // Monarch API Gateway
  const handleSendTestRequest = () => {
    setTokensLeft((t) => (t > 1 ? t - 1 : 50));
    const nextCache = Math.random() > 0.25 ? 'HIT' : 'MISS';
    setCacheStatus(nextCache);
    setLastLatency(nextCache === 'HIT' ? 8 + Math.floor(Math.random() * 6) : 34 + Math.floor(Math.random() * 14));
  };

  return (
    <div className="p-6 rounded-2xl bg-[#1C1C1E] text-white border border-white/15 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(['/v1/telemetry', '/v1/auth/rotate', '/v1/orders'] as const).map((route) => (
            <button
              key={route}
              type="button"
              onClick={() => setEndpoint(route)}
              className={`px-3 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                endpoint === route
                  ? 'bg-[#5E5CE6] text-white'
                  : 'bg-white/10 text-[#A1A1A6] hover:text-white'
              }`}
            >
              {route}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleSendTestRequest}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Send Request</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="text-xs text-[#A1A1A6]">Redis Cache</div>
          <div className="mt-1 font-mono text-lg font-semibold">{cacheStatus}</div>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="text-xs text-[#A1A1A6]">Gateway Latency</div>
          <div className="mt-1 font-mono text-lg font-semibold tabular-nums">{lastLatency} ms</div>
        </div>
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <div className="text-xs text-[#A1A1A6]">Bucket Tokens</div>
          <div className="mt-1 font-mono text-lg font-semibold tabular-nums">{tokensLeft} / 50</div>
        </div>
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
            <div className="overflow-hidden rounded-2xl border border-[#D2D2D7]/60 bg-[#F5F5F7] aspect-video">
              <SmartImage
                src={project.imageUrl}
                alt={project.imageAlt}
                title={project.title}
                accentColor={project.accentColor}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-2xl border border-[#D2D2D7]/60 bg-[#F5F5F7] aspect-video">
              <SmartImage
                src={project.imageUrl}
                alt={project.imageAlt}
                title={project.title}
                accentColor={project.accentColor}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              {project.caseStudy.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7]/50"
                >
                  <div className="text-xs text-[#6E6E73]">{metric.label}</div>
                  <div className="mt-1 font-mono text-lg sm:text-xl font-semibold text-[#1D1D1F] tabular-nums">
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
                Engineering Highlights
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
          <div className="font-mono text-xs text-[#6E6E73]">
            Role: <span className="text-[#1D1D1F] font-medium">{project.caseStudy.role}</span>
          </div>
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
