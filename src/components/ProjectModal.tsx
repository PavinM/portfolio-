import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, CheckCircle2, X } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { GitHubIcon } from './SocialIcons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E5E7EB] bg-white/95 px-6 py-5 backdrop-blur-sm sm:px-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[#2563EB]">
                    PROJECT {project.index}
                  </span>
                  <span className="text-[#CBD5E1]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">
                    {project.category}
                  </span>
                  {project.recognition && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-medium text-[#047857] ring-1 ring-inset ring-[#A7F3D0]">
                      <Award className="h-3 w-3" aria-hidden="true" />
                      {project.recognition}
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#0F172A] sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] text-[#475569] transition-colors hover:bg-[#F4F5F7] hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 px-6 py-6 sm:px-7">
              <p className="text-[15px] leading-relaxed text-[#334155]">
                {project.summary}
              </p>

              {project.metrics && (
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4"
                    >
                      <dd className="font-mono text-2xl font-bold tabular-nums text-[#0F172A]">
                        {metric.value}
                      </dd>
                      <dt className="mt-1 text-xs font-medium text-[#475569]">
                        {metric.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                    Problem Addressed
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#334155]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                    Technical Approach
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#334155]">
                    {project.approach}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                  Key Implementation Details
                </h4>
                <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[#334155]">
                  {project.contributions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E5E7EB] bg-[#F4F5F7] px-2.5 py-1 text-xs font-medium text-[#1E293B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-5">
                {project.githubUrl || project.liveUrl ? (
                  <div className="flex flex-wrap gap-2.5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1E293B]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub Repository</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D1D5DB] px-4 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F9FAFB]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-[#64748B]">
                    No public repository or live demo link has been attached for this project yet.
                  </p>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="h-9 cursor-pointer rounded-lg border border-[#D1D5DB] bg-white px-4 text-sm font-medium text-[#334155] transition-colors hover:bg-[#F9FAFB]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
