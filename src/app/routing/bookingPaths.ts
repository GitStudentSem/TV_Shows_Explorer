import { parsePath } from "react-router";

export const BOOKING_STEPS = ["hall", "session", "seat", "summary"] as const;

export type BookingStep = (typeof BOOKING_STEPS)[number];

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

// The hash changes before HashRouter commits a pending navigation.
export function isBookingLocation(showId: number, step?: BookingStep): boolean {
  const { pathname } = parsePath(window.location.hash.slice(1));
  const route = parseBookingPath(pathname ?? "");
  return (
    route?.showId === showId && (step === undefined || route.step === step)
  );
}
