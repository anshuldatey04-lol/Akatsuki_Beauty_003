import { useEffect, useRef } from 'react';
import { Search, X, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../data/events';
import TrendingDropdown from './TrendingDropdown';

export default function SearchBar({
  inputRef,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  isDropdownOpen,
  onOpenDropdown,
  onCloseDropdown,
  trendingEvents,
  searchResults,
  onSelectEvent,
  onViewAllResults,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        onCloseDropdown();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isDropdownOpen) {
        onCloseDropdown();
        inputRef?.current?.blur();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDropdownOpen, onCloseDropdown, inputRef]);

  return (
    <section className="mx-auto w-full max-w-4xl pt-6 pb-4 sm:pt-8 sm:pb-6">
      <div ref={containerRef} className="relative">
        <div
          className={`flex items-center rounded-full border bg-white transition-all duration-200 dark:bg-neutral-950 ${
            isDropdownOpen
              ? 'border-neutral-900 shadow-lg shadow-neutral-900/8 ring-4 ring-neutral-900/5 dark:border-neutral-200 dark:shadow-black/40 dark:ring-white/5'
              : 'border-neutral-200 shadow-sm hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700'
          }`}
        >
          {/* Search Icon */}
          <div className="pl-4 pr-2 text-neutral-400 sm:pl-5">
            <Search className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>

          {/* Category Selector on the Left */}
          <div className="relative flex items-center border-r border-neutral-200 pr-2 dark:border-neutral-800">
            <select
              aria-label="Filter search by category"
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="appearance-none bg-transparent py-2 pl-1 pr-6 text-xs font-medium text-neutral-700 focus:outline-none sm:text-sm dark:text-neutral-300 cursor-pointer"
            >
              {CATEGORIES.map((category) => (
                <option
                  key={category}
                  value={category}
                  className="bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
                >
                  {category}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-neutral-400" />
          </div>

          {/* Search Input */}
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onFocus={onOpenDropdown}
            onClick={onOpenDropdown}
            onChange={(e) => {
              onSearchChange(e.target.value);
              if (!isDropdownOpen) onOpenDropdown();
            }}
            placeholder="Search for events, clubs, workshops..."
            aria-label="Search for events, clubs, workshops"
            className="w-full bg-transparent px-3 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none sm:px-4 sm:py-3.5 sm:text-base dark:text-neutral-100 dark:placeholder:text-neutral-500"
          />

          {/* Clear Search Button */}
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                inputRef?.current?.focus();
              }}
              aria-label="Clear search"
              className="mr-3 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-neutral-900 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700 dark:hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Trending / Search Autocomplete Dropdown */}
        <TrendingDropdown
          isOpen={isDropdownOpen}
          searchQuery={searchQuery}
          trendingEvents={trendingEvents}
          searchResults={searchResults}
          onSelectEvent={(event) => {
            onCloseDropdown();
            onSelectEvent(event);
          }}
          onViewAllResults={() => {
            onCloseDropdown();
            onViewAllResults();
          }}
        />
      </div>
    </section>
  );
}
