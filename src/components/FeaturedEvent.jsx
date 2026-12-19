import { Calendar, Clock, MapPin, Users, Check, ArrowUpRight, Sparkles } from 'lucide-react';

export default function FeaturedEvent({
  event,
  isRegistered,
  onRegister,
  onViewDetails,
}) {
  if (!event) return null;

  return (
    <section className="py-4 sm:py-6" aria-label="Featured Event">
      <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Event Content */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              {/* Featured Event Label */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
                <Sparkles className="h-3.5 w-3.5" />
                Featured Event
              </div>

              {/* Title & Tagline */}
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
                {event.title}
              </h1>
              <p className="mt-1.5 text-base font-medium text-neutral-500 sm:text-lg dark:text-neutral-400">
                {event.tagline}
              </p>

              {/* Description */}
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
                {event.shortDescription}
              </p>

              {/* Metadata Grid */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-y border-neutral-100 py-4 sm:grid-cols-2 dark:border-neutral-800/80">
                <div className="flex items-center gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                  <Calendar className="h-4 w-4 shrink-0 text-neutral-400" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                  <Clock className="h-4 w-4 shrink-0 text-neutral-400" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                  <MapPin className="h-4 w-4 shrink-0 text-neutral-400" />
                  <span>{event.venue}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-neutral-700 dark:text-neutral-300">
                  <Users className="h-4 w-4 shrink-0 text-neutral-400" />
                  <span>{event.organizer}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onRegister(event)}
                disabled={isRegistered}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all cursor-pointer ${
                  isRegistered
                    ? 'border border-neutral-300 bg-neutral-100 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 cursor-default'
                    : 'bg-neutral-900 text-white shadow-sm hover:bg-neutral-800 active:scale-[0.98] dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200'
                }`}
              >
                {isRegistered ? (
                  <>
                    <Check className="h-4 w-4" />
                    Registered
                  </>
                ) : (
                  'Register Now'
                )}
              </button>

              <button
                type="button"
                onClick={() => onViewDetails(event)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:bg-neutral-900 dark:hover:text-white cursor-pointer"
              >
                View Details
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right: Promotional Banner Image */}
          <div className="relative min-h-[240px] border-t border-neutral-200 bg-neutral-100 sm:min-h-[300px] lg:col-span-5 lg:min-h-full lg:border-t-0 lg:border-l dark:border-neutral-800 dark:bg-neutral-900">
            <img
              src={event.bannerImage || event.poster}
              alt={`${event.title} promotional banner`}
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-black/5" />
          </div>
        </div>
      </div>
    </section>
  );
}
