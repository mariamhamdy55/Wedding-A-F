import { CalendarPlus, Heart, MapPin, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { WEDDING_INFO } from '../data/weddingData';
import { downloadWeddingIcs } from '../utils/calendar';

interface HeroSectionProps {
  musicActive: boolean;
  onToggleMusic: () => void;
  onReplayEnvelope: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeRemaining(targetIso: string): TimeRemaining {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function HeroSection({
  musicActive,
  onToggleMusic,
  onReplayEnvelope,
}: HeroSectionProps) {
  const [countdown, setCountdown] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(WEDDING_INFO.eventDateISO),
  );
  const [calendarSaved, setCalendarSaved] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(calculateTimeRemaining(WEDDING_INFO.eventDateISO));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleSaveCalendar = () => {
    downloadWeddingIcs();
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 3000);
  };

  const countdownUnits = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ];

  return (
    <section id="invitation" className="max-w-5xl mx-auto px-4 sm:px-8 pt-10 pb-14 sm:pt-14 sm:pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Minimal Invitation Card */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-[#FCF9F4] border border-[#DFD4C4] rounded-2xl p-6 sm:p-10">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#6C5E6B]">
              <div className="flex items-center gap-2">
                <span>Wedding Invitation</span>
                <span aria-hidden="true">·</span>
                <span>{WEDDING_INFO.dateEnglish}</span>
              </div>

              <button
                type="button"
                onClick={onReplayEnvelope}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B4870] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Replay Envelope</span>
              </button>
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-sm text-[#5F545E]">Join us to celebrate the wedding of</p>
              <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#2A2429] tracking-tight leading-none">
                {WEDDING_INFO.brideName}{' '}
                <span className="text-[#6E8D74] font-normal italic">&amp;</span>{' '}
                {WEDDING_INFO.groomName}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#2A2429] pt-2">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#6B4870]" aria-hidden="true" />
                <span>
                  {WEDDING_INFO.venueName} · {WEDDING_INFO.hotelName}
                </span>
              </span>
              <span className="text-[#6E8D74]" aria-hidden="true">
                ·
              </span>
              <span>{WEDDING_INFO.timeEnglish}</span>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-[#DFD4C4] flex flex-wrap items-center gap-3">
            <a
              href="#rsvp"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#6B4870] hover:bg-[#57385C] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Heart className="w-4 h-4" aria-hidden="true" />
              <span>RSVP</span>
            </a>

            <button
              type="button"
              onClick={handleSaveCalendar}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#2A2429] bg-[#F9F4EC] hover:bg-[#EFE7DA] border border-[#DFD4C4] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <CalendarPlus className="w-4 h-4 text-[#6B4870]" aria-hidden="true" />
              <span>{calendarSaved ? 'Saved' : 'Add to Calendar'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={musicActive}
              className={`inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
                musicActive
                  ? 'bg-[#6B4870]/10 border-[#6B4870]/40 text-[#6B4870]'
                  : 'bg-white border-[#DFD4C4] text-[#5F545E] hover:bg-[#EFE7DA]'
              }`}
            >
              {musicActive ? (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{musicActive ? 'Pause' : 'Music'}</span>
            </button>
          </div>
        </div>

        {/* Main Portrait */}
        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#DFD4C4] bg-[#EFE7DA]">
          <img
            src={WEDDING_INFO.primaryPortrait}
            alt="Illustrated wedding portrait of Farah and Ahmed"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Compact 4-Column Countdown Strip */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {countdownUnits.map((unit) => (
          <div
            key={unit.label}
            className="bg-[#FCF9F4] border border-[#DFD4C4] rounded-xl py-4 px-4 text-center"
          >
            <div className="font-mono-num text-3xl sm:text-4xl font-semibold text-[#6B4870]">
              {String(unit.value).padStart(2, '0')}
            </div>
            <div className="text-xs sm:text-sm text-[#5F545E] mt-1">{unit.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
