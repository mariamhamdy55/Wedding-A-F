import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { WEDDING_INFO } from '../data/weddingData';

const NAV_LINKS = [
  { href: '#invitation', label: 'Invitation' },
  { href: '#details', label: 'Details' },
  { href: '#gallery', label: 'Photos' },
  { href: '#wishes', label: 'Wishes' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F9F4EC]/95 backdrop-blur-sm border-b border-[#DFD4C4]">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#invitation"
          className="font-display text-2xl font-bold tracking-tight text-[#2A2429] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B4870]"
        >
          {WEDDING_INFO.coupleDisplay}
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5F545E]" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#6B4870] hover:underline underline-offset-8 decoration-[#6E8D74] transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B4870]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#rsvp"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white bg-[#6B4870] hover:bg-[#57385C] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B4870]"
          >
            RSVP
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#2A2429] hover:bg-[#EFE7DA] transition-colors focus-visible:outline-2 focus-visible:outline-[#6B4870]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DFD4C4] bg-[#F9F4EC] px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 text-base font-medium text-[#2A2429] hover:bg-[#EFE7DA] rounded-lg transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#rsvp"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center mt-2 px-5 py-3 text-base font-medium text-white bg-[#6B4870] rounded-lg"
          >
            RSVP
          </a>
        </div>
      )}
    </header>
  );
}
