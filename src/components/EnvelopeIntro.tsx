import { MailOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { WEDDING_INFO } from '../data/weddingData';

interface EnvelopeIntroProps {
  onOpen: () => void;
}

const PETALS = [
  { x: -120, y: -150, rotate: -40 },
  { x: 120, y: -140, rotate: 45 },
  { x: -170, y: -40, rotate: -65 },
  { x: 170, y: -55, rotate: 60 },
  { x: -75, y: -190, rotate: 25 },
  { x: 80, y: -185, rotate: -30 },
];

export function EnvelopeIntro({ onOpen }: EnvelopeIntroProps) {
  const [opening, setOpening] = useState(false);

  const triggerOpen = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 950);
  };

  return (
    <div className="min-h-screen bg-[#F9F4EC] flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md flex flex-col items-center gap-8"
      >
        <div className="text-center space-y-1">
          <p className="text-xs uppercase tracking-[0.2em] text-[#6C5E6B]">Wedding Invitation</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#2A2429]">
            {WEDDING_INFO.coupleDisplay}
          </h1>
        </div>

        {/* Interactive 3D Envelope */}
        <div className="relative w-full aspect-[4/3] perspective-1200">
          {opening &&
            PETALS.map((petal, idx) => (
              <motion.span
                key={idx}
                aria-hidden="true"
                initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.6 }}
                animate={{
                  opacity: 0,
                  x: petal.x,
                  y: petal.y,
                  scale: 1.2,
                  rotate: petal.rotate,
                }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className={`pointer-events-none absolute top-1/2 left-1/2 z-30 w-3 h-4 rounded-full ${
                  idx % 2 === 0 ? 'bg-[#8B6890]' : 'bg-[#6E8D74]'
                }`}
              />
            ))}

          <button
            type="button"
            onClick={triggerOpen}
            aria-label="Open wedding invitation envelope"
            className="group relative w-full h-full rounded-2xl shadow-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B4870]"
          >
            {/* Envelope Back */}
            <div className="absolute inset-0 rounded-2xl bg-[#7B5980] border border-[#57385C]/40" />

            {/* Inner Card Rising Out */}
            <motion.div
              animate={opening ? { y: -76, scale: 1.02 } : { y: 0, scale: 0.96 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-4 top-4 bottom-4 rounded-xl bg-[#FCF9F4] border border-[#DFD4C4] flex flex-col items-center justify-center p-4 shadow-sm"
            >
              <img
                src={WEDDING_INFO.primaryPortrait}
                alt="Farah and Ahmed portrait"
                referrerPolicy="no-referrer"
                className="w-24 h-28 object-cover rounded-lg border border-[#DFD4C4]"
              />
              <p className="font-display text-xl font-bold text-[#2A2429] mt-2">
                {WEDDING_INFO.coupleDisplay}
              </p>
              <p className="text-xs text-[#6C5E6B]">{WEDDING_INFO.dateEnglish}</p>
            </motion.div>

            {/* Side & Bottom Pocket Flaps */}
            <svg
              viewBox="0 0 400 300"
              className="absolute inset-0 w-full h-full z-10 pointer-events-none rounded-2xl"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="0,0 200,165 0,300" fill="#8B6890" />
              <polygon points="400,0 200,165 400,300" fill="#846189" />
              <polygon points="0,300 200,145 400,300" fill="#9A769F" />
              <polyline
                points="0,300 200,145 400,300"
                fill="none"
                stroke="#F9F4EC"
                strokeOpacity="0.4"
                strokeWidth="1.5"
              />
            </svg>

            {/* Top Hinged Flap */}
            <motion.div
              animate={opening ? { rotateX: -165 } : { rotateX: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="absolute top-0 inset-x-0 h-[58%] z-20 pointer-events-none preserve-3d"
            >
              <svg
                viewBox="0 0 400 175"
                className="w-full h-full drop-shadow-md"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polygon points="0,0 400,0 200,170" fill="#A582AA" />
                <polyline
                  points="0,0 200,170 400,0"
                  fill="none"
                  stroke="#F9F4EC"
                  strokeOpacity="0.5"
                  strokeWidth="2"
                />
              </svg>
            </motion.div>

            {/* Central Wax Seal */}
            <motion.div
              animate={opening ? { opacity: 0, scale: 0.7 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2"
            >
              <div className="w-20 h-20 rounded-full bg-[#C2A265] border-4 border-[#F9F4EC]/85 shadow-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <span className="font-display text-xl font-bold text-white">
                  {WEDDING_INFO.monogram}
                </span>
              </div>
            </motion.div>
          </button>
        </div>

        <button
          type="button"
          onClick={triggerOpen}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#6B4870] hover:bg-[#57385C] text-white text-sm font-medium transition-colors shadow-sm min-h-[44px]"
        >
          <MailOpen className="w-4 h-4" aria-hidden="true" />
          <span>Tap to Open Invitation</span>
        </button>
      </motion.div>
    </div>
  );
}
