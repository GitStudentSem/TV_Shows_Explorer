import type { Show } from "@/api/shows";

export interface ShowCardProps {
  show: Show;
  variant: "classic" | "tv-guide";
}
