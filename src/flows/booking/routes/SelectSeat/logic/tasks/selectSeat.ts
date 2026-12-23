import { bookingStore } from "~/flows/booking/stores/BookingStore";

export function selectSeat(seatId: string): boolean {
  const { hall, session, selection } = bookingStore;
  if (
    !session ||
    !hall?.seats.some(({ id, available }) => id === seatId && available)
  ) {
    return false;
  }

  if (selection.seatId !== seatId) {
    bookingStore.setSelection({ ...selection, seatId, requestId: null });
  }
  return true;
}
