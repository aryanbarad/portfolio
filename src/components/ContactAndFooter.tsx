import { useEffect, useState, type ChangeEvent, type FormEvent, type RefObject } from 'react';
import { Check, CheckCircle2, Copy, Link, Mail, Phone, Send, X, AlertCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactAndFooterProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
  onNavigate: (id: string) => void;
}

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ToastState {
  title: string;
  description: string;
  variant: 'default' | 'destructive';
}

const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'c2076efe-9e8a-4571-9d88-0752d83e1d24';

function validateContactForm(data: ContactFormData): {
  success: boolean;
  data: ContactFormData;
  errors: Record<string, string>;
} {
  const trimmed: ContactFormData = {
    name: data.name.trim(),
    email: data.email.trim(),
    subject: data.subject.trim(),
    message: data.message.trim(),
  };

  const errors: Record<string, string> = {};

  if (trimmed.name.length < 1) {
    errors.name = 'Name is required';
  } else if (trimmed.name.length > 100) {
    errors.name = 'Name must be less than 100 characters';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
    errors.email = 'Invalid email address';
  } else if (trimmed.email.length > 255) {
    errors.email = 'Email must be less than 255 characters';
  }

  if (trimmed.subject.length < 1) {
    errors.subject = 'Subject is required';
  } else if (trimmed.subject.length > 200) {
    errors.subject = 'Subject must be less than 200 characters';
  }

  if (trimmed.message.length < 10) {
    errors.message = 'Message must be at least 10 characters';
  } else if (trimmed.message.length > 2000) {
    errors.message = 'Message must be less than 2000 characters';
  }

  return {
    success: Object.keys(errors).length === 0,
    data: trimmed,
    errors,
  };
}

