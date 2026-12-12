import { readAnalyticsEvents } from "../storage/analytics.ts";

export function getAnalyticsHistory() {
  return readAnalyticsEvents().sort(
    (a, b) => a.occurredAt.localeCompare(b.occurredAt) || a.id - b.id,
  );
}
