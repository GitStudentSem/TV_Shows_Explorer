import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";

export function recordFavoriteClick(
  showId: number,
  isFavorite: boolean,
  isAuthorized: boolean,
): void {
  recordAnalyticsEvent({
    type: "favorite_clicked",
    payload: {
      showId,
      action: isFavorite ? "remove" : "add",
      requiresLogin: !isAuthorized,
    },
  });
}
