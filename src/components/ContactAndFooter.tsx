import { useState, type FormEvent, type RefObject } from 'react';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactAndFooterProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
  onNavigate: (id: string) => void;
}

interface SubmittedMessage {
  name: string;
  email: string;
  details: string;
  sentAt: string;
}

export function ContactAndFooter({ nameInputRef, onNavigate }: ContactAndFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedMessage | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDetails = details.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedDetails.length < 10) {
      setError('Please share a brief note about your project or role (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted({
        name: trimmedName,
        email: trimmedEmail,
        details: trimmedDetails,
        sentAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      setName('');
      setEmail('');
      setDetails('');
    }, 350);
  };

  return (
    <>
      {/* 7. Contact (#F5F5F7) */}
      <section id="contact" className="relative overflow-hidden bg-[#F5F5F7] py-20 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/4 w-96 h-96 rounded-full bg-[#8EC5F0]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-1/4 w-80 h-80 rounded-full bg-[#F4C6D0]/35 blur-3xl"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Contact info & Social icons */}
          <div className="lg:col-span-5 flex flex-col gap-5 pt-2">
            <span className="font-label text-xs font-semibold tracking-wider uppercase text-[#6E6E73]">
              Get in Touch
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1D1D1F] text-balance">
              Let&apos;s build something remarkable.
            </h2>
            <p className="font-body text-base sm:text-lg text-[#2E3642] text-pretty">
              Available for full-stack MERN roles, software engineering internships, and freelance
              web builds.
            </p>

            <div className="flex flex-col gap-2 text-sm text-[#2E3642] font-mono">
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 hover:text-[#0066CC] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#6E6E73]" aria-hidden="true" />
                <span className="tabular-nums">{PROFILE.phone}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="w-11 h-11 rounded-full bg-white/75 hover:bg-white backdrop-blur-xl border border-white text-[#1D1D1F] shadow-sm flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="w-11 h-11 rounded-full bg-white/75 hover:bg-white backdrop-blur-xl border border-white text-[#1D1D1F] shadow-sm flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                aria-label={`Email ${PROFILE.name}`}
                className="w-11 h-11 rounded-full bg-white/75 hover:bg-white backdrop-blur-xl border border-white text-[#1D1D1F] shadow-sm flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/75 hover:bg-white backdrop-blur-xl border border-white text-xs font-mono font-medium text-[#1D1D1F] shadow-sm transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0071E3]" aria-hidden="true" />
                    <span>Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#6E6E73]" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Glass Contact Form */}
          <div className="lg:col-span-7 p-8 rounded-[32px] bg-white/70 backdrop-blur-2xl border border-white shadow-lg">
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-4">
                <span className="w-11 h-11 rounded-full bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-xl font-semibold text-[#1D1D1F]">
                    Message received, {submitted.name}.
                  </h3>
                  <p className="font-body text-[15px] text-[#6E6E73]">
                    Thanks for reaching out at {submitted.sentAt}. I&apos;ll reply to{' '}
                    <span className="font-mono text-xs text-[#1D1D1F]">{submitted.email}</span>{' '}
                    within 24 hours.
                  </p>
                </div>
                <div className="w-full p-4 rounded-2xl bg-[#F5F5F7] border border-[#D2D2D7]/50 text-sm text-[#2E3642]">
                  {submitted.details}
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#1D1D1F] hover:bg-black text-white font-label text-sm font-medium transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-medium text-[#1D1D1F]">Your name</span>
                  <input
                    ref={nameInputRef}
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-[#D2D2D7] text-[#1D1D1F] placeholder-[#6E6E73] font-body text-[15px] focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/25 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-medium text-[#1D1D1F]">
                    Email address
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      aria-hidden="true"
                      className="w-4 h-4 absolute left-4 text-[#6E6E73] pointer-events-none"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      inputMode="email"
                      className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/80 border border-[#D2D2D7] text-[#1D1D1F] placeholder-[#6E6E73] font-body text-[15px] focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/25 focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-medium text-[#1D1D1F]">
                    Project details
                  </span>
                  <textarea
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Tell me about your product, timeline, or role..."
                    className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-[#D2D2D7] text-[#1D1D1F] placeholder-[#6E6E73] font-body text-[15px] focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/25 focus:outline-none resize-none"
                  />
                </label>

                {error && (
                  <p
                    role="alert"
                    className="text-sm font-medium text-[#BA1A1A] bg-[#BA1A1A]/10 px-4 py-2.5 rounded-xl"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-1 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#0066CC] to-[#5E5CE6] text-white font-label text-sm font-medium shadow-md hover:shadow-lg transition-all duration-150 disabled:opacity-70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 8. Footer (#F5F5F7) */}
      <footer className="bg-[#F5F5F7] border-t border-[#D2D2D7]/70 py-10 no-print">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-6 border-b border-[#D2D2D7]/60">
            <div className="col-span-2 md:col-span-1 flex flex-col gap-2">
              <span className="font-headline text-sm font-semibold text-[#1D1D1F]">
                {PROFILE.name}
              </span>
              <p className="font-body text-xs leading-5 text-[#6E6E73]">
                Full-stack MERN developer &amp; B.E. Computer Engineering student at OM Engineering
                College (GTU), Junagadh.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-[#1D1D1F]">Navigation</span>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                className="font-body text-xs text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                Home
              </a>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
                className="font-body text-xs text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                Projects
              </a>
              <a
                href="#skills"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('skills');
                }}
                className="font-body text-xs text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                Skills
              </a>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-[#1D1D1F]">Background</span>
              <a
                href="#education"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('education');
                }}
                className="font-body text-xs text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                Education
              </a>
              <a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('experience');
                }}
                className="font-body text-xs text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                Experience
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="font-body text-xs text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                Contact
              </a>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-[#1D1D1F]">Connect</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-body text-xs text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                {PROFILE.githubLabel}
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="font-body text-xs text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                {PROFILE.linkedinLabel}
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-body text-xs text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                {PROFILE.email}
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6E6E73]">
            <span>Copyright © 2026 {PROFILE.name}. All rights reserved.</span>
            <span>Built with MERN &amp; Cupertino Glass</span>
          </div>
        </div>
      </footer>
    </>
  );
}
