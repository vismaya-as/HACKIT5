
import React, { useState } from 'react';
import { kollywoodDialogues, teaserTaglines } from '../content/content';
import { cinemaSound } from '../utils/sound';
import { MahaanTitle } from '../components/MahaanTitle';
import { CinemaReveal } from '../components/CinemaReveal';

export const PosterDialogueSection: React.FC = () => {
  const [shaking, setShaking] = useState(false);

  const handlePosterHit = () => {
    cinemaSound.playKick(0.95, true);
    cinemaSound.playTheatreWhistle(true);
    cinemaSound.playKollywoodBraam(55, 1.1, true);
    setShaking(true);
    window.setTimeout(() => setShaking(false), 420);
  };

  return (
    <section
      aria-label="Kollywood Wall Posters and Dialogues"
      className={`bg-[#050404] text-[#F2ECE1] py-20 sm:py-28 border-b-4 border-[#1A1814] overflow-hidden ${
        shaking ? 'animate-teaser-shake' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">

        {/* Top Editorial Heading */}
        <div className="flex flex-col items-center text-center border-b border-[#E5A93C]/25 pb-10">
          <p className="font-typewriter text-xs tracking-[0.28em] uppercase text-[#E5A93C] mb-2">
            MOUNT ROAD LITHOGRAPH WALL · THE DIALOGUE REELS
          </p>

          <CinemaReveal variant="pop" withFlare className="w-full max-w-4xl my-2">
            <MahaanTitle
              text="CODING · CINEMA · CHAOS"
              archHeight={42}
              fontSize={82}
              viewBoxWidth={960}
              viewBoxHeight={210}
            />
          </CinemaReveal>

          <p className="font-tamil font-extrabold text-xl sm:text-2xl text-[#E5A93C] mt-2">
            {teaserTaglines.tamilOpening}
          </p>
        </div>

        {/* Interval Block */}
        <CinemaReveal variant="pop" withFlare>
          <div
            onClick={handlePosterHit}
            className="relative border-2 border-[#E5A93C] bg-[#080605] p-8 sm:p-14 lg:p-16 overflow-hidden cursor-pointer"
          >
            <img
              src="/assets/teaser/bg2.jpg"
              alt="Kollywood Mass Interval Poster Backdrop"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28 animate-cinema-drift"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050404] via-[#050404]/85 to-[#050404]/65" />

            <div className="relative z-10 max-w-5xl space-y-6">
              <p className="font-typewriter text-xs sm:text-sm tracking-[0.35em] uppercase text-[#E5A93C]">
                INTERVAL BLOCK · MASS ENTRY
              </p>

              <blockquote className="mahaan-heading text-4xl sm:text-6xl lg:text-7xl">
                {kollywoodDialogues[4].line}
              </blockquote>

              <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center border-t border-[#E5A93C]/30">
                <div>
                  <p className="font-cinema-serif font-black text-xl sm:text-2xl tracking-[0.06em] uppercase text-[#E5A93C] leading-snug">
                    “NAAN LATE-A VANDHAALUM… LATEST-A THAAN VARUVEN!”
                  </p>
                </div>

                <div className="md:text-right">
                  <p className="mahaan-heading text-3xl sm:text-4xl">
                    “IDHU HACKATHON ILLA… POAR!”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CinemaReveal>

      </div>
    </section>
  );
};
