import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin, Sparkles, User } from 'lucide-react';
import { ABOUT_PARAGRAPHS, PROFILE_FACTS } from '../data/portfolio';
import { SpotlightCard } from './motion/SpotlightCard';
import { SectionHeading } from './SectionHeading';

export function About() {
  const focusAreas = [
    'Software Development',
    'Full-Stack Web Development (MERN)',
    'Machine Learning & CNNs',
    'IoT-Based Smart Agriculture',
    'Data Drift Monitoring',
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          index="01"
          label="Profile"
          title="About Me"
          description="Combining computer science fundamentals, full-stack development, and applied machine learning to build practical systems."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="space-y-4 text-[15.5px] leading-[1.8] text-[#334155]">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <div className="mt-8 border-t border-[#E5E7EB] pt-6">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                <span>Technical Interests &amp; Hands-On Areas</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area, idx) => (
                  <motion.span
                    key={area}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.12 + idx * 0.05, duration: 0.35 }}
                    whileHover={{ y: -2, borderColor: '#93C5FD' }}
                    className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-[13px] font-medium text-[#1E293B] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors"
                  >
                    {area}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Third Year · B.Tech AI &amp; ML</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                <span>Batch 2024–2028</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                <span>Perundurai, Tamil Nadu, India</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column — Spotlight Academic Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <SpotlightCard
              tilt
              maxTilt={2.5}
              shimmer
              className="rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_4px_24px_-12px_rgba(15,23,42,0.08)]"
            >
              <div className="relative z-10 flex items-center justify-between border-b border-[#E5E7EB] bg-[#F8FAFC] px-5 py-3.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#334155]">
                  <User className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  <span>Academic Profile</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#047857] ring-1 ring-inset ring-[#A7F3D0]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                  Year 3
                </span>
              </div>

              <dl className="relative z-10 divide-y divide-[#F1F5F9] px-5">
                {PROFILE_FACTS.map((fact, idx) => (
                  <motion.div
                    key={fact.label}
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.14 + idx * 0.04, duration: 0.3 }}
                    className="flex flex-col gap-0.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="shrink-0 text-xs font-medium uppercase tracking-wider text-[#64748B]">
                      {fact.label}
                    </dt>
                    <dd
                      className={`text-sm font-medium text-[#0F172A] sm:text-right ${
                        fact.label === 'CGPA'
                          ? 'font-mono font-bold text-[#2563EB]'
                          : ''
                      }`}
                    >
                      {fact.value}
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
