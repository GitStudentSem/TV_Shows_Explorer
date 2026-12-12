import { userStore } from "@/stores/UserStore";
import { useChannel } from "./useChannels";
import { usePageViews } from "./usePageViews";
import { useSessionRestore } from "./useSessionRestore";
import { useWarmUp } from "./useWarmUp";

export function usePresenter() {
  useSessionRestore();
  const isWarmingUp = useWarmUp();
  const {
    channel,
    location,
    toggleFavorites,
    toggleSettings,
    toggleAnalytics,
  } = useChannel();
  const isFavoritesOpen = channel === "favorites";
  const isCheckingSession = userStore.status === "checking";
  usePageViews(channel, location, isCheckingSession);

  return {
    isWarmingUp,
    isSearchOpen: channel === "search",
    isFavoritesOpen,
    isFavoritesLoading: isFavoritesOpen && isCheckingSession,
    isFavoritesVisible: isFavoritesOpen && !isCheckingSession,
    isLoginOpen: channel === "login",
    isSettingsOpen: channel === "settings",
    isAnalyticsOpen: channel === "analytics",
    toggleFavorites,
    toggleSettings,
    toggleAnalytics,
  };
}
