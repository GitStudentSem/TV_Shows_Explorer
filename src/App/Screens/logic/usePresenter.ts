import { SETTINGS_PATHS } from "@/constants/routes";
import { userStore } from "@/stores/UserStore";
import { useChannel } from "./useChannels";
import { usePageViews } from "./usePageViews";
import { useSessionRestore } from "./useSessionRestore";
import { useWarmUp } from "./useWarmUp";

export function usePresenter() {
  useSessionRestore();
  const isWarmingUp = useWarmUp();
  const { channel, location, viewedChannel, toggleFavorites, toggleSettings } =
    useChannel();
  const isFavoritesOpen = channel === "favorites";
  const isCheckingSession = userStore.status === "checking";
  usePageViews(viewedChannel, location, isCheckingSession);

  const loginPath =
    viewedChannel === "login"
      ? null
      : channel === "settings"
        ? SETTINGS_PATHS.login
        : "/login";

  return {
    isWarmingUp,
    loginPath,
    isSearchOpen: channel === "search",
    isFavoritesOpen,
    isFavoritesLoading: isFavoritesOpen && isCheckingSession,
    isFavoritesVisible: isFavoritesOpen && !isCheckingSession,
    isLoginOpen: channel === "login",
    isSettingsOpen: channel === "settings",
    toggleFavorites,
    toggleSettings,
  };
}
