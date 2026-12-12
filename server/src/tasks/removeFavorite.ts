import { deleteFavorite, findFavorite } from "../storage/favorite.ts";
import { recordAnalyticsEvent } from "./recordAnalyticsEvent.ts";

/** Убрать шоу из избранного пользователя. Если его там нет, это не ошибка: результат тот же. */
export function removeFavorite(email: string, id: number) {
  const existing = findFavorite(email, id);
  if (!existing) return;

  deleteFavorite(email, id);
  const { show } = existing;
  recordAnalyticsEvent({
    source: "server",
    authorEmail: email,
    event: {
      type: "favorite_removed",
      payload: { showId: show.id, showName: show.name },
    },
  });
}
