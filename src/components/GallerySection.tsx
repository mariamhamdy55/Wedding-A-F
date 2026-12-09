import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTRAIT_GALLERY } from '../data/weddingData';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % PORTRAIT_GALLERY.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + PORTRAIT_GALLERY.length) % PORTRAIT_GALLERY.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const activePortrait = selectedIndex !== null ? PORTRAIT_GALLERY[selectedIndex] : null;

  return (
    <section id="gallery" className="py-14 sm:py-16 max-w-5xl mx-auto px-4 sm:px-8 space-y-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-3xl font-bold text-[#2A2429]">Portraits</h2>
        <span className="text-xs text-[#6C5E6B]">Tap to view full size</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {PORTRAIT_GALLERY.map((portrait, index) => (
          <button
            key={portrait.id}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#EFE7DA] border border-[#DFD4C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B4870]"
          >
            <img
              src={portrait.src}
              alt={portrait.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-[#2A2429] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
              <Expand className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      {activePortrait && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePortrait.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-3xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close portrait viewer"
              className="self-end inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={activePortrait.src}
              alt={activePortrait.alt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto object-contain rounded-xl"
            />

            <div className="flex items-center gap-6 text-white">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + PORTRAIT_GALLERY.length) % PORTRAIT_GALLERY.length,
                  )
                }
                aria-label="Previous portrait"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="font-display text-xl">{activePortrait.title}</span>
              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % PORTRAIT_GALLERY.length)}
                aria-label="Next portrait"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
