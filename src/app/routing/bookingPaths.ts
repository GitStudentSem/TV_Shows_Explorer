const BOOKING_STEPS = ["hall", "session", "seat", "summary"] as const;

type BookingStep = (typeof BOOKING_STEPS)[number];

export interface BookingRoute {
  showId: number;
  step: BookingStep;
}

export function buildBookingPath(showId: number, step: BookingStep): string {
  return `/booking/${showId}/${step}`;
}

export function parseBookingPath(path: string): BookingRoute | null {
  const match = /^\/booking\/(\d+)\/([^/]+)$/.exec(path);
  if (!match) return null;

  const showId = Number(match[1]);
  const step = BOOKING_STEPS.find((step) => step === match[2]);
  if (!Number.isSafeInteger(showId) || showId <= 0 || !step) return null;

  return { showId, step };
}
