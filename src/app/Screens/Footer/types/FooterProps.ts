export interface FooterProps {
  isFavoritesOpen: boolean;
  isSearchOpen: boolean;
  isSettingsOpen: boolean;
  onToggleFavorites: () => void;
  onToggleSettings: () => void;
}
