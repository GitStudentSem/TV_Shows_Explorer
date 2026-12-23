export interface FooterProps {
  isFavoritesOpen: boolean;
  isSearchOpen: boolean;
  isSettingsOpen: boolean;
  isUpcomingShowsOpen: boolean;
  onToggleFavorites: () => void;
  onToggleSettings: () => void;
  onToggleUpcomingShows: () => void;
}
