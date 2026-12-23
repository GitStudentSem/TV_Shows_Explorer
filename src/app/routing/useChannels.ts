import { useLocation, useNavigate } from "react-router";
import { parseBookingPath } from "./bookingPaths";
import { CHANNEL_PATHS, SETTINGS_PATHS } from "./paths";

type Channel = keyof typeof CHANNEL_PATHS | "booking";
type SettingsSection = "flags" | "analytics" | "login";

const CHANNEL_BY_PATH: Partial<Record<string, Channel>> = {
  [CHANNEL_PATHS.search]: "search",
  [CHANNEL_PATHS.favorites]: "favorites",
  [CHANNEL_PATHS["upcoming-shows"]]: "upcoming-shows",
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
  const bookingRoute = parseBookingPath(location.pathname);
  let channel: Channel = CHANNEL_BY_PATH[location.pathname] ?? "search";
  if (settingsSection) channel = "settings";
  if (bookingRoute) channel = "booking";
  return { channel, location, settingsSection, bookingRoute };
}

export function useChannel() {
  const currentChannel = useCurrentChannel();
  const { channel } = currentChannel;
  const navigate = useNavigate();

  return {
    ...currentChannel,
    toggleFavorites: () =>
      navigate(
        channel === "favorites" || channel === "login"
          ? CHANNEL_PATHS.search
          : CHANNEL_PATHS.favorites,
      ),
    toggleUpcomingShows: () =>
      navigate(
        channel === "upcoming-shows"
          ? CHANNEL_PATHS.search
          : CHANNEL_PATHS["upcoming-shows"],
      ),
    toggleSettings: () =>
      navigate(
        channel === "settings" ? CHANNEL_PATHS.search : CHANNEL_PATHS.settings,
      ),
  };
}
