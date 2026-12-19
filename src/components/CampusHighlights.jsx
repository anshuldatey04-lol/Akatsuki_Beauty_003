import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  Users,
  VolumeX,
  X,
} from 'lucide-react';
import './CampusHighlights.css';

const HIGHLIGHTS = [
  {
    id: 'hl-fest-2025',
    title: 'Genesis Pixelverse Fest',
    club: 'Cultural Club • Abhivyakti',
    date: 'February 28 – March 1, 2025',
    venue: 'Institute of Management, Nirma University',
    category: 'Cultural',
    poster: '/posters/art-culture.jpg',
    video: '/videos/fest-highlights.mp4',
    hasVideoFile: true,
    shortDescription:
      'Two days of open-air music, street performances, and pixelverse installations.',
    description:
      'Genesis Pixelverse Fest brought together over 3,000 students for two days of open-for-all cultural showcases, live acoustic sets, and student-designed stage productions.',
    highlights: [
      'Mainstage indie & electronic night',
      '20+ student-run art & zine booths',
      'Inter-college street theatre showcase',
    ],
    photos: ['/posters/art-culture.jpg', '/hero/slide-3.png'],
  },
  {
    id: 'hl-cultural-night',
    title: 'Freshers Welcome Night',
    club: 'Cultural Club',
    date: 'January 19–22, 2023',
    venue: 'Main Campus Auditorium',
    category: 'Cultural',
    poster: '/posters/freshers.jpg',
    video: '/videos/cultural-night.mp4',
    hasVideoFile: true,
    shortDescription:
      'Spotlight performances, live music, and welcome energy for the incoming batch.',
    description:
      'Four nights of talent showcases, open-mic music, and student-led stage acts welcoming the newest campus cohort.',
    highlights: [
      'Live band & vocal performances',
      'Freshers ramp walk & spotlight Q&A',
      'Packed auditorium finale',
    ],
    photos: ['/posters/freshers.jpg', '/posters/featured-banner.jpg'],
  },
  {
    id: 'hl-hackathon-recap',
    title: 'Python & Builders Sprint',
    club: 'Google Developer Group / CSGC',
    date: 'August 13–14, 2026',
    venue: 'A1-312, Old Building',
    category: 'Tech',
    poster: '/posters/design-dhamaal.jpg',
    video: '/videos/hackathon-recap.mp4',
    hasVideoFile: true,
    shortDescription:
      'Hands-on coding sessions, live mentoring, and rapid student project demos.',
    description:
      'A high-energy two-day technical workshop and builder sprint coordinated by Vivek Tiwari and the CSGC team, featuring live debugging and prototype demos.',
    highlights: [
      'Hands-on Python & automation labs',
      'Live mentor code reviews',
      'Student project lightning demos',
    ],
    photos: ['/posters/design-dhamaal.jpg', '/posters/bowen-tech-week.jpg'],
  },
  {
    id: 'hl-sports-day',
    title: 'PlayVerse Arena Day',
    club: 'Sports Club • Partitude',
    date: 'October 3, 2026',
    venue: 'Plot 45 Muri International',
    category: 'Sports',
    poster: '/posters/drone-workshop.jpg',
    video: '/videos/sports-day.mp4',
    hasVideoFile: false,
    shortDescription:
      'All-day outdoor playground challenges, team relays, and community games.',
    description:
      'Twelve hours of high-energy team challenges, outdoor tournaments, and community games from 9 AM to 9 PM.',
    highlights: [
      '12-hour outdoor arena schedule',
      'Inter-squad relay & turf matches',
      'Community gaming & activity zones',
    ],
    photos: ['/posters/drone-workshop.jpg', '/posters/event-new-2.jpg'],
  },
  {
    id: 'hl-club-events',
    title: 'Campus Club Fair',
    club: 'E-Cell • Eduva',
    date: 'August 29, 2025',
    venue: 'Student Center Courtyard',
    category: 'Social',
    poster: '/posters/campus-club-fair.jpg',
    video: '/videos/club-events.mp4',
    hasVideoFile: false,
    shortDescription:
      'Student clubs, live booths, and interactive sign-ups across the courtyard.',
    description:
      'Every major campus club set up interactive booths in the Student Center Courtyard, giving students a chance to connect, explore projects, and join teams.',
    highlights: [
      '30+ active club booths',
      'Live robotics & design demos',
      'Peer Q&A with club leads',
    ],
    photos: ['/posters/campus-club-fair.jpg', '/posters/vibe2ship.jpg'],
  },
  {
    id: 'hl-open-day',
    title: 'IISc Open Day Showcase',
    club: 'AERO Club',
    date: 'March 7, 2026',
    venue: 'Indian Institute of Science',
    category: 'Tech',
    poster: '/posters/football.jpg',
    video: '/videos/fest-highlights.mp4',
    hasVideoFile: true,
    shortDescription:
      'Live science demos, aerospace exhibitions, and campus lab walkthroughs.',
    description:
      'A full-day showcase of live experiments, scientific demos, popular science lectures, and department exhibitions.',
    highlights: [
      'Live aerospace & robotics demos',
      'Popular science keynote lectures',
      'Zero-waste Green Open Day initiative',
    ],
    photos: ['/posters/football.jpg', '/hero/slide-2.png'],
  },
];

