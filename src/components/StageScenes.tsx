import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ExternalLink,
  Lock,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { OttoBadge } from './OttoMascot';

interface StageSceneProps {
  stepIndex: number;
  onNext: () => void;
}

const SIX_TABS = [
  { url: 'web3.binance.com', note: 'Checking BNB balance…', tilt: '-2.5deg', top: '6%', left: '4%' },
  { url: 'pancakeswap.finance', note: 'Comparing swap route…', tilt: '2deg', top: '12%', right: '5%' },
  { url: 'bstocks.xyz', note: 'Which ticker is real?', tilt: '-1.2deg', top: '34%', left: '10%' },
  { url: 'bscscan.com', note: 'Inspecting contract…', tilt: '2.4deg', top: '42%', right: '4%' },
  { url: 'app.safe.global', note: 'Need gas on this one?', tilt: '-2deg', bottom: '20%', left: '6%' },
  { url: 'google.com/search?q=tsla+bnb', note: 'Is this token legit?', tilt: '1.6deg', bottom: '8%', right: '6%' },
];

const ARMS_WALLETS = [
  { name: 'MetaMask', meta: 'ETH · $1,240', color: '#f6851b' },
  { name: 'Binance Wallet', meta: 'BNB · 0.015 BNB', color: '#f0b90b' },
  { name: 'Rabby', meta: 'Arbitrum · $890', color: '#2e7cf6' },
  { name: 'Ledger', meta: 'Cold vault · $2,110', color: '#16213e' },
  { name: 'Team Safe', meta: 'Multi-sig · $412', color: '#1fb57a' },
  { name: 'Agent wallet', meta: 'Rule: $50/plan', color: '#f58a6a' },
];

const CHECKED_WALLETS = [
  { name: 'MetaMask', reason: 'no BNB', winner: false },
  { name: 'Binance Wallet', reason: '0.015 BNB, gas', winner: true },
  { name: 'Ledger', reason: 'no BNB', winner: false },
  { name: 'Team Safe', reason: 'too little gas', winner: false },
  { name: 'Rabby', reason: 'wrong chain', winner: false },
  { name: 'Agent wallet', reason: 'outside its rule', winner: false },
];

