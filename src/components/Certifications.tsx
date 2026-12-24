import { motion } from 'framer-motion';
import { Award, Clock, Cloud } from 'lucide-react';
import { CERTIFICATIONS, type Certification } from '../data/portfolio';
import { SpotlightCard } from './motion/SpotlightCard';
import { SectionHeading } from './SectionHeading';

export function Certifications() {
  const inProgress = CERTIFICATIONS.filter((c) => c.status === 'in-progress');
  const listed = CERTIFICATIONS.filter((c) => c.status === 'listed');

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-[#E5E7EB] bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="certifications-heading"
          index="05"
          label="Credentials"
          title="Certifications & Learning"
          description="Structured coursework, certifications, and ongoing exam preparation across cloud, programming, web development, and AI."
        />

        {inProgress.length > 0 && (
          <div className="mt-12 space-y-4">
            {inProgress.map((cert) => (
              <InProgressCertCard key={cert.id} cert={cert} />
            ))}
          </div>
        )}

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listed.map((cert, index) => (
            <CertCard key={cert.id} cert={cert} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InProgressCertCard({ cert }: { cert: Certification }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard
        shimmer
        className="rounded-2xl border border-[#BFDBFE] bg-gradient-to-br from-[#EFF6FF]/90 via-white to-[#EFF6FF]/50 p-5 shadow-[0_4px_18px_-10px_rgba(37,99,235,0.18)] sm:p-6"
      >
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-white text-[#2563EB] shadow-sm">
              <Cloud className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1D4ED8]">
                {cert.category}
              </p>
              <h3 className="mt-0.5 text-base font-bold text-[#0F172A]">
                {cert.title}
              </h3>
              {cert.note && (
                <p className="mt-1 text-[13px] text-[#475569]">{cert.note}</p>
              )}
              {/* Subtle indeterminate preparation bar (not a fake percentage) */}
              <div
                aria-hidden="true"
                className="relative mt-3 h-1.5 w-44 overflow-hidden rounded-full bg-[#DBEAFE]"
              >
                <div className="animate-progress-shimmer absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#2563EB] to-transparent" />
              </div>
            </div>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-white px-3 py-1.5 text-[11.5px] font-semibold text-[#1D4ED8] shadow-sm">
            <Clock className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            In Progress / Preparing
          </span>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

function CertCard({ cert, index }: { cert: Certification; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.42,
        delay: (index % 3) * 0.055,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <SpotlightCard
        className="group flex h-full flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-5 transition-all duration-200 hover:border-[#BFDBFE] hover:shadow-[0_10px_24px_-14px_rgba(15,23,42,0.12)]"
      >
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] text-[#2563EB] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#EFF6FF]">
              <Award className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="rounded-md bg-[#F4F5F7] px-2 py-0.5 text-[11px] font-medium text-[#64748B]">
              {cert.category}
            </span>
          </div>

          <h3 className="mt-4 text-[15px] font-semibold leading-snug text-[#0F172A]">
            {cert.title}
          </h3>
        </div>

        <div className="relative z-10 mt-4 border-t border-[#F1F5F9] pt-3 text-xs text-[#64748B]">
          {cert.issuer ? (
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex h-5 items-center rounded bg-[#F1F5F9] px-1.5 font-mono text-[10px] font-bold tracking-tight text-[#0F172A]">
                {cert.issuer}
              </span>
              <span>Issued by {cert.issuer}</span>
            </span>
          ) : (
            <span>Resume-listed program</span>
          )}
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
