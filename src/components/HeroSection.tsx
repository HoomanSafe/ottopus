import { motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';
import { OceanBackdrop } from './OceanBackdrop';
import { OttoHero } from './OttoMascot';

interface HeroSectionProps {
  onOpenSignIn: () => void;
  onOpenAgentModal: () => void;
}

const FLOATING_CHIPS = [
  { label: 'MetaMask', sub: 'ETH', top: '6%', left: '4%', anim: 'ot-juggle-a', delay: '0s', dot: '#f6851b' },
  { label: 'Ledger', sub: 'Safe', top: '10%', right: '4%', anim: 'ot-juggle-b', delay: '-0.8s', dot: '#16213e' },
  { label: 'Rabby', sub: 'BNB', bottom: '20%', left: '2%', anim: 'ot-float', delay: '-1.5s', dot: '#2e7cf6' },
  { label: 'Team Safe', sub: 'Multi-sig', bottom: '18%', right: '2%', anim: 'ot-float-slow', delay: '-0.4s', dot: '#1fb57a' },
  { label: 'Your agent', sub: 'Claude', top: '42%', right: '-1%', anim: 'ot-juggle-a', delay: '-1.2s', dot: '#f58a6a' },
];

export function HeroSection({ onOpenSignIn, onOpenAgentModal }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="ot-land-sea relative px-5 pt-12 pb-36 sm:px-10 lg:pt-20 lg:pb-44"
    >
      <OceanBackdrop />

      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)]">
        {/* Left copy column matching ottopus.xyz word-for-word */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
          className="flex flex-col gap-6"
        >
          <h1 className="font-display m-0 text-[44px] leading-[1.02] font-bold tracking-[-0.035em] text-balance text-[var(--ot-navy)] sm:text-[64px]">
            Stop juggling wallets to{' '}
            <span className="text-[var(--ot-coral-text)]">get one thing done.</span>
          </h1>

          <p className="m-0 max-w-[46ch] text-[18px] leading-[1.5] text-pretty text-[var(--ot-text-2)] sm:text-[20px]">
            Tell your agent what you want: send, swap, bridge or buy. Otto finds the token, the
            wallet and the route on any chain, and checks it all before you sign.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenSignIn}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--ot-radius-pill)] border border-[var(--ot-coral)] bg-[var(--ot-coral)] px-5 py-[13px] font-ui text-[15px] font-semibold leading-none text-[var(--ot-on-state)] transition-colors duration-[var(--ot-dur-fast)] hover:border-[var(--ot-coral-hover)] hover:bg-[var(--ot-coral-hover)] max-sm:min-h-11 cursor-pointer"
            >
              Link your first wallet
            </button>

            <button
              type="button"
              onClick={onOpenAgentModal}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--ot-radius-pill)] border border-[var(--ot-border-strong)] bg-[var(--ot-card)] px-5 py-[13px] font-ui text-[15px] font-medium leading-none text-[var(--ot-navy)] transition-colors duration-[var(--ot-dur-fast)] hover:bg-[var(--ot-surface-2)] max-sm:min-h-11 cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-[var(--ot-coral-text)]" />
              Add to your agent
            </button>

            <a
              href="#demo"
              className="inline-flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-[14px] font-semibold text-[var(--ot-navy)] transition-colors hover:text-[var(--ot-coral-text)]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Watch the demo
            </a>
          </div>
        </motion.div>

        {/* Right Otto juggling wallets showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mx-auto flex h-[380px] w-full max-w-[520px] items-center justify-center sm:h-[430px]"
        >
          {/* Soft radial highlight ring behind Otto */}
          <div
            aria-hidden="true"
            className="absolute h-[300px] w-[300px] rounded-full bg-white/45 blur-2xl sm:h-[360px] sm:w-[360px]"
          />

          {/* Orbit dashed arc */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 420"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          >
            <ellipse
              cx="210"
              cy="205"
              rx="184"
              ry="146"
              fill="none"
              stroke="var(--ot-plan)"
              strokeWidth="1.5"
              strokeDasharray="6 9"
            />
          </svg>

          {/* Center animated Otto */}
          <OttoHero className="relative z-10 h-[230px] w-[230px] sm:h-[260px] sm:w-[260px] drop-shadow-[0_18px_28px_rgba(22,33,62,0.12)]" />

          {/* Floating wallet & agent chips */}
          {FLOATING_CHIPS.map((chip) => (
            <div
              key={chip.label}
              className={`${chip.anim} absolute z-20 flex items-center gap-2 rounded-[14px] border border-[var(--ot-border)] bg-[var(--ot-card)]/95 px-3 py-2 shadow-[var(--ot-shadow-float)] backdrop-blur-sm`}
              style={{
                top: chip.top,
                bottom: chip.bottom,
                left: chip.left,
                right: chip.right,
                animationDelay: chip.delay,
              }}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: chip.dot }}
              />
              <div className="leading-tight">
                <span className="block font-ui text-[12px] font-semibold text-[var(--ot-navy)] whitespace-nowrap">
                  {chip.label}
                </span>
                <span className="block text-[10px] text-[var(--ot-text-3)] whitespace-nowrap">
                  {chip.sub}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
