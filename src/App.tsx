/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RsvpAndWishesSection, RsvpRecord } from './components/RsvpAndWishesSection';
import { VenueAndProgramSection } from './components/VenueAndProgramSection';
import { INITIAL_WISHES, WishEntry } from './data/weddingData';
import { musicEngine } from './utils/musicPlayer';

const WISHES_STORAGE_KEY = 'farah_ahmed_wishes_v3';
const RSVP_STORAGE_KEY = 'farah_ahmed_rsvp_v3';

export default function App() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [musicActive, setMusicActive] = useState(false);

  const [wishes, setWishes] = useState<WishEntry[]>(() => {
    try {
      const stored = localStorage.getItem(WISHES_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as WishEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_WISHES;
  });

  const [savedRsvp, setSavedRsvp] = useState<RsvpRecord | null>(() => {
    try {
      const stored = localStorage.getItem(RSVP_STORAGE_KEY);
      return stored ? (JSON.parse(stored) as RsvpRecord) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // ignore storage errors
    }
  }, [wishes]);

  useEffect(() => {
    return () => {
      musicEngine.stop();
    };
  }, []);

  const handleOpenEnvelope = async () => {
    setEnvelopeOpened(true);
    if (!musicActive) {
      try {
        const started = await musicEngine.toggle();
        setMusicActive(started);
      } catch {
        // ignore audio errors
      }
    }
  };

  const handleToggleMusic = async () => {
    const playing = await musicEngine.toggle();
    setMusicActive(playing);
  };

  const handleAddWish = (entry: WishEntry) => {
    setWishes((prev) => [entry, ...prev]);
  };

  const handleSaveRsvp = (record: RsvpRecord | null) => {
    setSavedRsvp(record);
    try {
      if (record) {
        localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(record));
      } else {
        localStorage.removeItem(RSVP_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  };

  if (!envelopeOpened) {
    return <EnvelopeIntro onOpen={handleOpenEnvelope} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F4EC] text-[#2A2429]">
      <Header />
      <main className="flex-1">
        <HeroSection
          musicActive={musicActive}
          onToggleMusic={handleToggleMusic}
          onReplayEnvelope={() => setEnvelopeOpened(false)}
        />
        <VenueAndProgramSection />
        <GallerySection />
        <RsvpAndWishesSection
          wishes={wishes}
          onAddWish={handleAddWish}
          savedRsvp={savedRsvp}
          onSaveRsvp={handleSaveRsvp}
        />
      </main>
      <Footer />
    </div>
  );
}
