import { ExternalLink } from 'lucide-react';
import { SOCIAL_LINKS, WEDDING_INFO } from '../data/weddingData';

function SocialIcon({ id }: { id: 'tiktok' | 'instagram' | 'facebook' }) {
  if (id === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .595.044.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.86 4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.04-4.52Z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[#DFD4C4] bg-[#FCF9F4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5">
            <p className="font-display text-3xl font-bold text-[#2A2429]">
              {WEDDING_INFO.coupleDisplay}
            </p>
            <p className="text-sm text-[#6C5E6B]">
              {WEDDING_INFO.dateEnglish} · {WEDDING_INFO.venueName} · {WEDDING_INFO.hotelName}
            </p>
          </div>

          <div className="space-y-3 text-center md:text-right">
            <p className="text-sm font-medium text-[#2A2429]">Follow &amp; Connect With Us</p>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F9F4EC] hover:bg-[#6B4870] text-[#2A2429] hover:text-white border border-[#DFD4C4] hover:border-[#6B4870] text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B4870]"
                >
                  <SocialIcon id={social.id} />
                  <span>{social.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#DFD4C4] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6C5E6B]">
          <p>With Love — {WEDDING_INFO.coupleDisplay} Wedding Invitation</p>
          <p>We cannot wait to celebrate with you</p>
        </div>
      </div>
    </footer>
  );
}
