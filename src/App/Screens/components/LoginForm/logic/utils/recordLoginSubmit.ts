import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";

export function recordLoginSubmit(): void {
  recordAnalyticsEvent({ type: "login_submitted", payload: {} });
}
