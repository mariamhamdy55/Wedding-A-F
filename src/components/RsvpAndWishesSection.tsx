import { Check, Copy, MessageCircle, Send, Share2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { WishEntry } from '../data/weddingData';
import { buildWhatsAppShareUrl } from '../utils/calendar';

export interface RsvpRecord {
  name: string;
  attending: 'yes' | 'no';
  guestsCount: number;
}

interface RsvpAndWishesSectionProps {
  wishes: WishEntry[];
  onAddWish: (entry: WishEntry) => void;
  savedRsvp: RsvpRecord | null;
  onSaveRsvp: (record: RsvpRecord | null) => void;
}

export function RsvpAndWishesSection({
  wishes,
  onAddWish,
  savedRsvp,
  onSaveRsvp,
}: RsvpAndWishesSectionProps) {
  const [name, setName] = useState(savedRsvp?.name ?? '');
  const [attending, setAttending] = useState<'yes' | 'no'>(savedRsvp?.attending ?? 'yes');
  const [guestsCount, setGuestsCount] = useState<number>(savedRsvp?.guestsCount ?? 1);
  const [wishText, setWishText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }

    onSaveRsvp({
      name: trimmedName,
      attending,
      guestsCount: attending === 'yes' ? guestsCount : 0,
    });

    if (wishText.trim().length > 0) {
      onAddWish({
        id: `w-${Date.now()}`,
        name: trimmedName,
        message: wishText.trim(),
        createdAt: 'الآن',
      });
      setWishText('');
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <section id="rsvp" className="border-t border-[#DFD4C4] bg-[#EFE7DA]/65 py-14 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Minimal RSVP Form (no phone number & no booking code) */}
        <div className="lg:col-span-6 bg-[#FCF9F4] border border-[#DFD4C4] rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-3xl font-bold text-[#2A2429]">RSVP</h2>

          {savedRsvp ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#F9F4EC] border border-[#DFD4C4] flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#6B4870] text-white shrink-0 mt-0.5">
                  <Check className="w-4 h-4" aria-hidden="true" />
                </span>
                <p className="text-sm font-medium text-[#2A2429]">
                  {savedRsvp.attending === 'yes'
                    ? `Thank you, ${savedRsvp.name}. Your attendance (${savedRsvp.guestsCount}) is confirmed!`
                    : `Thank you, ${savedRsvp.name}. We will miss you!`}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSaveRsvp(null)}
                className="text-sm font-medium text-[#6B4870] hover:underline underline-offset-4"
              >
                Update Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-[#6B4870]/10 border border-[#6B4870]/30 text-sm text-[#6B4870]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="guest-name" className="block text-sm font-medium text-[#2A2429]">
                  Your Name
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg bg-[#F9F4EC] border border-[#DFD4C4] text-[#2A2429] placeholder:text-[#988D96] focus:outline-none focus:border-[#6B4870]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 p-1 bg-[#F9F4EC] border border-[#DFD4C4] rounded-xl">
                <button
                  type="button"
                  onClick={() => setAttending('yes')}
                  className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                    attending === 'yes'
                      ? 'bg-[#6B4870] text-white'
                      : 'text-[#5F545E] hover:text-[#2A2429]'
                  }`}
                >
                  Attending
                </button>
                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                    attending === 'no'
                      ? 'bg-[#2A2429] text-white'
                      : 'text-[#5F545E] hover:text-[#2A2429]'
                  }`}
                >
                  Can&apos;t Make It
                </button>
              </div>

              {attending === 'yes' && (
                <div className="space-y-1.5">
                  <span className="block text-sm font-medium text-[#2A2429]">Guests</span>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setGuestsCount(count)}
                        className={`py-2 rounded-lg border text-sm font-mono-num font-medium transition-colors ${
                          guestsCount === count
                            ? 'bg-[#6B4870]/10 border-[#6B4870] text-[#6B4870]'
                            : 'bg-[#F9F4EC] border-[#DFD4C4] text-[#5F545E] hover:border-[#6E8D74]'
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="guest-wish" className="block text-sm font-medium text-[#2A2429]">
                  Leave a Wish (Optional)
                </label>
                <textarea
                  id="guest-wish"
                  dir="auto"
                  rows={2}
                  value={wishText}
                  onChange={(e) => setWishText(e.target.value)}
                  placeholder="اكتب تهنئتك للعروسين..."
                  className="w-full px-4 py-3 rounded-lg bg-[#F9F4EC] border border-[#DFD4C4] text-[#2A2429] font-arabic placeholder:text-[#988D96] focus:outline-none focus:border-[#6B4870] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#6B4870] hover:bg-[#57385C] rounded-lg transition-colors min-h-[44px]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Confirm</span>
              </button>
            </form>
          )}

          <div className="pt-4 border-t border-[#DFD4C4] flex flex-wrap items-center gap-2">
            <a
              href={buildWhatsAppShareUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#2A2429] bg-[#F9F4EC] hover:bg-[#E4D9C7] border border-[#DFD4C4] rounded-lg transition-colors whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5 text-[#6B4870]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#2A2429] bg-[#F9F4EC] hover:bg-[#E4D9C7] border border-[#DFD4C4] rounded-lg transition-colors whitespace-nowrap"
            >
              {copiedLink ? (
                <Check className="w-3.5 h-3.5 text-[#6E8D74]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[#6C5E6B]" aria-hidden="true" />
              )}
              <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

        {/* Arabic Wishes Wall */}
        <div id="wishes" className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-3xl font-bold text-[#2A2429]">Wishes</h2>

          <div className="space-y-3">
            {wishes.map((wish) => (
              <article
                key={wish.id}
                dir="auto"
                className="bg-[#FCF9F4] border border-[#DFD4C4] rounded-2xl p-5 space-y-2 font-arabic"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold text-[#2A2429]">{wish.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-[#6C5E6B]">
                    <span>{wish.createdAt}</span>
                    <MessageCircle className="w-3.5 h-3.5 text-[#6E8D74]" aria-hidden="true" />
                  </div>
                </div>
                <p className="text-sm text-[#4A4149] leading-relaxed">{wish.message}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
