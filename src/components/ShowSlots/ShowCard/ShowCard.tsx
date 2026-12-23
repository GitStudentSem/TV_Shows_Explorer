import { Glyph } from "~/ui-kit/Glyph/Glyph";
import { BuyTicketButton } from "./BuyTicketButton/BuyTicketButton";
import { FavoriteStar } from "./FavoriteStar/FavoriteStar";
import { usePresenter } from "./logic/usePresenter";
import { Poster } from "./Poster/Poster";
import styles from "./ShowCard.module.css";
import type { ShowCardProps } from "./types/ShowCardProps";

export function ShowCard({ show, variant }: ShowCardProps) {
  const {
    cardClassName,
    name,
    url,
    handleOpen,
    handleAuxOpen,
    hasRating,
    rating,
    meta,
    hasMeta,
    genres,
    hasGenres,
    summary,
    hasSummary,
  } = usePresenter({ show, variant });

  return (
    <li>
      <article className={cardClassName}>
        <Poster show={show} />

        <div className={styles.body}>
          <div className={styles.heading}>
            <h2 className={styles.title}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                onClick={handleOpen}
                onAuxClick={handleAuxOpen}
              >
                {name}
              </a>
            </h2>
            <div className={styles.badges}>
              {hasRating && (
                <span className={styles.rating}>
                  <Glyph>✦</Glyph> {rating}
                </span>
              )}
              <FavoriteStar show={show} />
            </div>
          </div>

          <BuyTicketButton showId={show.id} showName={name} />

          {hasMeta && <p className={styles.meta}>{meta}</p>}

          {hasGenres && (
            <ul className={styles.genres} aria-label="Жанры">
              {genres.map((genre) => (
                <li key={genre}>{genre}</li>
              ))}
            </ul>
          )}

          {hasSummary && <p className={styles.summary}>{summary}</p>}
        </div>
      </article>
    </li>
  );
}
