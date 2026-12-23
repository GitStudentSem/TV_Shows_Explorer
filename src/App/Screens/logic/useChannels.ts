import { matchRoutes, useLocation, useNavigate } from "react-router";
import { SETTINGS_PATHS } from "@/constants/routes";
import type { PageViewChannel } from "./utils/recordPageView";

type ScreenRoute = {
  path: string;
  channel: "favorites" | "login" | "settings";
  viewedChannel?: PageViewChannel;
};

const routes: ScreenRoute[] = [
  { path: "/favorites", channel: "favorites" },
  { path: "/login", channel: "login" },
  { path: SETTINGS_PATHS.index, channel: "settings" },
  { path: SETTINGS_PATHS.flags, channel: "settings" },
  {
    path: SETTINGS_PATHS.analytics,
    channel: "settings",
    viewedChannel: "analytics",
  },
  {
    path: SETTINGS_PATHS.analyticsAlias,
    channel: "settings",
    viewedChannel: "analytics",
  },
  { path: SETTINGS_PATHS.login, channel: "settings", viewedChannel: "login" },
];

export function useChannel() {
  const location = useLocation();
  const navigate = useNavigate();
  const route = matchRoutes(routes, location)?.[0]?.route;
  const channel = route?.channel ?? ("search" as const);
  const viewedChannel = route?.viewedChannel ?? channel;

  return {
    channel,
    location,
    viewedChannel,
    toggleFavorites: () =>
      navigate(
        channel === "favorites" || channel === "login" ? "/" : "/favorites",
      ),
    toggleSettings: () =>
      navigate(channel === "settings" ? "/" : SETTINGS_PATHS.index),
  };
}
