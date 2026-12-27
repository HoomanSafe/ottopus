import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Mail, Wallet, X } from 'lucide-react';
import { OttoBadge } from './OttoMascot';

interface PreviewModalProps {
  mode: 'signin' | 'agent' | null;
  onClose: () => void;
}

export function PreviewModal({ mode, onClose }: PreviewModalProps) {
  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  return (
    <AnimatePresence>
      {mode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ot-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--ot-navy)]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative z-10 flex w-full max-w-[420px] flex-col gap-4 rounded-[18px] border border-[var(--ot-border)] bg-[var(--ot-card)] p-[22px] shadow-[var(--ot-shadow-float)]"
          >
            <button
              type="button"
              aria-label="Close dialog"
              onClick={onClose}
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ot-text-3)] hover:bg-[var(--ot-surface-2)] hover:text-[var(--ot-navy)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col items-center gap-1.5 pt-1 text-center">
              <OttoBadge size={44} />
              <h2
                id="ot-modal-title"
                className="mt-1 font-display text-[20px] font-bold text-[var(--ot-navy)]"
              >
                {mode === 'signin' ? 'Sign in to Ottopus' : 'Add Otto to your agent'}
              </h2>
              <p className="text-[13px] leading-[1.45] text-[var(--ot-text-2)]">
                {mode === 'signin'
                  ? 'Frontend preview only. No account or wallet connection is active.'
                  : 'Use your favorite agent client once connected. This page is a static frontend preview.'}
              </p>
            </div>

            {mode === 'signin' ? (
              <div className="flex flex-col gap-2 pt-1">
                {[
                  { label: 'Continue with Email', icon: Mail },
                  { label: 'Connect a Wallet (Preview)', icon: Wallet },
                ].map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={onClose}
                    className="inline-flex w-full items-center justify-start gap-3 rounded-[10px] border border-[var(--ot-border-strong)] bg-[var(--ot-card)] px-4 py-3 text-[14px] font-semibold text-[var(--ot-navy)] transition-colors hover:bg-[var(--ot-surface-2)] cursor-pointer"
                  >
                    <Icon className="h-4 w-4 text-[var(--ot-text-2)]" />
                    {label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-2.5 rounded-[12px] border border-[var(--ot-border)] bg-[var(--ot-surface)] p-4 text-[13px] text-[var(--ot-text-2)]">
                {['Works with Claude, Codex, and Cursor', 'Finds the wallet with gas automatically', 'Every transaction decoded before signing'].map(
                  (line) => (
                    <div key={line} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[var(--ot-ok-text)]" />
                      <span>{line}</span>
                    </div>
                  )
                )}
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="mt-1 inline-flex w-full items-center justify-center rounded-[var(--ot-radius-pill)] bg-[var(--ot-coral)] py-2.5 text-[14px] font-semibold text-[var(--ot-navy)] transition-colors hover:bg-[var(--ot-coral-hover)] cursor-pointer"
            >
              Got it
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
