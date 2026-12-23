import { useLayoutEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { isBookingLocation } from "~/app/routing/bookingPaths";
import { CHANNEL_PATHS } from "~/app/routing/paths";
import { bookingStore } from "~/flows/booking/stores/BookingStore";
import { clearBookingDraft } from "~/flows/booking/tasks/clearBookingDraft";
import type { ApiErrorCode } from "~/lib/api";
import { formatSessionTime } from "~/lib/dates";
import type { BookingSummaryProps } from "../types/BookingSummaryProps";
import { buyTicket } from "./tasks/buyTicket";
import { getPurchaseErrorText } from "./utils/getPurchaseErrorText";

export function usePresenter({
  showId,
  isFlowCurrent,
  onBack,
  onRefresh,
}: BookingSummaryProps) {
  const { options, hall, session, seat, pendingRequestId } = bookingStore;
  const navigate = useNavigate();
  const [error, setError] = useState<ApiErrorCode | null>(null);
  const active = useRef(false);

  useLayoutEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
    };
  }, []);

  const isCurrent = () =>
    active.current && isFlowCurrent() && isBookingLocation(showId, "summary");

  const confirm = async () => {
    if (!isCurrent() || bookingStore.pendingRequestId) return;
    setError(null);
    const result = await buyTicket(isCurrent, isFlowCurrent);
    if (!isCurrent() || !result) return;
    if (result.error) {
      setError(result.error);
      return;
    }

    clearBookingDraft();
    navigate(CHANNEL_PATHS["upcoming-shows"], { replace: true });
  };

  const refresh = () => {
    if (!isCurrent()) return;
    setError(null);
    onRefresh();
  };

  const isPending = pendingRequestId !== null;
  const shouldRefresh = error === "bad-request";
  return {
    showName: options?.show.name,
    hallName: hall?.name,
    sessionTime: session && formatSessionTime(session.startsAt),
    seatLabel: seat?.label,
    errorText: getPurchaseErrorText(error),
    isPending,
    actionLabel: isPending
      ? "Подтверждаем…"
      : shouldRefresh
        ? "Обновить варианты"
        : error
          ? "Повторить подтверждение"
          : "Подтвердить покупку",
    onAction: shouldRefresh ? refresh : confirm,
    onBack,
  };
}
