import { motion } from 'framer-motion';
import {
  Compass,
  HeartHandshake,
  Lightbulb,
  Terminal,
  Users,
} from 'lucide-react';
import { ACTIVITIES, SOFT_SKILLS } from '../data/portfolio';
import { SpotlightCard } from './motion/SpotlightCard';
import { SectionHeading } from './SectionHeading';

const SOFT_SKILL_ICONS = [Terminal, Users, Lightbulb, Compass];

export function Activities() {
  return (
    <section
      id="activities"
      aria-labelledby="activities-heading"
      className="border-b border-[#E5E7EB] bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="activities-heading"
          index="07"
          label="Beyond Code"
          title="Leadership, Interests & Activities"
          description="Interpersonal strengths, competitive programming, hackathons, and community involvement."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <SpotlightCard className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <h3 className="relative z-10 text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                Soft Skills
              </h3>
              <div className="relative z-10 mt-5 grid gap-4 sm:grid-cols-2">
                {SOFT_SKILLS.map((skill, idx) => {
                  const Icon = SOFT_SKILL_ICONS[idx] ?? Terminal;
                  return (
                    <motion.div
                      key={skill.title}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.18 }}
                      className="group rounded-xl border border-[#F1F5F9] bg-[#FAFAFA] p-4 transition-colors hover:border-[#BFDBFE] hover:bg-[#EFF6FF]/30"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#2563EB] ring-1 ring-inset ring-[#E5E7EB] transition-transform duration-200 group-hover:scale-105 group-hover:ring-[#BFDBFE]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-semibold text-[#0F172A]">
                          {skill.title}
                        </span>
                      </div>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#64748B]">
                        {skill.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Activities */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <div className="relative z-10">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  Activities
                </h3>
                <ul className="mt-5 divide-y divide-[#F1F5F9]">
                  {ACTIVITIES.map((activity) => (
                    <motion.li
                      key={activity.title}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.16 }}
                      className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
                    >
                      <span className="inline-flex items-center gap-2.5 text-sm font-medium text-[#0F172A]">
                        {activity.tag === 'Community' ? (
                          <HeartHandshake
                            className="h-4 w-4 text-[#059669]"
                            aria-hidden="true"
                          />
                        ) : (
                          <span
                            className="h-2 w-2 rounded-full bg-[#2563EB]"
                            aria-hidden="true"
                          />
                        )}
                        {activity.title}
                      </span>
                      <span className="rounded-md bg-[#F4F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#475569]">
                        {activity.tag}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
