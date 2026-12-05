import styles from "../ShowCard.module.css";
import guideStyles from "../TvGuide.module.css";
import type { ShowCardProps } from "../types/ShowCardProps";
import { getMeta, getPlainText } from "./formatShow";

export function usePresenter({ show, variant }: ShowCardProps) {
  const summary = getPlainText(show.summary);
  const meta = getMeta(show);
  const cardClassName =
    variant === "tv-guide"
      ? `${styles.card} ${guideStyles.tvGuide}`
      : styles.card;

  return {
    cardClassName,
    name: show.name,
    url: show.url,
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
