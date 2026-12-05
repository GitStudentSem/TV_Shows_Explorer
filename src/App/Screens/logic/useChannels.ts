import { useLocation, useNavigate } from "react-router";

export type Channel = "search" | "favorites" | "login" | "settings";

const CHANNEL_BY_PATH: Record<string, Channel> = {
  "/": "search",
  "/favorites": "favorites",
  "/login": "login",
  "/settings": "settings",
};

/** Какой канал на экране, решает адрес. Неизвестный адрес — поиск. */
export function useChannel() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const channel = CHANNEL_BY_PATH[pathname] ?? "search";

  return {
    channel,
    toggleFavorites: () =>
      navigate(
        channel === "search" || channel === "settings" ? "/favorites" : "/",
      ),
    toggleSettings: () => navigate(channel === "settings" ? "/" : "/settings"),
  };
}
