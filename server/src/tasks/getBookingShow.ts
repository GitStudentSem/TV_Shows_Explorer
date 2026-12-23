import { fetchShow } from "../api/tvmaze.ts";
import type { Ticket } from "../storage/tickets.ts";
import { getCached } from "./getCached.ts";
import { type TvmazeErrorCode, toErrorCode } from "./toErrorCode.ts";

type BookingShowResult =
  | { error: null; show: Ticket["show"] }
  | { error: TvmazeErrorCode };

export async function getBookingShow(
  showId: number,
): Promise<BookingShowResult> {
  try {
    const { id, name } = await getCached(`show:${showId}`, () =>
      fetchShow(showId),
    );
    return { error: null, show: { id, name } };
  } catch (error) {
    return { error: toErrorCode(error) };
  }
}
