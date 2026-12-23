import { randomUUID } from "node:crypto";
import { BOOKING_FLAG, readFeatureFlag } from "../../storage/featureFlags.ts";
import { findTicket, saveTicket, type Ticket } from "../../storage/tickets.ts";
import { getBookingSchedule } from "../getBookingSchedule.ts";
import { getBookingShow } from "../getBookingShow.ts";
import type { TvmazeErrorCode } from "../toErrorCode.ts";
import {
  parseTicketRequest,
  type TicketRequest,
} from "./parseTicketRequest.ts";

type TicketSuccess = { error: null; ticket: Ticket; created: boolean };
type CreateTicketResult =
  | TicketSuccess
  | { error: "bad-request" | "forbidden" | TvmazeErrorCode };
type BookingSelection = Pick<Ticket, "hall" | "session" | "seat">;

export async function createTicket(
  email: string,
  body: unknown,
): Promise<CreateTicketResult> {
  if (!readFeatureFlag(BOOKING_FLAG)) return { error: "forbidden" };
  const request = parseTicketRequest(body);
  if (!request) return { error: "bad-request" };

  const initial = checkSelection(email, request);
  if (!("selection" in initial)) return initial;

  const result = await getBookingShow(request.showId);

  // The final check and write run together, even when requests overlap.
  if (!readFeatureFlag(BOOKING_FLAG)) return { error: "forbidden" };
  const current = checkSelection(email, request);
  if (!("selection" in current)) return current;
  if (result.error) return result;

  const ticket = { id: randomUUID(), show: result.show, ...current.selection };
  saveTicket(email, request.requestId, ticket);
  return { error: null, ticket, created: true };
}

function checkSelection(
  email: string,
  request: TicketRequest,
): TicketSuccess | { error: "bad-request" } | { selection: BookingSelection } {
  const existing = findTicket(email, request.requestId);
  if (existing) {
    const matches =
      existing.show.id === request.showId &&
      existing.hall.id === request.hallId &&
      existing.session.id === request.sessionId &&
      existing.seat.id === request.seatId;
    return matches
      ? { error: null, ticket: existing, created: false }
      : { error: "bad-request" };
  }

  const hall = getBookingSchedule(Date.now()).find(
    ({ id }) => id === request.hallId,
  );
  const session = hall?.sessions.find(({ id }) => id === request.sessionId);
  const seat = hall?.seats.find(({ id }) => id === request.seatId);
  if (!hall || !session || !seat?.available) return { error: "bad-request" };

  return {
    selection: {
      hall: { id: hall.id, name: hall.name },
      session,
      seat: { id: seat.id, label: seat.label },
    },
  };
}
