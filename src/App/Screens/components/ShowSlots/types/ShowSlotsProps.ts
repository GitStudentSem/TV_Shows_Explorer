import type { Show } from "@/lib/api";
import type { ShowCardProps } from "../ShowCard/types/ShowCardProps";

export type ShowSlotsProps =
  | { shows: Show[]; channel: ShowCardProps["channel"] }
  | { shows?: undefined; channel?: undefined };