export function StageScene({ stepIndex, onNext }: StageSceneProps) {
  return (
    <div className="relative min-h-[420px] w-full overflow-hidden rounded-[var(--ot-radius-lg)] border border-[var(--ot-border)] bg-[var(--ot-card)] p-5 shadow-[var(--ot-shadow-card)] sm:min-h-[460px] sm:p-7 flex flex-col justify-center">
      <AnimatePresence mode="wait">
        {stepIndex === 0 && (
          <motion.div
            key="scene-0"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative h-[360px] w-full"
          >
            {SIX_TABS.map((tab, i) => (
              <div
                key={tab.url}
                className="ot-float absolute w-[68%] max-w-[260px] rounded-[12px] border border-[var(--ot-border-strong)] bg-[var(--ot-surface)] p-3 shadow-[0_8px_20px_rgba(22,33,62,0.08)]"
                style={{
                  top: tab.top,
                  bottom: tab.bottom,
                  left: tab.left,
                  right: tab.right,
                  ['--ot-tilt' as string]: tab.tilt,
                  animationDelay: `${-i * 0.7}s`,
                }}
              >
                <div className="flex items-center gap-1.5 border-b border-[var(--ot-border)] pb-1.5">
                  <span className="h-2 w-2 rounded-full bg-[var(--ot-coral)]/70" />
                  <span className="h-2 w-2 rounded-full bg-[var(--ot-warn)]/70" />
                  <span className="h-2 w-2 rounded-full bg-[var(--ot-ok)]/70" />
                  <span className="ml-1 truncate font-mono text-[10px] text-[var(--ot-text-3)]">
                    {tab.url}
                  </span>
                </div>
                <p className="mt-2 text-[12px] font-medium text-[var(--ot-navy)]">{tab.note}</p>
              </div>
            ))}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full border border-[var(--ot-border)] bg-[var(--ot-page)] px-3.5 py-1 text-[11px] font-semibold text-[var(--ot-text-2)]">
              6 tabs open · still haven’t signed
            </div>
          </motion.div>
        )}

        {stepIndex === 1 && (
          <motion.div
            key="scene-1"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex flex-col gap-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--ot-border)] pb-4">
              <div className="flex items-center gap-3">
                <OttoBadge size={40} />
                <div>
                  <p className="font-display text-[17px] font-bold text-[var(--ot-navy)]">
                    Your arms
                  </p>
                  <p className="text-[12px] text-[var(--ot-text-3)]">6 of 8 connected</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-[18px] font-semibold text-[var(--ot-navy)]">
                  $4,812.40
                </p>
                <p className="text-[11px] text-[var(--ot-text-3)]">incl. one your agent runs</p>
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {ARMS_WALLETS.map((wallet) => (
                <div
                  key={wallet.name}
                  className="flex items-center justify-between rounded-[12px] border border-[var(--ot-border)] bg-[var(--ot-surface)] px-3.5 py-3 transition-colors hover:border-[var(--ot-border-strong)]"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: wallet.color }}
                    />
                    <span className="text-[13px] font-semibold text-[var(--ot-navy)]">
                      {wallet.name}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--ot-text-2)]">
                    {wallet.meta}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1 text-[12px] text-[var(--ot-text-3)]">
              <span>1 sentence replaces 6 tabs</span>
              <span className="font-semibold text-[var(--ot-ok-text)]">Ready across chains</span>
            </div>
          </motion.div>
        )}

        {stepIndex === 2 && (
          <motion.div
            key="scene-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-[var(--ot-border)] pb-3">
              <div className="flex items-center gap-2">
                <span className="font-display text-[15px] font-bold text-[var(--ot-navy)]">
                  Claude
                </span>
                <span className="text-[12px] text-[var(--ot-text-3)]">·</span>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--ot-ok-text)]">
                  <OttoBadge size={16} />
                  Ottopus connected
                </span>
              </div>
              <span className="font-mono text-[11px] text-[var(--ot-text-3)]">1 sentence</span>
            </div>

            <div className="ml-auto max-w-[82%] rounded-[16px] rounded-br-[4px] bg-[var(--ot-navy)] px-4 py-2.5 text-[14px] text-[var(--ot-cream)]">
              Buy me 10 USD worth of Tesla.
            </div>

            <div className="rounded-[14px] border border-[var(--ot-border)] bg-[var(--ot-surface)] p-4">
              <div className="space-y-2.5 text-[12px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[var(--ot-plan-text)]">find_stock</span>
                  <span className="text-[var(--ot-text-2)]">TSLAB · TSLAon · TSLAx compared</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[var(--ot-plan-text)]">wallet</span>
                  <span className="text-[var(--ot-text-2)]">6 wallets checked</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[var(--ot-plan-text)]">route</span>
                  <span className="text-[var(--ot-text-2)]">PancakeSwap via Trading API</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[var(--ot-ok-text)]">verify</span>
                  <span className="text-[var(--ot-text-2)]">Decoded, simulated, sealed</span>
                </div>
              </div>

              <p className="mt-4 border-t border-[var(--ot-border)] pt-3 text-[13px] leading-relaxed text-[var(--ot-navy)]">
                Ready. <strong>TSLAB</strong> from your Binance Wallet, 0.19% over the share price.
                Review and sign:
              </p>
              <button
                type="button"
                onClick={onNext}
                className="mt-2 inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--ot-plan-border)] bg-[var(--ot-plan-bg)] px-3 py-1.5 font-mono text-[12px] font-medium text-[var(--ot-plan-text)] hover:brightness-95 transition cursor-pointer"
              >
                ottopus.xyz/review/7Kq2…
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}

        {stepIndex === 3 && (
          <motion.div
            key="scene-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-[var(--ot-border)] pb-3">
              <span className="inline-flex items-center gap-2 font-display text-[16px] font-bold text-[var(--ot-navy)]">
                <Wallet className="h-4 w-4 text-[var(--ot-coral-text)]" />
                6 wallets checked
              </span>
              <span className="text-[12px] text-[var(--ot-text-3)]">Auto-selected</span>
            </div>

            <div className="divide-y divide-[var(--ot-border)]">
              {CHECKED_WALLETS.map((row) => (
                <div
                  key={row.name}
                  className={`flex items-center justify-between px-3 py-2.5 text-[13px] ${
                    row.winner
                      ? 'my-1 rounded-[10px] border border-[var(--ot-ok-border)] bg-[var(--ot-ok-bg)] font-semibold text-[var(--ot-navy)]'
                      : 'text-[var(--ot-text-2)]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {row.winner ? (
                      <Check className="h-4 w-4 text-[var(--ot-ok-text)]" strokeWidth={2.5} />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--ot-border-strong)]" />
                    )}
                    {row.name}
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      row.winner ? 'text-[var(--ot-ok-text)]' : 'text-[var(--ot-text-3)]'
                    }`}
                  >
                    {row.reason}
                  </span>
                </div>
              ))}
            </div>

            <p className="rounded-[10px] bg-[var(--ot-surface-2)] px-3.5 py-2.5 text-[12px] leading-relaxed text-[var(--ot-text-2)]">
              <strong className="text-[var(--ot-navy)]">Binance Wallet</strong> — holds{' '}
              <span className="font-mono">0.015 BNB</span> on BNB Chain, has gas.
            </p>
          </motion.div>
        )}

        {stepIndex === 4 && (
          <motion.div
            key="scene-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-[var(--ot-border)] pb-3 text-[12px]">
              <span className="font-mono font-medium text-[var(--ot-plan-text)]">
                ottopus.xyz/review/7Kq2…
              </span>
              <span className="font-mono text-[var(--ot-text-3)]">expires 2:41</span>
            </div>

            <div className="flex items-center justify-between">
              <h4 className="font-display text-[22px] font-bold text-[var(--ot-navy)]">
                Buy Tesla
              </h4>
              <span className="rounded-full border border-[var(--ot-ok-border)] bg-[var(--ot-ok-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ot-ok-text)]">
                Market open
              </span>
            </div>

            <div className="rounded-[14px] border border-[var(--ot-border)] bg-[var(--ot-surface)] p-4">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[var(--ot-text-2)]">You pay</span>
                <span className="font-mono font-semibold text-[var(--ot-navy)]">
                  0.0131 BNB ≈ $10.00
                </span>
              </div>
              <div className="my-2.5 border-t border-dashed border-[var(--ot-border)]" />
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[var(--ot-text-2)]">You get</span>
                <span className="font-mono font-semibold text-[var(--ot-navy)]">
                  0.0270 TSLAB
                </span>
              </div>
              <p className="mt-1 text-right text-[11px] text-[var(--ot-text-3)]">bStock · Tesla</p>
            </div>

            <div className="space-y-1.5 text-[12px]">
              <div className="flex items-center justify-between">
                <span className="text-[var(--ot-text-2)]">Share price (reference)</span>
                <span className="font-mono text-[var(--ot-navy)]">$369.66</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--ot-text-2)]">You pay per share</span>
                <span className="font-mono text-[var(--ot-navy)]">
                  $370.37 <span className="text-[var(--ot-ok-text)]">+0.19%</span>
                </span>
              </div>
              <p className="text-[11px] text-[var(--ot-text-3)]">
                Otto warns at 1% · PancakeSwap · fee $0.03
              </p>
            </div>

            <button
              type="button"
              onClick={onNext}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--ot-radius-pill)] bg-[var(--ot-coral)] py-3 text-[14px] font-semibold text-[var(--ot-navy)] transition-colors hover:bg-[var(--ot-coral-hover)] cursor-pointer"
            >
              Sign
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}

        {stepIndex === 5 && (
          <motion.div
            key="scene-5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex flex-col gap-3.5"
          >
            <div className="rounded-[12px] border border-[var(--ot-border)] bg-[var(--ot-surface)] p-3.5">
              <p className="mb-2 inline-flex items-center gap-1.5 text-[12px] font-bold text-[var(--ot-navy)]">
                <ShieldCheck className="h-4 w-4 text-[var(--ot-ok-text)]" />
                Decoded
              </p>
              <div className="space-y-1.5 text-[12px] text-[var(--ot-text-2)]">
                <p>
                  <strong className="font-mono text-[var(--ot-navy)]">1</strong> Swap 0.0131 BNB →
                  TSLAB, min 0.0269
                </p>
                <p>
                  <strong className="font-mono text-[var(--ot-navy)]">2</strong> Paid to your
                  Binance Wallet, nobody else ·{' '}
                  <span className="text-[var(--ot-ok-text)]">no token approval needed</span>
                </p>
              </div>
            </div>

            <div className="rounded-[12px] border border-[var(--ot-ok-border)] bg-[var(--ot-ok-bg)] p-3.5">
              <p className="text-[12px] font-bold text-[var(--ot-ok-text)]">Simulated</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-4 font-mono text-[13px] font-semibold text-[var(--ot-navy)]">
                <span>BNB −0.0131</span>
                <span className="text-[var(--ot-ok-text)]">TSLAB +0.0270</span>
              </div>
              <p className="mt-1 text-[11px] text-[var(--ot-text-2)]">
                run by someone other than the router
              </p>
            </div>

            <div className="rounded-[12px] border border-[var(--ot-warn-border)] bg-[var(--ot-warn-bg)] p-3.5">
              <p className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[var(--ot-warn-text)]">
                <AlertTriangle className="h-3.5 w-3.5" />
                Heads-up
              </p>
              <p className="mt-1 text-[12px] text-[var(--ot-text-2)]">
                Market closed. Priced against Friday’s close — opens Monday 9:30 ET. A halted stock
                is blocked outright.
              </p>
            </div>

            <div className="rounded-[12px] border border-[var(--ot-border)] bg-[var(--ot-surface-2)] p-3.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="inline-flex items-center gap-1.5 font-bold text-[var(--ot-navy)]">
                  <Lock className="h-3.5 w-3.5 text-[var(--ot-plan-text)]" />
                  Sealed plan
                </span>
                <span className="font-mono text-[var(--ot-navy)]">0x9f3a…e21c</span>
              </div>
              <p className="mt-1 text-[11px] text-[var(--ot-text-3)]">
                Change one byte, or wait past three minutes, and it will not sign.
              </p>
            </div>
          </motion.div>
        )}

        {stepIndex === 6 && (
          <motion.div
            key="scene-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {/* Own wallet confirm card */}
            <div className="flex flex-col justify-between rounded-[14px] border border-[var(--ot-border-strong)] bg-[var(--ot-surface)] p-4">
              <div>
                <div className="flex items-center justify-between text-[11px] text-[var(--ot-text-3)]">
                  <span className="font-semibold text-[var(--ot-navy)]">Binance Wallet</span>
                  <span>BNB Chain</span>
                </div>
                <p className="mt-2 font-mono text-[10px] text-[var(--ot-plan-text)]">
                  ottopus.xyz requests a transaction
                </p>
                <p className="mt-2 font-display text-[15px] font-bold text-[var(--ot-navy)]">Swap</p>
                <div className="mt-2 space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between text-[var(--ot-text-2)]">
                    <span>You pay</span>
                    <span>−0.0131 BNB ($10)</span>
                  </div>
                  <div className="flex justify-between font-semibold text-[var(--ot-ok-text)]">
                    <span>You receive</span>
                    <span>+0.0270 TSLAB ($10)</span>
                  </div>
                </div>
                <p className="mt-2 text-[10px] text-[var(--ot-text-3)]">
                  Route: PancakeSwap · Fee: $0.03
                </p>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <span className="rounded-full border border-[var(--ot-border-strong)] py-1.5 text-center text-[12px] font-semibold text-[var(--ot-text-2)]">
                  Reject
                </span>
                <span className="rounded-full bg-[var(--ot-navy)] py-1.5 text-center text-[12px] font-semibold text-[var(--ot-cream)]">
                  Confirm
                </span>
              </div>
            </div>

            {/* Agent wallet rule card */}
            <div className="flex flex-col justify-between rounded-[14px] border border-[var(--ot-coral)] bg-[var(--ot-coral-soft)]/55 p-4">
              <div>
                <p className="font-display text-[14px] font-bold text-[var(--ot-navy)]">
                  Agent wallet · your rule
                </p>
                <div className="mt-3 space-y-2 text-[12px]">
                  <div className="flex items-center justify-between border-b border-[var(--ot-coral)]/25 pb-1.5">
                    <span className="text-[var(--ot-text-2)]">Per plan</span>
                    <span className="font-mono font-semibold text-[var(--ot-navy)]">$50</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[var(--ot-coral)]/25 pb-1.5">
                    <span className="text-[var(--ot-text-2)]">Per day</span>
                    <span className="font-mono font-semibold text-[var(--ot-navy)]">$200</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--ot-text-2)]">Status</span>
                    <span className="font-semibold text-[var(--ot-ok-text)]">Approved by rule</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-[10px] border border-[var(--ot-ok-border)] bg-[var(--ot-ok-bg)] px-3 py-2 font-mono text-[11px] font-medium text-[var(--ot-ok-text)]">
                0.0131 BNB → TSLAB · preview
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
