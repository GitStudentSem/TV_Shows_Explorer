import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";

export function recordPageChange(from: number, to: number): void {
  recordAnalyticsEvent({
    type: "page_changed",
    payload: { channel: "favorites", from, to },
  });
}
