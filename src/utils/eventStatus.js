/**
 * Determines event status based on startAt and endAt ISO timestamps.
 * - 'upcoming': current time is before startAt
 * - 'ongoing': current time is between startAt and endAt (inclusive)
 * - 'expired': current time is after endAt
 */
export function getEventStatus(event, now = new Date()) {
  const currentMs = now.getTime();
  const startMs = new Date(event.startAt).getTime();
  const endMs = new Date(event.endAt).getTime();

  if (Number.isNaN(endMs)) return 'upcoming';
  if (currentMs > endMs) return 'expired';
  if (!Number.isNaN(startMs) && currentMs >= startMs) return 'ongoing';
  return 'upcoming';
}

export function isEventExpired(event, now = new Date()) {
  return getEventStatus(event, now) === 'expired';
}
