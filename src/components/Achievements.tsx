import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { SpotlightCard } from './motion/SpotlightCard';
import { SectionHeading } from './SectionHeading';

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="achievements-heading"
          index="04"
          label="Recognition"
          title="Achievements & Recognition"
          description="First-prize hackathon finishes recognizing practical full-stack and database engineering under time constraints."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard
                tilt
                maxTilt={2.5}
                shimmer
                className="group relative h-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-7 shadow-[0_2px_12px_-6px_rgba(15,23,42,0.06)] transition-all duration-300 hover:border-[#BFDBFE] hover:shadow-[0_18px_40px_-18px_rgba(37,99,235,0.2)] sm:p-8"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#059669]"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <motion.div
                    whileHover={{ rotate: [-4, 4, -2, 0], scale: 1.06 }}
                    transition={{ duration: 0.45 }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] shadow-[0_4px_12px_-4px_rgba(37,99,235,0.28)]"
                  >
                    <Trophy className="h-6 w-6" aria-hidden="true" />
                  </motion.div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#047857] ring-1 ring-inset ring-[#A7F3D0]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                    1st Place
                  </span>
                </div>

                <h3 className="relative z-10 mt-5 text-xl font-bold tracking-[-0.02em] text-[#0F172A]">
                  {achievement.title}
                </h3>
                <p className="relative z-10 mt-2 text-sm leading-relaxed text-[#475569]">
                  {achievement.summary}
                </p>

                <dl className="relative z-10 mt-6 grid grid-cols-1 gap-3 border-t border-[#F1F5F9] pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                      Event
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
                      {achievement.event}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#64748B]">
                      Project
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#2563EB]">
                      {achievement.project}
                    </dd>
                  </div>
                </dl>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
