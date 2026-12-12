import { useLocation, useNavigate } from "react-router";

export type Channel =
  | "search"
  | "favorites"
  | "login"
  | "settings"
  | "analytics";

const CHANNEL_BY_PATH: Record<string, Channel> = {
  "/": "search",
  "/favorites": "favorites",
  "/login": "login",
  "/settings": "settings",
  "/analytics": "analytics",
};

/** Какой канал на экране, решает адрес. Неизвестный адрес — поиск. */
export function useCurrentChannel() {
  const location = useLocation();
  const channel = CHANNEL_BY_PATH[location.pathname] ?? "search";
  return { channel, location };
}

export function useChannel() {
  const { channel, location } = useCurrentChannel();
  const navigate = useNavigate();

  return {
    channel,
    location,
    toggleFavorites: () =>
      navigate(
        channel === "favorites" || channel === "login" ? "/" : "/favorites",
      ),
    toggleSettings: () => navigate(channel === "settings" ? "/" : "/settings"),
    toggleAnalytics: () =>
      navigate(channel === "analytics" ? "/" : "/analytics"),
  };
}
