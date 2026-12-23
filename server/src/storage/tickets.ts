export interface Ticket {
  id: string;
  show: { id: number; name: string };
  hall: { id: string; name: string };
  session: { id: string; startsAt: string };
  seat: { id: string; label: string };
}

const tickets = new Map<string, Map<string, Ticket>>();

export function findTicket(
  email: string,
  requestId: string,
): Ticket | undefined {
  return tickets.get(email)?.get(requestId);
}

export function saveTicket(email: string, requestId: string, ticket: Ticket) {
  let userTickets = tickets.get(email);
  if (!userTickets) {
    userTickets = new Map();
    tickets.set(email, userTickets);
  }
  userTickets.set(requestId, ticket);
}

export function listTickets(email: string): Ticket[] {
  return Array.from(tickets.get(email)?.values() ?? []);
}
