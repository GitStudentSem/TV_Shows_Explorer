import type { ShowCardProps } from "@/App/Screens/components/ShowSlots/ShowCard/types/ShowCardProps";
import type { Show } from "@/lib/api";
import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";

export function recordShowOpen(
  show: Show,
  channel: ShowCardProps["channel"],
): void {
  recordAnalyticsEvent({
    type: "show_opened",
    payload: { showId: show.id, showName: show.name, channel },
  });
}
