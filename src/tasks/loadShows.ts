import {
  type ApiErrorCode,
  abortFetchShows,
  fetchShows,
  isAbortError,
  toApiErrorCode,
} from "../lib/api";
import { searchStore } from "../stores/SearchStore";

export interface LoadShowsResult {
  error: ApiErrorCode | null;
}

/**
 * Загрузить страницу выдачи по текущим параметрам из стора. Вызывают задачи,
 * которые эти параметры меняют, и «Повторить» после ошибки.
 * Устаревший запрос отменяет `lib/api` (8.9.1), отмена ошибкой не считается (8.10).
 */
export async function loadShows(): Promise<LoadShowsResult> {
  const { term, genre, page } = searchStore;

  if (!term) {
    abortFetchShows();
    searchStore.reset();
    return { error: null };
  }

  searchStore.startLoading();
  try {
    const result = await fetchShows({ term, genre, page });
    searchStore.showResult(term, result);
    return { error: null };
  } catch (error) {
    if (isAbortError(error)) return { error: null };

    const code = toApiErrorCode(error);
    searchStore.showError(code);
    return { error: code };
  }
}
