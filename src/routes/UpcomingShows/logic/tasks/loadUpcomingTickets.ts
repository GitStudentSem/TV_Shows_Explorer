import { fetchUpcomingTickets, isAbortError, toApiErrorCode } from "~/lib/api";
import { endSession } from "~/tasks/endSession";

export async function loadUpcomingTickets(isCurrent: () => boolean) {
  try {
    const tickets = await fetchUpcomingTickets(isCurrent);
    if (!isCurrent()) return null;
    return { error: null, tickets } as const;
  } catch (error) {
    if (!isCurrent() || isAbortError(error)) return null;
    const code = toApiErrorCode(error);
    if (code === "unauthorized") endSession();
    return { error: code } as const;
  }
}
