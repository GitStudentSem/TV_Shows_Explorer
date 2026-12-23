import {
  getPageVisibility,
  subscribeToPageVisibility,
} from "@/lib/page-visibility";
import { getToken } from "../core/token";
import {
  type AnalyticsEvent,
  postAnalyticsEvents,
  type TimedAnalyticsEvent,
} from "./analytics";

const MAX_BATCH_SIZE = 10;
const MAX_WAIT_MS = 10_000;

let pending: {
  token: string | null;
  events: TimedAnalyticsEvent[];
  timer: ReturnType<typeof setTimeout>;
  unsubscribe: () => void;
} | null = null;

export function flushAnalyticsEvents(): void {
  if (!pending) return;

  const { token, events, timer, unsubscribe } = pending;
  pending = null;
  clearTimeout(timer);
  unsubscribe();
  void postAnalyticsEvents(events, token).catch(() => {
    // Analytics delivery is best effort.
  });
}

function flushOnPageHide(): void {
  if (getPageVisibility() === "hidden") flushAnalyticsEvents();
}

export function enqueueAnalyticsEvent(
  event: AnalyticsEvent,
  occurredAt: number,
  author: "guest" | "session",
): void {
  const token = author === "guest" ? null : getToken();
  if (pending && pending.token !== token) flushAnalyticsEvents();

  pending ??= {
    token,
    events: [],
    timer: setTimeout(flushAnalyticsEvents, MAX_WAIT_MS),
    unsubscribe: subscribeToPageVisibility(flushOnPageHide),
  };
  pending.events.push({
    ...event,
    occurredAt: new Date(occurredAt).toISOString(),
  });
  if (pending.events.length >= MAX_BATCH_SIZE) flushAnalyticsEvents();
}
