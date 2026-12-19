import { useEffect } from 'react';
import { X, Calendar, Clock, MapPin, Users, Heart, Check } from 'lucide-react';
import { getEventStatus } from '../utils/eventStatus';

export default function EventDetailsModal({
  event,
  isInterested,
  isRegistered,
  onClose,
  onToggleInterested,
  onRegister,
}) {
  useEffect(() => {
    if (!event) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [event, onClose]);

  if (!event) return null;

  const status = getEventStatus(event);
  const isExpired = status === 'expired';

  const displayedInterestedCount =
    event.interestedCount + (isInterested ? 1 : 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-event-title"
    >
      <div
        className="animate-modal relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl md:flex-row dark:border-neutral-800 dark:bg-neutral-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/90 text-neutral-700 backdrop-blur-sm transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900/90 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Large Event Poster */}
        <div
          className={`relative h-64 w-full shrink-0 bg-neutral-100 md:h-auto md:w-5/12 dark:bg-neutral-900 ${
            isExpired ? 'grayscale' : ''
          }`}
        >
          <img
            src={event.poster}
            alt={event.title}
            className="h-full w-full object-cover"
          />
          {isExpired && (
            <span className="absolute left-4 top-4 rounded-full bg-neutral-950/90 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-neutral-200">
              EXPIRED
            </span>
          )}
        </div>

        {/* Right: Event Details */}
        <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6 sm:p-8">
          <div>
            <span className="inline-block rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
              {event.category}
            </span>

            <h2
              id="modal-event-title"
              className="mt-3 pr-8 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white"
            >
              {event.title}
            </h2>

            {event.tagline && (
              <p className="mt-1 text-sm font-medium text-neutral-500 dark:text-neutral-400">
                {event.tagline}
              </p>
            )}

            <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              {event.fullDescription}
            </p>

            {/* Info Grid */}
            <div className="mt-6 space-y-3 border-y border-neutral-100 py-4 text-sm text-neutral-700 dark:border-neutral-800/80 dark:text-neutral-300">
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 shrink-0 text-neutral-400" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-neutral-400" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-neutral-400" />
                <span>{event.venue}</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 shrink-0 text-neutral-400" />
                <span>Organized by {event.organizer}</span>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
              <span>{isExpired ? 'Historical interest' : 'Campus interest'}</span>
              <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                {displayedInterestedCount} students interested
              </span>
            </div>

            {isExpired ? (
              <div className="rounded-xl border border-neutral-200 bg-neutral-100 px-4 py-3 text-center text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                This event has ended. Registration is closed.
              </div>
            ) : (
              <>
                {isRegistered && (
                  <div className="mb-3 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs font-medium text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
                    You&apos;re registered! See you at the event.
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleInterested(event.id)}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                      isInterested
                        ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
                        : 'border-neutral-200 bg-white text-neutral-800 hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200 dark:hover:border-neutral-700 dark:hover:bg-neutral-900'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isInterested ? 'fill-current' : ''}`} />
                    {isInterested ? 'Interested' : 'Mark Interested'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onRegister(event)}
                    disabled={isRegistered}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                      isRegistered
                        ? 'border border-neutral-200 bg-neutral-100 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 cursor-default'
                        : 'bg-neutral-900 text-white hover:bg-neutral-800 active:scale-[0.98] dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200'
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
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
