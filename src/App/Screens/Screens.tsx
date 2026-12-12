import { observer } from "mobx-react-lite";
import { AnalyticsScreen } from "./AnalyticsScreen/AnalyticsScreen";
import { ControlPanel } from "./ControlPanel/ControlPanel";
import { Loading } from "./components/Loading/Loading";
import { FavoritesScreen } from "./FavoritesScreen/FavoritesScreen";
import { FeatureFlagsSync } from "./FeatureFlagsSync/FeatureFlagsSync";
import { Footer } from "./Footer/Footer";
import { Header } from "./Header/Header";
import { LoginScreen } from "./LoginScreen/LoginScreen";
import { usePresenter } from "./logic/usePresenter";
import styles from "./Screens.module.css";
import { SearchScreen } from "./SearchScreen/SearchScreen";
import { SettingsScreen } from "./SettingsScreen/SettingsScreen";
import { TvScreen } from "./TvScreen/TvScreen";

/**
 * Корпус телевизора и переключение каналов. Корпус и
 * кинескоп одни на все каналы, меняется только то, что внутри них: так
 * бегущая строка на экране переживает переключение канала.
 */
export const Screens = observer(function Screens() {
  const {
    isWarmingUp,
    isSearchOpen,
    isFavoritesOpen,
    isFavoritesLoading,
    isFavoritesVisible,
    isLoginOpen,
    isSettingsOpen,
    isAnalyticsOpen,
    toggleFavorites,
    toggleSettings,
    toggleAnalytics,
  } = usePresenter();

  return (
    <main className={styles.tv}>
      <FeatureFlagsSync />
      <Header />
      <ControlPanel
        isFavoritesOpen={isFavoritesOpen}
        isLoginOpen={isLoginOpen}
        isSearchOpen={isSearchOpen}
        isSettingsOpen={isSettingsOpen}
        isAnalyticsOpen={isAnalyticsOpen}
      />
      <TvScreen>
        {isSearchOpen && <SearchScreen isWarmingUp={isWarmingUp} />}
        {isFavoritesLoading && <Loading />}
        {isFavoritesVisible && <FavoritesScreen />}
        {isLoginOpen && <LoginScreen />}
        {isSettingsOpen && <SettingsScreen />}
        {isAnalyticsOpen && <AnalyticsScreen />}
      </TvScreen>
      <Footer
        isSearchOpen={isSearchOpen}
        isFavoritesOpen={isFavoritesOpen}
        isSettingsOpen={isSettingsOpen}
        isAnalyticsOpen={isAnalyticsOpen}
        onToggleFavorites={toggleFavorites}
        onToggleSettings={toggleSettings}
        onToggleAnalytics={toggleAnalytics}
      />
    </main>
  );
});
