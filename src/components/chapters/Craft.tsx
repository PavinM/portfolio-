import { motion } from 'framer-motion';

const GROUPS = [
  {
    name: 'Programming',
    items: ['Java', 'Python', 'C', 'JavaScript', 'SQL'],
  },
  {
    name: 'Web',
    items: [
      'React.js',
      'Node.js',
      'Express.js',
      'HTML',
      'CSS',
      'REST APIs',
      'MERN Stack',
    ],
  },
  {
    name: 'AI / ML',
    items: [
      'Machine Learning',
      'Deep Learning',
      'CNN',
      'Random Forest',
      'Scikit-learn',
      'TensorFlow',
      'NumPy',
      'Pandas',
      'ONNX',
    ],
  },
  {
    name: 'Databases',
    items: ['MongoDB', 'MySQL'],
  },
  {
    name: 'Tools',
    items: ['FastAPI', 'Git', 'GitHub', 'Jupyter Notebook', 'Google Colab'],
  },
];

export function Craft() {
  return (
    <section
      id="craft"
      aria-labelledby="craft-chapter-title"
      className="relative flex min-h-[95vh] items-center px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="pointer-events-auto max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ color: 'var(--accent)' }}
          >
            <span className="font-mono" style={{ color: 'var(--ink-muted)' }}>
              03
            </span>
            <span className="h-px w-6" style={{ backgroundColor: 'var(--border-strong)' }} />
            <span>Craft</span>
          </motion.div>

          <motion.h2
            id="craft-chapter-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="text-3xl font-bold tracking-[-0.03em] sm:text-5xl"
            style={{ color: 'var(--ink)' }}
          >
            Things I Build With.
          </motion.h2>

          <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Core languages, full-stack web technologies, machine learning libraries, databases, and engineering tools—hover or click the 3D keycaps beside you to navigate the world.
          </p>

          {/* Editorial Typographic Matrix (NO fake percentages, NO cookie-cutter boxes) */}
          <div className="chapter-veil mt-8 divide-y rounded-2xl px-6 py-2 sm:px-7" style={{ borderColor: 'var(--border)' }}>
            {GROUPS.map((group, idx) => (
              <motion.div
                key={group.name}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.06, duration: 0.4 }}
                className="grid gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
                style={{ borderColor: 'var(--border)' }}
              >
                <h3
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] sm:col-span-3"
                  style={{ color: 'var(--accent-text)' }}
                >
                  {group.name}
                </h3>
                <p
                  className="text-[13.5px] leading-relaxed sm:col-span-9"
                  style={{ color: 'var(--ink)' }}
                >
                  {group.items.join('  ·  ')}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
