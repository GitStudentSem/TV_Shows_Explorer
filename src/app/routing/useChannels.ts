import { useLocation, useNavigate } from "react-router";
import { CHANNEL_PATHS, SETTINGS_PATHS } from "./paths";

type Channel = "search" | "favorites" | "login" | "settings";
type SettingsSection = "flags" | "analytics" | "login";

const CHANNEL_BY_PATH: Record<string, Channel> = {
  [CHANNEL_PATHS.search]: "search",
  [CHANNEL_PATHS.favorites]: "favorites",
  [CHANNEL_PATHS.login]: "login",
  [CHANNEL_PATHS.settings]: "settings",
};

const SETTINGS_SECTION_BY_PATH: Partial<Record<string, SettingsSection>> = {
  [SETTINGS_PATHS.flags]: "flags",
  [SETTINGS_PATHS.analytics]: "analytics",
  [SETTINGS_PATHS.login]: "login",
  "/analytics": "analytics",
};

/** Какой канал на экране, решает адрес. Неизвестный адрес — поиск. */
export function useCurrentChannel() {
  const location = useLocation();
  const settingsSection = SETTINGS_SECTION_BY_PATH[location.pathname];
  const channel = settingsSection
    ? "settings"
    : (CHANNEL_BY_PATH[location.pathname] ?? "search");
  return { channel, location, settingsSection };
}

export function useChannel() {
  const { channel, location, settingsSection } = useCurrentChannel();
  const navigate = useNavigate();

  return {
    channel,
    location,
    settingsSection,
    toggleFavorites: () =>
      navigate(
        channel === "favorites" || channel === "login"
          ? CHANNEL_PATHS.search
          : CHANNEL_PATHS.favorites,
      ),
    toggleSettings: () =>
      navigate(
        channel === "settings" ? CHANNEL_PATHS.search : CHANNEL_PATHS.settings,
      ),
  };
}
