import { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Heart,
  Check,
  RotateCw,
  Maximize2,
} from 'lucide-react';

export default function EventCard({
  event,
  isInterested,
  isRegistered,
  onToggleInterested,
  onRegister,
  onOpenModal,
}) {
  const [isFlipped, setIsFlipped] = useState(false);

  const displayedInterestedCount =
    event.interestedCount + (isInterested ? 1 : 0);

  const handleCardClick = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <div className="perspective-1200 group w-full">
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`${event.title}, click to ${isFlipped ? 'show poster' : 'flip for details'}`}
        onClick={handleCardClick}
        onKeyDown={handleKeyDown}
        className={`preserve-3d relative aspect-[9/16] w-full cursor-pointer transition-all duration-500 ease-out ${
          isFlipped
            ? 'rotate-y-180 scale-[1.02]'
            : 'hover:scale-[1.02]'
        }`}
      >
        {/* ================= FRONT FACE ================= */}
        <div className="backface-hidden absolute inset-0 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-900 shadow-sm transition-shadow duration-300 group-hover:shadow-xl dark:border-neutral-800">
          {/* Poster Image */}
          <img
            src={event.poster}
            alt={event.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Top Gradient & Category Badge */}
          <div className="absolute inset-x-0 top-0 flex items-start justify-between bg-gradient-to-b from-black/60 via-black/20 to-transparent p-4">
            <span className="rounded-full border border-white/25 bg-black/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
              {event.category}
            </span>

            <span className="flex items-center gap-1 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              <Heart
                className={`h-3 w-3 ${isInterested ? 'fill-white text-white' : 'text-white/80'}`}
              />
              {displayedInterestedCount}
            </span>
          </div>

          {/* Bottom Info & Hover Overlay */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent p-4 pt-16 text-white">
            <h3 className="text-lg font-bold leading-snug tracking-tight">
              {event.title}
            </h3>

            <div className="mt-2 space-y-1 text-xs text-neutral-300">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                <span className="truncate">{event.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                <span className="truncate">{event.venue}</span>
              </div>
            </div>

            {/* Hover Reveal: Short Description & View Details Indicator */}
            <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 ease-out group-hover:mt-3 group-hover:grid-rows-[1fr] group-hover:opacity-100">
              <div className="overflow-hidden">
                <p className="line-clamp-2 text-xs leading-relaxed text-neutral-300">
                  {event.shortDescription}
                </p>
                <div className="mt-2.5 flex items-center justify-between border-t border-white/15 pt-2.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                  <span>Click card to flip</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenModal(event);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/25 cursor-pointer"
                  >
                    View Details
                    <Maximize2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BACK FACE ================= */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 text-neutral-900 shadow-xl sm:p-5 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
          <div className="flex min-h-0 flex-1 flex-col">
            {/* Back Header */}
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-neutral-200 bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                {event.category}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenModal(event);
                  }}
                  title="Open full details"
                  aria-label="Open full event details"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped(false);
                  }}
                  title="Flip back"
                  aria-label="Flip back to poster"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Title */}
            <h3 className="mt-3 text-lg font-bold leading-tight tracking-tight text-neutral-900 dark:text-white">
              {event.title}
            </h3>

            {/* Full Description */}
            <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              {event.fullDescription}
            </p>

            {/* Details List */}
            <div className="mt-auto space-y-2 border-t border-neutral-100 pt-3 text-xs text-neutral-700 dark:border-neutral-800/80 dark:text-neutral-300">
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                <span className="truncate">{event.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                <span className="truncate">{event.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                <span className="truncate">{event.venue}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                <span className="truncate">{event.organizer}</span>
              </div>
            </div>
          </div>

          {/* Back Actions */}
          <div className="mt-3 border-t border-neutral-100 pt-3 dark:border-neutral-800/80">
            <div className="mb-2.5 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
              <span>Interested</span>
              <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                {displayedInterestedCount} students
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleInterested(event.id);
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  isInterested
                    ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
                    : 'border-neutral-200 bg-white text-neutral-800 hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-700'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${isInterested ? 'fill-current' : ''}`} />
                {isInterested ? 'Interested' : 'Interest'}
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRegister(event);
                }}
                disabled={isRegistered}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  isRegistered
                    ? 'border border-neutral-200 bg-neutral-100 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 cursor-default'
                    : 'bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200'
                }`}
              >
                {isRegistered ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Registered
                  </>
                ) : (
                  'Register'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
