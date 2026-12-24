import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Mail, X } from 'lucide-react';
import { SITE_INFO } from '../data/portfolio';

interface ResumeNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeNoticeModal({ open, onClose }: ResumeNoticeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const requestMailto = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
    'Resume Request — Pavin M'
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/40 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-notice-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close notice"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F4F5F7] hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3
              id="resume-notice-title"
              className="mt-4 text-lg font-semibold text-[#0F172A]"
            >
              Resume PDF Not Uploaded Yet
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              The downloadable resume file has not been placed at{' '}
              <code className="rounded bg-[#F4F5F7] px-1.5 py-0.5 font-mono text-xs text-[#0F172A]">
                public/resume.pdf
              </code>{' '}
              yet. Once added, this button will download it directly as{' '}
              <code className="rounded bg-[#F4F5F7] px-1.5 py-0.5 font-mono text-xs text-[#0F172A]">
                {SITE_INFO.resumeDownloadName}
              </code>
              .
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="h-9 cursor-pointer rounded-lg border border-[#D1D5DB] bg-white px-4 text-sm font-medium text-[#334155] transition-colors hover:bg-[#F9FAFB]"
              >
                Close
              </button>
              <a
                href={requestMailto}
                onClick={onClose}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Request via Email</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
