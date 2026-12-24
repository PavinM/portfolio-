import { motion } from 'framer-motion';
import { Activity, Cpu } from 'lucide-react';

export function AIEngineering() {
  return (
    <section
      id="ai-world"
      aria-labelledby="ai-chapter-title"
      className="relative flex min-h-[95vh] items-center px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="pointer-events-auto max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]"
            style={{ color: 'var(--secondary)' }}
          >
            <span className="font-mono" style={{ color: 'var(--ink-muted)' }}>
              04
            </span>
            <span className="h-px w-6" style={{ backgroundColor: 'var(--border-strong)' }} />
            <span>AI / Engineering World</span>
          </motion.div>

          <motion.h2
            id="ai-chapter-title"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="text-3xl font-bold tracking-[-0.03em] sm:text-5xl"
            style={{ color: 'var(--ink)' }}
          >
            Turning Data Into Intelligence.
          </motion.h2>

          <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            From edge-connected IoT sensors to neural-network inference and distribution monitoring, I focus on reliable systems that turn raw signals into useful decisions.
          </p>

          <div className="mt-8 space-y-5">
            {/* AgroSense AI Verified Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="chapter-veil rounded-2xl p-6"
            >
              <div className="flex items-center gap-2.5">
                <Cpu className="h-4 w-4" style={{ color: 'var(--secondary)' }} aria-hidden="true" />
                <h3 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                  AgroSense AI
                </h3>
                <span
                  className="ml-auto rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                  style={{
                    backgroundColor: 'var(--secondary-soft)',
                    color: 'var(--secondary)',
                  }}
                >
                  ESP32 · ONNX · FastAPI
                </span>
              </div>
              <p className="mt-2.5 text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                A smart agriculture system combining crop disease detection, soil prediction, ESP32 sensors, and FastAPI inference APIs.
              </p>

              <dl
                className="mt-5 grid grid-cols-3 gap-4 border-t pt-4"
                style={{ borderColor: 'var(--border)' }}
              >
                <div>
                  <dd className="font-mono text-xl font-bold" style={{ color: 'var(--ink)' }}>
                    93.28%
                  </dd>
                  <dt className="mt-0.5 text-[11px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                    Leaf disease accuracy
                  </dt>
                </div>
                <div>
                  <dd className="font-mono text-xl font-bold" style={{ color: 'var(--ink)' }}>
                    1,200
                  </dd>
                  <dt className="mt-0.5 text-[11px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                    Soil training samples
                  </dt>
                </div>
                <div>
                  <dd className="font-mono text-xl font-bold" style={{ color: 'var(--accent)' }}>
                    4
                  </dd>
                  <dt className="mt-0.5 text-[11px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
                    Leaf categories
                  </dt>
                </div>
              </dl>
            </motion.div>

            {/* AdaptIQ Overview (no invented metrics!) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.08 }}
              className="chapter-veil rounded-2xl p-6"
            >
              <div className="flex items-center gap-2.5">
                <Activity className="h-4 w-4" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                <h3 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
                  AdaptIQ
                </h3>
                <span
                  className="ml-auto rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent-text)',
                  }}
                >
                  Data Drift Monitoring
                </span>
              </div>
              <p className="mt-2.5 text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Tracks incoming data distributions, monitors machine learning model performance, and provides recommendations for monitoring, investigation, or model retraining.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
