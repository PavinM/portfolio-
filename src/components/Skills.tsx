import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Globe,
  Wrench,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  TECH_FILTER_TABS,
  TECH_SHOWCASE,
  type SkillCategory,
  type TechFilterKey,
} from '../data/portfolio';
import { SpotlightCard } from './motion/SpotlightCard';
import { TechBadgeIcon } from './motion/TechIcon';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<
  SkillCategory['icon'],
  React.ComponentType<{ className?: string }>
> = {
  code: Code2,
  cpu: Cpu,
  brain: Brain,
  globe: Globe,
  database: Database,
  wrench: Wrench,
};

export function Skills() {
  const [filter, setFilter] = useState<TechFilterKey>('all');

  const visibleTechs =
    filter === 'all'
      ? TECH_SHOWCASE
      : TECH_SHOWCASE.filter((t) => t.category === filter);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="skills-heading"
          index="02"
          label="Capabilities"
          title="Technical Skills"
          description="An interactive overview of the languages, AI/ML frameworks, full-stack technologies, and core computer science foundations I build with."
        />

        {/* Interactive Technology Filter Wall */}
        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {TECH_FILTER_TABS.map((tab) => {
              const selected = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setFilter(tab.key)}
                  className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                    selected
                      ? 'text-white'
                      : 'border border-[#E5E7EB] bg-[#FAFAFA] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-[#0F172A]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Technology Grid */}
          <motion.div
            layout
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            <AnimatePresence mode="popLayout">
              {visibleTechs.map((tech) => (
                <motion.div
                  layout
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard
                    tilt
                    maxTilt={5}
                    className="group flex h-full flex-col items-center justify-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-4 text-center transition-colors duration-200 hover:border-[#BFDBFE] hover:shadow-[0_10px_24px_-14px_rgba(37,99,235,0.22)]"
                  >
                    <div className="relative z-10 transition-transform duration-200 group-hover:-translate-y-0.5">
                      <TechBadgeIcon name={tech.name} />
                    </div>
                    <div className="relative z-10">
                      <div className="text-[13px] font-semibold leading-tight text-[#0F172A]">
                        {tech.name}
                      </div>
                      <div className="mt-0.5 text-[10.5px] font-medium text-[#64748B]">
                        {tech.categoryLabel}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Structured Category Breakdown */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const Icon = ICON_MAP[category.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: (index % 3) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <SpotlightCard
        className="group flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA]/70 p-6 transition-all duration-200 hover:border-[#BFDBFE] hover:bg-white hover:shadow-[0_10px_28px_-14px_rgba(15,23,42,0.12)]"
      >
        <div className="relative z-10 flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#2563EB] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 group-hover:scale-105 group-hover:border-[#BFDBFE] group-hover:bg-[#EFF6FF]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="font-mono text-[11px] font-medium text-[#94A3B8]">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3 className="relative z-10 mt-4 text-base font-semibold tracking-[-0.01em] text-[#0F172A]">
          {category.title}
        </h3>
        <p className="relative z-10 mt-1 text-[13px] leading-relaxed text-[#64748B]">
          {category.subtitle}
        </p>

        <ul
          className="relative z-10 mt-5 flex flex-wrap gap-1.5"
          aria-label={`${category.title} skills`}
        >
          {category.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-[12px] font-medium text-[#1E293B] transition-colors group-hover:border-[#DBEAFE]"
            >
              {skill}
            </li>
          ))}
        </ul>
      </SpotlightCard>
    </motion.div>
  );
}
