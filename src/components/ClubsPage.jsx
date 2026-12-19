import { useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  ArrowRight,
  Calendar,
  Sparkles,
  Users,
} from 'lucide-react';
import { CLUB_CATEGORIES, CLUBS } from '../data/clubs';
import { isEventExpired } from '../utils/eventStatus';

export default function ClubsPage({ events, onSelectClub, onOpenEventModal }) {
  const [selectedCategory, setSelectedCategory] = useState('All Clubs');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyOpenRecruitment, setOnlyOpenRecruitment] = useState(false);

  const discoveryRef = useRef(null);

  const upcomingEventsByClub = useMemo(() => {
    const map = new Map();
    events.forEach((event) => {
      if (!isEventExpired(event)) {
        map.set(event.clubId, (map.get(event.clubId) || 0) + 1);
      }
    });
    return map;
  }, [events]);

  const upcomingClubEvents = useMemo(
    () =>
      events
        .filter((e) => !isEventExpired(e))
        .sort((a, b) => new Date(a.startAt) - new Date(b.startAt)),
    [events]
  );

  const filteredClubs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CLUBS.filter((club) => {
      if (
        selectedCategory !== 'All Clubs' &&
        club.category !== selectedCategory
      ) {
        return false;
      }
      if (onlyOpenRecruitment && club.recruitmentStatus !== 'Open') {
        return false;
      }
      if (!q) return true;
      return (
        club.name.toLowerCase().includes(q) ||
        club.category.toLowerCase().includes(q) ||
        club.tagline.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery, onlyOpenRecruitment]);

  const scrollToDiscovery = () => {
    discoveryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[68vh] min-h-[440px] max-h-[680px] w-full overflow-hidden bg-neutral-950">
        <img
          src="/hero/slide-2.png"
          alt="MIT Campus"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/55" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-sf-display text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl">
              Find Your Club, Fuel Your Passion.
            </h1>
            <p className="font-sf-text mt-4 text-sm leading-relaxed text-neutral-200 sm:text-base">
              From engineering builders and autonomous flight teams to cultural collectives and
              social impact chapters — explore student-led communities across MIT.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={scrollToDiscovery}
                className="font-sf-text inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200 cursor-pointer"
              >
                Explore Clubs
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Club Recruitment Banner */}
        <section
          aria-label="Club Recruitment"
          className="mb-10 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-900 p-6 text-white sm:p-8 dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                <Sparkles className="h-3.5 w-3.5" />
                Sample Recruitment Window
              </span>
              <h2 className="font-sf-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Club Recruitment is LIVE!
              </h2>
              <p className="font-sf-text mt-1.5 max-w-xl text-sm text-neutral-300">
                Explore open student club intakes, meet core teams, and submit your interest
                (sample dates shown for prototype demonstration).
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setOnlyOpenRecruitment((prev) => !prev);
                scrollToDiscovery();
              }}
              className="font-sf-text inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200 cursor-pointer"
            >
              {onlyOpenRecruitment ? 'Show All Clubs' : 'Explore Open Recruitment'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Club Discovery */}
        <section id="club-discovery" ref={discoveryRef} className="scroll-mt-20">
          <div className="flex flex-col gap-4 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-sf-display text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
                Discover Campus Clubs
              </h2>
              <p className="font-sf-text mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                {filteredClubs.length} {filteredClubs.length === 1 ? 'club' : 'clubs'} available
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search clubs by name or category..."
                aria-label="Search clubs"
                className="w-full rounded-full border border-neutral-200 bg-white py-2.5 pl-10 pr-9 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-200"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear club search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div
            className="mb-8 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter clubs by category"
          >
            {CLUB_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all sm:text-sm cursor-pointer ${
                    isActive
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                      : 'border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:bg-neutral-900 dark:hover:text-neutral-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Club Cards Grid */}
          {filteredClubs.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-neutral-300 bg-neutral-50/70 px-6 py-14 text-center dark:border-neutral-800 dark:bg-neutral-900/30">
              <p className="text-base font-semibold text-neutral-900 dark:text-white">
                No matching clubs found
              </p>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                Try clearing your search or category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Clubs');
                  setSearchQuery('');
                  setOnlyOpenRecruitment(false);
                }}
                className="mt-4 rounded-full bg-neutral-900 px-5 py-2 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredClubs.map((club) => {
                const upcomingCount = upcomingEventsByClub.get(club.id) || 0;
                const isOpen = club.recruitmentStatus === 'Open';

                return (
                  <article
                    key={club.id}
                    onClick={() => onSelectClub(club.id)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-700"
                  >
                    {/* Cover Image */}
                    <div className="relative h-44 w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                      <img
                        src={club.coverImage}
                        alt={club.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent p-3.5">
                        <span className="rounded-full border border-white/25 bg-black/55 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                          {club.category}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                            isOpen
                              ? 'bg-white text-neutral-950'
                              : 'bg-neutral-800/90 text-neutral-300'
                          }`}
                        >
                          {isOpen ? 'Recruiting' : 'Closed'}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-sf-display text-lg font-bold leading-snug text-neutral-900 dark:text-white">
                          {club.name}
                        </h3>
                        <p className="font-sf-text mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                          {club.tagline}
                        </p>
                      </div>

                      <div className="mt-4 space-y-2 border-t border-neutral-100 pt-3.5 text-xs dark:border-neutral-800/80">
                        <p className="text-neutral-500 dark:text-neutral-400">
                          {club.recruitmentDates}
                        </p>

                        <div className="flex items-center justify-between pt-1">
                          <span className="inline-flex items-center gap-1.5 font-medium text-neutral-800 dark:text-neutral-200">
                            <Calendar className="h-3.5 w-3.5 text-neutral-400" />
                            {upcomingCount} upcoming {upcomingCount === 1 ? 'event' : 'events'}
                          </span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 transition-colors group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white dark:border-neutral-800 dark:text-neutral-300 dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-neutral-900">
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Upcoming Club Events (Horizontal Cards) */}
        <section className="mt-16 border-t border-neutral-200 pt-12 dark:border-neutral-800">
          <div className="mb-6">
            <h2 className="font-sf-display text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
              Upcoming Club Events
            </h2>
            <p className="font-sf-text mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              Active and upcoming events hosted by campus clubs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {upcomingClubEvents.map((event) => (
              <article
                key={event.id}
                onClick={() => onOpenEventModal(event)}
                className="group flex cursor-pointer items-center gap-4 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-3.5 transition-all hover:border-neutral-300 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-700"
              >
                <img
                  src={event.poster}
                  alt={event.title}
                  loading="lazy"
                  className="h-24 w-20 shrink-0 rounded-xl border border-neutral-200 object-cover dark:border-neutral-800"
                />

                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 truncate text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    <Users className="h-3.5 w-3.5 shrink-0" />
                    {event.organizer}
                  </p>
                  <h3 className="mt-1 truncate text-base font-bold text-neutral-900 dark:text-white">
                    {event.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                    {event.date}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenEventModal(event);
                  }}
                  className="shrink-0 rounded-full border border-neutral-200 px-3.5 py-1.5 text-xs font-semibold text-neutral-800 transition-colors group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white dark:border-neutral-800 dark:text-neutral-200 dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-neutral-900 cursor-pointer"
                >
                  View Details
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
