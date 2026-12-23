import { useNavigate } from "react-router";
import { CHANNEL_PATHS } from "~/app/routing/paths";
import { userStore } from "~/stores/UserStore";
import { useUpcomingTickets } from "./useUpcomingTickets";
import { formatUpcomingTicket } from "./utils/formatUpcomingTicket";

export function usePresenter() {
  const navigate = useNavigate();
  const { status, revision, isAuthorized } = userStore;
  const { result, retry } = useUpcomingTickets(revision, isAuthorized);
  const tickets =
    result?.error === null ? result.tickets.map(formatUpcomingTicket) : [];

  return {
    isLoading: status === "checking" || (isAuthorized && result === null),
    isGuest: status === "guest",
    loginReturnTo: CHANNEL_PATHS["upcoming-shows"],
    error: result?.error ?? null,
    isEmpty: result?.error === null && tickets.length === 0,
    tickets,
    retry,
    returnToCatalog: () => navigate(CHANNEL_PATHS.search),
  };
}
