import { Glyph } from "../components/Glyph/Glyph";
import { TvButton } from "../components/TvButton/TvButton";
import { FavoritesButton } from "./FavoritesButton/FavoritesButton";
import { FavoritesPagination } from "./FavoritesPagination/FavoritesPagination";
import styles from "./Footer.module.css";
import { SearchPagination } from "./SearchPagination/SearchPagination";
import type { FooterProps } from "./types/FooterProps";

/**
 * Низ корпуса: ручки управления. Они на месте на любом канале и в любом
 * состоянии, поэтому высота телевизора не меняется.
 */
export function Footer({
  isFavoritesOpen,
  onToggleFavorites,
  isSearchOpen,
  isSettingsOpen,
  onToggleSettings,
  isAnalyticsOpen,
  onToggleAnalytics,
}: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.pagination}>
        {isFavoritesOpen ? (
          <FavoritesPagination />
        ) : (
          <SearchPagination isSearchOpen={isSearchOpen} />
        )}
      </div>
      <div className={styles.channels}>
        <TvButton aria-pressed={isSettingsOpen} onClick={onToggleSettings}>
          <Glyph>⚙</Glyph> Настройки
        </TvButton>
        <TvButton aria-pressed={isAnalyticsOpen} onClick={onToggleAnalytics}>
          Аналитика
        </TvButton>
      </div>
      <div className={styles.favorites}>
        <FavoritesButton
          isOpen={isFavoritesOpen}
          onToggle={onToggleFavorites}
        />
      </div>
    </footer>
  );
}
