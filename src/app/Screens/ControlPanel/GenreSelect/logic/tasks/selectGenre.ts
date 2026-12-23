import { searchStore } from "~/stores/SearchStore";
import { type LoadShowsResult, loadShows } from "~/tasks/loadShows";
import { recordAnalyticsEvent } from "~/tasks/recordAnalyticsEvent";

/**
 * Выбрать жанр или снять фильтр (`null`). Страница прошлого фильтра к новому
 * не подходит, поэтому начинаем с первой.
 */
export async function selectGenre(
  genre: string | null,
): Promise<LoadShowsResult> {
  if (genre === searchStore.genre) return { error: null };

  searchStore.setGenre(genre);
  searchStore.setPage(1);
  void recordAnalyticsEvent({ type: "genre_changed", payload: { genre } });
  return loadShows();
}
