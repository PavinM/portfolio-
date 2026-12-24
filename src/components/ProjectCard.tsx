import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Award, CheckCircle2 } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { SpotlightCard } from './motion/SpotlightCard';
import {
  AdaptIQPreview,
  AgroSensePreview,
  PlacementPortalPreview,
  ReworkLedgerPreview,
} from './ProjectPreviews';
import { GitHubIcon } from './SocialIcons';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  delayMs?: number;
}

export function FeaturedProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard
        emerald
        shimmer
        className="rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_4px_24px_-12px_rgba(15,23,42,0.08)] transition-shadow duration-300 hover:shadow-[0_20px_50px_-20px_rgba(15,23,42,0.16)]"
      >
        <article className="relative z-10 grid lg:grid-cols-12">
          {/* Left: Narrative & Verified Metrics */}
          <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:col-span-6 lg:p-9">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1D4ED8] ring-1 ring-inset ring-[#BFDBFE]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                Featured · {project.index}
              </span>
              <span className="text-xs font-medium text-[#64748B]">
                {project.category}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-bold tracking-[-0.025em] text-[#0F172A] sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-3 text-[15px] leading-[1.7] text-[#475569]">
              {project.summary}
            </p>

            {/* Verified Key Metrics */}
            {project.metrics && (
              <dl className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-3.5"
                  >
                    <dd className="font-mono text-xl font-bold tabular-nums tracking-tight text-[#0F172A]">
                      {metric.value}
                    </dd>
                    <dt className="mt-0.5 text-[11px] font-medium leading-snug text-[#475569]">
                      {metric.label}
                    </dt>
                  </div>
                ))}
              </dl>
            )}

            {/* Key Contributions */}
            <ul className="mt-5 space-y-2 text-[13.5px] leading-relaxed text-[#334155]">
              {project.contributions.slice(0, 4).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Tech Stack */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#E5E7EB] bg-[#F4F5F7] px-2.5 py-1 text-[11.5px] font-medium text-[#1E293B]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => onSelect(project)}
                className="group inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-[#0F172A] px-4.5 text-[13.5px] font-medium text-white shadow-sm transition-all hover:bg-[#1E293B] hover:shadow-[0_8px_20px_-8px_rgba(15,23,42,0.5)]"
              >
                <span>Inspect Project Details</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#D1D5DB] px-4 text-[13.5px] font-medium text-[#0F172A] transition-colors hover:bg-[#F9FAFB]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#D1D5DB] px-4 text-[13.5px] font-medium text-[#0F172A] transition-colors hover:bg-[#F9FAFB]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Right: Interactive Illustrative AgroSense AI Preview */}
          <AgroSensePreview />
        </article>
      </SpotlightCard>
    </motion.div>
  );
}

function renderPreview(id: string) {
  switch (id) {
    case 'adaptiq':
      return <AdaptIQPreview />;
    case 'placement-feedback-portal':
      return <PlacementPortalPreview />;
    case 'rework-ledger':
      return <ReworkLedgerPreview />;
    default:
      return null;
  }
}

export function ProjectCard({
  project,
  onSelect,
  delayMs = 0,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.5,
        delay: delayMs / 1000,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <SpotlightCard
        tilt
        maxTilt={3}
        shimmer
        className="group flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_2px_12px_-6px_rgba(15,23,42,0.06)] transition-shadow duration-300 hover:border-[#BFDBFE] hover:shadow-[0_18px_40px_-18px_rgba(15,23,42,0.16)]"
      >
        <div className="relative z-10 flex h-full flex-col">
          {/* Illustrative Project UI Preview */}
          <div className="transition-transform duration-300 group-hover:scale-[1.015]">
            {renderPreview(project.id)}
          </div>

          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2563EB]">
                {project.category}
              </p>
              <span className="font-mono text-[11px] font-medium text-[#94A3B8]">
                {project.index}
              </span>
            </div>

            {project.recognition && (
              <span className="mt-2.5 inline-flex w-fit items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#047857] ring-1 ring-inset ring-[#A7F3D0]">
                <Award className="h-3 w-3" aria-hidden="true" />
                {project.recognition}
              </span>
            )}

            <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-[-0.015em] text-[#0F172A]">
              {project.title}
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">
              {project.summary}
            </p>

            <ul className="mt-3.5 space-y-1.5 text-[12.5px] leading-relaxed text-[#334155]">
              {project.contributions.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-5">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E5E7EB] bg-[#F4F5F7] px-2 py-0.5 text-[11px] font-medium text-[#334155]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#F1F5F9] pt-3.5">
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                >
                  <span>View Details</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source code on GitHub`}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] text-[#475569] transition-colors hover:text-[#0F172A]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] text-[#475569] transition-colors hover:text-[#0F172A]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
