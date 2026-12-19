import { ArrowUpDown, ChevronDown } from 'lucide-react';
import { CATEGORIES, SORT_OPTIONS, STATUS_FILTERS } from '../data/events';

export default function CategoryFilters({
  selectedCategory,
  onSelectCategory,
  selectedStatus,
  onSelectStatus,
  sortBy,
  onSortChange,
  totalCount,
}) {
  return (
    <div className="flex flex-col gap-4 pb-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-baseline gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
              All Events
            </h2>
            <span className="rounded-full border border-neutral-200 bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
              {totalCount} {totalCount === 1 ? 'event' : 'events'}
            </span>
          </div>

          {/* Category Filter Pills */}
          <div
            className="mt-4 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter events by category"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all sm:text-sm cursor-pointer ${
                    isActive
                      ? 'bg-neutral-900 text-white shadow-xs dark:bg-white dark:text-neutral-900'
                      : 'border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:bg-neutral-900 dark:hover:text-neutral-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 self-start sm:self-end">
          <span className="flex items-center gap-1.5 text-xs font-medium text-neutral-500 dark:text-neutral-400">
            <ArrowUpDown className="h-3.5 w-3.5" />
            Sort by
          </span>
          <div className="relative">
            <select
              aria-label="Sort events"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="appearance-none rounded-full border border-neutral-200 bg-white py-2 pl-4 pr-9 text-xs font-medium text-neutral-800 transition-colors hover:border-neutral-300 focus:border-neutral-900 focus:outline-none sm:text-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:border-neutral-700 dark:focus:border-neutral-200 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          </div>
        </div>
      </div>

      {/* Status Filter Pills: All, Upcoming, Ongoing, Past Events */}
      <div
        className="flex flex-wrap items-center gap-2 border-t border-neutral-200/70 pt-3 dark:border-neutral-800/70"
        role="tablist"
        aria-label="Filter events by status"
      >
        <span className="mr-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
          Status:
        </span>
        {STATUS_FILTERS.map((status) => {
          const isActive = selectedStatus === status;
          return (
            <button
              key={status}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectStatus(status)}
              className={`rounded-full px-3.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                isActive
                  ? 'bg-neutral-200 text-neutral-900 dark:bg-neutral-800 dark:text-white'
                  : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-200'
              }`}
            >
              {status}
            </button>
          );
        })}
      </div>
    </div>
  );
}
