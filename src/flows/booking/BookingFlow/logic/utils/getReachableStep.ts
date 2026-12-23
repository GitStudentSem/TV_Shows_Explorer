import { BOOKING_STEPS, type BookingStep } from "~/app/routing/bookingPaths";
import { bookingStore } from "~/flows/booking/stores/BookingStore";

export function getReachableStep(step: BookingStep): BookingStep {
  const { hall, session, seat } = bookingStore;
  const firstIncomplete = !hall ? 0 : !session ? 1 : !seat ? 2 : 3;
  return BOOKING_STEPS[Math.min(BOOKING_STEPS.indexOf(step), firstIncomplete)];
}
