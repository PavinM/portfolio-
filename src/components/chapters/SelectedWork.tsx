import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import { PROJECTS, type Project } from '../../data/portfolio';
import { ProjectModal } from '../ProjectModal';
import {
  AdaptIQPreview,
  AgroSensePreview,
  PlacementPortalPreview,
  ReworkLedgerPreview,
} from '../ProjectPreviews';

function renderIllustrativeVisual(id: string) {
  switch (id) {
    case 'agrosense-ai':
      return <AgroSensePreview />;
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

export function SelectedWork() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="work"
      aria-labelledby="work-chapter-title"
      className="relative px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="pointer-events-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ color: 'var(--accent)' }}
          >
            <span className="font-mono" style={{ color: 'var(--ink-muted)' }}>
              05
            </span>
            <span className="h-px w-6" style={{ backgroundColor: 'var(--border-strong)' }} />
            <span>Selected Work</span>
          </motion.div>

          <motion.h2
            id="work-chapter-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-3xl font-bold tracking-[-0.03em] sm:text-5xl"
            style={{ color: 'var(--ink)' }}
          >
            Projects Built With Purpose.
          </motion.h2>
          <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Four distinct builds spanning IoT-enabled AI, data drift monitoring, full-stack MERN workflows, and structured digital records. Previews are clearly labeled illustrative visualizations.
          </p>
        </div>

        {/* Four bespoke editorial chapter showcases */}
        <div className="pointer-events-auto mt-14 space-y-12">
          {PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="chapter-veil overflow-hidden rounded-3xl"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  {/* Narrative Side */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className="font-mono text-xs font-semibold"
                          style={{ color: 'var(--accent)' }}
                        >
                          {project.index}
                        </span>
                        <span
                          className="text-xs font-medium"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          {project.category}
                        </span>
                        {project.recognition && (
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                            style={{
                              backgroundColor: 'var(--secondary-soft)',
                              color: 'var(--secondary)',
                            }}
                          >
                            <Award className="h-3 w-3" aria-hidden="true" />
                            {project.recognition}
                          </span>
                        )}
                      </div>

                      <h3
                        className="mt-3 text-2xl font-bold tracking-[-0.025em] sm:text-[1.85rem]"
                        style={{ color: 'var(--ink)' }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="mt-3 text-[15px] leading-[1.72]"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {project.summary}
                      </p>

                      {project.metrics && (
                        <dl
                          className="mt-5 grid grid-cols-3 gap-4 border-y py-4"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          {project.metrics.map((m) => (
                            <div key={m.label}>
                              <dd
                                className="font-mono text-lg font-bold sm:text-xl"
                                style={{ color: 'var(--ink)' }}
                              >
                                {m.value}
                              </dd>
                              <dt
                                className="mt-0.5 text-[10.5px] leading-snug"
                                style={{ color: 'var(--ink-muted)' }}
                              >
                                {m.label}
                              </dt>
                            </div>
                          ))}
                        </dl>
                      )}

                      <ul
                        className="mt-5 space-y-2 text-[13.5px]"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {project.contributions.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: 'var(--secondary)' }}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-5" style={{ borderColor: 'var(--border)' }}>
                      <p
                        className="font-mono text-[11px]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        {project.techStack.join(' · ')}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        <span>Case Study</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  {/* Illustrative Visual Side (always rendered in clean light preview frame for readability) */}
                  <div
                    className={`flex items-center justify-center border-t bg-[#F8FAFC] p-5 sm:p-7 lg:col-span-6 lg:border-t-0 ${
                      reversed ? 'lg:order-1 lg:border-r' : 'lg:order-2 lg:border-l'
                    }`}
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_14px_34px_-20px_rgba(15,23,42,0.2)]">
                      {renderIllustrativeVisual(project.id)}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
