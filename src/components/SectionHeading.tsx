import { motion } from 'framer-motion';

interface SectionHeadingProps {
  id?: string;
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  id,
  index,
  label,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-2xl`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB] ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="font-mono text-[11px] font-medium text-[#64748B]">
          {index}
        </span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-6 origin-left bg-[#2563EB]/45"
          aria-hidden="true"
        />
        <span>{label}</span>
      </div>

      <h2
        id={id}
        className="text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-[2.45rem] sm:leading-[1.14]"
      >
        {title}
      </h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3.5 text-[15px] leading-relaxed text-[#475569] sm:text-base"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
