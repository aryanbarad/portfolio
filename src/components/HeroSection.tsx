import { ChevronRight } from 'lucide-react';
import { HERO_PREVIEW } from '../data/portfolioData';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  onViewProjects: () => void;
  onOpenResume: () => void;
  onOpenFeaturedPreview: () => void;
}

export function HeroSection({
  onViewProjects,
  onOpenResume,
  onOpenFeaturedPreview,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-black via-[#1C1C1E] to-[#1D1D1F] text-[#F5F5F7] py-20 lg:py-28"
    >
      {/* Ambient blurred orbs behind dark glass */}
      <div
        aria-hidden="true"
        data-gsap="parallax-orb"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#8EC5F0]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        data-gsap="parallax-orb"
        className="pointer-events-none absolute top-32 right-1/4 w-96 h-96 rounded-full bg-[#5E5CE6]/25 blur-3xl"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center text-center gap-6">
        <span
          data-gsap="hero-item"
          className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/15 font-label text-xs font-semibold tracking-wider uppercase text-[#8EC5F0]"
        >
          Full-Stack MERN Engineer
        </span>

        <h1
          data-gsap="hero-item"
          className="font-display text-4xl sm:text-5xl lg:text-[64px] lg:leading-[68px] font-bold tracking-[-0.025em] text-[#F5F5F7] text-balance max-w-4xl"
        >
          Hi, I&apos;m Barad Aryan. I build full-stack web experiences.
        </h1>

        <p
          data-gsap="hero-item"
          className="font-body text-base sm:text-lg leading-7 text-[#A1A1A6] text-pretty max-w-2xl"
        >
          Architecting fast, accessible React.js &amp; Redux Toolkit interfaces backed by resilient
          Node.js, Express.js, and MongoDB REST APIs.
        </p>

        <div
          data-gsap="hero-item"
          className="flex flex-wrap items-center justify-center gap-6 pt-1"
        >
          <button
            type="button"
            onClick={onViewProjects}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white font-label text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] cursor-pointer"
          >
            View Projects
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center justify-center gap-1 px-4 py-3 rounded-full text-[#8EC5F0] hover:text-white font-label text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8EC5F0] cursor-pointer"
          >
            <span>Download Resume</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 3D Floating Glass Laptop Stage */}
        <div
          data-gsap="hero-stage"
          className="hero-device-stage relative mt-6 w-full max-w-[760px] pt-8 pb-12"
        >
          <div className="hidden sm:block absolute top-[8%] -right-[1%] z-20 px-4 py-2 rounded-full text-[13px] font-semibold text-[#F5F5F7] bg-white/10 backdrop-blur-xl border border-white/25 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)] pointer-events-none">
            React
          </div>
          <div className="hidden sm:block absolute bottom-[20%] -left-[2%] z-20 px-4 py-2 rounded-full text-[13px] font-semibold text-[#F5F5F7] bg-white/10 backdrop-blur-xl border border-white/25 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)] pointer-events-none">
            Node.js
          </div>
          <div className="hidden sm:block absolute top-[48%] -right-[4%] z-20 px-4 py-2 rounded-full text-[13px] font-semibold text-[#F5F5F7] bg-white/10 backdrop-blur-xl border border-white/25 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)] pointer-events-none">
            MongoDB
          </div>

          <div className="hero-device-3d">
            <div className="rounded-[26px] p-3.5 bg-white/10 backdrop-blur-[22px] backdrop-saturate-150 border border-white/28 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.4)]">
              <button
                type="button"
                onClick={onOpenFeaturedPreview}
                aria-label="Inspect Video Streaming Platform interactive preview"
                className="relative block w-full aspect-[16/10] rounded-[14px] overflow-hidden bg-[#050507] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
              >
                <SmartImage
                  src={HERO_PREVIEW.imageUrl}
                  alt={HERO_PREVIEW.imageAlt}
                  title="Video Streaming Platform"
                  accentColor="#5E5CE6"
                  hideFallbackLabel
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.22),rgba(255,255,255,0)_38%)]"
                />
              </button>
            </div>

            <div
              aria-hidden="true"
              className="hero-device-base relative h-[14px] mt-1.5 w-[106%] -ml-[3%] rounded-b-[22px] bg-white/10 backdrop-blur-[18px] border border-white/28 shadow-[0_24px_40px_-18px_rgba(0,0,0,0.6)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
