import { fetchShow, type Show } from "../api/tvmaze.ts";
import { findFavorite, saveFavorite } from "../storage/favorite.ts";
import { getCached } from "./getCached.ts";
import { recordAnalyticsEvent } from "./recordAnalyticsEvent.ts";
import { type TvmazeErrorCode, toErrorCode } from "./toErrorCode.ts";

export type AddFavoriteResult =
  | { error: null; show: Show }
  | { error: TvmazeErrorCode };

/**
 * Добавить шоу в избранное пользователя по id. Данные шоу сервер берёт у TVmaze сам
 * (через кеш), клиенту достаточно прислать id. Повторное добавление ничего
 * не меняет.
 */
export async function addFavorite(
  email: string,
  id: number,
): Promise<AddFavoriteResult> {
  const existing = findFavorite(email, id);
  if (existing) return { error: null, show: existing.show };

  try {
    const show = await getCached(`show:${id}`, () => fetchShow(id));
    const concurrent = findFavorite(email, id);
    if (concurrent) return { error: null, show: concurrent.show };

    saveFavorite(email, show, Date.now());
    recordAnalyticsEvent({
      source: "server",
      authorEmail: email,
      event: {
        type: "favorite_added",
        payload: { showId: show.id, showName: show.name },
      },
    });
    return { error: null, show };
  } catch (error) {
    return { error: toErrorCode(error) };
  }
}
