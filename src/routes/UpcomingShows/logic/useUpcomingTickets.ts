import { useLayoutEffect, useRef, useState } from "react";
import { userStore } from "~/stores/UserStore";
import { loadUpcomingTickets } from "./tasks/loadUpcomingTickets";
import { isUpcomingShowsLocation } from "./utils/isUpcomingShowsLocation";

type LoadResult = NonNullable<Awaited<ReturnType<typeof loadUpcomingTickets>>>;

interface TicketState {
  revision: number;
  result: LoadResult;
}

export function useUpcomingTickets(revision: number, isAuthorized: boolean) {
  const [state, setState] = useState<TicketState | null>(null);
  const load = useRef<(() => Promise<void>) | null>(null);

  useLayoutEffect(() => {
    if (!isAuthorized) {
      setState(null);
      return;
    }

    let active = true;
    let pending = false;
    const isCurrent = () =>
      active && userStore.revision === revision && isUpcomingShowsLocation();

    const loadTickets = async () => {
      if (pending || !isCurrent()) return;
      pending = true;
      setState(null);
      const result = await loadUpcomingTickets(isCurrent);
      pending = false;
      if (isCurrent() && result) setState({ revision, result });
    };

    load.current = loadTickets;
    void loadTickets();
    return () => {
      active = false;
      load.current = null;
    };
  }, [revision, isAuthorized]);

  return {
    result: isAuthorized && state?.revision === revision ? state.result : null,
    retry: () => void load.current?.(),
  };
}