export function ContactAndFooter({ nameInputRef, onNavigate }: ContactAndFooterProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<ToastState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    const validation = validateContactForm(formData);

    if (!validation.success) {
      setErrors(validation.errors);
      setToast({
        title: 'Validation Error',
        description: 'Please check the form and fix any errors.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: validation.data.name,
          email: validation.data.email,
          subject: validation.data.subject,
          message: validation.data.message,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setToast({
          title: 'Message Sent!',
          description: "Thanks! Your message has been sent — I'll get back to you soon.",
          variant: 'default',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      setToast({
        title: 'Error',
        description: 'Something went wrong. Please try again or contact me on LinkedIn.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 right-6 z-50 max-w-sm w-[calc(100%-3rem)] p-4 rounded-2xl backdrop-blur-2xl shadow-xl border flex items-start gap-3 transition-all ${
            toast.variant === 'destructive'
              ? 'bg-white/95 border-[#BA1A1A]/30 text-[#1D1D1F]'
              : 'bg-white/95 border-[#0071E3]/30 text-[#1D1D1F]'
          }`}
        >
          {toast.variant === 'destructive' ? (
            <AlertCircle className="w-5 h-5 text-[#BA1A1A] shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-[#0071E3] shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div className="flex-1 min-w-0">
            <p className="font-title text-sm font-semibold text-[#1D1D1F]">{toast.title}</p>
            <p className="font-body text-xs text-[#6E6E73] mt-0.5">{toast.description}</p>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-[#6E6E73] hover:text-[#1D1D1F] p-1 rounded-full cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 7. Contact (#F5F5F7) */}
      <section id="contact" className="relative overflow-hidden bg-[#F5F5F7] py-20 lg:py-28">
        <div
          aria-hidden="true"
          data-gsap="parallax-orb"
          className="pointer-events-none absolute -bottom-16 left-1/4 w-96 h-96 rounded-full bg-[#8EC5F0]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          data-gsap="parallax-orb"
          className="pointer-events-none absolute top-12 right-1/4 w-80 h-80 rounded-full bg-[#F4C6D0]/35 blur-3xl"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div
            data-gsap="section-header"
            className="flex flex-col items-center text-center gap-3 mb-12"
          >
            <span className="font-label text-xs font-semibold tracking-wider uppercase text-[#6E6E73]">
              Contact
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1D1D1F] text-balance">
              Get In Touch
            </h2>
            <p className="font-body text-base sm:text-lg text-[#6E6E73] text-pretty">
              Have a project in mind? Let&apos;s work together
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Left: Web3Forms Contact Card */}
            <div
              data-gsap="reveal-left"
              className="p-6 sm:p-8 rounded-[32px] bg-white/75 backdrop-blur-2xl border border-white shadow-lg"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="block font-label text-sm font-medium text-[#1D1D1F]"
                  >
                    Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`w-full px-4 py-3 rounded-2xl bg-white/85 border text-[#1D1D1F] placeholder-[#6E6E73] font-body text-[15px] focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-[#BA1A1A] focus:border-[#BA1A1A] focus:ring-[#BA1A1A]/20'
                        : 'border-[#D2D2D7] focus:border-[#0071E3] focus:ring-[#0071E3]/25'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs font-medium text-[#BA1A1A]">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="block font-label text-sm font-medium text-[#1D1D1F]"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className={`w-full px-4 py-3 rounded-2xl bg-white/85 border text-[#1D1D1F] placeholder-[#6E6E73] font-body text-[15px] focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-[#BA1A1A] focus:border-[#BA1A1A] focus:ring-[#BA1A1A]/20'
                        : 'border-[#D2D2D7] focus:border-[#0071E3] focus:ring-[#0071E3]/25'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs font-medium text-[#BA1A1A]">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="block font-label text-sm font-medium text-[#1D1D1F]"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className={`w-full px-4 py-3 rounded-2xl bg-white/85 border text-[#1D1D1F] placeholder-[#6E6E73] font-body text-[15px] focus:outline-none focus:ring-2 ${
                      errors.subject
                        ? 'border-[#BA1A1A] focus:border-[#BA1A1A] focus:ring-[#BA1A1A]/20'
                        : 'border-[#D2D2D7] focus:border-[#0071E3] focus:ring-[#0071E3]/25'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-xs font-medium text-[#BA1A1A]">{errors.subject}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block font-label text-sm font-medium text-[#1D1D1F]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                    className={`w-full px-4 py-3 rounded-2xl bg-white/85 border text-[#1D1D1F] placeholder-[#6E6E73] font-body text-[15px] focus:outline-none focus:ring-2 resize-none ${
                      errors.message
                        ? 'border-[#BA1A1A] focus:border-[#BA1A1A] focus:ring-[#BA1A1A]/20'
                        : 'border-[#D2D2D7] focus:border-[#0071E3] focus:ring-[#0071E3]/25'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs font-medium text-[#BA1A1A]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#0066CC] to-[#5E5CE6] hover:opacity-95 text-white font-label text-sm font-medium shadow-md hover:shadow-lg transition-all duration-150 disabled:opacity-70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>

            {/* Right: Direct Contact Cards */}
            <div data-gsap="reveal-right" className="space-y-6">
              <div className="p-6 rounded-[28px] bg-white/75 hover:bg-white/90 backdrop-blur-2xl border border-white shadow-md hover:shadow-lg transition-all">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-title font-semibold text-[#1D1D1F] mb-0.5">Email</h3>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm text-[#0066CC] hover:underline font-mono break-all"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="w-9 h-9 rounded-full bg-[#F5F5F7] hover:bg-[#EAEAEF] text-[#1D1D1F] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-[#0071E3]" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#6E6E73]" />
                    )}
                  </button>
                </div>
              </div>

              <div className="p-6 rounded-[28px] bg-white/75 hover:bg-white/90 backdrop-blur-2xl border border-white shadow-md hover:shadow-lg transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0">
                    <Link className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-title font-semibold text-[#1D1D1F] mb-0.5">LinkedIn</h3>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#0066CC] hover:underline font-medium"
                    >
                      Connect with me
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-[28px] bg-white/75 hover:bg-white/90 backdrop-blur-2xl border border-white shadow-md hover:shadow-lg transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0">
                    <Phone className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-title font-semibold text-[#1D1D1F] mb-0.5">Phone</h3>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="text-sm text-[#0066CC] hover:underline font-mono tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-[28px] bg-white/50 border border-[#D2D2D7]/60">
                <h3 className="font-title font-semibold text-[#1D1D1F] mb-2">
                  Alternative Contact
                </h3>
                <p className="text-sm leading-6 text-[#6E6E73]">
                  Prefer a quick message? Feel free to reach out via LinkedIn or email directly. I
                  typically respond within 24 hours.
                </p>
              </div>
            </div>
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
                rel="noopener noreferrer"
                className="font-body text-xs text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                {PROFILE.githubLabel}
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-xs text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                LinkedIn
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
