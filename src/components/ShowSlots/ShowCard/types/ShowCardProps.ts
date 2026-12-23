import type { Show } from "~/lib/api";

export interface ShowCardProps {
  show: Show;
  variant: "classic" | "tv-guide";
}
