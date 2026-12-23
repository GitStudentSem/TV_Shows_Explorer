import { bookingStore } from "~/flows/booking/stores/BookingStore";

export function selectHall(hallId: string): boolean {
  if (!bookingStore.halls.some(({ id }) => id === hallId)) return false;

  if (bookingStore.selection.hallId !== hallId) {
    bookingStore.setSelection({
      hallId,
      sessionId: null,
      seatId: null,
      requestId: null,
    });
  }
  return true;
}
