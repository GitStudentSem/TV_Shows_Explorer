import type { Show } from "@/lib/api";

export interface ShowCardProps {
  show: Show;
  channel: "search" | "favorites";
  variant: "classic" | "tv-guide";
}
