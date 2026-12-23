import { searchStore } from "@/stores/SearchStore";
import { type LoadShowsResult, loadShows } from "@/tasks/loadShows";
import { recordPageChange } from "../utils/recordPageChange";

/** Перейти на страницу выдачи. Номер за пределами выдачи прижимаем к краю. */
export async function goToPage(page: number): Promise<LoadShowsResult> {
  const { page: from, result } = searchStore;
  const to = Math.min(Math.max(page, 1), result.pageCount);
  if (to === from) return { error: null };

  searchStore.setPage(to);
  recordPageChange(from, to);
  return loadShows();
}
