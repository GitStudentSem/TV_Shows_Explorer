import { toApiErrorCode } from "~/lib/api";
import { endSession } from "~/tasks/endSession";

export function handleBookingError(error: unknown) {
  const code = toApiErrorCode(error);
  if (code === "unauthorized") endSession();
  return code;
}
