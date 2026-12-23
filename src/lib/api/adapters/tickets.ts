import { request } from "../core/client";
import type { Show } from "./shows";

export interface BookingSession {
  id: string;
  startsAt: string;
}

export interface BookingSeat {
  id: string;
  label: string;
}

export interface BookingHall {
  id: string;
  name: string;
  sessions: BookingSession[];
  seats: (BookingSeat & { available: boolean })[];
}

export interface BookingOptions {
  show: Pick<Show, "id" | "name">;
  halls: BookingHall[];
}

export interface TicketRequest {
  requestId: string;
  showId: number;
  hallId: string;
  sessionId: string;
  seatId: string;
}

export interface Ticket {
  id: string;
  show: BookingOptions["show"];
  hall: Pick<BookingHall, "id" | "name">;
  session: BookingSession;
  seat: BookingSeat;
}

export function fetchBookingOptions(
  showId: number,
  isCurrent: () => boolean = () => true,
): Promise<BookingOptions> {
  return request<BookingOptions>(
    `/api/shows/${showId}/booking-options`,
    {},
    {
      isCurrent,
    },
  );
}

export function postTicket(
  ticket: TicketRequest,
  isCurrent: () => boolean = () => true,
): Promise<Ticket> {
  return request<Ticket>(
    "/api/tickets",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ticket),
    },
    { isCurrent },
  );
}

export async function fetchUpcomingTickets(
  isCurrent: () => boolean,
): Promise<Ticket[]> {
  // Start a fresh read even while an earlier session's request is pending.
  const { tickets } = await request<{ tickets: Ticket[] }>(
    "/api/tickets",
    { cache: "no-store" },
    { isCurrent },
  );
  return tickets;
}
