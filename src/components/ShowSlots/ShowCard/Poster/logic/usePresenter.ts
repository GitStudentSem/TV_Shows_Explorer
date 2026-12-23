import { useState } from "react";
import styles from "../Poster.module.css";
import type { PosterProps } from "../types/PosterProps";

export function usePresenter({ show }: PosterProps) {
  const [hasLoadError, setHasLoadError] = useState(false);
  const posterUrl = show.image?.medium;

  return {
    hasPoster: posterUrl !== undefined && !hasLoadError,
    posterUrl,
    posterAlt: `Постер: ${show.name}`,
    imageClassName: `${styles.poster} ${styles.posterImage}`,
    handleError: () => setHasLoadError(true),
  };
}
