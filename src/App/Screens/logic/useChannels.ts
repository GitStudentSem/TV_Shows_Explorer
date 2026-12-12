import { useLocation, useNavigate } from "react-router";

type Channel = "search" | "favorites" | "login" | "settings";
type SettingsSection = "flags" | "analytics" | "login";

export const SETTINGS_PATHS = {
  index: "/settings",
  flags: "/settings/flags",
  analytics: "/settings/analytics",
  login: "/settings/login",
} as const;

const CHANNEL_BY_PATH: Record<string, Channel> = {
  "/": "search",
  "/favorites": "favorites",
  "/login": "login",
  [SETTINGS_PATHS.index]: "settings",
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
        channel === "favorites" || channel === "login" ? "/" : "/favorites",
      ),
    toggleSettings: () =>
      navigate(channel === "settings" ? "/" : SETTINGS_PATHS.index),
  };
}
