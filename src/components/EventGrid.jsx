import EventCard from './EventCard';
import EmptyState from './EmptyState';

function EventCardSkeleton() {
  return (
    <div className="aspect-[9/16] w-full animate-pulse overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 p-4 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="h-6 w-16 rounded-full bg-neutral-200 dark:bg-neutral-800" />
          <div className="h-6 w-12 rounded-full bg-neutral-200 dark:bg-neutral-800" />
        </div>
        <div className="space-y-2.5">
          <div className="h-5 w-3/4 rounded-md bg-neutral-200 dark:bg-neutral-800" />
          <div className="h-3.5 w-1/2 rounded-md bg-neutral-200 dark:bg-neutral-800" />
          <div className="h-3.5 w-2/3 rounded-md bg-neutral-200 dark:bg-neutral-800" />
        </div>
      </div>
    </div>
  );
}

export default function EventGrid({
  events,
  isLoading,
  interestedIds,
  registeredIds,
  onToggleInterested,
  onRegister,
  onOpenModal,
  onClearFilters,
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <EventCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return <EmptyState onClearFilters={onClearFilters} />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          isInterested={interestedIds.has(event.id)}
          isRegistered={registeredIds.has(event.id)}
          onToggleInterested={onToggleInterested}
          onRegister={onRegister}
          onOpenModal={onOpenModal}
        />
      ))}
    </div>
  );
}
