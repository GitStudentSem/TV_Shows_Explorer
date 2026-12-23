import { useCallback, useEffect, useRef, useState } from "react";
import type { SelectHallProps } from "../types/SelectHallProps";
import { loadBookingOptions } from "./tasks/loadBookingOptions";
import { getBookingUnavailableTitle } from "./utils/getBookingUnavailableTitle";

type LoadResult = Awaited<ReturnType<typeof loadBookingOptions>>;

export function usePresenter({ showId, onReturnToCatalog }: SelectHallProps) {
  const [result, setResult] = useState<LoadResult | null>(null);
  const latestAttempt = useRef(0);

  const load = useCallback(async () => {
    const attempt = ++latestAttempt.current;
    setResult(null);
    const result = await loadBookingOptions(showId);
    if (latestAttempt.current === attempt) setResult(result);
  }, [showId]);

  useEffect(() => {
    void load();
    return () => {
      latestAttempt.current += 1;
    };
  }, [load]);

  const error = result?.error ?? null;
  return {
    isLoading: result === null,
    showName: result?.error === null ? result.options.show.name : "",
    unavailableTitle: getBookingUnavailableTitle(error),
    error,
    returnToCatalog: onReturnToCatalog,
    retry: load,
  };
}
