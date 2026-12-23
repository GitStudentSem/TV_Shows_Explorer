import type { Ticket } from "~/lib/api";
import { formatSessionTime } from "~/lib/dates";

export function formatUpcomingTicket(ticket: Ticket) {
  return {
    id: ticket.id,
    showName: ticket.show.name,
    hallName: ticket.hall.name,
    startsAt: ticket.session.startsAt,
    sessionTime: formatSessionTime(ticket.session.startsAt),
    seatLabel: `Место ${ticket.seat.label}`,
  };
}
