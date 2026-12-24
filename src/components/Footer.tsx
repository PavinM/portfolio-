import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, SITE_INFO } from '../data/portfolio';
import { AvatarLogo } from './avatar/AvatarLogo';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { scrollYProgress } = useScroll();
  const ringProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E5E7EB] bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <div className="flex items-center gap-2.5">
              <AvatarLogo size="md" />
              <span className="text-base font-bold tracking-tight text-[#0F172A]">
                {SITE_INFO.name}
              </span>
            </div>
            <p className="mt-2.5 text-sm text-[#64748B]">
              Designed and developed with passion.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={SITE_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#475569] transition-all hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:text-[#0F172A]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#475569] transition-all hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:text-[#0F172A]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_INFO.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#475569] transition-all hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:text-[#0F172A]"
              >
                <LeetCodeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#475569]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-[#2563EB]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E5E7EB] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_INFO.name}. All rights reserved.
          </p>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5E7EB] bg-white py-1.5 pl-2 pr-3.5 text-xs font-medium text-[#334155] shadow-sm transition-colors hover:border-[#BFDBFE] hover:text-[#0F172A]"
          >
            <span className="relative flex h-6 w-6 items-center justify-center">
              <svg viewBox="0 0 28 28" className="h-full w-full -rotate-90">
                <circle
                  cx="14"
                  cy="14"
                  r="11"
                  stroke="#E5E7EB"
                  strokeWidth="2"
                  fill="none"
                />
                <motion.circle
                  cx="14"
                  cy="14"
                  r="11"
                  stroke="#2563EB"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  style={{ pathLength: ringProgress }}
                />
              </svg>
              <ArrowUp
                className="absolute h-3 w-3 text-[#2563EB] transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
            <span>Back to top</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
