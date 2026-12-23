import { bookingStore } from "~/flows/booking/stores/BookingStore";

export function clearBookingDraft() {
  bookingStore.clear();
}
