import {
  type AnalyticsRecord,
  appendAnalyticsEvent,
  removeOldestAnalyticsEvent,
  type ServerAnalyticsEvent,
} from "../storage/analytics.ts";
import { parseClientAnalyticsEvent } from "./parseClientAnalyticsEvent.ts";

const MAX_EVENTS = 5_000;

type AnalyticsInput = { authorEmail: string | null } & (
  | { source: "client"; body: unknown }
  | { source: "server"; event: ServerAnalyticsEvent }
);

export function recordAnalyticsEvent(input: AnalyticsInput): {
  error: "invalid-event" | null;
} {
  const now = Date.now();
  const event =
    input.source === "client"
      ? parseClientAnalyticsEvent(input.body, now)
      : { ...input.event, occurredAt: new Date(now).toISOString() };
  if (event === null) return { error: "invalid-event" };

  const { authorEmail } = input;
  const author: AnalyticsRecord["author"] =
    authorEmail === null
      ? { kind: "anonymous" }
      : { kind: "user", email: authorEmail };
  const count = appendAnalyticsEvent({ ...event, author });
  if (count > MAX_EVENTS) removeOldestAnalyticsEvent();

  return { error: null };
}