export default function CampusHighlights() {
  const [hoveredId, setHoveredId] = useState(null);
  const [activePage, setActivePage] = useState(0);
  const [showAllModal, setShowAllModal] = useState(false);
  const [selectedHighlight, setSelectedHighlight] = useState(null);
  const [failedVideos, setFailedVideos] = useState(() => new Set());
  const [isSectionVisible, setIsSectionVisible] = useState(true);

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const videoRefs = useRef(new Map());

  const totalPages = Math.max(1, Math.ceil(HIGHLIGHTS.length / 3));

  const pauseAllVideos = (resetTime = false) => {
    videoRefs.current.forEach((videoEl) => {
      if (!videoEl) return;
      videoEl.pause();
      if (resetTime) {
        try {
          videoEl.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata loads
        }
      }
    });
  };

  // Pause videos when section leaves viewport
  useEffect(() => {
    const target = sectionRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsSectionVisible(visible);
        if (!visible) {
          setHoveredId(null);
          pauseAllVideos(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Pause videos when browser tab becomes inactive
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setHoveredId(null);
        pauseAllVideos(true);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Close modals on Escape
  useEffect(() => {
    if (!selectedHighlight && !showAllModal) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedHighlight(null);
        setShowAllModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedHighlight, showAllModal]);

  const handleCardEnter = (item) => {
    if (!isSectionVisible) return;
    // Pause any other playing video first (only one plays at a time)
    videoRefs.current.forEach((videoEl, id) => {
      if (id !== item.id && videoEl) {
        videoEl.pause();
        try {
          videoEl.currentTime = 0;
        } catch {
          // ignore
        }
      }
    });

    setHoveredId(item.id);

    if (item.hasVideoFile && !failedVideos.has(item.id)) {
      const videoEl = videoRefs.current.get(item.id);
      if (videoEl) {
        videoEl.muted = true;
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Autoplay blocked or unavailable; poster remains visible
          });
        }
      }
    }
  };

  const handleCardLeave = (item) => {
    setHoveredId((prev) => (prev === item.id ? null : prev));
    const videoEl = videoRefs.current.get(item.id);
    if (videoEl) {
      videoEl.pause();
      try {
        videoEl.currentTime = 0;
      } catch {
        // ignore
      }
    }
  };

  const handleScrollTrack = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.max(280, track.clientWidth * 0.65);
    track.scrollBy({
      left: direction === 'next' ? amount : -amount,
      behavior: 'smooth',
    });
  };

  const handleTrackScrollEvent = () => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) {
      setActivePage(0);
      return;
    }
    const ratio = track.scrollLeft / maxScroll;
    setActivePage(Math.min(totalPages - 1, Math.round(ratio * (totalPages - 1))));
  };

  const scrollToPage = (pageIdx) => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const targetLeft = totalPages <= 1 ? 0 : (maxScroll * pageIdx) / (totalPages - 1);
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="ch-highlights-section"
      aria-label="Highlights from Campus"
    >
      {/* Header Row */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-sf-display text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
            Highlights from Campus
          </h2>
          <p className="font-sf-text mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Relive the moments. Discover what happens on campus.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="font-sf-text inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 transition-opacity hover:opacity-70 sm:text-sm dark:text-neutral-100 cursor-pointer"
          >
            View All Highlights
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={() => handleScrollTrack('prev')}
              aria-label="Previous highlights"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScrollTrack('next')}
              aria-label="Next highlights"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={trackRef}
        onScroll={handleTrackScrollEvent}
        className="ch-highlights-track"
      >
        {HIGHLIGHTS.map((item) => {
          const isExpanded = hoveredId === item.id;
          const canPlayVideo = item.hasVideoFile && !failedVideos.has(item.id);

          return (
            <article
              key={item.id}
              onMouseEnter={() => handleCardEnter(item)}
              onMouseLeave={() => handleCardLeave(item)}
              onClick={() => setSelectedHighlight(item)}
              className={`ch-highlight-card ${isExpanded ? 'is-expanded' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={`${item.title} — ${item.club}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedHighlight(item);
                }
              }}
            >
              {/* Poster Thumbnail */}
              <img
                src={item.poster}
                alt={item.title}
                loading="lazy"
                className={`ch-highlight-media ch-highlight-poster ${
                  isExpanded && canPlayVideo ? 'opacity-0' : 'opacity-100'
                }`}
              />

              {/* Lazy-loaded Muted Video */}
              {canPlayVideo && (
                <video
                  ref={(el) => {
                    if (el) videoRefs.current.set(item.id, el);
                    else videoRefs.current.delete(item.id);
                  }}
                  src={item.video}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  preload="none"
                  onError={() =>
                    setFailedVideos((prev) => new Set(prev).add(item.id))
                  }
                  className={`ch-highlight-media ${
                    isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              )}

              {/* Dark Overlay */}
              <div className="ch-highlight-overlay" />

              {/* Top Badges & Muted Indicator */}
              <div className="relative z-10 flex items-start justify-between p-3.5">
                <span className="rounded-full border border-white/25 bg-black/50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  {item.category}
                </span>

                {isExpanded && canPlayVideo && (
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white/90"
                    title="Muted"
                  >
                    <VolumeX className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>

              {/* Bottom Metadata */}
              <div className="font-sf-text absolute inset-x-0 bottom-0 z-10 p-4 text-white">
                <h3 className="font-sf-display text-base font-bold leading-snug tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-0.5 truncate text-[11px] font-medium text-white/80">
                  {item.club}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-white/65">
                  {item.date}
                </p>

                <p className="ch-highlight-desc text-xs leading-relaxed text-white/85">
                  {item.shortDescription}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Subtle Pagination Indicators */}
      <div className="mt-3 flex items-center justify-center gap-1.5">
        {Array.from({ length: totalPages }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => scrollToPage(idx)}
            aria-label={`Highlights page ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              activePage === idx
                ? 'w-5 bg-neutral-900 dark:bg-white'
                : 'w-1.5 bg-neutral-300 dark:bg-neutral-700'
            }`}
          />
        ))}
      </div>

      {/* Highlight Details Modal (Past Event — No Active Registration) */}
      {selectedHighlight && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedHighlight(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="highlight-modal-title"
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl md:flex-row dark:border-neutral-800 dark:bg-neutral-950"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedHighlight(null)}
              aria-label="Close highlight details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/90 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900/90 dark:text-neutral-300 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left: Video Reel or Poster */}
            <div className="relative h-64 w-full shrink-0 bg-black md:h-auto md:w-5/12">
              {selectedHighlight.hasVideoFile &&
              !failedVideos.has(selectedHighlight.id) ? (
                <video
                  src={selectedHighlight.video}
                  poster={selectedHighlight.poster}
                  controls
                  muted
                  autoPlay
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={selectedHighlight.poster}
                  alt={selectedHighlight.title}
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            {/* Right: Past Event Info */}
            <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6 sm:p-8">
              <div>
                <span className="inline-block rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                  {selectedHighlight.category} • Past Highlight
                </span>

                <h3
                  id="highlight-modal-title"
                  className="font-sf-display mt-3 pr-8 text-2xl font-bold tracking-tight text-neutral-900 dark:text-white"
                >
                  {selectedHighlight.title}
                </h3>

                <p className="font-sf-text mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {selectedHighlight.description}
                </p>

                <div className="font-sf-text mt-5 space-y-2.5 border-y border-neutral-100 py-4 text-sm text-neutral-700 dark:border-neutral-800/80 dark:text-neutral-300">
                  <div className="flex items-center gap-2.5">
                    <Users className="h-4 w-4 shrink-0 text-neutral-400" />
                    <span>{selectedHighlight.club}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 shrink-0 text-neutral-400" />
                    <span>{selectedHighlight.date}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-neutral-400" />
                    <span>{selectedHighlight.venue}</span>
                  </div>
                </div>

                {/* Event Highlights */}
                <div className="mt-5">
                  <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    Event Highlights
                  </h4>
                  <ul className="font-sf-text mt-2.5 space-y-1.5 text-xs text-neutral-600 sm:text-sm dark:text-neutral-300">
                    {selectedHighlight.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Available Photos */}
                {selectedHighlight.photos?.length > 0 && (
                  <div className="mt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Photos
                    </h4>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {selectedHighlight.photos.map((photoUrl, idx) => (
                        <img
                          key={idx}
                          src={photoUrl}
                          alt={`${selectedHighlight.title} photo ${idx + 1}`}
                          className="h-24 w-full rounded-xl border border-neutral-200 object-cover dark:border-neutral-800"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View All Highlights Modal */}
      {showAllModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setShowAllModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="All Campus Highlights"
        >
          <div
            className="relative max-h-[85vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-neutral-800 dark:bg-neutral-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-sf-display text-2xl font-bold text-neutral-900 dark:text-white">
                  All Campus Highlights
                </h3>
                <p className="font-sf-text mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                  Relive the moments. Discover what happens on campus.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                aria-label="Close all highlights"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {HIGHLIGHTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setShowAllModal(false);
                    setSelectedHighlight(item);
                  }}
                  className="group relative h-64 overflow-hidden rounded-2xl bg-neutral-900 text-left cursor-pointer"
                >
                  <img
                    src={item.poster}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h4 className="font-sf-display mt-2 text-base font-bold">
                      {item.title}
                    </h4>
                    <p className="font-sf-text text-xs text-white/75">
                      {item.club} • {item.date}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
