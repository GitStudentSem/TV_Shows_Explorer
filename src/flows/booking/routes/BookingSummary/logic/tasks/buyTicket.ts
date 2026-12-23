import { runInAction } from "mobx";
import { bookingStore } from "~/flows/booking/stores/BookingStore";
import { handleBookingError } from "~/flows/booking/tasks/handleBookingError";
import { type ApiErrorCode, postTicket } from "~/lib/api";
import { createRequestId } from "~/lib/request-id";

export async function buyTicket(
  isCurrent: () => boolean,
  isFlowCurrent: () => boolean,
): Promise<{ error: ApiErrorCode | null } | null> {
  const { options, hall, session, seat, selection, pendingRequestId } =
    bookingStore;
  if (
    !isCurrent() ||
    pendingRequestId ||
    !options ||
    !hall ||
    !session ||
    !seat
  ) {
    return null;
  }

  const requestId = selection.requestId ?? createRequestId();
  runInAction(() => {
    bookingStore.setSelection({ ...selection, requestId });
    bookingStore.setPendingRequestId(requestId);
  });
  const isCurrentPurchase = () =>
    isCurrent() && bookingStore.selection.requestId === requestId;

  try {
    await postTicket(
      {
        requestId,
        showId: options.show.id,
        hallId: hall.id,
        sessionId: session.id,
        seatId: seat.id,
      },
      isCurrentPurchase,
    );
    if (!isCurrentPurchase()) return null;

    return { error: null };
  } catch (error) {
    return isCurrentPurchase() ? { error: handleBookingError(error) } : null;
  } finally {
    if (isFlowCurrent() && bookingStore.pendingRequestId === requestId) {
      bookingStore.setPendingRequestId(null);
    }
  }
}
