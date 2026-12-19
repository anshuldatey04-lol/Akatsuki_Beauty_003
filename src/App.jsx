import { useEffect, useMemo, useRef, useState } from 'react';
import { EVENTS } from './data/events';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SearchBar from './components/SearchBar';
import FeaturedEvent from './components/FeaturedEvent';
import CategoryFilters from './components/CategoryFilters';
import EventGrid from './components/EventGrid';
import EventDetailsModal from './components/EventDetailsModal';
import RegistrationConfirmation from './components/RegistrationConfirmation';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeNav, setActiveNav] = useState('events');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('upcoming');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [interestedIds, setInterestedIds] = useState(() => new Set());
  const [registeredIds, setRegisteredIds] = useState(() => new Set());
  const [confirmation, setConfirmation] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const searchInputRef = useRef(null);
  const allEventsRef = useRef(null);

  // Brief initial skeleton loading state
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Auto-dismiss registration confirmation toast
  useEffect(() => {
    if (!confirmation) return;
    const timer = setTimeout(() => setConfirmation(null), 4500);
    return () => clearTimeout(timer);
  }, [confirmation]);

  const featuredEvent = useMemo(
    () => EVENTS.find((e) => e.isFeatured) || EVENTS[0],
    []
  );

  const trendingEvents = useMemo(
    () =>
      EVENTS.filter((e) => e.isTrending).sort(
        (a, b) => (a.trendingOrder || 99) - (b.trendingOrder || 99)
      ),
    []
  );

  // Search results for dropdown (filters by query + selectedCategory)
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EVENTS.filter((event) => {
      const matchesCategory =
        selectedCategory === 'All' || event.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        event.title.toLowerCase().includes(q) ||
        event.category.toLowerCase().includes(q) ||
        event.organizer.toLowerCase().includes(q) ||
        event.venue.toLowerCase().includes(q) ||
        event.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  // Filtered & sorted events for All Events grid
  const filteredAndSortedEvents = useMemo(() => {
    const list = [...searchResults];

    if (sortBy === 'upcoming') {
      list.sort((a, b) => new Date(a.dateSort) - new Date(b.dateSort));
    } else if (sortBy === 'most-interested') {
      list.sort((a, b) => {
        const countA = a.interestedCount + (interestedIds.has(a.id) ? 1 : 0);
        const countB = b.interestedCount + (interestedIds.has(b.id) ? 1 : 0);
        return countB - countA;
      });
    } else if (sortBy === 'recently-added') {
      list.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
    }

    return list;
  }, [searchResults, sortBy, interestedIds]);

  const handleToggleInterested = (eventId) => {
    setInterestedIds((prev) => {
      const next = new Set(prev);
      if (next.has(eventId)) {
        next.delete(eventId);
      } else {
        next.add(eventId);
      }
      return next;
    });
  };

  const handleRegister = (event) => {
    setRegisteredIds((prev) => {
      if (prev.has(event.id)) return prev;
      const next = new Set(prev);
      next.add(event.id);
      return next;
    });
    setConfirmation({
      id: event.id,
      title: event.title,
      date: event.date,
    });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('upcoming');
  };

  const handleFocusSearch = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      searchInputRef.current?.focus();
      setIsDropdownOpen(true);
    }, 150);
  };

  const handleScrollToEvents = () => {
    allEventsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectNav = (navId) => {
    setActiveNav(navId);
    if (navId === 'events') {
      handleScrollToEvents();
    } else if (navId === 'clubs') {
      setSelectedCategory('All');
      handleScrollToEvents();
    } else if (navId === 'community') {
      setSelectedCategory('Cultural');
      handleScrollToEvents();
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-neutral-50 text-neutral-900 transition-colors duration-200 dark:bg-neutral-950 dark:text-neutral-100"
    >
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onFocusSearch={handleFocusSearch}
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
      />

      {/* Full-Width Cinematic Hero Section */}
      <HeroSection
        onExploreEvents={handleScrollToEvents}
        onSeeDetails={(eventId) => {
          const target = EVENTS.find((e) => e.id === eventId);
          if (target) setSelectedEvent(target);
        }}
      />

      <main className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {/* Search Bar & Trending in Campus Dropdown */}
        <SearchBar
          inputRef={searchInputRef}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          isDropdownOpen={isDropdownOpen}
          onOpenDropdown={() => setIsDropdownOpen(true)}
          onCloseDropdown={() => setIsDropdownOpen(false)}
          trendingEvents={trendingEvents}
          searchResults={searchResults}
          onSelectEvent={(event) => setSelectedEvent(event)}
          onViewAllResults={handleScrollToEvents}
        />

        {/* Featured Event Banner */}
        <FeaturedEvent
          event={featuredEvent}
          isRegistered={registeredIds.has(featuredEvent.id)}
          onRegister={handleRegister}
          onViewDetails={(event) => setSelectedEvent(event)}
        />

        {/* All Events Discovery Grid */}
        <section
          id="all-events"
          ref={allEventsRef}
          className="scroll-mt-20 pt-10 sm:pt-12"
          aria-label="All Events"
        >
          <CategoryFilters
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            totalCount={filteredAndSortedEvents.length}
          />

          <EventGrid
            events={filteredAndSortedEvents}
            isLoading={isLoading}
            interestedIds={interestedIds}
            registeredIds={registeredIds}
            onToggleInterested={handleToggleInterested}
            onRegister={handleRegister}
            onOpenModal={(event) => setSelectedEvent(event)}
            onClearFilters={handleClearFilters}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white py-8 text-center text-xs text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-medium text-neutral-700 dark:text-neutral-300">
            Campus Hub — College Event &amp; Club Discovery Platform
          </p>
          <p className="mt-1">
            Frontend prototype with sample campus data.
          </p>
        </div>
      </footer>

      {/* Event Details Modal */}
      <EventDetailsModal
        event={selectedEvent}
        isInterested={selectedEvent ? interestedIds.has(selectedEvent.id) : false}
        isRegistered={selectedEvent ? registeredIds.has(selectedEvent.id) : false}
        onClose={() => setSelectedEvent(null)}
        onToggleInterested={handleToggleInterested}
        onRegister={handleRegister}
      />

      {/* Registration Confirmation Toast */}
      <RegistrationConfirmation
        confirmation={confirmation}
        onDismiss={() => setConfirmation(null)}
      />
    </div>
  );
}
