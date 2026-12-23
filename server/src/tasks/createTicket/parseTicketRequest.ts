export interface TicketRequest {
  requestId: string;
  showId: number;
  hallId: string;
  sessionId: string;
  seatId: string;
}

const UUID_PATTERN = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export function parseTicketRequest(body: unknown): TicketRequest | null {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return null;
  }

  const fields = body as Record<string, unknown>;
  const { requestId, showId, hallId, sessionId, seatId } = fields;
  if (
    "email" in fields ||
    "userId" in fields ||
    typeof requestId !== "string" ||
    !UUID_PATTERN.test(requestId) ||
    typeof showId !== "number" ||
    !Number.isSafeInteger(showId) ||
    showId <= 0 ||
    typeof hallId !== "string" ||
    typeof sessionId !== "string" ||
    typeof seatId !== "string"
  ) {
    return null;
  }

  return {
    requestId: requestId.toLowerCase(),
    showId,
    hallId,
    sessionId,
    seatId,
  };
}
