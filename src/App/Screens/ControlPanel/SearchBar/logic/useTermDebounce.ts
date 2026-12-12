import { useEffect, useRef } from "react";
import { getSearchLengthRange } from "@/lib/api";
import { searchStore } from "@/stores/SearchStore";
import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";
import { type SearchTrigger, searchByTerm } from "./tasks/searchByTerm";

const DEBOUNCE_MS = 370;

/** Пауза во вводе перед поиском (8.9): задача получает уже «устоявшийся» запрос. */
export function useTermDebounce() {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const appliedQuery = useRef(searchStore.query);

  useEffect(() => () => clearTimeout(timer.current), []);

  const applyQuery = (query: string, trigger: SearchTrigger) => {
    const term = query.trim();
    if (term && (query !== appliedQuery.current || term !== searchStore.term)) {
      void recordAnalyticsEvent({
        type: "search_input_changed",
        payload: { lengthRange: getSearchLengthRange(query.length) },
      });
    }
    appliedQuery.current = query;
    void searchByTerm(term, trigger);
  };

  return {
    /** Ввод: пустой запрос применяем сразу, остальные — после паузы. */
    schedule(query: string) {
      const previousQuery = searchStore.query;
      searchStore.setQuery(query);
      clearTimeout(timer.current);
      if (!query.trim()) {
        if (previousQuery.trim()) {
          void recordAnalyticsEvent({ type: "search_cleared", payload: {} });
        }
        applyQuery(query, "debounce");
        return;
      }
      timer.current = setTimeout(() => {
        applyQuery(query, "debounce");
      }, DEBOUNCE_MS);
    },
    /** Enter: ищем сразу, не дожидаясь паузы. */
    flush() {
      clearTimeout(timer.current);
      applyQuery(searchStore.query, "submit");
    },
  };
}
