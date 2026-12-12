export interface FooterProps {
  isFavoritesOpen: boolean;
  isSearchOpen: boolean;
  isSettingsOpen: boolean;
  isAnalyticsOpen: boolean;
  onToggleFavorites: () => void;
  onToggleSettings: () => void;
  onToggleAnalytics: () => void;
}
