import { hasInkchainXLink, hasXLink, siteConfig } from '../config/site';
import { OttoBadge } from './OttoMascot';

interface FooterProps {
  onOpenSignIn: () => void;
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer({ onOpenSignIn }: FooterProps) {
  const showX = hasXLink();
  const showInkchainX = hasInkchainXLink();

  return (
    <footer className="border-t border-[var(--ot-border)] bg-[var(--ot-page)] px-5 pt-20 pb-12 sm:px-10 sm:pt-24">
      <div className="mx-auto max-w-[1200px]">
        {/* Closing CTA */}
        <div className="flex flex-col items-center justify-between gap-8 rounded-[var(--ot-radius-lg)] border border-[var(--ot-border)] bg-[var(--ot-surface)] px-6 py-12 text-center shadow-[var(--ot-shadow-card)] sm:flex-row sm:px-12 sm:py-14 sm:text-left">
          <h2 className="font-display m-0 max-w-[18ch] text-[30px] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--ot-navy)] sm:text-[40px]">
            Let Otto juggle the wallets. You just sign.
          </h2>
          <button
            type="button"
            onClick={onOpenSignIn}
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--ot-radius-pill)] border border-[var(--ot-coral)] bg-[var(--ot-coral)] px-6 py-[14px] font-ui text-[15px] font-semibold leading-none text-[var(--ot-on-state)] transition-colors duration-[var(--ot-dur-fast)] hover:border-[var(--ot-coral-hover)] hover:bg-[var(--ot-coral-hover)] cursor-pointer"
          >
            Link your first wallet
          </button>
        </div>

        {/* Footer bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-[var(--ot-border)] pt-8 sm:flex-row">
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <OttoBadge size={26} />
              <span className="font-display text-[18px] font-bold tracking-[-0.03em] text-[var(--ot-navy)]">
                {siteConfig.name}
              </span>
            </a>
            <p className="text-[13px] text-[var(--ot-text-3)]">{siteConfig.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[13px] font-medium text-[var(--ot-text-2)]">
            <a href="#how" className="hover:text-[var(--ot-navy)] transition-colors">
              How it works
            </a>
            <a href="#demo" className="hover:text-[var(--ot-navy)] transition-colors">
              Demo
            </a>
            {showX && (
              <a
                href={siteConfig.social.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--ot-navy)] transition-colors whitespace-nowrap"
              >
                <XIcon />
                <span>X</span>
              </a>
            )}
            {showInkchainX && (
              <a
                href={siteConfig.social.inkchainXUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--ot-navy)] transition-colors whitespace-nowrap"
              >
                <XIcon />
                <span>INKCHAIN</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
