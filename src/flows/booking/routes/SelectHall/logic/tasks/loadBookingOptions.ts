import {
  type ApiErrorCode,
  type BookingOptions,
  fetchBookingOptions,
  toApiErrorCode,
} from "~/lib/api";
import { userStore } from "~/stores/UserStore";
import { endSession } from "~/tasks/endSession";

type LoadBookingOptionsResult =
  | { error: null; options: BookingOptions }
  | { error: ApiErrorCode };

export async function loadBookingOptions(
  showId: number,
): Promise<LoadBookingOptionsResult> {
  const revision = userStore.revision;
  try {
    return { error: null, options: await fetchBookingOptions(showId) };
  } catch (error) {
    const code = toApiErrorCode(error);
    if (code === "unauthorized" && revision === userStore.revision)
      endSession();
    return { error: code };
  }
}
