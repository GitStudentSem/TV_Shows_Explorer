import { listTickets } from "../storage/tickets.ts";

export function listUpcomingTickets(email: string) {
  const now = Date.now();
  const tickets = listTickets(email)
    .filter(({ session }) => Date.parse(session.startsAt) > now)
    .sort(
      (a, b) =>
        a.session.startsAt.localeCompare(b.session.startsAt) ||
        a.id.localeCompare(b.id),
    );
  return { tickets };
}
