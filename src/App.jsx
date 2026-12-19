import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { EVENTS } from './data/events';
import { CLUBS } from './data/clubs';
import { getEventStatus, getEventStatusPriority, isEventExpired } from './utils/eventStatus';
import { runInkThemeTransition } from './utils/inkThemeTransition';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SearchBar from './components/SearchBar';
import FeaturedEvent from './components/FeaturedEvent';
import CategoryFilters from './components/CategoryFilters';
import EventGrid from './components/EventGrid';
import PastEventsSection from './components/PastEventsSection';
import CampusHighlights from './components/CampusHighlights';
import ClubsPage from './components/ClubsPage';
import ClubDetailsPage from './components/ClubDetailsPage';
import EventDetailsModal from './components/EventDetailsModal';
import RegistrationConfirmation from './components/RegistrationConfirmation';

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [darkMode, setDarkMode] = useState(true);
  const [activeNav, setActiveNav] = useState(() =>
    window.location.pathname.startsWith('/clubs') ? 'clubs' : 'events'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortBy, setSortBy] = useState('upcoming');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [interestedIds, setInterestedIds] = useState(() => new Set());
  const [registeredIds, setRegisteredIds] = useState(() => new Set());
  const [confirmation, setConfirmation] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const searchInputRef = useRef(null);
  const allEventsRef = useRef(null);

  const navigateTo = useCallback((nextPath) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Listen to browser back/forward
  useEffect(() => {
    const handlePopState = () => {
      const next = window.location.pathname;
      setPathname(next);
      setActiveNav(next.startsWith('/clubs') ? 'clubs' : 'events');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Brief initial skeleton loading state
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 250);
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

  const isClubsIndex = pathname === '/clubs' || pathname === '/clubs/';
  const clubMatch = pathname.match(/^\/clubs\/([^/]+)\/?$/);
  const activeClubId = clubMatch ? decodeURIComponent(clubMatch[1]) : null;
  const activeClub = useMemo(
    () => (activeClubId ? CLUBS.find((c) => c.id === activeClubId) || null : null),
    [activeClubId]
  );

  const featuredEvent = useMemo(
    () =>
      EVENTS.find((e) => e.isFeatured && !isEventExpired(e)) ||
      EVENTS.find((e) => !isEventExpired(e)) ||
      EVENTS[0],
    []
  );

  const trendingEvents = useMemo(
    () =>
      EVENTS.filter((e) => e.isTrending).sort(
        (a, b) => (a.trendingOrder || 99) - (b.trendingOrder || 99)
      ),
    []
  );

  const pastEvents = useMemo(
    () =>
      EVENTS.filter((e) => isEventExpired(e)).sort(
        (a, b) => new Date(b.endAt) - new Date(a.endAt)
      ),
    []
  );

  // Search results for dropdown (filters by query + selectedCategory, active first)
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
    }).sort((a, b) => getEventStatusPriority(a) - getEventStatusPriority(b));
  }, [searchQuery, selectedCategory]);

  // Filtered & sorted events for All Events grid (live & upcoming first, expired at bottom)
  const filteredAndSortedEvents = useMemo(() => {
    const list = searchResults.filter((event) => {
      if (selectedStatus === 'All') return true;
      const status = getEventStatus(event);
      if (selectedStatus === 'Upcoming') return status === 'upcoming';
      if (selectedStatus === 'Ongoing') return status === 'ongoing';
      if (selectedStatus === 'Past Events') return status === 'expired';
      return true;
    });

    list.sort((a, b) => {
      const priorityDiff = getEventStatusPriority(a) - getEventStatusPriority(b);
      if (priorityDiff !== 0) return priorityDiff;

      if (sortBy === 'upcoming') {
        const aExpired = isEventExpired(a);
        return aExpired
          ? new Date(b.endAt) - new Date(a.endAt)
          : new Date(a.dateSort) - new Date(b.dateSort);
      }
      if (sortBy === 'most-interested') {
        const countA = a.interestedCount + (interestedIds.has(a.id) ? 1 : 0);
        const countB = b.interestedCount + (interestedIds.has(b.id) ? 1 : 0);
        return countB - countA;
      }
      if (sortBy === 'recently-added') {
        return new Date(b.addedAt) - new Date(a.addedAt);
      }
      return 0;
    });

    return list;
  }, [searchResults, selectedStatus, sortBy, interestedIds]);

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
    if (isEventExpired(event)) return;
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
    setSelectedStatus('All');
    setSortBy('upcoming');
  };

  const handleToggleDarkMode = useCallback((origin) => {
    const toggle = () => {
      flushSync(() => {
        setDarkMode((prev) => {
          const next = !prev;
          document.documentElement.classList.toggle('dark', next);
          return next;
        });
      });
    };

    if (origin && typeof origin.x === 'number' && typeof origin.y === 'number') {
      runInkThemeTransition(origin, toggle);
    } else {
      toggle();
    }
  }, []);

  const handleFocusSearch = () => {
    if (pathname !== '/') {
      navigateTo('/');
      setActiveNav('events');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setTimeout(() => {
      searchInputRef.current?.focus();
      setIsDropdownOpen(true);
    }, 200);
  };

  const handleScrollToEvents = () => {
    allEventsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectNav = (navId) => {
    setActiveNav(navId);
    if (navId === 'clubs') {
      navigateTo('/clubs');
      return;
    }

    if (pathname !== '/') {
      navigateTo('/');
      if (navId === 'community') {
        setSelectedCategory('Cultural');
      } else {
        setSelectedCategory('All');
      }
      setTimeout(() => handleScrollToEvents(), 200);
      return;
    }

    if (navId === 'events') {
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
        onToggleDarkMode={handleToggleDarkMode}
        onFocusSearch={handleFocusSearch}
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
      />

      {isClubsIndex ? (
        <ClubsPage
          events={EVENTS}
          onSelectClub={(clubId) => navigateTo(`/clubs/${clubId}`)}
          onOpenEventModal={(event) => setSelectedEvent(event)}
        />
      ) : activeClubId ? (
        <ClubDetailsPage
          club={activeClub}
          events={EVENTS}
          interestedIds={interestedIds}
          registeredIds={registeredIds}
          onToggleInterested={handleToggleInterested}
          onRegister={handleRegister}
          onOpenEventModal={(event) => setSelectedEvent(event)}
          onBackToClubs={() => navigateTo('/clubs')}
        />
      ) : (
        <>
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
                selectedStatus={selectedStatus}
                onSelectStatus={setSelectedStatus}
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

            {/* Past Events & Workshops Section */}
            <PastEventsSection
              events={pastEvents}
              onOpenModal={(event) => setSelectedEvent(event)}
            />

            {/* Bottom Section: Highlights from Campus */}
            <CampusHighlights />
          </main>
        </>
      )}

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
