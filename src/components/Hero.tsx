import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Mail } from 'lucide-react';
import { SITE_INFO } from '../data/portfolio';
import { HeroAvatarStage } from './avatar/HeroAvatarStage';
import { Magnetic } from './motion/MagneticButton';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';

interface HeroProps {
  onDownloadResume: () => void;
  checkingResume: boolean;
}

const HEADLINE_WORDS: { text: string; highlight?: boolean }[] = [
  { text: 'Building' },
  { text: 'Intelligent', highlight: true },
  { text: 'Solutions', highlight: true },
  { text: 'Through' },
  { text: 'Code.' },
];

export function Hero({ onDownloadResume, checkingResume }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % SITE_INFO.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-white"
    >
      {/* Subtle Animated Light Gradient Mesh + Grid */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-grid-bg hero-grid-mask absolute inset-0" />
        <div className="animate-mesh-a absolute -top-24 left-[8%] h-[340px] w-[340px] rounded-full bg-[#2563EB]/[0.065] blur-3xl sm:h-[420px] sm:w-[420px]" />
        <div className="animate-mesh-b absolute right-[5%] top-[8%] h-[320px] w-[320px] rounded-full bg-[#059669]/[0.05] blur-3xl sm:h-[400px] sm:w-[400px]" />
        <span className="animate-bob-slow hidden h-2.5 w-2.5 rotate-45 rounded-[2px] border border-[#2563EB]/25 bg-white/70 sm:absolute sm:left-[47%] sm:top-[16%] sm:block" />
        <span className="animate-bob-delayed hidden h-2 w-2 rounded-full bg-[#059669]/30 sm:absolute sm:bottom-[14%] sm:left-[4%] sm:block" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column — Narrative & CTAs */}
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white/90 px-3 py-1 shadow-[0_1px_2px_rgba(15,23,42,0.04)] backdrop-blur-sm">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#059669]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155]">
                  {SITE_INFO.greeting}
                </span>
              </span>

              <span className="inline-flex h-6 min-w-[152px] items-center overflow-hidden rounded-full border border-[#BFDBFE] bg-[#EFF6FF]/85 px-3 text-[11.5px] font-semibold text-[#1D4ED8]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={SITE_INFO.rotatingRoles[roleIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="whitespace-nowrap"
                  >
                    {SITE_INFO.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            {/* Word-by-word masked reveal heading */}
            <h1 className="flex flex-wrap gap-x-[0.26em] text-[2.15rem] font-bold leading-[1.09] tracking-[-0.038em] text-[#0F172A] sm:text-5xl lg:text-[3.3rem] xl:text-[3.55rem]">
              {HEADLINE_WORDS.map((word, idx) => (
                <span
                  key={word.text}
                  className="inline-block overflow-hidden pb-1"
                >
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.06 + idx * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${
                      word.highlight ? 'heading-highlight text-[#0F172A]' : ''
                    }`}
                  >
                    {word.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-xl text-[15px] leading-[1.68] text-[#475569] sm:text-[16.5px]"
            >
              {SITE_INFO.heroDescription}
            </motion.p>

            {/* Animated Tech Keywords */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex flex-wrap items-center gap-2 text-[12.5px] font-medium"
            >
              {SITE_INFO.heroHighlights.map((tech, idx) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + idx * 0.025, duration: 0.24 }}
                  whileHover={{ y: -2, borderColor: '#93C5FD' }}
                  className="cursor-default rounded-md border border-[#E5E7EB] bg-white/90 px-2.5 py-1 text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors hover:bg-[#EFF6FF]/60 hover:text-[#1D4ED8]"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>

            {/* Magnetic Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              <Magnetic strength={0.22}>
                <motion.a
                  href="#projects"
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex h-10 items-center gap-2 rounded-xl bg-[#2563EB] px-4.5 text-[13.5px] font-medium text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,0.65)] transition-all hover:bg-[#1D4ED8] hover:shadow-[0_12px_26px_-8px_rgba(37,99,235,0.75)] sm:h-11 sm:px-5 sm:text-sm"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.a>
              </Magnetic>

              <Magnetic strength={0.18}>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={onDownloadResume}
                  disabled={checkingResume}
                  className="group inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#D1D5DB] bg-white px-4 text-[13.5px] font-medium text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:border-[#93C5FD] hover:bg-[#F8FAFC] disabled:cursor-wait disabled:opacity-70 sm:h-11 sm:px-5 sm:text-sm"
                >
                  <Download
                    className="h-4 w-4 text-[#475569] transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{checkingResume ? 'Checking...' : 'Download Resume'}</span>
                </motion.button>
              </Magnetic>

              <Magnetic strength={0.16}>
                <a
                  href="#contact"
                  className="group inline-flex h-10 items-center gap-2 rounded-xl px-3.5 text-[13.5px] font-medium text-[#334155] transition-colors hover:bg-[#F4F5F7] hover:text-[#0F172A] sm:h-11 sm:px-4 sm:text-sm"
                >
                  <Mail
                    className="h-4 w-4 text-[#64748B] transition-colors group-hover:text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>Contact Me</span>
                </a>
              </Magnetic>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.44 }}
              className="mt-6 flex flex-wrap items-center gap-4 text-[13.5px] sm:text-sm"
            >
              <a
                href={SITE_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                <GitHubIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                <LinkedInIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>
              <a
                href={SITE_INFO.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                <LeetCodeIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                <span>LeetCode</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#94A3B8] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB]" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Compact Info Strip */}
            <motion.dl
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.48 }}
              className="mt-7 grid max-w-lg grid-cols-3 divide-x divide-[#E5E7EB] border-y border-[#E5E7EB] py-3.5"
            >
              {SITE_INFO.heroMetrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`flex flex-col justify-between ${
                    idx === 0 ? 'pr-3 sm:pr-4' : 'px-3 sm:px-4'
                  }`}
                >
                  <dt className="text-[11px] font-medium leading-tight text-[#64748B] sm:text-xs">
                    {metric.label}
                  </dt>
                  <dd className="mt-1 text-lg font-bold tabular-nums tracking-tight text-[#0F172A] sm:text-2xl">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right Column — Personal Interactive 3D Avatar */}
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <HeroAvatarStage />
          </div>
        </div>
      </div>
    </section>
  );
}
