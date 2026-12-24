import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, type EducationItem } from '../data/portfolio';
import { SpotlightCard } from './motion/SpotlightCard';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="education-heading"
          index="06"
          label="Academics"
          title="Education"
          description="Academic progression building a strong foundation in mathematics, computing, and artificial intelligence."
        />

        <div ref={timelineRef} className="relative mt-12">
          {/* Background Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-5 left-[19px] top-5 w-px bg-[#E5E7EB] sm:left-[23px]"
          />
          {/* Scroll-linked animated Spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute bottom-5 left-[19px] top-5 w-[2px] -translate-x-[0.5px] origin-top bg-gradient-to-b from-[#2563EB] to-[#059669] sm:left-[23px]"
          />

          <ol className="relative space-y-6">
            {EDUCATION.map((item, idx) => (
              <EducationRow key={item.id} item={item} index={idx} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function EducationRow({
  item,
  index,
}: {
  item: EducationItem;
  index: number;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative flex gap-5 sm:gap-7"
    >
      {/* Animated Timeline Node */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          type: 'spring',
          stiffness: 340,
          damping: 22,
          delay: index * 0.08,
        }}
        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-white shadow-sm sm:h-12 sm:w-12 ${
          item.current
            ? 'border-[#93C5FD] ring-4 ring-[#EFF6FF]'
            : 'border-[#E5E7EB]'
        }`}
      >
        <GraduationCap
          className={`h-4 w-4 sm:h-5 sm:w-5 ${
            item.current ? 'text-[#2563EB]' : 'text-[#64748B]'
          }`}
          aria-hidden="true"
        />
      </motion.div>

      <SpotlightCard
        className={`flex-1 rounded-2xl border p-5 transition-all duration-200 sm:p-6 ${
          item.current
            ? 'border-[#BFDBFE] bg-[#EFF6FF]/40 shadow-[0_6px_22px_-12px_rgba(37,99,235,0.16)]'
            : 'border-[#E5E7EB] bg-white hover:border-[#CBD5E1] hover:shadow-[0_8px_22px_-14px_rgba(15,23,42,0.1)]'
        }`}
      >
        <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-medium text-[#64748B]">
                {item.duration}
              </span>
              {item.current && (
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8] ring-1 ring-inset ring-[#BFDBFE]">
                  Current
                </span>
              )}
            </div>
            <h3 className="mt-1.5 text-base font-bold tracking-[-0.01em] text-[#0F172A] sm:text-lg">
              {item.degree}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#334155]">
              {item.institution}
            </p>
            {item.location && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.location}</span>
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-baseline gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:flex-col sm:items-end sm:gap-0">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748B]">
              {item.scoreLabel}
            </span>
            <span className="font-mono text-lg font-bold tabular-nums text-[#0F172A]">
              {item.score}
            </span>
          </div>
        </div>
      </SpotlightCard>
    </motion.li>
  );
}
