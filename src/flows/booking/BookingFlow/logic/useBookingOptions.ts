import { useLayoutEffect, useRef, useState } from "react";
import { isBookingLocation } from "~/app/routing/bookingPaths";
import { readMovieTicketBookingFlag } from "~/features/feature-flags";
import { clearBookingDraft } from "~/flows/booking/tasks/clearBookingDraft";
import { loadBookingOptions } from "~/flows/booking/tasks/loadBookingOptions";
import type { ApiErrorCode } from "~/lib/api";
import { userStore } from "~/stores/UserStore";

interface BookingScope {
  isCurrent: () => boolean;
  load: () => Promise<void>;
}

export function useBookingOptions(
  showId: number,
  revision: number,
  enabled: boolean,
) {
  const scope = useRef<BookingScope | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<ApiErrorCode | null>(null);

  useLayoutEffect(() => {
    if (!enabled) return;

    let active = true;
    let pending = false;
    const isCurrent = () =>
      active &&
      userStore.revision === revision &&
      readMovieTicketBookingFlag() === true &&
      isBookingLocation(showId);

    const load = async () => {
      if (!isCurrent() || pending) return;
      pending = true;
      setIsLoading(true);
      setError(null);
      const result = await loadBookingOptions(showId, isCurrent);
      pending = false;
      if (!isCurrent() || !result) return;

      setError(result.error);
      setIsLoading(false);
    };

    scope.current = { isCurrent, load };
    void load();
    return () => {
      active = false;
      scope.current = null;
      clearBookingDraft();
    };
  }, [enabled, revision, showId]);

  return {
    error,
    isLoading,
    isFlowCurrent: () => scope.current?.isCurrent() ?? false,
    refresh: () => scope.current?.load(),
  };
}
