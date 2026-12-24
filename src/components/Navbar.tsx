import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_INFO } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { Magnetic } from './motion/MagneticButton';
import { AvatarLogo } from './avatar/AvatarLogo';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface NavbarProps {
  onDownloadResume: () => void;
  checkingResume: boolean;
}

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar({ onDownloadResume, checkingResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled ? 'px-3 pt-2.5 sm:px-6' : 'px-0 pt-0'
      }`}
    >
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between transition-all duration-300 sm:h-16 ${
          scrolled
            ? 'rounded-2xl border border-[#E5E7EB]/90 bg-white/85 px-4 shadow-[0_8px_30px_-16px_rgba(15,23,42,0.16)] backdrop-blur-md sm:px-5'
            : 'border-b border-transparent bg-white/70 px-4 backdrop-blur-sm sm:px-6 lg:px-8'
        }`}
      >
        {/* Wordmark */}
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 text-sm font-bold tracking-[0.06em] text-[#0F172A] transition-opacity hover:opacity-85"
          aria-label="Pavin M — Back to top"
        >
          <motion.span
            whileHover={{ rotate: -5, scale: 1.07 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="inline-flex"
          >
            <AvatarLogo size="sm" />
          </motion.span>
          <span>{SITE_INFO.wordmark}</span>
        </a>

        {/* Desktop Nav with Animated Sliding Active Pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 rounded-full border border-[#E5E7EB]/70 bg-[#FAFAFA]/80 p-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`group relative rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#1D4ED8]'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_1px_3px_rgba(15,23,42,0.08)] ring-1 ring-[#E2E8F0]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {!isActive && (
                  <span
                    className="absolute bottom-1 left-3 right-3 h-px origin-left scale-x-0 bg-[#2563EB]/60 transition-transform duration-200 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={SITE_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#475569] transition-all hover:-translate-y-0.5 hover:bg-[#F4F5F7] hover:text-[#0F172A]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={SITE_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#475569] transition-all hover:-translate-y-0.5 hover:bg-[#F4F5F7] hover:text-[#0F172A]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <span className="mx-0.5 h-4 w-px bg-[#E5E7EB]" aria-hidden="true" />
          <Magnetic strength={0.2}>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={onDownloadResume}
              disabled={checkingResume}
              className="group inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 text-[12.5px] font-medium text-white shadow-[0_1px_2px_rgba(37,99,235,0.25)] transition-all hover:bg-[#1D4ED8] hover:shadow-[0_6px_16px_-6px_rgba(37,99,235,0.65)] disabled:cursor-wait disabled:opacity-70"
            >
              <Download
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <span>{checkingResume ? 'Checking...' : 'Resume'}</span>
            </motion.button>
          </Magnetic>
        </div>

        {/* Mobile Menu Trigger */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#0F172A] transition-colors hover:bg-[#F4F5F7] lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileOpen ? 'close' : 'open'}
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white/95 px-4 pb-5 pt-3 shadow-[0_18px_40px_-16px_rgba(15,23,42,0.18)] backdrop-blur-md lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.2 }}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'text-[#475569] hover:bg-[#F4F5F7] hover:text-[#0F172A]'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-4 flex items-center justify-between border-t border-[#E5E7EB] pt-4">
              <div className="flex items-center gap-2">
                <a
                  href={SITE_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#475569] transition-colors hover:text-[#0F172A]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#475569] transition-colors hover:text-[#0F172A]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadResume();
                }}
                disabled={checkingResume}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:opacity-70"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{checkingResume ? 'Checking...' : 'Download Resume'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
