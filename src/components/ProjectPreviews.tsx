import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Database,
  Leaf,
  Radio,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*  01 — AgroSense AI Interactive Illustrative Dashboard Preview              */
/* -------------------------------------------------------------------------- */
export function AgroSensePreview() {
  const [view, setView] = useState<'overview' | 'leaf' | 'soil'>('overview');

  return (
    <div className="dot-grid relative flex h-full min-w-0 flex-col justify-between border-t border-[#E5E7EB] bg-[#F8FAFC] p-5 sm:p-7 lg:col-span-6 lg:border-l lg:border-t-0">
      <div>
        {/* Preview Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-2.5 py-1 text-[10.5px] font-semibold text-[#047857]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#059669]" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#059669]" />
            </span>
            <span>AgroSense Dashboard</span>
          </div>
          <span className="rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#64748B] ring-1 ring-[#E2E8F0]">
            Illustrative preview
          </span>
        </div>

        {/* Mini View Switcher */}
        <div
          role="tablist"
          aria-label="AgroSense preview mode"
          className="mt-4 inline-flex rounded-lg border border-[#E2E8F0] bg-white p-0.5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
        >
          {(
            [
              { key: 'overview', label: 'Overview' },
              { key: 'leaf', label: 'Leaf CNN' },
              { key: 'soil', label: 'Soil RF' },
            ] as const
          ).map((tab) => {
            const active = view === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={(e) => {
                  e.stopPropagation();
                  setView(tab.key);
                }}
                className={`relative cursor-pointer rounded-md px-3 py-1 text-[11px] font-semibold transition-colors ${
                  active ? 'text-[#1D4ED8]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="agrosense-preview-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-[#EFF6FF] ring-1 ring-[#BFDBFE]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Simulated Dashboard Window */}
        <div className="mt-3 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-[0_14px_36px_-18px_rgba(15,23,42,0.16)]">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] bg-[#FAFAFA] px-3.5 py-2 text-[11px] text-[#64748B]">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Radio className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
              ESP32 Node → FastAPI
            </span>
            <span className="font-mono text-[10px] text-[#059669]">ONNX ready</span>
          </div>

          <div className="min-h-[212px] p-4">
            <AnimatePresence mode="wait">
              {view === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-3 sm:grid-cols-12"
                >
                  {/* Verified Accuracy Ring */}
                  <div className="flex flex-col items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] p-3.5 sm:col-span-5">
                    <div className="relative flex h-24 w-24 items-center justify-center">
                      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          stroke="#E5E7EB"
                          strokeWidth="8"
                          fill="none"
                        />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="40"
                          stroke="#059669"
                          strokeWidth="8"
                          strokeLinecap="round"
                          fill="none"
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 0.9328 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </svg>
                      <div className="absolute text-center">
                        <div className="font-mono text-[15px] font-bold text-[#0F172A]">
                          93.28%
                        </div>
                        <div className="text-[9px] font-medium text-[#64748B]">
                          CNN Acc.
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-medium text-[#334155]">
                      <Leaf className="h-3 w-3 text-[#059669]" aria-hidden="true" />
                      <span>4-Class Model</span>
                    </div>
                  </div>

                  {/* Right Stats + Soil Signal */}
                  <div className="flex flex-col justify-between gap-2.5 sm:col-span-7">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] p-2.5">
                        <div className="text-[9.5px] font-semibold uppercase tracking-wider text-[#64748B]">
                          Soil Samples
                        </div>
                        <div className="mt-0.5 font-mono text-base font-bold text-[#0F172A]">
                          1,200
                        </div>
                      </div>
                      <div className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] p-2.5">
                        <div className="text-[9.5px] font-semibold uppercase tracking-wider text-[#64748B]">
                          Categories
                        </div>
                        <div className="mt-0.5 font-mono text-base font-bold text-[#2563EB]">
                          4 Classes
                        </div>
                      </div>
                    </div>

                    {/* Abstract Soil Telemetry Curve */}
                    <div className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] p-2.5">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-medium text-[#334155]">
                          Sensor Stream (Abstract)
                        </span>
                        <span className="font-mono text-[#059669]">Active</span>
                      </div>
                      <svg
                        viewBox="0 0 220 46"
                        className="mt-1.5 h-11 w-full"
                        fill="none"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M0 34 C 24 22, 42 36, 68 20 C 92 8, 118 28, 144 16 C 170 6, 194 24, 220 12"
                          stroke="#2563EB"
                          strokeWidth="2"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                        />
                        <path
                          d="M0 38 C 30 30, 56 40, 88 26 C 118 14, 150 32, 180 22 C 200 16, 212 20, 220 18"
                          stroke="#059669"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                          strokeOpacity="0.65"
                        />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              )}

              {view === 'leaf' && (
                <motion.div
                  key="leaf"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-3 sm:grid-cols-12"
                >
                  {/* Animated Leaf Scan Area */}
                  <div className="relative flex h-36 flex-col items-center justify-center overflow-hidden rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/60 sm:col-span-5">
                    <div
                      className="animate-scan-sweep absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#059669]/20 to-transparent"
                      aria-hidden="true"
                    />
                    <Leaf className="relative z-10 h-12 w-12 text-[#059669]" aria-hidden="true" />
                    <span className="relative z-10 mt-2 font-mono text-[10.5px] font-semibold text-[#047857]">
                      ONNX CNN Scan
                    </span>
                  </div>
                  {/* Abstract 4-Class Output Slots */}
                  <div className="flex flex-col justify-center space-y-2 sm:col-span-7">
                    <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#64748B]">
                      4 Classification Outputs
                    </div>
                    {[
                      { label: 'Class 01', active: true },
                      { label: 'Class 02', active: false },
                      { label: 'Class 03', active: false },
                      { label: 'Class 04', active: false },
                    ].map((cls) => (
                      <div
                        key={cls.label}
                        className="flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1.5"
                      >
                        <span className="w-16 font-mono text-[10.5px] text-[#334155]">
                          {cls.label}
                        </span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E5E7EB]">
                          <div
                            className={`h-full rounded-full ${
                              cls.active ? 'w-4/5 bg-[#059669]' : 'w-1/5 bg-[#CBD5E1]'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {view === 'soil' && (
                <motion.div
                  key="soil"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between rounded-lg border border-[#BFDBFE] bg-[#EFF6FF]/60 px-3 py-2 text-xs">
                    <span className="font-semibold text-[#1E3A8A]">
                      Random Forest Soil Model
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                      1,200 training samples
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {['ESP32 Telemetry', 'FastAPI Inference', 'Condition Output'].map(
                      (step, i) => (
                        <div
                          key={step}
                          className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] p-2.5 text-center"
                        >
                          <div className="font-mono text-[10px] text-[#2563EB]">
                            0{i + 1}
                          </div>
                          <div className="mt-1 text-[10.5px] font-semibold leading-snug text-[#0F172A]">
                            {step}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#64748B]">
                    Unified REST inference connects sensor input with soil prediction inside the web dashboard. (Illustrative flow diagram.)
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Pipeline Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white/90 px-3.5 py-2.5 text-[11px] text-[#475569]">
        <span className="font-semibold text-[#0F172A]">Architecture:</span>
        <span className="font-mono text-[10.5px] text-[#2563EB]">
          ESP32 → FastAPI → ONNX CNN / RF → Dashboard
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  02 — AdaptIQ Data Drift Monitoring Illustrative Preview                   */
/* -------------------------------------------------------------------------- */
export function AdaptIQPreview() {
  return (
    <div className="dot-grid relative flex h-[178px] flex-col justify-between overflow-hidden rounded-t-xl border-b border-[#E5E7EB] bg-[#F8FAFC] p-4">
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#0F172A]">
          <Activity className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
          Drift Monitor
        </span>
        <span className="rounded bg-white px-1.5 py-0.5 font-medium uppercase tracking-wider text-[#64748B] ring-1 ring-[#E2E8F0]">
          Illustrative
        </span>
      </div>

      <div className="mt-3 rounded-lg border border-[#E2E8F0] bg-white p-3 shadow-[0_6px_18px_-12px_rgba(15,23,42,0.12)]">
        <svg viewBox="0 0 240 68" className="h-16 w-full" fill="none" aria-hidden="true">
          {/* Baseline grid */}
          <line x1="0" y1="58" x2="240" y2="58" stroke="#E5E7EB" strokeWidth="1" />
          {/* Reference distribution */}
          <motion.path
            d="M 8 58 Q 65 8 115 58"
            stroke="#2563EB"
            strokeWidth="2"
            fill="rgba(37, 99, 235, 0.08)"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Shifted incoming distribution */}
          <motion.path
            d="M 95 58 Q 162 10 228 58"
            stroke="#059669"
            strokeWidth="2"
            strokeDasharray="4 3"
            fill="rgba(5, 150, 105, 0.07)"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[9.5px] font-semibold">
          <span className="inline-flex items-center gap-1 rounded bg-[#EFF6FF] px-1.5 py-0.5 text-[#1D4ED8]">
            <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
            Monitor
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[#92400E]">
            <AlertCircle className="h-2.5 w-2.5" aria-hidden="true" />
            Investigate
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-[#ECFDF5] px-1.5 py-0.5 text-[#047857]">
            <RefreshCw className="h-2.5 w-2.5" aria-hidden="true" />
            Retrain
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  03 — Placement Drive Feedback Portal Illustrative Preview                 */
/* -------------------------------------------------------------------------- */
export function PlacementPortalPreview() {
  return (
    <div className="dot-grid relative flex h-[178px] flex-col justify-between overflow-hidden rounded-t-xl border-b border-[#E5E7EB] bg-[#F8FAFC] p-4">
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#0F172A]">
          <Users className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
          MERN Portal
        </span>
        <span className="rounded bg-white px-1.5 py-0.5 font-medium uppercase tracking-wider text-[#64748B] ring-1 ring-[#E2E8F0]">
          Illustrative
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-[#E2E8F0] bg-white p-2.5 shadow-[0_6px_16px_-12px_rgba(15,23,42,0.12)]">
          <div className="text-[9.5px] font-semibold uppercase tracking-wider text-[#2563EB]">
            Student Flow
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="h-2 w-4/5 rounded bg-[#E2E8F0]" />
            <div className="h-2 w-full rounded bg-[#F1F5F9]" />
            <div className="mt-2 inline-flex h-4 w-full items-center justify-center rounded bg-[#2563EB]/90 text-[8.5px] font-semibold text-white">
              Submit
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-white p-2.5 shadow-[0_6px_16px_-12px_rgba(15,23,42,0.12)]">
          <div className="text-[9.5px] font-semibold uppercase tracking-wider text-[#059669]">
            Admin Review
          </div>
          <div className="mt-2 space-y-1.5">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between rounded bg-[#F8FAFC] px-1.5 py-1"
              >
                <span className="h-1.5 w-8 rounded bg-[#CBD5E1]" />
                <CheckCircle2 className="h-2.5 w-2.5 text-[#059669]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  04 — ReworkLedger Illustrative Preview                                    */
/* -------------------------------------------------------------------------- */
export function ReworkLedgerPreview() {
  return (
    <div className="dot-grid relative flex h-[178px] flex-col justify-between overflow-hidden rounded-t-xl border-b border-[#E5E7EB] bg-[#F8FAFC] p-4">
      <div className="flex items-center justify-between text-[10px]">
        <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#0F172A]">
          <Database className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
          Digital Ledger
        </span>
        <span className="rounded bg-white px-1.5 py-0.5 font-medium uppercase tracking-wider text-[#64748B] ring-1 ring-[#E2E8F0]">
          Illustrative
        </span>
      </div>

      <div className="mt-3 overflow-hidden rounded-lg border border-[#E2E8F0] bg-white shadow-[0_6px_16px_-12px_rgba(15,23,42,0.12)]">
        <div className="flex items-center gap-1.5 border-b border-[#F1F5F9] bg-[#FAFAFA] px-2.5 py-1.5">
          <Search className="h-2.5 w-2.5 text-[#94A3B8]" aria-hidden="true" />
          <span className="h-1.5 w-20 rounded bg-[#E2E8F0]" />
        </div>
        <div className="divide-y divide-[#F1F5F9] text-[9.5px]">
          {[
            { id: 'REC-01', tag: 'Logged', color: 'bg-[#EFF6FF] text-[#1D4ED8]' },
            { id: 'REC-02', tag: 'Review', color: 'bg-[#F4F5F7] text-[#334155]' },
            { id: 'REC-03', tag: 'Stored', color: 'bg-[#ECFDF5] text-[#047857]' },
          ].map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between px-2.5 py-1.5"
            >
              <span className="font-mono font-medium text-[#334155]">{row.id}</span>
              <span className="h-1.5 w-10 rounded bg-[#E2E8F0]" />
              <span className={`rounded px-1.5 py-0.5 text-[8.5px] font-semibold ${row.color}`}>
                {row.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
