import { useEffect, useState } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    eventId: 'vals-20th',
    media: '/hero/slide-1.png',
    alt: "Val's 20th campus celebration banner",
    headline: 'MAKE EVERY MOMENT COUNT.',
    description:
      "Discover what's happening around your campus. Find your people, explore your interests and never miss an opportunity.",
  },
  {
    id: 'slide-2',
    eventId: 'iisc-open-day-2026',
    media: '/hero/slide-2.png',
    alt: 'IISc Open Day 2026 campus banner',
    headline: 'EXPLORE, EXPERIENCE & ENJOY.',
    description:
      'Live experiments, scientific demos, popular science lectures and campus exhibitions at IISc Open Day 2026.',
  },
  {
    id: 'slide-3',
    eventId: 'art-craft-society-2025-26',
    media: '/hero/slide-3.png',
    alt: 'Art & Craft Society 2025-26 banner',
    headline: 'CREATE WITHOUT LIMITS.',
    description:
      'Meet the Art & Craft Society 2025–26 team. Studio sessions, creative showcases and student-led campus art.',
  },
  {
    id: 'slide-4',
    eventId: 'genesis-2025',
    media: '/posters/art-culture.jpg',
    alt: 'Genesis 2025 Pixelverse cultural fest',
    headline: 'STEP INTO THE PIXELVERSE.',
    description:
      'Two days of open-for-all cultural events, music and student talent at Genesis 2025, presented by Abhivyakti.',
  },
  {
    id: 'slide-5',
    eventId: 'playverse-2026',
    media: '/posters/drone-workshop.jpg',
    alt: 'PlayVerse A Universe of Play',
    headline: 'A UNIVERSE OF PLAY.',
    description:
      'The ultimate playground experience from 9 AM to 9 PM. Team challenges, games and campus community energy.',
  },
];

export default function HeroSection({ onExploreEvents, onSeeDetails }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      className="relative h-[86vh] min-h-[540px] max-h-[880px] w-full overflow-hidden bg-black"
      aria-label="Campus Hub Hero"
    >
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              key={isActive && isPlaying ? `${slide.id}-active` : slide.id}
              src={slide.media}
              alt={slide.alt}
              className={`h-full w-full object-cover ${
                isActive && isPlaying ? 'animate-hero-motion' : ''
              }`}
            />
          </div>
        );
      })}

      {/* Subtle Dark Overlay for Readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15" />

      {/* Bottom-Centered Compact Content (Nike-style) */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-end px-4 pb-14 text-center sm:px-6 sm:pb-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-sf-display text-2xl font-black uppercase leading-none tracking-[-0.02em] text-white sm:text-4xl md:text-[44px]">
            {currentSlide.headline}
          </h1>

          <p className="font-sf-text mx-auto mt-2.5 max-w-xl text-xs font-normal leading-snug text-white/90 sm:text-sm">
            {currentSlide.description}
          </p>

          {/* CTA Buttons */}
          <div className="font-sf-text mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onExploreEvents}
              className="rounded-full bg-white px-5 py-2 text-xs font-semibold text-neutral-950 transition-colors duration-200 hover:bg-neutral-200 sm:text-sm cursor-pointer"
            >
              Explore Events
            </button>

            <button
              type="button"
              onClick={() => onSeeDetails?.(currentSlide.eventId)}
              className="rounded-full bg-white px-5 py-2 text-xs font-semibold text-neutral-950 transition-colors duration-200 hover:bg-neutral-200 sm:text-sm cursor-pointer"
            >
              See Details
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Center: 5 Pagination Dots */}
      <div
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
        role="tablist"
        aria-label="Hero slides"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 w-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'scale-110 bg-white'
                  : 'bg-white/45 hover:bg-white/75'
              }`}
            />
          );
        })}
      </div>

      {/* Bottom Right: Pause/Play & Prev/Next Circular Arrows */}
      <div className="absolute bottom-5 right-4 z-20 flex items-center gap-2 sm:right-8">
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? 'Pause carousel' : 'Play carousel'}
          title={isPlaying ? 'Pause' : 'Play'}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-black/30 text-white transition-colors hover:bg-white hover:text-neutral-950 cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4 fill-current" />
          )}
        </button>

        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-950 transition-colors hover:bg-white cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-neutral-950 transition-colors hover:bg-white cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
