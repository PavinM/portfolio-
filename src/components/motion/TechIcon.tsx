interface TechIconProps {
  name: string;
  size?: 'sm' | 'md';
}

const TECH_META: Record<string, { label: string; bg: string; fg: string; ring: string }> = {
  Java: { label: 'Jv', bg: '#FFF1F2', fg: '#BE123C', ring: '#FECDD3' },
  Python: { label: 'Py', bg: '#EFF6FF', fg: '#1D4ED8', ring: '#BFDBFE' },
  C: { label: 'C', bg: '#F1F5F9', fg: '#334155', ring: '#CBD5E1' },
  JavaScript: { label: 'JS', bg: '#FEFCE8', fg: '#A16207', ring: '#FEF08A' },
  SQL: { label: 'SQL', bg: '#F0F9FF', fg: '#0369A1', ring: '#BAE6FD' },
  'React.js': { label: 'Re', bg: '#ECFEFF', fg: '#0E7490', ring: '#A5F3FC' },
  'Node.js': { label: 'No', bg: '#ECFDF5', fg: '#047857', ring: '#A7F3D0' },
  'Express.js': { label: 'Ex', bg: '#F4F4F5', fg: '#27272A', ring: '#D4D4D8' },
  MongoDB: { label: 'Mg', bg: '#ECFDF5', fg: '#047857', ring: '#A7F3D0' },
  MySQL: { label: 'My', bg: '#F0F9FF', fg: '#0369A1', ring: '#BAE6FD' },
  FastAPI: { label: 'FA', bg: '#F0FDFA', fg: '#0F766E', ring: '#99F6E4' },
  TensorFlow: { label: 'TF', bg: '#FFF7ED', fg: '#C2410C', ring: '#FED7AA' },
  'Scikit-learn': { label: 'SK', bg: '#EFF6FF', fg: '#1D4ED8', ring: '#BFDBFE' },
  NumPy: { label: 'NP', bg: '#EEF2FF', fg: '#4338CA', ring: '#C7D2FE' },
  Pandas: { label: 'Pd', bg: '#F1F5F9', fg: '#0F172A', ring: '#CBD5E1' },
  ONNX: { label: 'OX', bg: '#F8FAFC', fg: '#0F172A', ring: '#CBD5E1' },
  Git: { label: 'Gt', bg: '#FEF2F2', fg: '#B91C1C', ring: '#FECACA' },
  GitHub: { label: 'GH', bg: '#F1F5F9', fg: '#0F172A', ring: '#CBD5E1' },
};

export function TechBadgeIcon({ name, size = 'md' }: TechIconProps) {
  const meta = TECH_META[name] ?? {
    label: name.slice(0, 2).toUpperCase(),
    bg: '#F4F5F7',
    fg: '#334155',
    ring: '#E5E7EB',
  };

  const dims =
    size === 'sm'
      ? 'h-6 min-w-6 px-1 text-[10px] rounded-md'
      : 'h-9 min-w-9 px-1.5 text-[11.5px] rounded-lg';

  return (
    <span
      aria-hidden="true"
      style={{
        backgroundColor: meta.bg,
        color: meta.fg,
        boxShadow: `inset 0 0 0 1px ${meta.ring}`,
      }}
      className={`inline-flex shrink-0 items-center justify-center font-mono font-semibold tracking-tight transition-transform duration-200 group-hover:scale-105 ${dims}`}
    >
      {meta.label}
    </span>
  );
}
