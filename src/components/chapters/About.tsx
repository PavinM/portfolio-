import { motion } from 'framer-motion';

export function About() {
  const details = [
    { label: 'Program', value: 'B.Tech AI & ML' },
    { label: 'Institution', value: 'Kongu Engineering College' },
    { label: 'Duration', value: '2024–2028' },
    { label: 'CGPA', value: '7.97' },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-chapter-title"
      className="relative flex min-h-[90vh] items-center px-4 py-24 sm:px-6 lg:px-8"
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
              02
            </span>
            <span className="h-px w-6" style={{ backgroundColor: 'var(--border-strong)' }} />
            <span>About</span>
          </motion.div>

          <motion.h2
            id="about-chapter-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="text-3xl font-bold tracking-[-0.03em] sm:text-5xl"
            style={{ color: 'var(--ink)' }}
          >
            Beyond the Lines of Code.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="chapter-veil mt-8 space-y-4 rounded-2xl p-6 text-[15.5px] leading-[1.8] sm:p-8"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <p>
              I&apos;m a third-year B.Tech Artificial Intelligence and Machine Learning student at Kongu Engineering College.
            </p>
            <p>
              I enjoy transforming ideas into practical applications, building intelligent systems, and solving real-world problems through technology.
            </p>
            <p>
              My experience includes IoT-based smart agriculture, machine learning applications, data drift monitoring, and MERN stack development.
            </p>

            {/* Open editorial facts strip — no boxed dashboard card */}
            <dl
              className="grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-6 sm:grid-cols-4"
              style={{ borderColor: 'var(--border)' }}
            >
              {details.map((item) => (
                <div key={item.label}>
                  <dt
                    className="text-[10.5px] font-semibold uppercase tracking-[0.12em]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {item.label}
                  </dt>
                  <dd
                    className={`mt-1 text-sm font-semibold ${
                      item.label === 'CGPA' ? 'font-mono' : ''
                    }`}
                    style={{
                      color: item.label === 'CGPA' ? 'var(--accent-text)' : 'var(--ink)',
                    }}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
