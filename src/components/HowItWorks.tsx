import { useState } from 'react';
import { motion } from 'framer-motion';
import { StageScene } from './StageScenes';

const STEPS = [
  {
    eyebrow: '01 · Today',
    title: 'Getting one thing done onchain shouldn’t take six tabs.',
    body: 'Too many wallets. Too many dApps. Which one?',
  },
  {
    eyebrow: '01 · With Otto',
    title: 'Otto holds them all.',
    body: 'Every wallet in one place. Every tab gone.',
  },
  {
    eyebrow: '02',
    title: 'Just tell your agent.',
    body: 'One sentence in, one signature out. Claude, Codex or any MCP agent.',
  },
  {
    eyebrow: '02 · The wallet',
    title: 'Otto picks the wallet, and says why.',
    body: 'Six wallets checked. The one with the funds and the gas wins.',
  },
  {
    eyebrow: '03',
    title: 'One link back.',
    body: 'Not ten pop-ups. One page that explains itself.',
  },
  {
    eyebrow: '04 · Safety',
    title: 'Checked before you sign.',
    body: 'Decoded, simulated and warned — in plain words.',
  },
  {
    eyebrow: '05',
    title: 'You sign. Or your agent does.',
    body: 'Agent wallets act only inside a rule you set.',
  },
];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="how"
      aria-labelledby="how-title"
      className="relative border-t border-[var(--ot-border)] bg-[var(--ot-surface)] px-5 py-20 sm:px-10 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 flex flex-col gap-3 sm:mb-14">
          <h2
            id="how-title"
            className="font-display text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--ot-navy)] sm:text-[44px]"
          >
            How it works
          </h2>
          <p className="max-w-[54ch] text-[16px] leading-[1.55] text-[var(--ot-text-2)] sm:text-[18px]">
            Scroll or select any step to see how one sentence becomes a decoded, simulated review
            ready for your signature.
          </p>
        </div>

        <div
          id="demo"
          className="grid items-start gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-14"
        >
          {/* Left numbered step list */}
          <div className="flex flex-col gap-2">
            {STEPS.map((step, index) => {
              const isActive = index === activeStep;
              return (
                <button
                  key={step.eyebrow}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`group rounded-[16px] border px-5 py-4 text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-[var(--ot-coral)] bg-[var(--ot-card)] shadow-[var(--ot-shadow-card)]'
                      : 'border-transparent bg-transparent hover:border-[var(--ot-border)] hover:bg-[var(--ot-page)]/65'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-medium ${
                      isActive ? 'text-[var(--ot-coral-text)]' : 'text-[var(--ot-text-3)]'
                    }`}
                  >
                    {step.eyebrow}
                  </span>
                  <h3 className="mt-1 font-display text-[19px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--ot-navy)] sm:text-[20px]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.5] text-[var(--ot-text-2)]">
                    {step.body}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right sticky interactive showcase stage */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:sticky lg:top-24"
          >
            <StageScene
              stepIndex={activeStep}
              onNext={() => setActiveStep((prev) => (prev + 1) % STEPS.length)}
            />

            <div className="mt-4 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                {STEPS.map((s, idx) => (
                  <button
                    key={s.eyebrow}
                    type="button"
                    aria-label={`View step ${idx + 1}: ${s.title}`}
                    onClick={() => setActiveStep(idx)}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === activeStep
                        ? 'w-7 bg-[var(--ot-coral)]'
                        : 'w-2 bg-[var(--ot-border-strong)] hover:bg-[var(--ot-text-3)]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[12px] text-[var(--ot-text-3)]">
                Interactive visual preview · {activeStep + 1} / {STEPS.length}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
