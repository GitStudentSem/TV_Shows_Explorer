import { useChannel } from "~/app/routing/useChannels";
import { userStore } from "~/stores/UserStore";
import { usePageViews } from "./usePageViews";
import { useSessionRestore } from "./useSessionRestore";
import { useWarmUp } from "./useWarmUp";

export function usePresenter() {
  useSessionRestore();
  const isWarmingUp = useWarmUp();
  const {
    channel,
    location,
    settingsSection,
    bookingRoute,
    toggleFavorites,
    toggleSettings,
    toggleUpcomingShows,
  } = useChannel();
  const isFavoritesOpen = channel === "favorites";
  const isCheckingSession = userStore.status === "checking";
  const viewedChannel =
    settingsSection === "analytics" || settingsSection === "login"
      ? settingsSection
      : channel;
  usePageViews(viewedChannel, location, isCheckingSession);

  return {
    isWarmingUp,
    isSearchOpen: channel === "search",
    isFavoritesOpen,
    isFavoritesLoading: isFavoritesOpen && isCheckingSession,
    isFavoritesVisible: isFavoritesOpen && !isCheckingSession,
    isLoginOpen: channel === "login",
    isSettingsOpen: channel === "settings",
    bookingRoute,
    bookingKey: bookingRoute && `${userStore.revision}:${bookingRoute.showId}`,
    isUpcomingShowsOpen: channel === "upcoming-shows",
    toggleFavorites,
    toggleSettings,
    toggleUpcomingShows,
  };
}
