import {
  type AnalyticsRecord,
  appendAnalyticsEvent,
  removeOldestAnalyticsEvent,
  type ServerAnalyticsEvent,
} from "../storage/analytics.ts";
import { parseClientAnalyticsEvent } from "./parseClientAnalyticsEvent.ts";

const MAX_EVENTS = 5_000;
const MAX_BATCH_SIZE = 10;

type AnalyticsInput = { authorEmail: string | null } & (
  | { source: "client"; body: unknown }
  | { source: "server"; event: ServerAnalyticsEvent }
);

export function recordAnalyticsEvent(input: AnalyticsInput): {
  error: "invalid-event" | null;
} {
  const now = Date.now();
  const events =
    input.source === "client"
      ? parseClientBatch(input.body, now)
      : [{ ...input.event, occurredAt: new Date(now).toISOString() }];
  if (events === null) return { error: "invalid-event" };

  const { authorEmail } = input;
  const author: AnalyticsRecord["author"] =
    authorEmail === null
      ? { kind: "anonymous" }
      : { kind: "user", email: authorEmail };
  for (const event of events) {
    const count = appendAnalyticsEvent({ ...event, author });
    if (count > MAX_EVENTS) removeOldestAnalyticsEvent();
  }

  return { error: null };
}

function parseClientBatch(body: unknown, now: number) {
  const items: unknown[] = Array.isArray(body) ? body : [body];
  if (items.length === 0 || items.length > MAX_BATCH_SIZE) return null;

  const events = items.map((item) => parseClientAnalyticsEvent(item, now));
  return events.every((event) => event !== null) ? events : null;
}
