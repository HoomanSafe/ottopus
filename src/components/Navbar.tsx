import { useEffect, useState } from 'react';
import { hasXLink, siteConfig } from '../config/site';
import { OttoBadge } from './OttoMascot';

interface NavbarProps {
  onOpenSignIn: () => void;
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="15"
      height="15"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Navbar({ onOpenSignIn }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const showX = hasXLink();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-[var(--ot-border)] bg-[var(--ot-surface)]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[var(--ot-water-1)]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-10">
        {/* Brand lockup matching ottopus.xyz */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ot-coral)] rounded-full pr-1"
        >
          <OttoBadge size={30} />
          <span className="font-display text-[20px] font-bold tracking-[-0.03em] text-[var(--ot-navy)]">
            {siteConfig.name}
          </span>
        </a>

        {/* Minimal nav */}
        <nav aria-label="Main navigation" className="hidden sm:flex items-center gap-7">
          <a
            href="#how"
            className="text-[14px] font-medium text-[var(--ot-text-2)] transition-colors hover:text-[var(--ot-navy)] whitespace-nowrap"
          >
            How it works
          </a>
          <a
            href="#demo"
            className="text-[14px] font-medium text-[var(--ot-text-2)] transition-colors hover:text-[var(--ot-navy)] whitespace-nowrap"
          >
            Demo
          </a>
          {showX && (
            <a
              href={siteConfig.social.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Ottopus on X"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ot-text-2)] transition-colors hover:text-[var(--ot-navy)] whitespace-nowrap"
            >
              <XIcon />
              <span>X</span>
            </a>
          )}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {showX && (
            <a
              href={siteConfig.social.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Ottopus on X"
              className="inline-flex sm:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--ot-border-strong)] bg-[var(--ot-card)] text-[var(--ot-navy)] hover:bg-[var(--ot-surface-3)] transition-colors"
            >
              <XIcon />
            </a>
          )}
          <button
            type="button"
            onClick={onOpenSignIn}
            className="inline-flex items-center justify-center rounded-[var(--ot-radius-pill)] border border-[var(--ot-border-strong)] bg-[var(--ot-card)] px-4 py-2 font-ui text-[13px] font-semibold leading-none text-[var(--ot-navy)] transition-colors duration-[var(--ot-dur-fast)] hover:bg-[var(--ot-surface-3)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sign in
          </button>
        </div>
      </div>
    </header>
  );
}
