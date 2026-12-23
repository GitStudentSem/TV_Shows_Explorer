import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";

export function recordGenreChange(genre: string | null): void {
  recordAnalyticsEvent({ type: "genre_changed", payload: { genre } });
}
