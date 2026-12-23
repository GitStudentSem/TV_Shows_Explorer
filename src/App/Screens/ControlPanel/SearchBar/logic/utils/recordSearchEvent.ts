import { getSearchLengthRange } from "@/lib/api";
import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";

export type SearchTrigger = "debounce" | "submit";

export function recordSearchInputChange(length: number): void {
  recordAnalyticsEvent({
    type: "search_input_changed",
    payload: { lengthRange: getSearchLengthRange(length) },
  });
}

export function recordSearchClear(): void {
  recordAnalyticsEvent({ type: "search_cleared", payload: {} });
}

export function recordSearchStart(
  length: number,
  trigger: SearchTrigger,
): void {
  recordAnalyticsEvent({
    type: "search_started",
    payload: { trigger, lengthRange: getSearchLengthRange(length) },
  });
}
