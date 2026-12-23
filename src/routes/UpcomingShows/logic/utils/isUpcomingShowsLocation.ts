import { parsePath } from "react-router";
import { CHANNEL_PATHS } from "~/app/routing/paths";

export function isUpcomingShowsLocation(): boolean {
  const { pathname } = parsePath(window.location.hash.slice(1));
  const path = CHANNEL_PATHS["upcoming-shows"];
  return pathname === path || pathname === path.slice(1);
}
