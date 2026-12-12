import { favoritesPageStore } from "@/stores/FavoritesPageStore";
import {
  type LoadFavoritesPageResult,
  loadFavoritesPage,
} from "@/tasks/loadFavoritesPage";
import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";

/**
 * Перейти на страницу избранного. Номер за пределами прижимаем к краю.
 * Снятые со звезды сериалы при этом уходят с экрана: страницу даёт сервер.
 */
export async function goToFavoritesPage(
  page: number,
): Promise<LoadFavoritesPageResult> {
  const { page: from, result } = favoritesPageStore;
  const to = Math.min(Math.max(page, 1), result.pageCount);
  if (to === from) return { error: null };

  favoritesPageStore.setPage(to);
  void recordAnalyticsEvent({
    type: "page_changed",
    payload: { channel: "favorites", from, to },
  });
  return loadFavoritesPage();
}
