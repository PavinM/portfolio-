import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_INFO } from '../data/portfolio';
import { Magnetic } from './motion/MagneticButton';
import { SpotlightCard } from './motion/SpotlightCard';
import { SectionHeading } from './SectionHeading';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [draftReady, setDraftReady] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = SITE_INFO.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const composeBody = () =>
    `Hi Pavin,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n${form.email.trim()}`;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setDraftReady(false);
      return;
    }

    const subject =
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`;
    const mailto = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(composeBody())}`;

    setDraftReady(true);
    window.location.href = mailto;
  };

  const handleCopyMessage = async () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const text = `Subject: ${
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    }\n\n${composeBody()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      {/* Subtle Ambient Light Gradient Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-mesh-a absolute -bottom-24 right-[8%] h-[320px] w-[320px] rounded-full bg-[#2563EB]/[0.06] blur-3xl" />
        <div className="animate-mesh-b absolute left-[6%] top-[12%] h-[260px] w-[260px] rounded-full bg-[#059669]/[0.05] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          index="08"
          label="Get in Touch"
          title="Have an idea? Let's build something meaningful."
          description="I'm always interested in connecting with developers, exploring software engineering opportunities, collaborating on practical projects, and learning from the technology community."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 space-y-6 lg:col-span-5"
          >
            <SpotlightCard className="divide-y divide-[#F1F5F9] rounded-2xl border border-[#E5E7EB] bg-white/95 shadow-[0_4px_20px_-12px_rgba(15,23,42,0.08)]">
              {/* Email */}
              <div className="relative z-10 flex items-start justify-between gap-3 p-5">
                <div className="flex min-w-0 items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="mt-0.5 block truncate text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#2563EB]"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 text-xs font-medium text-[#334155] transition-colors hover:border-[#BFDBFE] hover:text-[#0F172A]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="inline-flex items-center gap-1 text-[#059669]"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="inline-flex items-center gap-1"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              {/* Phone */}
              <div className="relative z-10 flex items-start gap-3.5 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F5F7] text-[#334155]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                    Phone
                  </p>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="mt-0.5 block text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#2563EB]"
                  >
                    {SITE_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="relative z-10 flex items-start gap-3.5 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F5F7] text-[#334155]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#64748B]">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                    {SITE_INFO.location}
                  </p>
                </div>
              </div>
            </SpotlightCard>

            {/* Social Links */}
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                Developer Profiles
              </p>
              <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                <SocialProfileLink
                  href={SITE_INFO.socials.github}
                  label="GitHub"
                  handle="github.com/PavinM"
                  icon={<GitHubIcon className="h-4 w-4" />}
                />
                <SocialProfileLink
                  href={SITE_INFO.socials.linkedin}
                  label="LinkedIn"
                  handle="in/pavin-m-490284358"
                  icon={<LinkedInIcon className="h-4 w-4" />}
                />
                <SocialProfileLink
                  href={SITE_INFO.socials.leetcode}
                  label="LeetCode"
                  handle="leetcode.com/u/PavinM"
                  icon={<LeetCodeIcon className="h-4 w-4" />}
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Honest Mailto-Backed Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA]/90 p-6 shadow-[0_8px_30px_-18px_rgba(15,23,42,0.1)] backdrop-blur-sm sm:p-8"
            >
              <div className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[12.5px] text-[#475569]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                  aria-hidden="true"
                />
                <p>
                  This portfolio is static and has no backend mailer. Submitting prepares your message in your default email app addressed to{' '}
                  <strong className="font-medium text-[#0F172A]">
                    {SITE_INFO.email}
                  </strong>
                  .
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-[#334155]"
                  >
                    Name <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="h-11 w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-xs font-medium text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-[#334155]"
                  >
                    Email <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="h-11 w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1 text-xs font-medium text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-[#334155]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Internship opportunity, project collaboration, etc."
                  className="h-11 w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-[#334155]"
                >
                  Message <span className="text-[#2563EB]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full resize-y rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-xs font-medium text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              {draftReady && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 flex items-start gap-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 text-[13px] text-[#065F46]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Email draft opened in your mail client. If it did not launch automatically, copy your message below or email{' '}
                    <strong>{SITE_INFO.email}</strong> directly.
                  </span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.22}>
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    className="group inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-5 text-sm font-medium text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.65)] transition-all hover:bg-[#1D4ED8]"
                  >
                    <Send
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span>Compose Email</span>
                  </motion.button>
                </Magnetic>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleCopyMessage}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#D1D5DB] bg-white px-4 text-sm font-medium text-[#334155] transition-colors hover:border-[#9CA3AF] hover:text-[#0F172A]"
                >
                  {copiedMsg ? (
                    <>
                      <Check className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                      <span className="text-[#059669]">Message Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialProfileLink({
  href,
  label,
  handle,
  icon,
}: {
  href: string;
  label: string;
  handle: string;
  icon: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className="group flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors hover:border-[#BFDBFE] hover:bg-[#EFF6FF]/40"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="text-[#334155] transition-transform duration-200 group-hover:scale-110 group-hover:text-[#2563EB]">
          {icon}
        </span>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-[#0F172A]">{label}</div>
          <div className="truncate font-mono text-[11.5px] text-[#64748B]">
            {handle}
          </div>
        </div>
      </div>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB]"
        aria-hidden="true"
      />
    </motion.a>
  );
}
