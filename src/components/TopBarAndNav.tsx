import { useEffect, useState } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/store';
import { getGeneralOrderUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Medicines', href: '#medicines' },
  { label: 'Our Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function TopBarAndNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = getGeneralOrderUrl();

  return (
    <>
      {/* Top Utility Bar */}
      <div className="border-b border-[#DEDAD1] bg-[#FAF9F6] text-[11px] text-[#77746E]">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-5 py-2 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono uppercase tracking-[0.12em]">
            <span className="text-[#20201E]">Pithampur, Madhya Pradesh</span>
            <span className="hidden text-[#DEDAD1] sm:inline">/</span>
            <span className="hidden sm:inline">Medicine ordering available</span>
          </div>

          <div className="flex items-center gap-x-5 font-mono tracking-[0.06em]">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[#244B3D] transition-colors hover:text-[#20201E]"
            >
              Direct WhatsApp ordering
            </a>
            <span className="text-[#DEDAD1]">|</span>
            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#20201E] transition-colors hover:text-[#C9232B]"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              <span>{STORE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header */}
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
          scrolled
            ? 'border-[#DEDAD1] bg-[#FAF9F6]/92 backdrop-blur-md'
            : 'border-transparent bg-[#FAF9F6]/80 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          {/* Brand */}
          <a href="#home" className="group flex flex-col leading-none">
            <span className="font-serif text-[17px] font-medium tracking-[0.04em] text-[#20201E] sm:text-[19px]">
              {STORE_INFO.shortNameTop}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-[#C9232B]">
              {STORE_INFO.shortNameBottom}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-underline text-[13px] font-medium tracking-[0.02em] text-[#20201E]/85 transition-colors hover:text-[#20201E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 border border-[#C9232B] bg-[#C9232B] px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-all hover:bg-[#a91c23] active:scale-[0.98] sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#DEDAD1] bg-white text-[#20201E] transition-colors hover:border-[#20201E] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-[#DEDAD1] bg-[#FAF9F6] px-5 py-6 sm:px-8 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#DEDAD1]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 font-serif text-xl text-[#20201E] transition-colors hover:text-[#C9232B]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 bg-[#C9232B] px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 border border-[#DEDAD1] bg-white px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#20201E]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call {STORE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
