import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, SearchX, TrendingUp } from 'lucide-react';

export default function TrendingDropdown({
  isOpen,
  searchQuery,
  trendingEvents,
  searchResults,
  onSelectEvent,
  onViewAllResults,
}) {
  const [pageOffset, setPageOffset] = useState(0);

  if (!isOpen) return null;

  const hasQuery = searchQuery.trim().length > 0;

  // Cycle trending items when using left/right arrows
  const rotatedTrending = trendingEvents.map((_, idx) => {
    const targetIdx = (idx + pageOffset + trendingEvents.length) % trendingEvents.length;
    return trendingEvents[targetIdx];
  });

  const handlePrev = () => {
    setPageOffset((prev) => (prev - 1 + trendingEvents.length) % trendingEvents.length);
  };

  const handleNext = () => {
    setPageOffset((prev) => (prev + 1) % trendingEvents.length);
  };

  return (
    <div
      className="animate-dropdown absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl shadow-neutral-900/8 dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-black/40"
      role="listbox"
      aria-label={hasQuery ? 'Search results' : 'Trending in Campus'}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3 sm:px-5 dark:border-neutral-800/80">
        <div className="flex items-center gap-2">
          {!hasQuery && (
            <TrendingUp className="h-4 w-4 text-neutral-500 dark:text-neutral-400" />
          )}
          <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            {hasQuery
              ? `Search Results (${searchResults.length})`
              : 'Trending in Campus'}
          </h3>
        </div>

        {!hasQuery && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous trending events"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next trending events"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="max-h-72 overflow-y-auto p-3 sm:p-4 md:max-h-none md:overflow-visible">
        {hasQuery ? (
          searchResults.length > 0 ? (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {searchResults.slice(0, 6).map((event) => (
                <button
                  key={event.id}
                  type="button"
                  onClick={() => onSelectEvent(event)}
                  className="group flex items-center gap-3 rounded-xl border border-transparent p-2 text-left transition-all hover:border-neutral-200 hover:bg-neutral-50 dark:hover:border-neutral-800 dark:hover:bg-neutral-900/70 cursor-pointer"
                >
                  <img
                    src={event.poster}
                    alt={event.title}
                    className="h-12 w-12 shrink-0 rounded-lg border border-neutral-200 object-cover dark:border-neutral-800"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-neutral-900 group-hover:underline dark:text-neutral-100">
                      {event.title}
                    </p>
                    <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                      {event.category} • {event.date}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                <SearchX className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                No results found
              </p>
              <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                Try searching a different event, club, or category.
              </p>
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
            {rotatedTrending.map((event) => (
              <button
                key={event.id}
                type="button"
                onClick={() => onSelectEvent(event)}
                className="group flex items-center gap-3 rounded-xl border border-transparent p-2 text-left transition-all hover:border-neutral-200 hover:bg-neutral-50 dark:hover:border-neutral-800 dark:hover:bg-neutral-900/70 cursor-pointer"
              >
                <img
                  src={event.poster}
                  alt={event.title}
                  className="h-12 w-12 shrink-0 rounded-lg border border-neutral-200 object-cover transition-transform duration-200 group-hover:scale-105 dark:border-neutral-800"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {event.title}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {event.category}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Action */}
      <div className="flex items-center justify-between border-t border-neutral-100 bg-neutral-50/70 px-4 py-2.5 sm:px-5 dark:border-neutral-800/80 dark:bg-neutral-900/40">
        <span className="text-xs text-neutral-500 dark:text-neutral-400">
          Press Esc to close
        </span>
        <button
          type="button"
          onClick={onViewAllResults}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 transition-opacity hover:opacity-75 dark:text-neutral-100 cursor-pointer"
        >
          View all results
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
