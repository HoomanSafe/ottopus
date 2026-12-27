import { motion } from 'framer-motion';
import { OttoBadge } from './OttoMascot';

const GUARANTEES = [
  {
    title: 'Never holds a key',
    body: 'You do, or your agent’s wallet does.',
  },
  {
    title: 'Never sends',
    body: 'It prepares a plan. That is all.',
  },
  {
    title: 'Always readable',
    body: 'Every call decoded in plain words.',
  },
];

export function SecurityBand() {
  return (
    <section className="relative overflow-hidden bg-[var(--ot-navy)] px-5 py-20 text-[var(--ot-cream)] sm:px-10 sm:py-28">
      {/* Subtle underwater ambient glow dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-[var(--ot-plan)]/12 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="ot-bubble"
        style={{
          left: '10%',
          bottom: '18%',
          width: 8,
          height: 8,
          background: 'rgba(158,194,255,0.22)',
          animationDuration: '8s',
        }}
      />
      <span
        aria-hidden="true"
        className="ot-bubble"
        style={{
          right: '14%',
          bottom: '22%',
          width: 6,
          height: 6,
          background: 'rgba(245,138,106,0.24)',
          animationDelay: '-3s',
          animationDuration: '7s',
        }}
      />

      <div className="relative mx-auto flex max-w-[1200px] flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          className="flex flex-col items-center gap-5"
        >
          <OttoBadge size={54} />
          <h2 className="font-display m-0 text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-balance text-[var(--ot-cream)] sm:text-[52px]">
            Nothing moves until you sign.
          </h2>
        </motion.div>

        <div className="mt-14 grid w-full max-w-[900px] gap-8 border-t border-white/12 pt-10 sm:grid-cols-3 sm:gap-10">
          {GUARANTEES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className="flex flex-col gap-2"
            >
              <h3 className="font-display text-[20px] font-bold tracking-[-0.02em] text-[var(--ot-cream)]">
                {item.title}
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#bfc7db]">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
