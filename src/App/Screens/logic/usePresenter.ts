import { userStore } from "@/stores/UserStore";
import { useChannel } from "./useChannels";
import { useFeatureFlagsSync } from "./useFeatureFlagsSync";
import { useSessionRestore } from "./useSessionRestore";
import { useWarmUp } from "./useWarmUp";

export function usePresenter() {
  useFeatureFlagsSync();
  useSessionRestore();
  const isWarmingUp = useWarmUp();
  const { channel, toggleFavorites, toggleSettings } = useChannel();
  const isFavoritesOpen = channel === "favorites";
  const isCheckingSession = userStore.status === "checking";

  return {
    isWarmingUp,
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
