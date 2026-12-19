import { useState } from 'react';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

export default function PastEventsSection({ events, onOpenModal }) {
  const [showAll, setShowAll] = useState(false);

  if (!events || events.length === 0) return null;

  const visibleEvents = showAll ? events : events.slice(0, 4);

  return (
    <section
      id="past-events"
      className="mt-16 border-t border-neutral-200 pt-12 dark:border-neutral-800"
      aria-label="Past Events & Workshops"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-sf-display text-2xl font-bold tracking-tight text-neutral-700 sm:text-3xl dark:text-neutral-300">
            Past Events &amp; Workshops
          </h2>
          <p className="font-sf-text mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Previously conducted fests, workshops, and competitions across campus.
          </p>
        </div>

        {events.length > 4 && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-neutral-100 px-4 py-2 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-200 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer"
          >
            {showAll ? 'Show Less' : `View All (${events.length})`}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visibleEvents.map((event) => (
          <article
            key={event.id}
            onClick={() => onOpenModal(event)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-neutral-300/80 bg-neutral-100/70 grayscale transition-all duration-200 hover:border-neutral-400 hover:opacity-100 opacity-85 dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-neutral-700"
          >
            {/* Poster */}
            <div className="relative aspect-[9/16] w-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
              <img
                src={event.poster}
                alt={event.title}
                loading="lazy"
                className="h-full w-full object-cover brightness-90"
              />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 bg-gradient-to-b from-black/65 to-transparent p-3.5">
                <span className="rounded-full border border-white/25 bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-200">
                  {event.category}
                </span>
                <span className="rounded-full bg-neutral-950/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-neutral-200">
                  EXPIRED
                </span>
              </div>
            </div>

            {/* Muted Details */}
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-base font-semibold leading-snug text-neutral-700 dark:text-neutral-200">
                  {event.title}
                </h3>

                <div className="mt-2.5 space-y-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                  <div className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{event.organizer}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{event.venue}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenModal(event);
                }}
                className="mt-4 w-full rounded-xl border border-neutral-300 bg-neutral-200/70 px-3 py-2 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800/80 dark:text-neutral-400 dark:hover:bg-neutral-800 cursor-pointer"
              >
                View Details
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
