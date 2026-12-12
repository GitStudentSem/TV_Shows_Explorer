import { Glyph } from "../components/Glyph/Glyph";
import styles from "./ControlPanel.module.css";
import { GenreSelect } from "./GenreSelect/GenreSelect";
import { SearchBar } from "./SearchBar/SearchBar";
import type { ControlPanelProps } from "./types/ControlPanelProps";

/**
 * Панель управления на корпусе над кинескопом: поиск и жанр или табличка
 * канала («Избранное», «Вход»). Высота одна на всех каналах: экран не двигается.
 */
export function ControlPanel({
  isSearchOpen,
  isFavoritesOpen,
  isLoginOpen,
  isSettingsOpen,
  isAnalyticsOpen,
}: ControlPanelProps) {
  return (
    <div className={styles.panel}>
      {isSearchOpen && (
        <>
          <SearchBar />
          <GenreSelect />
        </>
      )}
      {isFavoritesOpen && (
        <h2 id="favorites-title" className={styles.title}>
          <Glyph>✦</Glyph> Избранное
        </h2>
      )}
      {isLoginOpen && (
        <h2 id="login-title" className={styles.title}>
          <Glyph>⏻</Glyph> Вход
        </h2>
      )}
      {isSettingsOpen && (
        <h2 id="settings-title" className={styles.title}>
          <Glyph>⚙</Glyph> Настройки
        </h2>
      )}
      {isAnalyticsOpen && (
        <h2 id="analytics-title" className={styles.title}>
          Аналитика
        </h2>
      )}
    </div>
  );
}
