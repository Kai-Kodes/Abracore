import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data/abracoreContent';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Industries', href: '#industries' },
  { label: 'Approach', href: '#approach' },
  { label: 'Partnerships', href: '#partnerships' },
];

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E2DC] bg-[#FAF8F5]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
        {/* Brand Tile (on.energy left-anchored logo block proportion) */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex h-10 shrink-0 items-center gap-2.5 rounded-sm bg-[#0F233C] px-3.5 text-[#FAF8F5] transition-colors hover:bg-[#173152]"
          aria-label={COMPANY.name}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <polygon
              points="18,2 32,10 32,26 18,34 4,26 4,10"
              stroke="#C89D3C"
              strokeWidth="2.2"
              fill="none"
            />
            <polygon points="18,9 26,24 10,24" stroke="#FAF8F5" strokeWidth="1.8" fill="none" />
          </svg>
          <span className="font-display text-sm font-bold tracking-tight text-[#FAF8F5]">
            Abracore Global
          </span>
        </a>

        {/* Segmented Desktop Navigation Links (1:1 on.energy horizontal segmented nav bar) */}
        <nav
          className="hidden flex-1 items-center gap-1.5 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="flex h-10 flex-1 items-center justify-between rounded-sm border border-[#E5E2DC] bg-white px-4 text-[13px] font-medium text-[#181A1F] transition-colors hover:border-[#0F233C]/40 hover:bg-[#FAF8F5]"
            >
              <span>{item.label}</span>
              <span className="h-1 w-1 rounded-full bg-[#0F233C]/30" aria-hidden="true" />
            </a>
          ))}
        </nav>

        {/* Primary Gold CTA */}
        <div className="hidden shrink-0 lg:block">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="btn-gold-sheen inline-flex h-10 items-center justify-center rounded-sm px-5 text-[13px] font-semibold text-[#0F233C]"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E5E2DC] bg-white text-[#0F233C] transition-colors hover:border-[#C89D3C] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E2DC] bg-[#FAF8F5] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="flex min-h-[44px] items-center rounded-sm border border-[#E5E2DC] bg-white px-3.5 text-sm font-medium text-[#181A1F] transition-colors hover:border-[#0F233C]/40"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="btn-gold-sheen mt-2 flex min-h-[44px] items-center justify-center rounded-sm px-4 py-2.5 text-sm font-semibold text-[#0F233C]"
            >
              Contact Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
