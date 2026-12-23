import { runInAction } from "mobx";
import { bookingStore } from "~/flows/booking/stores/BookingStore";
import { type ApiErrorCode, fetchBookingOptions } from "~/lib/api";
import { handleBookingError } from "./handleBookingError";

export async function loadBookingOptions(
  showId: number,
  isCurrent: () => boolean,
): Promise<{ error: ApiErrorCode | null } | null> {
  try {
    const options = await fetchBookingOptions(showId, isCurrent);
    if (!isCurrent()) return null;

    runInAction(() => {
      bookingStore.setOptions(options);
      reconcileSelection();
    });
    return { error: null };
  } catch (error) {
    return isCurrent() ? { error: handleBookingError(error) } : null;
  }
}

function reconcileSelection() {
  const { hall, session, seat, selection } = bookingStore;
  const hallId = hall?.id ?? null;
  const sessionId = session?.id ?? null;
  const seatId = session ? (seat?.id ?? null) : null;
  if (
    hallId !== selection.hallId ||
    sessionId !== selection.sessionId ||
    seatId !== selection.seatId
  ) {
    bookingStore.setSelection({ hallId, sessionId, seatId, requestId: null });
  }
}
