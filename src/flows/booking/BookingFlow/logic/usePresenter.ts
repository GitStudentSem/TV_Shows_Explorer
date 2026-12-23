import { useEffect, useLayoutEffect, useRef } from "react";
import { useNavigate } from "react-router";
import {
  type BookingStep,
  buildBookingPath,
  isBookingLocation,
} from "~/app/routing/bookingPaths";
import { CHANNEL_PATHS } from "~/app/routing/paths";
import { readMovieTicketBookingFlag } from "~/features/feature-flags";
import { bookingStore } from "~/flows/booking/stores/BookingStore";
import { userStore } from "~/stores/UserStore";
import type { BookingFlowProps } from "../types/BookingFlowProps";
import { useBookingOptions } from "./useBookingOptions";
import { getBookingUnavailableTitle } from "./utils/getBookingUnavailableTitle";
import { getReachableStep } from "./utils/getReachableStep";

const STEP_TITLES: Record<BookingStep, string> = {
  hall: "Выбор зала",
  session: "Выбор сеанса",
  seat: "Выбор места",
  summary: "Подтверждение билета",
};

export function usePresenter({ route: { showId, step } }: BookingFlowProps) {
  const navigate = useNavigate();
  const bookingEnabled = readMovieTicketBookingFlag();
  const { status, revision } = userStore;
  const canBook = status === "authorized" && bookingEnabled === true;
  const { error, isLoading, refresh, isFlowCurrent } = useBookingOptions(
    showId,
    revision,
    canBook,
  );
  const reachableStep = getReachableStep(step);
  const isRedirecting = canBook && reachableStep !== step;
  const isEmpty =
    bookingStore.options !== null && bookingStore.halls.length === 0;
  const activeStep =
    canBook &&
    !isLoading &&
    !isRedirecting &&
    !error &&
    !isEmpty &&
    bookingStore.options
      ? step
      : null;
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (isRedirecting && isBookingLocation(showId, step)) {
      navigate(buildBookingPath(showId, reachableStep), { replace: true });
    }
  }, [isRedirecting, navigate, reachableStep, showId, step]);

  useLayoutEffect(() => {
    if (activeStep) headingRef.current?.focus();
  }, [activeStep]);

  const goToStep = (next: BookingStep) => {
    if (isFlowCurrent() && isBookingLocation(showId, step)) {
      navigate(buildBookingPath(showId, next));
    }
  };

  return {
    isAccessLoading: status === "checking" || bookingEnabled === undefined,
    isGuest: status === "guest",
    isLoading: isLoading || isRedirecting,
    unavailableTitle:
      bookingEnabled === false
        ? "Покупка билетов сейчас недоступна"
        : getBookingUnavailableTitle(error),
    isEmpty,
    error,
    activeStep,
    headingRef,
    title: STEP_TITLES[step],
    hallPath: buildBookingPath(showId, "hall"),
    showId,
    returnToCatalog: () => navigate(CHANNEL_PATHS.search),
    isFlowCurrent,
    refresh,
    goToHall: () => goToStep("hall"),
    goToSession: () => goToStep("session"),
    goToSeat: () => goToStep("seat"),
    goToSummary: () => goToStep("summary"),
  };
}
