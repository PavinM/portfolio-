import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import type { ThemeMode } from '../../hooks/useTheme';
import { AvatarLogo } from '../avatar/AvatarLogo';
import { ThemeSwitcher } from '../theme/ThemeSwitcher';
import { CHAPTERS } from '../three/SceneConfig';

interface FloatingNavProps {
  activeChapter: number;
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  onDownloadResume: () => void;
  checkingResume: boolean;
}

export function FloatingNav({
  activeChapter,
  theme,
  onThemeChange,
  onDownloadResume,
  checkingResume,
}: FloatingNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <div
        className="mx-auto flex h-13 max-w-6xl items-center justify-between gap-3 rounded-2xl px-3.5 backdrop-blur-md transition-colors duration-500 sm:h-14 sm:px-4"
        style={{
          backgroundColor: 'var(--nav-bg)',
          border: '1px solid var(--border)',
        }}
      >
        {/* Brand Identity (Variant A 3D Avatar Logo) */}
        <a
          href="#introduction"
          className="inline-flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-[0.08em]"
          style={{ color: 'var(--ink)' }}
          aria-label="Pavin M — Back to top"
        >
          <AvatarLogo size="sm" />
          <span className="whitespace-nowrap">PAVIN M</span>
        </a>

        {/* Chapter Navigation */}
        <nav
          aria-label="Portfolio chapters"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {CHAPTERS.map((ch) => {
            const active = activeChapter === ch.index;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                aria-current={active ? 'true' : undefined}
                className="relative rounded-full px-2.5 py-1.5 text-[12px] font-medium transition-colors"
                style={{
                  color: active ? 'var(--accent-text)' : 'var(--ink-secondary)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="chapter-nav-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                    }}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1">
                  <span
                    className="font-mono text-[10px]"
                    style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}
                  >
                    {ch.number}
                  </span>
                  <span>{ch.label}</span>
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Theme Switcher + Resume */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ThemeSwitcher theme={theme} onChange={onThemeChange} />
          </div>

          <button
            type="button"
            onClick={onDownloadResume}
            disabled={checkingResume}
            className="hidden h-8 items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium text-white transition-transform hover:scale-[1.02] active:scale-[0.97] disabled:opacity-60 md:inline-flex"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{checkingResume ? '...' : 'Resume'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-8 w-8 items-center justify-center rounded-full lg:hidden"
            style={{
              border: '1px solid var(--border)',
              color: 'var(--ink)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl p-4 shadow-xl backdrop-blur-md lg:hidden"
            style={{
              backgroundColor: 'var(--nav-bg)',
              border: '1px solid var(--border)',
            }}
          >
            <nav aria-label="Mobile chapters" className="grid grid-cols-2 gap-1.5">
              {CHAPTERS.map((ch) => {
                const active = activeChapter === ch.index;
                return (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium"
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                      color: active ? 'var(--accent-text)' : 'var(--ink-secondary)',
                    }}
                  >
                    <span className="font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {ch.number}
                    </span>
                    <span>{ch.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
              <ThemeSwitcher theme={theme} onChange={onThemeChange} />
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadResume();
                }}
                disabled={checkingResume}
                className="inline-flex h-8 items-center gap-1.5 rounded-full px-4 text-xs font-medium text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
