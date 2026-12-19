import { SearchX } from 'lucide-react';

export default function EmptyState({ onClearFilters }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-neutral-300 bg-neutral-50/60 px-6 py-16 text-center dark:border-neutral-800 dark:bg-neutral-900/30">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-neutral-500 shadow-xs dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
        <SearchX className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-neutral-900 dark:text-white">
        No events found
      </h3>
      <p className="mt-1 max-w-sm text-sm text-neutral-500 dark:text-neutral-400">
        Try adjusting your search or filters.
      </p>
      <button
        type="button"
        onClick={onClearFilters}
        className="mt-5 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 cursor-pointer"
      >
        Clear Filters
      </button>
    </div>
  );
}
