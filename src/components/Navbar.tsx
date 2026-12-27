import { useEffect, useState } from 'react';
import { siteConfig } from '../config/site';
import { OttoBadge } from './OttoMascot';

interface NavbarProps {
  onOpenSignIn: () => void;
}

export function Navbar({ onOpenSignIn }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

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
        </nav>

        {/* Single primary action */}
        <button
          type="button"
          onClick={onOpenSignIn}
          className="inline-flex items-center justify-center rounded-[var(--ot-radius-pill)] border border-[var(--ot-border-strong)] bg-[var(--ot-card)] px-4 py-2 font-ui text-[13px] font-semibold leading-none text-[var(--ot-navy)] transition-colors duration-[var(--ot-dur-fast)] hover:bg-[var(--ot-surface-3)] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Sign in
        </button>
      </div>
    </header>
  );
}
