import type { AnalyticsEvent } from "@/lib/api";
import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";

export type PageViewChannel = Extract<
  AnalyticsEvent,
  { type: "page_viewed" }
>["payload"]["channel"];

export function recordPageView(
  channel: PageViewChannel,
  occurredAt: number,
): void {
  recordAnalyticsEvent(
    { type: "page_viewed", payload: { channel } },
    occurredAt,
  );
}
