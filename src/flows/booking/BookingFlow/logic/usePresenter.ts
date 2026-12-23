import { useEffect } from "react";
import { useNavigate } from "react-router";
import { buildBookingPath } from "~/app/routing/bookingPaths";
import { CHANNEL_PATHS } from "~/app/routing/paths";
import { readMovieTicketBookingFlag } from "~/features/feature-flags";
import { userStore } from "~/stores/UserStore";
import type { BookingFlowProps } from "../types/BookingFlowProps";

export function usePresenter({ route: { showId, step } }: BookingFlowProps) {
  const navigate = useNavigate();
  const bookingEnabled = readMovieTicketBookingFlag();
  const { status, revision } = userStore;
  const hallPath = buildBookingPath(showId, "hall");
  const shouldOpenHall =
    status === "authorized" && bookingEnabled === true && step !== "hall";

  useEffect(() => {
    if (shouldOpenHall) navigate(hallPath, { replace: true });
  }, [hallPath, navigate, shouldOpenHall]);

  return {
    isLoading:
      status === "checking" || bookingEnabled === undefined || shouldOpenHall,
    isUnavailable: bookingEnabled === false,
    isGuest: status === "guest",
    hallPath,
    showId,
    hallKey: `${revision}:${showId}`,
    returnToCatalog: () => navigate(CHANNEL_PATHS.search),
  };
}
