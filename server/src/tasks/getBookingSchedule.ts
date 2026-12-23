import { bookingHalls } from "../storage/bookingHalls.ts";

const BOOKING_DAYS = 7;
const DAY_MS = 24 * 60 * 60 * 1000;

export function getBookingSchedule(now: number) {
  const today = new Date(now);
  const midnight = today.setUTCHours(0, 0, 0, 0);
  const dates = Array.from({ length: BOOKING_DAYS }, (_, day) =>
    new Date(midnight + day * DAY_MS).toISOString().slice(0, 10),
  );

  return bookingHalls.map(({ id, name, slots, seats }) => ({
    id,
    name,
    sessions: dates.flatMap((date) =>
      slots
        .map((slot) => ({
          id: `${id}-${date}-${slot}`,
          startsAt: `${date}T${slot}:00.000Z`,
        }))
        .filter(({ startsAt }) => Date.parse(startsAt) > now),
    ),
    seats,
  }));
}
