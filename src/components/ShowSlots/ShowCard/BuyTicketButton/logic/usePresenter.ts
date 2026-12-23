import { useNavigate } from "react-router";
import { buildBookingPath } from "~/app/routing/bookingPaths";
import { readMovieTicketBookingFlag } from "~/features/feature-flags";
import type { BuyTicketButtonProps } from "../types/BuyTicketButtonProps";

export function usePresenter({ showId, showName }: BuyTicketButtonProps) {
  const navigate = useNavigate();

  return {
    isVisible: readMovieTicketBookingFlag() === true,
    label: `Buy Ticket — ${showName}`,
    handleBuyTicket: () => navigate(buildBookingPath(showId, "hall")),
  };
}
