import { favoritesPageStore } from "@/stores/FavoritesPageStore";
import {
  type LoadFavoritesPageResult,
  loadFavoritesPage,
} from "@/tasks/loadFavoritesPage";
import { recordPageChange } from "../utils/recordPageChange";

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
  recordPageChange(from, to);
  return loadFavoritesPage();
}
