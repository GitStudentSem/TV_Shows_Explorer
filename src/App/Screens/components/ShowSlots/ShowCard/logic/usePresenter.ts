import type { MouseEvent } from "react";
import { useCurrentChannel } from "@/App/Screens/logic/useChannels";
import { recordAnalyticsEvent } from "@/tasks/recordAnalyticsEvent";
import styles from "../ShowCard.module.css";
import guideStyles from "../TvGuide.module.css";
import type { ShowCardProps } from "../types/ShowCardProps";
import { getMeta, getPlainText } from "./formatShow";

export function usePresenter({ show, variant }: ShowCardProps) {
  const { channel } = useCurrentChannel();
  const summary = getPlainText(show.summary);
  const meta = getMeta(show);
  const cardClassName =
    variant === "tv-guide"
      ? `${styles.card} ${guideStyles.tvGuide}`
      : styles.card;

  const handleOpen = () => {
    if (channel !== "search" && channel !== "favorites") return;
    void recordAnalyticsEvent({
      type: "show_opened",
      payload: { showId: show.id, showName: show.name, channel },
    });
  };

  return {
    cardClassName,
    name: show.name,
    url: show.url,
    handleOpen,
    handleAuxOpen: (event: MouseEvent<HTMLAnchorElement>) => {
      if (event.button === 1) handleOpen();
    },
    hasRating: show.rating.average !== null,
    rating: show.rating.average,
    meta,
    hasMeta: meta !== "",
    genres: show.genres,
    hasGenres: show.genres.length > 0,
    summary,
    hasSummary: summary !== "",
  };
}
