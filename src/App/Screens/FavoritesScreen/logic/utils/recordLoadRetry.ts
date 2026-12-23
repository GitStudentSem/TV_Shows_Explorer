import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";

export function recordLoadRetry(): void {
  recordAnalyticsEvent({
    type: "load_retried",
    payload: { channel: "favorites" },
  });
}
