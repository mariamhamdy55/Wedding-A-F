import { ExternalLink, MapPin } from 'lucide-react';
import { SCHEDULE_ITEMS, WEDDING_INFO } from '../data/weddingData';

export function VenueAndProgramSection() {
  return (
    <section id="details" className="border-t border-[#DFD4C4] bg-[#EFE7DA]/65 py-14 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {/* Compact Location Card */}
        <div className="md:col-span-6 bg-[#FCF9F4] border border-[#DFD4C4] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-[#6B4870]">Location</p>
            <h2 className="font-display text-3xl font-bold text-[#2A2429]">
              {WEDDING_INFO.venueName}
            </h2>
            <p className="text-sm text-[#5F545E]">{WEDDING_INFO.hotelName}</p>
            <p className="text-sm text-[#6C5E6B]">
              {WEDDING_INFO.dateEnglish} · {WEDDING_INFO.timeEnglish}
            </p>
          </div>

          <a
            href={WEDDING_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2A2429] hover:bg-[#3F363E] rounded-lg transition-colors whitespace-nowrap self-start min-h-[44px]"
          >
            <MapPin className="w-4 h-4 text-[#C2A265]" aria-hidden="true" />
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
          </a>
        </div>

        {/* Compact Evening Timeline */}
        <div className="md:col-span-6 bg-[#FCF9F4] border border-[#DFD4C4] rounded-2xl p-6 sm:p-8 space-y-4">
          <p className="text-xs font-medium uppercase tracking-wider text-[#6B4870]">Schedule</p>
          <div className="divide-y divide-[#DFD4C4]">
            {SCHEDULE_ITEMS.map((item) => (
              <div key={item.time} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                <span className="font-display text-xl font-bold text-[#2A2429]">{item.title}</span>
                <span className="font-mono-num text-xs font-medium text-[#6B4870] shrink-0">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
