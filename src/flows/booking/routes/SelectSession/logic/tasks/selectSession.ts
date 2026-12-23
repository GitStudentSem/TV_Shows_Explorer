import { bookingStore } from "~/flows/booking/stores/BookingStore";

export function selectSession(sessionId: string): boolean {
  const { hall, selection } = bookingStore;
  if (!hall?.sessions.some(({ id }) => id === sessionId)) return false;

  if (selection.sessionId !== sessionId) {
    bookingStore.setSelection({
      ...selection,
      sessionId,
      seatId: null,
      requestId: null,
    });
  }
  return true;
}
