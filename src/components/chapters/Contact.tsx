import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_INFO } from '../../data/portfolio';
import { AvatarLogo } from '../avatar/AvatarLogo';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from '../SocialIcons';

interface ContactProps {
  onDownloadResume: () => void;
  checkingResume: boolean;
}

export function Contact({ onDownloadResume, checkingResume }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [draftOpened, setDraftOpened] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || message.trim().length < 8) {
      setError('Please enter your name, email, and a short message.');
      setDraftOpened(false);
      return;
    }
    setError('');
    setDraftOpened(true);
    const subject = `Portfolio Inquiry from ${name.trim()}`;
    const body = `Hi Pavin,\n\n${message.trim()}\n\nBest,\n${name.trim()} (${email.trim()})`;
    window.location.href = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-chapter-title"
      className="relative flex min-h-screen flex-col justify-between px-4 pb-10 pt-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="pointer-events-auto max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ color: 'var(--accent)' }}
          >
            <span className="font-mono" style={{ color: 'var(--ink-muted)' }}>
              07
            </span>
            <span className="h-px w-6" style={{ backgroundColor: 'var(--border-strong)' }} />
            <span>Contact</span>
          </motion.div>

          <motion.h2
            id="contact-chapter-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-3xl font-bold tracking-[-0.035em] sm:text-5xl"
            style={{ color: 'var(--ink)' }}
          >
            Let&apos;s Build Something Meaningful.
          </motion.h2>

          <p className="mt-4 text-[15.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            I&apos;m always interested in connecting with developers, learning new technologies, collaborating on interesting ideas, and exploring software development opportunities.
          </p>

          {/* Direct Channels */}
          <div className="chapter-veil mt-8 space-y-4 rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center gap-2.5 text-sm font-semibold hover:opacity-80"
                style={{ color: 'var(--ink)' }}
              >
                <Mail className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <span>{SITE_INFO.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors"
                style={{
                  border: '1px solid var(--border)',
                  color: copied ? 'var(--secondary)' : 'var(--ink-secondary)',
                }}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 text-sm font-semibold hover:opacity-80"
              style={{ color: 'var(--ink)' }}
            >
              <Phone className="h-4 w-4" style={{ color: 'var(--ink-muted)' }} aria-hidden="true" />
              <span>{SITE_INFO.phone}</span>
            </a>

            <div className="flex flex-wrap gap-2 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
              {[
                { label: 'GitHub', href: SITE_INFO.socials.github, icon: <GitHubIcon className="h-3.5 w-3.5" /> },
                { label: 'LinkedIn', href: SITE_INFO.socials.linkedin, icon: <LinkedInIcon className="h-3.5 w-3.5" /> },
                { label: 'LeetCode', href: SITE_INFO.socials.leetcode, icon: <LeetCodeIcon className="h-3.5 w-3.5" /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-opacity hover:opacity-80"
                  style={{
                    border: '1px solid var(--border)',
                    color: 'var(--ink)',
                  }}
                >
                  {s.icon}
                  <span>{s.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                </a>
              ))}

              <button
                type="button"
                onClick={onDownloadResume}
                disabled={checkingResume}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </button>
            </div>

            {/* Honest mailto-backed message form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-3 border-t pt-5" style={{ borderColor: 'var(--border)' }}>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="h-10 rounded-xl px-3.5 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: 'var(--bg)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink)',
                  }}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  aria-label="Your email"
                  className="h-10 rounded-xl px-3.5 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: 'var(--bg)',
                    border: '1px solid var(--border)',
                    color: 'var(--ink)',
                  }}
                />
              </div>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a message (opens your default email app — no backend mailer configured)..."
                aria-label="Your message"
                className="w-full resize-none rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--bg)',
                  border: '1px solid var(--border)',
                  color: 'var(--ink)',
                }}
              />
              {error && <p className="text-xs font-medium text-red-500">{error}</p>}
              {draftOpened && (
                <p className="text-xs font-medium" style={{ color: 'var(--secondary)' }}>
                  Opened a draft in your email client addressed to {SITE_INFO.email}.
                </p>
              )}
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium text-white transition-transform hover:scale-[1.02] active:scale-[0.97]"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compose Email</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Minimal Editorial Closing Footer */}
      <footer
        className="pointer-events-auto mx-auto mt-20 flex w-full max-w-6xl flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-3">
          <AvatarLogo size="sm" />
          <div>
            <p className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>
              Thanks for exploring my world.
            </p>
            <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
              &copy; {new Date().getFullYear()} Pavin M
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-opacity hover:opacity-80"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            color: 'var(--ink)',
          }}
        >
          <ArrowUp className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <span>Back to top</span>
        </button>
      </footer>
    </section>
  );
}
