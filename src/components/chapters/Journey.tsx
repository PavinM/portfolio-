import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, GraduationCap, RotateCw, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  ACTIVITIES,
  CERTIFICATIONS,
  EDUCATION,
} from '../../data/portfolio';

export function Journey() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <section
      id="journey"
      aria-labelledby="journey-chapter-title"
      className="relative px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="pointer-events-auto flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]"
              style={{ color: 'var(--accent)' }}
            >
              <span className="font-mono" style={{ color: 'var(--ink-muted)' }}>
                06
              </span>
              <span className="h-px w-6" style={{ backgroundColor: 'var(--border-strong)' }} />
              <span>My Path</span>
            </motion.div>

            <motion.h2
              id="journey-chapter-title"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl font-bold tracking-[-0.03em] sm:text-5xl"
              style={{ color: 'var(--ink)' }}
            >
              The Journey So Far.
            </motion.h2>
          </div>

          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-transform hover:scale-[1.03] active:scale-[0.96]"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              color: 'var(--ink-secondary)',
            }}
            aria-label="Replay journey timeline animation"
          >
            <RotateCw className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>

        <div key={replayKey} className="pointer-events-auto mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Animated Education Timeline & Achievements */}
          <div className="space-y-8 lg:col-span-6">
            {/* Education — drawing vertical timeline + sequential downward dot reveals */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="chapter-veil rounded-2xl p-6 sm:p-7"
            >
              <div
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-text)' }}
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Education</span>
              </div>

              <div className="relative mt-6 pl-7">
                {/* Base subtle hairline track */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-[5px] top-2 w-[2px] rounded-full"
                  style={{ backgroundColor: 'var(--border)' }}
                />
                {/* Animated glowing progress line drawing top -> bottom */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-2 left-[5px] top-2 w-[2px] origin-top rounded-full"
                  style={{
                    background: 'linear-gradient(to bottom, var(--accent), var(--secondary))',
                  }}
                />

                <ol className="space-y-6">
                  {EDUCATION.map((edu, idx) => (
                    <motion.li
                      key={edu.id}
                      initial={{ opacity: 0, y: 14, x: -8 }}
                      whileInView={{ opacity: 1, y: 0, x: 0 }}
                      viewport={{ once: false, amount: 0.25 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.22 + idx * 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative"
                    >
                      {/* Sequential spring-popping timeline marker */}
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 20,
                          delay: 0.2 + idx * 0.24,
                        }}
                        className="absolute -left-[27px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: edu.current ? 'var(--accent)' : 'var(--bg-solid)',
                          border: `2px solid ${edu.current ? 'var(--accent)' : 'var(--ink-muted)'}`,
                        }}
                      >
                        {edu.current && (
                          <span
                            className="absolute h-5 w-5 animate-ping rounded-full opacity-30"
                            style={{ backgroundColor: 'var(--accent)' }}
                          />
                        )}
                      </motion.span>

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                          {edu.duration}
                        </span>
                        <span
                          className="font-mono text-sm font-bold"
                          style={{ color: edu.current ? 'var(--accent-text)' : 'var(--ink)' }}
                        >
                          {edu.scoreLabel === 'CGPA' ? `CGPA ${edu.score}` : edu.score}
                        </span>
                      </div>
                      <h3 className="mt-1 text-[15px] font-bold" style={{ color: 'var(--ink)' }}>
                        {edu.degree}
                      </h3>
                      <p className="text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {edu.institution}
                      </p>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </motion.div>

            {/* Achievements — staggered entrance */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="chapter-veil rounded-2xl p-6 sm:p-7"
            >
              <div
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--secondary)' }}
              >
                <Trophy className="h-4 w-4" aria-hidden="true" />
                <span>Achievements</span>
              </div>

              <div className="mt-5 divide-y" style={{ borderColor: 'var(--border)' }}>
                {ACHIEVEMENTS.map((ach, idx) => (
                  <motion.div
                    key={ach.id}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.36 + idx * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="py-4 first:pt-0 last:pb-0"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[15px] font-bold" style={{ color: 'var(--ink)' }}>
                        {ach.title} — {ach.event}
                      </h3>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold"
                        style={{
                          backgroundColor: 'var(--secondary-soft)',
                          color: 'var(--secondary)',
                        }}
                      >
                        1st Place
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium" style={{ color: 'var(--accent-text)' }}>
                      Project: {ach.project}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Certifications & Activities flowing in left -> right (→ → →) */}
          <div className="space-y-8 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="chapter-veil rounded-2xl p-6 sm:p-7"
            >
              <div
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-text)' }}
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Certifications</span>
              </div>

              <ul className="mt-5 divide-y" style={{ borderColor: 'var(--border)' }}>
                {CERTIFICATIONS.map((cert, idx) => (
                  <motion.li
                    key={cert.id}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.22 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0 transition-transform duration-200 hover:translate-x-1"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div>
                      <div className="text-[14px] font-semibold" style={{ color: 'var(--ink)' }}>
                        {cert.title}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                        {cert.status === 'in-progress'
                          ? 'Exam preparation in progress (not yet completed)'
                          : cert.issuer
                            ? `Issued by ${cert.issuer}`
                            : 'Issuer unverified'}
                      </div>
                    </div>
                    {cert.status === 'in-progress' && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent-text)',
                        }}
                      >
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        Preparing
                      </span>
                    )}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="chapter-veil rounded-2xl p-6 sm:p-7"
            >
              <h3
                className="text-xs font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--ink-muted)' }}
              >
                Activities &amp; Community
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {ACTIVITIES.map((act, idx) => (
                  <motion.span
                    key={act.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      type: 'spring',
                      stiffness: 340,
                      damping: 22,
                      delay: 0.38 + idx * 0.08,
                    }}
                    className="rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-transform duration-200 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--bg-solid)',
                      border: '1px solid var(--border)',
                      color: 'var(--ink)',
                    }}
                  >
                    {act.title}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
