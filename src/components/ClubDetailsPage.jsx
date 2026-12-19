import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Calendar,
  Check,
  ExternalLink,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { isEventExpired } from '../utils/eventStatus';
import EventCard from './EventCard';

export default function ClubDetailsPage({
  club,
  events,
  interestedIds,
  registeredIds,
  onToggleInterested,
  onRegister,
  onOpenEventModal,
  onBackToClubs,
}) {
  const [applied, setApplied] = useState(false);

  const { upcomingEvents, pastEvents } = useMemo(() => {
    const clubEvents = events.filter((e) => e.clubId === club?.id);
    const upcoming = clubEvents
      .filter((e) => !isEventExpired(e))
      .sort((a, b) => new Date(a.startAt) - new Date(b.startAt));
    const past = clubEvents
      .filter((e) => isEventExpired(e))
      .sort((a, b) => new Date(b.endAt) - new Date(a.endAt));
    return { upcomingEvents: upcoming, pastEvents: past };
  }, [events, club]);

  if (!club) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-sf-display text-2xl font-bold text-neutral-900 dark:text-white">
          Club not found
        </h1>
        <p className="font-sf-text mt-2 text-sm text-neutral-500 dark:text-neutral-400">
          The club you are looking for does not exist in this prototype.
        </p>
        <button
          type="button"
          onClick={onBackToClubs}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Clubs
        </button>
      </div>
    );
  }

  const isOpen = club.recruitmentStatus === 'Open';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back Button */}
      <button
        type="button"
        onClick={onBackToClubs}
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Clubs
      </button>

      {/* Club Header Banner */}
      <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
        <div className="relative h-56 w-full overflow-hidden bg-neutral-900 sm:h-72">
          <img
            src={club.coverImage}
            alt={club.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
            <span className="inline-block rounded-full border border-white/25 bg-black/55 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              {club.category}
            </span>
            <h1 className="font-sf-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {club.name}
            </h1>
            <p className="font-sf-text mt-1.5 max-w-2xl text-sm text-neutral-200 sm:text-base">
              {club.tagline}
            </p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
          {/* Left: Mission, Activities & Achievements */}
          <div className="space-y-8 lg:col-span-8">
            <div>
              <h2 className="font-sf-display text-xl font-bold text-neutral-900 dark:text-white">
                About &amp; Mission
              </h2>
              <p className="font-sf-text mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
                {club.mission}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/40">
                <h3 className="flex items-center gap-2 text-sm font-bold text-neutral-900 dark:text-white">
                  <Sparkles className="h-4 w-4 text-neutral-500" />
                  Key Activities
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-neutral-600 sm:text-sm dark:text-neutral-300">
                  {club.activities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5 dark:border-neutral-800 dark:bg-neutral-900/40">
                <h3 className="flex items-center gap-2 text-sm font-bold text-neutral-900 dark:text-white">
                  <Award className="h-4 w-4 text-neutral-500" />
                  Achievements
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-neutral-600 sm:text-sm dark:text-neutral-300">
                  {club.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Core Team */}
            <div>
              <h2 className="font-sf-display text-xl font-bold text-neutral-900 dark:text-white">
                Core Team
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {club.coreTeam.map((member) => (
                  <div
                    key={member.name}
                    className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
                      <Users className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-neutral-900 dark:text-white">
                        {member.name}
                      </p>
                      <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                        {member.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Recruitment & Social Links */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Recruitment
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                    isOpen
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                      : 'border border-neutral-300 bg-neutral-200 text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400'
                  }`}
                >
                  {club.recruitmentStatus}
                </span>
              </div>

              <p className="mt-3 text-sm font-semibold text-neutral-900 dark:text-white">
                {club.recruitmentDates}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                Sample recruitment info for prototype demonstration. Submit interest to connect
                with the club coordinators.
              </p>

              <button
                type="button"
                disabled={!isOpen || applied}
                onClick={() => setApplied(true)}
                className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  applied
                    ? 'border border-neutral-300 bg-white text-neutral-800 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200 cursor-default'
                    : !isOpen
                      ? 'border border-neutral-200 bg-neutral-200/70 text-neutral-500 dark:border-neutral-800 dark:bg-neutral-800 cursor-not-allowed'
                      : 'bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 cursor-pointer'
                }`}
              >
                {applied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Interest Submitted
                  </>
                ) : isOpen ? (
                  'Apply Now'
                ) : (
                  'Applications Closed'
                )}
              </button>
            </div>

            {/* Social Media Links */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Connect
              </h3>
              <div className="mt-3 flex flex-col gap-2">
                {Object.entries(club.socials).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-neutral-200 px-3.5 py-2.5 text-xs font-medium capitalize text-neutral-800 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-900"
                  >
                    <span>{platform}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-neutral-400" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 1: Upcoming Events */}
      <section className="mt-12">
        <div className="mb-6 flex items-baseline justify-between">
          <div>
            <h2 className="font-sf-display text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Upcoming Events
            </h2>
            <p className="font-sf-text mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              Active and upcoming events organized by {club.name}.
            </p>
          </div>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/70 px-6 py-10 text-center text-sm text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/30 dark:text-neutral-400">
            No upcoming events scheduled for this club yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {upcomingEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isInterested={interestedIds.has(event.id)}
                isRegistered={registeredIds.has(event.id)}
                onToggleInterested={onToggleInterested}
                onRegister={onRegister}
                onOpenModal={onOpenEventModal}
              />
            ))}
          </div>
        )}
      </section>

      {/* Section 2: Past Events & Workshops */}
      <section className="mt-14 border-t border-neutral-200 pt-10 dark:border-neutral-800">
        <div className="mb-6">
          <h2 className="font-sf-display text-2xl font-bold tracking-tight text-neutral-700 dark:text-neutral-300">
            Past Events &amp; Workshops
          </h2>
          <p className="font-sf-text mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Previously conducted activities organized by {club.name}.
          </p>
        </div>

        {pastEvents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/70 px-6 py-10 text-center text-sm text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/30 dark:text-neutral-400">
            No past events recorded for this club yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pastEvents.map((event) => (
              <article
                key={event.id}
                onClick={() => onOpenEventModal(event)}
                className="flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-neutral-300/80 bg-neutral-100/70 grayscale opacity-85 transition-opacity hover:opacity-100 dark:border-neutral-800 dark:bg-neutral-900/50"
              >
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

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="text-base font-semibold leading-snug text-neutral-700 dark:text-neutral-200">
                      {event.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {event.shortDescription}
                    </p>
                    <div className="mt-3 space-y-1 text-xs text-neutral-500 dark:text-neutral-400">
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
                      onOpenEventModal(event);
                    }}
                    className="mt-4 w-full rounded-xl border border-neutral-300 bg-neutral-200/70 px-3 py-2 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800/80 dark:text-neutral-400 dark:hover:bg-neutral-800 cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
