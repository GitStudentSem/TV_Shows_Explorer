import { type AnalyticsEvent, enqueueAnalyticsEvent } from "@/lib/api";
import { userStore } from "@/stores/UserStore";

export function recordAnalyticsEvent(
  event: AnalyticsEvent,
  occurredAt = Date.now(),
): void {
  const author = userStore.status === "guest" ? "guest" : "session";
  enqueueAnalyticsEvent(event, occurredAt, author);
}
